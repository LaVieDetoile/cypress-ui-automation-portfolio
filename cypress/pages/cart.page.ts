export class CartPage {
  assertLoaded(): void {
    cy.get('[data-test="title"]').should('have.text', 'Your Cart');
  }
  assertItemVisible(name: string): void {
    cy.contains('[data-test="inventory-item"]', name).should('be.visible');
  }
  assertItemCount(count: number): void {
    cy.get('[data-test="inventory-item"]').should('have.length', count);
  }
  removeItem(name: string): void {
    cy.contains('[data-test="inventory-item"]', name).contains('button', 'Remove').click();
  }
  checkout(): void {
    cy.get('[data-test="checkout"]').click();
  }
}
