import "./Header.css";

function Header({ headerTitle, subSectionText }) {
  return (
    <>
      <div className="headerDiv">
        <h1 className="sectionTitle">{headerTitle}</h1>
        <h3 className="sectionSubTitle">{subSectionText}</h3>
      </div>
    </>
  );
}

export default Header;
