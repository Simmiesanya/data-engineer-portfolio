---
{
  "slug": "airflow-catchup",
  "title": "What does catchup mean in Apache Airflow?",
  "category": "Data pipelines",
  "guide": "incremental-loading",
  "project": "school-attendance",
  "source": "https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html",
  "publicationDate": null,
  "updatedDate": null
}
---

# What does catchup mean in Apache Airflow?

## Answer

Catchup controls whether the scheduler creates runs for past eligible data intervals when a DAG is enabled. It is distinct from explicitly requesting a historical backfill.

## Practical example

A daily reporting DAG may catch up missed intervals if every task uses the run data interval rather than the current wall clock.

## What to watch for

Check the actual Airflow version and timetable behavior. A DAG that reads today’s file on every historical run is not suitable for catchup.

## Further reading

[Technical documentation](https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html)

[Related guide](/writing/incremental-loading) · [Related project](/projects/school-attendance)
