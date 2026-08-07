
import Navbar from "../components/Navbar";
function Profile() {

  const user = {
    name: "Seema Yadav",
    role: "Aspiring Software Developer",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "C++",
      "DSA"
    ]
  };


  return (
    <>
      <Navbar />

      <div className="profile-container">

        <h1>
          My Profile 👩‍💻
        </h1>


        <div className="profile-card">

          <h2>
            {user.name}
          </h2>

          <p>
            {user.role}
          </p>


          <h3>
            Skills
          </h3>


          <div className="skills">

            {
              user.skills.map((skill,index)=>(
                <span key={index}>
                  {skill}
                </span>
              ))
            }

          </div>


        </div>


      </div>

    </>
  );
}


export default Profile;