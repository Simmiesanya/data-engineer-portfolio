---
{
  "slug": "schema-drift-example",
  "title": "What is an example of schema drift?",
  "category": "Ingestion and reliability",
  "guide": "api-ingestion-reliability",
  "project": "fx-rates",
  "source": "https://cloud.google.com/pubsub/docs/overview",
  "publicationDate": null,
  "updatedDate": null
}
---

# What is an example of schema drift?

## Answer

Schema drift occurs when the source changes fields, types or meaning over time. A compatible change can be accepted under policy; an incompatible one requires handling.

## Practical example

An API changes rate from a numeric value to a string including a currency symbol. Flag the change and update parsing after agreeing on semantics.

## What to watch for

Blind coercion may hide incorrect units or malformed values. Preserve validation diagnostics and review the contract.

## Further reading

[Technical documentation](https://cloud.google.com/pubsub/docs/overview)

[Related guide](/writing/api-ingestion-reliability) · [Related project](/projects/fx-rates)
