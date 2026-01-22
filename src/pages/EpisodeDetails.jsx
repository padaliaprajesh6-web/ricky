import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";

export default function EpisodeDetails() {
  const { id } = useParams();
  const [ep, setEp] = useState(null);

  useEffect(() => {
    fetch(`https://rickandmortyapi.com/api/episode/${id}`)
      .then((res) => res.json())
      .then((data) => setEp(data));
  }, [id]);

  if (!ep)
    return (
      <div style={{ color: "white", textAlign: "center", marginTop: "50px" }}>
        <h2>Loading...</h2>
      </div>
    );

  // Inline styles
  const styles = {
    container: {
      maxWidth: "800px",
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
      fontSize: "2.2rem",
      fontWeight: "bold",
      color: "#00ff9d",
      marginBottom: "10px",
    },
    infoGrid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
      gap: "20px",
      marginTop: "20px",
    },
    infoBox: {
      background: "#111",
      padding: "15px 20px",
      borderRadius: "12px",
      boxShadow: "0 5px 15px rgba(0,0,0,0.5)",
      transition: "transform 0.2s",
    },
    infoTitle: {
      fontWeight: "bold",
      fontSize: "0.95rem",
      marginBottom: "6px",
      color: "#00ff9d",
    },
    backLink: {
      display: "inline-block",
      marginTop: "30px",
      padding: "12px 25px",
      borderRadius: "25px",
      background: "#00ff9d",
      color: "black",
      fontWeight: "bold",
      textDecoration: "none",
      transition: "background 0.2s, transform 0.2s",
    },
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <h1 style={styles.title}>{ep.name}</h1>
        <p style={{ opacity: 0.8 }}>Episode Details & Air Information</p>
      </div>

      {/* Info Grid */}
      <div style={styles.infoGrid}>
        <div style={styles.infoBox}>
          <p style={styles.infoTitle}>Episode Code</p>
          <p>{ep.episode}</p>
        </div>
        <div style={styles.infoBox}>
          <p style={styles.infoTitle}>Air Date</p>
          <p>{ep.air_date}</p>
        </div>
        <div style={styles.infoBox}>
          <p style={styles.infoTitle}>Characters Appeared</p>
          <p>{ep.characters.length}</p>
        </div>
        <div style={styles.infoBox}>
          <p style={styles.infoTitle}>Created On</p>
          <p>{new Date(ep.created).toLocaleDateString()}</p>
        </div>
      </div>

      {/* Back Button */}
      <Link
        to="/episodes"
        style={styles.backLink}
        onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
        onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
      >
        ← Back to Episodes
      </Link>
    </div>
  );
}
