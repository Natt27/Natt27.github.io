import { LuMail } from "react-icons/lu";
import { contactMethods } from "../data/Data";
import SectionTitle from "./SectionTitle";

function Contact() {
  return (
    <section id="contact" className="px-4 py-20">
      <div className="container mx-auto max-w-4xl 2xl:max-w-5xl">
        <SectionTitle
          title1="Get In"
          title2="Touch"
          description="Have a project in mind or want to collaborate? Feel free to reach out!"
        />

        <div className="animate-scale-in rounded-lg border border-card-border bg-card p-8 px-4 text-card-foreground shadow-lg lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {contactMethods.map((method, index) => (
              <a
                key={index}
                href={method.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4 rounded-lg border border-card-border p-4 transition-all hover:border-primary hover:bg-primary/5"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 transition-all group-hover:bg-primary/20">
                  <method.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">
                    {method.label}
                  </div>
                  <div className="whitespace-normal break-all font-medium text-foreground transition-colors group-hover:text-primary">
                    {method.value}
                  </div>
                </div>
              </a>
            ))}
          </div>

          <div className="mt-8 text-center">
            <a
              href="mailto:contact@johndeveloper.com"
              className="inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-gradient-to-r from-primary to-secondary px-8 text-sm font-medium text-white shadow-lg ring-offset-background transition-colors hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0"
            >
              <LuMail className="mr-2 h-5 w-5" />
              Send Me an Email
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
