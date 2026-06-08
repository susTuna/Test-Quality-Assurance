describe('TC-CUST-002 | Melakukan withdrawal', () => {
  it('Withdrawal saldo', () => {
    cy.visit('/#/login');
    cy.contains('button', 'Customer Login').click();
    cy.get('#userSelect').select('Harry Potter');
    cy.contains('button', 'Login').click();
    
    cy.contains('button', 'Deposit').click();
    cy.get('input[ng-model="amount"]').type('100');
    cy.get('form').contains('button', 'Deposit').click();
    
    cy.contains('button', 'Withdrawl').click(); 
    cy.wait(1000);
    cy.get('input[ng-model="amount"]').type('50');
    cy.get('form').contains('button', 'Withdraw').click();
    
    cy.contains('Transaction successful').should('be.visible');
  });
});
