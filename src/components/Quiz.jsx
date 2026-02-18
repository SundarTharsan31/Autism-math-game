// UI wrappers added, logic unchanged + Camera demo added

import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState, useCallback, useRef } from "react";
import Webcam from "react-webcam";

const getStats = () =>
  JSON.parse(localStorage.getItem("stats")) || {
    count: { attempted: 0, correct: 0, wrong: 0, videos: 0 },
    add: { attempted: 0, correct: 0, wrong: 0, videos: 0 },
    sub: { attempted: 0, correct: 0, wrong: 0, videos: 0 },
    mul: { attempted: 0, correct: 0, wrong: 0, videos: 0 },
    div: { attempted: 0, correct: 0, wrong: 0, videos: 0 },
  };

const saveStats = (stats) => localStorage.setItem("stats", JSON.stringify(stats));

function genQuestion(type, level) {
  const max = level === "easy" ? 5 : level === "medium" ? 10 : 20;
  const a = Math.floor(Math.random() * max) + 1;
  const b = Math.floor(Math.random() * max) + 1;

  switch (type) {
    case "add":
      return { q: `${a} + ${b}`, ans: a + b, objs: a + b };
    case "sub":
      return { q: `${a} - ${b}`, ans: a - b, objs: Math.max(a - b, 0) };
    case "mul":
      return { q: `${a} × ${b}`, ans: a * b, objs: a * b };
    case "div":
      return { q: `${a * b} ÷ ${b}`, ans: a };
    default:
      return { q: `Count ${a} apples`, ans: a, objs: a };
  }
}

export default function Quiz() {
  const { type, level } = useParams();
  const navigate = useNavigate();
  const webcamRef = useRef(null);

  useEffect(() => {
    localStorage.setItem("lastQuizRoute", `/quiz/${type}/${level}`);
  }, [type, level]);

  const [q, setQ] = useState(genQuestion(type, level));
  const [input, setInput] = useState("");
  const [stars, setStars] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [mode, setMode] = useState("type");
  const [time, setTime] = useState(
    level === "easy" ? null : level === "medium" ? 20 : 10
  );

  const small = q.ans <= 10;

  const nextQ = useCallback(() => {
    setQ(genQuestion(type, level));
    setInput("");
    setWrongCount(0);
    setTime(level === "easy" ? null : level === "medium" ? 20 : 10);
  }, [type, level]);

  useEffect(() => {
    if (!time) return;
    if (time === 0) {
      alert("Time up!");
      nextQ();
      return;
    }
    const t = setTimeout(() => setTime(time - 1), 1000);
    return () => clearTimeout(t);
  }, [time, nextQ]);

  const submit = () => {
    const stats = getStats();
    stats[type].attempted += 1;

    if (parseInt(input) === q.ans) {
      stats[type].correct += 1;
      saveStats(stats);
      setStars((s) => s + 1);
      nextQ();
    } else {
      stats[type].wrong += 1;
      saveStats(stats);

      const wc = wrongCount + 1;
      setWrongCount(wc);
      alert("Try Again");

      if (wc >= 3) {
        const goLearn = window.confirm(
          "You tried 3 times. Go to Learning Basics?"
        );
        if (goLearn) navigate(`/learning/${type}`);
      }
    }
  };

  return (
    <div className="page">
      <div className="glass center">
        <h2>
          {type.toUpperCase()} – {level.toUpperCase()}
        </h2>
        <h3>{q.q}</h3>

        {small && (
          <div>
            <button onClick={() => setMode("type")}>Typing</button>
            <button onClick={() => setMode("gesture")}>Gesture</button>
          </div>
        )}

        {(!small || mode === "type") && (
          <input
            type="number"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && submit()}
          />
        )}

        {/* ✅ Camera Demo Added (NO LOGIC CHANGE) */}
        {small && mode === "gesture" && (
          <div style={{ marginTop: 20 }}>
            <Webcam
              ref={webcamRef}
              audio={false}
              screenshotFormat="image/jpeg"
              style={{
                width: 260,
                borderRadius: 16,
                border: "2px solid rgba(255,255,255,0.3)",
                boxShadow: "0 8px 30px rgba(0,0,0,0.4)",
              }}
            />
            <p style={{ opacity: 0.7, marginTop: 8 }}>
              📷 Gesture input (camera demo – future scope: hand tracking)
            </p>
          </div>
        )}

        <div style={{ fontSize: 24 }}>
          {"🍎".repeat(Math.min(q.objs || 0, 10))}
        </div>

        {time && <p>⏱️ Time Left: {time}s</p>}
        <p>
          ⭐ Stars: {stars} | ❌ Wrong Attempts: {wrongCount}
        </p>

        <button onClick={() => navigate("/dashboard")}>Open Dashboard</button>
        <button onClick={submit}>Submit</button>
      </div>
    </div>
  );
}
