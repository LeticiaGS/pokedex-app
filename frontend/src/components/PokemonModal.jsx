import { useEffect, useState } from "react";
import { Check, Plus, X } from "lucide-react";
import { pokeApi } from "../services/api";
import TipoBadge from "./TipoBadge.jsx";
import Pokebola from "./Pokebola.jsx";

const nomesStats = {
  hp: "HP",
  attack: "Ataque",
  defense: "Defesa",
  "special-attack": "Atq. Esp.",
  "special-defense": "Def. Esp.",
  speed: "Velocidade"
};

function formatarNumero(numero) {
  if (!numero) {
    return "";
  }

  return `#${String(numero).padStart(4, "0")}`;
}

function PokemonModal({ numero, onClose, onAdicionar, adicionando, naColecao = false }) {
  const [detalhe, setDetalhe] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    let ativo = true;

    async function carregar() {
      try {
        setCarregando(true);
        const resposta = await pokeApi.detalhe(numero);
        if (ativo) {
          setDetalhe(resposta.dados);
        }
      } catch (error) {
        if (ativo) {
          setErro(error.message);
        }
      } finally {
        if (ativo) {
          setCarregando(false);
        }
      }
    }

    carregar();

    return () => {
      ativo = false;
    };
  }, [numero]);

  useEffect(() => {
    function aoTeclar(evento) {
      if (evento.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", aoTeclar);
    return () => window.removeEventListener("keydown", aoTeclar);
  }, [onClose]);

  const tipoClasse = detalhe?.tipo_primario ? `tipo-fundo-${detalhe.tipo_primario.toLowerCase()}` : "";

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(evento) => evento.stopPropagation()}>
        <button className="modal-fechar" type="button" onClick={onClose} aria-label="Fechar">
          <X size={20} />
        </button>

        {carregando && (
          <div className="modal-loading">
            <Pokebola className="pokebola-girando" />
            <span>Carregando...</span>
          </div>
        )}

        {!carregando && erro && <p className="modal-erro">{erro}</p>}

        {!carregando && detalhe && (
          <>
            <div className={`modal-topo ${tipoClasse}`}>
              <Pokebola className="modal-pokebola-fundo" />
              <span className="modal-numero">{formatarNumero(detalhe.numero_pokedex)}</span>
              <img src={detalhe.url_imagem} alt={detalhe.nome} />
            </div>

            <div className="modal-corpo">
              <h2>{detalhe.nome}</h2>
              <div className="tipos">
                <TipoBadge tipo={detalhe.tipo_primario} />
                <TipoBadge tipo={detalhe.tipo_secundario} />
              </div>

              <div className="modal-medidas">
                <div>
                  <span>Altura</span>
                  <strong>{detalhe.altura_m} m</strong>
                </div>
                <div>
                  <span>Peso</span>
                  <strong>{detalhe.peso_kg} kg</strong>
                </div>
              </div>

              {detalhe.habilidades?.length > 0 && (
                <p className="modal-habilidades">
                  <span>Habilidades:</span> {detalhe.habilidades.join(", ")}
                </p>
              )}

              <div className="modal-stats">
                {detalhe.estatisticas?.map((stat) => (
                  <div className="estatistica" key={stat.nome}>
                    <span>{nomesStats[stat.nome] || stat.nome}</span>
                    <div className="barra">
                      <div className="barra-valor" style={{ width: `${Math.min(stat.valor, 150) / 1.5}%` }} />
                    </div>
                    <strong>{stat.valor}</strong>
                  </div>
                ))}
              </div>

              {onAdicionar && (
                <button className="button modal-adicionar" type="button" onClick={() => onAdicionar(detalhe)} disabled={adicionando || naColecao}>
                  {naColecao ? <Check size={18} /> : <Plus size={18} />}
                  {naColecao ? "Já está na sua Pokédex" : adicionando ? "Adicionando..." : "Adicionar à minha Pokédex"}
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default PokemonModal;
