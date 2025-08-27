import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface Technology {
  name: string;
}

interface SkillCardProps {
  title: string;
  technologies: Technology[];
  className?: string;
}

const SkillCard = ({
  title = "Skill Category",
  technologies = [
    { name: "Technology 1" },
    { name: "Technology 2" },
    { name: "Technology 3" },
  ],
  className,
}: SkillCardProps) => {
  return (
    <Card
      className={`h-full w-full transition-all duration-300 hover:shadow-lg bg-white ${className}`}
    >
      <CardHeader className="pb-2">
        <CardTitle className="text-xl font-bold text-gray-800">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2">
          {technologies.map((tech, index) => (
            <li key={index} className="flex items-center gap-2 text-gray-700">
              <div className="h-2 w-2 rounded-full bg-gradient-to-r from-purple-500 to-blue-500"></div>
              {tech.name}
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
};

export default SkillCard;
