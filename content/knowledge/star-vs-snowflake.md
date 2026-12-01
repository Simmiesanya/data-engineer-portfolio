---
{
  "slug": "star-vs-snowflake",
  "title": "What is the difference between star and snowflake schemas?",
  "category": "Analytics and SQL",
  "guide": "star-schema-power-bi",
  "project": "life-expectancy",
  "source": "https://learn.microsoft.com/en-us/power-bi/guidance/star-schema",
  "publicationDate": null,
  "updatedDate": null
}
---

# What is the difference between star and snowflake schemas?

## Answer

A star schema connects facts to relatively denormalized dimensions, while a snowflake schema normalizes dimensions into additional related tables.

## Practical example

A star model may store region directly on the school dimension; a snowflake model may link school to a separate region table.

## What to watch for

More normalized does not automatically mean faster or clearer for BI. Choose based on governance, model usability and measured performance.

## Further reading

[Technical documentation](https://learn.microsoft.com/en-us/power-bi/guidance/star-schema)

[Related guide](/writing/star-schema-power-bi) · [Related project](/projects/life-expectancy)
