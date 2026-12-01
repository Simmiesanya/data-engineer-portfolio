---
{
  "slug": "dbt-unique-not-null",
  "title": "What do dbt unique and not_null tests check?",
  "category": "Warehouse and dbt",
  "guide": "dbt-data-quality",
  "project": "school-attendance",
  "source": "https://docs.getdbt.com/docs/build/data-tests",
  "publicationDate": null,
  "updatedDate": null
}
---

# What do dbt unique and not_null tests check?

## Answer

A uniqueness test detects duplicate values for the tested column, while a not-null test detects missing values. They help enforce key expectations in a model.

## Practical example

Apply both to a surrogate dimension key; for compound business keys use a suitable composite uniqueness test or SQL test.

## What to watch for

Unique and non-null identifiers do not guarantee correct semantics. Check foreign keys and business rules as well.

## Further reading

[Technical documentation](https://docs.getdbt.com/docs/build/data-tests)

[Related guide](/writing/dbt-data-quality) · [Related project](/projects/school-attendance)
