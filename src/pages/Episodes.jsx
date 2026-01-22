import { useEffect, useState } from "react";
import EpisodeCard from "../components/EpisodeCard";

export default function Episodes() {
  const [episodes, setEpisodes] = useState([]);

  useEffect(() => {
    fetch("https://rickandmortyapi.com/api/episode")
      .then(res => res.json())
      .then(data => setEpisodes(data.results));
  }, []);

  // Inline styles for pro layout
  const styles = {
    container: {
      maxWidth: "1200px",
      margin: "auto",
      padding: "40px 20px",
      color: "white",
      fontFamily: "Arial, sans-serif",
    },
    header: {
      textAlign: "center",
      marginBottom: "30px",
    },
    title: {
      fontSize: "2.5rem",
      fontWeight: "bold",
      color: "#00ff9d",
    },
    subtitle: {
      fontSize: "1rem",
      opacity: 0.8,
      marginTop: "8px",
    },
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
      gap: "25px",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Rick & Morty Episodes</h1>
        <p style={styles.subtitle}>Explore the multiverse one episode at a time</p>
      </div>

      <div style={styles.grid}>
        {episodes.map((ep) => (
          <EpisodeCard key={ep.id} ep={ep} />
        ))}
      </div>
    </div>
  );
}
