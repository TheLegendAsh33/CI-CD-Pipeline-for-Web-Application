#!/usr/bin/env bash
set -euo pipefail

template_path="${1:?template path is required}"
output_path="${2:?output path is required}"
aws_region="${3:?aws region is required}"
execution_role_arn="${4:?execution role arn is required}"
task_role_arn="${5:?task role arn is required}"
log_group="${6:?log group is required}"
task_family="${7:?task family is required}"

sed \
  -e "s|__AWS_REGION__|${aws_region}|g" \
  -e "s|__TASK_EXECUTION_ROLE_ARN__|${execution_role_arn}|g" \
  -e "s|__TASK_ROLE_ARN__|${task_role_arn}|g" \
  -e "s|__LOG_GROUP__|${log_group}|g" \
  -e "s|__TASK_FAMILY__|${task_family}|g" \
  "${template_path}" > "${output_path}"

