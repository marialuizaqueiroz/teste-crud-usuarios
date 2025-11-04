# 🧪 Tarefa 2.7 — Testes Unitários e de Integração
 
O foco aqui é aplicar **testes automatizados** utilizando **Jest** e **Supertest**, garantindo o correto funcionamento das principais partes da aplicação.

---

## 🎯 Objetivo

> Garantir o correto funcionamento das principais partes da aplicação (serviços, controllers e rotas), usando Jest e Supertest.

---

## 🏗️ Estrutura do Projeto

tarefa_2_7_express_tests/
├── src/
│ ├── app.ts # Aplicação Express com rotas CRUD de usuários
│ └── services/
│ └── userService.ts # Lógica de negócio (service)
│
├── tests/
│ ├── unit/
│ │ └── userService.test.ts # Testes unitários do service
│ └── integration/
│ └── userRoutes.test.ts # Testes de integração com Supertest
│
├── jest.config.js
├── package.json
├── tsconfig.json
└── README.md


## ⚙️ Configuração do Ambiente

### 🧩 Instalação de Dependências
```bash
npm install

As principais dependências são:
express, cors, uuid
jest, ts-jest, supertest
Tipos TypeScript: @types/jest, @types/supertest, @types/express, @types/uuid

🧪 Testes
🔹 Testes Unitários

Arquivo: tests/unit/userService.test.ts
Verifica as funções principais do userService:

createUser() → criação de usuário com id único.

getAllUsers() → retorno de lista com os usuários criados.

🔹 Testes de Integração

Arquivo: tests/integration/userRoutes.test.ts
Valida as rotas da API:

POST /users → criação de usuário e status 201.

GET /users → listagem de usuários e status 200.


📊 Relatório de Cobertura

Gerar o relatório:

npm run test:coverage

A cobertura será salva na pasta coverage/
Para abrir o relatório completo no navegador:

# Linux
xdg-open coverage/lcov-report/index.html

# macOS
open coverage/lcov-report/index.html

# Windows PowerShell
start .\coverage\lcov-report\index.html