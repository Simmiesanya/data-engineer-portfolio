---
{
  "slug": "workload-identity-federation",
  "title": "What is Google Cloud Workload Identity Federation?",
  "category": "Cloud and infrastructure",
  "guide": "identity-first-cicd",
  "project": "fx-rates",
  "source": "https://cloud.google.com/iam/docs/workload-identity-federation",
  "publicationDate": null,
  "updatedDate": null
}
---

# What is Google Cloud Workload Identity Federation?

## Answer

Workload Identity Federation lets external workloads exchange trusted identity tokens for short-lived Google Cloud credentials, avoiding the need for long-lived service-account keys.

## Practical example

Restrict a GitHub Actions federation provider to approved repository and environment claims, then grant only required deployment permissions.

## What to watch for

Federation is not automatic authorization. Narrow attribute conditions, impersonation permissions and resource roles.

## Further reading

[Technical documentation](https://cloud.google.com/iam/docs/workload-identity-federation)

[Related guide](/writing/identity-first-cicd) · [Related project](/projects/fx-rates)
