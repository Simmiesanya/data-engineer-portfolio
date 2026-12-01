---
{
  "slug": "dbt-model",
  "title": "What is a dbt model?",
  "category": "Warehouse and dbt",
  "guide": "dbt-data-quality",
  "project": "school-attendance",
  "source": "https://docs.getdbt.com/docs/build/data-tests",
  "publicationDate": null,
  "updatedDate": null
}
---

# What is a dbt model?

## Answer

A dbt model is a transformation defined in SQL or supported Python model code that dbt builds into a data platform relation according to its materialization. Models can reference other models through declared dependencies.

## Practical example

Build a staging model that normalizes attendance fields, then a mart that joins approved attendance facts to dimensions.

## What to watch for

dbt transformations need a configured platform and source data. dbt does not itself extract every source API.

## Further reading

[Technical documentation](https://docs.getdbt.com/docs/build/data-tests)

[Related guide](/writing/dbt-data-quality) · [Related project](/projects/school-attendance)
