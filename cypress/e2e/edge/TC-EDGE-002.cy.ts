describe('TC-EDGE-002 | String concatenation pada saldo', () => {
  it('Deposit dan manipulasi Angular service', () => {
    cy.visit('/#/login');
    cy.contains('button', 'Customer Login').click();
    cy.get('#userSelect').select('Harry Potter');
    cy.contains('button', 'Login').click();
    
    cy.contains('button', 'Deposit').click();
    cy.get('input[ng-model="amount"]').type('100');
    cy.get('form').contains('button', 'Deposit').click();
    
    cy.window().then(win => {
      win.angular.element(win.document.body).injector().get('Account').updateAmount(1004, '50');
    });
    
    cy.reload();
    
    cy.contains('.ng-binding', '150').should('be.visible');
  });
});
