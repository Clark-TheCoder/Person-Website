import "./Header.css";

function Header({ headerTitle, subSectionText }) {
  return (
    <>
      <div className="headerDiv">
        <h1>{headerTitle}</h1>
        <h3>{subSectionText}</h3>
      </div>
    </>
  );
}

export default Header;
