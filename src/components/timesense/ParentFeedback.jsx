import { useState } from "react";
import "./index.css";

function ParentFeedback() {
  const [name, setName] = useState("");
  const [childAge, setChildAge] = useState("");
  const [difficulty, setDifficulty] = useState("Easy");
  const [improvement, setImprovement] = useState("");
  const [features, setFeatures] = useState({
    clock: false,
    routine: false,
    game: false
  });
  const [comments, setComments] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleFeatureChange = (e) => {
    const { name, checked } = e.target;
    setFeatures({ ...features, [name]: checked });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="app">
      <h1>Parent Feedback – TimeSense</h1>
      <p className="subtitle">
        Help us improve the TimeSense learning experience for your child
      </p>

      <div className="card">
        {!submitted ? (
          <form onSubmit={handleSubmit}>
            {/* Parent Name */}
            <div>
              <label>Parent Name</label><br />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            {/* Child Age */}
            <div style={{ marginTop: "10px" }}>
              <label>Child Age</label><br />
              <input
                type="number"
                value={childAge}
                onChange={(e) => setChildAge(e.target.value)}
                required
              />
            </div>

            {/* Difficulty Level */}
            <div style={{ marginTop: "10px" }}>
              <label>Preferred Difficulty Level</label><br />
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
              >
                <option>Easy</option>
                <option>Medium</option>
                <option>Hard</option>
              </select>
            </div>

            {/* Improvement Radio */}
            <div style={{ marginTop: "10px" }}>
              <label>Did your child improve in understanding time?</label><br />
              <label>
                <input
                  type="radio"
                  name="improve"
                  value="Yes"
                  onChange={(e) => setImprovement(e.target.value)}
                  required
                />{" "}
                Yes
              </label>{" "}
              <label>
                <input
                  type="radio"
                  name="improve"
                  value="No"
                  onChange={(e) => setImprovement(e.target.value)}
                />{" "}
                No
              </label>
            </div>

            {/* Features Used */}
            <div style={{ marginTop: "10px" }}>
              <label>Which features did your child use?</label><br />
              <label>
                <input
                  type="checkbox"
                  name="clock"
                  checked={features.clock}
                  onChange={handleFeatureChange}
                />{" "}
                Clock Learning
              </label>{" "}
              <label>
                <input
                  type="checkbox"
                  name="routine"
                  checked={features.routine}
                  onChange={handleFeatureChange}
                />{" "}
                Routine Mapping
              </label>{" "}
              <label>
                <input
                  type="checkbox"
                  name="game"
                  checked={features.game}
                  onChange={handleFeatureChange}
                />{" "}
                Time Challenge Game
              </label>
            </div>

            {/* Additional Comments */}
            <div style={{ marginTop: "10px" }}>
              <label>Additional Comments</label><br />
              <textarea
                value={comments}
                onChange={(e) => setComments(e.target.value)}
                rows="3"
              />
            </div>

            <button style={{ marginTop: "15px" }} type="submit">
              Submit Feedback
            </button>
          </form>
        ) : (
          <div>
            <h3>Thank you for your feedback! 🙏</h3>
            <p><strong>Parent:</strong> {name}</p>
            <p><strong>Child Age:</strong> {childAge}</p>
            <p><strong>Preferred Difficulty:</strong> {difficulty}</p>
            <p><strong>Improved:</strong> {improvement}</p>
            <p>
              <strong>Features Used:</strong>{" "}
              {Object.entries(features)
                .filter(([_, v]) => v)
                .map(([k]) => k)
                .join(", ") || "None"}
            </p>
            <p><strong>Comments:</strong> {comments || "No comments"}</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default ParentFeedback;
