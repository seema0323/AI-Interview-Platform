import { useLocation, useNavigate } from "react-router-dom";
import Footer from "../components/Footer";
import { motion } from "framer-motion";
import {
    FaCheckCircle,
    FaTimesCircle,
    FaLightbulb,
    FaArrowRight,
    FaHome,
    FaRedo,
    FaChartLine,
} from "react-icons/fa";
import { useEffect } from "react";
function Result() {
    const location = useLocation();
    const navigate = useNavigate();

    const result = location.state?.result;

    console.log("AI RESULT:", result);

    useEffect(() => {
        if (result) {
            localStorage.setItem(
                "lastInterviewResult",
                JSON.stringify(result)
            );
        }
    }, [result]);

    // ------------------------------------------------
    // No Result
    // ------------------------------------------------

    if (!result) {
        return (
            <div
                style={{
                    minHeight: "100vh",
                    background: "#0F172A",
                    color: "white",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    flexDirection: "column",
                }}
            >
                <h1>No Result Found</h1>

                <p style={{ color: "#94A3B8" }}>
                    Please complete an interview first.
                </p>

                <button
                    onClick={() => navigate("/")}
                    style={buttonStyle}
                >
                    <FaHome />
                    Go Home
                </button>
            </div>
        );
    }

    // ------------------------------------------------
    // Safe values
    // ------------------------------------------------

    const answers = result.answers || [];

    const totalQuestions =
        result.totalQuestions || answers.length || 0;

    const answeredQuestions =
        result.answeredQuestions || answers.length;

    const maxScore =
        result.maxScore || totalQuestions * 10;

    const score =
        result.score || 0;

    const percentage =
        result.percentage !== undefined
            ? result.percentage
            : maxScore > 0
                ? Math.round((score / maxScore) * 100)
                : 0;


    // ------------------------------------------------
    // Performance status
    // ------------------------------------------------

    let performance = "";
    let performanceColor = "#F59E0B";

    if (percentage >= 80) {
        performance = "Excellent";
        performanceColor = "#22C55E";
    } else if (percentage >= 50) {
        performance = "Good";
        performanceColor = "#F59E0B";
    } else {
        performance = "Needs Improvement";
        performanceColor = "#EF4444";
    }


    return (
        <>
            <div
                style={{
                    minHeight: "100vh",
                    background: "#0F172A",
                    color: "white",
                    padding: "50px 20px",
                }}
            >
                <div
                    style={{
                        maxWidth: "1100px",
                        margin: "0 auto",
                    }}
                >

                    {/* =====================================
                        HEADER
                    ===================================== */}

                    <motion.div
                        initial={{
                            opacity: 0,
                            y: -40,
                        }}
                        animate={{
                            opacity: 1,
                            y: 0,
                        }}
                        transition={{
                            duration: 0.7,
                        }}
                        style={{
                            textAlign: "center",
                            marginBottom: "40px",
                        }}
                    >
                        <h1
                            style={{
                                color: "#F59E0B",
                                fontSize: "42px",
                                marginBottom: "10px",
                            }}
                        >
                            🎉 Interview Completed
                        </h1>

                        <p
                            style={{
                                color: "#CBD5E1",
                                fontSize: "18px",
                            }}
                        >
                            Here is your AI-powered interview analysis.
                        </p>
                    </motion.div>


                    {/* =====================================
                        SCORE CARDS
                    ===================================== */}

                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns:
                                "repeat(auto-fit,minmax(220px,1fr))",
                            gap: "20px",
                            marginBottom: "35px",
                        }}
                    >

                        {/* Score */}

                        <ScoreCard
                            title="Overall Score"
                            value={`${score}/${maxScore}`}
                            icon={<FaChartLine />}
                        />

                        {/* Percentage */}

                        <ScoreCard
                            title="Performance"
                            value={`${percentage}%`}
                            icon={<FaCheckCircle />}
                        />

                        {/* Questions */}

                        <ScoreCard
                            title="Questions"
                            value={totalQuestions}
                            icon={<FaLightbulb />}
                        />

                        {/* Answered */}

                        <ScoreCard
                            title="Answered"
                            value={answeredQuestions}
                            icon={<FaCheckCircle />}
                        />

                    </div>


                    {/* =====================================
                        PERFORMANCE CARD
                    ===================================== */}

                    <motion.div
                        initial={{
                            opacity: 0,
                            scale: 0.95,
                        }}
                        animate={{
                            opacity: 1,
                            scale: 1,
                        }}
                        transition={{
                            duration: 0.6,
                        }}
                        style={{
                            background: "#1E293B",
                            borderRadius: "20px",
                            padding: "35px",
                            marginBottom: "30px",
                            textAlign: "center",
                        }}
                    >
                        <h2
                            style={{
                                marginBottom: "15px",
                            }}
                        >
                            Overall Performance
                        </h2>

                        <div
                            style={{
                                fontSize: "42px",
                                fontWeight: "bold",
                                color: performanceColor,
                            }}
                        >
                            {performance}
                        </div>

                        <p
                            style={{
                                color: "#CBD5E1",
                                marginTop: "10px",
                            }}
                        >
                            {percentage}% overall performance
                        </p>

                        {/* Progress */}

                        <div
                            style={{
                                maxWidth: "600px",
                                margin: "25px auto 0",
                                height: "12px",
                                background: "#334155",
                                borderRadius: "20px",
                                overflow: "hidden",
                            }}
                        >
                            <motion.div
                                initial={{
                                    width: 0,
                                }}
                                animate={{
                                    width: `${percentage}%`,
                                }}
                                transition={{
                                    duration: 1.2,
                                }}
                                style={{
                                    height: "100%",
                                    background: performanceColor,
                                    borderRadius: "20px",
                                }}
                            />
                        </div>
                    </motion.div>


                    {/* =====================================
                        AI SUMMARY
                    ===================================== */}

                    <motion.div
                        initial={{
                            opacity: 0,
                            y: 30,
                        }}
                        whileInView={{
                            opacity: 1,
                            y: 0,
                        }}
                        viewport={{
                            once: true,
                        }}
                        style={{
                            background: "#1E293B",
                            borderRadius: "20px",
                            padding: "35px",
                            marginBottom: "30px",
                        }}
                    >
                        <h2
                            style={{
                                color: "#F59E0B",
                                marginBottom: "20px",
                            }}
                        >
                            🤖 AI Interview Summary
                        </h2>

                        <p
                            style={{
                                color: "#CBD5E1",
                                lineHeight: "1.8",
                                fontSize: "17px",
                            }}
                        >
                            {result.summary ||
                                "AI summary is not available."}
                        </p>
                    </motion.div>


                    {/* =====================================
                        STRENGTHS / GAPS
                    ===================================== */}

                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns:
                                "repeat(auto-fit,minmax(320px,1fr))",
                            gap: "25px",
                            marginBottom: "30px",
                        }}
                    >

                        {/* Strengths */}

                        <motion.div
                            whileHover={{
                                y: -5,
                            }}
                            style={{
                                background: "#1E293B",
                                padding: "30px",
                                borderRadius: "20px",
                            }}
                        >
                            <h2
                                style={{
                                    color: "#22C55E",
                                }}
                            >
                                💪 Strengths
                            </h2>

                            <ul
                                style={{
                                    marginTop: "20px",
                                    lineHeight: "2",
                                    color: "#CBD5E1",
                                }}
                            >
                                {(result.strengths || []).map(
                                    (item, index) => (
                                        <li key={index}>
                                            {item}
                                        </li>
                                    )
                                )}
                            </ul>
                        </motion.div>


                        {/* Gaps */}

                        <motion.div
                            whileHover={{
                                y: -5,
                            }}
                            style={{
                                background: "#1E293B",
                                padding: "30px",
                                borderRadius: "20px",
                            }}
                        >
                            <h2
                                style={{
                                    color: "#EF4444",
                                }}
                            >
                                📚 Areas to Improve
                            </h2>

                            <ul
                                style={{
                                    marginTop: "20px",
                                    lineHeight: "2",
                                    color: "#CBD5E1",
                                }}
                            >
                                {(result.gaps || []).map(
                                    (item, index) => (
                                        <li key={index}>
                                            {item}
                                        </li>
                                    )
                                )}
                            </ul>
                        </motion.div>
                    </div>


                    {/* =====================================
                        RECOMMENDED TOPICS
                    ===================================== */}

                    <motion.div
                        style={{
                            background: "#1E293B",
                            padding: "30px",
                            borderRadius: "20px",
                            marginBottom: "35px",
                        }}
                    >
                        <h2
                            style={{
                                color: "#F59E0B",
                            }}
                        >
                            🚀 Recommended Next Topics
                        </h2>

                        <div
                            style={{
                                display: "flex",
                                flexWrap: "wrap",
                                gap: "12px",
                                marginTop: "20px",
                            }}
                        >
                            {(result.next || []).map(
                                (item, index) => (
                                    <span
                                        key={index}
                                        style={{
                                            background: "#F59E0B",
                                            color: "#111827",
                                            padding:
                                                "10px 18px",
                                            borderRadius:
                                                "30px",
                                            fontWeight:
                                                "bold",
                                        }}
                                    >
                                        {item}
                                    </span>
                                )
                            )}
                        </div>
                    </motion.div>


                    {/* =====================================
                        INDIVIDUAL AI ANALYSIS
                    ===================================== */}

                    <h2
                        style={{
                            color: "#F59E0B",
                            marginBottom: "25px",
                            fontSize: "30px",
                        }}
                    >
                        🧠 Question-by-Question AI Analysis
                    </h2>


                    {answers.map((item, index) => {

                        const itemScore =
                            item.score ?? 0;

                        const correct =
                            item.isCorrect === true;

                        return (
                            <motion.div
                                key={index}
                                initial={{
                                    opacity: 0,
                                    y: 30,
                                }}
                                whileInView={{
                                    opacity: 1,
                                    y: 0,
                                }}
                                viewport={{
                                    once: true,
                                }}
                                transition={{
                                    duration: 0.5,
                                }}
                                style={{
                                    background: "#1E293B",
                                    borderRadius: "20px",
                                    padding: "30px",
                                    marginBottom: "25px",
                                }}
                            >

                                {/* Question Header */}

                                <div
                                    style={{
                                        display: "flex",
                                        justifyContent:
                                            "space-between",
                                        alignItems:
                                            "center",
                                        gap: "15px",
                                        flexWrap:
                                            "wrap",
                                    }}
                                >
                                    <h3
                                        style={{
                                            color: "#F59E0B",
                                            margin: 0,
                                        }}
                                    >
                                        Question{" "}
                                        {item.questionNo}
                                    </h3>

                                    {/* AI Score */}

                                    <div
                                        style={{
                                            background:
                                                correct
                                                    ? "#14532D"
                                                    : "#7F1D1D",
                                            color:
                                                correct
                                                    ? "#4ADE80"
                                                    : "#FCA5A5",
                                            padding:
                                                "8px 15px",
                                            borderRadius:
                                                "30px",
                                            fontWeight:
                                                "bold",
                                        }}
                                    >
                                        {correct ? (
                                            <>
                                                <FaCheckCircle />{" "}
                                                Correct
                                            </>
                                        ) : (
                                            <>
                                                <FaTimesCircle />{" "}
                                                Needs Improvement
                                            </>
                                        )}
                                    </div>
                                </div>


                                {/* Topic */}

                                <p
                                    style={{
                                        color: "#94A3B8",
                                        marginTop: "8px",
                                    }}
                                >
                                    {item.title}
                                </p>


                                {/* Question */}

                                <div
                                    style={{
                                        background:
                                            "#0F172A",
                                        padding: "20px",
                                        borderRadius:
                                            "12px",
                                        marginTop:
                                            "20px",
                                    }}
                                >
                                    <strong>
                                        Question:
                                    </strong>

                                    <p
                                        style={{
                                            color:
                                                "#CBD5E1",
                                            lineHeight:
                                                "1.7",
                                        }}
                                    >
                                        {item.question}
                                    </p>
                                </div>


                                {/* Candidate Answer */}

                                <div
                                    style={{
                                        marginTop:
                                            "20px",
                                    }}
                                >
                                    <h4
                                        style={{
                                            color:
                                                "#F59E0B",
                                        }}
                                    >
                                        Your Answer
                                    </h4>

                                    <p
                                        style={{
                                            color:
                                                "#CBD5E1",
                                            lineHeight:
                                                "1.7",
                                        }}
                                    >
                                        {item.answer ||
                                            "No answer provided."}
                                    </p>
                                </div>


                                {/* Score */}

                                <div
                                    style={{
                                        marginTop:
                                            "20px",
                                        display: "flex",
                                        alignItems:
                                            "center",
                                        gap: "15px",
                                    }}
                                >
                                    <strong>
                                        AI Score:
                                    </strong>

                                    <span
                                        style={{
                                            color:
                                                "#F59E0B",
                                            fontSize:
                                                "24px",
                                            fontWeight:
                                                "bold",
                                        }}
                                    >
                                        {itemScore}/10
                                    </span>
                                </div>


                                {/* Feedback */}

                                <div
                                    style={{
                                        background:
                                            "#0F172A",
                                        padding: "20px",
                                        borderRadius:
                                            "12px",
                                        marginTop:
                                            "20px",
                                    }}
                                >
                                    <h4
                                        style={{
                                            color:
                                                "#F59E0B",
                                        }}
                                    >
                                        🤖 AI Feedback
                                    </h4>

                                    <p
                                        style={{
                                            color:
                                                "#CBD5E1",
                                            lineHeight:
                                                "1.7",
                                        }}
                                    >
                                        {item.feedback ||
                                            "AI feedback is not available."}
                                    </p>
                                </div>


                                {/* Strengths */}

                                {item.strengths &&
                                    item.strengths.length >
                                    0 && (
                                        <div
                                            style={{
                                                marginTop:
                                                    "20px",
                                            }}
                                        >
                                            <h4
                                                style={{
                                                    color:
                                                        "#22C55E",
                                                }}
                                            >
                                                💪 Answer Strengths
                                            </h4>

                                            <ul
                                                style={{
                                                    color:
                                                        "#CBD5E1",
                                                    lineHeight:
                                                        "1.8",
                                                }}
                                            >
                                                {item.strengths.map(
                                                    (
                                                        strength,
                                                        i
                                                    ) => (
                                                        <li
                                                            key={
                                                                i
                                                            }
                                                        >
                                                            {
                                                                strength
                                                            }
                                                        </li>
                                                    )
                                                )}
                                            </ul>
                                        </div>
                                    )}


                                {/* Weaknesses */}

                                {item.weaknesses &&
                                    item.weaknesses.length >
                                    0 && (
                                        <div
                                            style={{
                                                marginTop:
                                                    "20px",
                                            }}
                                        >
                                            <h4
                                                style={{
                                                    color:
                                                        "#EF4444",
                                                }}
                                            >
                                                📚 What to Improve
                                            </h4>

                                            <ul
                                                style={{
                                                    color:
                                                        "#CBD5E1",
                                                    lineHeight:
                                                        "1.8",
                                                }}
                                            >
                                                {item.weaknesses.map(
                                                    (
                                                        weakness,
                                                        i
                                                    ) => (
                                                        <li
                                                            key={
                                                                i
                                                            }
                                                        >
                                                            {
                                                                weakness
                                                            }
                                                        </li>
                                                    )
                                                )}
                                            </ul>
                                        </div>
                                    )}


                                {/* Ideal Answer */}

                                {item.idealAnswer && (
                                    <div
                                        style={{
                                            background:
                                                "#172554",
                                            padding:
                                                "20px",
                                            borderRadius:
                                                "12px",
                                            marginTop:
                                                "20px",
                                        }}
                                    >
                                        <h4
                                            style={{
                                                color:
                                                    "#60A5FA",
                                            }}
                                        >
                                            <FaLightbulb />{" "}
                                            Ideal Answer
                                        </h4>

                                        <p
                                            style={{
                                                color:
                                                    "#DBEAFE",
                                                lineHeight:
                                                    "1.7",
                                            }}
                                        >
                                            {
                                                item.idealAnswer
                                            }
                                        </p>
                                    </div>
                                )}


                                {/* Recommended Topics */}

                                {item.recommendedTopics &&
                                    item
                                        .recommendedTopics
                                        .length >
                                    0 && (
                                        <div
                                            style={{
                                                marginTop:
                                                    "20px",
                                            }}
                                        >
                                            <h4
                                                style={{
                                                    color:
                                                        "#F59E0B",
                                                }}
                                            >
                                                🚀 Recommended
                                                Topics
                                            </h4>

                                            <div
                                                style={{
                                                    display:
                                                        "flex",
                                                    flexWrap:
                                                        "wrap",
                                                    gap:
                                                        "10px",
                                                    marginTop:
                                                        "10px",
                                                }}
                                            >
                                                {item.recommendedTopics.map(
                                                    (
                                                        topic,
                                                        i
                                                    ) => (
                                                        <span
                                                            key={
                                                                i
                                                            }
                                                            style={{
                                                                background:
                                                                    "#334155",
                                                                color:
                                                                    "#CBD5E1",
                                                                padding:
                                                                    "7px 13px",
                                                                borderRadius:
                                                                    "20px",
                                                            }}
                                                        >
                                                            {
                                                                topic
                                                            }
                                                        </span>
                                                    )
                                                )}
                                            </div>
                                        </div>
                                    )}

                            </motion.div>
                        );
                    })}


                    {/* =====================================
                        BUTTONS
                    ===================================== */}

                    <div
                        style={{
                            display: "flex",
                            justifyContent:
                                "center",
                            gap: "20px",
                            marginTop: "40px",
                            marginBottom: "20px",
                            flexWrap: "wrap",
                        }}
                    >
                        <button
                            onClick={() => navigate("/analytics", { state: { result } })}
                            style={buttonStyle}
                        >
                            <FaChartLine />
                            View Analytics
                        </button>

                        <button
                            onClick={() =>
                                navigate("/")
                            }
                            style={buttonStyle}
                        >
                            <FaHome />
                            Home
                        </button>

                        <button
                            onClick={() =>
                                navigate(
                                    "/interview"
                                )
                            }
                            style={buttonStyle}
                        >
                            <FaRedo />
                            Restart Interview
                        </button>
                    </div>

                </div>
            </div>

            <Footer />
        </>
    );
}


// =====================================================
// SCORE CARD
// =====================================================

function ScoreCard({
    title,
    value,
    icon,
}) {
    return (
        <motion.div
            whileHover={{
                y: -8,
                scale: 1.03,
            }}
            transition={{
                duration: 0.2,
            }}
            style={{
                background: "#1E293B",
                borderRadius: "18px",
                padding: "25px",
                textAlign: "center",
            }}
        >
            <div
                style={{
                    color: "#F59E0B",
                    fontSize: "30px",
                    marginBottom: "12px",
                }}
            >
                {icon}
            </div>

            <h4
                style={{
                    color: "#CBD5E1",
                    margin: 0,
                }}
            >
                {title}
            </h4>

            <h2
                style={{
                    fontSize: "32px",
                    marginTop: "10px",
                    color: "white",
                }}
            >
                {value}
            </h2>
        </motion.div>
    );
}


// =====================================================
// BUTTON STYLE
// =====================================================

const buttonStyle = {
    background: "#F59E0B",
    color: "#111827",
    border: "none",
    padding: "15px 28px",
    borderRadius: "12px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "16px",
    display: "flex",
    alignItems: "center",
    gap: "10px",
};

export default Result;