describe('TC-EDGE-004 | Akses Account ID yang tidak valid', () => {
  it('Manipulasi CurrentAccount ke ID tidak valid', () => {
    cy.visit('/#/login');
    cy.contains('button', 'Customer Login').click();
    cy.get('#userSelect').select('Harry Potter');
    cy.contains('button', 'Login').click();
    
    cy.window().then(win => {
      win.localStorage.setItem('CurrentAccount', JSON.stringify({ accountNo: 9999, currency: 'Dollar' }));
    });
    
    cy.contains('button', 'Transactions').click();
    
    cy.contains('Account does not exist').should('be.visible');
  });
});
