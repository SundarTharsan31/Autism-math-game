import { useState, useEffect } from "react";

function TimeGame({
  hour,
  minute,
  score,
  setScore,
  setAccuracy,
  difficultyLock,
  feedbackEnabled
}) {
  const [targetHour, setTargetHour] = useState(1);
  const [targetMinute, setTargetMinute] = useState(0);
  const [targetPeriod, setTargetPeriod] = useState("AM");

  const [level, setLevel] = useState("Easy");
  const [attempts, setAttempts] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [feedback, setFeedback] = useState("");

  // Respect difficulty lock
  useEffect(() => {
    if (difficultyLock) setLevel(difficultyLock);
  }, [difficultyLock]);

  const generateTime = () => {
    setTargetHour(Math.floor(Math.random() * 12) + 1);
    setTargetMinute(Math.floor(Math.random() * 60));
    setTargetPeriod(Math.random() > 0.5 ? "AM" : "PM");
    setFeedback("");
  };

  useEffect(generateTime, [level]);

  useEffect(() => {
    const acc =
      attempts === 0 ? 0 : Math.round((correct / attempts) * 100);
    setAccuracy(acc);
  }, [attempts, correct, setAccuracy]);

  const checkAnswer = () => {
    setAttempts((a) => a + 1);

    const userHour = hour % 12 === 0 ? 12 : hour % 12;
    const userPeriod = hour >= 12 ? "PM" : "AM";

    const correctAnswer =
      userHour === targetHour &&
      (level === "Easy" || minute === targetMinute) &&
      (level !== "Hard" || userPeriod === targetPeriod);

    if (correctAnswer) {
      setCorrect((c) => c + 1);
      setScore(score + 1);
      if (feedbackEnabled) setFeedback("✅ Correct!");
      generateTime();
    } else {
      if (feedbackEnabled) setFeedback("❌ Try again");
    }
  };

  return (
    <div className="card">
      <h2>Time Challenge</h2>
      <p><strong>Level:</strong> {level}</p>

      <p>
        Set the clock to{" "}
        <strong>
          {targetHour}:{String(targetMinute).padStart(2, "0")}{" "}
          {targetPeriod}
        </strong>
      </p>

      <button onClick={checkAnswer}>Check Answer</button>
      {feedback && <p>{feedback}</p>}
    </div>
  );
}

export default TimeGame;
