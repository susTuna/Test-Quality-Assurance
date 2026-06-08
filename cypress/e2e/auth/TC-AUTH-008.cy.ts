describe('TC-AUTH-008 | Akses halaman protected tanpa login via direct URL', () => {
  before(() => cy.window().then(win => win.localStorage.clear()));

  it('Akses halaman protected tanpa login', () => {
    cy.visit('/#/manager');
    cy.url().should('not.include', '/manager');

    cy.visit('/#/account');
    cy.url().should('not.include', '/account');
  });
});
