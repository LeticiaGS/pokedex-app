const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3001/api";

async function request(path, options = {}) {
  const resposta = await fetch(`${API_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {})
    },
    ...options
  });

  const dados = await resposta.json();

  if (!resposta.ok) {
    const mensagem = dados.erros?.join(" ") || dados.mensagem || "Erro na requisicao.";
    throw new Error(mensagem);
  }

  return dados;
}

export const pokemonApi = {
  listar: () => request("/pokemons"),
  buscar: (id) => request(`/pokemons/${id}`),
  salvar: (dados) => request("/pokemons", { method: "POST", body: JSON.stringify(dados) }),
  editar: (id, dados) => request(`/pokemons/${id}`, { method: "PUT", body: JSON.stringify(dados) }),
  deletar: (id) => request(`/pokemons/${id}`, { method: "DELETE" })
};

export const pokeApi = {
  listar: (limit = 24, offset = 0) => request(`/pokeapi/pokemons?limit=${limit}&offset=${offset}`),
  detalhe: (idOuNome) => request(`/pokeapi/pokemons/${idOuNome}`)
};
