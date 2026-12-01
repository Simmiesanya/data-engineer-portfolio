---
{
  "slug": "pipeline-backfill",
  "title": "What is a backfill in a data pipeline?",
  "category": "Data pipelines",
  "guide": "incremental-loading",
  "project": "school-attendance",
  "source": "https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html",
  "publicationDate": null,
  "updatedDate": null
}
---

# What is a backfill in a data pipeline?

## Answer

A backfill deliberately processes historical intervals that were missed or need recalculation. It should be bounded, replay-safe and coordinated with current runs.

## Practical example

If attendance for one week is corrected, rebuild only the seven affected date partitions and rerun dependent aggregates.

## What to watch for

Do not simply reset every checkpoint or overwrite unrelated partitions. Check resource limits and reconcile the corrected output.

## Further reading

[Technical documentation](https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html)

[Related guide](/writing/incremental-loading) · [Related project](/projects/school-attendance)
