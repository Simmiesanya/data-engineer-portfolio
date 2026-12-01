---
{
  "slug": "api-rate-limits",
  "title": "How should data pipelines handle API rate limits?",
  "category": "Ingestion and reliability",
  "guide": "api-ingestion-reliability",
  "project": "fx-rates",
  "source": "https://www.rfc-editor.org/rfc/rfc9110.html",
  "publicationDate": null,
  "updatedDate": null
}
---

# How should data pipelines handle API rate limits?

## Answer

Respect the provider’s quota and any Retry-After response, using bounded exponential backoff with jitter and controlled concurrency.

## Practical example

When a rate API returns 429, pause requests according to its documented policy, then retry within a maximum attempt budget.

## What to watch for

Do not bypass rate limits. Avoid retrying permanent authorization errors or invalid requests without correction.

## Further reading

[Technical documentation](https://www.rfc-editor.org/rfc/rfc9110.html)

[Related guide](/writing/api-ingestion-reliability) · [Related project](/projects/fx-rates)
