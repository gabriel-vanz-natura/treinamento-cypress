/// <reference types="cypress" />

describe('Funcionalidade de Login', function() {
  it('Login com sucesso', function() {
    cy.visit('/login')

    // Email: [data-testid="email"]
    // Senha: [data-testid="senha"]
    // Entrar: [data-testid="entrar"]


    // cy.get() busca um elemento na página usando um seletor CSS.
    // Aqui estamos buscando o campo de e-mail pelo atributo 'data-testid'.
    // Atributos 'data-testid' são a forma mais robusta de selecionar elementos em testes.
    cy.get("[data-testid='email']")
    // .type() simula o usuário digitando um texto no campo encontrado.
      .type("fulano@qa.com");
    
    // Buscamos o campo de senha pelo seu atributo 'data-testid'.
    cy.get("[data-testid='senha']")
      // Digitamos a senha no campo.
      .type("teste");

    // Buscamos o botão de login pelo seu atributo 'data-testid'.
    cy.get("[data-testid='entrar']")
      // .click() simula o usuário clicando no botão.
      .click();

    cy.get('[data-testid="logout"]')
      .should("be.visible")
      .and("contain", "Logout");

    // // cy.url() captura a URL atual da página após o clique.
    // // .should('include', '/home') verifica se a URL contém '/home',
    // // confirmando que o login foi bem-sucedido e o usuário foi redirecionado.
    // cy.url().should("include", "/home");

    // // cy.contains() busca um elemento que contenha o texto especificado.
    // // Aqui verificamos se a mensagem de boas-vindas aparece na tela após o login.
    // cy.contains("Bem Vindo").should("be.visible");
  })
})