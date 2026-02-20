import "./Skills.css";
function Skills({ skills }) {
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
