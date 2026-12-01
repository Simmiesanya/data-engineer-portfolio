---
{
  "slug": "batch-vs-stream-latency",
  "title": "What is the difference between batch and streaming latency?",
  "category": "Ingestion and reliability",
  "guide": "api-ingestion-reliability",
  "project": "fx-rates",
  "source": "https://cloud.google.com/pubsub/docs/overview",
  "publicationDate": null,
  "updatedDate": null
}
---

# What is the difference between batch and streaming latency?

## Answer

Batch processing waits for bounded collections or scheduled intervals, while streaming processes an ongoing event flow. End-to-end latency includes ingestion, computation and publication.

## Practical example

A daily attendance report may suit batch processing; time-sensitive application events may justify streaming ingestion.

## What to watch for

Streaming adds operational complexity and is not inherently required for a dashboard with a daily freshness target.

## Further reading

[Technical documentation](https://cloud.google.com/pubsub/docs/overview)

[Related guide](/writing/api-ingestion-reliability) · [Related project](/projects/fx-rates)
