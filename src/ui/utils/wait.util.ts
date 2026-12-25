import { Page, Response } from '@playwright/test';

const RESPONSE_TIMEOUT = 10_000;

interface WaitParams {
  page: Page;
  url: string;
  method?: string;
  text?: string;
}

export async function waitForResponse(
  waitParams: WaitParams,
): Promise<Response> {
  return waitParams.page.waitForResponse(
    async (response) => {
      return (
        response.url().includes(waitParams.url) &&
        (!waitParams.method ||
          response.request().method() === waitParams.method) &&
        (!waitParams.text ||
          (await response.text()).includes(JSON.stringify(waitParams.text)))
      );
    },
    {
      timeout: RESPONSE_TIMEOUT,
    },
  );
}
