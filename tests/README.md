# Test Cases for ast-grep Rules

This directory contains test files to validate the ast-grep rules in the `examples/` directory.

## Structure

```
tests/
├── javascript/       # JavaScript/TypeScript test files
├── python/          # Python test files
├── general/         # General test files
└── README.md        # This file
```

## How to Use

### Running Tests

Test that a rule correctly identifies patterns:

```bash
# Test a JavaScript rule
ast-grep scan --rule examples/find-console-logs.yml tests/javascript/test-console-logs.js

# Test a Python rule
ast-grep scan --rule examples/python-find-print-statements.yml tests/python/test-print-statements.py

# Get JSON output for programmatic validation
ast-grep scan --rule examples/find-console-logs.yml tests/javascript/ --json
```

### Validating Rule Accuracy

Each test file contains:
1. **Positive cases**: Code that SHOULD match the rule (marked with `// SHOULD MATCH`)
2. **Negative cases**: Code that SHOULD NOT match the rule (marked with `// SHOULD NOT MATCH`)

Example workflow:
```bash
# Run the rule against test file
ast-grep scan --rule examples/find-async-without-await.yml tests/javascript/test-async-await.js

# Verify:
# - All "SHOULD MATCH" cases are found
# - No "SHOULD NOT MATCH" cases are found
```

## Test Files

### JavaScript/TypeScript

| Test File | Tests Rule | Description |
|-----------|------------|-------------|
| `test-async-await.js` | `find-async-without-await.yml` | Async functions with/without await |
| `test-console-logs.js` | `find-console-logs.yml` | Console method calls |
| `test-error-handling.js` | `find-missing-error-handling.yml` | Error handling patterns |
| `test-function-params.js` | `find-functions-many-params.yml` | Functions with many parameters |
| `test-sql-injection.js` | `find-sql-injection-risks.yml` | SQL injection patterns |
| `test-react-hooks.jsx` | `find-react-hooks-in-loops.yml` | React hooks usage |

### Python

| Test File | Tests Rule | Description |
|-----------|------------|-------------|
| `test-print-statements.py` | `python-find-print-statements.yml` | Print statements |
| `test-bare-except.py` | `python-find-bare-except.yml` | Bare except clauses |

### General

| Test File | Tests Rule | Description |
|-----------|------------|-------------|
| `test-todos.js` | `find-todos.yml` | TODO/FIXME comments |

## Creating New Test Files

When creating a new test file:

1. **Name it clearly**: `test-{feature}.{ext}`
2. **Include both cases**: Add positive and negative examples
3. **Comment extensively**: Mark what should and shouldn't match
4. **Test edge cases**: Include boundary conditions

Example template:

```javascript
// test-my-feature.js

// =============================================================================
// POSITIVE CASES - These SHOULD match the rule
// =============================================================================

// SHOULD MATCH: Basic example
function badExample() {
  // problematic code
}

// SHOULD MATCH: Edge case
const alsoProblematic = () => {
  // edge case
};

// =============================================================================
// NEGATIVE CASES - These SHOULD NOT match the rule
// =============================================================================

// SHOULD NOT MATCH: Correct usage
function goodExample() {
  // correct code
}

// SHOULD NOT MATCH: Another valid pattern
const alsoGood = () => {
  // valid alternative
};
```

## Automated Testing

For automated testing, you can create a test script:

```bash
#!/bin/bash
# test-rules.sh

# Test each rule and check exit code
ast-grep scan --rule examples/find-console-logs.yml tests/javascript/test-console-logs.js > /dev/null
if [ $? -eq 0 ]; then
  echo "✓ find-console-logs.yml passed"
else
  echo "✗ find-console-logs.yml failed"
fi
```

Or use JSON output for more sophisticated testing:

```bash
# Check that we found exactly the expected number of matches
matches=$(ast-grep scan --rule examples/find-console-logs.yml tests/javascript/test-console-logs.js --json | jq '. | length')
expected=5
if [ "$matches" -eq "$expected" ]; then
  echo "✓ Found $expected matches as expected"
else
  echo "✗ Expected $expected matches but found $matches"
fi
```

## Contributing Test Cases

When contributing new rules, please also add corresponding test files:

1. Create test file in appropriate directory
2. Include both positive and negative cases
3. Add comments explaining what should match
4. Document edge cases
5. Update this README with the test file information

See [CONTRIBUTING.md](../CONTRIBUTING.md) for more details.
