describe('Home Page', () => {
  beforeEach(() => {
    cy.clearCart();
    cy.visit('/');
  });

  it('displays the store headline', () => {
    cy.contains('Discover').should('be.visible');
    cy.contains('Premium').should('be.visible');
  });

  it('shows a loading skeleton while products are fetching', () => {
    cy.visit('/');
    cy.get('[data-cy="loading-skeleton"]').should('exist');
  });

  it('renders the product grid after loading', () => {
    cy.waitForProducts();
    cy.get('[data-cy="product-card"]').should('have.length.greaterThan', 0);
  });

  it('shows up to 20 products per page', () => {
    cy.waitForProducts();
    cy.get('[data-cy="product-card"]').should('have.length.at.most', 20);
  });

  it('each product card has a name, price and add-to-cart button', () => {
    cy.waitForProducts();
    cy.get('[data-cy="product-card"]').first().within(() => {
      cy.get('[data-cy="product-name"]').should('not.be.empty');
      cy.get('[data-cy="product-price"]').should('contain', '$');
      cy.get('[data-cy="add-to-cart"]').should('exist');
    });
  });

  it('disables the Previous button on page 1', () => {
    cy.waitForProducts();
    cy.get('[data-cy="prev-page"]').should('be.disabled');
  });

  it('shows the page indicator defaulting to Page 1', () => {
    cy.waitForProducts();
    cy.get('[data-cy="page-indicator"]').should('contain', 'Page 1');
  });

  it('navigates to the next page when Next is clicked', () => {
    cy.waitForProducts();
    cy.get('[data-cy="next-page"]').click();
    cy.get('[data-cy="page-indicator"]', { timeout: 25000 }).should('contain', 'Page 2');
    cy.waitForProducts();
    cy.get('[data-cy="product-card"]').should('have.length.greaterThan', 0);
  });

  it('navigates back to page 1 from page 2', () => {
    cy.waitForProducts();
    cy.get('[data-cy="next-page"]').click();
    cy.get('[data-cy="page-indicator"]', { timeout: 25000 }).should('contain', 'Page 2');
    cy.waitForProducts();
    cy.get('[data-cy="prev-page"]').click();
    cy.get('[data-cy="page-indicator"]', { timeout: 10000 }).should('contain', 'Page 1');
    cy.waitForProducts();
  });

  it('restores from the cache instantly when revisiting a page', () => {
    cy.waitForProducts();
    cy.get('[data-cy="next-page"]').click();
    cy.get('[data-cy="page-indicator"]', { timeout: 25000 }).should('contain', 'Page 2');
    cy.waitForProducts();

    cy.get('[data-cy="prev-page"]').click();
    cy.get('[data-cy="product-grid"]', { timeout: 5000 }).should('exist');
    cy.get('[data-cy="loading-skeleton"]').should('not.exist');
    cy.get('[data-cy="page-indicator"]').should('contain', 'Page 1');
  });
});
