import { CartPage } from '../../pages/cart.page';
import { InventoryPage } from '../../pages/inventory.page';
import users from '../../fixtures/users.json';

describe('Cart', () => {
  const inventoryPage = new InventoryPage();
  const cartPage = new CartPage();
  beforeEach(() => {
    cy.login(users.standard.username, users.standard.password);
    cy.visit('/inventory.html');
  });
  it('adds one item to cart', () => {
    inventoryPage.addItem('Sauce Labs Backpack');
    inventoryPage.assertCartBadge(1);
    inventoryPage.openCart();
    cartPage.assertItemVisible('Sauce Labs Backpack');
  });
  it('adds and removes multiple items', () => {
    inventoryPage.addItem('Sauce Labs Backpack');
    inventoryPage.addItem('Sauce Labs Bike Light');
    inventoryPage.assertCartBadge(2);
    inventoryPage.openCart();
    cartPage.removeItem('Sauce Labs Backpack');
    cartPage.assertItemCount(1);
  });
});
