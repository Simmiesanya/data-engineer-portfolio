---
{
  "slug": "pubsub-vs-kafka",
  "title": "How do Pub/Sub and Kafka differ?",
  "category": "Ingestion and reliability",
  "guide": "api-ingestion-reliability",
  "project": "fx-rates",
  "source": "https://cloud.google.com/pubsub/docs/overview",
  "publicationDate": null,
  "updatedDate": null
}
---

# How do Pub/Sub and Kafka differ?

## Answer

Google Cloud Pub/Sub is a managed messaging service; Apache Kafka is a distributed event-streaming platform organized around partitioned logs. Their deployment, ordering and consumer semantics differ.

## Practical example

Use a managed topic and subscription for cloud-native events, or Kafka topics with consumer groups when the application ecosystem requires Kafka semantics.

## What to watch for

Evaluate ordering, retention, replay, connectors, throughput and operating cost rather than treating them as interchangeable.

## Further reading

[Technical documentation](https://cloud.google.com/pubsub/docs/overview)

[Related guide](/writing/api-ingestion-reliability) · [Related project](/projects/fx-rates)
