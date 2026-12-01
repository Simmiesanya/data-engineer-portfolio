---
{
  "slug": "surrogate-key",
  "title": "What is a surrogate key in a data warehouse?",
  "category": "Analytics and SQL",
  "guide": "star-schema-power-bi",
  "project": "life-expectancy",
  "source": "https://learn.microsoft.com/en-us/power-bi/guidance/star-schema",
  "publicationDate": null,
  "updatedDate": null
}
---

# What is a surrogate key in a data warehouse?

## Answer

A surrogate key is an internal identifier assigned to a warehouse row, independent of the source business identifier. It can distinguish historical versions and integrate multiple sources.

## Practical example

Assign a school-dimension surrogate key and preserve the original source school code as a business key.

## What to watch for

Surrogate keys do not replace uniqueness checks on business identity. Maintain stable mappings during reprocessing.

## Further reading

[Technical documentation](https://learn.microsoft.com/en-us/power-bi/guidance/star-schema)

[Related guide](/writing/star-schema-power-bi) · [Related project](/projects/life-expectancy)
