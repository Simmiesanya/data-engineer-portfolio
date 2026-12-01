---
{
  "slug": "pipeline-sla-slo",
  "title": "What is a data freshness SLO?",
  "category": "Ingestion and reliability",
  "guide": "api-ingestion-reliability",
  "project": "fx-rates",
  "source": "https://cloud.google.com/pubsub/docs/overview",
  "publicationDate": null,
  "updatedDate": null
}
---

# What is a data freshness SLO?

## Answer

A freshness service-level objective sets a measurable target for how current a dataset should be. It is evaluated against an expected delivery cadence and observation window.

## Practical example

Require a daily dataset to be published by an agreed reporting cutoff, and measure the proportion of days meeting that target.

## What to watch for

A successful job is not evidence of freshness. Check source and target timestamps and document calendar exceptions.

## Further reading

[Technical documentation](https://cloud.google.com/pubsub/docs/overview)

[Related guide](/writing/api-ingestion-reliability) · [Related project](/projects/fx-rates)
