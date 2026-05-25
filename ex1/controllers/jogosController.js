const Jogo = require('../models/jogosModel');

const jogosController = {
    list: async function(req, res) {
        try {
            const filter = req.query.editora
                ? { 'editoras.name': req.query.editora }
                : {};
            const jogos = await Jogo.find(filter, 'id name year category minPlayers -_id');
            res.json(jogos);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    getById: async function(req, res) {
        try {
            const jogo = await Jogo.findOne({ id: req.params.id });
            if (jogo) {
                res.json(jogo);
            } else {
                res.status(404).json({ error: "Jogo não encontrado" });
            }
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    getAutores: async function(req, res) {
        try {
            const result = await Jogo.aggregate([
                { $unwind: '$autores' },
                {
                    $group: {
                        _id: '$autores.id',
                        nome: { $first: '$autores.name' },
                        jogos: { $push: { id: '$id', name: '$name' } }
                    }
                },
                { $sort: { nome: 1 } },
                { $project: { _id: 0, nome: 1, jogos: 1 } }
            ]);
            res.json(result);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    getCategorias: async function(req, res) {
        try {
            const result = await Jogo.aggregate([
                {
                    $group: {
                        _id: '$category',
                        jogos: { $push: { id: '$id', name: '$name' } }
                    }
                },
                { $sort: { _id: 1 } },
                { $project: { _id: 0, categoria: '$_id', jogos: 1 } }
            ]);
            res.json(result);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    insert: async function(req, res) {
        try {
            const newJogo = new Jogo(req.body);
            await newJogo.save();
            res.status(201).json(newJogo);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    },

    update: async function(req, res) {
        try {
            const updated = await Jogo.findOneAndUpdate(
                { id: req.params.id },
                req.body,
                { new: true }
            );
            if (updated) {
                res.json(updated);
            } else {
                res.status(404).json({ error: "Jogo não encontrado" });
            }
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    delete: async function(req, res) {
        try {
            const deleted = await Jogo.findOneAndDelete({ id: req.params.id });
            if (deleted) {
                res.json({ message: "Jogo apagado com sucesso" });
            } else {
                res.status(404).json({ error: "Jogo não encontrado" });
            }
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}

module.exports = jogosController;
