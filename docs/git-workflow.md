# Git Workflow and Repository Governance

## Branching model

![Intended delivery workflow](architecture.png)

| Branch | Responsibility |
| --- | --- |
| `main` | Stable, release-ready application |
| `dev` | Integration of validated changes |
| `feature/*` | Isolated application or documentation changes |

The intended path is feature → dev → main, using pull requests and merge commits to preserve history. The initial repository bootstrap is an exception to the protected-branch workflow.

## Repository controls

| Control | Purpose |
| --- | --- |
| Protected `main` and `dev` | Govern changes to stable and integration branches |
| Required pull requests | Provide a reviewable change record |
| Application Validation check | Gate integration on automated validation |
| Force-push and deletion restrictions | Protect branch history |
| Zero mandatory approvals | Support a single-contributor repository |
| `.gitignore` | Exclude environment files, dependencies and generated outputs |
| `.gitattributes` | Normalize text line endings and identify binary images |
| PR template | Standardize change descriptions and verification |

See the [ruleset screenshots](verification.md#repository-governance-and-ci) for configuration evidence. Human approval and negative tests of enforcement are outside this implementation's scope.

## CI validation

GitHub Actions validates pull requests targeting `dev` or `main` and pushes to either branch. The workflow checks JavaScript syntax and executes the Node.js test suite. The application uses no external npm dependencies. CI runs remotely rather than requiring a local Node.js installation.

## Versioning and commit history

Conventional-style commit messages distinguish features, CI changes and release preparation. Annotated Git tags identify stable application commits:

| Tag | Commit | Purpose |
| --- | --- | --- |
| `v1.0.0` | `42a1490` | Initial stable application |
| `v1.1.0` | `ac905e8` | Backward-compatible health endpoint |

Release tags are retained unchanged when documentation is updated. See [CHANGELOG](../CHANGELOG.md).

## Governance deviation and recovery

PR #3 targeted `main` instead of `dev`. The feature was integrated into the stable branch before development integration. PR-based branch protection alone does not constrain the source branch of a pull request.

PR #4 synchronized `main` into `dev`. A subsequent content comparison returned exit code 0, confirming identical committed content at the time of reconciliation. No reset, force-push, revert or tag rewrite was required. A source-branch policy check could prevent this class of deviation in a larger delivery workflow; it was not implemented here.
