function AnalogClock({ hour, minute, setHour, setMinute, setIsManual }) {
  const incHour = () => {
    setIsManual(true);
    setHour((h) => (h + 1) % 24);
  };

  const decHour = () => {
    setIsManual(true);
    setHour((h) => (h - 1 + 24) % 24);
  };

  const incMinute = () => {
    setIsManual(true);
    setMinute((m) => {
      if (m === 59) {
        setHour((h) => (h + 1) % 24);
        return 0;
      }
      return m + 1;
    });
  };

  const decMinute = () => {
    setIsManual(true);
    setMinute((m) => {
      if (m === 0) {
        setHour((h) => (h - 1 + 24) % 24);
        return 59;
      }
      return m - 1;
    });
  };

  return (
    <div>
      <h2>Set the Clock</h2>

      <div style={{ display: "flex", gap: "40px", marginTop: "10px" }}>
        <div>
          <strong>Hour</strong>
          <div>
            <button onClick={incHour}>⬆</button>
            <span style={{ margin: "0 10px" }}>{hour}</span>
            <button onClick={decHour}>⬇</button>
          </div>
        </div>

        <div>
          <strong>Minute</strong>
          <div>
            <button onClick={incMinute}>⬆</button>
            <span style={{ margin: "0 10px" }}>{minute}</span>
            <button onClick={decMinute}>⬇</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AnalogClock;
