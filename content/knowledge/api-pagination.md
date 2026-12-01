---
{
  "slug": "api-pagination",
  "title": "How should a data pipeline handle API pagination?",
  "category": "Ingestion and reliability",
  "guide": "api-ingestion-reliability",
  "project": "fx-rates",
  "source": "https://docs.github.com/en/rest/using-the-rest-api/using-pagination-in-the-rest-api",
  "publicationDate": null,
  "updatedDate": null
}
---

# How should a data pipeline handle API pagination?

## Answer

Follow the API’s documented next-page token, link or offset until the end of the result set. Store progress only when the corresponding page or batch is durably processed.

## Practical example

Read an FX endpoint with a cursor, validate each page and retry a failed page without inserting duplicate rates.

## What to watch for

Offset pagination may skip or duplicate records if the underlying collection changes. Prefer stable cursors where available.

## Further reading

[Technical documentation](https://docs.github.com/en/rest/using-the-rest-api/using-pagination-in-the-rest-api)

[Related guide](/writing/api-ingestion-reliability) · [Related project](/projects/fx-rates)
