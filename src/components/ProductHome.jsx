import { useNavigate } from "react-router-dom";

export default function ProductHome() {
  const navigate = useNavigate();

  return (
    <div className="page">
      <div className="glass center">
        <h1>🧠 Math Learning Portal for Autism Kids</h1>
        <p>
          An interactive, visual, and game-based platform designed to teach basic
          mathematical concepts to children with autism using engaging activities,
          rewards, and adaptive learning.
        </p>

        <hr style={{ opacity: 0.2 }} />

        <h3>👤 Student Details</h3>
        <div
          style={{
            display: "flex",
            gap: 20,
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 20,
            flexWrap: "wrap",
          }}
        >
          <img
            src="/profile.jpg"
            alt="Your Photo"
            width="120"
            height="120"
            style={{
              borderRadius: "50%",
              objectFit: "cover",
              border: "2px solid #93c5fd",
            }}
          />
          <div>
            <p><strong>Name:</strong> Sundar Tharsan P</p>
            <p><strong>Roll No:</strong> CB.SC.U4CSE23348</p>
            <p><strong>Course:</strong> Full Stack Framework Lab</p>
          </div>
        </div>

        <h3>✨ Key Features</h3>
        <ul style={{ textAlign: "left", maxWidth: 600, margin: "0 auto" }}>
          <li>🎮 Math games: Counting, Addition, Subtraction, Multiplication, Division</li>
          <li>🧠 Memory Booster mini-game</li>
          <li>✋ Gesture-based interaction (demo)</li>
          <li>📊 Parent monitoring dashboard</li>
          <li>📘 Learning support via videos</li>
          <li>🏆 Rewards & stars for motivation</li>
        </ul>

        <div style={{ marginTop: 20 }}>
          <button onClick={() => navigate("/operations")}>Start Game</button>
          <button onClick={() => navigate("/memory")}>Memory Game</button>
          <button onClick={() => navigate("/dashboard")}>Parent Dashboard</button>
        </div>
      </div>
    </div>
  );
}
