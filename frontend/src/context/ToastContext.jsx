import { createContext, useCallback, useContext, useState } from "react";
import { CheckCircle2, XCircle } from "lucide-react";

const ToastContext = createContext();

let contador = 0;

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const remover = useCallback((id) => {
    setToasts((lista) => lista.filter((item) => item.id !== id));
  }, []);

  const mostrar = useCallback(
    (mensagem, tipo = "success") => {
      contador += 1;
      const id = contador;
      setToasts((lista) => [...lista, { id, mensagem, tipo }]);
      setTimeout(() => remover(id), 3200);
    },
    [remover]
  );

  return (
    <ToastContext.Provider value={{ mostrar }}>
      {children}
      <div className="toast-container">
        {toasts.map((toast) => (
          <div className={`toast ${toast.tipo}`} key={toast.id} role="status">
            {toast.tipo === "error" ? <XCircle size={20} /> : <CheckCircle2 size={20} />}
            <span>{toast.mensagem}</span>
            <span className="toast-barra" />
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}
