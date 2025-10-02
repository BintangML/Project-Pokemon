import React, { useState } from "react";
import pokemonJSON from "../../data/pokemon.json";
import PokemonItem from "./Pokemonlist";
import "./PokemonList.css";

function PokemonList() {
  const [pokemons] = useState(pokemonJSON);
  const [filterPokemons, setFilterPokemons] = useState(pokemonJSON);

  const handleSearch = (e) => {
    const search = pokemons.filter((item) =>
      item.name.toLowerCase().includes(e.target.value.toLowerCase())
    );
    setFilterPokemons(search);
  };

  return (
    <div className="pokemon-list-container">
      {/* Search Input */}
      <input
        type="text"
        placeholder="Search Pokemon"
        onChange={handleSearch}
        className="search-input"
      />

      {/* List Pokémon */}
      <div className="list-pokemon">
        {filterPokemons.length === 0 ? (
          <div className="no-data">data tidak ditemukan</div>
        ) : (
          filterPokemons.map((item) => (
            <PokemonItem key={item.id} pokemon={item} />
          ))
        )}
      </div>
    </div>
  );
}

export default PokemonList;
