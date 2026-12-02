
# PetControl

Sistema de Gestão de Resgate e Adoção Animal.

## Sobre o projeto

O PetControl é um sistema desenvolvido para a ONG Patinhas do Bem, localizada em Getulina/SP, com o objetivo de auxiliar na gestão de animais resgatados, voluntários, doações, tratamentos e adoções responsáveis.

O projeto faz parte da disciplina Projeto Integrador Extensionista II (PIE II), do curso Superior Tecnológico em Análise e Desenvolvimento de Sistemas.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- Vite
- Node.js
- Express
- MySQL
- bcrypt
- JSON Web Token (JWT)
- dotenv
- pnpm
- Git e GitHub

## Pré-requisitos

- Node.js
- pnpm
- Git
- MySQL Server
- MySQL Workbench ou outro cliente MySQL

## Como executar o projeto

### 1. Clonar o repositório

```bash
git clone https://github.com/daniribeiro31/PetControl.git
cd PetControl
```

### 2. Instalar as dependências

```bash
pnpm install
```

Caso o pnpm bloqueie a instalação do bcrypt, execute:

```bash
pnpm approve-builds
```

Selecione o bcrypt e confirme a autorização.

### 3. Configurar o banco de dados

No MySQL Workbench, utilizando uma conta administrativa:

1. Abra e execute o arquivo database/schema.sql.
2. Abra e execute o arquivo database/seed.sql.

Atenção: o arquivo schema.sql recria o banco petcontrol,
apagando os registros existentes. Execute-o apenas em
uma instalação nova ou após realizar um backup.

Crie um usuário para a aplicação, caso ainda não exista:

```sql
CREATE USER 'petcontrol_app'@'localhost'
IDENTIFIED BY 'SUA_SENHA_AQUI';

GRANT SELECT, INSERT, UPDATE, DELETE
ON petcontrol.*
TO 'petcontrol_app'@'localhost';
```

Substitua SUA_SENHA_AQUI por uma senha de sua escolha.

### 4. Configurar as variáveis de ambiente

Copie o arquivo .env.example e renomeie a cópia para .env.

Preencha as configurações:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_USER=petcontrol_app
DB_PASSWORD=SUA_SENHA_AQUI
DB_NAME=petcontrol
JWT_SECRET=SUA_CHAVE_SECRETA_AQUI
JWT_EXPIRES_IN=8h
```

Para gerar uma chave secreta JWT, execute:

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Copie a chave gerada para o campo JWT_SECRET do arquivo .env.

### 5. Iniciar o backend

No primeiro terminal, execute:

```bash
pnpm run api
```

A API estará disponível em:

http://localhost:3000

### 6. Iniciar o frontend

Em outro terminal, execute:

```bash
pnpm run dev
```

Acesse no navegador:

http://localhost:5173

## Usuários de demonstração

| Perfil | E-mail | Senha |
| --- | --- | --- |
| Voluntário | voluntario@petcontrol.com | PetControl@123 |
| Coordenador | coordenador@petcontrol.com | PetControl@123 |

As credenciais são fictícias e destinadas exclusivamente
a testes e demonstrações acadêmicas.

## Como testar o sistema

1. Acesse a tela de login.
2. Selecione o perfil Voluntário.
3. Informe o e-mail e a senha de demonstração.
4. Cadastre um animal utilizando dados fictícios.
5. Verifique o animal na listagem.
6. Clique em Sair.
7. Entre com o perfil Coordenador.
8. Verifique a listagem de animais cadastrados.

O perfil Coordenador possui acesso à listagem, enquanto
o perfil Voluntário pode cadastrar e visualizar animais.

## Rotas da API

| Método | Rota | Descrição | Acesso |
| --- | --- | --- | --- |
| GET | /api/health | Verifica o funcionamento da API | Público |
| GET | /api/db-test | Testa a conexão com o MySQL | Público |
| POST | /api/auth/login | Autenticação de usuários | Público |
| GET | /api/animais | Lista os animais cadastrados | Autenticado |
| POST | /api/animais | Cadastra um animal | Voluntário |

## Banco de dados

O banco de dados possui oito tabelas:

- voluntario
- coordenador
- animal
- tratamento
- doador
- doacao
- adotante
- adocao

Os scripts estão disponíveis na pasta database:

- schema.sql: estrutura do banco de dados.
- seed.sql: usuários iniciais de demonstração.

## Segurança

- Senhas armazenadas em formato hash com bcrypt.
- Autenticação por token JWT.
- Proteção das rotas de animais.
- Controle de acesso por perfil.
- Consultas SQL parametrizadas.
- Arquivo .env excluído do versionamento Git.

## Funcionalidades implementadas

- Login de voluntários e coordenadores.
- Logout.
- Painel principal.
- Cadastro de animais pelo voluntário.
- Listagem de animais cadastrados.
- Contagem de animais.
- Integração entre frontend, backend e MySQL.
- Proteção das rotas de animais com JWT.
- Interface com adaptação para dispositivos móveis.

## Funcionalidades pendentes

- Gerenciamento de voluntários.
- Cadastro de fotos dos animais.
- Edição e exclusão de animais.
- Registro e acompanhamento de tratamentos.
- Cadastro de doadores e doações.
- Cadastro de adotantes e adoções.
- Histórico dos animais.
- Relatórios gerenciais.

## Status do projeto

Protótipo funcional com implementação parcial do MVP,
desenvolvido para fins acadêmicos na disciplina PIE II.

## Autora

Daniele Ribeiro Cunha

## ONG parceira

Patinhas do Bem - Getulina/SP, Brasil.
