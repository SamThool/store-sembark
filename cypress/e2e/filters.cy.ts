describe('Filter Bar', () => {
  beforeEach(() => {
    cy.clearCart();
    cy.visit('/');
    cy.waitForProducts();
  });

  it('renders "All Products" pill and category pills after products load', () => {
    cy.get('[data-cy="category-all"]').should('be.visible');
  });

  it('clicking a category pill adds categoryId to the URL', () => {
    cy.get('[data-cy^="category-"]:not([data-cy="category-all"])').first().click();
    cy.url().should('include', 'categoryId=');
  });

  it('clicking "All Products" removes categoryId from the URL', () => {
    cy.get('[data-cy^="category-"]:not([data-cy="category-all"])').first().click();
    cy.url().should('include', 'categoryId=');
    cy.get('[data-cy="category-all"]').click();
    cy.url().should('not.include', 'categoryId=');
  });

  it('sort dropdown defaults to "recommended"', () => {
    cy.get('[data-cy="sort-select"]').should('have.value', 'recommended');
  });

  it('selecting price-asc sets sort=price-asc in URL', () => {
    cy.get('[data-cy="sort-select"]').select('price-asc');
    cy.url().should('include', 'sort=price-asc');
  });

  it('selecting price-desc sets sort=price-desc in URL', () => {
    cy.get('[data-cy="sort-select"]').select('price-desc');
    cy.url().should('include', 'sort=price-desc');
  });

  it('selecting name-asc sets sort=name-asc in URL', () => {
    cy.get('[data-cy="sort-select"]').select('name-asc');
    cy.url().should('include', 'sort=name-asc');
  });

  it('selecting name-desc sets sort=name-desc in URL', () => {
    cy.get('[data-cy="sort-select"]').select('name-desc');
    cy.url().should('include', 'sort=name-desc');
  });

  it('price-asc sort renders cards in ascending price order', () => {
    cy.get('[data-cy="sort-select"]').select('price-asc');
    cy.get('[data-cy="product-price"]').then($prices => {
      const prices = [...$prices].map(el =>
        parseFloat(el.innerText.replace('$', ''))
      );
      const sorted = [...prices].sort((a, b) => a - b);
      expect(prices).to.deep.equal(sorted);
    });
  });

  it('price-desc sort renders cards in descending price order', () => {
    cy.get('[data-cy="sort-select"]').select('price-desc');
    cy.get('[data-cy="product-price"]').then($prices => {
      const prices = [...$prices].map(el =>
        parseFloat(el.innerText.replace('$', ''))
      );
      const sorted = [...prices].sort((a, b) => b - a);
      expect(prices).to.deep.equal(sorted);
    });
  });

  it('name-asc sort renders cards in A→Z order', () => {
    cy.get('[data-cy="sort-select"]').select('name-asc');
    cy.get('[data-cy="product-name"]').then($names => {
      const names = [...$names].map(el => el.innerText.trim().toLowerCase());
      const sorted = [...names].sort((a, b) => a.localeCompare(b));
      expect(names).to.deep.equal(sorted);
    });
  });

  it('name-desc sort renders cards in Z→A order', () => {
    cy.get('[data-cy="sort-select"]').select('name-desc');
    cy.get('[data-cy="product-name"]').then($names => {
      const names = [...$names].map(el => el.innerText.trim().toLowerCase());
      const sorted = [...names].sort((a, b) => b.localeCompare(a));
      expect(names).to.deep.equal(sorted);
    });
  });

  it('sort param persists on page reload (link sharing)', () => {
    cy.get('[data-cy="sort-select"]').select('price-desc');
    cy.url().then(url => {
      cy.visit(url);
      cy.waitForProducts();
      cy.get('[data-cy="sort-select"]').should('have.value', 'price-desc');
    });
  });

  it('categoryId param persists on page reload (link sharing)', () => {
    cy.get('[data-cy^="category-"]:not([data-cy="category-all"])').first().click();
    cy.url().then(url => {
      cy.visit(url);
      cy.waitForProducts();
      cy.url().should('include', 'categoryId=');
    });
  });
});
