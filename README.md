# Production-Ready CI/CD Pipeline for a Modern Web Application

This repository is a portfolio-grade DevOps project that demonstrates how to build, secure, containerize, and deploy a modern web application using React, Node.js, Docker, GitHub Actions, and AWS ECS.

## What is included

- React frontend built with Vite and TypeScript
- Node.js API built with Express and TypeScript
- Health and readiness endpoints for container orchestration
- Docker multi-stage builds for lightweight production images
- `docker-compose.yml` for local full-stack development
- Reusable GitHub Actions workflows for CI, security, and deployment
- Automated ECR push and ECS deployment for `develop` and `main`
- DevSecOps checks with `gitleaks`, `npm audit`, Trivy, and CodeQL
- ECS rollback automation and CloudWatch logging guidance

## Repository structure

```text
.
|-- .github/
|   |-- workflows/
|   |   |-- reusable-ci.yml
|   |   |-- reusable-security.yml
|   |   |-- reusable-deploy.yml
|   |   |-- develop.yml
|   |   |-- production.yml
|   |   `-- codeql.yml
|   `-- dependabot.yml
|-- apps/
|   |-- api/
|   `-- web/
|-- docs/
|   |-- architecture.md
|   |-- aws-deployment.md
|   `-- security-pipeline.md
|-- infra/
|   |-- ecs/
|   `-- scripts/
|-- docker-compose.yml
`-- README.md
```

## Application overview

### Frontend

- React 19 + Vite + TypeScript
- Reads environment variables through Vite
- Displays deployment metadata and live API status

### Backend

- Express + TypeScript
- Structured logging with `pino`
- Security middleware with `helmet`, `cors`, and `express-rate-limit`
- Health endpoints:
  - `GET /health`
  - `GET /ready`
  - `GET /api/status`

## Local development

### Prerequisites

- Node.js 22+
- npm 10+
- Docker Desktop or Docker Engine

### Run with npm

```bash
npm install
cp .env.example .env
npm run dev
```

Frontend runs on `http://localhost:5173` and the API runs on `http://localhost:4000`.

### Run with Docker Compose

```bash
cp .env.example .env
docker compose up --build
```

### Quality gates

```bash
npm run lint
npm run test
npm run build
```

## Docker strategy

### API container

- Multi-stage build with separate development, build, and production stages
- Production image only contains compiled output and production dependencies
- Built on `node:22-alpine`

### Frontend container

- Multi-stage build with Vite build stage
- Final image uses `nginxinc/nginx-unprivileged:alpine`
- Includes a `/health` route for ALB and ECS health checks

## GitHub Actions pipelines

### Development workflow

The development workflow runs on push or pull request to `develop` and:

1. Calls the reusable CI workflow.
2. Calls the reusable security workflow.
3. Deploys automatically to the development ECS services on push.

### Production workflow

The production workflow runs on push or pull request to `main`, plus version tags like `v1.2.0`, and:

1. Runs the same reusable CI and security workflows.
2. Builds and pushes production images to ECR.
3. Deploys to the production ECS services on successful validation.

### Reusable workflow design

- `reusable-ci.yml` handles install, lint, test, build, and artifact upload.
- `reusable-security.yml` handles secret detection, dependency audit, and filesystem scanning.
- `reusable-deploy.yml` handles AWS authentication, Docker buildx, ECR push, image scanning, ECS render, deploy, and rollback.

## DevSecOps controls

- `gitleaks` for secret detection
- `npm audit` for dependency vulnerability checks
- Trivy filesystem scans
- Trivy container image scans
- CodeQL static analysis
- Fail-fast behavior for high and critical vulnerabilities

More detail: [docs/security-pipeline.md](docs/security-pipeline.md)

## AWS deployment model

This project targets Amazon ECS on Fargate.

### Runtime layout

1. `portfolio-api` ECS service exposes port `4000`.
2. `portfolio-web` ECS service exposes port `8080`.
3. An Application Load Balancer routes traffic to both services.
4. CloudWatch Logs collects structured container logs.

