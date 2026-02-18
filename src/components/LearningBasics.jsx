import { useParams, useNavigate } from "react-router-dom";

const getStats = () =>
  JSON.parse(localStorage.getItem("stats")) || {
    count: { attempted: 0, correct: 0, wrong: 0, videos: 0 },
    add: { attempted: 0, correct: 0, wrong: 0, videos: 0 },
    sub: { attempted: 0, correct: 0, wrong: 0, videos: 0 },
    mul: { attempted: 0, correct: 0, wrong: 0, videos: 0 },
    div: { attempted: 0, correct: 0, wrong: 0, videos: 0 },
  };

const saveStats = (stats) => localStorage.setItem("stats", JSON.stringify(stats));

export default function LearningBasics() {
  const { type } = useParams();
  const navigate = useNavigate();

  const links = {
    count: [
      { name: "Counting 1", url: "https://youtu.be/4mfaA-XYSfk?si=Jm-39UgSVxyadpbn" },
      { name: "Counting 2", url: "https://youtu.be/JA_2ZHpcZbg?si=g4peZB0SsXg-a-37" },
    ],
    add: [
      { name: "Addition 1", url: "https://youtu.be/MHRJnuJa248?si=dUS2nZY6lsd8c_-j" },
      { name: "Addition 2", url: "https://youtu.be/u22X9z5SkdY?si=7dFaIK_ATgAazYFq" },
    ],
    sub: [
      { name: "Subtraction 1", url: "https://youtu.be/D459t6wErd8?si=E4aQ_27d-DWMJZFW" },
    ],
    mul: [
      { name: "Multiplication 1", url: "https://youtu.be/J8pG1r7yj0Q?si=Trg55UF7_s3vhBpI" },
    ],
    div: [
      { name: "Division 1", url: "https://youtu.be/pKp1B6qA09Y?si=TgZb0-fkiWTJ7xIj" },
    ],
  };

  return (
    <div style={{ textAlign: "center", padding: 40 }}>
      <h2>📘 Learning Basics – {type.toUpperCase()}</h2>
      <p>Watch the videos below to learn the basics:</p>

      <div>
        {links[type]?.map((v, i) => (
          <div key={i} style={{ margin: 10 }}>
            <button
              onClick={() => {
                const stats = getStats();
                stats[type].videos += 1;
                saveStats(stats);
                window.open(v.url, "_blank");
              }}
            >
              {v.name}
            </button>
          </div>
        ))}
      </div>

      <br />
      <button onClick={() => navigate("/")}>Back to Home</button>
    </div>
  );
}
