---
{
  "slug": "warehouse-grain",
  "title": "What is the grain of a data warehouse fact table?",
  "category": "Warehouse and dbt",
  "guide": "dbt-data-quality",
  "project": "school-attendance",
  "source": "https://docs.getdbt.com/docs/build/data-tests",
  "publicationDate": null,
  "updatedDate": null
}
---

# What is the grain of a data warehouse fact table?

## Answer

Grain is the precise meaning of one row in a fact table. It determines which keys, measures and joins are valid.

## Practical example

Declare one row per pupil, school and attendance date before selecting primary keys or aggregating attendance counts.

## What to watch for

Mixing daily and monthly records in one undifferentiated fact table risks double-counting and ambiguous reporting.

## Further reading

[Technical documentation](https://docs.getdbt.com/docs/build/data-tests)

[Related guide](/writing/dbt-data-quality) · [Related project](/projects/school-attendance)
