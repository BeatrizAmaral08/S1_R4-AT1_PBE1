const express = require('express');
const app = express();
const PORT = 8081;

app.get('/imc', (req, res) => {

    try {
        const peso = parseFloat(req.query.peso);
        const altura = parseFloat(req.query.altura);

        if (isNaN(peso) || isNaN(altura) || peso <= 0 || altura <= 0) {
            return res.status(400).json({ erro: 'Parâmetros inválidos, informe peso e altura válidos' });
        }

        const imc = peso / (altura * altura);
        let classificacao;

        if (imc < 18.5) {
            classificacao = 'Baixo peso';
        } else if (imc < 24.9) {
            classificacao = 'Peso normal';
        } else if (imc < 29.9) {
            classificacao = 'Sobrepeso';
        } else {
            classificacao = 'Obesidade';
        }

        res.send(`IMC: ${imc.toFixed(2)} - ${classificacao}`);

    } catch (error) {

        console.error("Erro ao processar a operação:", error);
        return res.status(500).send("Erro interno do servidor");

    }
});

app.listen(PORT, () => {
    console.log(`servidor rodando em http://localhost:${PORT}`)
});

