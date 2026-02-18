import { useParams, useNavigate } from "react-router-dom";

export default function LevelSelect() {
  const { type } = useParams();
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: "center", padding: 40 }}>
      <h2>Select Level for {type.toUpperCase()}</h2>
      <button onClick={() => navigate(`/quiz/${type}/easy`)}>Easy</button>
      <button onClick={() => navigate(`/quiz/${type}/medium`)}>Medium</button>
      <button onClick={() => navigate(`/quiz/${type}/hard`)}>Hard</button>
    </div>
  );
}
