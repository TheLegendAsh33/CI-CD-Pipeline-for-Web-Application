# Security Workflow Explanation

This project treats security as part of the delivery path rather than an afterthought.

## Controls included

1. `gitleaks` checks the full repository history in CI for accidentally committed secrets.
2. `npm audit --workspaces --audit-level=high` fails the build on high or critical dependency vulnerabilities.
3. Trivy filesystem scanning reviews the repository, manifests, and lockfile for vulnerable packages and misconfigurations.
4. Trivy image scanning inspects the built API and web container images before ECS deployment.
5. CodeQL runs on both `develop` and `main` to provide static analysis for JavaScript and TypeScript.
6. GitHub Environments can be configured with required reviewers for production approvals.

## Recommended secret storage model

1. Use GitHub OIDC for AWS authentication so long-lived cloud credentials are not stored in GitHub.
2. Store environment-specific app values in GitHub environment secrets and repository variables.
3. Move application secrets to AWS Secrets Manager or SSM Parameter Store if the project grows beyond demo scope.

