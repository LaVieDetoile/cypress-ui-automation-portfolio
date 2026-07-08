export class InventoryPage {
  assertLoaded(): void {
    cy.get('[data-test="title"]').should('have.text', 'Products');
    cy.get('[data-test="inventory-item"]').should('have.length', 6);
  }
  addItem(name: string): void {
    cy.contains('[data-test="inventory-item"]', name).contains('button', 'Add to cart').click();
  }
  removeItem(name: string): void {
    cy.contains('[data-test="inventory-item"]', name).contains('button', 'Remove').click();
  }
  sortBy(value: string): void {
    cy.get('[data-test="product-sort-container"]').select(value);
  }
  productNames(): Cypress.Chainable<string[]> {
    return cy
      .get('[data-test="inventory-item-name"]')
      .then(($els) => [...$els].map((el) => el.textContent ?? ''));
  }
  productPrices(): Cypress.Chainable<number[]> {
    return cy
      .get('[data-test="inventory-item-price"]')
      .then(($els) => [...$els].map((el) => Number((el.textContent ?? '').replace('$', ''))));
  }
  assertCartBadge(count: number): void {
    if (count === 0) {
      cy.get('[data-test="shopping-cart-badge"]').should('not.exist');
    } else {
      cy.get('[data-test="shopping-cart-badge"]').should('have.text', String(count));
    }
  }
  openCart(): void {
    cy.get('[data-test="shopping-cart-link"]').click();
  }
}
