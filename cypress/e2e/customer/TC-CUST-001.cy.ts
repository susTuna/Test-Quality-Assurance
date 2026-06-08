describe('TC-CUST-001 | Melakukan deposit', () => {
  it('Deposit saldo', () => {
    cy.visit('/#/login');
    cy.contains('button', 'Customer Login').click();
    cy.get('#userSelect').select('Harry Potter');
    cy.contains('button', 'Login').click();
    
    cy.contains('button', 'Deposit').click();
    cy.get('input[ng-model="amount"]').type('100');
    cy.get('form').contains('button', 'Deposit').click();
    
    cy.contains('Deposit Successful').should('be.visible');
  });
});
