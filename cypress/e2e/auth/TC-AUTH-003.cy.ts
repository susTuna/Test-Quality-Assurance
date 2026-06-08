describe('TC-AUTH-003 | Logout dan verifikasi session terhapus dari Local Storage', () => {
  it('Login dan kemudian Logout', () => {
    cy.visit('/#/login');
    cy.contains('button', 'Customer Login').click();
    cy.get('#userSelect').select('Harry Potter');
    cy.contains('button', 'Login').click();
    
    cy.contains('button', 'Logout').click();
    cy.url().should('include', '/customer');
    
    cy.window().its('localStorage').invoke('getItem', 'CurrentUser').should('be.null');
  });
});
