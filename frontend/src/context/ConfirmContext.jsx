import { createContext, useCallback, useContext, useRef, useState } from "react";
import { AlertTriangle } from "lucide-react";

const ConfirmContext = createContext();

const estadoInicial = {
  aberto: false,
  titulo: "",
  mensagem: "",
  textoConfirmar: "Confirmar",
  textoCancelar: "Cancelar"
};

export function ConfirmProvider({ children }) {
  const [estado, setEstado] = useState(estadoInicial);
  const resolverRef = useRef(null);

  const confirmar = useCallback((opcoes) => {
    setEstado({ ...estadoInicial, ...opcoes, aberto: true });
    return new Promise((resolver) => {
      resolverRef.current = resolver;
    });
  }, []);

  function responder(valor) {
    setEstado((atual) => ({ ...atual, aberto: false }));
    if (resolverRef.current) {
      resolverRef.current(valor);
      resolverRef.current = null;
    }
  }

  return (
    <ConfirmContext.Provider value={{ confirmar }}>
      {children}
      {estado.aberto && (
        <div className="modal-overlay" onClick={() => responder(false)}>
          <div className="confirm-dialog" onClick={(evento) => evento.stopPropagation()}>
            <div className="confirm-icone">
              <AlertTriangle size={26} />
            </div>
            <h2>{estado.titulo}</h2>
            <p>{estado.mensagem}</p>
            <div className="confirm-acoes">
              <button className="secondary confirm-cancelar" type="button" onClick={() => responder(false)}>
                {estado.textoCancelar}
              </button>
              <button className="confirm-confirmar" type="button" onClick={() => responder(true)} autoFocus>
                {estado.textoConfirmar}
              </button>
            </div>
          </div>
        </div>
      )}
    </ConfirmContext.Provider>
  );
}

export function useConfirm() {
  return useContext(ConfirmContext).confirmar;
}
