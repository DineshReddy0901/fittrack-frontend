// function Login() {
//   return (
//     <div style={{ maxWidth: "400px", margin: "100px auto" }}>
//       <h2>Login</h2>

//       <input
//         type="email"
//         placeholder="Email"
//         style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
//       />

//       <input
//         type="password"
//         placeholder="Password"
//         style={{ width: "100%", padding: "10px", marginBottom: "10px" }}
//       />

//       <button style={{ width: "100%", padding: "10px" }}>
//         Login
//       </button>
//     </div>
//   );
// }

// export default Login;
import { useState } from "react";
import { loginUser } from "../services/app";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await loginUser({ email, password });
      setMessage(res.data.message);
      console.log(res.data);
    } catch (err) {
      setMessage(err.response?.data?.detail || "Login failed");
    }
  };

  return (
    <div>
      <h2>Login</h2>

      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <br />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <br />

        <button type="submit">Login</button>
      </form>

      <p>{message}</p>
    </div>
  );
}

export default Login;
