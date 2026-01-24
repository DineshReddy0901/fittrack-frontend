import { useState, useEffect } from "react";

function Profile() {
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    goal: "Bulk",
    weight: "",
    targetWeight: "",
  });

  useEffect(() => {
    const saved = localStorage.getItem("profile");
    if (saved) setProfile(JSON.parse(saved));
  }, []);

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const saveProfile = () => {
    localStorage.setItem("profile", JSON.stringify(profile));
    alert("Profile saved");
  };

  return (
    <div className="page">
      <h2>Profile</h2>

      <div className="card">
        <label>Name</label>
        <input name="name" value={profile.name} onChange={handleChange} />

        <label>Email</label>
        <input name="email" value={profile.email} onChange={handleChange} />

        <label>Goal</label>
        <select name="goal" value={profile.goal} onChange={handleChange}>
          <option value="Bulk">Bulk</option>
          <option value="Cut">Cut</option>
          <option value="Maintain">Maintain</option>
        </select>

        <label>Current Weight (kg)</label>
        <input
          name="weight"
          value={profile.weight}
          onChange={handleChange}
        />

        <label>Target Weight (kg)</label>
        <input
          name="targetWeight"
          value={profile.targetWeight}
          onChange={handleChange}
        />

        <button onClick={saveProfile}>Save</button>
      </div>
    </div>
  );
}

export default Profile;



