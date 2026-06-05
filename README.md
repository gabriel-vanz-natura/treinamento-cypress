# 🌲 Treinamento de Automação com Cypress

> Repositório de capacitação interna da squad em automação de testes com Cypress.

---

## 🚀 Sobre o Treinamento

Este repositório foi criado para capacitar os QAs da nossa squad na automação de testes utilizando o **Cypress**, uma das ferramentas mais modernas e populares do mercado para testes de front-end.

Aqui você vai aprender do zero: desde a instalação das ferramentas até a criação do seu primeiro teste automatizado. O foco inicial é automatizar o cenário de **login** no site de testes [ServeRest](https://front.serverest.dev/), que simula uma loja virtual completa e é perfeito para praticar.

---

## 📋 Pré-requisitos (Passo a Passo)

Antes de começar, você vai precisar instalar alguns programas no seu computador. Siga os passos abaixo:

### 1. Node.js

O **Node.js** é o ambiente que permite rodar JavaScript fora do navegador. O Cypress precisa dele para funcionar.

**Como instalar:**

1. Acesse o site oficial: [https://nodejs.org](https://nodejs.org)
2. Baixe a versão **LTS** (Long Term Support), é a versão mais estável e recomendada.
3. Execute o instalador baixado e siga os passos clicando em "Next" até finalizar.

**Como verificar se foi instalado corretamente:**

Abra o seu terminal (no Windows, procure por "Prompt de Comando" ou "PowerShell") e digite os comandos abaixo, um de cada vez:

```bash
node -v
```

> Deve aparecer algo como: `v22.19.0` (o número pode variar, o importante é aparecer uma versão).

```bash
npm -v
```

> Deve aparecer algo como: `11.6.2`. O **npm** é o gerenciador de pacotes que vem junto com o Node.js, é ele que usamos para instalar o Cypress.

---

### 2. VS Code (Editor de Código)

O **VS Code** é o editor de código que vamos usar para escrever os testes.

**Como instalar:**

1. Acesse: [https://code.visualstudio.com](https://code.visualstudio.com)
2. Clique em "Download for Windows" (ou o sistema correspondente ao seu).
3. Execute o instalador e siga os passos.

---

### 3. Extensões Recomendadas para o VS Code

Após instalar o VS Code, instale as extensões abaixo para ter uma experiência muito melhor ao escrever testes com Cypress. Para instalar, abra o VS Code, clique no ícone de blocos no menu lateral esquerdo (Extensions) e pesquise pelo nome:

| Extensão                           | Para que serve                                                                                      |
| ----------------------------------- | --------------------------------------------------------------------------------------------------- |
| **Cypress Snippets**          | Oferece atalhos de código prontos para comandos do Cypress, acelerando muito a escrita dos testes. |
| **ESLint**                    | Aponta erros de sintaxe e boas práticas no código enquanto você digita.                          |
| **Prettier - Code Formatter** | Formata o código automaticamente, deixando-o sempre organizado e fácil de ler.                    |
| **GitLens**                   | Melhora a integração com o Git dentro do VS Code.                                                 |

---

## 🛠️ Instalação e Configuração do Projeto

Agora vamos preparar o projeto. Abra o terminal **dentro da pasta do projeto** (no VS Code, use o menu `Terminal > New Terminal`).

### Passo 1: Iniciar o projeto Node.js

Este comando cria o arquivo `package.json`, que é como uma "ficha" do seu projeto que guarda informações como o nome, versão e as dependências (bibliotecas).

```bash
npm init -y
```

> A flag `-y` responde "sim" para todas as perguntas automaticamente, criando o arquivo com valores padrão.

---

### Passo 2: Instalar o Cypress

Este comando baixa e instala o Cypress como uma **dependência de desenvolvimento** (ou seja, uma ferramenta usada apenas durante o desenvolvimento, não em produção).

```bash
npm install cypress --save-dev
```

> Aguarde o download terminar. Pode levar alguns minutos dependendo da sua internet. ☕

---

### Passo 3: Abrir o Cypress pela primeira vez

```bash
npx cypress open
```

Isso vai abrir a interface visual do Cypress. Na primeira vez, ele vai te guiar por uma configuração inicial:

1. **Escolha o tipo de teste:** Selecione **"E2E Testing"** (End-to-End Testing). Esse modo testa a aplicação como um usuário real faria, do início ao fim.
2. **Clique em "Continue"** nas próximas telas e o Cypress vai criar automaticamente os arquivos de configuração necessários.
3. **Escolha o navegador:** O Cypress vai exibir os navegadores disponíveis no seu computador (Chrome, Firefox, Edge, etc.). Selecione o de sua preferência e clique em **"Start E2E Testing"**.

Pronto! A janela do Cypress estará aberta e pronta para rodar seus testes. 🎉

---

## 📁 Estrutura de Pastas Inicial

Após a configuração inicial, o Cypress cria uma estrutura de pastas automaticamente. Veja como ela fica:

```
treinamento-cypress/
│
├── cypress/
│   ├── e2e/                  ← 📂 Aqui ficam os seus arquivos de teste (.cy.js)
│   │   └── login.cy.js       ← Exemplo: arquivo de teste de login
│   │
│   ├── fixtures/             ← 📂 Arquivos de dados estáticos (ex: JSON com usuários de teste)
│   │
│   └── support/              ← 📂 Configurações e comandos customizados do Cypress
│       ├── commands.js       ← Onde você cria comandos personalizados reutilizáveis
│       └── e2e.js            ← Arquivo carregado antes de cada teste (configurações globais)
│
├── cypress.config.js         ← ⚙️ Arquivo principal de configuração do Cypress
├── package.json              ← 📋 "Ficha" do projeto com dependências e scripts
└── node_modules/             ← 📦 Pasta onde as dependências instaladas ficam (não mexa aqui!)
```

**Resumo rápido de cada pasta:**

- **`cypress/e2e/`**: É aqui que você vai criar e guardar todos os seus testes. Cada arquivo `.cy.js` representa um conjunto de testes de uma funcionalidade.
- **`cypress/support/`**: Guarda configurações que se aplicam a *todos* os testes. Com o tempo, você vai criar comandos customizados aqui para evitar repetição de código.
- **`cypress.config.js`**: O "painel de controle" do Cypress. É onde definimos configurações globais como a URL base da aplicação.

---

## 📝 Configurações Iniciais Importantes

### Configurando a `baseUrl`

Abra o arquivo **`cypress.config.js`** na raiz do projeto. Ele deve estar parecido com isso:

```js
const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
```

Adicione a propriedade `baseUrl` dentro de `e2e`, conforme abaixo:

```js
const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://front.serverest.dev", // ← URL base da aplicação que vamos testar
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
```

**Por que fazer isso?**

Ao definir a `baseUrl`, você não precisa escrever a URL completa toda vez que quiser visitar uma página. Por exemplo:

- **Sem `baseUrl`:** `cy.visit('https://front.serverest.dev/login')`
- **Com `baseUrl`:** `cy.visit('/login')` ← muito mais limpo!

O Cypress vai juntar automaticamente a `baseUrl` com o caminho que você passar. Isso também facilita muito quando você precisa trocar o ambiente (ex: de desenvolvimento para produção), basta alterar em um único lugar. ✅

---

## 🧪 Criando o Primeiro Teste (Cenário: Login)

### Passo 1: Criar o arquivo de teste

Dentro da pasta **`cypress/e2e/`**, crie um novo arquivo chamado **`login.cy.js`**.

> **Dica:** O sufixo `.cy.js` é a convenção do Cypress para identificar arquivos de teste. Sempre use esse padrão.

---

### Passo 2: Escrever o teste de login

Cole o código abaixo no arquivo `login.cy.js`:

```js
// describe() agrupa os testes relacionados a uma funcionalidade.
// O primeiro argumento é o nome do grupo (aparece no painel do Cypress).
describe("Funcionalidade: Login", () => {

  // beforeEach() é um "gancho" que roda ANTES de cada teste do grupo.
  // Usamos para visitar a página inicial antes de cada cenário.
  beforeEach(() => {
    // cy.visit('/') acessa a URL base que configuramos no cypress.config.js.
    // O '/' representa a página inicial (home) da aplicação.
    cy.visit("/");
  });

  // it() define um único caso de teste (cenário).
  // O texto descreve o que esse teste verifica.
  it("Deve realizar login com sucesso usando credenciais válidas", () => {

    // cy.get() busca um elemento na página usando um seletor CSS.
    // Aqui estamos buscando o campo de e-mail pelo atributo 'data-testid'.
    // Atributos 'data-testid' são a forma mais robusta de selecionar elementos em testes.
    cy.get("[data-testid='email']")
      // .type() simula o usuário digitando um texto no campo encontrado.
      .type("fulano@qa.com");

    // Buscamos o campo de senha pelo seu atributo 'data-testid'.
    cy.get("[data-testid='password']")
      // Digitamos a senha no campo.
      .type("teste");

    // Buscamos o botão de login pelo seu atributo 'data-testid'.
    cy.get("[data-testid='entrar']")
      // .click() simula o usuário clicando no botão.
      .click();

    // cy.url() captura a URL atual da página após o clique.
    // .should('include', '/home') verifica se a URL contém '/home',
    // confirmando que o login foi bem-sucedido e o usuário foi redirecionado.
    cy.url().should("include", "/home");

    // cy.contains() busca um elemento que contenha o texto especificado.
    // Aqui verificamos se a mensagem de boas-vindas aparece na tela após o login.
    cy.contains("Bem Vindo").should("be.visible");
  });
});
```

> **Importante:** Para este teste funcionar, você precisa de um usuário cadastrado no ServeRest. Acesse [https://front.serverest.dev/cadastrarusuarios](https://front.serverest.dev/cadastrarusuarios) e crie uma conta com o e-mail `fulano@qa.com` e a senha `teste`, ou substitua pelas credenciais que você criar.

---

## 🏃‍♂️ Como Executar os Testes

Existem duas formas de rodar seus testes com o Cypress:

### Modo Interface (recomendado para desenvolvimento)

```bash
npx cypress open
```

Abre a janela visual do Cypress, onde você consegue **ver o teste sendo executado em tempo real** no navegador, passo a passo. Ideal para criar e depurar testes.

---

### Modo Headless / Terminal (recomendado para CI/CD)

```bash
npx cypress run
```

Executa todos os testes **direto no terminal**, sem abrir uma janela de navegador visível. É mais rápido e é o modo utilizado em pipelines de integração contínua (CI/CD). Ao final, exibe um resumo com os resultados.

---

## � Principais Comandos do Cypress

Aqui está um guia de referência rápida com os comandos que você vai usar com mais frequência no dia a dia. Guarde essa seção como favorito!

---

### Navegação

| Comando           | O que faz                                                                     | Exemplo                |
| ----------------- | ----------------------------------------------------------------------------- | ---------------------- |
| `cy.visit(url)` | Acessa uma página. Se tiver `baseUrl` configurada, basta passar o caminho. | `cy.visit('/login')` |
| `cy.go('back')` | Volta para a página anterior (como clicar no botão "Voltar" do navegador).  | `cy.go('back')`      |
| `cy.reload()`   | Recarrega a página atual.                                                    | `cy.reload()`        |

---

### Buscando Elementos na Página

Antes de interagir com qualquer elemento (botão, campo, link...), o Cypress precisa encontrá-lo. Para isso, usamos os comandos abaixo:

| Comando                | O que faz                                                    | Exemplo                             |
| ---------------------- | ------------------------------------------------------------ | ----------------------------------- |
| `cy.get(seletor)`    | Busca elementos pelo seletor CSS. É o comando mais usado.   | `cy.get('[data-testid="email"]')` |
| `cy.contains(texto)` | Busca o primeiro elemento que contenha o texto especificado. | `cy.contains('Entrar')`           |
| `cy.find(seletor)`   | Busca um elemento*dentro* de outro já encontrado.         | `cy.get('form').find('button')`   |

> **Dica de ouro:** Prefira sempre selecionar elementos pelo atributo `data-testid`. Seletores baseados em classes CSS ou textos podem quebrar se o layout mudar. `data-testid` é criado especificamente para testes, então é muito mais estável.

---

### Interagindo com Elementos

Depois de encontrar o elemento, você pode realizar ações nele:

| Comando               | O que faz                                            | Exemplo                                |
| --------------------- | ---------------------------------------------------- | -------------------------------------- |
| `.type(texto)`      | Digita um texto em um campo de input.                | `cy.get('#nome').type('Maria')`      |
| `.click()`          | Clica em um elemento (botão, link, checkbox...).    | `cy.get('button').click()`           |
| `.clear()`          | Limpa o conteúdo de um campo de texto.              | `cy.get('#nome').clear()`            |
| `.select(valor)`    | Seleciona uma opção em um `<select>` (dropdown). | `cy.get('select').select('SP')`      |
| `.check()`          | Marca um checkbox ou radio button.                   | `cy.get('#termos').check()`          |
| `.uncheck()`        | Desmarca um checkbox.                                | `cy.get('#termos').uncheck()`        |
| `.dblclick()`       | Realiza um duplo clique em um elemento.              | `cy.get('.item').dblclick()`         |
| `.scrollIntoView()` | Rola a página até o elemento ficar visível.       | `cy.get('#rodape').scrollIntoView()` |

---

### Fazendo Verificações (Assertions)

As verificações são o coração de qualquer teste — é aqui que você diz ao Cypress o que **deve ser verdade** na tela. Usamos `.should()` para isso:

| Comando                               | O que verifica                                       | Exemplo                                                 |
| ------------------------------------- | ---------------------------------------------------- | ------------------------------------------------------- |
| `.should('be.visible')`             | O elemento está visível na tela.                   | `cy.get('.menu').should('be.visible')`                |
| `.should('not.exist')`              | O elemento**não existe** no DOM.              | `cy.get('.erro').should('not.exist')`                 |
| `.should('have.text', '...')`       | O elemento tem exatamente o texto informado.         | `cy.get('h1').should('have.text', 'Bem Vindo')`       |
| `.should('contain', '...')`         | O elemento contém o texto (não precisa ser exato). | `cy.get('.alerta').should('contain', 'sucesso')`      |
| `.should('have.value', '...')`      | Um campo de input tem o valor informado.             | `cy.get('#email').should('have.value', 'ana@qa.com')` |
| `.should('be.disabled')`            | O elemento está desabilitado.                       | `cy.get('button').should('be.disabled')`              |
| `.should('have.class', '...')`      | O elemento possui uma determinada classe CSS.        | `cy.get('.btn').should('have.class', 'ativo')`        |
| `cy.url().should('include', '...')` | A URL atual contém o trecho informado.              | `cy.url().should('include', '/home')`                 |

---

### Estruturando os Testes (Hooks)

Hooks são funções especiais que rodam em momentos específicos, antes ou depois dos testes. Eles evitam repetição de código.

```js
describe("Meu Grupo de Testes", () => {

  before(() => {
    // Roda UMA VEZ antes de todos os testes do grupo.
    // Útil para preparar dados ou fazer login inicial.
  });

  beforeEach(() => {
    // Roda ANTES DE CADA teste.
    // Muito usado para visitar a página ou resetar o estado.
    cy.visit('/');
  });

  afterEach(() => {
    // Roda DEPOIS DE CADA teste.
    // Útil para limpar dados criados durante o teste.
  });

  after(() => {
    // Roda UMA VEZ depois de todos os testes do grupo.
    // Útil para limpezas finais.
  });

  it('meu teste aqui', () => { /* ... */ });
});
```

---

## �📚 Links Úteis

| Recurso                                  | Link                                                        |
| ---------------------------------------- | ----------------------------------------------------------- |
| 📖 Documentação Oficial do Cypress     | [https://docs.cypress.io](https://docs.cypress.io)             |
| 🛒 ServeRest (site utilizado nos testes) | [https://front.serverest.dev](https://front.serverest.dev)     |
| 📦 Node.js (download)                    | [https://nodejs.org](https://nodejs.org)                       |
| 💻 VS Code (download)                    | [https://code.visualstudio.com](https://code.visualstudio.com) |

---

> Qualquer dúvida, não hesite em perguntar no canal do time!
