# Bat-Sinal

Um aplicativo desenvolvido com **React Native + Expo** que simula o acionamento do icônico Bat-Sinal. O projeto inclui telas de interface, formulários validados e navegação entre componentes, trazendo uma experiência divertida e prática para treinar conceitos de desenvolvimento mobile.

## Funcionalidades

* **Tela Inicial:** Exibe o Bat-Sinal, que irá ser utilizado.
* **Formulário de Contato:** Uma tela dedicada para enviar uma mensagem ao Batman, com validação de campos em tempo real.
* **Navegação:** Navegação simples e intuitiva entre a tela inicial e o formulário.
* **Gerenciamento de Estado:** Uso de hooks modernos para controlar o estado da aplicação.

## Screenshots

> HomeScreen

<img src="./assets/HomeScreen.png" alt="Home" width="200"/>

<br/><br/>

> FormScreen

<img src="./assets/FormScreen.png" alt="Form" width="200"/>


## Tecnologias Utilizadas

Este projeto foi construído com as seguintes tecnologias e bibliotecas:

* **[React Native](https://reactnative.dev/)**: Framework para desenvolvimento de aplicações móveis nativas.
* **[Expo](https://expo.dev/)**: Plataforma e conjunto de ferramentas para facilitar o desenvolvimento e a publicação de apps React Native.
* **[TypeScript](https://www.typescriptlang.org/)**: Superset do JavaScript que adiciona tipagem estática ao código.
* **[React Navigation](https://reactnavigation.org/)**: Biblioteca para gerenciamento de rotas e navegação (`@react-navigation/native`, `@react-navigation/stack`).
* **[React Hook Form](https://react-hook-form.com/)**: Biblioteca para gerenciamento de formulários de forma performática e eficiente.
* **[Yup](https://github.com/jquense/yup)**: Construtor de esquemas para validação de dados, utilizado em conjunto com o React Hook Form através do `@hookform/resolvers`.

## Pré-requisitos

Antes de começar, você vai precisar ter instalado em sua máquina:

* [Node.js](https://nodejs.org/en/)
* [npm](https://www.npmjs.com/) ou [Yarn](https://yarnpkg.com/)
* O aplicativo **Expo Go** no seu celular (Android/iOS)

## Instalação e Execução

1. Clone este repositório:

   ```bash
   git clone https://github.com/ViniciussdeOliveira/Bat-Signal-React-Native-Form-Navigation.git
   ```

2. Acesse a pasta do projeto:

   ```bash
   cd Bat-Signal-React-Native-Form-Navigation
   ```

3. Instale as dependências:

   ```bash
    # Usando npm
    npm install

    # Ou usando Yarn
    yarn install
    ```

4. Inicie o servidor Expo:

   ```bash
    # Usando npm
    npm start

    # Ou usando Expo CLI diretamente
    expo start
    ```

5.  **Execute o aplicativo:**

   * Após iniciar o servidor, um QR Code será exibido no terminal.
   * Abra o aplicativo **Expo Go** em seu smartphone e escaneie o QR Code para abrir o projeto.
