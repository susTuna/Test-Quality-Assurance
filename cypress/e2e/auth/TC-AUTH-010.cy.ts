describe('TC-AUTH-010 | Refresh halaman setelah login (session tetap aktif)', () => {
  it('Refresh halaman', () => {
    cy.visit('/#/login');
    cy.contains('button', 'Customer Login').click();
    cy.get('#userSelect').select('Harry Potter');
    cy.contains('button', 'Login').click();
    
    cy.wait(1000);
    cy.reload();
    cy.url().should('include', '/account');
    cy.contains('Welcome Harry Potter !!').should('be.visible');
  });
});
