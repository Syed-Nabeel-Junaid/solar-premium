import PageTransition from "../components/PageTransition";
import AboutHero      from "../components/about/AboutHero";
import Mission        from "../components/about/Mission";
import Story          from "../components/about/Story";
import Timeline       from "../components/about/Timeline";
import Values         from "../components/about/Values";
import AboutCTA       from "../components/about/AboutCTA";

function About() {
  return (
    <PageTransition>
      <main id="main-content">
        <AboutHero />
        <Mission />
        <Story />
        <Timeline />
        <Values />
        <AboutCTA />
      </main>
    </PageTransition>
  );
}

export default About;
