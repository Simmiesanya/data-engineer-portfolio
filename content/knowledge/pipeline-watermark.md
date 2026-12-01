---
{
  "slug": "pipeline-watermark",
  "title": "What is a data pipeline watermark?",
  "category": "Data pipelines",
  "guide": "incremental-loading",
  "project": "school-attendance",
  "source": "https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html",
  "publicationDate": null,
  "updatedDate": null
}
---

# What is a data pipeline watermark?

## Answer

A watermark represents progress through a source change stream or time range. In batch extraction it often records the last successful update boundary; in stream processing it can estimate event-time progress.

## Practical example

Persist a committed source update timestamp and re-read a small overlap when loading the next batch. Deduplicate by business key and version.

## What to watch for

Do not advance the extraction watermark before a successful write. Stream event-time watermarks have different semantics from stored batch checkpoints.

## Further reading

[Technical documentation](https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html)

[Related guide](/writing/incremental-loading) · [Related project](/projects/school-attendance)
