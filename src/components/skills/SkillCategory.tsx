import SkillBar from "./SkillBar";

import { IconType } from "react-icons";

interface Skill {
  name: string;
  level: number;
  icon: IconType;
  color: string;
}

interface Props {
  title: string;
  skills: Skill[];
}

export default function SkillCategory({
  title,
  skills,
}: Props) {
  return (
    <div className="bg-white rounded-3xl shadow-xl p-8">

      <h3 className="text-2xl font-bold mb-8">
        {title}
      </h3>

      {skills.map((skill) => (
<SkillBar
    key={skill.name}
    name={skill.name}
    level={skill.level}
    icon={skill.icon}
    color={skill.color}
/>
      ))}

    </div>
  );
}