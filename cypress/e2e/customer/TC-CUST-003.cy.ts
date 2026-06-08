describe('TC-CUST-003 | Melihat Riwayat Transaksi', () => {
  it('Melihat riwayat transaksi', () => {
    cy.visit('/#/login');
    cy.contains('button', 'Customer Login').click();
    cy.get('#userSelect').select('Harry Potter');
    cy.contains('button', 'Login').click();
    
    cy.contains('button', 'Transactions').click();
    cy.get('table').should('be.visible');
  });
});
