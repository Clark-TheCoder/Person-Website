import Section from "./components/section/Section";
import "./App.css";
import Skills from "./components/skills/Skills";
import FeaturedProjects from "./components/featuredProjects/FeaturedProjects";
import Hero from "./components/hero/Hero";
import Nav from "./components/nav/Nav";
import projects from "./data/projects";
import skills from "./data/skills";
import Contact from "./components/contact/Contact";
import Experience from "./components/experience/experience";
import { education, jobs, kudos } from "./data/experience";

function App() {
  return (
    <>
      <Nav></Nav>
      <main className="mainPage">
        <Hero></Hero>
        <Section
          id="skills"
          headerTitle="Skills"
          subSectionText="Passionate about JavaScript and Web Development"
        >
          <Skills skills={skills} />
        </Section>
        <Section
          id="projects"
          headerTitle="Feauted Projects"
          subSectionText="All projects can be found on my GitHub"
        >
          <FeaturedProjects projects={projects} />
        </Section>
        <Section
          id="experience"
          headerTitle="Experience"
          subSectionText="Work that I'm proud of"
        >
          <Experience
            education={education}
            jobs={jobs}
            kudos={kudos}
          ></Experience>
        </Section>
        <Section
          id="contact"
          headerTitle="Contact Me"
          subSectionText="I look forward to hearing from you"
        >
          <Contact></Contact>
        </Section>
      </main>
    </>
  );
}

export default App;
