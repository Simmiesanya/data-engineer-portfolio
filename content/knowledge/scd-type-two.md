---
{
  "slug": "scd-type-two",
  "title": "What is a Type 2 slowly changing dimension?",
  "category": "Analytics and SQL",
  "guide": "star-schema-power-bi",
  "project": "life-expectancy",
  "source": "https://learn.microsoft.com/en-us/power-bi/guidance/star-schema",
  "publicationDate": null,
  "updatedDate": null
}
---

# What is a Type 2 slowly changing dimension?

## Answer

Type 2 creates a new dimension version when selected attributes change and stores effective intervals or equivalent version information.

## Practical example

Keep previous and current school assignments, then associate attendance facts with the version valid on the attendance date.

## What to watch for

Prevent overlapping effective intervals and handle late corrections. Joining only on natural key may return multiple versions.

## Further reading

[Technical documentation](https://learn.microsoft.com/en-us/power-bi/guidance/star-schema)

[Related guide](/writing/star-schema-power-bi) · [Related project](/projects/life-expectancy)
