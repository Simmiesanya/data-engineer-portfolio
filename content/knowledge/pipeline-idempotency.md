---
{
  "slug": "pipeline-idempotency",
  "title": "What does idempotency mean in data engineering?",
  "category": "Data pipelines",
  "guide": "incremental-loading",
  "project": "school-attendance",
  "source": "https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html",
  "publicationDate": null,
  "updatedDate": null
}
---

# What does idempotency mean in data engineering?

## Answer

Idempotency means repeating the same logical operation produces the same intended final result. It is essential when a pipeline retries after an uncertain partial failure.

## Practical example

Merge records using a stable business key and deterministic version order instead of inserting every replay as a new row.

## What to watch for

Idempotency is not the same as ignoring all duplicates: an updated version may legitimately replace an older record.

## Further reading

[Technical documentation](https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html)

[Related guide](/writing/incremental-loading) · [Related project](/projects/school-attendance)
