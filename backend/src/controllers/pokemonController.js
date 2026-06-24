const pool = require("../database/connection");

function montarPokemon(row) {
  return {
    id: row.id,
    numero_pokedex: row.numero_pokedex,
    nome: row.nome,
    tipo_primario: row.tipo_primario,
    tipo_secundario: row.tipo_secundario,
    altura_m: row.altura_m !== null ? Number(row.altura_m) : null,
    peso_kg: row.peso_kg !== null ? Number(row.peso_kg) : null,
    descricao: row.descricao,
    url_imagem: row.url_imagem,
    favorito: Boolean(row.favorito),
    criado_em: row.criado_em instanceof Date ? row.criado_em.toISOString() : row.criado_em,
    atualizado_em: row.atualizado_em instanceof Date ? row.atualizado_em.toISOString() : row.atualizado_em
  };
}

function validarDados(dados) {
  const erros = [];

  if (!dados.nome || dados.nome.trim().length < 2) {
    erros.push("O nome deve ter pelo menos 2 caracteres.");
  }

  if (!dados.tipo_primario || dados.tipo_primario.trim().length < 2) {
    erros.push("O tipo primario e obrigatorio.");
  }

  if (dados.numero_pokedex !== undefined && dados.numero_pokedex !== null && dados.numero_pokedex !== "") {
    if (Number.isNaN(Number(dados.numero_pokedex))) {
      erros.push("O numero da Pokedex deve ser numerico.");
    }
  }

  return erros;
}

function normalizar(dados) {
  return {
    numero_pokedex: dados.numero_pokedex !== undefined && dados.numero_pokedex !== null && dados.numero_pokedex !== "" ? Number(dados.numero_pokedex) : null,
    nome: dados.nome.trim(),
    tipo_primario: dados.tipo_primario.trim(),
    tipo_secundario: dados.tipo_secundario ? dados.tipo_secundario.trim() : null,
    altura_m: dados.altura_m !== undefined && dados.altura_m !== null && dados.altura_m !== "" ? Number(dados.altura_m) : null,
    peso_kg: dados.peso_kg !== undefined && dados.peso_kg !== null && dados.peso_kg !== "" ? Number(dados.peso_kg) : null,
    descricao: dados.descricao || "",
    url_imagem: dados.url_imagem || "",
    favorito: dados.favorito ? 1 : 0
  };
}

async function listar(req, res) {
  try {
    const [rows] = await pool.query("SELECT * FROM pokemons ORDER BY criado_em DESC");
    res.json({
      sucesso: true,
      total: rows.length,
      dados: rows.map(montarPokemon)
    });
  } catch (erro) {
    res.status(500).json({ sucesso: false, mensagem: "Erro ao listar pokemons." });
  }
}

async function buscarPorId(req, res) {
  try {
    const [rows] = await pool.query("SELECT * FROM pokemons WHERE id = ?", [req.params.id]);

    if (rows.length === 0) {
      return res.status(404).json({ sucesso: false, mensagem: "Pokemon nao encontrado." });
    }

    res.json({ sucesso: true, dados: montarPokemon(rows[0]) });
  } catch (erro) {
    res.status(500).json({ sucesso: false, mensagem: "Erro ao buscar pokemon." });
  }
}

async function salvar(req, res) {
  try {
    const erros = validarDados(req.body);

    if (erros.length > 0) {
      return res.status(400).json({ sucesso: false, erros });
    }

    const dados = normalizar(req.body);

    const [resultado] = await pool.query(
      "INSERT INTO pokemons (numero_pokedex, nome, tipo_primario, tipo_secundario, altura_m, peso_kg, descricao, url_imagem, favorito) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
      [
        dados.numero_pokedex,
        dados.nome,
        dados.tipo_primario,
        dados.tipo_secundario,
        dados.altura_m,
        dados.peso_kg,
        dados.descricao,
        dados.url_imagem,
        dados.favorito
      ]
    );

    const [rows] = await pool.query("SELECT * FROM pokemons WHERE id = ?", [resultado.insertId]);
    res.status(201).json({ sucesso: true, mensagem: "Pokemon adicionado a Pokedex.", dados: montarPokemon(rows[0]) });
  } catch (erro) {
    res.status(500).json({ sucesso: false, mensagem: "Erro ao salvar pokemon." });
  }
}

async function editar(req, res) {
  try {
    const erros = validarDados(req.body);

    if (erros.length > 0) {
      return res.status(400).json({ sucesso: false, erros });
    }

    const [existente] = await pool.query("SELECT id FROM pokemons WHERE id = ?", [req.params.id]);

    if (existente.length === 0) {
      return res.status(404).json({ sucesso: false, mensagem: "Pokemon nao encontrado." });
    }

    const dados = normalizar(req.body);

    await pool.query(
      "UPDATE pokemons SET numero_pokedex = ?, nome = ?, tipo_primario = ?, tipo_secundario = ?, altura_m = ?, peso_kg = ?, descricao = ?, url_imagem = ?, favorito = ? WHERE id = ?",
      [
        dados.numero_pokedex,
        dados.nome,
        dados.tipo_primario,
        dados.tipo_secundario,
        dados.altura_m,
        dados.peso_kg,
        dados.descricao,
        dados.url_imagem,
        dados.favorito,
        req.params.id
      ]
    );

    const [rows] = await pool.query("SELECT * FROM pokemons WHERE id = ?", [req.params.id]);
    res.json({ sucesso: true, mensagem: "Pokemon atualizado com sucesso.", dados: montarPokemon(rows[0]) });
  } catch (erro) {
    res.status(500).json({ sucesso: false, mensagem: "Erro ao editar pokemon." });
  }
}

async function deletar(req, res) {
  try {
    const [resultado] = await pool.query("DELETE FROM pokemons WHERE id = ?", [req.params.id]);

    if (resultado.affectedRows === 0) {
      return res.status(404).json({ sucesso: false, mensagem: "Pokemon nao encontrado." });
    }

    res.json({ sucesso: true, mensagem: "Pokemon removido da Pokedex." });
  } catch (erro) {
    res.status(500).json({ sucesso: false, mensagem: "Erro ao excluir pokemon." });
  }
}

module.exports = {
  listar,
  buscarPorId,
  salvar,
  editar,
  deletar
};
