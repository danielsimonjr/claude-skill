# ast-grep Skill for Claude Code

A Claude Code skill that enables powerful structural code search using Abstract Syntax Tree (AST) patterns. Search your codebase based on code structure rather than just text matching.

## Quick Start

**Install ast-grep:**
```bash
brew install ast-grep  # macOS
# or: npm install -g @ast-grep/cli
```

**Try an example:**
```bash
# Find all console.log statements
ast-grep scan --rule examples/find-console-logs.yml /path/to/your/project

# Find async functions without error handling
ast-grep scan --rule examples/find-missing-error-handling.yml .
```

**Use with Claude Code:**
```
"Use ast-grep to find all async functions that don't have try-catch blocks"
```

See [examples/](examples/) for ready-to-use rules and [How to Use](#how-to-use) for detailed guidance.

---

## What is This?

Agent Skills are modular capabilities that extend Claude’s functionality. Each Skill packages instructions, metadata, and optional resources (scripts, templates) that Claude uses automatically when relevant.

ast-grep skill teaches Claude how to write and use ast-grep rules to perform advanced code searches. Unlike traditional text-based search (grep, ripgrep), ast-grep understands the structure of your code, allowing you to find patterns like:

- "Find all async functions that don't have error handling"
- "Locate all React components that use a specific hook"
- "Find functions with more than 3 parameters"
- "Search for console.log calls inside class methods"




## Prerequisites

You need to have ast-grep installed on your system:

```bash
# macOS
brew install ast-grep

# npm
npm install -g @ast-grep/cli

# cargo
cargo install ast-grep
```

Verify installation:
```bash
ast-grep --version
```

## Installation

1. Clone or download this repository to your Claude Code skills directory:

```bash
# If you have a skills directory configured
cp -r ast-grep ~/.claude/skills/

# Or place it wherever your Claude Code skills are located
```

2. The skill should be automatically detected by Claude Code. You can verify by checking available skills in Claude Code.

3. Currently, you'll need to ask Claude Code to use this skill explicitly in your queries (e.g., "Use ast-grep to find..."). Claude Code may not automatically invoke ast-grep for all applicable use cases.

## How to Use

Once installed, simply ask Claude to search your code using structural patterns. Claude will automatically use this skill when appropriate.

### Example Queries

**Find async functions with await:**
```
Find all async functions in this project that use await
```

**Find missing error handling:**
```
Show me async functions that don't have try-catch blocks
```

**Find specific function calls:**
```
Find all places where we call console.log with more than one argument
```

**Find code in specific contexts:**
```
Find all setState calls inside useEffect hooks
```

### How It Works

When you ask Claude to search for code patterns:

1. Claude analyzes your query and determines if ast-grep is appropriate
2. It creates example code that matches your search criteria
3. It writes an ast-grep rule to match the pattern
4. It tests the rule against the example code
5. Once verified, it searches your entire codebase
6. Results are presented with file paths and line numbers

## Supported Languages

ast-grep supports many programming languages including:

- JavaScript/TypeScript
- Python
- Rust
- Go
- Java
- C/C++
- Ruby
- PHP
- And many more

## Key Features

- **Structure-aware search**: Matches code based on AST structure, not just text
- **Metavariables**: Use `$VAR` to match any expression, statement, or identifier
- **Relational queries**: Find code inside specific contexts (e.g., "find X inside Y")
- **Composite logic**: Combine rules with AND, OR, NOT operations
- **Test-driven approach**: Rules are tested before running on your codebase

## Advanced Usage

### Direct ast-grep Commands

While Claude will handle most use cases automatically, you can also use ast-grep directly:

```bash
# Simple pattern search
ast-grep run --pattern 'console.log($ARG)' --lang javascript .

# Complex rule-based search
ast-grep scan --inline-rules "id: my-rule
language: javascript
rule:
  kind: function_declaration
  has:
    pattern: await \$EXPR
    stopBy: end" .
```

### Debugging

If a search isn't working as expected, ask Claude to:
- Show you the ast-grep rule it created
- Inspect the AST structure of your code
- Test the rule against example code

## Project Structure

```
ast-grep-skill/
├── README.md                    # This file - user documentation
├── CHANGELOG.md                 # Version history
├── CONTRIBUTING.md              # Contribution guidelines
├── LICENSE                      # MIT License
├── skill.yaml                   # Skill metadata
├── ast-grep/
│   ├── SKILL.md                # Main skill instructions for Claude Code
│   └── references/
│       └── rule_reference.md   # Comprehensive ast-grep rule syntax
├── examples/                    # Ready-to-use ast-grep rules
│   ├── README.md
│   ├── find-console-logs.yml
│   ├── find-async-without-await.yml
│   ├── find-missing-error-handling.yml
│   ├── find-sql-injection-risks.yml
│   └── ...more rules
├── tests/                       # Test cases for validating rules
│   ├── javascript/
│   ├── python/
│   └── general/
└── docs/                        # Additional documentation
    ├── PERFORMANCE.md          # Performance optimization guide
    └── SECURITY.md             # Security best practices
```

See [examples/README.md](examples/README.md) for a complete list of available rules.

## Tips for Best Results

1. **Be specific**: The more details you provide, the better the search results
2. **Provide examples**: If possible, show Claude an example of what you want to find
3. **Iterate**: Start with a broad search and narrow it down
4. **Ask for explanations**: Ask Claude to explain the ast-grep rule it creates

## Examples of What You Can Search For

### Code Quality
- Functions without return statements
- Functions with too many parameters
- Unused variables
- Missing null checks

### Patterns
- React hooks usage patterns
- API call patterns
- Database query patterns
- Error handling patterns

### Refactoring
- Find all uses of deprecated functions
- Locate code that needs migration
- Find inconsistent patterns across codebase

### Security
- Potential SQL injection points
- Unsafe eval usage
- Missing input validation

## Troubleshooting

**Claude isn't using the skill:**
- Make sure ast-grep is installed (`ast-grep --version`)
- Try being more explicit: "Use ast-grep to search for..."

**No results found:**
- Try a simpler query first
- Ask Claude to show you the rule and test it
- Provide an example of code you want to match

**Unexpected results:**
- Refine your query with more details
- Ask Claude to exclude certain patterns
- Request to see the AST structure of your code

## Contributing

We welcome contributions! Here's how you can help:

- **Add new rules**: Create ast-grep rules for common patterns (see [examples/](examples/))
- **Improve documentation**: Clarify instructions, add examples
- **Report issues**: Found a bug? Let us know!
- **Add tests**: Help validate existing rules

See [CONTRIBUTING.md](CONTRIBUTING.md) for detailed guidelines on:
- Development setup
- Creating new rules
- Writing tests
- Submitting pull requests

Quick contribution workflow:
```bash
# 1. Create a new rule
vim examples/my-new-rule.yml

# 2. Add test cases
vim tests/javascript/test-my-rule.js

# 3. Test it
ast-grep scan --rule examples/my-new-rule.yml tests/javascript/test-my-rule.js

# 4. Submit a PR!
```

## Resources

- [ast-grep Official Documentation](https://ast-grep.github.io/)
- [ast-grep Playground](https://ast-grep.github.io/playground.html) - Test patterns online
- [ast-grep GitHub](https://github.com/ast-grep/ast-grep)

## License

This skill is licensed under the MIT License. See [LICENSE](LICENSE) for details.

ast-grep itself is also MIT licensed. See the [ast-grep repository](https://github.com/ast-grep/ast-grep) for more information.

## Support

**Need help?**

- **Skill issues**: Open an issue in this repository
- **ast-grep questions**: Visit [ast-grep GitHub](https://github.com/ast-grep/ast-grep) or [documentation](https://ast-grep.github.io/)
- **Claude Code questions**: Check [Claude Code documentation](https://code.claude.com/)

**Resources:**
- [ast-grep Playground](https://ast-grep.github.io/playground.html) - Test patterns interactively
- [Rule Reference](ast-grep/references/rule_reference.md) - Complete syntax documentation
- [Performance Guide](docs/PERFORMANCE.md) - Optimize searches for large codebases
- [Security Guide](docs/SECURITY.md) - Best practices for security

## Changelog

See [CHANGELOG.md](CHANGELOG.md) for version history and release notes.
