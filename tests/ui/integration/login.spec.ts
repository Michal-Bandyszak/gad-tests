import { expect, test } from '@_src/fixtures';
import { LoginUserModel } from '@_src/models/user.model';

test.describe('Verify login', () => {
  test(
    'User login test with correct credentials',
    { tag: '@GAD-R02-01' },
    async ({ loginPage, page, workerUser }) => {
      // Act
      await loginPage.login(workerUser);

      // Assert
      await expect(page).toHaveTitle(/Welcome/);
    },
  );

  test(
    'Reject login test with incorrect password',
    { tag: ['@GAD-R02-01', '@unhappy_path'] },
    async ({ loginPage, page, workerUser }) => {
      // Arrange
      const expectedLoginError = 'Invalid username or password';
      const loginUserData: LoginUserModel = {
        userEmail: workerUser.userEmail,
        userPassword: 'Incorrect password',
      };

      // Act
      await loginPage.login(loginUserData);

      // Assert
      await expect.soft(loginPage.loginError).toHaveText(expectedLoginError);
      await expect(page).toHaveTitle(/Login/);
    },
  );
});
