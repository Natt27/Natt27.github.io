import ScrollToTop from "react-scroll-to-top";

import Navbar from "./ui/NavBar";
import About from "./ui/About";
import Stat from "./ui/Stat";
import TechStack from "./ui/TechStack";
import Education from "./ui/Education";
import Experience from "./ui/Experience";
import Contact from "./ui/Contact";
import Footer from "./ui/Footer";
import Hero from "./ui/Hero";
import Projects from "./ui/Projects";

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Stat />
      <About />
      <TechStack />
      <Education />
      <Projects />
      <Experience />
      <Contact />
      <Footer />

      <ScrollToTop
        smooth
        svgPath="M12.65 11.24 8.46 7.05l-4.19 4.19-1.52-1.53L8.46 4l5.71 5.71-1.52 1.53z"
        viewBox="0 0 16 16"
        color="#07b6d5"
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: "#1a212d",
          borderRadius: "50%",
        }}
      />
    </div>
  );
}

export default App;

// function Testimonial()
// May change project() with 'Sagar's' template
