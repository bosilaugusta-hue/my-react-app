import { useState } from "react";
import PokemonCard from "./components/PokemonCard";

const pokemonList = [
  {
    name: "bulbasaur",
    imgSrc:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png",
  },
  {
    name: "mew",
    imgSrc:
      "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/151.png",
  },
];

function App() {
  const [pokemonName, setPokemonName] = useState("bulbasaur");

  const pokemon = pokemonList.find(
    (p) => p.name === pokemonName
  );

  return (
    <div>
      <PokemonCard pokemon={pokemon} />

      <button onClick={() => setPokemonName("bulbasaur")}>
        Bulbasaur
      </button>

      <button onClick={() => setPokemonName("mew")}>
        Mew
      </button>
    </div>
  );
}

export default App;