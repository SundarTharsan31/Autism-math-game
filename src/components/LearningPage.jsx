import { useParams, useNavigate } from "react-router-dom";

export default function LearningPage() {
  const { type } = useParams();
  const navigate = useNavigate();

  return (
    <div style={{ textAlign: "center", padding: 40 }}>
      <h2>Learning Basics: {type.toUpperCase()}</h2>
      <p>This section teaches the basic concept of {type} with examples.</p>

      <ul>
        <li>Addition: 2 + 3 = 5</li>
        <li>Subtraction: 5 - 2 = 3</li>
        <li>Multiplication: 2 × 3 = 6</li>
        <li>Division: 6 ÷ 2 = 3</li>
      </ul>

      <button onClick={() => navigate("/")}>Back to Home</button>
    </div>
  );
}
