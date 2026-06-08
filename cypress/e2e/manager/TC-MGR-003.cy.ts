describe('TC-MGR-003 | Menghapus Customer', () => {
  it('Menghapus customer melalui menu Customers', () => {
    cy.visit('/#/manager');
    cy.contains('button', 'Customers').click();
    cy.get('input[ng-model="searchCustomer"]').type('Harry');
    cy.get('table').contains('td', 'Harry').parent().find('button').contains('Delete').click();
    
    cy.get('input[ng-model="searchCustomer"]').clear().type('Harry');
    cy.get('table').contains('td', 'Harry').should('not.exist');
  });
});
