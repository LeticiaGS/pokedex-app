import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext();

function lerTemaInicial() {
  const salvo = localStorage.getItem("pokedex-tema");

  if (salvo) {
    return salvo;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function ThemeProvider({ children }) {
  const [tema, setTema] = useState(lerTemaInicial);

  function alternarTema() {
    setTema((atual) => (atual === "dark" ? "light" : "dark"));
  }

  useEffect(() => {
    document.documentElement.setAttribute("data-tema", tema);
    localStorage.setItem("pokedex-tema", tema);
  }, [tema]);

  return <ThemeContext.Provider value={{ tema, alternarTema }}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  return useContext(ThemeContext);
}
