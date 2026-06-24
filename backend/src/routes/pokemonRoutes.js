const express = require("express");
const pokemonController = require("../controllers/pokemonController");

const router = express.Router();

router.get("/", pokemonController.listar);
router.get("/:id", pokemonController.buscarPorId);
router.post("/", pokemonController.salvar);
router.put("/:id", pokemonController.editar);
router.delete("/:id", pokemonController.deletar);

module.exports = router;
