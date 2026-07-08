import { CartPage } from '../../pages/cart.page';
import { CheckoutPage } from '../../pages/checkout.page';
import { InventoryPage } from '../../pages/inventory.page';
import checkout from '../../fixtures/checkout.json';
import users from '../../fixtures/users.json';

describe('Checkout', () => {
  const inventoryPage = new InventoryPage();
  const cartPage = new CartPage();
  const checkoutPage = new CheckoutPage();
  beforeEach(() => {
    cy.login(users.standard.username, users.standard.password);
    cy.visit('/inventory.html');
    inventoryPage.addItem('Sauce Labs Backpack');
    inventoryPage.openCart();
    cartPage.checkout();
  });
  it('validates required checkout fields', () => {
    checkoutPage.continue();
    checkoutPage.assertErrorContains('First Name is required');
  });
  it('completes checkout with valid customer info', () => {
    checkoutPage.fillCustomer(checkout.firstName, checkout.lastName, checkout.postalCode);
    checkoutPage.assertOverview();
    checkoutPage.finish();
    checkoutPage.assertComplete();
  });
});
