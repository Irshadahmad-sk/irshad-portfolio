import React from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Twitter,
} from "lucide-react";

import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Separator } from "./ui/separator";

import Header from "./Header";
import SkillCard from "./SkillCard";
import ExperienceCard from "./ExperienceCard";

const HomePage = () => {
  // Animation variants for scroll reveal
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  // Sample project data
  const projects = [
    {
      id: 1,
      title: "Resort Management System",
      description:
        "A web-based PHP project that allows users to explore resort activities, book rooms, and manage reservations seamlessly.",
      image:
        "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
      techStack: "PHP, MySQL, HTML, CSS, JavaScript",
      demoLink: "https://example.com/resort-demo",
      codeLink: "https://github.com/username/resort-management",
    },
    {
      id: 2,
      title: "IPL Win Prediction System",
      description:
        "An AI-driven project designed to predict the outcome of IPL matches in real-time using match parameters.",
      image:
        "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800&q=80",
      techStack: "Python, Streamlit, NumPy, Pandas, Jupyter Notebook",
      demoLink: "https://example.com/ipl-prediction",
      codeLink: "https://github.com/username/ipl-prediction",
    },
    {
      id: 3,
      title: "Portfolio Website",
      description:
        "A modern portfolio website built with React and Tailwind CSS to showcase projects and skills.",
      image:
        "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80",
      techStack: "React, Tailwind CSS, Framer Motion",
      demoLink: "https://example.com/portfolio",
      codeLink: "https://github.com/username/portfolio",
    },
  ];

  // Skills data
  const skills = [
    {
      category: "Frontend",
      technologies: ["React", "Tailwind CSS", "HTML", "CSS", "JavaScript"],
    },
    {
      category: "Backend",
      technologies: ["Python", "Django", "Node.js", "Java", "Express"],
    },
    {
      category: "Database",
      technologies: ["MySQL", "MongoDB"],
    },
    {
      category: "DevOps",
      technologies: ["Docker", "Kubernetes", "Jenkins"],
    },
    {
      category: "AI/ML",
      technologies: ["TensorFlow", "Machine Learning", "LangChain"],
    },
    {
      category: "Tools",
      technologies: ["Git", "GitHub", "VS Code"],
    },
  ];

  // Experience data
  const experiences = [
    {
      id: 1,
      role: "Full Stack Developer",
      company: "SVARKS",
      period: "Dec 2023 – Nov 2024",
      responsibilities: [
        "Built scalable web apps and APIs with Django & React.",
        "Collaborated with cross-functional teams on high-quality solutions.",
      ],
    },
    {
      id: 2,
      role: "AI-Devops Engineer Intern",
      company: "Roman Technologies",
      period: "Sep 2024 – March 2025",
      responsibilities: [
        "Automated ML deployments using Docker & Kubernetes.",
        "Worked with GitHub, Slack, and CI/CD pipelines.",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 text-slate-900">
      <Header />

      {/* Hero Section */}
      <section
        id="home"
        className="pt-20 pb-16 md:pt-32 md:pb-24 px-4 md:px-8 lg:px-16 max-w-7xl mx-auto"
      >
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-16">
          <motion.div
            className="md:w-1/2"
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent">
              Irshadahmad Kagadagar
            </h1>
            <h2 className="text-2xl md:text-3xl font-semibold mb-3 text-slate-700">
              Full Stack Developer
            </h2>
            <p className="text-lg md:text-xl text-slate-600 mb-8">
              Crafting digital experiences with AI, DevOps, and modern web
              technologies
            </p>
            <div className="flex flex-wrap gap-4">
              <Button className="bg-gradient-to-r from-purple-600 to-blue-500 hover:from-purple-700 hover:to-blue-600">
                <Download className="mr-2 h-4 w-4" /> Download Resume
              </Button>
              <Button
                variant="outline"
                className="border-purple-500 text-purple-600 hover:bg-purple-50"
              >
                Let's Connect <ArrowDown className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </motion.div>

          <motion.div
            className="md:w-1/2 flex justify-center"
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-white shadow-xl">
              <img
                src="/images/irshadimage.jpg"
                alt="Irshadahmad Kagadagar"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Me Section */}
      <section
        id="about"
        className="py-16 md:py-24 px-4 md:px-8 lg:px-16 bg-white"
      >
        <div className="max-w-7xl mx-auto">
          <motion.h2
            className="text-3xl md:text-4xl font-bold mb-12 text-center bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            About Me
          </motion.h2>

          <div className="flex flex-col md:flex-row gap-8 md:gap-16 mb-16">
            <motion.div
              className="md:w-2/5 flex justify-center"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-white shadow-xl">
                <img
                  src="/images/irshadimage.jpg"
                  alt="Irshadahmad Kagadagar"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>

            <motion.div
              className="md:w-3/5"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <h3 className="text-2xl font-semibold mb-4 text-slate-800">
                Passionate Full Stack Developer
              </h3>
              <p className="text-slate-600 mb-6 leading-relaxed">
                I am a passionate full stack developer with expertise in AI,
                DevOps, Python, Java, and modern frameworks. With a strong
                foundation in both frontend and backend technologies, I create
                scalable, efficient, and user-friendly applications that solve
                real-world problems.
              </p>
              <p className="text-slate-600 mb-6 leading-relaxed">
                My approach combines technical excellence with creative
                problem-solving, allowing me to deliver high-quality solutions
                that meet business objectives while providing exceptional user
                experiences.
              </p>
            </motion.div>
          </div>

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            <motion.div variants={fadeInUp}>
              <Card className="h-full hover:shadow-lg transition-shadow duration-300 border-t-4 border-t-purple-500">
                <CardHeader>
                  <CardTitle>Clean Code</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-600">
                    Optimized, maintainable code that follows best practices and
                    industry standards.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card className="h-full hover:shadow-lg transition-shadow duration-300 border-t-4 border-t-blue-500">
                <CardHeader>
                  <CardTitle>Performance</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-600">
                    Fast, responsive applications designed with performance
                    optimization in mind.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card className="h-full hover:shadow-lg transition-shadow duration-300 border-t-4 border-t-purple-500">
                <CardHeader>
                  <CardTitle>Modern Stack</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-600">
                    Latest tools & technologies to build future-proof, scalable
                    applications.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card className="h-full hover:shadow-lg transition-shadow duration-300 border-t-4 border-t-blue-500">
                <CardHeader>
                  <CardTitle>Collaboration</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-600">
                    Team player with strong communication skills and
                    collaborative approach.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section
        id="skills"
        className="py-16 md:py-24 px-4 md:px-8 lg:px-16 bg-slate-50"
      >
        <div className="max-w-7xl mx-auto">
          <motion.h2
            className="text-3xl md:text-4xl font-bold mb-12 text-center bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            Skills & Technologies
          </motion.h2>

          <motion.div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            {skills.map((skill, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <SkillCard
                  title={skill.category}
                  technologies={skill.technologies.map((tech) => ({
                    name: tech,
                  }))}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section
        id="projects"
        className="py-16 md:py-24 px-4 md:px-8 lg:px-16 bg-white"
      >
        <div className="max-w-7xl mx-auto">
          <motion.h2
            className="text-3xl md:text-4xl font-bold mb-12 text-center bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            Featured Projects
          </motion.h2>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            {projects.map((project) => (
              <motion.div key={project.id} variants={fadeInUp}>
                <Card className="h-full overflow-hidden hover:shadow-xl transition-all duration-300 border border-slate-200">
                  <div className="aspect-video w-full overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>

                  <CardHeader>
                    <CardTitle>{project.title}</CardTitle>
                    <CardDescription>{project.techStack}</CardDescription>
                  </CardHeader>

                  <CardContent>
                    <p className="text-slate-600">{project.description}</p>
                  </CardContent>

                  <CardFooter className="flex gap-4">
                    <Button variant="outline" size="sm" className="flex-1">
                      <Github className="mr-2 h-4 w-4" /> Code
                    </Button>
                    <Button className="flex-1 bg-gradient-to-r from-purple-600 to-blue-500 hover:from-purple-700 hover:to-blue-600">
                      Demo
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Experience Section */}
      <section
        id="experience"
        className="py-16 md:py-24 px-4 md:px-8 lg:px-16 bg-slate-50"
      >
        <div className="max-w-7xl mx-auto">
          <motion.h2
            className="text-3xl md:text-4xl font-bold mb-12 text-center bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            Experience
          </motion.h2>

          <motion.div
            className="flex flex-col gap-8 max-w-3xl mx-auto"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
          >
            {experiences.map((experience) => (
              <motion.div key={experience.id} variants={fadeInUp}>
                <ExperienceCard
                  role={experience.role}
                  company={experience.company}
                  period={experience.period}
                  responsibilities={experience.responsibilities}
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="py-16 md:py-24 px-4 md:px-8 lg:px-16 bg-white"
      >
        <div className="max-w-7xl mx-auto">
          <motion.h2
            className="text-3xl md:text-4xl font-bold mb-12 text-center bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            Let's Connect
          </motion.h2>

          <div className="flex flex-col lg:flex-row gap-12">
            <motion.div
              className="lg:w-1/2"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <h3 className="text-2xl font-semibold mb-6 text-slate-800">
                Contact Information
              </h3>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="bg-purple-100 p-3 rounded-full">
                    <Mail className="h-6 w-6 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Email</p>
                    <p className="text-slate-800">irshadkagadagar6@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="bg-blue-100 p-3 rounded-full">
                    <Phone className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Phone</p>
                    <p className="text-slate-800">+91 7619243186</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="bg-purple-100 p-3 rounded-full">
                    <MapPin className="h-6 w-6 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Location</p>
                    <p className="text-slate-800">India</p>
                  </div>
                </div>
              </div>

              <div className="mt-10">
                <h4 className="text-lg font-medium mb-4 text-slate-800">
                  Connect with me
                </h4>
                <div className="flex gap-4">
                  <Button
                    variant="outline"
                    size="icon"
                    className="rounded-full border-slate-300 hover:border-purple-500 hover:text-purple-600"
                  >
                    <Linkedin className="h-5 w-5" />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className="rounded-full border-slate-300 hover:border-purple-500 hover:text-purple-600"
                  >
                    <Github className="h-5 w-5" />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className="rounded-full border-slate-300 hover:border-purple-500 hover:text-purple-600"
                  >
                    <Twitter className="h-5 w-5" />
                  </Button>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="lg:w-1/2"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
            >
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle>Send me a message</CardTitle>
                  <CardDescription>
                    Fill out the form below and I'll get back to you as soon as
                    possible.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form className="space-y-6">
                    <div className="space-y-2">
                      <label
                        htmlFor="name"
                        className="text-sm font-medium text-slate-700"
                      >
                        Name
                      </label>
                      <Input
                        id="name"
                        placeholder="Your name"
                        className="border-slate-300"
                      />
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="email"
                        className="text-sm font-medium text-slate-700"
                      >
                        Email
                      </label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="Your email"
                        className="border-slate-300"
                      />
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="message"
                        className="text-sm font-medium text-slate-700"
                      >
                        Message
                      </label>
                      <Textarea
                        id="message"
                        placeholder="Your message"
                        className="min-h-32 border-slate-300"
                      />
                    </div>
                  </form>
                </CardContent>
                <CardFooter>
                  <Button className="w-full bg-gradient-to-r from-purple-600 to-blue-500 hover:from-purple-700 hover:to-blue-600">
                    Send Message
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 md:px-8 lg:px-16 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <h3 className="text-xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                Irshadahmad Kagadagar
              </h3>
              <p className="text-slate-400 mt-1">Full Stack Developer</p>
            </div>

            <div className="flex gap-6">
              <a
                href="#home"
                className="text-slate-400 hover:text-white transition-colors"
              >
                Home
              </a>
              <a
                href="#about"
                className="text-slate-400 hover:text-white transition-colors"
              >
                About
              </a>
              <a
                href="#skills"
                className="text-slate-400 hover:text-white transition-colors"
              >
                Skills
              </a>
              <a
                href="#projects"
                className="text-slate-400 hover:text-white transition-colors"
              >
                Projects
              </a>
              <a
                href="#experience"
                className="text-slate-400 hover:text-white transition-colors"
              >
                Experience
              </a>
              <a
                href="#contact"
                className="text-slate-400 hover:text-white transition-colors"
              >
                Contact
              </a>
            </div>
          </div>

          <Separator className="my-6 bg-slate-800" />

          <div className="text-center text-slate-400 text-sm">
            <p>
              © {new Date().getFullYear()} Irshadahmad Kagadagar. All rights
              reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
