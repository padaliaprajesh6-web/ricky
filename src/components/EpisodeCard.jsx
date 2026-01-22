import { Link } from "react-router-dom";

export default function EpisodeCard({ ep }) {
  return (
    <div className="card">
      <h3>{ep.name}</h3>
      <p>{ep.episode}</p>
      <Link to={`/episodes/${ep.id}`}>View Details</Link>
    </div>
  );
}
