const express = require('express');
const fs = require('fs');
const app = express();

const PORTA = 5002;
const ARQUIVO = 'produtos.json';

app.use(express.json());

const lerDados = () => {
    try {
        return JSON.parse(fs.readFileSync(ARQUIVO, 'utf-8'));
    } catch (e) {
        return { "Vestimenta": [], "Acessorio": [] };
    }
};

const escreverDados = (dados) => {
    fs.writeFileSync(ARQUIVO, JSON.stringify(dados, null, 2));
};

app.get('/produtos', (req, res) => {
    res.json(lerDados());
});

app.post('/produtos/:grupo', (req, res) => {
    const { grupo } = req.params;
    const dados = lerDados();
    if (dados[grupo]) {
        dados[grupo].push(req.body);
        escreverDados(dados);
        return res.status(201).json({ message: 'Produto adicionado!' });
    }
    res.status(400).json({ message: 'Grupo inválido!' });
});

app.listen(PORTA, () => {
    console.log(`PROJETO 2: SERVIDOR DE PRODUTOS RODANDO NA PORTA ${PORTA}`);
});