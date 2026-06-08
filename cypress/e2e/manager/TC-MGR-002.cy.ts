describe('TC-MGR-002 | Menambahkan Rekening Customer', () => {
  it('Membuka account untuk customer yang ada', () => {
    cy.visit('/#/manager');
    cy.contains('button', 'Open Account').click();
    cy.get('#userSelect').select('Harry Potter');
    cy.get('#currency').select('Dollar');
    cy.contains('button', 'Process').click();
    
    cy.on('window:alert', text => expect(text).to.contains('Account created successfully'));
  });
});
