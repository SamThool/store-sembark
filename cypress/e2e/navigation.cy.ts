describe('Navigation', () => {
  beforeEach(() => {
    cy.clearCart();
    cy.visit('/');
  });

  it('logo click navigates to the home page', () => {
    cy.get('[data-cy="nav-cart-link"]').click();
    cy.get('[data-cy="nav-logo"]').click();
    cy.url().should('eq', Cypress.config().baseUrl + '/');
  });

  it('cart icon navigates to /cart', () => {
    cy.get('[data-cy="nav-cart-link"]').click();
    cy.url().should('include', '/cart');
  });

  it('clicking a product card navigates to the detail page', () => {
    cy.waitForProducts();
    cy.get('[data-cy="product-card"]').first().click();
    cy.url().should('include', '/product/');
  });

  it('product detail page shows name, price and Add to Cart button', () => {
    cy.waitForProducts();
    cy.get('[data-cy="product-card"]').first().click();
    cy.contains('Add to Cart', { timeout: 15000 }).should('be.visible');
    cy.get('h1').should('not.be.empty');
    cy.contains('$').should('be.visible');
  });

  it('back link on detail page returns to the home listing', () => {
    cy.waitForProducts();
    cy.get('[data-cy="product-card"]').first().click();
    cy.contains('Back to all products', { timeout: 15000 }).click();
    cy.url().should('eq', Cypress.config().baseUrl + '/');
  });

  it('renders a 404 message for unknown routes', () => {
    cy.visit('/this-route-does-not-exist', { failOnStatusCode: false });
    cy.contains('404').should('be.visible');
  });
});
