import { useEffect, useState } from "react";

function History() {
  const [weeks, setWeeks] = useState([]);

  useEffect(() => {
    const result = [];

    Object.keys(localStorage).forEach((key) => {
      if (key.startsWith("plan-")) {
        const weekKey = key.replace("plan-", "");
        const plan = JSON.parse(localStorage.getItem(key));

        const workoutDays = Object.values(plan).filter(
          (w) => w && w.toLowerCase() !== "rest"
        );

        let completed = 0;

        workoutDays.forEach((_, i) => {
          const date = new Date();
          date.setDate(date.getDate() - date.getDay() + i);
          const dKey = date.toISOString().slice(0, 10);

          if (localStorage.getItem(`done-${dKey}`)) completed++;
        });

        result.push({
          weekKey,
          total: workoutDays.length,
          done: completed,
        });
      }
    });

    setWeeks(result);
  }, []);

  return (
    <div className="page">
      <h2>Workout History</h2>

      {weeks.length === 0 ? (
        <div className="card">
          <p>No workout history yet.</p>
          <p>Create a weekly plan and complete workouts.</p>
        </div>
      ) : (
        weeks.map((w, i) => (
          <div key={i} className="card">
            <h4>Week: {w.weekKey}</h4>
            <p>
  {w.done} / {w.total} workouts completed
</p>

<div className="progress-bar">
  <div
    className="progress-fill"
    style={{ width: `${(w.done / w.total) * 100 || 0}%` }}
  />
</div>

<p className="progress-text">
  {Math.round((w.done / w.total) * 100 || 0)}%
</p>

          </div>
        ))
      )}
    </div>
  );
}

export default History;
