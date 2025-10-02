import React from "react";
import Navbar from "./components/Navbar/Navbar";
import PokemonList from "./components/PokemonList/Pokemonlist";
import Footer from "./components/Footer/Footer";

function App() {
  return (
    <>
      <Navbar />
      <PokemonList />
      <Footer />
    </>
  );
}

export default App;
