---
{
  "slug": "service-account-keys",
  "title": "Why avoid long-lived cloud service-account keys?",
  "category": "Cloud and infrastructure",
  "guide": "identity-first-cicd",
  "project": "fx-rates",
  "source": "https://cloud.google.com/iam/docs/workload-identity-federation",
  "publicationDate": null,
  "updatedDate": null
}
---

# Why avoid long-lived cloud service-account keys?

## Answer

Long-lived keys can be copied and reused until disabled or expired. Short-lived identity-based credentials reduce the duration and distribution of secret material.

## Practical example

Replace a JSON key stored in CI secrets with an approved federated workload identity and least-privilege deployment role.

## What to watch for

Keyless authentication does not remove the need for IAM restrictions, audit logging or incident response.

## Further reading

[Technical documentation](https://cloud.google.com/iam/docs/workload-identity-federation)

[Related guide](/writing/identity-first-cicd) · [Related project](/projects/fx-rates)
