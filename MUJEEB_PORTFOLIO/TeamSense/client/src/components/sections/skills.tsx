import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Code, Database, Cloud, Palette, Smartphone, Wrench } from "lucide-react";

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: Array<{
    name: string;
    level: number;
    description?: string;
  }>;
}

interface TechStack {
  category: string;
  technologies: string[];
}

export function Skills() {
  const skillCategories: SkillCategory[] = [
    {
      title: "Programming Languages",
      icon: <Code className="h-6 w-6" />,
      skills: [
        { name: "C/C++", level: 90, description: "System programming & competitive coding" },
        { name: "Java", level: 85, description: "Object-oriented programming & enterprise apps" },
        { name: "Python", level: 95, description: "Data analysis, ML & cybersecurity tools" },
        { name: "JavaScript", level: 80, description: "Web development & automation" },
        { name: "HTML/CSS", level: 85, description: "Modern web design & responsive layouts" },
      ]
    },
    {
      title: "Cybersecurity & Networking",
      icon: <Database className="h-6 w-6" />,
      skills: [
        { name: "Kali Linux", level: 85, description: "Penetration testing & security auditing" },
        { name: "Network Security", level: 80, description: "Protocol analysis & vulnerability assessment" },
        { name: "Malware Analysis", level: 75, description: "Static & dynamic analysis techniques" },
        { name: "Penetration Testing", level: 80, description: "Ethical hacking & security testing" },
        { name: "Network Protocols", level: 85, description: "TCP/IP, DNS, HTTP/S analysis" },
      ]
    },
    {
      title: "Development Tools",
      icon: <Cloud className="h-6 w-6" />,
      skills: [
        { name: "GitHub", level: 90, description: "Version control & collaborative development" },
        { name: "Git", level: 95, description: "Source code management & branching" },
        { name: "Linux", level: 85, description: "System administration & command line" },
        { name: "VS Code", level: 90, description: "Primary development environment" },
        { name: "Docker", level: 70, description: "Containerization for development" },
      ]
    },
    {
      title: "Machine Learning & Data",
      icon: <Smartphone className="h-6 w-6" />,
      skills: [
        { name: "Machine Learning", level: 80, description: "Scikit-learn, predictive modeling" },
        { name: "Data Analysis", level: 85, description: "Pandas, NumPy, data visualization" },
        { name: "Statistical Modeling", level: 75, description: "Weather prediction & risk analysis" },
        { name: "Python Libraries", level: 85, description: "TensorFlow, Keras for ML projects" },
      ]
    },
    {
      title: "Web Technologies",
      icon: <Palette className="h-6 w-6" />,
      skills: [
        { name: "React", level: 80, description: "Component-based frontend development" },
        { name: "Node.js", level: 75, description: "Backend development & APIs" },
        { name: "MongoDB", level: 70, description: "NoSQL database management" },
        { name: "REST APIs", level: 80, description: "API design & integration" },
      ]
    },
    {
      title: "Security Tools",
      icon: <Wrench className="h-6 w-6" />,
      skills: [
        { name: "Wireshark", level: 80, description: "Network packet analysis" },
        { name: "Metasploit", level: 75, description: "Penetration testing framework" },
        { name: "Nmap", level: 85, description: "Network discovery & security auditing" },
        { name: "Burp Suite", level: 70, description: "Web application security testing" },
      ]
    }
  ];

  const techStack: TechStack[] = [
    {
      category: "Core Languages",
      technologies: ["C", "C++", "Java", "Python", "JavaScript", "HTML/CSS"]
    },
    {
      category: "Cybersecurity",
      technologies: ["Kali OS", "Penetration Testing", "Malware Analysis", "Network Security", "Ethical Hacking", "Vulnerability Assessment"]
    },
    {
      category: "Development",
      technologies: ["React", "Node.js", "MongoDB", "Express", "REST APIs", "Git"]
    },
    {
      category: "Machine Learning",
      technologies: ["Scikit-learn", "Pandas", "NumPy", "TensorFlow", "Data Analysis", "Statistical Modeling"]
    },
    {
      category: "Tools & Platforms",
      technologies: ["GitHub", "Kali Linux", "VS Code", "Wireshark", "Metasploit", "Docker"]
    },
    {
      category: "Networking",
      technologies: ["TCP/IP", "Network Protocols", "Packet Analysis", "Network Security", "System Administration", "Linux"]
    }
  ];

  const getLevelColor = (level: number) => {
    if (level >= 90) return "bg-green-500";
    if (level >= 80) return "bg-blue-500";
    if (level >= 70) return "bg-yellow-500";
    return "bg-gray-500";
  };

  const getLevelText = (level: number) => {
    if (level >= 90) return "Expert";
    if (level >= 80) return "Advanced";
    if (level >= 70) return "Intermediate";
    return "Beginner";
  };

  return (
    <section id="skills" className="section-padding bg-muted/30">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 gradient-text">
            Skills & Expertise
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A comprehensive overview of my technical skills, tools, and technologies
            that I use to bring ideas to life
          </p>
        </div>

        {/* Skill Categories with Progress Bars */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {skillCategories.map((category, index) => (
            <Card
              key={category.title}
              className={`card-hover animate-slide-up h-full`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center text-lg font-semibold">
                  <div className="text-primary mr-2">
                    {category.icon}
                  </div>
                  {category.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {category.skills.map((skill) => (
                  <div key={skill.name} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">{skill.name}</span>
                      <Badge
                        variant="secondary"
                        className={`text-xs ${getLevelColor(skill.level)}`}
                      >
                        {getLevelText(skill.level)}
                      </Badge>
                    </div>
                    <Progress value={skill.level} className="h-2" />
                    {skill.description && (
                      <p className="text-xs text-muted-foreground">
                        {skill.description}
                      </p>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Technology Stack */}
        <div className="space-y-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">Technology Stack</h3>
            <p className="text-muted-foreground">
              Technologies and tools I work with regularly
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {techStack.map((stack, index) => (
              <Card
                key={stack.category}
                className={`card-hover animate-fade-in`}
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg font-semibold">
                    {stack.category}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {stack.technologies.map((tech) => (
                      <Badge
                        key={tech}
                        variant="outline"
                        className="text-xs hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Learning & Growth */}
        <div className="text-center mt-16 p-8 bg-gradient-to-r from-primary/10 to-primary/5 rounded-lg">
          <h3 className="text-xl font-semibold mb-2">Continuous Learning</h3>
          <p className="text-muted-foreground text-sm max-w-2xl mx-auto">
            I'm always exploring new technologies and expanding my skill set. 
            Currently learning <strong>Rust</strong>, <strong>WebAssembly</strong>, 
            and <strong>Machine Learning</strong> fundamentals.
          </p>
        </div>
      </div>
    </section>
  );
}
