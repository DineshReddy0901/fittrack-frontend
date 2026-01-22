function History() {
  const keys = Object.keys(localStorage).filter((k) =>
    k.startsWith("plan-")
  );

  return (
    <div className="dashboard">
      <h2>Workout History</h2>

      {keys.map((key) => {
        const plan = JSON.parse(localStorage.getItem(key));
        return (
          <div className="card" key={key}>
            <h4>{key.replace("plan-", "Week ")}</h4>
            {Object.entries(plan).map(([day, workout]) => (
              <p key={day}>
                <strong>{day}:</strong> {workout || "—"}
              </p>
            ))}
          </div>
        );
      })}
    </div>
  );
}

export default History;
