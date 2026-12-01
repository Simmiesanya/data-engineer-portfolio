---
{
  "slug": "terraform-state",
  "title": "What is Terraform state?",
  "category": "Cloud and infrastructure",
  "guide": "identity-first-cicd",
  "project": "fx-rates",
  "source": "https://developer.hashicorp.com/terraform/docs",
  "publicationDate": null,
  "updatedDate": null
}
---

# What is Terraform state?

## Answer

Terraform state maps configuration to managed infrastructure resources and records information Terraform needs to plan changes. It may contain sensitive attributes.

## Practical example

Store production state in a protected remote backend with controlled access and applicable locking; keep separate environments isolated.

## What to watch for

Do not commit state to a public repository. A lost state file is not the same as deleted cloud resources, but recovery can be complex.

## Further reading

[Technical documentation](https://developer.hashicorp.com/terraform/docs)

[Related guide](/writing/identity-first-cicd) · [Related project](/projects/fx-rates)
