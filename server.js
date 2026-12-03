const express = require('express');
const rotas = require('./src/routes');

const app = express();
const PORTA = 3000;

app.use(rotas);

app.listen(PORTA, () => {
    console.log(`Servidor rodando em http://localhost:${PORTA}`);
});
