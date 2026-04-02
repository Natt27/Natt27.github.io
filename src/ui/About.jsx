import { aboutMe } from "../data/Data";
import SectionTitle from "./SectionTitle";

function About() {
  return (
    <section id="about" className="px-4 py-20">
      <div className="container mx-auto max-w-6xl 2xl:max-w-7xl">
        <SectionTitle title1="About" title2="Me" />

        <div className="grid items-center gap-8 md:grid-cols-2">
          <div className="animate-slide-in-left">
            <div className="rounded-lg border border-card-border bg-card p-8 text-card-foreground shadow-lg">
              <div className="flex aspect-square items-center justify-center rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20">
                <div className="text-8xl">👨‍💻</div>
              </div>
            </div>
          </div>

          <div className="animate-slide-in-right space-y-6">
            {aboutMe.map((about, index) => (
              <div
                key={index}
                className="rounded-lg border border-card-border bg-card p-6 text-card-foreground shadow-lg transition-all hover:shadow-primary/20"
              >
                <h3 className="mb-4 text-2xl font-semibold text-primary">
                  {about.title}
                </h3>
                <p className="leading-relaxed text-muted-foreground">
                  {about.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
