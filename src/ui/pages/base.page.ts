import { Page } from '@playwright/test';

export class BasePage {
  url = '';
  constructor(protected page: Page) {}

  async goto(parameters: string = ''): Promise<void> {
    await this.page.goto(`${this.url}${parameters}`);
  }
}
