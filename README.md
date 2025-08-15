# 📝 API de Tarefas

Uma API REST para gerenciamento de tarefas (CRUD), desenvolvida com **Fastify**, **Prisma ORM** e **JWT** para autenticação.

---

## 🚀 Tecnologias

- [Fastify](https://fastify.dev/) — Framework web rápido e leve
- [Prisma ORM](https://www.prisma.io/) — ORM para banco de dados
- [Zod](https://zod.dev/) — Validação de dados
- [JWT](https://jwt.io/) — Autenticação segura
- [Swagger](https://swagger.io/) — Documentação interativa

---

## 📋 Pré-requisitos

Antes de começar, você precisa ter instalado:

- **Node.js** (versão 18+ recomendada)
- **npm** ou **yarn**
- Banco de dados **PostgreSQL** (ou outro configurado no Prisma)

---

## ⚙️ Configuração do Ambiente

### 1. Clone o repositório
```bash
git clone https://github.com/seu-usuario/seu-repo.git
cd seu-repo

2. Instale as dependências
npm install

3. Configure as variáveis de ambiente

Crie um arquivo .env na raiz do projeto com base no .env.example:

DATABASE_URL="postgresql://usuario:senha@localhost:5432/nome_do_banco"
JWT_SECRET="sua_chave_secreta"

4. Rode as migrations do Prisma
npx prisma migrate dev

▶️ Executando a Aplicação
Modo desenvolvimento:
npm run dev


A API estará disponível em:

http://localhost:3333


Documentação Swagger:

http://localhost:3333/docs

📌 Principais Endpoints
Método	Rota	Descrição	Autenticação
POST	/users	Criação de usuário	❌
POST	/sessions	Login (gera token JWT)	❌
POST	/task	Cria nova task	✅
GET	/task	Lista tasks do usuário	✅
GET	/task/:id	Busca task por ID	✅
PATCH	/task/:id	Atualiza título/descrição	✅
DELETE	/task/:id	Deleta task	✅

✅ Requer Bearer Token no header de autorização.