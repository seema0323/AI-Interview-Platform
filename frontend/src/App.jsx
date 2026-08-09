import { BrowserRouter, Routes, Route } from "react-router-dom";
import Interview from "./pages/Interview";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Result from "./pages/Result";
import Navbar from "./components/Navbar";
import Analytics from "./pages/Analytics";
import Skills from "./pages/Skills";

function App() {
  return (
    <BrowserRouter>
     <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/interview" element={<Interview />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/result" element={<Result />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;