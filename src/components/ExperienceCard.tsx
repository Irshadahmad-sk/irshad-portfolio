import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CalendarIcon, Building2Icon, BriefcaseIcon } from "lucide-react";

interface ExperienceCardProps {
  title?: string;
  company?: string;
  duration?: string;
  responsibilities?: string[];
  technologies?: string[];
}

const ExperienceCard = ({
  title = "Full Stack Developer",
  company = "SVARKS",
  duration = "Dec 2023 - Nov 2024",
  responsibilities = [
    "Built scalable web apps and APIs with Django & React.",
    "Collaborated with cross-functional teams on high-quality solutions.",
  ],
  technologies = ["React", "Django", "Python", "JavaScript"],
}: ExperienceCardProps) => {
  return (
    <Card className="w-full max-w-3xl bg-white/5 backdrop-blur-sm border border-purple-200/20 shadow-md hover:shadow-lg transition-all duration-300 mb-6">
      <CardContent className="p-6">
        <div className="flex flex-col md:flex-row md:items-start gap-4">
          <div className="flex items-center justify-center w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 text-white shrink-0">
            <BriefcaseIcon className="w-6 h-6" />
          </div>

          <div className="flex-1">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
              <h3 className="text-xl font-bold text-foreground">{title}</h3>
              <div className="flex items-center text-sm text-muted-foreground">
                <CalendarIcon className="w-4 h-4 mr-1" />
                <span>{duration}</span>
              </div>
            </div>

            <div className="flex items-center mt-1 text-purple-400">
              <Building2Icon className="w-4 h-4 mr-1" />
              <span className="font-medium">{company}</span>
            </div>

            <div className="mt-4">
              <ul className="space-y-2">
                {responsibilities.map((responsibility, index) => (
                  <li key={index} className="flex items-start">
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-purple-400 mt-1.5 mr-2"></span>
                    <span className="text-muted-foreground">
                      {responsibility}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {technologies.map((tech, index) => (
                <Badge
                  key={index}
                  variant="outline"
                  className="bg-purple-500/10 text-purple-400 border-purple-500/20"
                >
                  {tech}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ExperienceCard;
