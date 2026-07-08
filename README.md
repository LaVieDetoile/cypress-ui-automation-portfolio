# Cypress UI Automation Portfolio

[![Cypress UI Tests](https://github.com/LaVieDetoile/cypress-ui-automation-portfolio/actions/workflows/cypress-tests.yml/badge.svg)](https://github.com/LaVieDetoile/cypress-ui-automation-portfolio/actions/workflows/cypress-tests.yml)

Professional Cypress + TypeScript UI automation framework for [SauceDemo](https://www.saucedemo.com).

## Technologies

Cypress, TypeScript, custom commands, fixtures, Page Object Model, Mochawesome reporting, ESLint, Prettier, GitHub Actions.

## Coverage

Login, negative login, product listing, sorting, cart, checkout validation, successful checkout, and end-to-end purchase flow.

## Structure

```text
cypress/e2e/        # feature specs
cypress/pages/      # page objects
cypress/fixtures/   # public demo users and test data
cypress/support/    # custom commands and global setup
```

## Install and Run

```bash
npm install
npm test
npm run lint
npm run format:check
```

## CI/CD

GitHub Actions installs dependencies, runs lint/format checks, executes Cypress tests, and uploads artifacts.

## Demonstrates

Maintainable Cypress architecture, stable `data-test` selectors, command reuse, fixture-driven tests, reporting, and CI readiness.

## Public Portfolio Disclaimer

This project uses only public demo applications and public demo credentials. It contains no company code, credentials, internal URLs, or proprietary logic.
