import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";

export default function CharacterDetails() {
  const { id } = useParams();
  const [char, setChar] = useState(null);

  useEffect(() => {
    fetch(`https://rickandmortyapi.com/api/character/${id}`)
      .then(res => res.json())
      .then(data => setChar(data));
  }, [id]);

  if (!char)
    return (
      <div style={{ color: "white", textAlign: "center", marginTop: "50px" }}>
        <h2>Loading...</h2>
      </div>
    );

  // Inline styles
  const styles = {
    container: {
      display: "flex",
      flexWrap: "wrap",
      gap: "40px",
      padding: "50px 20px",
      maxWidth: "1000px",
      margin: "auto",
      color: "white",
      fontFamily: "Arial, sans-serif",
      alignItems: "stretch", // make image height stretch to details
    },
    img: {
      width: "550px",
      minWidth: "300px",
      borderRadius: "15px",
      objectFit: "cover",
      boxShadow: "0 8px 20px rgba(0,0,0,0.7)",
      flexShrink: 0,
    },
    details: {
      flex: 1,
      display: "flex",
      flexDirection: "column",
      gap: "20px",
    },
    name: { fontSize: "2.2rem", fontWeight: "bold", color: "#00ff9d" },
    infoRow: { display: "flex", flexWrap: "wrap", gap: "15px" },
    infoBox: {
      background: "#111",
      padding: "15px 18px",
      borderRadius: "12px",
      minWidth: "140px",
      flex: "1 1 45%",
      boxShadow: "0 3px 10px rgba(0,0,0,0.4)",
    },
    infoTitle: { fontWeight: "bold", marginBottom: "6px", fontSize: "0.95rem" },
    backLink: {
      marginTop: "25px",
      padding: "12px 25px",
      borderRadius: "25px",
      background: "#00ff9d",
      color: "black",
      fontWeight: "bold",
      textDecoration: "none",
      width: "fit-content",
      transition: "background 0.2s, transform 0.2s",
    },
  };

  return (
    <div style={styles.container}>
      {/* Character Image */}
      <img
        style={{
          ...styles.img,
          height: "auto",
          alignSelf: "stretch", // make image height match details
        }}
        src={char.image}
        alt={char.name}
      />

      {/* Character Details */}
      <div style={styles.details}>
        <h1 style={styles.name}>{char.name}</h1>

        <div style={styles.infoRow}>
          <div style={styles.infoBox}>
            <p style={styles.infoTitle}>Status</p>
            <p>{char.status}</p>
          </div>
          <div style={styles.infoBox}>
            <p style={styles.infoTitle}>Species</p>
            <p>{char.species}</p>
          </div>
          <div style={styles.infoBox}>
            <p style={styles.infoTitle}>Gender</p>
            <p>{char.gender}</p>
          </div>
          <div style={styles.infoBox}>
            <p style={styles.infoTitle}>Origin</p>
            <p>{char.origin.name}</p>
          </div>
          <div style={styles.infoBox}>
            <p style={styles.infoTitle}>Location</p>
            <p>{char.location.name}</p>
          </div>
          <div style={styles.infoBox}>
            <p style={styles.infoTitle}>Episodes Appeared</p>
            <p>{char.episode.length}</p>
          </div>
          <div style={styles.infoBox}>
            <p style={styles.infoTitle}>Created</p>
            <p>{new Date(char.created).toLocaleDateString()}</p>
          </div>
        </div>

        {/* Back Button */}
        <Link
          to="/characters"
          style={styles.backLink}
          onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.05)")}
          onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
        >
          ← Back to Characters
        </Link>
      </div>
    </div>
  );
}
