import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/hero/Hero";
import About from "@/components/about/About";
import Skills from "@/components/skills/Skills";
import Experience from "@/components/experience/Experience";
import EnterpriseSolutions from "@/components/solutions/EnterpriseSolutions";
import WhyWorkWithMe from "@/components/why-work-with-me/WhyWorkWithMe";
import Services from "@/components/services/Services";
import Contact from "@/components/contact/Contact";
import Footer from "@/components/footer/Footer";
import LoadingScreen from "@/components/loading/LoadingScreen";
export default function Home() {
  return (
    <>
        <LoadingScreen />
      <Navbar />

      <main>
        <Hero />

        <About />

        <Skills />

        <Experience />

       <EnterpriseSolutions />

       <WhyWorkWithMe />
      <Services />
       <Contact />
       <Footer />
      </main>
    </>
  );
}