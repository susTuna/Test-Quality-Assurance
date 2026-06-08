describe('TC-AUTH-004 | Login sebagai Manager', () => {
  before(() => cy.window().then(win => win.localStorage.clear()));

  it('Login sebagai Manager', () => {
    cy.visit('/#/login');
    cy.contains('button', 'Bank Manager Login').click();
    
    cy.url().should('include', '/manager');
    cy.contains('button', 'Add Customer').should('be.visible');
  });
});
