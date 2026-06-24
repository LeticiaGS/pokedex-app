const express = require("express");
const pokeApiController = require("../controllers/pokeApiController");

const router = express.Router();

router.get("/pokemons", pokeApiController.listar);
router.get("/pokemons/:idOuNome", pokeApiController.buscarUm);

module.exports = router;
