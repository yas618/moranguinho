import dados from "../models/dados.js";
const { moranguinhos } = dados;

// GET todos
const getAllMoranguinhos = (req, res) => {
    let resultado = moranguinhos;

    res.status(200).json({
        total: resultado.length,
        data: resultado
    });
};

// GET por id
const getMoranguinhoById = (req, res) => {
    const id = parseInt(req.params.id);
    const moranguinho = moranguinhos.find(m => m.id === id);

    if (!moranguinho) {
        return res.status(404).json({
            success: false,
            message: `Moranguinho não encontrado: ${id}`
        });
    }

    res.status(200).json({
        success: true,
        data: moranguinho
    });
};

// POST criar
const createMoranguinho = (req, res) => {
    const { nome, especial, vida } = req.body;

    if (!nome) {
        return res.status(400).json({
            success: false,
            message: "O campo 'nome' é obrigatório"
        });
    }

    if (!especial) {
        return res.status(400).json({
            success: false,
            message: "O campo 'especial' é obrigatório"
        });
    }

    if (!vida || isNaN(vida)) {
        return res.status(400).json({
            success: false,
            message: "O campo 'vida' é obrigatório e deve ser numérico"
        });
    }

    const novoMoranguinho = {
        id: moranguinhos.length + 1,
        nome,
        especial,
        vida
    };

    moranguinhos.push(novoMoranguinho);

    res.status(201).json({
        success: true,
        message: "Novo personagem Moranguinho cadastrado com sucesso!",
        data: novoMoranguinho
    });
};

// DELETE por id
const deleteMoranguinho = (req, res) => {
    const { id } = req.params;

    if (isNaN(id)) {
        return res.status(400).json({
            success: false,
            message: "O id deve ser válido"
        });
    }

    const idParaApagar = parseInt(id);

    const moranguinhoExiste = moranguinhos.find(m => m.id === idParaApagar);

    if (!moranguinhoExiste) {
        return res.status(404).json({
            success: false,
            message: "Personagem não encontrado"
        });
    }

    const filtrados = moranguinhos.filter(m => m.id !== idParaApagar);

    moranguinhos.splice(0, moranguinhos.length, ...filtrados);

    return res.status(200).json({
        success: true,
        message: "O personagem foi removido com sucesso!"
    });
};

// PUT atualizar
const updateMoranguinho = (req, res) => {
    const id = parseInt(req.params.id);
    const { nome, especial, vida } = req.body;

    if (isNaN(id)) {
        return res.status(400).json({
            success: false,
            message: "O id deve ser válido"
        });
    }

    const moranguinhoExiste = moranguinhos.find(m => m.id === id);

    if (!moranguinhoExiste) {
        return res.status(404).json({
            success: false,
            message: "Personagem não encontrado"
        });
    }

    const moranguinhosAtualizados = moranguinhos.map(m =>
        m.id === id
            ? {
                ...m,
                ...(nome && { nome }),
                ...(especial && { especial }),
                ...(vida && { vida })
            }
            : m
    );

    moranguinhos.splice(0, moranguinhos.length, ...moranguinhosAtualizados);

    const moranguinhoAtualizado = moranguinhos.find(m => m.id === id);

    res.status(200).json({
        success: true,
        message: "Personagem atualizado com sucesso",
        data: moranguinhoAtualizado
    });
};

export { 
    getAllMoranguinhos, 
    getMoranguinhoById, 
    createMoranguinho, 
    deleteMoranguinho, 
    updateMoranguinho 
};
