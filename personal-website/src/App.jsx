import Section from "./components/section/Section";
import "./App.css";
import Skills from "./components/skills/Skills";
import FeaturedProjects from "./components/featuredProjects/FeaturedProjects";

function App() {
  return (
    <>
      <main className="mainPage">
        <Section headerTitle="About" subSectionText="Get to know me"></Section>
        <Section
          headerTitle="Skills"
          subSectionText="Passionate about JavaScript and Web Development"
        >
          <Skills />
        </Section>
        <Section
          headerTitle="Feauted Projects"
          subSectionText="All projects can be found on my GitHub"
        >
          <FeaturedProjects />
        </Section>
        <Section
          headerTitle="Experience"
          subSectionText="Work that I'm proud of"
        ></Section>
        <Section
          headerTitle="Contact Me"
          subSectionText="I look forward to hearing from you"
        ></Section>
      </main>
    </>
  );
}

export default App;
