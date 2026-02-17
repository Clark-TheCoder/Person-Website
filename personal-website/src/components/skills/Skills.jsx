import "./Skills.css";
function Skills() {
  let skills = [
    "JavaScript",
    "React",
    "HTML",
    "CSS",
    "Node.js",
    "Express",
    "SQL",
  ];

  function displaySkills(skills) {
    return skills.map((skill) => {
      return (
        <div key={skill} className="skillsCard">
          {skill}
        </div>
      );
    });
  }

  return (
    <>
      <div className="skillsDiv">{displaySkills(skills)}</div>
    </>
  );
}

export default Skills;
