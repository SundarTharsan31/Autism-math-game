function ParentMode({
  score,
  accuracy,
  resetProgress,
  setDifficultyLock,
  realTimeEnabled,
  setRealTimeEnabled,
  feedbackEnabled,
  setFeedbackEnabled,
  setSessionTime,
  resetToCurrentTime
}) {
  return (
    <div className="card">
      <h2>Parent Mode</h2>

      <p>Score: {score} | Accuracy: {accuracy}%</p>

      <button onClick={resetProgress}>Reset Progress</button>

      <h4>Lock Difficulty</h4>
      <button onClick={() => setDifficultyLock("Easy")}>Easy</button>
      <button onClick={() => setDifficultyLock("Medium")}>Medium</button>
      <button onClick={() => setDifficultyLock("Hard")}>Hard</button>
      <button onClick={() => setDifficultyLock(null)}>Unlock</button>

      <h4>Real-Time Clock</h4>
      <button onClick={() => setRealTimeEnabled(!realTimeEnabled)}>
        {realTimeEnabled ? "Disable" : "Enable"}
      </button>

      <h4>Feedback</h4>
      <button onClick={() => setFeedbackEnabled(!feedbackEnabled)}>
        {feedbackEnabled ? "Mute" : "Enable"}
      </button>

      <h4>Learning Session</h4>
      <button onClick={() => setSessionTime(10)}>10 min</button>
      <button onClick={() => setSessionTime(15)}>15 min</button>

      <h4>Reset Time</h4>
      <button onClick={resetToCurrentTime}>Sync to Current Time</button>
    </div>
  );
}

export default ParentMode;
