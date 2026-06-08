describe('TC-AUTH-007 | Akses dashboard Manager sebagai Customer', () => {
  it('Akses URL dashboard manager setelah login customer', () => {
    cy.visit('/#/login');
    cy.contains('button', 'Customer Login').click();
    cy.get('#userSelect').select('Harry Potter');
    cy.contains('button', 'Login').click();
    
    cy.visit('/#/manager');
    
    cy.url().should('not.include', '/manager');
  });
});
