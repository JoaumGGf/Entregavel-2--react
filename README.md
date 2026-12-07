# Project Manager — Dashboard de Projetos

## Sobre o projeto

O Project Manager é uma aplicação desenvolvida utilizando React, Vite e Tailwind CSS, com o objetivo de praticar a criação de componentes reutilizáveis e a utilização de props para variações visuais.

A aplicação permite cadastrar, concluir, excluir e visualizar projetos através de uma interface responsiva.

## Tecnologias utilizadas

- React
- JavaScript
- Vite
- Tailwind CSS 3
- HTML

## Componentes reutilizáveis

- **Card:** apresenta informações e indicadores dos projetos.
- **Button:** disponibiliza botões com diferentes estilos e ações.
- **Badge:** apresenta o status de cada projeto.
- **Input:** permite a entrada de informações.
- **Alert:** apresenta mensagens de sucesso, erro e aviso.

## Funcionalidades

- Cadastro de projetos.
- Exclusão de projetos.
- Conclusão de projetos.
- Validação de campos obrigatórios.
- Verificação de projetos duplicados.
- Contagem dinâmica de projetos.
- Interface responsiva.
- Variações visuais através de props.

## Como executar

1. Clone o repositório.
2. Execute `npm install`.
3. Execute `npm run dev`.
4. Acesse o endereço disponibilizado pelo Vite.

## Reflexão

**Quais as vantagens e desvantagens de usar Tailwind CSS em vez de arquivos CSS tradicionais na componentização do React?**

O Tailwind CSS permite estilizar os componentes diretamente no JSX através de classes utilitárias. Isso facilita o desenvolvimento, reduz a necessidade de arquivos CSS separados e ajuda a manter uma identidade visual consistente.

Outra vantagem é a facilidade de criar componentes reutilizáveis com diferentes estilos através de props, além de simplificar a implementação de layouts responsivos.

Entretanto, o Tailwind pode tornar o código JSX mais extenso devido à quantidade de classes utilizadas. Também exige o aprendizado de sua nomenclatura e pode apresentar dificuldades na criação de estilos muito personalizados.

O CSS tradicional oferece uma separação mais clara entre a estrutura e a estilização dos componentes, mas pode exigir mais arquivos e regras de estilo.

Dessa forma, o Tailwind CSS se apresenta como uma alternativa eficiente para desenvolver interfaces React de maneira rápida, organizada e reutilizável.

## Limitações

Os projetos são armazenados temporariamente no estado da aplicação. Não existe integração com banco de dados, portanto as alterações são perdidas ao recarregar a página.

## Objetivo

Praticar componentização, estilização com Tailwind CSS, gerenciamento de estado, reutilização de componentes e passagem de props no React.
