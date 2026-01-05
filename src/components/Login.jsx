import { useState, useEffect } from "react";
import "../style/addtask.css";
import Swal from "sweetalert2";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const [userData, setUserData] = useState();
  const navigate = useNavigate();

  useEffect(()=>{
    if (localStorage.getItem("login")){
      navigate("/");
    }
  },[]);


  const handleLogin = async () => {
    let response = await fetch("http://localhost:5000/login", {
      method: "POST",
      body: JSON.stringify(userData),
      headers: {
        "Content-Type": "application/json",
      },
    });
    response = await response.json();
    if (response.success) {
      console.log(response);
      document.cookie = "token=" + response.token;
      localStorage.setItem("login", userData.email);
      window.dispatchEvent(new Event("localStorage-change"));
      navigate("/");
      const userName = response.username;
      Swal.fire({
        title: `Hi! ${userName}`,
        text: "Login Successfully!",
        icon: "success",
      });
    } else {
      Swal.fire({
        title: "404!",
        text: "Invalid Credentials!",
        icon: "warning",
      });
    }
  };

  return (
    <div className="container">
      <h1>Login</h1>

      <label>Email</label>
      <input
        onChange={(e) => setUserData({ ...userData, email: e.target.value })}
        type="text"
        name="email"
        placeholder="Enter your email"
      />

      <label>Password</label>
      <input
        onChange={(e) => setUserData({ ...userData, password: e.target.value })}
        type="password"
        name="password"
        placeholder="Enter your password"
      />

      <button onClick={handleLogin} className="submit">
        Login
      </button>

      <p>
        Don't have an account?{" "}
        <Link className="link" to="/signup">
          Sign Up
        </Link>
      </p>
    </div>
  );
}

export default Login;
