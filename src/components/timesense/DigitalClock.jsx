function DigitalClock({ hour, minute }) {
  const period = hour >= 12 ? "PM" : "AM";
  const displayHour = hour % 12 === 0 ? 12 : hour % 12;

  return (
    <div className="digital">
      {String(displayHour).padStart(2, "0")}:
      {String(minute).padStart(2, "0")} {period}
    </div>
  );
}

export default DigitalClock;
