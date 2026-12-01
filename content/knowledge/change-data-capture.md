---
{
  "slug": "change-data-capture",
  "title": "What is change data capture (CDC)?",
  "category": "Data pipelines",
  "guide": "incremental-loading",
  "project": "school-attendance",
  "source": "https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html",
  "publicationDate": null,
  "updatedDate": null
}
---

# What is change data capture (CDC)?

## Answer

CDC captures inserts, updates and deletes from a source so downstream systems can replicate changes. It can use transaction logs, change tables or other source-supported mechanisms.

## Practical example

Apply ordered changes to a warehouse staging table by primary key, including deletion markers. Preserve source offsets for replay.

## What to watch for

An update timestamp alone often cannot capture deletes. Verify ordering, retention and restart behavior with the source connector.

## Further reading

[Technical documentation](https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html)

[Related guide](/writing/incremental-loading) · [Related project](/projects/school-attendance)
