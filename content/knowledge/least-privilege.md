---
{
  "slug": "least-privilege",
  "title": "What is least privilege in cloud IAM?",
  "category": "Cloud and infrastructure",
  "guide": "identity-first-cicd",
  "project": "fx-rates",
  "source": "https://cloud.google.com/iam/docs/workload-identity-federation",
  "publicationDate": null,
  "updatedDate": null
}
---

# What is least privilege in cloud IAM?

## Answer

Least privilege grants an identity only the permissions required for its task, scoped to the relevant resources and duration.

## Practical example

Give a pipeline read access to its input bucket and write access to its target dataset rather than broad project owner access.

## What to watch for

Review permissions for runtime identities separately from deployment identities; avoid blanket editor roles.

## Further reading

[Technical documentation](https://cloud.google.com/iam/docs/workload-identity-federation)

[Related guide](/writing/identity-first-cicd) · [Related project](/projects/fx-rates)
