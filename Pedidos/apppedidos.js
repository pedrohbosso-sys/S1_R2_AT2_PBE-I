const express = require('express');
const fs = require('fs');
const app = express();

const PORTA = 5003;
const ARQUIVO = 'pedidos.json';

app.use(express.json());

const lerDados = () => {
    try {
        return JSON.parse(fs.readFileSync(ARQUIVO, 'utf-8'));
    } catch (e) {
        return [];
    }
};

const escreverDados = (dados) => {
    fs.writeFileSync(ARQUIVO, JSON.stringify(dados, null, 4));
};

app.get('/pedidos', (req, res) => {
    res.json(lerDados());
});

app.post('/pedidos', (req, res) => {
    const dados = lerDados();
    dados.push(req.body);
    escreverDados(dados);
    res.status(201).json({ message: 'Pedido criado com sucesso!' });
});

app.listen(PORTA, () => {
    console.log(`PROJETO 3: SERVIDOR DE PEDIDOS RODANDO NA PORTA ${PORTA}`);
});