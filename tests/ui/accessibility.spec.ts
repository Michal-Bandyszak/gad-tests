import { expect, test } from '@_src/fixtures';
import { ArticlePage } from '@_src/ui/pages/article.page';
import { ArticlesPage } from '@_src/ui/pages/articles.page';
import { HomePage } from '@_src/ui/pages/home.page';
import { LoginPage } from '@_src/ui/pages/login.page';
import { RegisterPage } from '@_src/ui/pages/register.page';
import AxeBuilder from '@axe-core/playwright';
import { Page } from '@playwright/test';

interface ScannedPage {
  name: string;
  // Opens the page and waits until the content loaded by JavaScript is there.
  open: (page: Page) => Promise<void>;
  // Known defects of the application: axe rule ids, sorted alphabetically.
  knownViolations: string[];
}

const pages: ScannedPage[] = [
  {
    name: 'home',
    open: (page) => new HomePage(page).goto(),
    knownViolations: ['button-name', 'color-contrast', 'html-has-lang'],
  },
  {
    name: 'articles',
    open: (page) => new ArticlesPage(page).goto(),
    knownViolations: [
      'button-name',
      'color-contrast',
      'html-has-lang',
      'image-alt',
      'link-name',
      'select-name',
    ],
  },
  {
    name: 'article',
    open: async (page) => {
      const articlePage = new ArticlePage(page);
      await articlePage.goto('?id=1');
      await expect(articlePage.articleTitle).toBeVisible();
    },
    knownViolations: [
      'button-name',
      'color-contrast',
      'html-has-lang',
      'image-alt',
    ],
  },
  {
    name: 'login',
    open: (page) => new LoginPage(page).goto(),
    knownViolations: [
      'button-name',
      'color-contrast',
      'html-has-lang',
      'link-in-text-block',
    ],
  },
  {
    name: 'register',
    open: (page) => new RegisterPage(page).goto(),
    knownViolations: [
      'button-name',
      'color-contrast',
      'html-has-lang',
      'link-in-text-block',
      'select-name',
    ],
  },
];

test.describe('Accessibility WCAG 2.1 A/AA', { tag: '@a11y' }, () => {
  for (const { name, open, knownViolations } of pages) {
    test(`${name} page has only the known violations`, async ({
      page,
    }, testInfo) => {
      // Arrange
      await open(page);

      // Act
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();
      await testInfo.attach('axe-results', {
        body: JSON.stringify(results, null, 2),
        contentType: 'application/json',
      });

      // Assert
      // Fails for a new violation and also for a fixed one, to keep the list true.
      const foundViolations = results.violations.map(({ id }) => id).sort();
      expect(foundViolations).toEqual(knownViolations);
    });
  }
});
