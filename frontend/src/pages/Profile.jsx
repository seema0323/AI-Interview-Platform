import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import Footer from "../components/Footer";

import {
  FaUserCircle,
  FaEnvelope,
  FaGraduationCap,
  FaLaptopCode,
  FaChartLine,
  FaStar,
  FaCamera,
} from "react-icons/fa";

function Profile() {
  const [profileImage, setProfileImage] = useState(null);
  const [editing, setEditing] = useState(false);

  const [profile, setProfile] = useState({
    name: "Sarah Johnson",
    email: "sarah@example.com",
    role: "AI Engineer",
    experience: "Fresher",
  });

  // Load saved profile
  useEffect(() => {
    const savedProfile = localStorage.getItem("userProfile");

    if (savedProfile) {
      setProfile(JSON.parse(savedProfile));
    }

    const savedImage = localStorage.getItem("profileImage");

    if (savedImage) {
      setProfileImage(savedImage);
    }
  }, []);

  // Profile image
  const handleImageUpload = (e) => {
    const file = e.target.files[0];

    if (file) {
      const imageURL = URL.createObjectURL(file);
      setProfileImage(imageURL);

      localStorage.setItem("profileImage", imageURL);
    }
  };

  // Input change
  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  // Save profile
  const handleSave = () => {
    localStorage.setItem(
      "userProfile",
      JSON.stringify(profile)
    );

    setEditing(false);

    alert("Profile updated successfully!");
  };

  return (
    <>
      <div
        style={{
          minHeight: "100vh",
          background: "#0F172A",
          color: "white",
          padding: "50px 25px",
        }}
      >
        {/* Profile Header */}

        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{
            maxWidth: "1200px",
            margin: "0 auto 50px",
            textAlign: "center",
          }}
        >
          <div
            style={{
              position: "relative",
              width: "180px",
              height: "180px",
              margin: "auto",
            }}
          >
            {profileImage ? (
              <img
                src={profileImage}
                alt="Profile"
                style={{
                  width: "180px",
                  height: "180px",
                  borderRadius: "50%",
                  objectFit: "cover",
                  border: "5px solid #F59E0B",
                  boxShadow:
                    "0 0 35px rgba(245,158,11,.4)",
                }}
              />
            ) : (
              <FaUserCircle
                size={180}
                color="#F59E0B"
              />
            )}

            <label
              htmlFor="upload"
              style={{
                position: "absolute",
                right: "5px",
                bottom: "5px",
                width: "50px",
                height: "50px",
                background: "#F59E0B",
                color: "#111827",
                borderRadius: "50%",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                cursor: "pointer",
                border: "3px solid #0F172A",
              }}
            >
              <FaCamera />

              <input
                id="upload"
                type="file"
                accept="image/*"
                hidden
                onChange={handleImageUpload}
              />
            </label>
          </div>

          {/* NAME */}

          {editing ? (
            <input
              type="text"
              name="name"
              value={profile.name}
              onChange={handleChange}
              style={headerInput}
            />
          ) : (
            <h1
              style={{
                marginTop: "25px",
                fontSize: "42px",
              }}
            >
              {profile.name}
            </h1>
          )}

          {/* ROLE */}

          {editing ? (
            <input
              type="text"
              name="role"
              value={profile.role}
              onChange={handleChange}
              style={headerInput}
            />
          ) : (
            <p
              style={{
                color: "#CBD5E1",
                fontSize: "18px",
              }}
            >
              {profile.role}
            </p>
          )}

          <p
            style={{
              color: "#F59E0B",
              marginTop: "10px",
            }}
          >
            Upload your professional profile picture
          </p>
        </motion.div>

        {/* Main Content */}

        <div
          style={{
            maxWidth: "1200px",
            margin: "auto",
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(380px,1fr))",
            gap: "30px",
          }}
        >
          {/* Personal Information */}

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            style={cardStyle}
          >
            <h2
              style={{
                color: "#F59E0B",
                marginBottom: "30px",
              }}
            >
              Personal Information
            </h2>

            {/* EMAIL */}

            <div style={infoBox}>
              <div style={iconTitle}>
                <FaEnvelope color="#F59E0B" />
                <h3>Email</h3>
              </div>

              {editing ? (
                <input
                  type="email"
                  name="email"
                  value={profile.email}
                  onChange={handleChange}
                  style={inputStyle}
                />
              ) : (
                <p style={infoText}>
                  {profile.email}
                </p>
              )}
            </div>

            {/* ROLE */}

            <div style={infoBox}>
              <div style={iconTitle}>
                <FaGraduationCap color="#F59E0B" />
                <h3>Role</h3>
              </div>

              {editing ? (
                <select
                  name="role"
                  value={profile.role}
                  onChange={handleChange}
                  style={inputStyle}
                >
                  <option value="AI Engineer">
                    AI Engineer
                  </option>
                  <option value="Frontend Developer">
                    Frontend Developer
                  </option>
                  <option value="Backend Developer">
                    Backend Developer
                  </option>
                  <option value="Full Stack Developer">
                    Full Stack Developer
                  </option>
                  <option value="Student">
                    Student
                  </option>
                </select>
              ) : (
                <p style={infoText}>
                  {profile.role}
                </p>
              )}
            </div>

            {/* EXPERIENCE */}

            <div style={infoBox}>
              <div style={iconTitle}>
                <FaLaptopCode color="#F59E0B" />
                <h3>Experience</h3>
              </div>

              {editing ? (
                <select
                  name="experience"
                  value={profile.experience}
                  onChange={handleChange}
                  style={inputStyle}
                >
                  <option value="Fresher">
                    Fresher
                  </option>
                  <option value="1 Year">
                    1 Year
                  </option>
                  <option value="2 Years">
                    2 Years
                  </option>
                  <option value="3+ Years">
                    3+ Years
                  </option>
                </select>
              ) : (
                <p style={infoText}>
                  {profile.experience}
                </p>
              )}
            </div>
          </motion.div>

          {/* Statistics */}

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            style={cardStyle}
          >
            <h2
              style={{
                color: "#F59E0B",
                marginBottom: "30px",
              }}
            >
              Interview Statistics
            </h2>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "20px",
              }}
            >
              <StatCard
                icon={<FaChartLine />}
                title="Interviews"
                value="12"
              />

              <StatCard
                icon={<FaStar />}
                title="AI Rating"
                value="4.9"
              />

              <StatCard
                icon={<FaChartLine />}
                title="Average Score"
                value="92%"
              />

              <StatCard
                icon={<FaGraduationCap />}
                title="Certificates"
                value="8"
              />
            </div>
          </motion.div>
        </div>

        {/* Skills */}

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          style={sectionStyle}
        >
          <h2 style={{ color: "#F59E0B" }}>
            Skills
          </h2>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "15px",
              marginTop: "25px",
            }}
          >
            {[
              "Python",
              "React",
              "Node.js",
              "JavaScript",
              "MongoDB",
              "Express",
              "Git",
              "GitHub",
              "LLM",
              "Prompt Engineering",
              "AI",
              "SQL",
            ].map((skill) => (
              <span
                key={skill}
                style={{
                  background: "#F59E0B",
                  color: "#111827",
                  padding: "10px 18px",
                  borderRadius: "30px",
                  fontWeight: "bold",
                }}
              >
                {skill}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Learning Progress */}

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          style={sectionStyle}
        >
          <h2
            style={{
              color: "#F59E0B",
              marginBottom: "25px",
            }}
          >
            Learning Progress
          </h2>

          <ProgressBar
            title="AI Fundamentals"
            value={90}
          />

          <ProgressBar
            title="React.js"
            value={85}
          />

          <ProgressBar
            title="Node.js"
            value={75}
          />

          <ProgressBar
            title="MongoDB"
            value={70}
          />

          <ProgressBar
            title="DSA"
            value={80}
          />

          {/* EDIT / SAVE BUTTON */}

          <div
            style={{
              textAlign: "center",
              marginTop: "40px",
            }}
          >
            {!editing ? (
              <motion.button
                type="button"
                onClick={() => setEditing(true)}
                whileHover={{
                  scale: 1.05,
                  backgroundColor: "#FBBF24",
                }}
                whileTap={{
                  scale: 0.95,
                }}
                style={buttonStyle}
              >
                ✏️ Edit Profile
              </motion.button>
            ) : (
              <motion.button
                type="button"
                onClick={handleSave}
                whileHover={{
                  scale: 1.05,
                  backgroundColor: "#FBBF24",
                }}
                whileTap={{
                  scale: 0.95,
                }}
                style={buttonStyle}
              >
                💾 Save Changes
              </motion.button>
            )}
          </div>
        </motion.div>
      </div>

      <Footer />
    </>
  );
}

