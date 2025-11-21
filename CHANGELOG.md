# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.1.0] - 2025-11-21

### Added
- `.gitignore` file to exclude build artifacts and temporary files
- `skill.yaml` metadata file with comprehensive skill information
- `CHANGELOG.md` for tracking version history
- `LICENSE` file (MIT License)
- `CONTRIBUTING.md` with contribution guidelines
- `examples/` directory with ready-to-use ast-grep rule files:
  - `find-async-without-await.yml` - Find async functions without await
  - `find-console-logs.yml` - Find console.log statements
  - `find-missing-error-handling.yml` - Find async functions without try-catch
  - `find-unused-variables.yml` - Find potentially unused variables
  - `find-sql-injection-risks.yml` - Find potential SQL injection vulnerabilities
  - `find-functions-many-params.yml` - Find functions with too many parameters
- `tests/` directory with test cases and example code:
  - Test files for validating rule accuracy
  - Example code snippets for each rule type
- `docs/PERFORMANCE.md` - Performance optimization guide for large codebases
- `docs/SECURITY.md` - Security guidelines for using ast-grep safely
- Quickstart section in README.md for faster onboarding
- Enhanced troubleshooting section with flowchart
- More real-world examples throughout documentation

### Changed
- Fixed temporal reference in README.md (line 52) from "as of Nov 2025" to more generic phrasing
- Improved escaping examples in SKILL.md for clarity
- Enhanced SKILL.md with additional debugging scenarios
- Reorganized documentation for better flow
- Updated examples to be more production-ready

### Removed
- `ast-grep.zip` from version control (build artifact)

### Fixed
- Inconsistent terminology (Claude vs Claude Code)
- Escaping inconsistencies in inline-rules examples
- Missing context in shell command examples

## [1.0.0] - 2025-11-15

### Added
- Initial release of ast-grep skill
- Core SKILL.md with agent instructions
- README.md with user documentation
- Comprehensive rule reference documentation
- Basic examples and workflow guidance
- Support for major programming languages

### Notes
- First stable release
- Tested with ast-grep >= 0.20.0
- Compatible with Claude Code >= 1.0.0

---

## Release Guidelines

### Version Numbers
- **Major (X.0.0)**: Breaking changes, major feature overhauls
- **Minor (x.X.0)**: New features, backward-compatible improvements
- **Patch (x.x.X)**: Bug fixes, documentation updates

### Release Checklist
1. Update version number in `skill.yaml`
2. Update CHANGELOG.md with changes
3. Test all examples and rules
4. Update documentation if needed
5. Create git tag: `git tag -a v1.1.0 -m "Release v1.1.0"`
6. Push changes and tag: `git push && git push --tags`
