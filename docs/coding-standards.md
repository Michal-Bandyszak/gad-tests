# Coding standards

Conventions used in this repository.

## Model Names

- Model names should be written in PascalCase.
- Models should be named in a way that clearly reflects their role or content.

**Examples:**

```typescript
// ✅
interface UserModel { ... }
interface OrderDetailsModel { ... }

// ❌
interface userData { ... }
interface data { ... }
```

## Locator Names

- Locator names (UI elements) should be written in camelCase.
- Locators should be named in a descriptive manner that clearly indicates what they represent.

**Examples:**

```typescript
// ✅
userEmailInput = this.page.getByPlaceholder('Enter User Email');
loginButton = this.page.getByRole('button', { name: 'LogIn' });

// ❌
Btn = this.page.getByPlaceholder('Enter User Email');
el1 = this.page.getByRole('button', { name: 'LogIn' });
```

## Method Names

- Method names should be written in camelCase.
- The method name should follow the format `verbNoun`.
- Method names should be chosen to clearly describe their action or purpose.

**Examples:**

```typescript
// ✅
function getUserData(userId: string): UserData { ... }
function validateUserInput(input: string): boolean { ... }

// ❌
function xyz() { ... }
function check() { ... }
```

## Extracting Expected Values from Assertions

- Assign an expected value to a variable when it is reused or needs a name to be understood.
- Short literals may stay inline in web-first assertions.

**Example:**

```typescript
// ✅
const expectedStatusCode = 201;
expect(response.status()).toBe(expectedStatusCode);

// ✅
await expect(page).toHaveTitle(/Comments/);

// ❌
expect(response.status()).toBe(201);
```

## AAA (Arrange-Act-Assert)

- Test code should be organized following the AAA principle: Arrange (Preparation), Act (Action), Assert (Assertion).
- Preparation is the stage where we set up test data and conditions.
- Action is the stage where we perform the action being tested.
- Assertion is the stage where we check if the action executed correctly.

**Example:**

```typescript
// ✅
test('User can log in', async ({ loginPage, page, workerUser }) => {
  // Arrange
  const expectedTitle = /Welcome/;

  // Act
  await loginPage.login(workerUser);

  // Assert
  await expect(page).toHaveTitle(expectedTitle);
});
```

## Messages in Assertions

- Avoid using messages in assertions unless it's necessary for test clarity.

**Examples:**

```typescript
// ✅
await expect(page.getByText('Name'), 'User should be logged in').toBeVisible();

// ✅
await expect(page.getByText('Name')).toHaveText(expectedText);
```

## Access Modifiers

- Avoid using explicit access modifiers (e.g., `public`, `private`) in variable and method declarations unless it's necessary for implementation

**Example:**

```typescript
// ✅
class MyClass {
  myProperty: string;

  constructor() {
    this.myProperty = 'Hello';
  }

  myMethod() {
    return this.myProperty;
  }
}

// ❌
class MyClass {
  public myProperty: string;

  constructor() {
    this.myProperty = 'Hello';
  }

  public myMethod() {
    return this.myProperty;
  }
}
```

## Returning Page Objects in Page Object Classes

- When creating methods within page object classes that interact with UI elements and navigate to other pages, these methods should return new page objects representing the navigated pages.
- The method name should clearly describe the action taken, and the return type should be the page object class for the new page.

**Examples:**

```typescript
class HomePage {
  // ... other elements and methods ...

  // ✅
  async clickSignInButton(): Promise<SignInPage> {
    // Clicking the sign-in button navigates to the SignInPage.
    await this.signInButton.click();
    return new SignInPage(this.page);
  }

  // ❌
  async clickContactUsButton(): Promise<void> {
    // Clicking the contact us button navigates to the ContactUs page.
    await this.contactUsButton.click();
  }
}
```

Page objects methods usage i.e. in tests:

```typescript
// ✅ using page object returned by method
const signInPage = await homePage.clickSignInButton();

// ❌ creating page object while it can be returned from method
const contactUsPage = new ContactUsPage(page);
await homePage.clickContactUsButton();
contactUsPage.doStuff();
```
