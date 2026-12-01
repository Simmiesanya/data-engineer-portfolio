---
{
  "slug": "fact-vs-dimension",
  "title": "What is the difference between fact and dimension tables?",
  "category": "Analytics and SQL",
  "guide": "star-schema-power-bi",
  "project": "life-expectancy",
  "source": "https://learn.microsoft.com/en-us/power-bi/guidance/star-schema",
  "publicationDate": null,
  "updatedDate": null
}
---

# What is the difference between fact and dimension tables?

## Answer

Fact tables record business events or measurements at a defined grain; dimension tables describe entities used for grouping and filtering.

## Practical example

Attendance facts store counts or statuses at pupil-school-date grain; pupil, school and date dimensions provide descriptive context.

## What to watch for

Define dimension key uniqueness before joining. A many-to-many join can multiply facts and distort measures.

## Further reading

[Technical documentation](https://learn.microsoft.com/en-us/power-bi/guidance/star-schema)

[Related guide](/writing/star-schema-power-bi) · [Related project](/projects/life-expectancy)
