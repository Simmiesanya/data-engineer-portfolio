---
{
  "slug": "airflow-retries",
  "title": "How should you configure retries in Airflow?",
  "category": "Data pipelines",
  "guide": "incremental-loading",
  "project": "school-attendance",
  "source": "https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html",
  "publicationDate": null,
  "updatedDate": null
}
---

# How should you configure retries in Airflow?

## Answer

Retries rerun failed tasks according to configured retry count and delays. They are useful for temporary network or service failures, but deterministic data errors need different handling.

## Practical example

Retry an intermittent API timeout with a bounded delay; send an invalid payload to quarantine rather than retrying endlessly.

## What to watch for

Make tasks replay-safe before enabling retries. Excessive retry traffic can amplify a service outage.

## Further reading

[Technical documentation](https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html)

[Related guide](/writing/incremental-loading) · [Related project](/projects/school-attendance)
