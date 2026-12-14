import { Fragment } from "react";
import { SquarePlayIcon, ClapperboardIcon, LayersIcon, BookOpenIcon } from "lucide-react";

const skills = [
  { icon: SquarePlayIcon, label: "AI Video" },
  { icon: ClapperboardIcon, label: "Editing" },
  { icon: LayersIcon, label: "Motion Graphics" },
  { icon: BookOpenIcon, label: "Storytelling" },
];

export const Skills = ({ className = "" }) => {
  return (
    <div className={`w-full ${className}`} style={{ fontFamily: "'Inter', sans-serif" }}>
      <div className="mx-auto max-w-5xl grid grid-cols-2 gap-y-8 gap-x-4 md:flex md:items-center md:justify-center md:gap-0">
        {skills.map((skill, i) => (
          <Fragment key={skill.label}>
            {i > 0 && <span aria-hidden="true" className="hidden md:block w-[2px] h-9 bg-[#d4a017] mx-6 lg:mx-10 rounded-full" />}
            <div className="flex items-center justify-center gap-3 md:gap-4 text-[#e8c9a0]">
              <skill.icon className="w-8 h-8 md:w-10 md:h-10 shrink-0" strokeWidth={1.5} />
              <span className="text-base md:text-xl whitespace-nowrap">{skill.label}</span>
            </div>
          </Fragment>
        ))}
      </div>
    </div>
  );
};
