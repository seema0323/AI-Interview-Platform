import { useNavigate } from "react-router-dom";
import {
  FaRobot,
  FaChartLine,
  FaUserGraduate,
  FaArrowRight,
} from "react-icons/fa";
import { motion } from "framer-motion";
import Footer from "../components/Footer";
function Home() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0F172A",
        color: "white",
      }}
    >
      {/* Hero Section */}
      <section
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "80px 80px",
          flexWrap: "wrap",
          gap: "40px",
        }}
      >
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          style={{ flex: 1, minWidth: "350px" }}
        >
          <p
            style={{
              color: "#F59E0B",
              fontWeight: "bold",
              letterSpacing: "2px",
            }}
          >
            AI POWERED INTERVIEW PLATFORM
          </p>

          <h1
            style={{
              fontSize: "58px",
              lineHeight: "70px",
              margin: "20px 0",
            }}
          >
            Crack Your <br />
            Technical Interview
            <span style={{ color: "#F59E0B" }}> with AI</span>
          </h1>

          <p
            style={{
              color: "#CBD5E1",
              fontSize: "18px",
              maxWidth: "600px",
              lineHeight: "30px",
            }}
          >
            Practice AI-generated interview questions, receive instant
            feedback, improve communication, and track your interview
            performance with an intelligent interview assistant.
          </p>

          <button
            onClick={() => navigate("/interview")}
            style={{
              marginTop: "35px",
              background: "#F59E0B",
              color: "#111827",
              border: "none",
              padding: "18px 35px",
              borderRadius: "12px",
              fontSize: "18px",
              fontWeight: "bold",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "12px",
            }}
          >
            Start Interview
            <FaArrowRight />
          </button>
        </motion.div>

        {/* Right */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          style={{
            flex: 1,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: "350px",
              height: "350px",
              background: "#1E293B",
              borderRadius: "50%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              boxShadow: "0 0 40px rgba(245,158,11,.35)",
            }}
          >
            <FaRobot size={170} color="#F59E0B" />
          </div>
        </motion.div>
      </section>

      {/* Features */}
      <section
        style={{
          padding: "20px 80px 80px",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            fontSize: "40px",
            marginBottom: "50px",
          }}
        >
          Why Choose Our AI Interview Platform?
        </h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))",
            gap: "30px",
          }}
        >
          {/* Card */}
          <motion.div
          onClick={() => navigate("/interview")}
            whileHover={{
              scale: 1.05,
              y: -8,
            }}
            transition={{ duration: 0.3 }}
            style={{
              background: "#1E293B",
              padding: "35px",
              borderRadius: "18px",
              cursor: "pointer",
            }}
          >
            <FaRobot size={45} color="#F59E0B" />

            <h3 style={{ marginTop: "20px" }}>
              AI Interviewer
            </h3>

            <p
              style={{
                color: "#CBD5E1",
                marginTop: "12px",
                lineHeight: "28px",
              }}
            >
              Practice with an AI interviewer that asks technical
              questions based on your learning curriculum.
            </p>
          </motion.div>

          {/* Card */}
          <motion.div
           onClick={() => navigate("/analytics")}
            whileHover={{
              scale: 1.05,
              y: -8,
            }}
            transition={{ duration: 0.3 }}
            style={{
              background: "#1E293B",
              padding: "35px",
              borderRadius: "18px",
              cursor: "pointer",
            }}
          >
            <FaChartLine size={45} color="#F59E0B" />

            <h3 style={{ marginTop: "20px" }}>
              Performance Analytics
            </h3>

            <p
              style={{
                color: "#CBD5E1",
                marginTop: "12px",
                lineHeight: "28px",
              }}
            >
              View interview scores, strengths, weaknesses and
              recommendations after every interview.
            </p>
          </motion.div>

          {/* Card */}
          <motion.div
           onClick={() => navigate("/skills")}
            whileHover={{
              scale: 1.05,
              y: -8,
            }}
            transition={{ duration: 0.3 }}
            style={{
              background: "#1E293B",
              padding: "35px",
              borderRadius: "18px",
              cursor: "pointer",
            }}
          >
            <FaUserGraduate size={45} color="#F59E0B" />

            <h3 style={{ marginTop: "20px" }}>
              Skill Improvement
            </h3>

            <p
              style={{
                color: "#CBD5E1",
                marginTop: "12px",
                lineHeight: "28px",
              }}
            >
              Learn continuously with AI-generated feedback and
              personalized recommendations after every session.
            </p>
          </motion.div>
        </div>
      </section >
        
        <Footer/>
    </div>
  );
}

export default Home;