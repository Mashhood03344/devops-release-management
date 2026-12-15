# DevOps Release Management

A version-controlled Node.js application demonstrating protected Git branches, pull request-based delivery, automated validation and semantic release tagging.

## Workflow

![Git delivery workflow](docs/architecture.png)

## Implementation

| Area | Approach |
| --- | --- |
| Version control | Git and GitHub |
| Branching | `feature/*` → `dev` → `main` |
| Governance | Branch ruleset, PRs and required CI checks |
| Validation | GitHub Actions, JavaScript syntax checks and Node.js HTTP tests |
| Releases | Annotated tags `v1.0.0` and `v1.1.0` |
| Repository hygiene | `.gitignore`, `.gitattributes`, PR template |

## Application

The dependency-free HTTP application exposes `GET /` and `GET /health` (introduced in v1.1.0). Run `npm test` in a Node.js 24 environment or use the GitHub Actions workflow. No infrastructure deployment is required.

## Documentation

- [Git workflow and repository governance](docs/git-workflow.md)
- [Implementation and verification evidence](docs/verification.md)
- [Release history](CHANGELOG.md)

The implementation includes a documented branch synchronization following an unintended feature promotion. See the verification document for the root cause and corrective action.