### Required GitHub repository variables

Set these as repository variables or GitHub environment variables:

- `AWS_REGION`
- `AWS_GITHUB_OIDC_ROLE_ARN`
- `ECS_CLUSTER`
- `ECS_SERVICE_API_DEV`
- `ECS_SERVICE_WEB_DEV`
- `ECS_SERVICE_API_PROD`
- `ECS_SERVICE_WEB_PROD`
- `ECR_REPOSITORY_API`
- `ECR_REPOSITORY_WEB`
- `PUBLIC_API_URL_DEV`
- `PUBLIC_API_URL_PROD`
- `API_LOG_GROUP_DEV`
- `WEB_LOG_GROUP_DEV`
- `API_LOG_GROUP_PROD`
- `WEB_LOG_GROUP_PROD`
- `ECS_TASK_EXECUTION_ROLE_ARN`
- `ECS_TASK_ROLE_ARN`

### Required GitHub secrets

- `API_CORS_ORIGIN_DEV`
- `API_CORS_ORIGIN_PROD`

### AWS bootstrap

The repository includes helper scripts:

- [`infra/scripts/bootstrap-aws.sh`](infra/scripts/bootstrap-aws.sh)
- [`infra/scripts/deploy-ecs.sh`](infra/scripts/deploy-ecs.sh)
- [`infra/scripts/rollback-ecs.sh`](infra/scripts/rollback-ecs.sh)
- [`infra/scripts/prepare-task-def.sh`](infra/scripts/prepare-task-def.sh)

More detail: [docs/aws-deployment.md](docs/aws-deployment.md)

## CI/CD architecture

```mermaid
flowchart LR
  A["Push to develop or main"] --> B["Reusable CI workflow"]
  B --> C["Lint + test + build"]
  C --> D["Reusable security workflow"]
  D --> E["Docker buildx and push to ECR"]
  E --> F["Trivy image scanning"]
  F --> G["Reusable ECS deployment workflow"]
  G --> H["Amazon ECS services"]
  H --> I["CloudWatch logs and ALB health checks"]
```

More detail: [docs/architecture.md](docs/architecture.md)

## Version tagging strategy

The deployment workflow publishes multiple tags:

- `dev-<run-number>-<sha>` for development deployments
- `prod-<run-number>-<sha>` for production deployments
- `<full-github-sha>` for traceability
- `latest-development` and `latest-production` for environment-specific convenience
- Git tag names such as `v1.2.0` when the workflow is triggered from a version tag

This makes it easy to trace an ECS task back to a commit, a pipeline run, or a release tag.

## Logging and monitoring basics

- `pino` provides structured JSON logs from the API.
- ECS task definitions ship logs to CloudWatch.
- ALB and ECS rely on `/health` and `/ready` style checks for fast detection of unhealthy tasks.
- You can extend this project with CloudWatch alarms, X-Ray tracing, or Prometheus/OpenTelemetry instrumentation.

## Branch protection recommendations

Use GitHub branch protection and environment rules:

1. Protect `main` and `develop`.
2. Require pull requests before merging.
3. Require status checks from CI, security, and CodeQL.
4. Require signed commits if your team uses them.
5. Add production environment reviewers for manual approval before `main` deploys if desired.
6. Restrict who can push to protected branches.

## Resume and portfolio talking points

This project demonstrates:

- Monorepo application structuring
- Containerized full-stack delivery
- GitHub Actions reusable workflow design
- AWS ECS deployment automation
- DevSecOps integration with fail-fast policy
- Release traceability and rollback planning

## Next improvements

If you want to push this project further, the next strong upgrades would be:

1. Add Terraform or AWS CDK for full infrastructure as code.
2. Add end-to-end browser tests in CI.
3. Move app secrets to AWS Secrets Manager or SSM Parameter Store.
4. Add OpenTelemetry traces and dashboards.
