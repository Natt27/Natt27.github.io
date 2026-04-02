import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { projects } from "../data/Data";
import SectionTitle from "./SectionTitle";
import { LuExternalLink, LuGithub } from "react-icons/lu";
import Pagination from "./Pagination";

function Projects() {
  const [searchParams] = useSearchParams();

  const getPageSize = () => {
    if (window.innerWidth < 768) return 3;
    if (window.innerWidth < 1024) return 4;
    return 6;
  };
  const [pageSize, setPageSize] = useState(getPageSize);

  // Update when screen resizes
  useEffect(() => {
    const handleResize = () => setPageSize(getPageSize());
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const pageParam = Number(searchParams.get("page")) || 1; // Get page from URL || 1
  const [currentPage, setCurrentPage] = useState(pageParam);

  // Keep currentPage in sync with the URL param
  useEffect(() => {
    setCurrentPage(pageParam);
  }, [pageParam]);

  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = Math.min(startIndex + pageSize, projects.length);
  const displayedProjects = projects.slice(startIndex, endIndex);

  return (
    <section id="projects" className="px-4 py-20">
      <div className="container mx-auto max-w-6xl 2xl:max-w-7xl">
        <SectionTitle
          title1="Featured"
          title2="Projects"
          description="A showcase of my recent work and side projects"
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 2xl:gap-10">
          {displayedProjects.map((project, index) => (
            <div
              key={index}
              className="group relative h-72 overflow-hidden rounded-lg border border-card-border shadow-lg transition-all hover:scale-105 hover:shadow-primary/30 md:h-80 lg:h-96"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <img
                src={project.img}
                alt={project.title}
                className="absolute inset-0 h-full w-full object-cover"
              />

              {/* Overlay: Gradient for readability */}
              <div className="absolute inset-0 z-10 bg-gradient-to-t from-primary-foreground/70 via-primary-foreground/40 to-transparent" />

              {/* Content Overlay */}
              <div className="relative z-20 flex h-full flex-col justify-end p-6">
                <h3 className="mb-2 text-xl font-semibold text-foreground">
                  {project.title}
                </h3>

                {/* Hidden content on hover */}
                <div className="max-h-0 overflow-hidden opacity-0 transition-all duration-300 group-hover:max-h-[300px] group-hover:opacity-100">
                  <p className="mb-3 text-sm text-foreground">
                    {project.description}
                  </p>

                  <div className="mb-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center rounded-full border border-primary/50 bg-card/30 px-2 py-0.5 text-xs font-semibold text-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-2">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-9 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-md border border-primary bg-background px-3 text-sm font-medium text-foreground ring-offset-background transition-colors hover:bg-accent hover:bg-primary/10 hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0"
                    >
                      <LuExternalLink className="h-4 w-4" />
                      Live
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-9 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-md border border-primary bg-background px-3 text-sm font-medium text-foreground ring-offset-background transition-colors hover:bg-accent hover:bg-primary/10 hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0"
                    >
                      <LuGithub className="h-4 w-4" />
                      Code
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center py-20">
          <Pagination
            count={projects.length}
            setCurrentPage={setCurrentPage}
            pageSize={pageSize}
          />
        </div>
      </div>
    </section>
  );
}

export default Projects;
