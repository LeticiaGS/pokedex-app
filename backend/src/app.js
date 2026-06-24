const express = require("express");
const cors = require("cors");
const pokemonRoutes = require("./routes/pokemonRoutes");
const pokeApiRoutes = require("./routes/pokeApiRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    sucesso: true,
    nome: "Pokedex API",
    versao: "1.0.0"
  });
});

app.use("/api/pokemons", pokemonRoutes);
app.use("/api/pokeapi", pokeApiRoutes);

app.use((req, res) => {
  res.status(404).json({ sucesso: false, mensagem: "Rota nao encontrada." });
});

module.exports = app;
