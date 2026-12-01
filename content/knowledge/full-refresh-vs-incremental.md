---
{
  "slug": "full-refresh-vs-incremental",
  "title": "When should you use a full refresh instead of an incremental load?",
  "category": "Data pipelines",
  "guide": "incremental-loading",
  "project": "school-attendance",
  "source": "https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html",
  "publicationDate": null,
  "updatedDate": null
}
---

# When should you use a full refresh instead of an incremental load?

## Answer

A full refresh reconstructs the complete target, whereas an incremental load processes only changed data. Full refresh can be simpler when data is small or the source lacks a dependable change signal.

## Practical example

Rebuild a small reference table nightly, but merge changes into a large attendance fact table. Compare counts and business totals after both approaches.

## What to watch for

Use an atomic swap or equivalent if readers must never see a partially rebuilt table. Large full refreshes can be costly.

## Further reading

[Technical documentation](https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html)

[Related guide](/writing/incremental-loading) · [Related project](/projects/school-attendance)
