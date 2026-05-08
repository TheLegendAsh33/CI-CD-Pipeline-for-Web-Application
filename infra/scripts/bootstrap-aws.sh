#!/usr/bin/env bash
set -euo pipefail

aws_region="${AWS_REGION:?AWS_REGION is required}"
ecs_cluster="${ECS_CLUSTER:?ECS_CLUSTER is required}"
api_repository="${ECR_REPOSITORY_API:-portfolio-api}"
web_repository="${ECR_REPOSITORY_WEB:-portfolio-web}"
api_log_group="${API_LOG_GROUP:-/ecs/portfolio-api}"
web_log_group="${WEB_LOG_GROUP:-/ecs/portfolio-web}"

create_repo_if_missing() {
  local repo_name="$1"

  if ! aws ecr describe-repositories --repository-names "${repo_name}" --region "${aws_region}" >/dev/null 2>&1; then
    aws ecr create-repository \
      --repository-name "${repo_name}" \
      --image-scanning-configuration scanOnPush=true \
      --region "${aws_region}" >/dev/null
  fi
}

create_log_group_if_missing() {
  local group_name="$1"

  if ! aws logs describe-log-groups --log-group-name-prefix "${group_name}" --region "${aws_region}" | grep -q "${group_name}"; then
    aws logs create-log-group --log-group-name "${group_name}" --region "${aws_region}" >/dev/null
  fi
}

if ! aws ecs describe-clusters --clusters "${ecs_cluster}" --region "${aws_region}" | grep -q "\"clusterName\": \"${ecs_cluster}\""; then
  aws ecs create-cluster --cluster-name "${ecs_cluster}" --region "${aws_region}" >/dev/null
fi

create_repo_if_missing "${api_repository}"
create_repo_if_missing "${web_repository}"
create_log_group_if_missing "${api_log_group}"
create_log_group_if_missing "${web_log_group}"

echo "AWS bootstrap completed for cluster ${ecs_cluster} in ${aws_region}."

