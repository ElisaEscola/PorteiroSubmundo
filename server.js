const express = require('express');

const { listarCardapio, adicionarItem} = require('./src/controller/controller');
const app = express();
app.use(express.json());
const porta = 8080;

app.get('/cardapio', listarCardapio);

app.post('/cardapio', adicionarItem);

app.listen(porta, () => {
    console.log(`📡 Servidor rodando na porta ${porta}...`);
});

