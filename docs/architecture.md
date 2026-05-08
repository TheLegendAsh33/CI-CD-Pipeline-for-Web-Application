# CI/CD Architecture

```mermaid
flowchart LR
  A["Developer push or pull request"] --> B["GitHub Actions reusable CI"]
  B --> C["Lint + tests + build"]
  C --> D["Reusable security workflow"]
  D --> E["npm audit + gitleaks + Trivy fs + CodeQL"]
  E --> F["Docker buildx"]
  F --> G["Push images to Amazon ECR"]
  G --> H["Trivy image scanning"]
  H --> I["ECS deploy workflow"]
  I --> J["Amazon ECS services"]
  J --> K["CloudWatch logs and ALB health checks"]
```

## Flow summary

1. Code pushed to `develop` or `main` triggers a branch-specific workflow.
2. The workflow calls reusable CI logic to install dependencies, lint, test, and build both apps.
3. Security gates run before deployment and fail fast on high or critical findings.
4. Docker images are built with cache-aware multi-stage builds and pushed to Amazon ECR.
5. ECS task definitions are rendered with the new image tags and deployed to the target environment.
6. If deployment fails, the GitHub workflow reverts the ECS service to the previous task definition.

