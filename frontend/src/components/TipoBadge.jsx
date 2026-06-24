const tiposPt = {
  normal: "Normal",
  fire: "Fogo",
  water: "Agua",
  grass: "Planta",
  electric: "Eletrico",
  ice: "Gelo",
  fighting: "Lutador",
  poison: "Veneno",
  ground: "Terra",
  flying: "Voador",
  psychic: "Psiquico",
  bug: "Inseto",
  rock: "Pedra",
  ghost: "Fantasma",
  dragon: "Dragao",
  dark: "Sombrio",
  steel: "Aco",
  fairy: "Fada"
};

function TipoBadge({ tipo }) {
  if (!tipo) {
    return null;
  }

  const chave = tipo.toLowerCase();

  return <span className={`tipo-badge tipo-${chave}`}>{tiposPt[chave] || tipo}</span>;
}

export default TipoBadge;
