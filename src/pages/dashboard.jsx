import { useEffect, useState } from "react";

function getWeekKey() {
  const now = new Date();
  const firstDay = new Date(now.setDate(now.getDate() - now.getDay()));
  return firstDay.toISOString().slice(0, 10);
}

function getTodayKey() {
  return new Date().toISOString().slice(0, 10);
}
function getYesterdayKey() {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().slice(0, 10);
}

function Dashboard() {
  const [todayWorkout, setTodayWorkout] = useState("");
  const [completed, setCompleted] = useState(false);
  const [streak, setStreak] = useState(0);
  const [weekProgress, setWeekProgress] = useState({ total: 0, done: 0 });

  useEffect(() => {
    const weekKey = getWeekKey();
    const todayKey = getTodayKey();
    const yesterdayKey = getYesterdayKey();
    const doneYesterday = localStorage.getItem(`done-${yesterdayKey}`);
    

if (!doneYesterday && todayWorkout !== "Rest Day") {
  localStorage.setItem("streak", 0);
  setStreak(0);
}


    // Load weekly plan
   // Load weekly plan
const savedPlan = localStorage.getItem(`plan-${weekKey}`);
if (savedPlan) {
  const plan = JSON.parse(savedPlan);

  // Today workout
  const dayName = new Date().toLocaleDateString("en-US", {
    weekday: "long",
  }).toLowerCase();

  setTodayWorkout(plan[dayName] || "Rest Day");

  // ✅ WEEKLY PROGRESS CALCULATION (ADD THIS PART)
  const workoutDays = Object.values(plan).filter(
    (w) => w && w.toLowerCase() !== "rest"
  );

  let completed = 0;
  <div className="card">
  <h4>Weekly Progress</h4>

  {weekProgress.total === 0 ? (
    <p className="muted">Create a weekly plan to track progress</p>
  ) : (
    <>
      <p>
        {weekProgress.done} / {weekProgress.total} days
      </p>

      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{
            width: `${(weekProgress.done / weekProgress.total) * 100}%`
          }}
        />
      </div>
    </>
  )}
</div>


  setWeekProgress({
    total: workoutDays.length,
    done: completed,
  });
}

    

    // Load completion status
    const doneToday = localStorage.getItem(`done-${todayKey}`);
    if (doneToday) setCompleted(true);

    // Load streak
    const savedStreak = localStorage.getItem("streak");
    if (savedStreak) setStreak(Number(savedStreak));
  }, []);

  const markDone = () => {
    const todayKey = getTodayKey();

    if (completed) return;

    localStorage.setItem(`done-${todayKey}`, "true");

    const newStreak = streak + 1;
    localStorage.setItem("streak", newStreak);

    setCompleted(true);
    setStreak(newStreak);
  };

  return (
    <div className="dashboard">
      <h3>Today’s Workout</h3>

      <div className="card">
        <h4>{todayWorkout || "No plan for today"}</h4>

        {todayWorkout !== "Rest Day" && (
          <button onClick={markDone} disabled={completed}>
            {completed ? "Completed ✅" : "Mark as Done"}
          </button>
        )}
      </div>
     <h3>Weekly Progress</h3>

{weekProgress.total === 0 ? (
  <p className="muted">Create a weekly plan to track progress</p>
) : (
  <>
    <p>
      {weekProgress.done} / {weekProgress.total} days
    </p>

    <div className="progress-bar">
      <div
        className="progress-fill"
        style={{
          width: `${(weekProgress.done / weekProgress.total) * 100}%`
        }}
      />
    </div>
  </>
)}

      <div className="card" style={{ marginTop: "20px" }}>
        <h4>🔥 Current Streak</h4>
        <p>{streak} days</p>
      </div>
    </div>
  );
}

export default Dashboard;
