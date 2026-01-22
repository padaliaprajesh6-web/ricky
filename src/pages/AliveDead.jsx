import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import CharacterCard from "../components/CharacterCard";

export default function AliveDead() {
  const { status } = useParams();
  const [chars, setChars] = useState([]);

  useEffect(() => {
    fetch(`https://rickandmortyapi.com/api/character/?status=${status}`)
      .then(res => res.json())
      .then(data => setChars(data.results || []));
  }, [status]);

  return (
    <div className="grid">
      {chars.map(c => (
        <CharacterCard key={c.id} character={c} />
      ))}
    </div>
  );
}
