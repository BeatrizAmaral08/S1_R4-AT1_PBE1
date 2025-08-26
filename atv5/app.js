const express = require('express');
const app = express();
const PORT = 8081;

app.get('/saudacao/:nome', (req, res) => {

    try{
    const {nome} = req.params;
    const {hora} = req.query;
    
    if (isNaN(hora) || hora < 0 || hora > 23) {
        return res.status(400).json({ erro: 'Hora inválida, deve estar entre 0 e 23.' });
    }

    let saudacao;

    if (hora >= 5 && hora < 11) {
        saudacao = 'Bom dia';

    } else if (hora >= 12 && hora < 17) {
        saudacao = 'Boa tarde';

    } else if (hora >= 18 && hora < 23) {
        saudacao = 'Boa noite';
    }

    res.send(`${saudacao}, ${nome}!`);

    }catch (error) {

        console.error("Erro ao processar a operação:", error);
        return res.status(500).send("Erro interno do servidor");
    
    }
    });

    


app.listen(PORT, () => {
    console.log(`servidor rodando em http://localhost:${PORT}`)
    });
    