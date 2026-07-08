import { CartPage } from '../../pages/cart.page';
import { CheckoutPage } from '../../pages/checkout.page';
import { InventoryPage } from '../../pages/inventory.page';
import checkout from '../../fixtures/checkout.json';
import users from '../../fixtures/users.json';

describe('End-to-end purchase flow', () => {
  it('purchases a product successfully', () => {
    const inventoryPage = new InventoryPage();
    const cartPage = new CartPage();
    const checkoutPage = new CheckoutPage();
    cy.login(users.standard.username, users.standard.password);
    cy.visit('/inventory.html');
    inventoryPage.addItem('Sauce Labs Backpack');
    inventoryPage.assertCartBadge(1);
    inventoryPage.openCart();
    cartPage.assertLoaded();
    cartPage.checkout();
    checkoutPage.fillCustomer(checkout.firstName, checkout.lastName, checkout.postalCode);
    checkoutPage.assertOverview();
    checkoutPage.finish();
    checkoutPage.assertComplete();
  });
});