/* ---------------- STYLES ---------------- */

const cardStyle = {
  background: "#1E293B",
  borderRadius: "20px",
  padding: "35px",
  boxShadow: "0 10px 30px rgba(0,0,0,.3)",
};

const sectionStyle = {
  maxWidth: "1200px",
  margin: "35px auto 0",
  background: "#1E293B",
  borderRadius: "20px",
  padding: "35px",
};

const infoBox = {
  marginBottom: "28px",
};

const iconTitle = {
  display: "flex",
  alignItems: "center",
  gap: "12px",
};

const infoText = {
  marginLeft: "36px",
  marginTop: "8px",
  color: "#CBD5E1",
};

const inputStyle = {
  width: "100%",
  boxSizing: "border-box",
  marginTop: "10px",
  padding: "13px",
  background: "#0F172A",
  color: "white",
  border: "1px solid #475569",
  borderRadius: "10px",
  fontSize: "16px",
  outline: "none",
};

const headerInput = {
  display: "block",
  width: "350px",
  maxWidth: "90%",
  margin: "25px auto 10px",
  padding: "12px",
  background: "#1E293B",
  color: "white",
  border: "1px solid #F59E0B",
  borderRadius: "10px",
  fontSize: "20px",
  textAlign: "center",
  outline: "none",
};

const buttonStyle = {
  background: "#F59E0B",
  color: "#111827",
  border: "none",
  padding: "16px 40px",
  borderRadius: "12px",
  cursor: "pointer",
  fontWeight: "bold",
  fontSize: "18px",
};

function StatCard({ icon, title, value }) {
  return (
    <motion.div
      whileHover={{
        y: -8,
        scale: 1.04,
      }}
      style={{
        background: "#0F172A",
        borderRadius: "15px",
        padding: "25px",
        textAlign: "center",
      }}
    >
      <div
        style={{
          color: "#F59E0B",
          fontSize: "30px",
          marginBottom: "15px",
        }}
      >
        {icon}
      </div>

      <h2>{value}</h2>

      <p
        style={{
          color: "#CBD5E1",
        }}
      >
        {title}
      </p>
    </motion.div>
  );
}

function ProgressBar({ title, value }) {
  return (
    <div
      style={{
        marginTop: "25px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "10px",
        }}
      >
        <span>{title}</span>
        <span>{value}%</span>
      </div>

      <div
        style={{
          width: "100%",
          height: "10px",
          background: "#374151",
          borderRadius: "20px",
          overflow: "hidden",
        }}
      >
        <motion.div
          initial={{ width: 0 }}
          whileInView={{
            width: `${value}%`,
          }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          style={{
            height: "100%",
            background: "#F59E0B",
            borderRadius: "20px",
          }}
        />
      </div>
    </div>
  );
}

export default Profile;