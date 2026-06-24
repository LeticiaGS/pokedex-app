import TipoBadge from "./TipoBadge.jsx";
import Pokebola from "./Pokebola.jsx";

function formatarNumero(numero) {
  if (!numero) {
    return "";
  }

  return `#${String(numero).padStart(4, "0")}`;
}

function PokemonCard({ pokemon, onClick, acaoCanto, children }) {
  const tipoClasse = pokemon.tipo_primario ? `tipo-card-${pokemon.tipo_primario.toLowerCase()}` : "tipo-card-normal";

  return (
    <article className={`pokemon-card ${tipoClasse}`}>
      <div
        className="pokemon-card-clicavel"
        role={onClick ? "button" : undefined}
        tabIndex={onClick ? 0 : undefined}
        onClick={onClick}
        onKeyDown={(evento) => {
          if (onClick && (evento.key === "Enter" || evento.key === " ")) {
            evento.preventDefault();
            onClick();
          }
        }}
      >
        <div className="pokemon-card-top">
          <Pokebola className="card-pokebola-fundo" />
          <span className="pokemon-numero">{formatarNumero(pokemon.numero_pokedex)}</span>
          {pokemon.url_imagem ? (
            <img src={pokemon.url_imagem} alt={pokemon.nome} loading="lazy" />
          ) : (
            <div className="pokemon-sem-imagem">Sem imagem</div>
          )}
        </div>
        <div className="pokemon-card-body">
          <h2 className="pokemon-nome">{pokemon.nome}</h2>
          <div className="tipos">
            <TipoBadge tipo={pokemon.tipo_primario} />
            <TipoBadge tipo={pokemon.tipo_secundario} />
          </div>
        </div>
      </div>

      {acaoCanto}
      {children}
    </article>
  );
}

export default PokemonCard;
