# Backend do Aplicativo de Barbearia

Vamos iniciar o passo a passo de como rodar este backend em um ambiente de testes.

Precisaremos das seguintes ferramentas/programas:

1. NodeJS + npm
2. git
3. PostgreSQL ou qualquer banco de dados a sua escolha

## 1. Clonando o repositório
Para começar, você deve clonar este projeto em seu computador, para isso você abrirá o terminal e digitará o seguinte comando: `git clone https://github.com/axmfs/barber-app-backend.git`

Este comando criará uma pasta chamada `barber-app-backend` onde você o executou.

## 2. Instalando dependências
Ainda no terminal, caminhe para a pasta que foi criada pelo comando, executando o seguinte comando: `cd barber-app-backend`. Após isso você executará o seguinte comando: `npm install`. Aguarde o processo ser finalizado.

## 3. Rodando o backend
Com os passos 1 e 2 finalizados, é hora de rodar o backend em sua máquina. Para isso, vamos fazer a migration do banco de dados e configurar as variáveis de ambiente. Vamos supor que você já tem um banco de dados rodando.

#### Editando as configurações:
Crie um arquivo chamado `.env` na raíz do `barber-app-backend` e cole o seguinte:

```dotenv
DATABASE_URL="postgresql://johndoe:randompassword@localhost:5432/mydb?schema=public"
JWT_SECRET_KEY="YOUR_JWT_KEY_HERE"
ZIPCODE_API_URL="https://app.zipcodebase.com"
ZIPCODE_KEY="YOUR_ZIPCODE_KEY_HERE"
STRIPE_SECRET_KEY="YOUR_STRIPE_SECRET_KEY_HERE"
STRIPE_PUBLISHABLE_KEY="YOUR_PUBLISHABLE_STRIPE_KEY_HERE"
```

Edite `DATABASE_URL` com base nas informações do seu banco de dados, use a documentação do Prisma como referência: [Clique aqui](https://pris.ly/d/connection-strings)

Para o `JWT_SECRET_KEY`, sugiro que você faça encode de algum texto para base64 ou SHA-256, existem várias ferramentas online para isso.

Edite `STRIPE_SECRET_KEY` colando a chave secreta que começa com `sk_` no Dashboard da Stripe.

Edite `STRIPE_PUBLISHABLE_KEY` colando a publishable key que começa com `pk_` no Dashboard da Stripe.

`ZIPCODE_API_URL` não deve ser alterado.

Para o `ZIPCODE_KEY`, abra https://app.zipcodebase.com, crie uma conta se não tiver e procure por sua API Key, ela deverá ser colada nesta chave.

#### Fazendo as migrations do banco de dados:
Abra seu terminal e acesse a pasta do projeto, em seguida rode o seguinte comando: `npx prisma migrate dev`.
Aguarde até o processo ser finalizado.

#### Inicializando o serviço:
Com tudo pronto, inicializaremos o backend rodando o seguinte comando: `npm run start`. Ao inicializar, o backend estará disponível para receber requisições no seguinte endereço: `localhost:3000`.