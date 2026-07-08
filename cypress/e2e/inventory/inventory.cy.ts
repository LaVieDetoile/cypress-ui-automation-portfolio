import { InventoryPage } from '../../pages/inventory.page';
import users from '../../fixtures/users.json';

describe('Inventory', () => {
  const inventoryPage = new InventoryPage();
  beforeEach(() => {
    cy.login(users.standard.username, users.standard.password);
    cy.visit('/inventory.html');
  });
  it('loads product listing', () => inventoryPage.assertLoaded());
  it('sorts products by name A-Z', () => {
    inventoryPage.sortBy('az');
    inventoryPage.productNames().should((names) => expect(names).to.deep.equal([...names].sort()));
  });
  it('sorts products by price low-high', () => {
    inventoryPage.sortBy('lohi');
    inventoryPage
      .productPrices()
      .should((prices) => expect(prices).to.deep.equal([...prices].sort((a, b) => a - b)));
  });
});
