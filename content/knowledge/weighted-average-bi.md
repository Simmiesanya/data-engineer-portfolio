---
{
  "slug": "weighted-average-bi",
  "title": "Why use weighted averages in analytics?",
  "category": "Analytics and SQL",
  "guide": "star-schema-power-bi",
  "project": "life-expectancy",
  "source": "https://learn.microsoft.com/en-us/power-bi/guidance/star-schema",
  "publicationDate": null,
  "updatedDate": null
}
---

# Why use weighted averages in analytics?

## Answer

A weighted average reflects the relative importance or population size of each observation by dividing the sum of value times weight by the sum of weights.

## Practical example

When combining regional indicators, use appropriate population weights if the analytical definition calls for a population-weighted estimate.

## What to watch for

Do not treat an unweighted average of country rates as a population-wide rate. Confirm denominator, coverage and units first.

## Further reading

[Technical documentation](https://learn.microsoft.com/en-us/power-bi/guidance/star-schema)

[Related guide](/writing/star-schema-power-bi) · [Related project](/projects/life-expectancy)
