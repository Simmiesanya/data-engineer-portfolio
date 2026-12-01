---
{
  "slug": "pipeline-staging",
  "title": "Why use a staging layer in ETL?",
  "category": "Data pipelines",
  "guide": "incremental-loading",
  "project": "school-attendance",
  "source": "https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html",
  "publicationDate": null,
  "updatedDate": null
}
---

# Why use a staging layer in ETL?

## Answer

Staging separates ingestion from curated publication. It provides a boundary for type normalization, validation, deduplication and inspection before changes reach business models.

## Practical example

Load raw attendance snapshots to staging, check identifiers and dates, then merge only accepted records into fact tables.

## What to watch for

Staging is not automatically a backup. Define retention, access restrictions and how to reconstruct a source batch.

## Further reading

[Technical documentation](https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html)

[Related guide](/writing/incremental-loading) · [Related project](/projects/school-attendance)
