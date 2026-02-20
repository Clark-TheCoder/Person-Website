import "./FeaturedProjects.css";
function FeaturedProjects({ projects }) {
  function createProjectDivs(projects) {
    return projects.map((el) => (
      <>
        <div className="projectDiv">
          <div className="imageContainer">
            <img src={el.image} alt={el.title} />
          </div>
          <div className="contentContainer">
            <div className="headerDiv">
              <h2>{el.title}</h2>
              <h4>{el.subtitle}</h4>
            </div>
            <div className="contentDiv">
              <div className="list">
                <h3>Highlights</h3>
                <ul className="featuredList">
                  {el.highlights.map((el) => {
                    return <li>{el}</li>;
                  })}
                </ul>
              </div>
              <div className="list">
                <h3>Stack</h3>
                <ul className="featuredList">
                  {el.stack.map((el) => {
                    return <li>{el}</li>;
                  })}
                </ul>
              </div>
            </div>
            <div className="buttonDiv">
              <a href={el.github}>View GitHub</a>
            </div>
          </div>
        </div>
      </>
    ));
  }
  return (
    <>
      <div>{createProjectDivs(projects)}</div>
    </>
  );
}

export default FeaturedProjects;
