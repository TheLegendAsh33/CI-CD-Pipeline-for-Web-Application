#!/usr/bin/env bash
set -euo pipefail

cluster_name="${1:?cluster name is required}"
service_name="${2:?service name is required}"
task_definition_arn="${3:?task definition arn is required}"

aws ecs update-service \
  --cluster "${cluster_name}" \
  --service "${service_name}" \
  --task-definition "${task_definition_arn}" \
  --force-new-deployment >/dev/null

aws ecs wait services-stable \
  --cluster "${cluster_name}" \
  --services "${service_name}"

