const express = require('express');
const fs = require('fs');
const app = express();

const PORTA = 5001;
const ARQUIVO = 'usuario.json';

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

app.post('/usuarios', (req, res) => {
    const dados = lerDados();
    const usuario = req.body;
    if (!usuario) return res.status(400).json({ message: 'Nenhum dado enviado!' });
    dados.push(usuario);
    escreverDados(dados);
    res.status(201).json({ message: 'Usuário criado com sucesso!' });
});

app.get('/usuarios', (req, res) => {
    res.json(lerDados());
});

app.get('/usuarios/:id', (req, res) => {
    const usuario = lerDados().find(u => u.id === parseInt(req.params.id));
    usuario ? res.json(usuario) : res.status(404).json({ message: 'Usuário não encontrado!' });
});

app.put('/usuarios/:id', (req, res) => {
    const dados = lerDados();
    const index = dados.findIndex(u => u.id === parseInt(req.params.id));
    if (index !== -1) {
        Object.assign(dados[index], req.body);
        escreverDados(dados);
        return res.json({ message: 'Usuário atualizado com sucesso!' });
    }
    res.status(404).json({ message: 'Usuário não encontrado!' });
});

app.delete('/usuarios/:id', (req, res) => {
    let dados = lerDados();
    const novaLista = dados.filter(u => u.id !== parseInt(req.params.id));
    if (dados.length !== novaLista.length) {
        escreverDados(novaLista);
        return res.json({ message: 'Usuário excluído com sucesso!' });
    }
    res.status(404).json({ message: 'Usuário não encontrado!' });
});

app.listen(PORTA, () => {
    console.log(`PROJETO 1: SERVIDOR DE USUÁRIOS RODANDO NA PORTA ${PORTA}`);
});