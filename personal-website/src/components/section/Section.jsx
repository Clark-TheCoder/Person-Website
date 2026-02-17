import Header from "../header/Header";
import "./Section.css";

function Section({ headerTitle, subSectionText, children }) {
  return (
    <section>
      <Header
        headerTitle={headerTitle}
        subSectionText={subSectionText}
      ></Header>
      {children}
    </section>
  );
}

export default Section;
