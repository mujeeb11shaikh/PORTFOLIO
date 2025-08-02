import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";

interface Project {
  title: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  featured?: boolean;
}

export function Projects() {
  const projects: Project[] = [
    {
      title: "Forest Fire Detection & Prediction",
      description: "ML-based system for predicting and detecting forest fires using weather data analysis. Implements machine learning algorithms to analyze environmental factors and predict fire risks with high accuracy.",
      technologies: ["Python", "Machine Learning", "Scikit-learn", "Pandas", "Weather APIs", "Data Analysis"],
      githubUrl: "https://github.com/mujeeb11shaikh/forest-fire-prediction",
      featured: true,
    },
    {
      title: "Malware Analysis Tool",
      description: "Comprehensive malware behavior analysis system for detecting and designing countermeasures against malicious software. Includes static and dynamic analysis capabilities.",
      technologies: ["Python", "Cybersecurity", "Reverse Engineering", "Kali Linux", "Network Analysis", "Binary Analysis"],
      githubUrl: "https://github.com/mujeeb11shaikh/malware-analysis",
      featured: true,
    },
    {
      title: "E-commerce Website",
      description: "Full-featured e-commerce platform built during internship at Massive Dynamics. Includes product catalog, user authentication, shopping cart, and payment processing.",
      technologies: ["React", "Node.js", "MongoDB", "Express", "Payment Gateway", "REST APIs"],
      githubUrl: "https://github.com/mujeeb11shaikh/ecommerce-platform",
      liveUrl: "https://ecommerce-demo.vercel.app",
      featured: true,
    },
    {
      title: "Network Security Scanner",
      description: "Automated network vulnerability assessment tool that scans for common security issues and provides detailed reports with remediation recommendations.",
      technologies: ["Python", "Networking", "Security Scanning", "Nmap", "Vulnerability Assessment"],
      githubUrl: "https://github.com/mujeeb11shaikh/network-scanner",
    },
    {
      title: "Portfolio Website",
      description: "Modern, responsive personal portfolio showcasing projects, skills, and experience. Features dark/light mode, smooth animations, and mobile-first design.",
      technologies: ["React", "TypeScript", "Tailwind CSS", "Node.js", "Express"],
      githubUrl: "https://github.com/mujeeb11shaikh/portfolio",
      liveUrl: "https://mujeeb11shaikh.github.io",
    },
    {
      title: "Cybersecurity Learning Platform",
      description: "Educational platform for learning cybersecurity concepts with interactive labs, tutorials, and hands-on exercises for students and professionals.",
      technologies: ["React", "Python", "Docker", "Virtual Labs", "Educational Content"],
      githubUrl: "https://github.com/mujeeb11shaikh/cybersec-learning",
    },
  ];

  return (
    <section id="projects" className="section-padding">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 gradient-text">
            Featured Projects
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A showcase of my recent work and personal projects that demonstrate
            my skills and passion for development
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card
              key={project.title}
              className={`card-hover animate-slide-up ${
                project.featured
                  ? "border-primary/50 shadow-lg bg-gradient-to-br from-primary/5 to-transparent"
                  : ""
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <CardTitle className="text-xl font-semibold line-clamp-2">
                    {project.title}
                  </CardTitle>
                  {project.featured && (
                    <Badge variant="default" className="ml-2 flex-shrink-0">
                      Featured
                    </Badge>
                  )}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <Badge
                      key={tech}
                      variant="secondary"
                      className="text-xs"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>

                <div className="flex space-x-2 pt-2">
                  {project.githubUrl && (
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1"
                      asChild
                    >
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Github className="mr-1 h-4 w-4" />
                        Code
                      </a>
                    </Button>
                  )}
                  {project.liveUrl && (
                    <Button
                      size="sm"
                      className="flex-1"
                      asChild
                    >
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink className="mr-1 h-4 w-4" />
                        Live Demo
                      </a>
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg" asChild>
            <a
              href="https://github.com/mujeebshaikh"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="mr-2 h-5 w-5" />
              View More on GitHub
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
