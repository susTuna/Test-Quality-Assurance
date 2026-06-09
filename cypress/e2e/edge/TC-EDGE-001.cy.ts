describe('TC-EDGE-001 | Input Non-Numerik pada Deposit/Withdrawal', () => {
  it('Bypass validasi type="number"', () => {
    cy.visit('/#/login');
    cy.contains('button', 'Customer Login').click();
    cy.get('#userSelect').select('Harry Potter');
    cy.contains('button', 'Login').click();
    
    cy.contains('button', 'Deposit').click();
    cy.get('input[ng-model="amount"]').invoke('attr', 'type', 'text').type('abc');
    cy.get('form').contains('button', 'Deposit').click();
    
    cy.contains('Please enter a valid number').should('be.visible');
  });
});
