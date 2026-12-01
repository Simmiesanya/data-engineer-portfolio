---
{
  "slug": "dead-letter-queue",
  "title": "What is a dead-letter queue in data engineering?",
  "category": "Ingestion and reliability",
  "guide": "api-ingestion-reliability",
  "project": "fx-rates",
  "source": "https://cloud.google.com/pubsub/docs/overview",
  "publicationDate": null,
  "updatedDate": null
}
---

# What is a dead-letter queue in data engineering?

## Answer

A dead-letter queue or topic holds messages that could not be processed successfully under a defined retry policy. It supports diagnosis and controlled replay.

## Practical example

Route persistently invalid event messages to a separate destination with a reason code and original message identifier.

## What to watch for

A dead-letter destination is not a substitute for alerting or a recovery owner. Protect sensitive content and set retention.

## Further reading

[Technical documentation](https://cloud.google.com/pubsub/docs/overview)

[Related guide](/writing/api-ingestion-reliability) · [Related project](/projects/fx-rates)
