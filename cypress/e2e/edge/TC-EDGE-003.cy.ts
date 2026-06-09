describe('TC-EDGE-003 | Whitespace pada Post Code Customer', () => {
  it('Menambahkan customer dengan spasi berlebih', () => {
    cy.visit('/#/manager');
    cy.contains('button', 'Add Customer').click();
    cy.get('input[ng-model="fName"]').type('Jane');
    cy.get('input[ng-model="lName"]').type('Doe');
    cy.get('input[ng-model="postCd"]').type('E12317');
    cy.get('button[type="submit"]').click();
    
    cy.contains('button', 'Add Customer').click();
    cy.get('input[ng-model="fName"]').clear().type('Jane');
    cy.get('input[ng-model="lName"]').clear().type('Doe');
    cy.get('input[ng-model="postCd"]').clear().type('E12317 ');
    cy.get('button[type="submit"]').click();
    
    cy.on('window:alert', text => expect(text).to.contains('Customer may be duplicate'));
  });
});
