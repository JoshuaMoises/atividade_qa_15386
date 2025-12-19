describe('Login Inválido - Sauce Demo', () => {
  it('Deve exibir mensagem de erro ao tentar login inválido', () => {

    cy.visit('https://www.saucedemo.com')

    cy.get('#user-name').type('usuario_invalido')
    cy.get('#password').type('senha_invalida')

    cy.get('#login-button').click()

    cy.get('[data-test="error"]')
      .should('be.visible')
      .and('contain.text', 'Username and password do not match')
  })
})
