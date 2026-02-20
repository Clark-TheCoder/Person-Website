import "./Nav.css";
function Nav() {
  return (
    <>
      <nav>
        <div className="iconDiv">
          <img src="/src/assets/images/icons/lightgreen.png" alt="" />
        </div>
        <div className="contentDiv">
          <ul className="navList">
            <img
              className="navMenu"
              src="/src/assets/images/icons/menu.png"
              alt="MENU"
            />
            <li>
              <a href="#hero">Home</a>
            </li>
            <li>
              <a href="#skills">Skills</a>
            </li>
            <li>
              <a href="#projects">Projects</a>
            </li>
            <li>
              <a href="#experience">Experience</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
        </div>
      </nav>
    </>
  );
}
export default Nav;
