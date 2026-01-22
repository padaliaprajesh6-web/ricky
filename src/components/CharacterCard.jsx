import { Link } from "react-router-dom";
import "../styles/Cards.css";

export default function CharacterCard({ character }) {
  return (
    <div className="card">
      <img src={character.image} alt={character.name} />
      <div className="content">
        <h3>{character.name}</h3>
        <p><strong>Status:</strong> {character.status}</p>
        <p><strong>Species:</strong> {character.species}</p>
        <p><strong>Gender:</strong> {character.gender}</p>
        <p><strong>Origin:</strong> {character.origin.name}</p>
        <Link to={`/characters/${character.id}`}>View Details</Link>
      </div>
    </div>
  );
}
