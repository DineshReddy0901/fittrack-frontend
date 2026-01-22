import { useState, useEffect } from "react";

function getWeekKey() {
  const now = new Date();
  const firstDay = new Date(now.setDate(now.getDate() - now.getDay()));
  return firstDay.toISOString().slice(0, 10);
}

function Schedule() {
  const weekKey = getWeekKey();

  const emptyPlan = {
    monday: "",
    tuesday: "",
    wednesday: "",
    thursday: "",
    friday: "",
    saturday: "",
    sunday: "",
  };

  const [plan, setPlan] = useState(emptyPlan);

  useEffect(() => {
    const saved = localStorage.getItem(`plan-${weekKey}`);
    if (saved) setPlan(JSON.parse(saved));
  }, [weekKey]);

  const handleChange = (day, value) => {
    setPlan({ ...plan, [day]: value });
  };

  const savePlan = () => {
    localStorage.setItem(`plan-${weekKey}`, JSON.stringify(plan));
    alert("Weekly plan saved ✅");
  };

  return (
    <div className="dashboard">
      <h2>Weekly Workout Plan</h2>
      <p>Week starting: {weekKey}</p>

      <div className="cards">
        {Object.keys(plan).map((day) => (
          <div className="card" key={day}>
            <h4>{day.toUpperCase()}</h4>
            <input
              type="text"
              placeholder="Enter workout (e.g. Chest + Triceps)"
              value={plan[day]}
              onChange={(e) => handleChange(day, e.target.value)}
            />
          </div>
        ))}
      </div>

      <button onClick={savePlan} style={{ marginTop: "20px" }}>
        Save Weekly Plan
      </button>
    </div>
  );
}

export default Schedule;
