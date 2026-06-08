describe('TC-AUTH-006 | Akses dashboard Customer sebagai Manager', () => {
  it('Akses URL dashboard customer setelah login manager', () => {
    cy.visit('/#/login');
    cy.contains('button', 'Bank Manager Login').click();
    
    cy.visit('/#/account');
    
    cy.url().should('not.include', '/account');
  });
});
