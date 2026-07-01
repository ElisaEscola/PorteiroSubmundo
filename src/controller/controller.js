const { cardapioOficial } = require('../model/model');

const listarCardapio = (req, res) => {
    return res.status(200).json(cardapioOficial);
};
module.exports = { listarCardapio };

const adicionarItem = (req, res) => { 
    const { nome, categoria, preco } = req.body;
}