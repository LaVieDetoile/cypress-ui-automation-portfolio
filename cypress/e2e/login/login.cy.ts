import { LoginPage } from '../../pages/login.page';
import users from '../../fixtures/users.json';

describe('Login', () => {
  const loginPage = new LoginPage();
  beforeEach(() => loginPage.visit());
  it('logs in with a valid public demo user', () => {
    loginPage.login(users.standard.username, users.standard.password);
    cy.location('pathname').should('eq', '/inventory.html');
  });
  it('rejects invalid credentials', () => {
    loginPage.login(users.invalid.username, users.invalid.password);
    loginPage.assertErrorContains('Username and password do not match');
  });
  it('shows locked-out user error', () => {
    loginPage.login(users.lockedOut.username, users.lockedOut.password);
    loginPage.assertErrorContains('Sorry, this user has been locked out');
  });
});
