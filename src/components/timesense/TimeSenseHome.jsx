import { useState, useEffect } from "react";
import DayPeriod from "./DayPeriod";
import AnalogClock from "./AnalogClock";
import DigitalClock from "./DigitalClock";
import RoutineMapper from "./RoutineMapper";
import TimeGame from "./TimeGame";
import ProgressTracker from "./ProgressTracker";
import ParentMode from "./ParentMode";

export default function TimeSenseHome() {
  const [hour, setHour] = useState(0);
  const [minute, setMinute] = useState(0);

  const [score, setScore] = useState(0);
  const [accuracy, setAccuracy] = useState(0);

  const [isManual, setIsManual] = useState(false);
  const [realTimeEnabled, setRealTimeEnabled] = useState(true);
  const [difficultyLock, setDifficultyLock] = useState(null);
  const [feedbackEnabled, setFeedbackEnabled] = useState(true);

  useEffect(() => {
    if (!realTimeEnabled || isManual) return;

    const updateTime = () => {
      const now = new Date();
      const indiaTime = new Date(
        now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" })
      );
      setHour(indiaTime.getHours());
      setMinute(indiaTime.getMinutes());
    };

    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, [realTimeEnabled, isManual]);

  return (
    <div className="page">
      <div className="glass center">
        <h1>⏰ Time Sense Learning</h1>
        <p>Daily Time & Routine Learning for Autism Kids</p>

        <DayPeriod />

        <AnalogClock
          hour={hour}
          minute={minute}
          setHour={setHour}
          setMinute={setMinute}
          setIsManual={setIsManual}
        />

        <DigitalClock hour={hour} minute={minute} />

        <RoutineMapper />

        <TimeGame
          hour={hour}
          minute={minute}
          score={score}
          setScore={setScore}
          setAccuracy={setAccuracy}
          difficultyLock={difficultyLock}
          feedbackEnabled={feedbackEnabled}
        />

        <ProgressTracker accuracy={accuracy} score={score} />

        <ParentMode
          score={score}
          accuracy={accuracy}
          resetProgress={() => {
            setScore(0);
            setAccuracy(0);
          }}
          setDifficultyLock={setDifficultyLock}
          realTimeEnabled={realTimeEnabled}
          setRealTimeEnabled={setRealTimeEnabled}
          feedbackEnabled={feedbackEnabled}
          setFeedbackEnabled={setFeedbackEnabled}
          resetToCurrentTime={() => {
            const now = new Date();
            const indiaTime = new Date(
              now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" })
            );
            setHour(indiaTime.getHours());
            setMinute(indiaTime.getMinutes());
            setIsManual(false);
          }}
        />
      </div>
    </div>
  );
}