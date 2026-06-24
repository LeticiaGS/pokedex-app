import { NavLink, Route, Routes } from "react-router-dom";
import { Backpack, Compass, PlusCircle } from "lucide-react";
import Explorar from "./pages/Explorar.jsx";
import MeusPokemons from "./pages/MeusPokemons.jsx";
import PokemonForm from "./pages/PokemonForm.jsx";
import PokemonDetalhes from "./pages/PokemonDetalhes.jsx";
import ThemeToggle from "./components/ThemeToggle.jsx";

function App() {
  return (
    <div className="app">
      <header className="topbar">
        <NavLink to="/" className="brand">
          <span className="brand-dot" />
          Pokedex
        </NavLink>
        <nav className="nav">
          <NavLink to="/" title="Explorar">
            <Compass size={18} />
            <span>Explorar</span>
          </NavLink>
          <NavLink to="/meus-pokemons" title="Minha Pokedex">
            <Backpack size={18} />
            <span>Minha Pokedex</span>
          </NavLink>
          <NavLink to="/pokemons/novo" title="Adicionar">
            <PlusCircle size={18} />
            <span>Adicionar</span>
          </NavLink>
          <ThemeToggle />
        </nav>
      </header>

      <main className="content">
        <Routes>
          <Route path="/" element={<Explorar />} />
          <Route path="/meus-pokemons" element={<MeusPokemons />} />
          <Route path="/pokemons/novo" element={<PokemonForm />} />
          <Route path="/pokemons/:id" element={<PokemonDetalhes />} />
          <Route path="/pokemons/:id/editar" element={<PokemonForm />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
