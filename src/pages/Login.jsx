import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

function Login() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  function handleLogin() {

    if (username === "admin" && password === "1234") {

      alert("Login Successful");

      navigate("/");

    }

    else {

      alert("Invalid Username or Password");

    }

  }

  return (

    <div className="payment-container">

      <div className="payment-card">

        <h1>Login Page</h1>

        <br />

        <input
          type="text"
          placeholder="Enter Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <br /><br />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <br /><br />

        <button
          className="button"
          onClick={handleLogin}
        >
          Login
        </button>

      </div>

    </div>

  );

}

export default Login;