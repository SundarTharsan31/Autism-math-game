function ProgressTracker({ accuracy, score }) {
  return (
    <div className="card">
      <h2>Learning Progress</h2>
      <p>Score: {score}</p>
      <p>Accuracy: {accuracy}%</p>

      <div style={{ height: "16px", background: "#ddd", borderRadius: "8px" }}>
        <div
          style={{
            height: "100%",
            width: `${accuracy}%`,
            background: "#6edc8c",
            borderRadius: "8px"
          }}
        ></div>
      </div>
    </div>
  );
}

export default ProgressTracker;
