import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building, Calendar, MapPin } from "lucide-react";

interface Experience {
  title: string;
  company: string;
  location: string;
  duration: string;
  type: string;
  description: string[];
  technologies: string[];
}

export function Experience() {
  const experiences: Experience[] = [
    {
      title: "Software Development Intern",
      company: "Massive Dynamics",
      location: "Bengaluru, India",
      duration: "Jun 2023 - Aug 2023",
      type: "Internship",
      description: [
        "Developed a comprehensive e-commerce website with modern web technologies",
        "Implemented user authentication, product catalog, and shopping cart functionality",
        "Integrated payment gateway and order management systems",
        "Collaborated with design team to create responsive and user-friendly interfaces",
        "Optimized application performance and implemented security best practices"
      ],
      technologies: ["React", "Node.js", "MongoDB", "Express", "Payment Gateway", "REST APIs"]
    },
    {
      title: "Research Intern",
      company: "CDAC Bengaluru",
      location: "Bengaluru, India",
      duration: "Jan 2023 - May 2023",
      type: "Internship",
      description: [
        "Conducted research on cybersecurity frameworks and malware analysis techniques",
        "Developed tools for automated vulnerability assessment and penetration testing",
        "Analyzed network security protocols and implemented security enhancement solutions",
        "Contributed to research papers on emerging cybersecurity threats",
        "Collaborated with senior researchers on machine learning applications in security"
      ],
      technologies: ["Python", "Kali Linux", "Network Security", "Malware Analysis", "Penetration Testing", "Research"]
    },
    {
      title: "Technical Project Lead",
      company: "College Projects",
      location: "Basaveshwar Engineering College",
      duration: "Sep 2022 - Dec 2023",
      type: "Academic",
      description: [
        "Led development of forest fire prediction system using machine learning",
        "Managed team of 4 developers for malware analysis project",
        "Implemented data collection and analysis pipelines for weather prediction",
        "Presented technical solutions at college symposiums and competitions",
        "Mentored junior students in programming and cybersecurity concepts"
      ],
      technologies: ["Python", "Machine Learning", "Data Analysis", "Team Leadership", "Project Management"]
    }
  ];

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Internship":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300";
      case "Freelance":
        return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300";
      default:
        return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300";
    }
  };

  return (
    <section id="experience" className="section-padding bg-muted/30">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 gradient-text">
            Work Experience
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            My professional journey and the valuable experiences that have shaped
            my development skills
          </p>
        </div>

        <div className="space-y-8">
          {experiences.map((experience, index) => (
            <Card
              key={`${experience.company}-${experience.title}`}
              className={`card-hover animate-slide-up`}
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <CardHeader className="pb-4">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="space-y-2">
                    <CardTitle className="text-xl font-semibold">
                      {experience.title}
                    </CardTitle>
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-muted-foreground">
                      <div className="flex items-center">
                        <Building className="mr-1 h-4 w-4" />
                        <span className="font-medium">{experience.company}</span>
                      </div>
                      <div className="flex items-center">
                        <MapPin className="mr-1 h-4 w-4" />
                        <span>{experience.location}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
                    <Badge className={getTypeColor(experience.type)}>
                      {experience.type}
                    </Badge>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Calendar className="mr-1 h-4 w-4" />
                      {experience.duration}
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <ul className="space-y-2">
                  {experience.description.map((item, itemIndex) => (
                    <li
                      key={itemIndex}
                      className="text-muted-foreground text-sm leading-relaxed flex items-start"
                    >
                      <span className="text-primary mr-2 mt-1.5 h-1.5 w-1.5 rounded-full bg-current flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                
                <div className="pt-2">
                  <h4 className="text-sm font-medium mb-2 text-foreground">
                    Technologies Used:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {experience.technologies.map((tech) => (
                      <Badge
                        key={tech}
                        variant="secondary"
                        className="text-xs"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
