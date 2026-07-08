import { LoginPage } from '../pages/login.page';

declare global {
  namespace Cypress {
    interface Chainable {
      login(username: string, password: string): Chainable<void>;
    }
  }
}

Cypress.Commands.add('login', (username: string, password: string) => {
  const loginPage = new LoginPage();
  cy.session([username, password], () => {
    loginPage.visit();
    loginPage.login(username, password);
    cy.location('pathname').should('eq', '/inventory.html');
  });
});

export {};
