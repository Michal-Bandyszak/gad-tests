import { prepareArticlePayload } from '@_src/api/factories/article-payload.api.factory';
import { apiLinks } from '@_src/api/utils/api.utils';
import { expect, test } from '@_src/fixtures';

test.describe(
  'Verify articles PUT operations',
  { tag: ['@crud', '@article', '@api', '@put'] },
  () => {
    test(
      'should modify an article with logged-in user',
      { tag: '@GAD-R010-01' },
      async ({ authRequest, article }) => {
        // Arrange
        const expectedStatusCode = 200;
        const modifiedArticleData = prepareArticlePayload();

        // Act
        const responseArticleModify = await authRequest.put(
          `${apiLinks.articlesUrl}/${article.id}`,
          {
            data: modifiedArticleData,
          },
        );

        // Assert
        const actualResponseStatus = responseArticleModify.status();

        expect(
          actualResponseStatus,
          `expected status code ${expectedStatusCode}, and received ${actualResponseStatus}`,
        ).toBe(expectedStatusCode);

        // Assert check modified article
        const modifiedArticleGet = await authRequest.get(
          `${apiLinks.articlesUrl}/${article.id}`,
        );
        const modifiedArticleJson = await modifiedArticleGet.json();

        expect
          .soft(modifiedArticleJson.title)
          .toEqual(modifiedArticleData.title);
        expect.soft(modifiedArticleJson.body).toEqual(modifiedArticleData.body);
        expect.soft(article.title).not.toEqual(modifiedArticleData.title);
        expect.soft(article.body).not.toEqual(modifiedArticleData.body);
      },
    );

    test(
      'should not modify an article with non logged-in user',
      { tag: '@GAD-R010-01' },
      async ({ request, article }) => {
        // Arrange
        const expectedStatusCode = 401;
        const modifiedArticleData = prepareArticlePayload();

        // Act
        const responseArticleModify = await request.put(
          `${apiLinks.articlesUrl}/${article.id}`,
          {
            data: modifiedArticleData,
          },
        );

        // Assert
        const actualResponseStatus = responseArticleModify.status();
        expect(
          actualResponseStatus,
          `expected status code ${expectedStatusCode}, and received ${actualResponseStatus}`,
        ).toBe(expectedStatusCode);

        // Assert check modified article
        const unModifiedArticleGet = await request.get(
          `${apiLinks.articlesUrl}/${article.id}`,
        );
        const unModifiedArticleJson = await unModifiedArticleGet.json();

        expect
          .soft(unModifiedArticleJson.title)
          .not.toEqual(modifiedArticleData.title);
        expect
          .soft(unModifiedArticleJson.body)
          .not.toEqual(modifiedArticleData.body);
        expect.soft(unModifiedArticleJson.title).toEqual(article.title);
        expect.soft(unModifiedArticleJson.body).toEqual(article.body);
      },
    );
  },
);

test.describe(
  'Verify articles PATCH operations',
  { tag: ['@crud', '@article', '@api', '@patch'] },
  () => {
    test(
      'should partially modify an article with logged-in user',
      { tag: '@GAD-R010-03' },
      async ({ authRequest, article }) => {
        // Arrange
        const expectedStatusCode = 200;
        const modifiedArticleData = prepareArticlePayload();

        // Act
        const responseArticleModify = await authRequest.patch(
          `${apiLinks.articlesUrl}/${article.id}`,
          {
            data: { title: modifiedArticleData.title },
          },
        );

        // Assert
        const actualResponseStatus = responseArticleModify.status();
        expect(
          actualResponseStatus,
          `expected status code ${expectedStatusCode}, and received ${actualResponseStatus}`,
        ).toBe(expectedStatusCode);

        // Assert check modified article
        const modifiedArticleGet = await authRequest.get(
          `${apiLinks.articlesUrl}/${article.id}`,
        );
        const modifiedArticleJson = await modifiedArticleGet.json();

        expect
          .soft(modifiedArticleJson.title)
          .toEqual(modifiedArticleData.title);
        expect.soft(article.title).not.toEqual(modifiedArticleData.title);
      },
    );

    test(
      'should not partially modify an article with non logged-in user',
      { tag: '@GAD-R010-03' },
      async ({ request, article }) => {
        // Arrange
        const expectedStatusCode = 401;

        // Act
        const responseArticleModify = await request.patch(
          `${apiLinks.articlesUrl}/${article.id}`,
          {
            data: { title: 'New Title' }, // valid update, no auth
          },
        );

        // Assert
        const actualResponseStatus = responseArticleModify.status();
        expect(
          actualResponseStatus,
          `expected status code ${expectedStatusCode}, and received ${actualResponseStatus}`,
        ).toBe(expectedStatusCode);

        // Assert check modified article
        const unModifiedArticleGet = await request.get(
          `${apiLinks.articlesUrl}/${article.id}`,
        );
        const unModifiedArticleJson = await unModifiedArticleGet.json();

        expect.soft(unModifiedArticleJson.title).toEqual(article.title);
      },
    );

    test(
      'should not partially modify an article with improper field',
      { tag: '@GAD-R010-03' },
      async ({ authRequest, article }) => {
        // Arrange
        const expectedStatusCode = 422;
        const nonExistingField = 'nonExistingField';
        const expectedErrorMessage = `One of field is invalid (empty, invalid or too long) or there are some additional fields: Field validation: "${nonExistingField}" not in [id,user_id,title,body,date,image]`;

        const modifiedArticleData: { [key: string]: string } = {};
        modifiedArticleData[nonExistingField] = 'Hello';

        // Act
        const responseArticleModify = await authRequest.patch(
          `${apiLinks.articlesUrl}/${article.id}`,
          {
            data: modifiedArticleData,
          },
        );

        // Assert
        const actualResponseStatus = responseArticleModify.status();

        expect(
          actualResponseStatus,
          `expected status code ${expectedStatusCode}, and received ${actualResponseStatus}`,
        ).toBe(expectedStatusCode);

        const errorJson = await responseArticleModify.json();
        expect.soft(errorJson.error.message).toEqual(expectedErrorMessage);

        // Assert article remains unchanged
        const unModifiedArticleGet = await authRequest.get(
          `${apiLinks.articlesUrl}/${article.id}`,
        );
        const unModifiedArticleJson = await unModifiedArticleGet.json();
        expect.soft(unModifiedArticleJson.title).toEqual(article.title);
      },
    );
  },
);
