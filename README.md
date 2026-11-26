# PetControl

Sistema de Gestão de Resgate e Adoção Animal.

## Sobre o projeto

O PetControl é um sistema desenvolvido para a ONG Patinhas do Bem, localizada em Getulina/SP, com o objetivo de auxiliar na gestão de animais resgatados, voluntários, doações, tratamentos e adoções responsáveis.

O projeto faz parte da disciplina Projeto Integrador Extensionista II (PIE II), do curso Superior Tecnológico em Análise e Desenvolvimento de Sistemas.

## Objetivo da Atividade 1

- Criar a estrutura inicial do projeto com Vite+.
- Configurar o backend com Node.js e Express.
- Implementar a rota GET /api/health.
- Estabelecer a comunicação entre frontend e backend.
- Exibir o status da API na página inicial.
- Versionar o projeto com Git e GitHub.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- Vite+
- Node.js
- Express
- MySQL
- pnpm
- Git e GitHub

## Como executar o projeto

### Pré-requisitos

- Node.js
- pnpm
- Git

### 1. Instalar as dependências

```bash
pnpm install
```

### 2. Configurar as variáveis de ambiente

Crie um arquivo .env na raiz do projeto utilizando o arquivo .env.example como referência.

### 3. Iniciar o backend

Em um terminal, execute:

```bash
pnpm run api
```

A API estará disponível em:

http://localhost:3000

### 4. Iniciar o frontend

Em outro terminal, execute:

```bash
pnpm run dev
```

Acesse no navegador:

http://localhost:5173

### 5. Verificar o funcionamento

A página inicial deverá exibir o nome PetControl e o status da API, acompanhado de data e hora.

## Rotas da API

| Método | Rota | Descrição |
| --- | --- | --- |
| GET | /api/health | Verifica o funcionamento da API |
| GET | /api/db-test | Testa a conexão com o MySQL |

## Banco de dados

A estrutura inicial do banco de dados está disponível no arquivo database/schema.sql.

Para testar a conexão com o MySQL, é necessário criar o banco de dados, configurar um usuário com as permissões necessárias e preencher as credenciais no arquivo .env.

## Segurança

O arquivo .env não é versionado no Git, protegendo senhas e chaves secretas.

## Status do projeto

Em desenvolvimento.

A estrutura inicial, a comunicação entre frontend e backend e a integração com o banco de dados foram implementadas. As demais funcionalidades serão desenvolvidas nas próximas etapas do projeto.

## Autora

Daniele Ribeiro Cunha

## ONG parceira

Patinhas do Bem - Getulina/SP, Brasil.
