import Header from "../header/Header";
import "./Section.css";

function Section({ id, headerTitle, subSectionText, children }) {
  return (
    <section id={id}>
      <Header
        headerTitle={headerTitle}
        subSectionText={subSectionText}
      ></Header>
      {children}
    </section>
  );
}

export default Section;
