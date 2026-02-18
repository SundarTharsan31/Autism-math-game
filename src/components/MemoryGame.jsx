import { useState } from "react";
import { useNavigate } from "react-router-dom";

const cardsData = [
  { id: 1, type: "num", value: "1" },
  { id: 2, type: "obj", value: "🍎" },
  { id: 3, type: "num", value: "2" },
  { id: 4, type: "obj", value: "🍎🍎" },
  { id: 5, type: "num", value: "3" },
  { id: 6, type: "obj", value: "🍎🍎🍎" },
  { id: 7, type: "num", value: "4" },
  { id: 8, type: "obj", value: "🍎🍎🍎🍎" },
];

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

export default function MemoryGame() {
  const navigate = useNavigate();
  const [cards] = useState(shuffle(cardsData));
  const [selected, setSelected] = useState([]);
  const [matched, setMatched] = useState([]);
  const [stars, setStars] = useState(0);

  const checkMatch = (a, b) => {
    if (a.type !== b.type) {
      if (
        (a.value === "1" && b.value === "🍎") ||
        (a.value === "2" && b.value === "🍎🍎") ||
        (a.value === "3" && b.value === "🍎🍎🍎") ||
        (a.value === "4" && b.value === "🍎🍎🍎🍎")
      ) {
        return true;
      }
    }
    return false;
  };

  const handleClick = (card) => {
    if (selected.length === 2 || matched.includes(card.id)) return;

    const newSelected = [...selected, card];
    setSelected(newSelected);

    if (newSelected.length === 2) {
      const [a, b] = newSelected;
      if (checkMatch(a, b)) {
        setMatched([...matched, a.id, b.id]);
        setStars((s) => s + 1);
      }
      setTimeout(() => setSelected([]), 800);
    }
  };

  return (
    <div className="page">
      <div className="glass center">
      <h2>🧠 Memory Booster Game</h2>
      <p>Match the number with the correct number of objects</p>
      <p>⭐ Stars: {stars}</p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 80px)",
          gap: 10,
          justifyContent: "center",
        }}
      >
        {cards.map((card) => {
          const isOpen =
            selected.find((c) => c.id === card.id) ||
            matched.includes(card.id);

          return (
            <div
              key={card.id}
              onClick={() => handleClick(card)}
              style={{
                width: 80,
                height: 80,
                border: "1px solid #333",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 24,
                cursor: "pointer",
                background: "#f0f0f0",
              }}
            >
              {isOpen ? card.value : "❓"}
            </div>
          );
        })}
      </div>

      <br />
      <button onClick={() => navigate("/")}>Back to Home</button>
      </div>
    </div>
  );
}
