import { createArticleWithApi } from '@_src/api/factories/article-create.api.factory';
import { createCommentWithApi } from '@_src/api/factories/comment-create.api.factory';
import {
  getAccessTokenWithApi,
  registerUserWithApi,
} from '@_src/api/factories/user-create.api.factory';
import { Article } from '@_src/api/models/article.api.model';
import { Comment } from '@_src/api/models/comment.api.model';
import { prepareRandomUser } from '@_src/factories/user.factory';
import { pageObjectTest } from '@_src/fixtures/page-object.fixture';
import { RegisterUserModel } from '@_src/models/user.model';
import { APIRequestContext, expect } from '@playwright/test';

interface WorkerUser extends RegisterUserModel {
  accessToken: string;
  storageState: Awaited<ReturnType<APIRequestContext['storageState']>>;
}

interface ApiFixtures {
  authRequest: APIRequestContext;
  article: Article;
  comment: Comment;
}

// One account per parallel worker: https://playwright.dev/docs/auth
export const test = pageObjectTest.extend<
  ApiFixtures,
  { workerUser: WorkerUser }
>({
  workerUser: [
    async ({ playwright }, use, workerInfo) => {
      const request = await playwright.request.newContext({
        baseURL: workerInfo.project.use.baseURL,
      });
      const user = prepareRandomUser();
      await registerUserWithApi(request, user);
      const accessToken = await getAccessTokenWithApi(request, user);

      // The UI keeps its session in cookies, set by the login form endpoint.
      const loginResponse = await request.post('/process_login', {
        form: { username: user.userEmail, password: user.userPassword },
      });
      // A rejected login also ends with status 200, so check where it landed.
      expect(new URL(loginResponse.url()).pathname).toBe('/welcome');
      const storageState = await request.storageState();
      await request.dispose();

      await use({ ...user, accessToken, storageState });
    },
    { scope: 'worker' },
  ],
  authRequest: async ({ playwright, baseURL, workerUser }, use) => {
    const authRequest = await playwright.request.newContext({
      baseURL,
      extraHTTPHeaders: {
        Authorization: `Bearer ${workerUser.accessToken}`,
      },
    });
    await use(authRequest);
    await authRequest.dispose();
  },
  article: async ({ authRequest }, use) => {
    await use(await createArticleWithApi(authRequest));
  },
  comment: async ({ authRequest, article }, use) => {
    await use(await createCommentWithApi(authRequest, article.id));
  },
});

// Same fixtures, but the browser starts logged in as the worker user.
export const loggedInTest = test.extend({
  storageState: async ({ workerUser }, use) => {
    await use(workerUser.storageState);
  },
});

export { expect } from '@playwright/test';
