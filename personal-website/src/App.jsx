import Section from "./components/section/Section";
import "./App.css";
import Skills from "./components/skills/Skills";
import FeaturedProjects from "./components/featuredProjects/FeaturedProjects";
import Hero from "./components/hero/Hero";
import Nav from "./components/nav/Nav";
import projects from "./data/projects";

function App() {
  return (
    <>
      <Nav></Nav>
      <main className="mainPage">
        <Hero></Hero>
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
          <FeaturedProjects projects={projects} />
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
