describe('Adicionar produto no carrinho', () => {
  it('Deve adicionar um produto no carrinho com sucesso', () => {

    cy.visit('https://www.saucedemo.com')

    // Login
    cy.get('#user-name').type('standard_user')
    cy.get('#password').type('secret_sauce')
    cy.get('#login-button').click()

    cy.url().should('include', '/inventory.html')

    // Adicionar produto
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()

    // Validar badge do carrinho
    cy.get('.shopping_cart_badge')
      .should('be.visible')
      .and('contain.text', '1')
  })
})
