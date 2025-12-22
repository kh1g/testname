Cypress.Commands.add('login', (username, password) => {
  cy.visit('https://automationteststore.com/index.php?rt=account/login')

  cy.contains('Login or register').click()
  cy.get('[id="loginFrm_loginname"]').type('Khat1a')
  cy.get('[id="loginFrm_password"]').type('khatia123')
  cy.get('[title="Login"]').click()

  cy.contains('Welcome back').should('be.visible')
})