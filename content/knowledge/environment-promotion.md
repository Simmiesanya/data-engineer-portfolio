---
{
  "slug": "environment-promotion",
  "title": "What is environment promotion in CI/CD?",
  "category": "Cloud and infrastructure",
  "guide": "identity-first-cicd",
  "project": "fx-rates",
  "source": "https://cloud.google.com/iam/docs/workload-identity-federation",
  "publicationDate": null,
  "updatedDate": null
}
---

# What is environment promotion in CI/CD?

## Answer

Environment promotion moves a reviewed artifact or configuration through development, QA and production under defined quality and approval controls.

## Practical example

Validate a DAG package in QA, then promote the same version to production using a scoped identity.

## What to watch for

Avoid rebuilding different content for each environment without traceability. Configuration differences must be deliberate.

## Further reading

[Technical documentation](https://cloud.google.com/iam/docs/workload-identity-federation)

[Related guide](/writing/identity-first-cicd) · [Related project](/projects/fx-rates)
