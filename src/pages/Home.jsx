import PageTransition  from "../components/PageTransition";
import Hero            from "../components/Hero";
import Features        from "../components/Features";
import Statistics      from "../components/Statistics";
import WhyChooseUs     from "../components/WhyChooseUs";
import SolarExperience from "../components/solar/SolarExperience";
import Testimonials    from "../components/Testimonials";
import FAQ             from "../components/FAQ";
import CTASection      from "../components/CTASection";

function Home() {
  return (
    <PageTransition>
      <main id="main-content">
        <Hero />
        <Features />
        <Statistics />
        <WhyChooseUs />
        <SolarExperience />
        <Testimonials />
        <FAQ />
        <CTASection />
      </main>
    </PageTransition>
  );
}

export default Home;
