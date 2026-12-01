---
{
  "slug": "dbt-relationships-test",
  "title": "What does a dbt relationships test validate?",
  "category": "Warehouse and dbt",
  "guide": "dbt-data-quality",
  "project": "school-attendance",
  "source": "https://docs.getdbt.com/docs/build/data-tests",
  "publicationDate": null,
  "updatedDate": null
}
---

# What does a dbt relationships test validate?

## Answer

A relationships test checks whether non-null values in one relation correspond to values in a referenced relation. It is useful for referential integrity checks.

## Practical example

Verify that every non-null school key in the attendance fact exists in the school dimension.

## What to watch for

Decide explicitly whether null or unknown keys are allowed. Check dimension uniqueness separately to prevent multiplying fact rows.

## Further reading

[Technical documentation](https://docs.getdbt.com/docs/build/data-tests)

[Related guide](/writing/dbt-data-quality) · [Related project](/projects/school-attendance)
