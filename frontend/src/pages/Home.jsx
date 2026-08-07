import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Button from "../components/Button";

function Home() {
  return (
    <>
      <Navbar />

      <section className="hero">
        <div className="hero-content">
          <h1>
            AI Powered Interview Preparation Platform
          </h1>

          <p>
            Practice real interview questions, improve your skills,
            and prepare for your dream job with AI assistance.
          </p>

          <Link to="/dashboard">
            <Button text="Start Interview" />
          </Link>
        </div>
      </section>


      <section className="features">

        <div className="card">
          <h2>💻 Technical Interview</h2>
          <p>
            Practice HTML, CSS, JavaScript, React and DSA questions.
          </p>
        </div>


        <div className="card">
          <h2>🤖 AI Feedback</h2>
          <p>
            Get feedback on your answers and improve your performance.
          </p>
        </div>


        <div className="card">
          <h2>📊 Track Progress</h2>
          <p>
            Monitor your preparation and interview growth.
          </p>
        </div>

      </section>
    </>
  );
}

export default Home;