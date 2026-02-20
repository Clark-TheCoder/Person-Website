import "./Experience.css";

function Experience({ education, jobs, kudos }) {
  function displayJobs(jobs) {
    return jobs.map((job) => (
      <div className="experienceCard">
        <div className="experienceTitleDiv">
          <h3 className="title">{job.title}</h3>
          <h3 className="years">
            {job.startDate} - {job.endDate}
          </h3>
        </div>
        <h3 className="organization">{job.company}</h3>
        <div className="experienceContentDiv">
          <p className="description">{job.description}</p>
        </div>
      </div>
    ));
  }

  function displayEducation(education) {
    return education.map((education) => (
      <div className="experienceCard">
        <div className="experienceTitleDiv">
          <h3 className="title">{education.degree}</h3>
          <h3 className="years">
            {education.startDate} - {education.endDate}
          </h3>
        </div>
        <h3 className="organization">{education.school}</h3>
        <div className="experienceContentDiv">
          <p className="description">{education.description}</p>
        </div>
      </div>
    ));
  }

  function displayKudos(kodus) {
    return kudos.map((kudo) => (
      <div className="kudo">
        <img
          className="quotationMark"
          src="/src/assets/images/quotation.png"
          alt='"'
        />
        <p className="quote">{kudo.quote}</p>
        <h4 className="author">
          <img
            className="hyphen"
            src="/src/assets/images/icons/red.png"
            alt="-"
          />
          {kudo.author}
        </h4>
      </div>
    ));
  }

  return (
    <>
      <div className="experienceParentDiv">
        <div className="experienceDiv">
          Career
          {displayJobs(jobs)}
        </div>
        <div className="experienceDiv">
          Education
          {displayEducation(education)}
        </div>
        <div className="kudosDiv">{displayKudos(kudos)}</div>
      </div>
    </>
  );
}
export default Experience;
