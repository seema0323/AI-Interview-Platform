import Navbar from "../components/Navbar";
import Button from "../components/Button";


function Dashboard() {

  const topics = [
    {
      title: "HTML",
      level: "Beginner",
      questions: 25
    },
    {
      title: "CSS",
      level: "Intermediate",
      questions: 30
    },
    {
      title: "JavaScript",
      level: "Advanced",
      questions: 50
    },
    {
      title: "React",
      level: "Intermediate",
      questions: 40
    },
    {
      title: "DSA",
      level: "Advanced",
      questions: 100
    }
  ];


  return (
    <>
      <Navbar />

      <div className="dashboard">

        <h1>
          Welcome to AI Interview Dashboard 🚀
        </h1>


        <p>
          Select your preparation topic and start practicing.
        </p>


        <div className="topic-container">

          {
            topics.map((topic,index)=>(
              
              <div className="topic-card" key={index}>

                <h2>
                  {topic.title}
                </h2>

                <p>
                  Level : {topic.level}
                </p>

                <p>
                  Questions : {topic.questions}
                </p>


                <Button 
                  text="Start Practice"
                  onClick={()=>
                    alert(`Starting ${topic.title} Interview`)
                  }
                />

              </div>

            ))
          }


        </div>

      </div>

    </>
  );
}


export default Dashboard;