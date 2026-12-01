---
{
  "slug": "dax-measure-vs-column",
  "title": "How do DAX measures differ from calculated columns?",
  "category": "Analytics and SQL",
  "guide": "star-schema-power-bi",
  "project": "life-expectancy",
  "source": "https://learn.microsoft.com/en-us/dax/dax-overview",
  "publicationDate": null,
  "updatedDate": null
}
---

# How do DAX measures differ from calculated columns?

## Answer

A measure evaluates under report filter context, whereas a calculated column is computed per row and generally stored in an imported semantic model.

## Practical example

Use a measure to calculate attendance percentage under date and school filters; use a column for a stable per-row categorization.

## What to watch for

A calculated column cannot substitute for a dynamic aggregate. Ratios should normally use aggregated numerator and denominator.

## Further reading

[Technical documentation](https://learn.microsoft.com/en-us/dax/dax-overview)

[Related guide](/writing/star-schema-power-bi) · [Related project](/projects/life-expectancy)
