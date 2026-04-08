# 🍔 InfnetFood - App de Pedidos e Delivery

Este projeto é o Assessment (AT) da disciplina de **Desenvolvimento Mobile com React Native**, parte do Bloco de Desenvolvimento Front-end com Frameworks (Instituto Infnet).

Inspirado nos principais aplicativos de delivery do mercado (como o iFood), o **InfnetFood** foca no desenvolvimento de uma interface Front-End fluida, responsiva e com uma excelente experiência de usuário (UX).

## 📱 Sobre o Projeto

O aplicativo simula a jornada completa de um usuário em um app de delivery de comida, desde a autenticação até a finalização do pedido. O projeto demonstra a aplicação prática de navegação complexa, gerenciamento de estado local e consumo de APIs externas no ecossistema React Native.

### 🚀 Funcionalidades Principais

* **Autenticação Simulada:** Tela de login para acesso ao aplicativo.
* **Catálogo e Categorias:** Home page com listagem de restaurantes e produtos divididos por categorias.
* **Detalhes do Produto:** Tela com informações detalhadas do item selecionado antes da compra.
* **Carrinho de Compras:** Gerenciamento dos itens adicionados, cálculo de subtotal e taxas.
* **Checkout Inteligente:** Tela de finalização de pedido com **integração à API do ViaCEP** (preenchimento automático de endereço ao digitar o CEP) e opções de pagamento.
* **Meus Pedidos:** Histórico e acompanhamento dos pedidos realizados.
* **Perfil de Usuário:** Visualização dos dados e configurações da conta (com suporte a Tema Escuro/Dark Mode).

## 🛠️ Tecnologias Utilizadas

* **[React Native](https://reactnative.dev/):** Framework principal para desenvolvimento mobile.
* **[Expo](https://expo.dev/):** Plataforma e conjunto de ferramentas para simplificar o desenvolvimento.
* **[React Navigation](https://reactnavigation.org/):** Para o roteamento e navegação (Stack e Bottom Tabs).
* **[ViaCEP API](https://viacep.com.br/):** Consumo de API REST para busca de endereços.

## 🔀 Estrutura de Navegação

A arquitetura de navegação foi construída mesclando `Bottom Tabs` (para as áreas principais) e `Stack Navigation` (para fluxos contínuos), garantindo uma usabilidade nativa:

- **Área Pública:** `Login`
- **Área Autenticada (Tabs):**
  - **Início (Home):** Home -> Produtos -> Detalhes -> Carrinho -> Checkout
  - **Pedidos:** Histórico de transações
  - **Perfil:** Meus Dados -> Configurações

## 💻 Projeto ExpoDev

https://snack.expo.dev/@lucascampos02/infnetfood 



