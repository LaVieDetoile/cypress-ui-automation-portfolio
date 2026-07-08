export class CheckoutPage {
  continue(): void {
    cy.get('[data-test="continue"]').click();
  }
  fillCustomer(firstName: string, lastName: string, postalCode: string): void {
    cy.get('[data-test="firstName"]').type(firstName);
    cy.get('[data-test="lastName"]').type(lastName);
    cy.get('[data-test="postalCode"]').type(postalCode);
    this.continue();
  }
  assertErrorContains(message: string): void {
    cy.get('[data-test="error"]').should('contain.text', message);
  }
  assertOverview(): void {
    cy.get('[data-test="title"]').should('have.text', 'Checkout: Overview');
    cy.get('[data-test="total-label"]').should('be.visible');
  }
  finish(): void {
    cy.get('[data-test="finish"]').click();
  }
  assertComplete(): void {
    cy.get('[data-test="title"]').should('have.text', 'Checkout: Complete!');
    cy.get('[data-test="complete-header"]').should('have.text', 'Thank you for your order!');
  }
}
