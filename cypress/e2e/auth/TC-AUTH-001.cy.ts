describe('TC-AUTH-001 | Login sebagai Customer dengan akun valid melalui dropdown', () => {
  before(() => cy.window().then(win => win.localStorage.clear()));

  it('Login dengan akun valid', () => {
    cy.visit('/#/login');
    cy.contains('button', 'Customer Login').click();
    cy.get('#userSelect').select('Harry Potter');
    cy.contains('button', 'Login').click();
    
    cy.contains('Welcome Harry Potter !!').should('be.visible');
    cy.window().its('localStorage').invoke('getItem', 'CurrentUser').should('exist');
  });
});
