---
{
  "slug": "api-payload-validation",
  "title": "How do you validate JSON API payloads?",
  "category": "Ingestion and reliability",
  "guide": "api-ingestion-reliability",
  "project": "fx-rates",
  "source": "https://json-schema.org/understanding-json-schema/",
  "publicationDate": null,
  "updatedDate": null
}
---

# How do you validate JSON API payloads?

## Answer

Validate required fields, expected types, units, identifiers and business constraints before publishing a transformed record. Keep invalid records separate for diagnosis.

## Practical example

Check that an exchange rate is positive, currency codes are expected and the observed timestamp is parseable before loading.

## What to watch for

A valid JSON document may violate business rules. Never silently replace a missing rate with zero.

## Further reading

[Technical documentation](https://json-schema.org/understanding-json-schema/)

[Related guide](/writing/api-ingestion-reliability) · [Related project](/projects/fx-rates)
