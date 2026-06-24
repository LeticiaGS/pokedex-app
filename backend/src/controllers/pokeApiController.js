const pokeApiService = require("../services/pokeApiService");

function extrairNumero(url) {
  const partes = url.split("/").filter(Boolean);
  return Number(partes[partes.length - 1]);
}

function montarDetalhe(dados) {
  const tipos = dados.types.map((item) => item.type.name);

  return {
    numero_pokedex: dados.id,
    nome: dados.name,
    tipo_primario: tipos[0] || "",
    tipo_secundario: tipos[1] || null,
    altura_m: dados.height / 10,
    peso_kg: dados.weight / 10,
    url_imagem: dados.sprites?.other?.["official-artwork"]?.front_default || dados.sprites?.front_default || "",
    habilidades: dados.abilities.map((item) => item.ability.name),
    estatisticas: dados.stats.map((item) => ({
      nome: item.stat.name,
      valor: item.base_stat
    }))
  };
}

async function listar(req, res) {
  try {
    const limit = Number(req.query.limit) || 24;
    const offset = Number(req.query.offset) || 0;
    const dados = await pokeApiService.listarPokemons(limit, offset);

    const lista = await Promise.all(
      dados.results.map(async (item) => {
        const numero = extrairNumero(item.url);

        try {
          const detalhe = await pokeApiService.buscarPokemon(numero);
          return montarDetalhe(detalhe);
        } catch (error) {
          return {
            numero_pokedex: numero,
            nome: item.name,
            tipo_primario: "",
            tipo_secundario: null,
            url_imagem: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${numero}.png`
          };
        }
      })
    );

    res.json({
      sucesso: true,
      total: dados.count,
      dados: lista
    });
  } catch (erro) {
    res.status(502).json({ sucesso: false, mensagem: erro.message });
  }
}

async function buscarUm(req, res) {
  try {
    const dados = await pokeApiService.buscarPokemon(String(req.params.idOuNome).toLowerCase());
    res.json({ sucesso: true, dados: montarDetalhe(dados) });
  } catch (erro) {
    const status = erro.message.includes("nao encontrado") ? 404 : 502;
    res.status(status).json({ sucesso: false, mensagem: erro.message });
  }
}

module.exports = {
  listar,
  buscarUm
};
