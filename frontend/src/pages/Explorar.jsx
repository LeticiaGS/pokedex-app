import { useEffect, useState } from "react";
import { Check, Plus, Search } from "lucide-react";
import { pokeApi, pokemonApi } from "../services/api";
import { useToast } from "../context/ToastContext";
import Loading from "../components/Loading";
import Message from "../components/Message";
import PokemonCard from "../components/PokemonCard";
import PokemonModal from "../components/PokemonModal";

const LIMITE = 24;

function Explorar() {
  const toast = useToast();
  const [pokemons, setPokemons] = useState([]);
  const [offset, setOffset] = useState(0);
  const [busca, setBusca] = useState("");
  const [loading, setLoading] = useState(true);
  const [carregandoMais, setCarregandoMais] = useState(false);
  const [salvandoId, setSalvandoId] = useState(null);
  const [previa, setPrevia] = useState(null);
  const [colecao, setColecao] = useState(new Set());
  const [erro, setErro] = useState("");

  async function carregar(novoOffset) {
    try {
      if (novoOffset === 0) {
        setLoading(true);
      } else {
        setCarregandoMais(true);
      }
      setErro("");
      const resposta = await pokeApi.listar(LIMITE, novoOffset);
      setPokemons((lista) => (novoOffset === 0 ? resposta.dados : [...lista, ...resposta.dados]));
      setOffset(novoOffset);
    } catch (error) {
      setErro(error.message);
    } finally {
      setLoading(false);
      setCarregandoMais(false);
    }
  }

  async function buscar(event) {
    event.preventDefault();
    const termo = busca.trim().toLowerCase();

    if (!termo) {
      carregar(0);
      return;
    }

    try {
      setLoading(true);
      setErro("");
      const resposta = await pokeApi.detalhe(termo);
      setPokemons([resposta.dados]);
    } catch (error) {
      setPokemons([]);
      setErro(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function carregarColecao() {
    try {
      const resposta = await pokemonApi.listar();
      setColecao(new Set(resposta.dados.map((item) => item.numero_pokedex)));
    } catch (error) {
      setColecao(new Set());
    }
  }

  async function adicionar(pokemon) {
    if (colecao.has(pokemon.numero_pokedex)) {
      return;
    }

    try {
      setSalvandoId(pokemon.numero_pokedex);

      await pokemonApi.salvar({
        numero_pokedex: pokemon.numero_pokedex,
        nome: pokemon.nome,
        tipo_primario: pokemon.tipo_primario,
        tipo_secundario: pokemon.tipo_secundario,
        altura_m: pokemon.altura_m,
        peso_kg: pokemon.peso_kg,
        url_imagem: pokemon.url_imagem,
        favorito: false
      });

      setColecao((atual) => new Set(atual).add(pokemon.numero_pokedex));
      toast.mostrar(`${pokemon.nome} foi adicionado à sua Pokédex.`);
    } catch (error) {
      toast.mostrar(error.message, "error");
    } finally {
      setSalvandoId(null);
    }
  }

  useEffect(() => {
    carregar(0);
    carregarColecao();
  }, []);

  return (
    <section className="page">
      <div className="page-title">
        <p>PokéAPI</p>
        <h1>Explorar Pokémon</h1>
      </div>

      <form className="toolbar" onSubmit={buscar}>
        <label className="search-control">
          <span>Buscar por nome ou número</span>
          <input type="text" value={busca} placeholder="ex: pikachu ou 25" onChange={(event) => setBusca(event.target.value)} />
        </label>
        <button type="submit">
          <Search size={18} />
          Buscar
        </button>
      </form>

      <Message type="error">{erro}</Message>

      {loading && <Loading texto="Consultando a PokéAPI..." />}

      {!loading && pokemons.length === 0 && <div className="empty">Nenhum Pokémon encontrado.</div>}

      <div className="cards-grid">
        {pokemons.map((pokemon) => {
          const naColecao = colecao.has(pokemon.numero_pokedex);

          return (
            <PokemonCard
              key={pokemon.numero_pokedex}
              pokemon={pokemon}
              onClick={() => setPrevia(pokemon.numero_pokedex)}
              acaoCanto={
                <button
                  className={`acao-canto adicionar ${naColecao ? "adicionado" : ""}`}
                  type="button"
                  title={naColecao ? "Já está na sua Pokédex" : "Adicionar à minha Pokédex"}
                  aria-label={naColecao ? "Já está na sua Pokédex" : "Adicionar à minha Pokédex"}
                  onClick={() => adicionar(pokemon)}
                  disabled={naColecao || salvandoId === pokemon.numero_pokedex}
                >
                  {naColecao ? <Check size={20} /> : <Plus size={20} />}
                </button>
              }
            />
          );
        })}
      </div>

      {!loading && !busca.trim() && pokemons.length > 0 && (
        <div className="load-more">
          <button className="secondary" type="button" onClick={() => carregar(offset + LIMITE)} disabled={carregandoMais}>
            {carregandoMais ? "Carregando..." : "Carregar mais"}
          </button>
        </div>
      )}

      {previa && (
        <PokemonModal
          numero={previa}
          onClose={() => setPrevia(null)}
          onAdicionar={adicionar}
          adicionando={salvandoId === previa}
          naColecao={colecao.has(previa)}
        />
      )}
    </section>
  );
}

export default Explorar;
