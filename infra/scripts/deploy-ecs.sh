#!/usr/bin/env bash
set -euo pipefail

action="${1:-}"

if [[ "${action}" != "snapshot" ]]; then
  echo "Usage: $0 snapshot <cluster> <api-service> <web-service>" >&2
  exit 1
fi

cluster_name="${2:?cluster name is required}"
api_service_name="${3:?api service name is required}"
web_service_name="${4:?web service name is required}"

api_task_definition="$(
  aws ecs describe-services \
    --cluster "${cluster_name}" \
    --services "${api_service_name}" \
    --query "services[0].taskDefinition" \
    --output text
)"

web_task_definition="$(
  aws ecs describe-services \
    --cluster "${cluster_name}" \
    --services "${web_service_name}" \
    --query "services[0].taskDefinition" \
    --output text
)"

if [[ -n "${GITHUB_OUTPUT:-}" ]]; then
  {
    echo "api_previous_task_definition=${api_task_definition}"
    echo "web_previous_task_definition=${web_task_definition}"
  } >> "${GITHUB_OUTPUT}"
else
  echo "api_previous_task_definition=${api_task_definition}"
  echo "web_previous_task_definition=${web_task_definition}"
fi

