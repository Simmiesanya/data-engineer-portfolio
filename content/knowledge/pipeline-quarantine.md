---
{
  "slug": "pipeline-quarantine",
  "title": "What is a data quarantine table?",
  "category": "Ingestion and reliability",
  "guide": "api-ingestion-reliability",
  "project": "fx-rates",
  "source": "https://cloud.google.com/pubsub/docs/overview",
  "publicationDate": null,
  "updatedDate": null
}
---

# What is a data quarantine table?

## Answer

A quarantine table isolates records that fail validation so valid data can be handled according to policy and errors can be corrected. It typically records reason and source identifiers.

## Practical example

Hold attendance rows with invalid dates or missing pupil IDs, then replay them after the source correction is approved.

## What to watch for

Quarantined records may be sensitive. Limit access and retention, and reconcile accepted and rejected totals.

## Further reading

[Technical documentation](https://cloud.google.com/pubsub/docs/overview)

[Related guide](/writing/api-ingestion-reliability) · [Related project](/projects/fx-rates)
