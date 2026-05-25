const mongoose = require('mongoose');

const autorSchema = new mongoose.Schema({
    id: { type: String, required: true },
    name: { type: String, required: true }
});

const editoraSchema = new mongoose.Schema({
    id: { type: String, required: true },
    name: { type: String, required: true },
    country: { type: String }
});

const mecanicaSchema = new mongoose.Schema({
    id: { type: String, required: true },
    name: { type: String, required: true }
});

const premioSchema = new mongoose.Schema({
    id: { type: String, required: true },
    name: { type: String, required: true },
    year: { type: Number }
});

const jogoSchema = new mongoose.Schema({
    id: { type: String, required: true },
    name: { type: String, required: true },
    year: { type: Number, required: true },
    category: { type: String, required: true },
    minPlayers: { type: Number, required: true },
    maxPlayers: { type: Number, required: true },
    playingTimeMinutes: { type: Number },
    descriptionEN: { type: String },
    autores: [autorSchema],
    editoras: [editoraSchema],
    mecanicas: [mecanicaSchema],
    premios: [premioSchema]
});

module.exports = mongoose.model('jogos', jogoSchema);
