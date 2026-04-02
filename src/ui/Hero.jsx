import { Cursor, useTypewriter } from "react-simple-typewriter";
import { LuGithub, LuLinkedin, LuMail, LuArrowDown } from "react-icons/lu";
import heroBg from "/hero-bg.jpg";

function Hero() {
  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };
  const [text] = useTypewriter({
    words: ["Full Stack Software Engineer", "Designer", "MIS Engineer"],
    loop: {},
    typeSpeed: 200,
    backSpeed: 100,
    backDelay: 1000,
  });

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 z-0">
        <img
          src={heroBg}
          alt="Hero Background"
          className="h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-background to-secondary opacity-90"></div>
      </div>

      <div className="animate-fade-in container relative z-10 mx-auto px-4 text-center md:py-28 lg:py-0">
        <h1 className="mb-6 bg-gradient-to-r from-primary to-secondary bg-clip-text text-5xl font-bold text-transparent md:text-7xl">
          Natan Getachew
        </h1>

        <p className="mb-4 text-xl text-muted-foreground md:text-2xl">
          {text}
          <Cursor />
        </p>
        <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground">
          Building innovative solutions with modern technologies. Passionate
          about clean code & exceptional user experiences.
        </p>

        <div className="mb-12 flex flex-wrap justify-center gap-4">
          <button
            onClick={() => scrollToSection("projects")}
            className="rounded-md bg-primary px-6 py-3 font-medium text-primary-foreground shadow-lg transition-all hover:bg-primary/90 hover:shadow-primary/50"
          >
            View My Work
          </button>
          <button
            onClick={() => scrollToSection("contact")}
            className="rounded-md border border-primary px-6 py-3 font-medium text-foreground transition-all hover:bg-primary/10"
          >
            Get In Touch
          </button>
        </div>

        <div className="mb-12 flex justify-center gap-4">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-card-border p-3 text-foreground transition-all hover:border-primary hover:bg-primary/10"
          >
            <LuGithub className="h-6 w-6" />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-card-border p-3 text-foreground transition-all hover:border-primary hover:bg-primary/10"
          >
            <LuLinkedin className="h-6 w-6" />
          </a>
          <a
            href="mailto:contact@example.com"
            className="rounded-full border border-card-border p-3 text-foreground transition-all hover:border-primary hover:bg-primary/10"
          >
            <LuMail className="h-6 w-6" />
          </a>
        </div>

        <button
          onClick={() => scrollToSection("about")}
          className="animate-bounce"
        >
          <LuArrowDown className="h-8 w-8 text-primary" />
        </button>
      </div>
    </section>
  );
}

export default Hero;
