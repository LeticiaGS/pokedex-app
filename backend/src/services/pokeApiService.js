const env = require("../config/env");

async function buscarJson(url) {
  const resposta = await fetch(url);

  if (!resposta.ok) {
    if (resposta.status === 404) {
      throw new Error("Pokemon nao encontrado na PokeAPI.");
    }
    throw new Error("Erro ao consultar a PokeAPI.");
  }

  return resposta.json();
}

async function listarPokemons(limit, offset) {
  return buscarJson(`${env.pokeApiUrl}/pokemon?limit=${limit}&offset=${offset}`);
}

async function buscarPokemon(idOuNome) {
  return buscarJson(`${env.pokeApiUrl}/pokemon/${idOuNome}`);
}

module.exports = {
  listarPokemons,
  buscarPokemon
};
