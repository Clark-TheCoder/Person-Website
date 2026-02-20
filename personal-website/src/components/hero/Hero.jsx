import "./Hero.css";

function Hero() {
  return (
    <>
      <div id="hero" className="heroDiv">
        <div className="introDiv">
          <div className="imageDiv">
            <img src="/src/assets/images/profileImg.png" alt="" />
          </div>
          <div className="nameDiv">
            <img src="/src/assets/images/emmaclark.png" alt="" />
          </div>
        </div>
        <div className="aboutDiv">
          <h1>About Me</h1>
          <p>
            I'm full-stack developer focused on JavaScript and React. I enjoy
            working with RESTful and third-party APIs to move data seamlessly
            between the frontend and backend. After transitioning from
            management to tech in 2023, I’ve been sharpening my skills while
            working as a systems analyst.
          </p>
        </div>
      </div>
    </>
  );
}
export default Hero;
