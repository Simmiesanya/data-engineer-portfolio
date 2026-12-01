---
{
  "slug": "bigquery-partitioning",
  "title": "What is partitioning in BigQuery?",
  "category": "Warehouse and dbt",
  "guide": "dbt-data-quality",
  "project": "school-attendance",
  "source": "https://cloud.google.com/bigquery/docs/best-practices-performance-compute",
  "publicationDate": null,
  "updatedDate": null
}
---

# What is partitioning in BigQuery?

## Answer

Partitioning divides a table by a supported partition key such as a date or timestamp. Filtering relevant partitions can reduce the amount of data read.

## Practical example

Partition attendance facts by attendance_date and use a bounded date predicate for a monthly report.

## What to watch for

Partitioning does not guarantee savings if queries omit the partition filter or use expressions that prevent pruning.

## Further reading

[Technical documentation](https://cloud.google.com/bigquery/docs/best-practices-performance-compute)

[Related guide](/writing/dbt-data-quality) · [Related project](/projects/school-attendance)
