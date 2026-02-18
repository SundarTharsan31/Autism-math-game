import { useNavigate } from "react-router-dom";

export default function GameHome() {
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: "center", padding: 40 }}>
      <h1>🧠 Math Learning Game for Autism Kids</h1>
      <p>Learn using visuals, rewards and simple challenges</p>

      <button onClick={() => navigate("/operations")}>Start Math Game</button>
      <br /><br />
      <button onClick={() => navigate("/memory")}>Play Memory Booster Game</button>
      <br /><br />
      <button onClick={() => navigate("/dashboard")}>Parent Dashboard</button>
    </div>
  );
}
