describe('Cart', () => {
  beforeEach(() => {
    cy.clearCart();
    cy.visit('/');
    cy.waitForProducts();
  });

  it('shows the empty cart page when no items are added', () => {
    cy.get('[data-cy="nav-cart-link"]').click();
    cy.get('[data-cy="empty-cart"]').should('be.visible');
  });

  it('shows no badge on the nav cart icon when cart is empty', () => {
    cy.get('[data-cy="cart-badge"]').should('not.exist');
  });

  it('increments the nav badge after adding a product', () => {
    cy.addFirstProductToCart();
    cy.get('[data-cy="cart-badge"]').should('contain', '1');
  });

  it('displays the added product on the Cart page', () => {
    cy.addFirstProductToCart();
    cy.get('[data-cy="nav-cart-link"]').click();
    cy.get('[data-cy="cart-item"]').should('have.length', 1);
    cy.get('[data-cy="cart-item-name"]').should('not.be.empty');
  });

  it('increments quantity when the same product is added twice', () => {
    cy.addFirstProductToCart();
    cy.addFirstProductToCart();
    cy.get('[data-cy="cart-badge"]').should('contain', '2');

    cy.get('[data-cy="nav-cart-link"]').click();
    cy.get('[data-cy="cart-item"]').should('have.length', 1);
    cy.get('[data-cy="cart-item-qty"]').should('contain', 'Qty: 2');
  });

  it('cart total matches the item price × quantity', () => {
    cy.addFirstProductToCart();
    cy.get('[data-cy="nav-cart-link"]').click();

    cy.get('[data-cy="cart-item-total"]').first().invoke('text').then((itemTotal) => {
      cy.get('[data-cy="cart-total"]').should('contain', itemTotal.trim());
    });
  });

  it('removes an item from the cart when the trash icon is clicked', () => {
    cy.addFirstProductToCart();
    cy.get('[data-cy="nav-cart-link"]').click();
    cy.get('[data-cy="cart-item"]').should('have.length', 1);
    cy.get('[data-cy="remove-from-cart"]').first().click();
    cy.get('[data-cy="empty-cart"]').should('be.visible');
  });

  it('updates the nav badge to 0 after removing the only cart item', () => {
    cy.addFirstProductToCart();
    cy.get('[data-cy="cart-badge"]').should('contain', '1');
    cy.get('[data-cy="nav-cart-link"]').click();
    cy.get('[data-cy="remove-from-cart"]').first().click();
    cy.get('[data-cy="cart-badge"]').should('not.exist');
  });

  it('persists cart items across a full page refresh', () => {
    cy.addFirstProductToCart();
    cy.get('[data-cy="cart-badge"]').should('contain', '1');

    cy.reload();
    cy.waitForProducts();

    cy.get('[data-cy="cart-badge"]').should('contain', '1');
  });

  it('checkout button is visible on the cart page', () => {
    cy.addFirstProductToCart();
    cy.get('[data-cy="nav-cart-link"]').click();
    cy.get('[data-cy="checkout-button"]').should('be.visible');
  });
});
