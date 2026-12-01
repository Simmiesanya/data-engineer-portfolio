---
{
  "slug": "github-actions-oidc",
  "title": "How does GitHub Actions OIDC authentication work?",
  "category": "Cloud and infrastructure",
  "guide": "identity-first-cicd",
  "project": "fx-rates",
  "source": "https://docs.github.com/en/actions/security-for-github-actions/security-hardening-your-deployments/about-security-hardening-with-openid-connect",
  "publicationDate": null,
  "updatedDate": null
}
---

# How does GitHub Actions OIDC authentication work?

## Answer

GitHub Actions can issue a signed OpenID Connect token for an eligible workflow job. A cloud identity provider validates the token and exchanges it for a scoped, short-lived credential.

## Practical example

Allow a deployment job id-token: write and configure a cloud trust policy restricted to the intended repository and environment.

## What to watch for

Do not give all jobs deployment access. Avoid overly broad claims and review protected environment settings.

## Further reading

[Technical documentation](https://docs.github.com/en/actions/security-for-github-actions/security-hardening-your-deployments/about-security-hardening-with-openid-connect)

[Related guide](/writing/identity-first-cicd) · [Related project](/projects/fx-rates)
