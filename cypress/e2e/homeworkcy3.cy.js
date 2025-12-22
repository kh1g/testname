import userData from '../fixtures/user.json'

describe('template spec', () => {
  beforeEach(() => {
    cy.visit('https://automationexercise.com/')
    cy.contains("Home").should('be.visible')
    cy.contains(" Signup / Login").click()
    
  })

it('Register User', () => {
    
    cy.contains("New User Signup!").should('be.visible')
    cy.get('[data-qa="signup-name"]').type(userData.name)
    cy.get('[data-qa="signup-email"]').type(userData.email)
    cy.get('[data-qa="signup-button"]').click()
    cy.contains("Enter Account Information").should('be.visible')
    cy.get('[id="uniform-id_gender2"]').click()
    cy.get('[id="password"]').type(userData.password)
    cy.get('[id="days"]').select(userData.day)
    cy.get('[id="months"]').select(userData.month)
    cy.get('[id="years"]').select(userData.year)
    cy.get('[id="newsletter"]').check()
    cy.get('[id="optin"]').check()
    cy.get('[id="first_name"]').type(userData.name)
    cy.get('[id="last_name"]').type(userData.lastName)
    cy.get('[id="company"]').type(userData.company)
    cy.get('[id="address1"]').type(userData.Address)
    cy.get('[id="address2"]').type(userData.Address2)
    cy.get('[id="country"]').select(userData.Country)
    cy.get('[id="state"]').type(userData.State)
    cy.get('[id="city"]').type(userData.City)
    cy.get('[id="zipcode"]').type(userData.zipcode)
    cy.get('[id="mobile_number"]').type(userData.mobileNumber)
    cy.get('[data-qa="create-account"]').click()
    cy.contains("Account Created!").should('be.visible')
    cy.get('[data-qa="continue-button"]').click()
    cy.contains("Logged in as " + userData.name).should('be.visible')


  })

  it('login User with correct email and password', () => {
    
    
    cy.contains("Login to your account").should('be.visible')
    cy.get('[data-qa="login-email"]').type(userData.email)
    cy.get('[data-qa="login-password"]').type(userData.password)
    cy.get('[data-qa="login-button"]').click()
    cy.contains("Logged in as " + userData.name).should('be.visible')
    cy.contains(" Delete Account").click()
    cy.contains("Account Deleted!").should('be.visible')
    
  })

  it('login User with incorrect email and password', () => {
    

    cy.contains("Login to your account").should('be.visible')
    cy.get('[data-qa="login-email"]').type(userData.email)
    cy.get('[data-qa="login-password"]').type(userData.password)
    cy.get('[data-qa="login-button"]').click()
    cy.contains("Your email or password is incorrect!").should('be.visible')
    
  })




}) 