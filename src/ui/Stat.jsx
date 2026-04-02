import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faMedal,
  faCode,
  faFileCode,
  faFireFlameCurved,
} from "@fortawesome/free-solid-svg-icons";

import Counter from "./Counter";
import bgImage from "/codebg.png";

const Stats = [
  {
    icon: <FontAwesomeIcon icon={faCode} />,
    count: 4,
    name: "Year of Experience",
  },
  {
    icon: <FontAwesomeIcon icon={faFireFlameCurved} />,
    count: 10,
    name: "Project Completed",
  },
  {
    icon: <FontAwesomeIcon icon={faFileCode} />,
    count: 151000,
    name: "Line of Code",
  },
  {
    icon: <FontAwesomeIcon icon={faMedal} />,
    count: 39,
    name: "Certificates",
  },
];

export default function Stat() {
  return (
    <div
      className="bg-card bg-cover bg-fixed bg-no-repeat py-16 lg:py-0"
      style={{
        backgroundImage: window.innerWidth >= 768 ? `url(${bgImage})` : "none",
      }}
    >
      <div className="grid grid-rows-[1fr_auto] items-center gap-14 drop-shadow-lg lg:grid-cols-[1fr_3fr] lg:grid-rows-1 lg:gap-10 lg:px-24 lg:py-28 lg:text-gray-200">
        <div className="bg-gradient-to-r from-primary to-secondary bg-clip-text px-5 text-center text-4xl font-bold text-transparent lg:px-0 lg:text-5xl lg:font-semibold">
          Let&apos;s bring your project to life!
        </div>
        <div className="grid grid-cols-2 items-center gap-y-12 lg:grid-cols-4 lg:gap-5">
          {Stats.map((stat, index) => (
            <Counter
              key={index}
              start={0}
              end={stat.count}
              timer={20}
              head={stat.name}
              icon={stat.icon}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
