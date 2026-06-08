describe('TC-AUTH-009 | Manipulasi Local Storage untuk bypass autentikasi', () => {
  before(() => cy.window().then(win => win.localStorage.clear()));

  it('Injeksi data session manual', () => {
    cy.visit('/#/login');
    cy.window().then(win => {
      win.localStorage.setItem('CurrentUser', JSON.stringify({"fName":"Harry","lName":"Potter","postCd":"E725JB","id":2,"date":"2026-06-08T13:21:36.190Z","accountNo":[1004,1005,1006],"$$hashKey":"object:9"}));
    });
    
    cy.visit('/#/account');
    
    cy.url().should('not.include', '/account');
  });
});
