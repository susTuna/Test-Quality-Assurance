describe('TC-AUTH-002 | Login tanpa memilih akun (dropdown default)', () => {
  before(() => cy.window().then(win => win.localStorage.clear()));

  it('Mencoba login tanpa memilih akun', () => {
    cy.visit('/#/login');
    cy.contains('button', 'Customer Login').click();
    
    cy.get('button[type="submit"]').invoke('removeClass', 'ng-hide').click({ force: true });
    
    cy.url().should('not.include', '/account');
    cy.window().its('localStorage').invoke('getItem', 'CurrentUser').should('be.null');
  });
});
