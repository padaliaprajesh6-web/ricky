import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Home() {
  const [stats, setStats] = useState({ characters: 0, episodes: 0, locations: 0 });

  useEffect(() => {
    fetch("https://rickandmortyapi.com/api/character")
      .then(res => res.json())
      .then(data => setStats(prev => ({ ...prev, characters: data.info.count })));
    fetch("https://rickandmortyapi.com/api/episode")
      .then(res => res.json())
      .then(data => setStats(prev => ({ ...prev, episodes: data.info.count })));
    fetch("https://rickandmortyapi.com/api/location")
      .then(res => res.json())
      .then(data => setStats(prev => ({ ...prev, locations: data.info.count })));
  }, []);

  // Inline styles
  const styles = {
    home: { color: "white", fontFamily: "Arial, sans-serif" },
    hero: {
      padding: "80px 20px",
      textAlign: "center",
      background: "radial-gradient(circle at top, #2c2c2c, #0f0f0f)",
    },
    heroH1: { fontSize: "3rem", marginBottom: "15px" },
    heroP: { maxWidth: "600px", margin: "0 auto 30px", opacity: 0.85 },
    heroButtons: { display: "flex", justifyContent: "center", gap: "15px", flexWrap: "wrap" },
    button: {
      padding: "12px 25px",
      borderRadius: "25px",
      background: "#00ff9d",
      color: "black",
      textDecoration: "none",
      fontWeight: "bold",
    },
    outlineButton: {
      padding: "12px 25px",
      borderRadius: "25px",
      background: "transparent",
      border: "2px solid #00ff9d",
      color: "#00ff9d",
      textDecoration: "none",
      fontWeight: "bold",
    },
    stats: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
      gap: "20px",
      padding: "40px 20px",
      background: "#111",
    },
    statCard: {
      background: "#1c1c1c",
      padding: "30px",
      borderRadius: "15px",
      textAlign: "center",
    },
    statH2: { fontSize: "2.5rem", color: "#00ff9d" },
    about: { padding: "60px 20px", maxWidth: "800px", margin: "auto", textAlign: "center" },
    aboutH2: { marginBottom: "15px" },
  };

  return (
    <div style={styles.home}>
      {/* Hero */}
      <section style={styles.hero}>
        <h1 style={styles.heroH1}>Rick & Morty Explorer</h1>
        <p style={styles.heroP}>
          Explore characters, episodes, and life status across the multiverse.
          Powered by React, driven by chaos.
        </p>
        <div style={styles.heroButtons}>
          <Link to="/characters" style={styles.button}>Explore Characters</Link>
          <Link to="/episodes" style={styles.outlineButton}>Browse Episodes</Link>
        </div>
      </section>

      {/* Stats */}
      <section style={styles.stats}>
        <div style={styles.statCard}>
          <h2 style={styles.statH2}>{stats.characters}</h2>
          <p>Characters</p>
        </div>
        <div style={styles.statCard}>
          <h2 style={styles.statH2}>{stats.episodes}</h2>
          <p>Episodes</p>
        </div>
        <div style={styles.statCard}>
          <h2 style={styles.statH2}>{stats.locations}</h2>
          <p>Locations</p>
        </div>
      </section>

      {/* About */}
      <section style={styles.about}>
        <h2 style={styles.aboutH2}>About This App</h2>
        <p>
          This project demonstrates modern React development using React Router,
          reusable components, API integration, and responsive design. Each
          character and episode has a dedicated details page for deep exploration.
        </p>
      </section>
    </div>
  );
}
