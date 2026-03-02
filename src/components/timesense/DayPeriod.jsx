import { useState } from "react";

function DayPeriod() {
  const [selected, setSelected] = useState("");

  const activities = {
    Morning: ["Wake Up", "Brush Teeth", "Yoga" ,"Breakfast" , "Go to School"],
    Afternoon: ["Learn in School", "Lunch", "Play"],
    Evening: ["Snacks", "Relax", "Homework"],
    Night: ["Dinner", "Sleep"]
  };

  const handleClick = (period) => {
    if (selected === period) {
      setSelected("");
    } else {
      setSelected(period);
    }
  };

  return (
    <div className="card">
      <h2>Select the Time of Day</h2>

      <div className="grid">
        {Object.keys(activities).map((period) => (
          <div
            key={period}
            className="box"
            onClick={() => handleClick(period)}
          >
            {period}
          </div>
        ))}
      </div>

      {selected && (
        <div style={{ marginTop: "15px" }}>
          <h3>{selected} Activities</h3>
          <ul>
            {activities[selected].map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default DayPeriod;
