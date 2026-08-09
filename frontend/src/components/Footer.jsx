import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
    FaRobot,
    FaGithub,
    FaLinkedin,
    FaEnvelope,
    FaArrowUp,
} from "react-icons/fa";

function Footer() {
    const scrollTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    return (
        <motion.footer
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            style={{
                background: "#111827",
                color: "white",
                marginTop: "80px",
                borderTop: "4px solid #F59E0B",
                position: "relative",
            }}
        >
            {/* Top Section */}

            <div
                style={{
                    maxWidth: "1400px",
                    margin: "auto",
                    padding: "70px 70px 40px",
                    display: "grid",
                    gridTemplateColumns: "2fr 1fr 1fr",
                    gap: "60px",
                }}
            >
                {/* Logo */}

                <div>
                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "15px",
                        }}
                    >
                        <motion.div
                            animate={{
                                rotate: [0, 8, -8, 0],
                            }}
                            transition={{
                                repeat: Infinity,
                                duration: 4,
                            }}
                        >
                            <FaRobot
                                size={45}
                                color="#F59E0B"
                            />
                        </motion.div>

                        <h2
                            style={{
                                margin: 0,
                                fontSize: "30px",
                            }}
                        >
                            AI Interview
                        </h2>
                    </div>

                    <p
                        style={{
                            color: "#CBD5E1",
                            marginTop: "25px",
                            lineHeight: "30px",
                            fontSize: "16px",
                            maxWidth: "500px",
                        }}
                    >
                        Practice technical interviews with AI,
                        receive instant feedback, improve your
                        communication skills, and track your
                        interview performance through an intelligent
                        interview platform.
                    </p>
                </div>

                {/* Quick Links */}

                <div>
                    <h3
                        style={{
                            color: "#F59E0B",
                            marginBottom: "25px",
                        }}
                    >
                        Quick Links
                    </h3>

                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "18px",
                        }}
                    >
                        <Link
                            to="/"
                            style={linkStyle}
                        >
                            Home
                        </Link>

                        <Link
                            to="/dashboard"
                            style={linkStyle}
                        >
                            Dashboard
                        </Link>

                        <Link
                            to="/interview"
                            style={linkStyle}
                        >
                            Interview
                        </Link>

                        <Link
                            to="/profile"
                            style={linkStyle}
                        >
                            Profile
                        </Link>

                        <Link
                            to="/login"
                            style={linkStyle}
                        >
                            Login
                        </Link>
                    </div>
                </div>

                {/* Contact */}

                <div>
                    <h3
                        style={{
                            color: "#F59E0B",
                            marginBottom: "25px",
                        }}
                    >
                        Contact
                    </h3>

                    <div
                        style={{
                            display: "flex",
                            flexDirection: "column",
                            gap: "18px",
                            color: "#CBD5E1",
                        }}
                    >
                        <p
                            style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "10px",
                            }}
                        >
                            <FaEnvelope color="#F59E0B" />
                            support@aiinterview.com
                        </p>

                        <div
                            style={{
                                display: "flex",
                                gap: "18px",
                                marginTop: "10px",
                            }}
                        >
                            <motion.a
                                whileHover={{ scale: 1.2, y: -5 }}
                                href="https://github.com"
                                target="_blank"
                                rel="noreferrer"
                                style={socialStyle}
                            >
                                <FaGithub size={22} />
                            </motion.a>

                            <motion.a
                                whileHover={{ scale: 1.2, y: -5 }}
                                href="https://linkedin.com"
                                target="_blank"
                                rel="noreferrer"
                                style={socialStyle}
                            >
                                <FaLinkedin size={22} />
                            </motion.a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom */}

            <div
                style={{
                    borderTop: "1px solid #374151",
                    padding: "25px 70px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: "20px",
                }}
            >
                <p
                    style={{
                        color: "#9CA3AF",
                        margin: 0,
                    }}
                >
                    © 2026 AI Interview Platform • Built with React, Node.js & AI
                </p>

                <motion.button
                    whileHover={{
                        scale: 1.1,
                        rotate: 360,
                    }}
                    transition={{ duration: 0.5 }}
                    onClick={scrollTop}
                    style={{
                        width: "48px",
                        height: "48px",
                        borderRadius: "50%",
                        border: "none",
                        background: "#F59E0B",
                        color: "#111827",
                        cursor: "pointer",
                        fontSize: "18px",
                        boxShadow: "0 10px 25px rgba(245,158,11,.4)",
                    }}
                >
                    <FaArrowUp />
                </motion.button>
            </div>
        </motion.footer>
    );
}

const linkStyle = {
    color: "#CBD5E1",
    textDecoration: "none",
    fontSize: "16px",
    transition: "0.3s",
};

const socialStyle = {
    width: "45px",
    height: "45px",
    borderRadius: "50%",
    background: "#1F2937",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    color: "#F59E0B",
    textDecoration: "none",
};

export default Footer;