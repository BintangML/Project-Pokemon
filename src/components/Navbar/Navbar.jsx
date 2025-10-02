import React, { useState } from "react";
import "./Navbar.css";

function Navbar() {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  return (
    <nav className="navbar">
      <div className="logo">PokemonWeb</div>
    </nav>
  );
}

export default Navbar;
