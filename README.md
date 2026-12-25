# gad-tests

[![CI](https://github.com/Michal-Bandyszak/gad-tests/actions/workflows/ci.yml/badge.svg)](https://github.com/Michal-Bandyszak/gad-tests/actions/workflows/ci.yml)

UI, API and accessibility tests written in Playwright and TypeScript for [GAD](https://github.com/jaktestowac/gad-gui-api-demo), a demo application made for practising test automation. The application is not mine; this repository holds only the tests.

The project started in 2024 as a learning project of the Playwright course by [Jaktestować.pl](https://jaktestowac.pl).

Latest HTML report from the main branch: <https://michal-bandyszak.github.io/gad-tests/>

## Quick start

Requires Node.js 26 (see `.nvmrc`).

Start the application, either with Docker or from the GAD sources:

```bash
docker run -p 3000:3000 jaktestowac/gad:2.9.0
```

Then, in this repository:

```bash
npm ci
npx playwright install chromium
npm test
```

No configuration or secrets are needed. To test an instance on another address, set `BASE_URL`.

| Script             | What it does                   |
| ------------------ | ------------------------------ |
| `npm test`         | all tests                      |
| `npm run test:api` | API tests only                 |
| `npm run test:ui`  | UI and accessibility tests     |
| `npm run report`   | open the last HTML report      |
| `npm run check`    | lint, type check, format check |

## Project structure

```text
src/
  api/        API helpers and models used to create test data
  factories/  random users, articles and comments
  fixtures/   worker user, authorized API context, test data, page objects
  models/     shared data types
  ui/         page objects, views and components
tests/
  api/        API tests
  ui/         smoke, integration, end-to-end and accessibility tests
docs/         coding standards and decision log
```

## Coverage

| Area                                  | UI  | API | Requirement tags                                     |
| ------------------------------------- | --- | --- | ---------------------------------------------------- |
| Main pages and menu                   | yes |     | GAD-R01-01, R01-02, R01-03                           |
| Login                                 | yes |     | GAD-R02-01                                           |
| Registration                          | yes |     | GAD-R03-01 to R03-04                                 |
| Articles: create, read, delete        | yes | yes | GAD-R04-01 to R04-04, R06-01, R09-03, R09-05         |
| Articles: update (PUT, PATCH)         |     | yes | GAD-R010-01, R010-03                                 |
| Article search, validation, responses | yes |     | GAD-R07-01, R07-03, R07-04                           |
| Comments: create, read, update        | yes | yes | GAD-R05-01 to R05-03, R07-06, R08-04, R10-02, R10-03 |
| Comments: delete                      |     | yes | GAD-R08-06                                           |
| Article and comment lists             |     | yes | GAD-R08-01, R08-02                                   |
| Accessibility (WCAG 2.1 A/AA)         | yes |     |                                                      |

## Design decisions

- Each parallel worker registers its own user, so there are no stored credentials and no shared account.
- Tests do not depend on each other or on execution order. Data a test changes is created for it through the API; read-only checks also use the data GAD ships with.
- Assertions are web-first (`await expect(...)`) and there are no fixed sleeps.
- CI runs against a pinned application version.

More in [docs/decision-log.md](docs/decision-log.md) and [docs/coding-standards.md](docs/coding-standards.md).

## Accessibility defects found in the application

Reported by axe-core on GAD 2.9.1. The tests expect exactly this set, so a new or a fixed violation makes them fail.

| Rule                 | Impact   | Problem                                          | Pages              |
| -------------------- | -------- | ------------------------------------------------ | ------------------ |
| `button-name`        | critical | a menu button has no accessible name             | all five           |
| `image-alt`          | critical | article images have no alternative text          | articles, article  |
| `select-name`        | critical | select elements have no accessible name          | articles, register |
| `color-contrast`     | serious  | text does not meet the minimum contrast          | all five           |
| `html-has-lang`      | serious  | `<html>` has no `lang` attribute                 | all five           |
| `link-name`          | serious  | image links have no accessible text              | articles           |
| `link-in-text-block` | serious  | links in text are distinguishable only by colour | login, register    |

## Not covered

- Browsers other than Chromium, and mobile viewports.
- Areas of GAD outside articles, comments and accounts, such as games, the book shop, messenger or surveys.
- Editing an article through the UI.
- Deleting a comment through the UI.
- Authorization between two users, for example editing someone else's article.
- Performance, security and visual regression testing.
- Manual accessibility testing: axe finds only part of the WCAG problems.
