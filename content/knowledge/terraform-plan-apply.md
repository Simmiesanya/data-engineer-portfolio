---
{
  "slug": "terraform-plan-apply",
  "title": "What is the difference between Terraform plan and apply?",
  "category": "Cloud and infrastructure",
  "guide": "identity-first-cicd",
  "project": "fx-rates",
  "source": "https://developer.hashicorp.com/terraform/docs",
  "publicationDate": null,
  "updatedDate": null
}
---

# What is the difference between Terraform plan and apply?

## Answer

Plan previews proposed infrastructure changes; apply executes changes after confirmation or an approved saved plan.

## Practical example

Review dataset replacements, IAM modifications and deletions in a plan before applying to production.

## What to watch for

A plan can become stale when resources change. Treat plan artifacts as sensitive and verify the target environment.

## Further reading

[Technical documentation](https://developer.hashicorp.com/terraform/docs)

[Related guide](/writing/identity-first-cicd) · [Related project](/projects/fx-rates)
