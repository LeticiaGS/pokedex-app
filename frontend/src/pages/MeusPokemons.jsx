import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Backpack, Edit, Eye, Heart, PlusCircle, Star, Trash2 } from "lucide-react";
import { pokemonApi } from "../services/api";
import { useToast } from "../context/ToastContext";
import { useConfirm } from "../context/ConfirmContext";
import Loading from "../components/Loading";
import Message from "../components/Message";
import PokemonCard from "../components/PokemonCard";
import PokemonModal from "../components/PokemonModal";

function MeusPokemons() {
  const toast = useToast();
  const confirmar = useConfirm();
  const [pokemons, setPokemons] = useState([]);
  const [filtro, setFiltro] = useState("todos");
  const [loading, setLoading] = useState(true);
  const [previa, setPrevia] = useState(null);
  const [erro, setErro] = useState("");

  const pokemonsFiltrados = filtro === "favoritos" ? pokemons.filter((item) => item.favorito) : pokemons;

  async function carregar() {
    try {
      setLoading(true);
      const resposta = await pokemonApi.listar();
      setPokemons(resposta.dados);
    } catch (error) {
      setErro(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function deletar(pokemon) {
    const confirmado = await confirmar({
      titulo: "Remover Pokémon",
      mensagem: `Deseja remover ${pokemon.nome} da sua Pokédex?`,
      textoConfirmar: "Remover",
      textoCancelar: "Cancelar"
    });

    if (!confirmado) {
      return;
    }

    try {
      await pokemonApi.deletar(pokemon.id);
      setPokemons((lista) => lista.filter((item) => item.id !== pokemon.id));
      toast.mostrar(`${pokemon.nome} foi removido da sua Pokédex.`);
    } catch (error) {
      toast.mostrar(error.message, "error");
    }
  }

  async function alternarFavorito(pokemon) {
    try {
      const resposta = await pokemonApi.editar(pokemon.id, { ...pokemon, favorito: !pokemon.favorito });
      setPokemons((lista) => lista.map((item) => (item.id === pokemon.id ? resposta.dados : item)));
      toast.mostrar(resposta.dados.favorito ? `${pokemon.nome} marcado como favorito.` : `${pokemon.nome} removido dos favoritos.`);
    } catch (error) {
      toast.mostrar(error.message, "error");
    }
  }

  useEffect(() => {
    carregar();
  }, []);

  return (
    <section className="page">
      <div className="list-header">
        <div className="page-title">
          <p>Coleção</p>
          <h1>
            <Backpack size={26} />
            Minha Pokédex
          </h1>
        </div>
        <Link className="button" to="/pokemons/novo">
          <PlusCircle size={18} />
          Adicionar
        </Link>
      </div>

      <Message type="error">{erro}</Message>
      {loading && <Loading />}

      {!loading && pokemons.length > 0 && (
        <div className="segmented">
          <button className={filtro === "todos" ? "active" : ""} type="button" onClick={() => setFiltro("todos")}>
            Todos
          </button>
          <button className={filtro === "favoritos" ? "active" : ""} type="button" onClick={() => setFiltro("favoritos")}>
            <Star size={17} />
            Favoritos
          </button>
        </div>
      )}

      {!loading && pokemonsFiltrados.length === 0 && (
        <div className="empty">Nenhum Pokémon na sua Pokédex. Explore e adicione o primeiro.</div>
      )}

      <div className="cards-grid">
        {pokemonsFiltrados.map((pokemon) => (
          <PokemonCard
            key={pokemon.id}
            pokemon={pokemon}
            onClick={() => pokemon.numero_pokedex && setPrevia(pokemon.numero_pokedex)}
            acaoCanto={
              <button
                className={`acao-canto favoritar ${pokemon.favorito ? "ativo" : ""}`}
                type="button"
                title={pokemon.favorito ? "Remover dos favoritos" : "Favoritar"}
                aria-label={pokemon.favorito ? "Remover dos favoritos" : "Favoritar"}
                onClick={() => alternarFavorito(pokemon)}
              >
                <Heart size={20} fill={pokemon.favorito ? "currentColor" : "none"} />
              </button>
            }
          >
            <div className="card-actions">
              <Link title="Ver detalhes" to={`/pokemons/${pokemon.id}`}>
                <Eye size={18} />
              </Link>
              <Link title="Editar" to={`/pokemons/${pokemon.id}/editar`}>
                <Edit size={18} />
              </Link>
              <button title="Excluir" type="button" onClick={() => deletar(pokemon)}>
                <Trash2 size={18} />
              </button>
            </div>
          </PokemonCard>
        ))}
      </div>

      {previa && <PokemonModal numero={previa} onClose={() => setPrevia(null)} />}
    </section>
  );
}

export default MeusPokemons;
