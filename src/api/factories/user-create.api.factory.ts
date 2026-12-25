import { apiLinks } from '@_src/api/utils/api.utils';
import { RegisterUserModel } from '@_src/models/user.model';
import { APIRequestContext, expect } from '@playwright/test';

export async function registerUserWithApi(
  request: APIRequestContext,
  user: RegisterUserModel,
): Promise<void> {
  const response = await request.post(apiLinks.usersUrl, {
    data: {
      email: user.userEmail,
      firstname: user.userFirstName,
      lastname: user.userLastName,
      password: user.userPassword,
      avatar: '.\\data\\users\\face_1591133479.7144732.jpg',
    },
  });

  expect(
    response.status(),
    `User was not registered: ${await response.text()}`,
  ).toBe(201);
}

export async function getAccessTokenWithApi(
  request: APIRequestContext,
  user: RegisterUserModel,
): Promise<string> {
  const response = await request.post(apiLinks.loginUrl, {
    data: { email: user.userEmail, password: user.userPassword },
  });

  expect(
    response.status(),
    `User was not logged in: ${await response.text()}`,
  ).toBe(200);

  return (await response.json()).access_token;
}
