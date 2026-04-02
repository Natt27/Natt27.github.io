import { LuBriefcase } from "react-icons/lu";
import { experiences } from "../data/Data";
import SectionTitle from "./SectionTitle";

export default function Experience() {
  return (
    <section id="experience" className="bg-card/50 px-4 py-20">
      <div className="container mx-auto max-w-6xl 2xl:max-w-7xl">
        <SectionTitle
          title1="Work"
          title2="Experience"
          description="My professional journey & career milestones"
        />

        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="animate-slide-in-right rounded-lg border border-card-border bg-card p-6 text-card-foreground shadow-lg transition-all hover:shadow-primary/20"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex flex-col gap-6 md:flex-row">
                <div className="flex-shrink-0">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary/10">
                    <LuBriefcase className="h-8 w-8 text-secondary" />
                  </div>
                </div>
                <div className="flex-grow">
                  <div className="mb-2 flex flex-col md:flex-row md:items-center md:justify-between">
                    <h3 className="text-xl font-semibold text-foreground">
                      {exp.title}
                    </h3>
                    <span className="text-sm text-muted-foreground">
                      {exp.period}
                    </span>
                  </div>
                  <p className="mb-3 font-medium text-secondary">
                    {exp.company}
                  </p>
                  <ul className="space-y-2">
                    {exp.description.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start text-muted-foreground"
                      >
                        <span className="mr-2 text-primary">▹</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
