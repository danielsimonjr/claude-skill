# Contributing to ast-grep Skill

Thank you for your interest in contributing to the ast-grep skill for Claude Code! This document provides guidelines and instructions for contributing.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [How Can I Contribute?](#how-can-i-contribute)
- [Development Setup](#development-setup)
- [Contribution Workflow](#contribution-workflow)
- [Adding New Rules](#adding-new-rules)
- [Writing Tests](#writing-tests)
- [Documentation Guidelines](#documentation-guidelines)
- [Style Guide](#style-guide)
- [Commit Guidelines](#commit-guidelines)

## Code of Conduct

This project follows a simple code of conduct:

- Be respectful and inclusive
- Welcome newcomers and help them learn
- Focus on constructive feedback
- Respect differing viewpoints and experiences

## How Can I Contribute?

### Reporting Bugs

Before creating a bug report, please check existing issues to avoid duplicates.

When creating a bug report, include:
- Clear, descriptive title
- Steps to reproduce the issue
- Expected behavior vs actual behavior
- ast-grep version (`ast-grep --version`)
- Code examples that trigger the issue
- Any relevant error messages

### Suggesting Enhancements

Enhancement suggestions are welcome! Please include:
- Clear description of the enhancement
- Use cases and benefits
- Example code or rule patterns
- Any potential drawbacks or challenges

### Contributing Code

We welcome pull requests for:
- New ast-grep rule examples
- Bug fixes
- Documentation improvements
- Test cases
- Performance optimizations

## Development Setup

### Prerequisites

1. **Install ast-grep**:
   ```bash
   # macOS
   brew install ast-grep

   # npm
   npm install -g @ast-grep/cli

   # cargo
   cargo install ast-grep
   ```

2. **Verify installation**:
   ```bash
   ast-grep --version
   ```

3. **Clone the repository**:
   ```bash
   git clone https://github.com/yourusername/ast-grep-skill.git
   cd ast-grep-skill
   ```

### Project Structure

```
ast-grep-skill/
├── README.md                    # User-facing documentation
├── CHANGELOG.md                 # Version history
├── CONTRIBUTING.md              # This file
├── LICENSE                      # MIT License
├── skill.yaml                   # Skill metadata
├── ast-grep/
│   ├── SKILL.md                # Agent instructions
│   └── references/
│       └── rule_reference.md   # Rule syntax reference
├── examples/                    # Example ast-grep rules
│   ├── README.md
│   └── *.yml                   # Rule files
├── tests/                       # Test cases
│   ├── README.md
│   ├── javascript/
│   ├── python/
│   └── general/
└── docs/                        # Additional documentation
    ├── PERFORMANCE.md
    └── SECURITY.md
```

## Contribution Workflow

1. **Fork the repository**
2. **Create a feature branch**:
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. **Make your changes**
4. **Test your changes**:
   ```bash
   # Test your rule against test files
   ast-grep scan --rule examples/your-rule.yml tests/
   ```
5. **Commit with clear messages**:
   ```bash
   git commit -m "Add rule for detecting X pattern"
   ```
6. **Push to your fork**:
   ```bash
   git push origin feature/your-feature-name
   ```
7. **Create a Pull Request**

## Adding New Rules

When adding a new ast-grep rule to the `examples/` directory:

### 1. Create the Rule File

```yaml
# examples/your-rule-name.yml

# Brief description of what this rule finds
#
# More detailed explanation of the pattern and why it matters
#
# Example matches:
#   code example 1
#   code example 2
#
# Usage:
#   ast-grep scan --rule your-rule-name.yml /path/to/project

id: your-rule-id
language: javascript  # or python, rust, etc.
severity: warning     # or error, info
message: "Brief description of the issue found"

rule:
  # Your ast-grep rule here
  pattern: $PATTERN

# Optional: Provide fix suggestions
fix: |
  Description of how to fix the issue

# Optional: Additional notes
note: |
  Additional context, caveats, or examples
```

### 2. Create Test Cases

Create a corresponding test file in `tests/{language}/`:

```javascript
// tests/javascript/test-your-rule.js

// =============================================================================
// POSITIVE CASES - These SHOULD match
// =============================================================================

// SHOULD MATCH: Description
code that should match

// SHOULD MATCH: Edge case
edge case code

// =============================================================================
// NEGATIVE CASES - These SHOULD NOT match
// =============================================================================

// SHOULD NOT MATCH: Correct usage
correct code

// SHOULD NOT MATCH: Alternative pattern
alternative code
```

### 3. Test Your Rule

```bash
# Test that it finds matches
ast-grep scan --rule examples/your-rule.yml tests/javascript/test-your-rule.js

# Verify the output matches expectations
ast-grep scan --rule examples/your-rule.yml tests/javascript/test-your-rule.js --json
```

### 4. Update Documentation

- Add your rule to `examples/README.md` in the appropriate table
- If introducing new concepts, update `ast-grep/SKILL.md`
- Add entry to `CHANGELOG.md` under "Unreleased"

### 5. Rule Quality Checklist

- [ ] Rule has clear, descriptive ID
- [ ] Comments explain what the rule finds
- [ ] Includes usage example
- [ ] Has appropriate severity level
- [ ] Message is clear and actionable
- [ ] Uses `stopBy: end` for relational rules
- [ ] Tested against positive cases (finds matches)
- [ ] Tested against negative cases (no false positives)
- [ ] Includes edge cases in tests
- [ ] Documented in examples/README.md
- [ ] Added to CHANGELOG.md

## Writing Tests

### Test File Structure

Each test file should:
1. Clearly separate positive and negative cases
2. Include comments explaining what should match
3. Cover edge cases
4. Test both matches and non-matches

### Testing Best Practices

- **Be explicit**: Mark each case with comments
- **Test edge cases**: Boundary conditions, unusual syntax
- **Include context**: Show why a pattern should or shouldn't match
- **Use realistic code**: Examples should resemble actual code

### Running Tests

```bash
# Test a specific rule
ast-grep scan --rule examples/rule.yml tests/language/test-file.ext

# Test all rules in a directory
for rule in examples/*.yml; do
  echo "Testing $rule"
  ast-grep scan --rule "$rule" tests/
done

# JSON output for automated testing
ast-grep scan --rule examples/rule.yml tests/ --json | jq
```

## Documentation Guidelines

### Writing Good Documentation

- **Be clear and concise**: Use simple language
- **Include examples**: Code examples are worth a thousand words
- **Link to resources**: Reference official ast-grep docs
- **Keep it updated**: Update docs when changing code

### Documentation Types

1. **User Documentation** (`README.md`):
   - Installation instructions
   - Quick start guide
   - Usage examples
   - Troubleshooting

2. **Agent Instructions** (`ast-grep/SKILL.md`):
   - How Claude should use the skill
   - Workflow and best practices
   - Common patterns

3. **API Reference** (`ast-grep/references/rule_reference.md`):
   - Detailed syntax documentation
   - All available options
   - Technical details

4. **Guides** (`docs/`):
   - Performance optimization
   - Security considerations
   - Advanced techniques

## Style Guide

### YAML Style

```yaml
# Use lowercase-with-dashes for IDs
id: my-rule-name

# Use descriptive keys
language: javascript
severity: warning

# Indent with 2 spaces
rule:
  pattern: $PATTERN
  inside:
    kind: function_declaration
    stopBy: end

# Add comments for clarity
# This rule finds X pattern because Y
```

### Markdown Style

- Use ATX-style headers (`#` not underlines)
- Include blank lines around headers and code blocks
- Use fenced code blocks with language tags
- Keep lines under 100 characters when possible
- Use bullet lists for items without specific order
- Use numbered lists for sequential steps

### Code Style

Follow language-specific conventions:
- **JavaScript**: Use modern ES6+ syntax
- **Python**: Follow PEP 8
- **YAML**: 2-space indentation, lowercase keys

## Commit Guidelines

### Commit Message Format

```
<type>: <subject>

<body>

<footer>
```

### Types

- `feat`: New feature or rule
- `fix`: Bug fix
- `docs`: Documentation changes
- `test`: Adding or updating tests
- `refactor`: Code refactoring
- `chore`: Maintenance tasks
- `perf`: Performance improvements

### Examples

```
feat: add rule for detecting unused variables

Added a new ast-grep rule to find potentially unused variables
in JavaScript code. Includes test cases and documentation.

Closes #42
```

```
fix: correct stopBy usage in async-await rule

The rule was not finding nested await expressions. Added
stopBy: end to ensure complete traversal of the function body.
```

```
docs: improve quickstart section in README

Added code examples and clarified installation steps for
different package managers.
```

### Best Practices

- Use imperative mood ("add" not "added")
- Keep subject line under 50 characters
- Capitalize subject line
- Don't end subject with a period
- Separate subject from body with blank line
- Wrap body at 72 characters
- Explain *what* and *why*, not *how*
- Reference issues and PRs when relevant

## Pull Request Process

1. **Update documentation** for any user-facing changes
2. **Add tests** for new functionality
3. **Update CHANGELOG.md** with your changes
4. **Ensure tests pass** on your changes
5. **Keep commits atomic** - one logical change per commit
6. **Respond to feedback** - be open to suggestions
7. **Squash commits** if requested before merge

### PR Description Template

```markdown
## Description
Brief description of the changes

## Type of Change
- [ ] New rule
- [ ] Bug fix
- [ ] Documentation update
- [ ] Test improvement
- [ ] Other (please describe)

## Testing
How were these changes tested?

## Checklist
- [ ] Tests pass
- [ ] Documentation updated
- [ ] CHANGELOG.md updated
- [ ] Follows style guidelines
- [ ] Self-review completed

## Related Issues
Closes #issue_number
```

## Getting Help

- **Issues**: Open an issue for bugs or questions
- **Discussions**: Use GitHub Discussions for general questions
- **ast-grep docs**: https://ast-grep.github.io/
- **ast-grep playground**: https://ast-grep.github.io/playground.html

## Recognition

Contributors will be recognized in:
- GitHub contributors list
- CHANGELOG.md for significant contributions
- README.md credits section (if added)

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for contributing to make this skill better! 🎉
