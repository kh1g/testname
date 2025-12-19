describe('template spec', () => {
  beforeEach(() => {
    cy.visit('https://automationteststore.com/')
    cy.login("username", "password")
  });


  it('details change', () => {
    
    cy.contains('Edit account details').click({force: true})
    cy.get('[id="AccountFrm_firstname"]').clear().type('Khatia')
    cy.get('[id="AccountFrm_lastname"]').clear().type('Gaprindashvili')
    cy.contains('Continue').click()
    cy.contains("Success: Your account has been successfully updated.").should('be.visible')
  })

  it('address change', () => {
    
    cy.contains('Manage Address Book').click({force: true})
    cy.get('[title="Edit"]').click()
    cy.get('[id="AddressFrm_address_1"]').clear().type('Tbilisi')
    cy.contains('Continue').click()
    cy.contains("Your address has been successfully updated").should('be.visible')
  
  })
  
  it('password change', () => {
    
    cy.contains('Change password').click({force: true})
    cy.get('[id="PasswordFrm_current_password"]').clear().type('khatia123')
    cy.get('[id="PasswordFrm_password"]').clear().type('khatia123')
    cy.get('[id="PasswordFrm_confirm"]').clear().type('khatia123')
    cy.contains('Continue').click()
    cy.contains("Success: Your password has been successfully updated.").should('be.visible')
  
  })
  
  
  
})