import { RegisterUserModel } from '@_src/models/user.model';
import { faker } from '@faker-js/faker/locale/en';

export function prepareRandomUser(): RegisterUserModel {
  const userFirstName = faker.person.firstName().replace(/[^A-Za-z]/g, '');
  const userLastName = faker.person.lastName().replace(/[^A-Za-z]/g, '');
  // The random suffix keeps the email unique across workers and repeated runs.
  const suffix = faker.string.alphanumeric(8);

  return {
    userFirstName,
    userLastName,
    userEmail:
      `${userFirstName}.${userLastName}.${suffix}@example.test`.toLowerCase(),
    userPassword: faker.internet.password(),
  };
}
