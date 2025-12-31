# 🔗 Shortner

Encurtador de URLs, com backend em **Node.js** e frontend em **React**, ambos utilizando **TypeScript**.

---

## 🖼️ Interface

### Tela inicial

<p align="center">
  <img src="./Frontend/src/assets/main.jpg" alt="Tela inicial do encurtador" width="700"/>
</p>

### Modal com URL encurtada

<p align="center">
  <img src="./Frontend/src/assets/modal.jpg" alt="URL encurtada gerada" width="700"/>
</p>

---

## ⚙️ Funcionamento (visão geral)

1. O usuário informa uma URL longa na interface web
2. O frontend envia a URL para a API
3. O backend gera um identificador curto único
4. A URL curta é retornada ao frontend
5. Ao acessar a URL curta, o navegador é redirecionado para a URL original

---

## 🧱 Tecnologias Utilizadas

### Backend
- Node.js
- TypeScript
- Express
- Redis (contador incremental)
- Apache Cassandra (DataStax Astra)
- Swagger (documentação da API)

### Frontend
- React
- TypeScript
- Vite

---

## 📄 Documentação da API

Com o backend em execução, a documentação Swagger fica disponível em:

http://localhost:3000/docs

---

## 🛠️ Como Rodar o Projeto Localmente

### Pré-requisitos
- Node.js >= 18
- Docker Desktop
- Conta no DataStax Astra DB (Cassandra)

---

## ▶️ Redis (obrigatório)

O Redis é utilizado como contador incremental para geração das URLs curtas.

Suba o Redis localmente com Docker:

docker run -d -p 6379:6379 --name redis-shortener redis

## ▶️ Backend

cd backend

npm install

npm run dev

O backend será iniciado em: http://localhost:3000

### Dependências
- express
- cors
- redis
- cassandra-driver
- swagger-ui-express
- swagger-jsdoc
- dotenv

> As dependências completas estão listadas no `package.json`.


## ▶️ Frontend

cd frontend

npm install

npm run dev

O frontend será iniciado em: http://localhost:5173/


### Dependências
- react
- react-dom
- lucide-react

> As dependências completas estão listadas no `package.json`.

## 🔁 Exemplo de Uso

### 🔗 Encurtar uma URL

POST /shorten
Content-Type: application/json

{
    "url": "https://www.google.com"
}


### 🌐 Acessar URL encurtada

GET /{shortKey}


## 📌 Observações

- O Redis deve estar rodando antes de iniciar o backend

- O backend e o frontend rodam em portas diferentes

- O CORS já está configurado para desenvolvimento local


## 👨‍💻 Autor

[João Luiz G. Lira](https://github.com/JoaoLuizGL)
