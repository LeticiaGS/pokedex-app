import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Save } from "lucide-react";
import { pokemonApi } from "../services/api";
import { useToast } from "../context/ToastContext";
import Loading from "../components/Loading";
import Message from "../components/Message";

const estadoInicial = {
  numero_pokedex: "",
  nome: "",
  tipo_primario: "",
  tipo_secundario: "",
  altura_m: "",
  peso_kg: "",
  descricao: "",
  url_imagem: "",
  favorito: false
};

function PokemonForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();
  const edicao = Boolean(id);

  const [form, setForm] = useState(estadoInicial);
  const [loading, setLoading] = useState(edicao);
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState("");

  function atualizar(campo, valor) {
    setForm((atual) => ({ ...atual, [campo]: valor }));
  }

  async function carregar() {
    try {
      setLoading(true);
      const resposta = await pokemonApi.buscar(id);
      const dados = resposta.dados;
      setForm({
        numero_pokedex: dados.numero_pokedex ?? "",
        nome: dados.nome || "",
        tipo_primario: dados.tipo_primario || "",
        tipo_secundario: dados.tipo_secundario || "",
        altura_m: dados.altura_m ?? "",
        peso_kg: dados.peso_kg ?? "",
        descricao: dados.descricao || "",
        url_imagem: dados.url_imagem || "",
        favorito: dados.favorito || false
      });
    } catch (error) {
      setErro(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function enviar(event) {
    event.preventDefault();

    try {
      setSalvando(true);
      setErro("");

      if (edicao) {
        await pokemonApi.editar(id, form);
        toast.mostrar(`${form.nome} foi atualizado.`);
      } else {
        await pokemonApi.salvar(form);
        toast.mostrar(`${form.nome} foi adicionado à sua Pokédex.`);
      }

      navigate("/meus-pokemons");
    } catch (error) {
      setErro(error.message);
    } finally {
      setSalvando(false);
    }
  }

  useEffect(() => {
    if (edicao) {
      carregar();
    }
  }, [id]);

  if (loading) {
    return (
      <section className="page">
        <Loading />
      </section>
    );
  }

  return (
    <section className="page">
      <div className="page-title">
        <p>Cadastro</p>
        <h1>{edicao ? "Editar Pokemon" : "Adicionar Pokemon"}</h1>
      </div>

      <Message type="error">{erro}</Message>

      <form className="form" onSubmit={enviar}>
        <div className="form-grid">
          <label>
            <span>Nome</span>
            <input type="text" value={form.nome} onChange={(event) => atualizar("nome", event.target.value)} required />
          </label>

          <label>
            <span>Numero da Pokedex</span>
            <input type="number" min="1" value={form.numero_pokedex} onChange={(event) => atualizar("numero_pokedex", event.target.value)} />
          </label>

          <label>
            <span>Tipo primario</span>
            <input type="text" value={form.tipo_primario} onChange={(event) => atualizar("tipo_primario", event.target.value)} required />
          </label>

          <label>
            <span>Tipo secundario</span>
            <input type="text" value={form.tipo_secundario} onChange={(event) => atualizar("tipo_secundario", event.target.value)} />
          </label>

          <label>
            <span>Altura (m)</span>
            <input type="number" step="0.1" min="0" value={form.altura_m} onChange={(event) => atualizar("altura_m", event.target.value)} />
          </label>

          <label>
            <span>Peso (kg)</span>
            <input type="number" step="0.1" min="0" value={form.peso_kg} onChange={(event) => atualizar("peso_kg", event.target.value)} />
          </label>

          <label className="campo-largo">
            <span>URL da imagem</span>
            <input type="url" value={form.url_imagem} onChange={(event) => atualizar("url_imagem", event.target.value)} />
          </label>

          <label className="campo-largo">
            <span>Descricao</span>
            <textarea rows="4" value={form.descricao} onChange={(event) => atualizar("descricao", event.target.value)} />
          </label>

          <label className="checkbox">
            <input type="checkbox" checked={form.favorito} onChange={(event) => atualizar("favorito", event.target.checked)} />
            <span>Marcar como favorito</span>
          </label>
        </div>

        <button type="submit" disabled={salvando}>
          <Save size={18} />
          {salvando ? "Salvando..." : "Salvar"}
        </button>
      </form>
    </section>
  );
}

export default PokemonForm;
