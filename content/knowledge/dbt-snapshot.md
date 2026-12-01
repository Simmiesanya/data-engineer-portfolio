---
{
  "slug": "dbt-snapshot",
  "title": "What is a dbt snapshot?",
  "category": "Warehouse and dbt",
  "guide": "dbt-data-quality",
  "project": "school-attendance",
  "source": "https://docs.getdbt.com/docs/build/snapshots",
  "publicationDate": null,
  "updatedDate": null
}
---

# What is a dbt snapshot?

## Answer

A dbt snapshot records changes to mutable source records over time, allowing historical versions to be queried. It commonly uses Type 2 slowly changing dimension techniques.

## Practical example

Track school assignment changes using a stable identifier and a reliable update timestamp or checked attributes.

## What to watch for

A snapshot can only observe states available when it runs. It may miss intermediate changes between snapshots.

## Further reading

[Technical documentation](https://docs.getdbt.com/docs/build/snapshots)

[Related guide](/writing/dbt-data-quality) · [Related project](/projects/school-attendance)
