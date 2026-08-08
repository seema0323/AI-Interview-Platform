import Navbar from "../components/Navbar";

function Home() {
  return (
    <>
      <Navbar />

      <div style={{ padding: "40px" }}>
        <h1>AI Interview Platform</h1>

        <p>
          Practice technical interviews with AI and get instant feedback.
        </p>
      </div>
    </>
  );
}

export default Home;