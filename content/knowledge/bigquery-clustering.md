---
{
  "slug": "bigquery-clustering",
  "title": "What is clustering in BigQuery?",
  "category": "Warehouse and dbt",
  "guide": "dbt-data-quality",
  "project": "school-attendance",
  "source": "https://cloud.google.com/bigquery/docs/best-practices-performance-compute",
  "publicationDate": null,
  "updatedDate": null
}
---

# What is clustering in BigQuery?

## Answer

Clustering organizes storage blocks using selected columns so BigQuery can skip irrelevant blocks for suitable filters. It can complement table partitioning.

## Practical example

Partition a transaction fact by date and cluster by frequently filtered customer or account keys after analyzing real query patterns.

## What to watch for

Clustering is not a traditional B-tree index. Benefit depends on data distribution, table size and query predicates.

## Further reading

[Technical documentation](https://cloud.google.com/bigquery/docs/best-practices-performance-compute)

[Related guide](/writing/dbt-data-quality) · [Related project](/projects/school-attendance)
