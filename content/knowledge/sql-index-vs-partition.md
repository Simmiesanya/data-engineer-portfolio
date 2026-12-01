---
{
  "slug": "sql-index-vs-partition",
  "title": "What is the difference between indexing and partitioning?",
  "category": "Analytics and SQL",
  "guide": "star-schema-power-bi",
  "project": "life-expectancy",
  "source": "https://www.postgresql.org/docs/current/",
  "publicationDate": null,
  "updatedDate": null
}
---

# What is the difference between indexing and partitioning?

## Answer

An index provides an access structure to help locate rows; partitioning divides a table into segments according to a key. They solve different access and maintenance problems.

## Practical example

Index frequently looked-up relational identifiers and partition large date-based facts where the database supports it.

## What to watch for

Indexes increase write and maintenance overhead. Warehouse clustering and pruning differ from conventional relational indexing.

## Further reading

[Technical documentation](https://www.postgresql.org/docs/current/)

[Related guide](/writing/star-schema-power-bi) · [Related project](/projects/life-expectancy)
