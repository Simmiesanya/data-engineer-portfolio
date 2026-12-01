---
{
  "slug": "at-least-once-delivery",
  "title": "What does at-least-once message delivery mean?",
  "category": "Ingestion and reliability",
  "guide": "api-ingestion-reliability",
  "project": "fx-rates",
  "source": "https://cloud.google.com/pubsub/docs/overview",
  "publicationDate": null,
  "updatedDate": null
}
---

# What does at-least-once message delivery mean?

## Answer

At-least-once delivery means a message may be delivered more than once while the system attempts to ensure it is not lost under its stated conditions. Consumers must tolerate duplicates.

## Practical example

Record event IDs or use an idempotent merge when processing messages into a target table.

## What to watch for

Acknowledging before durable processing risks loss. Exactly-once claims depend on the end-to-end boundary, not only the broker.

## Further reading

[Technical documentation](https://cloud.google.com/pubsub/docs/overview)

[Related guide](/writing/api-ingestion-reliability) · [Related project](/projects/fx-rates)
