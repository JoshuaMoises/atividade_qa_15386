describe('Realizar compra de um produto', () => {
  it('Deve concluir a compra com sucesso', () => {

    cy.visit('https://www.saucedemo.com')

    // Login
    cy.get('#user-name').type('standard_user')
    cy.get('#password').type('secret_sauce')
    cy.get('#login-button').click()

    cy.url().should('include', '/inventory.html')

    // Adicionar produto
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()

    cy.get('.shopping_cart_badge').should('contain.text', '1')

    // Ir para carrinho
    cy.get('.shopping_cart_link').click()
    cy.url().should('include', '/cart.html')

    // Checkout
    cy.get('#checkout').click()
    cy.url().should('include', '/checkout-step-one.html')

    // Dados do comprador
    cy.get('#first-name').type('Joshua')
    cy.get('#last-name').type('Laurentino')
    cy.get('#postal-code').type('12345')

    cy.get('#continue').click()
    cy.url().should('include', '/checkout-step-two.html')

    // Finalizar compra
    cy.get('#finish').click()

    // Validação final
    cy.get('.complete-header')
      .should('be.visible')
      .and('contain.text', 'Thank you for your order')
  })
})
