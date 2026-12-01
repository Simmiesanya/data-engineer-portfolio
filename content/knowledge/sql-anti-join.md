---
{
  "slug": "sql-anti-join",
  "title": "What is an anti-join in SQL?",
  "category": "Analytics and SQL",
  "guide": "star-schema-power-bi",
  "project": "life-expectancy",
  "source": "https://www.postgresql.org/docs/current/",
  "publicationDate": null,
  "updatedDate": null
}
---

# What is an anti-join in SQL?

## Answer

An anti-join returns rows in one relation that have no matching row in another. NOT EXISTS is a common way to express it.

## Practical example

Identify source attendance keys missing from the target fact table before publishing a reconciliation report.

## What to watch for

Be careful with NOT IN when the comparison set contains NULL values. Define comparison keys and null policy explicitly.

## Further reading

[Technical documentation](https://www.postgresql.org/docs/current/)

[Related guide](/writing/star-schema-power-bi) · [Related project](/projects/life-expectancy)
