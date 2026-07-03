const { cardapioOficial } = require('../model/model');

const listarCardapio = (req, res) => {
    return res.status(200).json(cardapioOficial);
};

// Removemos o module.exports antigo que estava aqui no meio

const adicionarItem = (req, res) => { 
    const { nome, categoria, preco } = req.body;
    
    // O Porteiro
    if (!nome || !categoria || !preco) {
        return res.status(400).json({ erro: "Pacote rejeitado! Faltam dados." });
    } // <- Essa chave fecha APENAS o bloco do IF

    // Agora o JavaScript consegue enxergar o 'nome', 'categoria' e 'preco' aqui:
    const novoLanche = {
        id: cardapioOficial.length + 1,
        nome: nome,
        categoria: categoria,
        preco: preco
    };

    cardapioOficial.push(novoLanche);

    return res.status(201).json({ sucesso: true, dados: novoLanche });
}; // <- Movemos a chave que fecha a função para o LUGAR CORRETO (aqui no fim!)

// Exportando as duas funções corretamente de uma vez só
module.exports = { listarCardapio, adicionarItem };
