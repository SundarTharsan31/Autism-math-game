import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav>
      <div style={{ fontWeight: "800" }}>🧠 Autism Math Portal</div>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/operations">Play Game</Link>
        <Link to="/memory">Memory Game</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/about">About</Link>
        <a
          href="https://github.com/YOUR_GITHUB_REPO"
          target="_blank"
          rel="noreferrer"
          className="btn"
        >
          GitHub
        </a>
      </div>
    </nav>
  );
}
