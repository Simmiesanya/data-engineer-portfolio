---
{
  "slug": "dbt-source-freshness",
  "title": "How does dbt source freshness work?",
  "category": "Warehouse and dbt",
  "guide": "dbt-data-quality",
  "project": "school-attendance",
  "source": "https://docs.getdbt.com/docs/build/sources",
  "publicationDate": null,
  "updatedDate": null
}
---

# How does dbt source freshness work?

## Answer

Source freshness evaluates the age of source data against configured warning and error thresholds, using supported loaded-at information. It checks whether data is arriving within expectations.

## Practical example

Set a daily source freshness threshold based on the reporting cutoff and run freshness checks before building dependent marts.

## What to watch for

Fresh data can still be incomplete or incorrect. Pair freshness with row counts, contract checks and reconciliation.

## Further reading

[Technical documentation](https://docs.getdbt.com/docs/build/sources)

[Related guide](/writing/dbt-data-quality) · [Related project](/projects/school-attendance)
