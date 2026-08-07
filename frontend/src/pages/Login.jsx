import { useState } from "react";
import Navbar from "../components/Navbar";
import Button from "../components/Button";
import { Link } from "react-router-dom";

function Login() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if(email && password){
      alert("Login Successful");
    }
    else{
      alert("Please fill all fields");
    }
  };


  return (
    <>
      <Navbar />

      <div className="form-container">

        <h1>Login</h1>

        <form onSubmit={handleLogin}>

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
          />


          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
          />


          <Button text="Login"/>

        </form>


        <p>
          Don't have account?
          <Link to="/signup">
            Signup
          </Link>
        </p>

      </div>

    </>
  );
}

export default Login;