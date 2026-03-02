import { useState, useEffect } from "react";

function RoutineMapper() {
  const [selected, setSelected] = useState("");
  const [currentMinutes, setCurrentMinutes] = useState(0);

  // Update current Indian time every minute
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const indiaTime = new Date(
        now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" })
      );

      const minutes =
        indiaTime.getHours() * 60 + indiaTime.getMinutes();

      setCurrentMinutes(minutes);

      // Auto select time period based on current time
      if (minutes >= 300 && minutes < 720) setSelected("Morning");        // 5 AM – 12 PM
      else if (minutes >= 720 && minutes < 1020) setSelected("Afternoon"); // 12 PM – 5 PM
      else if (minutes >= 1020 && minutes < 1200) setSelected("Evening");  // 5 PM – 8 PM
      else setSelected("Night");                                           // Night
    };

    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  const schedule = {
    Morning: [
      { task: "Wake Up", time: "6:00 AM" },
      { task: "Brush Teeth", time: "6:30 AM" },
      { task: "Yoga", time: "7:00 AM" },
      { task: "Breakfast", time: "8:00 AM" },
      { task: "Go to School", time: "9:00 AM" }
    ],
    Afternoon: [
      { task: "Learn in School", time: "12:00 PM" },
      { task: "Lunch", time: "1:00 PM" },
      { task: "Play", time: "4:00 PM" }
    ],
    Evening: [
      { task: "Snacks", time: "5:30 PM" },
      { task: "Relax", time: "6:30 PM" },
      { task: "Homework", time: "7:30 PM" }
    ],
    Night: [
      { task: "Dinner", time: "8:30 PM" },
      { task: "Sleep", time: "10:00 PM" }
    ]
  };

  const timeToMinutes = (timeStr) => {
    const [time, period] = timeStr.split(" ");
    let [h, m] = time.split(":").map(Number);

    if (period === "PM" && h !== 12) h += 12;
    if (period === "AM" && h === 12) h = 0;

    return h * 60 + m;
  };

  const isCurrentTask = (index, list) => {
    const start = timeToMinutes(list[index].time);
    const end =
      index + 1 < list.length
        ? timeToMinutes(list[index + 1].time)
        : start + 120;

    return currentMinutes >= start && currentMinutes < end;
  };

  return (
    <div className="card">
      <h2>Scheduled Works</h2>

      <div className="grid">
        {Object.keys(schedule).map((period) => (
          <div
            key={period}
            className="box"
            onClick={() =>
              setSelected(selected === period ? "" : period)
            }
          >
            {period}
          </div>
        ))}
      </div>

      {selected && (
        <div style={{ marginTop: "15px" }}>
          <h3>{selected} Schedule</h3>
          <ul>
            {schedule[selected].map((item, index, list) => (
              <li
                key={index}
                style={{
                  background: isCurrentTask(index, list)
                    ? "#d1f7d6"
                    : "transparent",
                  padding: "6px",
                  borderRadius: "8px"
                }}
              >
                <strong>{item.time}</strong> – {item.task}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default RoutineMapper;
