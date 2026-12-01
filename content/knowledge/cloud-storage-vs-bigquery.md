---
{
  "slug": "cloud-storage-vs-bigquery",
  "title": "What is the difference between Cloud Storage and BigQuery?",
  "category": "Cloud and infrastructure",
  "guide": "identity-first-cicd",
  "project": "fx-rates",
  "source": "https://cloud.google.com/iam/docs/workload-identity-federation",
  "publicationDate": null,
  "updatedDate": null
}
---

# What is the difference between Cloud Storage and BigQuery?

## Answer

Cloud Storage is object storage for files and blobs; BigQuery is an analytical data warehouse for querying structured and supported external data.

## Practical example

Keep recoverable CSV or JSON source batches in object storage and publish curated analytics models to BigQuery.

## What to watch for

Access policies, retention and location matter in both services. Object storage alone does not provide relational query semantics.

## Further reading

[Technical documentation](https://cloud.google.com/iam/docs/workload-identity-federation)

[Related guide](/writing/identity-first-cicd) · [Related project](/projects/fx-rates)
