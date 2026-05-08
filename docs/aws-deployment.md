# AWS ECS Deployment Guide

## Recommended AWS target

Use Amazon ECS on Fargate with:

1. One ECS service for the API container.
2. One ECS service for the frontend container.
3. An Application Load Balancer with separate target groups for ports `4000` and `8080`.
4. CloudWatch log groups for both services.
5. ECR repositories for the API and web images.

## Initial setup steps

1. Create a VPC with public and private subnets across at least two availability zones.
2. Create an Application Load Balancer with HTTPS listeners and host/path routing.
3. Create ECR repositories using [`infra/scripts/bootstrap-aws.sh`](../infra/scripts/bootstrap-aws.sh).
4. Create an ECS cluster and Fargate services with deployment circuit breaker enabled.
5. Create IAM roles:
   - `ecsTaskExecutionRole` with ECR pull and CloudWatch Logs permissions.
   - Task role for app-specific AWS access if needed.
   - GitHub OIDC deployment role trusted by `token.actions.githubusercontent.com`.
6. Configure GitHub repository variables and secrets listed in the main README.

## Rollback strategy

1. ECS should have deployment circuit breaker with rollback enabled.
2. The GitHub deployment workflow snapshots the current task definitions before rollout.
3. If any deployment step fails, [`infra/scripts/rollback-ecs.sh`](../infra/scripts/rollback-ecs.sh) restores the previous task definition.

