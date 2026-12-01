---
{
  "slug": "airflow-dag",
  "title": "What is an Apache Airflow DAG?",
  "category": "Data pipelines",
  "guide": "incremental-loading",
  "project": "school-attendance",
  "source": "https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html",
  "publicationDate": null,
  "updatedDate": null
}
---

# What is an Apache Airflow DAG?

## Answer

An Airflow DAG defines a directed acyclic graph of tasks and dependencies, along with scheduling configuration. It describes workflow order rather than executing every transformation inside the scheduler.

## Practical example

An attendance DAG may extract CSVs, validate staging data, load dimensions and load facts in that dependency order.

## What to watch for

A DAG succeeding does not prove data correctness. Add checks and avoid expensive work at DAG import time.

## Further reading

[Technical documentation](https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html)

[Related guide](/writing/incremental-loading) · [Related project](/projects/school-attendance)
