describe('TC-MGR-001 | Menambahkan Customer baru', () => {
  it('Menambahkan customer dengan data valid', () => {
    cy.visit('/#/manager');
    cy.contains('button', 'Add Customer').click();
    cy.get('input[ng-model="fName"]').type('John');
    cy.get('input[ng-model="lName"]').type('Doe');
    cy.get('input[ng-model="postCd"]').type('12345');
    cy.get('button[type="submit"]').click();
    
    cy.on('window:alert', text => expect(text).to.contains('Customer added successfully'));
  });
});
