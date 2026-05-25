const Livro = require('../models/livroModel');

const livrosController = {
    list: async function(req, res) {
        try {
            const filter = req.query.search
                ? {
                    $or: [
                        { titulo: { $regex: req.query.search, $options: 'i' } },
                        { autor: { $regex: req.query.search, $options: 'i' } }
                    ]
                }
                : {};
            const livros = await Livro.find(filter);
            res.json(livros);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    insert: async function(req, res) {
        try {
            const newLivro = new Livro(req.body);
            await newLivro.save();
            res.status(201).json(newLivro);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    },

    update: async function(req, res) {
        try {
            const updated = await Livro.findByIdAndUpdate(
                req.params.id,
                { lido: req.body.lido },
                { new: true }
            );
            if (updated) {
                res.json(updated);
            } else {
                res.status(404).json({ error: "Livro não encontrado" });
            }
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    delete: async function(req, res) {
        try {
            const deleted = await Livro.findByIdAndDelete(req.params.id);
            if (deleted) {
                res.json({ message: "Livro eliminado com sucesso" });
            } else {
                res.status(404).json({ error: "Livro não encontrado" });
            }
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
}

module.exports = livrosController;
