---
{
  "slug": "dbt-materialization",
  "title": "What are dbt materializations?",
  "category": "Warehouse and dbt",
  "guide": "dbt-data-quality",
  "project": "school-attendance",
  "source": "https://docs.getdbt.com/docs/build/materializations",
  "publicationDate": null,
  "updatedDate": null
}
---

# What are dbt materializations?

## Answer

Materializations determine how dbt represents a model in the target platform, such as a view, table, incremental relation or ephemeral expression. Supported options depend on the adapter.

## Practical example

Use a view for lightweight staging and a table or incremental model for expensive reporting transformations after measuring performance.

## What to watch for

A view may shift compute cost to each reader; incremental models need correct change and merge logic.

## Further reading

[Technical documentation](https://docs.getdbt.com/docs/build/materializations)

[Related guide](/writing/dbt-data-quality) · [Related project](/projects/school-attendance)
