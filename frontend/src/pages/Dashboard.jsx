import { useNavigate } from "react-router-dom";
import {
  FaChartLine,
  FaClipboardList,
  FaStar,
  FaClock,
  FaPlayCircle,
  FaUserGraduate,
} from "react-icons/fa";

import { motion } from "framer-motion";
import Footer from "../components/Footer";

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0F172A",
        color: "white",
        padding: "50px",
      }}
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        style={{
          marginBottom: "40px",
        }}
      >
        <h1
          style={{
            fontSize: "40px",
            marginBottom: "10px",
          }}
        >
          Welcome Back 👋
        </h1>

        <p
          style={{
            color: "#CBD5E1",
            fontSize: "18px",
          }}
        >
          Track your interview performance and continue improving.
        </p>
      </motion.div>

      {/* Statistics */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
          gap: "25px",
        }}
      >
        <StatCard
          icon={<FaClipboardList size={32} color="#F59E0B" />}
          title="Interviews"
          value="12"
        />

        <StatCard
          icon={<FaChartLine size={32} color="#F59E0B" />}
          title="Average Score"
          value="86%"
        />

        <StatCard
          icon={<FaStar size={32} color="#F59E0B" />}
          title="AI Rating"
          value="4.8"
        />

        <StatCard
          icon={<FaClock size={32} color="#F59E0B" />}
          title="Practice Time"
          value="14 hrs"
        />
      </div>

      {/* Progress + Recent */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gap: "30px",
          marginTop: "45px",
        }}
      >
        {/* Progress */}
        <motion.div
          whileHover={{
            scale: 1.05,
            y: -8,
          }}
          transition={{ duration: 0.3 }}
          style={{
            background: "#1E293B",
            borderRadius: "18px",
            padding: "30px",
            cursor: "pointer",
          }}
        >
          <h2 style={{ marginBottom: "25px" }}>
            Interview Progress
          </h2>

          <p style={{ color: "#CBD5E1" }}>
            Overall Progress
          </p>

          <div
            style={{
              width: "100%",
              height: "12px",
              background: "#374151",
              borderRadius: "20px",
              marginTop: "12px",
            }}
          >
            <div
              style={{
                width: "78%",
                height: "100%",
                background: "#F59E0B",
                borderRadius: "20px",
              }}
            ></div>
          </div>

          <h3
            style={{
              marginTop: "35px",
            }}
          >
            Recent Interviews
          </h3>

          <table
            style={{
              width: "100%",
              marginTop: "20px",
              borderCollapse: "collapse",
            }}
          >
            <tbody>
              <TableRow
                title="AI Fundamentals"
                score="5 / 5"
              />

              <TableRow
                title="Python Interview"
                score="4 / 5"
              />

              <TableRow
                title="React Interview"
                score="5 / 5"
              />

              <TableRow
                title="SQL Interview"
                score="4 / 5"
              />
            </tbody>
          </table>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          style={{
            background: "#1E293B",
            borderRadius: "18px",
            padding: "30px",
          }}
        >
          <h2>Quick Actions</h2>

          <motion.button
            whileHover={{ scale: 1.05,
              y:-3,
             }}
            whileTap={{ scale: 0.95, }}
            transition={{duration:0.2,}}
            onClick={() => navigate("/interview")}
            style={buttonStyle}
          >
            <FaPlayCircle />
            Start Interview
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05,
              y:-3,
             }}
            whileTap={{ scale: 0.95 ,}}
            transition={{duration:0.2,}}
            onClick={() => navigate("/profile")}
            style={buttonStyle}
          >
            <FaUserGraduate />

            View Profile
          </motion.button>

          <motion.button
  whileHover={{ scale: 1.05,
    y:-3,
   }}
  whileTap={{ scale: 0.95, }}
  transition={{duration:0.2,}}
            onClick={() => navigate("/result")}
            style={buttonStyle}
          >
            <FaChartLine />

            View Results
          </motion.button>
        </motion.div>
      </div>

    <Footer/>

    </div>
  );
}

const buttonStyle = {
  width: "100%",
  background: "#F59E0B",
  color: "#111827",
  border: "none",
  padding: "16px",
  borderRadius: "12px",
  fontWeight: "bold",
  marginTop: "20px",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  gap: "10px",
  fontSize: "16px",
  cursor: "pointer",
  transition: "0.3s",
};

function StatCard({ icon, title, value }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{
        scale: 1.05,
        y: -10,
        boxShadow: "0 15px 35px rgba(245,158,11,.25)",
      }}
      transition={{ duration: 0.4 }}
      style={{
        background: "#1E293B",
        borderRadius: "18px",
        padding: "30px",
        cursor: "pointer",
      }}
    >
      {icon}

      <h3
        style={{
          marginTop: "20px",
          color: "#CBD5E1",
        }}
      >
        {title}
      </h3>

      <h1
        style={{
          marginTop: "15px",
          color: "#F59E0B",
          fontSize: "38px",
        }}
      >
        {value}
      </h1>
    </motion.div>
  );
}

function TableRow({ title, score }) {
  return (
    <motion.tr
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      whileHover={{
        backgroundColor: "#273449",
      }}
      transition={{ duration: 0.3 }}
      style={{
        borderBottom: "1px solid #374151",
      }}
    >
      <td
        style={{
          padding: "18px 0",
        }}
      >
        {title}
      </td>

      <td
        style={{
          color: "#F59E0B",
          textAlign: "right",
        }}
      >
        {score}
      </td>
    </motion.tr>
  );
}

export default Dashboard;