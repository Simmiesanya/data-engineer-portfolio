---
{
  "slug": "bigquery-dry-run",
  "title": "What is a BigQuery dry run?",
  "category": "Warehouse and dbt",
  "guide": "dbt-data-quality",
  "project": "school-attendance",
  "source": "https://cloud.google.com/bigquery/docs/best-practices-performance-compute",
  "publicationDate": null,
  "updatedDate": null
}
---

# What is a BigQuery dry run?

## Answer

A dry run validates a query and estimates bytes processed without executing the normal query workload. It is useful when reviewing on-demand scan cost.

## Practical example

Dry-run a report query before and after adding a partition predicate and removing unnecessary selected columns.

## What to watch for

Estimates are not always exact, especially with certain clustered or external tables. Billing depends on pricing model and actual usage.

## Further reading

[Technical documentation](https://cloud.google.com/bigquery/docs/best-practices-performance-compute)

[Related guide](/writing/dbt-data-quality) · [Related project](/projects/school-attendance)
