import { useRef, useState, useEffect } from "react";
import Header from "../header/Header";
import "./Section.css";

function Section({ id, headerTitle, subSectionText, children }) {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true); // triggers once
          observer.unobserve(entry.target); // stop watching (performance)
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id={id}
      ref={sectionRef}
      className={`section ${visible ? "show" : ""}`}
    >
      <Header headerTitle={headerTitle} subSectionText={subSectionText} />
      {children}
    </section>
  );
}

export default Section;
