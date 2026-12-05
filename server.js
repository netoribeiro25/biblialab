const express = require('express');
const rotas = require('./src/routes');
const rotasUsuarios = require('./src/routes/usuarios');

const app = express();
const PORTA = 3000;

app.use(express.json());
app.use(rotas);
app.use(rotasUsuarios);

app.listen(PORTA, () => {
  console.log(`Servidor rodando em http://localhost:${PORTA}`);
});