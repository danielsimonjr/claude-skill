# Security Guide for ast-grep

This guide covers security considerations when using ast-grep for code analysis, including best practices for safe usage in automated environments and security-focused code searches.

## Table of Contents

- [Security Principles](#security-principles)
- [Safe Usage in Automation](#safe-usage-in-automation)
- [Input Validation](#input-validation)
- [Security-Focused Searches](#security-focused-searches)
- [Common Security Patterns](#common-security-patterns)
- [CI/CD Integration](#cicd-integration)
- [Handling Sensitive Code](#handling-sensitive-code)
- [Best Practices](#best-practices)

## Security Principles

### What ast-grep Does (Safe)

ast-grep is a **read-only** tool that:
- ✅ Parses source code into AST
- ✅ Searches for patterns
- ✅ Reports matches
- ✅ Does NOT execute code
- ✅ Does NOT modify files (unless using rewrite features)
- ✅ Does NOT make network requests

### What ast-grep Does NOT Do

- ❌ Execute arbitrary code from patterns
- ❌ Evaluate expressions in your code
- ❌ Connect to external services
- ❌ Leak source code (unless you redirect output)

### Trust Model

ast-grep trusts:
- **Your code**: It parses files in your codebase
- **Rule files**: YAML rules you create or download
- **Language grammars**: Built-in Tree-sitter grammars

**Security consideration**: Only use rule files from trusted sources.

## Safe Usage in Automation

### Command Injection Risks

When building ast-grep commands dynamically, avoid command injection:

```bash
# ❌ DANGEROUS: User input directly in command
USER_PATTERN="$1"
ast-grep run --pattern "$USER_PATTERN" src/

# ✅ SAFE: Validate input first
USER_PATTERN="$1"
if [[ "$USER_PATTERN" =~ ^[a-zA-Z0-9_\$\(\)]+$ ]]; then
  ast-grep run --pattern "$USER_PATTERN" src/
else
  echo "Invalid pattern"
  exit 1
fi

# ✅ BETTER: Use rule files instead of inline patterns
# Store patterns in validated YAML files
ast-grep scan --rule "rules/${RULE_NAME}.yml" src/
```

### Sanitizing User Input

If accepting user input for patterns:

```python
# Python example
import re
import subprocess

def safe_ast_grep_search(user_pattern, directory):
    # Validate pattern
    if not re.match(r'^[\w\s\$\(\)\{\}\[\]\,\.\;\:]+$', user_pattern):
        raise ValueError("Invalid pattern characters")

    # Limit length
    if len(user_pattern) > 200:
        raise ValueError("Pattern too long")

    # Use subprocess safely
    result = subprocess.run(
        ['ast-grep', 'run', '--pattern', user_pattern, '--lang', 'javascript', directory],
        capture_output=True,
        text=True,
        timeout=30  # Prevent hanging
    )
    return result.stdout
```

### Resource Limits

Prevent resource exhaustion:

```bash
# Set timeouts
timeout 60s ast-grep scan --rule my-rule.yml large-repo/

# Limit file sizes
ast-grep scan --rule my-rule.yml --max-file-size 1000000 src/

# Limit number of files
find src/ -name "*.js" | head -1000 | xargs ast-grep scan --rule my-rule.yml
```

## Input Validation

### Validating Rule Files

Before using rule files from untrusted sources:

```bash
# Check YAML is valid
yamllint user-provided-rule.yml

# Manually review the rule
cat user-provided-rule.yml

# Test on a small, isolated example first
echo "test code" | ast-grep scan --rule user-provided-rule.yml --stdin
```

### Validating Patterns

For user-provided patterns:

```python
def validate_ast_grep_pattern(pattern):
    """Validate ast-grep pattern is safe to use"""

    # Check length
    if len(pattern) > 500:
        return False, "Pattern too long"

    # Check for suspicious characters
    dangerous_chars = ['`', '$(', '${', '|', '&', ';']
    for char in dangerous_chars:
        if char in pattern:
            return False, f"Suspicious character: {char}"

    # Check metavariable syntax
    import re
    if '$' in pattern:
        # Ensure $ is only used in valid metavariable syntax
        if not re.match(r'^[^$]*(\$+[A-Z_][A-Z0-9_]*)*[^$]*$', pattern):
            return False, "Invalid metavariable syntax"

    return True, "OK"
```

## Security-Focused Searches

Use ast-grep to find security vulnerabilities in code.

### SQL Injection

```yaml
# Find potential SQL injection
id: sql-injection-detection
language: javascript
severity: error
rule:
  any:
    # String concatenation in queries
    - pattern: |
        $DB.query($SQL + $INPUT)

    # Template literals in queries
    - pattern: |
        $DB.query(`$$$${$VAR}$$$`)

    # Format strings
    - pattern: |
        $DB.query(format($SQL, $$$))
```

### XSS Vulnerabilities

```yaml
# Find potential XSS
id: xss-detection
language: javascript
severity: error
rule:
  any:
    # Direct innerHTML assignment
    - pattern: |
        $ELEM.innerHTML = $UNTRUSTED

    # dangerouslySetInnerHTML in React
    - pattern: |
        dangerouslySetInnerHTML={{__html: $UNTRUSTED}}

    # document.write
    - pattern: |
        document.write($UNTRUSTED)
```

### Command Injection

```yaml
# Find potential command injection
id: command-injection
language: javascript
severity: error
rule:
  any:
    # exec with concatenation
    - pattern: |
        exec($CMD + $INPUT)

    # exec with template literals
    - pattern: |
        exec(`$$$${$INPUT}$$$`)

    # spawn with shell: true
    - pattern: |
        spawn($CMD, $ARGS, {shell: true})
```

### Hardcoded Secrets

```yaml
# Find potential hardcoded secrets
id: hardcoded-secrets
language: javascript
severity: warning
rule:
  any:
    # API keys
    - pattern: |
        const $VAR = "$SECRET"
      regex: "(api[_-]?key|secret[_-]?key|password|token)"

    # AWS keys
    - pattern: |
        $VAR = "$KEY"
      regex: "AKIA[0-9A-Z]{16}"
```

### Path Traversal

```yaml
# Find potential path traversal
id: path-traversal
language: javascript
severity: error
rule:
  any:
    # Direct file path from user input
    - pattern: |
        fs.readFile($USER_INPUT, $$$)

    # Path concatenation
    - pattern: |
        fs.readFile($DIR + $USER_INPUT, $$$)

    # Template literals
    - pattern: |
        fs.readFile(`${$DIR}/${$USER_INPUT}`, $$$)
```

## Common Security Patterns

### Finding Dangerous Functions

```yaml
# Find usage of dangerous functions
id: dangerous-functions
language: javascript
severity: warning
rule:
  any:
    - pattern: eval($CODE)
    - pattern: Function($CODE)
    - pattern: setTimeout($STRING, $$$)
    - pattern: setInterval($STRING, $$$)
    - pattern: new Function($$$)
```

### Missing Input Validation

```yaml
# Find API endpoints without validation
id: missing-validation
language: javascript
severity: warning
rule:
  all:
    - kind: function_declaration
    - has:
        pattern: req.$PARAM
        stopBy: end
    - not:
        has:
          any:
            - pattern: validate($$$)
            - pattern: sanitize($$$)
            - pattern: $$.validate($$$)
          stopBy: end
```

### Insecure Crypto

```yaml
# Find insecure cryptographic functions
id: insecure-crypto
language: javascript
severity: error
rule:
  any:
    # MD5, SHA1 (weak hashing)
    - pattern: crypto.createHash('md5')
    - pattern: crypto.createHash('sha1')

    # Insecure random
    - pattern: Math.random()
      inside:
        any:
          - pattern: generateToken($$$)
          - pattern: generatePassword($$$)
          - pattern: generateKey($$$)
```

## CI/CD Integration

### GitHub Actions Example

```yaml
# .github/workflows/security-scan.yml
name: Security Scan

on: [push, pull_request]

jobs:
  ast-grep-security:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3

      - name: Install ast-grep
        run: |
          cargo install ast-grep

      - name: Run security rules
        run: |
          # Fail on any security issues
          ast-grep scan --rule examples/find-sql-injection-risks.yml src/ || exit 1
          ast-grep scan --rule examples/security/*.yml src/ || exit 1

      - name: Generate report
        if: failure()
        run: |
          ast-grep scan --rule examples/security/*.yml src/ --json > security-report.json

      - name: Upload results
        if: failure()
        uses: actions/upload-artifact@v3
        with:
          name: security-report
          path: security-report.json
```

### Pre-commit Hook

```bash
#!/bin/bash
# .git/hooks/pre-commit

echo "Running ast-grep security checks..."

# Run security-focused rules
ast-grep scan --rule examples/find-sql-injection-risks.yml src/
if [ $? -ne 0 ]; then
  echo "❌ Potential SQL injection found!"
  exit 1
fi

ast-grep scan --rule examples/security/*.yml src/
if [ $? -ne 0 ]; then
  echo "❌ Security issues found!"
  exit 1
fi

echo "✅ Security checks passed"
```

## Handling Sensitive Code

### Preventing Information Leakage

When using ast-grep in automated systems:

```bash
# ❌ DON'T: Log sensitive output to public logs
ast-grep scan --rule my-rule.yml src/ > public-ci-log.txt

# ✅ DO: Be careful with output
ast-grep scan --rule my-rule.yml src/ > /dev/null
EXIT_CODE=$?
if [ $EXIT_CODE -ne 0 ]; then
  echo "Issues found (details in secure logs)"
fi

# ✅ DO: Redact sensitive parts in reports
ast-grep scan --rule my-rule.yml src/ --json | \
  jq 'del(.[] | .text)' > sanitized-report.json
```

### Secrets in Output

ast-grep output may contain sensitive data from your code:

```bash
# Be careful with JSON output containing code snippets
ast-grep scan --rule find-api-keys.yml src/ --json

# The output will include the actual API keys found!
# Don't upload this to public services without redaction
```

## Best Practices

### 1. Validate All External Input

```python
# Always validate before using in commands
def safe_search(user_pattern):
    if not is_valid_pattern(user_pattern):
        raise ValueError("Invalid pattern")
    return run_ast_grep(user_pattern)
```

### 2. Use Allow Lists, Not Block Lists

```python
# ❌ Block list (easy to bypass)
if '$(' in pattern or '`' in pattern:
    raise ValueError("Dangerous pattern")

# ✅ Allow list (secure by default)
if not re.match(r'^[a-zA-Z0-9_\$\(\)\{\}\.]+$', pattern):
    raise ValueError("Invalid characters")
```

### 3. Run with Least Privilege

```bash
# Run ast-grep as non-privileged user
sudo -u lowpriv ast-grep scan --rule my-rule.yml /code/

# Or use containers
docker run --rm -v $(pwd):/code ast-grep/ast-grep scan --rule my-rule.yml /code/
```

### 4. Timeout All Operations

```python
import subprocess

# Always set timeouts
result = subprocess.run(
    ['ast-grep', 'scan', '--rule', 'my-rule.yml', 'src/'],
    timeout=60,  # 60 second timeout
    capture_output=True
)
```

### 5. Sanitize Output Before Logging

```python
def sanitize_ast_grep_output(output):
    """Remove sensitive data from ast-grep output"""
    # Remove actual code snippets
    # Keep only file paths and line numbers
    import json
    results = json.loads(output)

    for result in results:
        # Remove the matched code
        result.pop('text', None)
        # Remove metavariable values
        result.pop('metavariables', None)

    return json.dumps(results)
```

### 6. Use Rule Files Over Inline Patterns

```bash
# ✅ Safer: Rule files can be validated
ast-grep scan --rule validated-rules/my-rule.yml src/

# ❌ Riskier: Inline patterns harder to validate
ast-grep scan --inline-rules "$USER_PROVIDED_RULE" src/
```

### 7. Audit Third-Party Rules

Before using community rules:

```bash
# Review the rule
cat downloaded-rule.yml

# Test on isolated example
echo "test code" | ast-grep scan --rule downloaded-rule.yml --stdin

# Check for suspicious patterns
grep -E "(pattern|exec|eval)" downloaded-rule.yml
```

## Security Checklist

Before using ast-grep in production/automation:

- [ ] Validate all user-provided patterns
- [ ] Set timeouts for all operations
- [ ] Limit search scope and file sizes
- [ ] Run with least necessary privileges
- [ ] Sanitize output before logging
- [ ] Use rule files instead of inline patterns
- [ ] Review and validate third-party rules
- [ ] Protect sensitive code in output
- [ ] Implement resource limits
- [ ] Test security rules on known vulnerabilities

## Reporting Security Issues

If you find a security issue:

1. **In ast-grep itself**: Report to [ast-grep security](https://github.com/ast-grep/ast-grep/security)
2. **In this skill**: Open a GitHub issue or contact maintainers
3. **In your code**: Fix the issue found by ast-grep!

## Conclusion

ast-grep is a safe, read-only tool, but security considerations apply when:

- Accepting user input for patterns
- Running in automated environments
- Handling sensitive codebases
- Integrating with CI/CD

Follow these guidelines:

- **Validate input**: Never trust user-provided patterns
- **Limit resources**: Set timeouts and size limits
- **Sanitize output**: Be careful with sensitive data
- **Use security rules**: Leverage ast-grep to find vulnerabilities
- **Stay updated**: Keep ast-grep and rules up to date

Used correctly, ast-grep is a powerful tool for improving code security!
