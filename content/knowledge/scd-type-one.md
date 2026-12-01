---
{
  "slug": "scd-type-one",
  "title": "What is a Type 1 slowly changing dimension?",
  "category": "Analytics and SQL",
  "guide": "star-schema-power-bi",
  "project": "life-expectancy",
  "source": "https://learn.microsoft.com/en-us/power-bi/guidance/star-schema",
  "publicationDate": null,
  "updatedDate": null
}
---

# What is a Type 1 slowly changing dimension?

## Answer

Type 1 updates an existing dimension attribute to its latest value and does not preserve that attribute’s prior value in the dimension itself.

## Practical example

Correct a spelling error in a school name without creating a new historical school version.

## What to watch for

Use Type 2 or another history mechanism for attributes that must reproduce historical business classifications.

## Further reading

[Technical documentation](https://learn.microsoft.com/en-us/power-bi/guidance/star-schema)

[Related guide](/writing/star-schema-power-bi) · [Related project](/projects/life-expectancy)
