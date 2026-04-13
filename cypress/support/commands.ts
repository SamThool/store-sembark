Cypress.Commands.add('clearCart', () => {
  cy.clearLocalStorage('cartItems');
});

Cypress.Commands.add('waitForProducts', () => {
  cy.get('[data-cy="loading-skeleton"], [data-cy="product-grid"]', { timeout: 25000 })
    .should('exist');
  cy.get('[data-cy="product-grid"]', { timeout: 25000 }).should('exist');
  cy.get('[data-cy="loading-skeleton"]').should('not.exist');
});

Cypress.Commands.add('addFirstProductToCart', () => {
  cy.get('[data-cy="product-grid"]', { timeout: 25000 }).should('exist');
  cy.get('[data-cy="add-to-cart"]').first().click();
});

declare global {
  namespace Cypress {
    interface Chainable {
      clearCart(): Chainable<void>;
      waitForProducts(): Chainable<void>;
      addFirstProductToCart(): Chainable<void>;
    }
  }
}

export {};
