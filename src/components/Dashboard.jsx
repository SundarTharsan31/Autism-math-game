// Only UI wrappers + chart styling added, logic unchanged

import { useEffect, useState } from "react";
import { Line } from "react-chartjs-2";
import { useNavigate } from "react-router-dom";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const emptyStats = {
  count: { attempted: 0, correct: 0, wrong: 0, videos: 0 },
  add: { attempted: 0, correct: 0, wrong: 0, videos: 0 },
  sub: { attempted: 0, correct: 0, wrong: 0, videos: 0 },
  mul: { attempted: 0, correct: 0, wrong: 0, videos: 0 },
  div: { attempted: 0, correct: 0, wrong: 0, videos: 0 },
};

export default function Dashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState(emptyStats);
  const [operation, setOperation] = useState("count");
  const [view, setView] = useState("kid");

  useEffect(() => {
    const s = JSON.parse(localStorage.getItem("stats")) || emptyStats;
    setStats(s);
  }, []);

  const current = stats[operation];
  const accuracy = current.attempted
    ? Math.round((current.correct / current.attempted) * 100)
    : 0;

  const ops = ["count", "add", "sub", "mul", "div"];
  const labels = ["2", "4", "6", "8", "10"];

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { labels: { color: "#e5e7eb" } },
      tooltip: {
        backgroundColor: "rgba(15,23,42,0.9)",
        titleColor: "#e5e7eb",
        bodyColor: "#e5e7eb",
      },
    },
    scales: {
      x: {
        ticks: { color: "#c7d2fe" },
        grid: { color: "rgba(255,255,255,0.08)" },
      },
      y: {
        ticks: { color: "#c7d2fe" },
        grid: { color: "rgba(255,255,255,0.08)" },
      },
    },
  };

  const parentLineData = {
    labels,
    datasets: ops.map((op, i) => ({
      label: op.toUpperCase(),
      data: [
        stats[op].correct,
        stats[op].wrong,
        stats[op].videos,
        stats[op].attempted,
        stats[op].attempted
          ? Math.round((stats[op].correct / stats[op].attempted) * 100)
          : 0,
      ],
      borderColor: `hsl(${i * 60}, 80%, 60%)`,
      backgroundColor: `hsla(${i * 60}, 80%, 60%, 0.2)`,
      tension: 0.4,
      pointRadius: 5,
      pointHoverRadius: 7,
      fill: true,
    })),
  };

  const kidLineData = {
    labels,
    datasets: [
      {
        label: operation.toUpperCase(),
        data: [
          current.correct,
          current.wrong,
          current.videos,
          current.attempted,
          accuracy,
        ],
        borderColor: "#22d3ee",
        backgroundColor: "rgba(34,211,238,0.25)",
        tension: 0.4,
        pointRadius: 6,
        pointHoverRadius: 8,
        fill: true,
      },
    ],
  };

  const goBackToQuiz = () => {
    const lastQuiz = localStorage.getItem("lastQuizRoute");
    if (lastQuiz) navigate(lastQuiz);
    else navigate("/operations");
  };

  return (
    <div className="page">
      <div className="glass center">
        <h2>📊 Dashboard</h2>

        <div>
          <button onClick={() => setView("kid")}>Kid View</button>
          <button onClick={() => setView("parent")}>Parent View</button>
          <button onClick={() => navigate("/")}>Back to Home</button>
          <button onClick={goBackToQuiz}>Back to Quiz</button>
        </div>

        {view === "kid" && (
          <>
            <div>
              {ops.map((op) => (
                <button key={op} onClick={() => setOperation(op)}>
                  {op.toUpperCase()}
                </button>
              ))}
            </div>

            <p>
              Attempted: {current.attempted} | Correct: {current.correct} | Wrong:{" "}
              {current.wrong} | Videos: {current.videos} | Accuracy: {accuracy}%
            </p>

            <div className="chart-box">
              <Line data={kidLineData} options={chartOptions} />
            </div>
          </>
        )}

        {view === "parent" && (
          <div className="chart-box">
            <Line data={parentLineData} options={chartOptions} />
          </div>
        )}
      </div>
    </div>
  );
}
