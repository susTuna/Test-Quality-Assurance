describe('TC-AUTH-005 | Logout dari akun Manager', () => {
  it('Mencari tombol Logout pada dashboard Manager', () => {
    cy.visit('/#/login');
    cy.contains('button', 'Bank Manager Login').click();
    cy.url().should('include', '/manager');
    
    cy.contains('button', 'Logout').should('be.visible');
  });
});
