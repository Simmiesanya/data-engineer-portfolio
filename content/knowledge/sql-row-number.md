---
{
  "slug": "sql-row-number",
  "title": "How can ROW_NUMBER remove duplicate SQL records?",
  "category": "Analytics and SQL",
  "guide": "star-schema-power-bi",
  "project": "life-expectancy",
  "source": "https://www.postgresql.org/docs/current/",
  "publicationDate": null,
  "updatedDate": null
}
---

# How can ROW_NUMBER remove duplicate SQL records?

## Answer

ROW_NUMBER assigns a sequence within each partition according to the specified ordering. Filtering to row number one can select a canonical version for each business key.

## Practical example

Partition by pupil, school and day and order by update timestamp plus reliable source sequence descending.

## What to watch for

A tie without a deterministic rule can produce inconsistent results. Resolve conflicting versions rather than arbitrarily hiding them.

## Further reading

[Technical documentation](https://www.postgresql.org/docs/current/)

[Related guide](/writing/star-schema-power-bi) · [Related project](/projects/life-expectancy)
