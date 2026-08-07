import { useState } from "react";
import Navbar from "../components/Navbar";
import Button from "../components/Button";
import { Link } from "react-router-dom";

function Signup() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");


  const handleSignup = (e) => {
    e.preventDefault();

    if(name && email && password){
      alert("Account Created Successfully");
    }
    else{
      alert("Please fill all fields");
    }
  };


  return (
    <>
      <Navbar />

      <div className="form-container">

        <h1>Create Account</h1>

        <form onSubmit={handleSignup}>

          <input
            type="text"
            placeholder="Enter Name"
            value={name}
            onChange={(e)=>setName(e.target.value)}
          />


          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e)=>setEmail(e.target.value)}
          />


          <input
            type="password"
            placeholder="Create Password"
            value={password}
            onChange={(e)=>setPassword(e.target.value)}
          />


          <Button text="Signup"/>

        </form>


        <p>
          Already have account?
          <Link to="/login">
            Login
          </Link>
        </p>


      </div>
    </>
  );
}

export default Signup;