import { useState } from "react";
import "./Nav.css";

function Nav() {
  const [isOpen, setIsOpen] = useState(false);

  function toggleMenu() {
    setIsOpen((prev) => !prev);
  }

  return (
    <>
      <nav>
        <div className="iconDiv">
          <img src="/src/assets/images/icons/lightgreen.png" alt="" />
        </div>
        <div className="contentDiv">
          <ul className="navList">
            <img
              onClick={toggleMenu}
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
        <div
          onMouseLeave={toggleMenu}
          className={isOpen ? "dropDownNav" : "hidden"}
        >
          <ul>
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
