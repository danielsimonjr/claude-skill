# Performance Guide for ast-grep

This guide provides tips and best practices for optimizing ast-grep performance, especially when working with large codebases.

## Table of Contents

- [Understanding Performance](#understanding-performance)
- [Optimizing Search Scope](#optimizing-search-scope)
- [Efficient Rule Design](#efficient-rule-design)
- [Parallel Processing](#parallel-processing)
- [Caching Strategies](#caching-strategies)
- [Benchmarking](#benchmarking)
- [Large Codebase Strategies](#large-codebase-strategies)

## Understanding Performance

ast-grep performance depends on several factors:

1. **Codebase size**: Number and size of files to scan
2. **Rule complexity**: Simple patterns vs. complex relational rules
3. **Language parsing**: Some languages parse faster than others
4. **File I/O**: Reading files from disk
5. **AST traversal**: Depth and breadth of AST navigation

### Performance Characteristics

- **Fast**: Simple pattern matching with `run` command
- **Medium**: Rule-based searches with `scan` command
- **Slower**: Complex relational rules with deep nesting
- **Slowest**: Multiple complex rules on large codebases

## Optimizing Search Scope

### Limit File Scope

Don't scan the entire project when you only need to search specific directories:

```bash
# Bad: Scan everything
ast-grep scan --rule my-rule.yml .

# Good: Scan only relevant directories
ast-grep scan --rule my-rule.yml src/ lib/

# Better: Scan specific file patterns
ast-grep scan --rule my-rule.yml --glob "src/**/*.js"
```

### Use File Filters

Leverage ast-grep's built-in filtering:

```bash
# Filter by file extension
ast-grep scan --rule my-rule.yml --lang javascript src/

# Use glob patterns
ast-grep scan --rule my-rule.yml --glob "**/*.{ts,tsx}" src/

# Exclude directories
ast-grep scan --rule my-rule.yml --no-ignore src/
```

### Respect .gitignore

By default, ast-grep respects `.gitignore`. This automatically excludes:
- `node_modules/`
- `dist/`, `build/`
- `.git/`
- Other version control artifacts

To include ignored files (slower):
```bash
ast-grep scan --rule my-rule.yml --no-ignore .
```

### Create .ast-grepignore

For ast-grep-specific ignores, create a `.ast-grepignore` file:

```
# .ast-grepignore
**/test-fixtures/
**/generated/
**/*.min.js
**/vendor/
coverage/
```

## Efficient Rule Design

### Use Simple Patterns When Possible

```yaml
# Fast: Simple pattern
rule:
  pattern: console.log($ARG)

# Slower: Equivalent but more complex
rule:
  kind: call_expression
  has:
    pattern: console
  has:
    pattern: log
```

### Optimize Relational Rules

Always use `stopBy: end` for relational rules, but be aware it searches more deeply:

```yaml
# Faster: Searches only immediate children
rule:
  kind: function_declaration
  has:
    pattern: await $EXPR
    # Default stopBy: neighbor

# Slower but more thorough: Searches entire subtree
rule:
  kind: function_declaration
  has:
    pattern: await $EXPR
    stopBy: end  # Searches to leaf nodes
```

If you know the pattern is nearby, omit `stopBy: end`:

```yaml
# If await is always a direct child, this is faster
rule:
  kind: function_declaration
  has:
    pattern: await $EXPR
    # stopBy defaults to 'neighbor'
```

### Combine Rules Efficiently

```yaml
# Less efficient: Multiple has rules
rule:
  kind: function_declaration
  has:
    pattern: await $EXPR
    stopBy: end
  has:
    pattern: return $VAL
    stopBy: end

# More efficient: Use all with specific order
rule:
  all:
    - kind: function_declaration
    - has:
        pattern: await $EXPR
        stopBy: end
```

### Avoid Overly Broad Patterns

```yaml
# Very slow: Matches almost everything
rule:
  pattern: $A

# Better: Be specific
rule:
  pattern: console.$METHOD($$$)

# Best: Most specific
rule:
  pattern: console.log($$$)
```

## Parallel Processing

### Process Multiple Directories in Parallel

Use shell job control to process directories concurrently:

```bash
# Process directories in parallel
ast-grep scan --rule my-rule.yml src/ & \
ast-grep scan --rule my-rule.yml lib/ & \
ast-grep scan --rule my-rule.yml components/ &
wait

# Combine results
ast-grep scan --rule my-rule.yml --json src/ > results-src.json &
ast-grep scan --rule my-rule.yml --json lib/ > results-lib.json &
wait
cat results-*.json | jq -s 'add'
```

### Use GNU Parallel

For large-scale parallel processing:

```bash
# Install GNU parallel
brew install parallel  # macOS
apt-get install parallel  # Linux

# Process files in parallel (4 jobs at a time)
find src/ -name "*.js" | parallel -j4 ast-grep run --pattern 'console.log($ARG)' --lang javascript

# Process with multiple rules in parallel
ls examples/*.yml | parallel -j4 "ast-grep scan --rule {} src/"
```

## Caching Strategies

### Incremental Scanning

For CI/CD or repeated scans, only scan changed files:

```bash
# Get changed files since last commit
git diff --name-only HEAD~1 | xargs ast-grep scan --rule my-rule.yml

# Get changed files in current branch
git diff --name-only main...HEAD | grep '\.js$' | xargs ast-grep scan --rule my-rule.yml

# Get unstaged changes
git diff --name-only | xargs ast-grep scan --rule my-rule.yml
```

### Cache AST Parsing (Future)

ast-grep doesn't currently support AST caching, but you can optimize by:

1. **Reuse results**: Save JSON output and filter locally
2. **Split rules**: Run cheap rules first, expensive rules on subsets
3. **Progressive scanning**: Start with small scope, expand as needed

## Benchmarking

### Measure Rule Performance

```bash
# Time a rule
time ast-grep scan --rule my-rule.yml src/

# Detailed timing
\time -v ast-grep scan --rule my-rule.yml src/  # Linux
/usr/bin/time -l ast-grep scan --rule my-rule.yml src/  # macOS

# Compare rules
for rule in examples/*.yml; do
  echo "Timing $rule"
  time ast-grep scan --rule "$rule" src/ > /dev/null
done
```

### Profile with Hyperfine

[Hyperfine](https://github.com/sharkdp/hyperfine) provides statistical benchmarking:

```bash
# Install
brew install hyperfine

# Benchmark a rule
hyperfine 'ast-grep scan --rule my-rule.yml src/'

# Compare different approaches
hyperfine \
  'ast-grep run --pattern "console.log(\$ARG)" --lang javascript src/' \
  'ast-grep scan --rule find-console-logs.yml src/'

# Warmup and iterations
hyperfine --warmup 3 --runs 10 'ast-grep scan --rule my-rule.yml src/'
```

## Large Codebase Strategies

### For Monorepos (>10,000 files)

1. **Split by package/module**:
   ```bash
   for pkg in packages/*; do
     ast-grep scan --rule my-rule.yml "$pkg" &
   done
   wait
   ```

2. **Use dedicated search infrastructure**:
   - Run ast-grep on CI for specific file types
   - Cache results and update incrementally
   - Use faster hardware for initial scans

3. **Optimize .gitignore**:
   - Exclude test fixtures, mocks, generated code
   - Add `.ast-grepignore` for specific exclusions

### For Very Large Files (>10MB)

ast-grep can slow down on very large files:

```bash
# Skip large files
find src/ -name "*.js" -size -1M | xargs ast-grep scan --rule my-rule.yml

# Or use file size limits
ast-grep scan --rule my-rule.yml --max-file-size 1000000 src/
```

### Memory Optimization

For memory-constrained environments:

```bash
# Process in smaller batches
find src/ -name "*.js" | head -100 | xargs ast-grep scan --rule my-rule.yml
find src/ -name "*.js" | tail -n +101 | head -100 | xargs ast-grep scan --rule my-rule.yml
```

## Performance Comparison

### ast-grep vs. Other Tools

| Tool | Use Case | Performance |
|------|----------|-------------|
| **grep/ripgrep** | Text search | Fastest (but less accurate) |
| **ast-grep pattern** | Simple AST pattern | Fast |
| **ast-grep scan** | Complex AST rules | Medium |
| **IDE search** | Interactive search | Varies |
| **Custom parsers** | Complex analysis | Slowest (but most flexible) |

### When to Use What

- **ripgrep**: Quick text searches, filtering files
- **ast-grep pattern**: Simple structural searches
- **ast-grep scan**: Complex structural searches, refactoring
- **Custom tools**: Statistical analysis, metrics, complex transformations

## Tips and Tricks

### Progressive Complexity

Start simple and add complexity only when needed:

```bash
# 1. Quick text search first
rg "console.log" src/

# 2. If too many false positives, use ast-grep pattern
ast-grep run --pattern 'console.log($ARG)' --lang javascript src/

# 3. If need complex logic, use rules
ast-grep scan --rule find-console-logs.yml src/
```

### Use JSON Output for Post-Processing

Combine ast-grep with other tools:

```bash
# Filter results with jq
ast-grep scan --rule my-rule.yml src/ --json | \
  jq '.[] | select(.file | contains("components"))'

# Count matches by file
ast-grep scan --rule my-rule.yml src/ --json | \
  jq -r '.[] | .file' | sort | uniq -c

# Extract specific metavariables
ast-grep scan --rule my-rule.yml src/ --json | \
  jq -r '.[] | .metavariables.ARG.text'
```

### Combine with Other Fast Tools

```bash
# Use ripgrep to filter files, then ast-grep for accuracy
rg -l "console.log" src/ | \
  xargs ast-grep scan --rule find-console-logs.yml
```

## Performance Checklist

Before running ast-grep on a large codebase:

- [ ] Limited scope to relevant directories?
- [ ] Using file filters (--glob, --lang)?
- [ ] Respecting .gitignore?
- [ ] Rule as simple as possible?
- [ ] Tested rule on small sample first?
- [ ] Considered parallel processing?
- [ ] Benchmarked if performance critical?

## Getting Help

If ast-grep is too slow for your use case:

1. **Profile**: Measure where time is spent
2. **Simplify**: Try simpler rules first
3. **Scope**: Reduce search scope
4. **Report**: Open an issue with ast-grep with benchmarks

## Conclusion

ast-grep is designed to be fast, but performance depends on how you use it. Follow these guidelines:

- **Start simple**: Use the simplest pattern that works
- **Limit scope**: Don't scan more than necessary
- **Benchmark**: Measure to understand bottlenecks
- **Parallelize**: Use multiple cores when possible
- **Iterate**: Optimize based on profiling

With these strategies, ast-grep can efficiently handle codebases of millions of lines of code.
