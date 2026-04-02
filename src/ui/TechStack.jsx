import { useState, useEffect } from "react";
import { Skills } from "../data/Data";
import SectionTitle from "./SectionTitle";

export default function TechStack() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isLargeScreen, setIsLargeScreen] = useState(window.innerWidth >= 768);

  useEffect(() => {
    function handleResize() {
      setIsLargeScreen(window.innerWidth >= 768);
      setCurrentSlide(0); // reset slide when screen size changes
    }
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Pagination for small screen
  const itemsPerPage = 12; // 3 rows * 3 columns
  const totalSlides = Math.ceil(Skills.length / itemsPerPage);

  // Slice skills for current page if small screen
  const pagedSkills = isLargeScreen
    ? Skills
    : Skills.slice(
        currentSlide * itemsPerPage,
        (currentSlide + 1) * itemsPerPage,
      );

  // Auto pagination effect
  useEffect(() => {
    if (isLargeScreen) return; // no auto paginate on large screen

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % totalSlides);
    }, 5000);

    return () => clearInterval(interval); // cleanup on unmount or screen size change
  }, [currentSlide, isLargeScreen, totalSlides]);

  return (
    <section
      id="tech-stack"
      className="border-y border-card-border bg-gray-950 py-24"
    >
      <SectionTitle
        title1="Tech"
        title2="Stack"
        description="Technologies & tools I use to bring ideas to life"
      />

      {isLargeScreen ? (
        <div className="flex flex-wrap justify-center gap-x-10 gap-y-12 lg:px-20">
          {Skills.map((skill, index) => (
            <div key={index} className="flex w-24 flex-col items-center">
              <img
                src={skill.image}
                alt={skill.name}
                className="mb-3 h-12 w-16 object-contain lg:h-16 lg:w-24"
              />
              <p className="text-center text-sm text-foreground">
                {skill.name}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <>
          {/* Pagination dots */}
          <div className="mb-8 flex justify-center space-x-3 pt-5">
            {[...Array(totalSlides)].map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`h-3 w-3 rounded-full transition-colors ${
                  idx === currentSlide ? "bg-primary" : "bg-gray-700"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          <div className="grid grid-cols-4 justify-center gap-x-0 gap-y-12 lg:px-20">
            {pagedSkills.map((skill, index) => (
              <div key={index} className="flex flex-col items-center">
                <img
                  src={skill.image}
                  alt={skill.name}
                  className="mb-3 h-12 w-16 object-contain lg:h-16 lg:w-24"
                />
                <p className="text-center text-sm text-foreground">
                  {skill.name}
                </p>
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
