import { NavLink } from "react-router-dom";

export default function Navbar() {
  // Inline styles
  const styles = {
    nav: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "15px 30px",
      background: "linear-gradient(90deg, #0f0f0f, #1c1c1c)",
      position: "sticky",
      top: 0,
      zIndex: 1000,
      flexWrap: "wrap",
    },
    title: {
      color: "#00ff9d",
      fontSize: "1.8rem",
      fontWeight: "bold",
      textDecoration: "none",
    },
    linkContainer: {
      display: "flex",
      gap: "20px",
      flexWrap: "wrap",
      marginTop: "10px",
    },
    link: {
      color: "white",
      textDecoration: "none",
      fontWeight: "bold",
      padding: "8px 12px",
      borderRadius: "8px",
      transition: "all 0.2s ease",
    },
    activeLink: {
      background: "#00ff9d",
      color: "black",
    },
  };

  // Helper function for active link style
  const getLinkStyle = ({ isActive }) => (isActive ? { ...styles.link, ...styles.activeLink } : styles.link);

  return (
    <nav style={styles.nav}>
      <h2 style={styles.title}>Rick & Morty</h2>
      <div style={styles.linkContainer}>
        <NavLink to="/" style={getLinkStyle}>Home</NavLink>
        <NavLink to="/characters" style={getLinkStyle}>Characters</NavLink>
        <NavLink to="/episodes" style={getLinkStyle}>Episodes</NavLink>
        <NavLink to="/status/alive" style={getLinkStyle}>Alive / Dead</NavLink>
      </div>
    </nav>
  );
}
