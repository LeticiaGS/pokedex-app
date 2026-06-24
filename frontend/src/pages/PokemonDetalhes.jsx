import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Edit, Heart, Trash2 } from "lucide-react";
import { pokeApi, pokemonApi } from "../services/api";
import { useToast } from "../context/ToastContext";
import { useConfirm } from "../context/ConfirmContext";
import Loading from "../components/Loading";
import Message from "../components/Message";
import TipoBadge from "../components/TipoBadge";
import Pokebola from "../components/Pokebola";

function formatarNumero(numero) {
  if (!numero) {
    return "";
  }

  return `#${String(numero).padStart(4, "0")}`;
}

function PokemonDetalhes() {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();
  const confirmar = useConfirm();

  const [pokemon, setPokemon] = useState(null);
  const [estatisticas, setEstatisticas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState("");

  async function carregar() {
    try {
      setLoading(true);
      const resposta = await pokemonApi.buscar(id);
      setPokemon(resposta.dados);

      if (resposta.dados.numero_pokedex) {
        try {
          const detalhe = await pokeApi.detalhe(resposta.dados.numero_pokedex);
          setEstatisticas(detalhe.dados.estatisticas || []);
        } catch (error) {
          setEstatisticas([]);
        }
      }
    } catch (error) {
      setErro(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function alternarFavorito() {
    try {
      const resposta = await pokemonApi.editar(pokemon.id, { ...pokemon, favorito: !pokemon.favorito });
      setPokemon(resposta.dados);
      toast.mostrar(resposta.dados.favorito ? `${resposta.dados.nome} marcado como favorito.` : `${resposta.dados.nome} removido dos favoritos.`);
    } catch (error) {
      toast.mostrar(error.message, "error");
    }
  }

  async function deletar() {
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
      toast.mostrar(`${pokemon.nome} foi removido da sua Pokédex.`);
      navigate("/meus-pokemons");
    } catch (error) {
      toast.mostrar(error.message, "error");
    }
  }

  useEffect(() => {
    carregar();
  }, [id]);

  if (loading) {
    return (
      <section className="page">
        <Loading />
      </section>
    );
  }

  if (!pokemon) {
    return (
      <section className="page">
        <Message type="error">{erro || "Pokemon nao encontrado."}</Message>
        <Link className="button secondary" to="/meus-pokemons">
          <ArrowLeft size={18} />
          Voltar
        </Link>
      </section>
    );
  }

  const tipoClasse = pokemon.tipo_primario ? `tipo-card-${pokemon.tipo_primario.toLowerCase()}` : "tipo-card-normal";

  return (
    <section className="page">
      <Link className="voltar" to="/meus-pokemons">
        <ArrowLeft size={18} />
        Voltar para minha Pokédex
      </Link>

      <Message type="error">{erro}</Message>

      <div className="detalhe-layout">
        <div className={`detalhe-media ${tipoClasse}`}>
          <Pokebola className="modal-pokebola-fundo" />
          <span className="modal-numero">{formatarNumero(pokemon.numero_pokedex)}</span>
          {pokemon.url_imagem ? (
            <img src={pokemon.url_imagem} alt={pokemon.nome} />
          ) : (
            <div className="pokemon-sem-imagem">Sem imagem</div>
          )}
        </div>

        <article className="detalhe-info">
          <h1>{pokemon.nome}</h1>
          <div className="tipos">
            <TipoBadge tipo={pokemon.tipo_primario} />
            <TipoBadge tipo={pokemon.tipo_secundario} />
          </div>

          <div className="detalhe-dados">
            <div>
              <span>Altura</span>
              <strong>{pokemon.altura_m ? `${pokemon.altura_m} m` : "-"}</strong>
            </div>
            <div>
              <span>Peso</span>
              <strong>{pokemon.peso_kg ? `${pokemon.peso_kg} kg` : "-"}</strong>
            </div>
          </div>

          {pokemon.descricao && <p className="detalhe-descricao">{pokemon.descricao}</p>}

          {estatisticas.length > 0 && (
            <div className="estatisticas">
              {estatisticas.map((stat) => (
                <div className="estatistica" key={stat.nome}>
                  <span>{stat.nome}</span>
                  <div className="barra">
                    <div className="barra-valor" style={{ width: `${Math.min(stat.valor, 150) / 1.5}%` }} />
                  </div>
                  <strong>{stat.valor}</strong>
                </div>
              ))}
            </div>
          )}

          <div className="detalhe-actions">
            <button className={pokemon.favorito ? "favorite active" : "favorite"} type="button" onClick={alternarFavorito}>
              <Heart size={18} fill={pokemon.favorito ? "currentColor" : "none"} />
              {pokemon.favorito ? "Favorito" : "Favoritar"}
            </button>
            <Link className="button" to={`/pokemons/${pokemon.id}/editar`}>
              <Edit size={18} />
              Editar
            </Link>
            <button className="perigo" type="button" onClick={deletar}>
              <Trash2 size={18} />
              Excluir
            </button>
          </div>
        </article>
      </div>
    </section>
  );
}

export default PokemonDetalhes;
