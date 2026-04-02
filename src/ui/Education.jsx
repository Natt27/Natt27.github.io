import { educationalBackground } from "../data/Data";
import SectionTitle from "./SectionTitle";

function Education() {
  return (
    <section id="education" className="bg-card/50 px-4 py-20">
      <div className="container mx-auto max-w-6xl 2xl:max-w-7xl">
        <SectionTitle
          title1="Education &"
          title2="Certifications"
          description="My academic background & professional certifications"
        />

        <div className="space-y-6">
          {educationalBackground.map((item, index) => (
            <div
              key={index}
              className="animate-slide-in-left rounded-lg border border-card-border bg-card p-6 text-card-foreground shadow-lg transition-all hover:shadow-primary/20"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex flex-col gap-6 md:flex-row">
                <div className="flex-shrink-0">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <item.icon className="h-8 w-8 text-primary" />
                  </div>
                </div>
                <div className="flex-grow">
                  <div className="mb-2 flex flex-col md:flex-row md:items-center md:justify-between">
                    <h3 className="text-xl font-semibold text-foreground">
                      {item.degree}
                    </h3>
                    <span className="text-sm text-muted-foreground">
                      {item.period}
                    </span>
                  </div>
                  <p className="mb-2 font-medium text-primary">
                    {item.institution}
                  </p>
                  <p className="text-muted-foreground">{item.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Education;
