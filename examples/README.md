# ast-grep Rule Examples

This directory contains ready-to-use ast-grep rule files for common code search patterns.

## How to Use These Rules

### Basic Usage

```bash
# Search using a rule file
ast-grep scan --rule examples/find-console-logs.yml /path/to/project

# Get JSON output
ast-grep scan --rule examples/find-console-logs.yml --json /path/to/project

# Search current directory
ast-grep scan --rule examples/find-async-without-await.yml .
```

### Testing a Rule

```bash
# Test against a specific file
ast-grep scan --rule examples/find-console-logs.yml src/index.js

# Use with the test files in tests/ directory
ast-grep scan --rule examples/find-console-logs.yml tests/javascript/
```

## Available Rules

### JavaScript/TypeScript

| Rule File | Description | Use Case |
|-----------|-------------|----------|
| `find-async-without-await.yml` | Find async functions that don't use await | Code quality - may indicate unnecessary async |
| `find-console-logs.yml` | Find console.log/warn/error statements | Clean up debug code before production |
| `find-missing-error-handling.yml` | Find async functions without try-catch | Security & reliability |
| `find-functions-many-params.yml` | Find functions with >4 parameters | Code quality - refactoring candidates |
| `find-sql-injection-risks.yml` | Find potential SQL injection points | Security audit |
| `find-react-hooks-in-loops.yml` | Find React hooks used in loops/conditions | React best practices |
| `find-missing-return-types.yml` | Find TypeScript functions without return types | Type safety |
| `find-unused-imports.yml` | Find potentially unused imports | Code cleanup |

### Python

| Rule File | Description | Use Case |
|-----------|-------------|----------|
| `python-find-print-statements.yml` | Find print() calls | Clean up debug code |
| `python-find-missing-type-hints.yml` | Find functions without type hints | Type safety |
| `python-find-bare-except.yml` | Find bare except clauses | Error handling best practices |

### General

| Rule File | Description | Use Case |
|-----------|-------------|----------|
| `find-todos.yml` | Find TODO/FIXME/HACK comments | Track technical debt |
| `find-long-functions.yml` | Find functions with many statements | Refactoring candidates |

## Customizing Rules

Each rule file is well-commented. To customize:

1. Copy the rule file
2. Modify the `pattern`, `kind`, or other fields
3. Test with example code
4. Save with a descriptive name

## Contributing

Have a useful rule to share? Please contribute! See [CONTRIBUTING.md](../CONTRIBUTING.md) for guidelines.

## Tips

- **Start simple**: Use basic rules first, then combine with composite rules
- **Test first**: Always test rules against example code before running on large codebases
- **Use --json**: For integration with other tools, use `--json` flag
- **Combine rules**: Use multiple rules together for complex analysis
