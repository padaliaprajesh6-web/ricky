import { useEffect, useState } from "react";
import CharacterCard from "../components/CharacterCard";

export default function Characters() {
  const [characters, setCharacters] = useState([]);

  useEffect(() => {
    fetch("https://rickandmortyapi.com/api/character")
      .then(res => res.json())
      .then(data => setCharacters(data.results));
  }, []);

  return (
    <div className="grid">
      {characters.map(c => (
        <CharacterCard key={c.id} character={c} />
      ))}
    </div>
  );
}
    