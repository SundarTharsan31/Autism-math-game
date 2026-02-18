import { useNavigate } from "react-router-dom";

export default function OperationSelect() {
  const navigate = useNavigate();
  const ops = ["count", "add", "sub", "mul", "div"];

  return (
    <div className="page">
      <div className="glass center">
      <h2>Select Operation</h2>
      {ops.map((op) => (
        <button
          key={op}
          style={{ margin: 10 }}
          onClick={() => navigate(`/levels/${op}`)}
        >
          {op.toUpperCase()}
        </button>
      ))}
      </div>
    </div>
  );
}
