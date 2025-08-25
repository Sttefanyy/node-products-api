# API REST com Node.js

Este projeto é uma API RESTful desenvolvida com Node.js e TypeScript, seguindo boas práticas de organização de código e arquitetura. O objetivo é fornecer uma base sólida para o desenvolvimento de APIs escaláveis e de fácil manutenção.

## Estrutura do Projeto

```
├── package.json
├── tsconfig.json
└── src
    ├── server.ts
    ├── controllers
    │   └── ProductsController.ts
    ├── middlewares
    │   └── my-middleware.ts
    ├── routes
    │   ├── index.ts
    │   └── products-routes.ts
    ├── types
    │   └── request.d.ts
    └── utils
        └── AppErros.ts
```

## Principais Pastas e Arquivos

- **server.ts**: Ponto de entrada da aplicação.
- **controllers/**: Lógica dos controladores, responsável por processar as requisições.
- **middlewares/**: Middlewares personalizados para tratamento de requisições.
- **routes/**: Definição das rotas da API.
- **types/**: Tipagens e definições TypeScript customizadas.
- **utils/**: Utilitários e classes auxiliares.

## Ações do Projeto

Esta API permite as seguintes ações principais:

- **Listar produtos**: Recupera uma lista de produtos, com suporte a paginação via query params (`page` e `limit`).
- **Criar produto**: Cria um novo produto, validando nome (mínimo 3 caracteres) e preço (positivo). O produto é associado a um `user_id` definido pelo middleware.

As rotas principais expostas são:

- `GET /products` — Lista .
- `POST /products` — Cria um novo produto (requer corpo com `name` e `price`).

O middleware personalizado adicionaprodutos um `user_id` à requisição e faz logs simples.

## Como Executar

1. Instale as dependências:
   ```bash
   npm install
   ```
2. Inicie o servidor em modo desenvolvimento:
   ```bash
   npm run dev
   ```

## Scripts Disponíveis
- `npm run dev`: Inicia o servidor com hot reload (usando ts-node-dev ou similar).
- `npm run build`: Compila o projeto para JavaScript.
- `npm start`: Executa o servidor em produção.

## Tecnologias Utilizadas
- Node.js
- TypeScript
- Express

