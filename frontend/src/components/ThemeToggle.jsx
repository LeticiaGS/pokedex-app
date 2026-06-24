import { Moon, Sun } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

function ThemeToggle() {
  const { tema, alternarTema } = useTheme();
  const escuro = tema === "dark";

  return (
    <button
      type="button"
      className={`theme-toggle ${escuro ? "escuro" : ""}`}
      onClick={alternarTema}
      title={escuro ? "Mudar para modo claro" : "Mudar para modo escuro"}
      aria-label={escuro ? "Mudar para modo claro" : "Mudar para modo escuro"}
    >
      <span className="theme-toggle-thumb">
        <Sun className="icone-sol" size={15} />
        <Moon className="icone-lua" size={15} />
      </span>
    </button>
  );
}

export default ThemeToggle;
