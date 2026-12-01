---
{
  "slug": "etl-vs-elt",
  "title": "What is the difference between ETL and ELT?",
  "category": "Data pipelines",
  "guide": "incremental-loading",
  "project": "school-attendance",
  "source": "https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html",
  "publicationDate": null,
  "updatedDate": null
}
---

# What is the difference between ETL and ELT?

## Answer

ETL transforms data before loading into the analytical destination; ELT loads raw or lightly processed data first and transforms it in the destination. The choice depends on data sensitivity, warehouse capability and transformation complexity.

## Practical example

A CSV attendance pipeline may clean identifiers in staging before loading facts; a BigQuery ELT pipeline can load raw events then build dbt models.

## What to watch for

ELT does not mean accepting invalid or sensitive data without controls. Both patterns need validation, access restrictions and recovery.

## Further reading

[Technical documentation](https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html)

[Related guide](/writing/incremental-loading) · [Related project](/projects/school-attendance)
