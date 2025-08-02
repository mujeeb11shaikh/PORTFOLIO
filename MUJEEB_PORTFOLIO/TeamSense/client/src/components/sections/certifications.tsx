import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Award, ExternalLink, Calendar } from "lucide-react";

interface Certification {
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  skills: string[];
  description: string;
  verifyUrl?: string;
}

export function Certifications() {
  const certifications: Certification[] = [
    {
      title: '"ARAMBH" National Entrepreneurship Competition Winner',
      issuer: "National Entrepreneurship Organization",
      date: "2024",
      credentialId: "ARAMBH-2024-WINNER",
      skills: ["Entrepreneurship", "Business Development", "Innovation", "Presentation", "Leadership"],
      description: "Won the prestigious ARAMBH National Entrepreneurship Competition, demonstrating exceptional innovation and business acumen in developing technology-driven solutions.",
    },
    {
      title: '"INVICTUS" C Programming Quiz Winner',
      issuer: "Technical Competition Committee",
      date: "2024",
      credentialId: "INVICTUS-C-2024",
      skills: ["C Programming", "Data Structures", "Algorithms", "Problem Solving", "Competitive Programming"],
      description: "Secured first place in the INVICTUS C programming quiz competition, showcasing deep understanding of C programming concepts and problem-solving abilities.",
    },
    {
      title: "Cybersecurity Fundamentals Certificate",
      issuer: "CDAC Bengaluru",
      date: "May 2023",
      credentialId: "CDAC-CYBER-2023",
      skills: ["Network Security", "Malware Analysis", "Penetration Testing", "Security Frameworks", "Risk Assessment"],
      description: "Completed comprehensive cybersecurity training covering fundamental security concepts, threat analysis, and defensive strategies during research internship.",
    },
    {
      title: "Machine Learning Specialization",
      issuer: "Coursera - Stanford University",
      date: "Mar 2023",
      credentialId: "COURSERA-ML-STANFORD",
      skills: ["Machine Learning", "Python", "Data Analysis", "Scikit-learn", "Statistical Modeling"],
      description: "Completed advanced machine learning course covering supervised learning, unsupervised learning, and neural networks with practical applications.",
      verifyUrl: "https://coursera.org/verify"
    },
    {
      title: "Full Stack Web Development",
      issuer: "Massive Dynamics Training",
      date: "Aug 2023",
      credentialId: "MD-FULLSTACK-2023",
      skills: ["React", "Node.js", "MongoDB", "Express", "REST APIs", "JavaScript"],
      description: "Comprehensive training in modern web development technologies during internship, covering both frontend and backend development practices.",
    },
    {
      title: "Ethical Hacking & Penetration Testing",
      issuer: "Kali Linux Training Institute",
      date: "Jan 2023",
      credentialId: "KALI-PENTEST-2023",
      skills: ["Kali Linux", "Penetration Testing", "Ethical Hacking", "Network Analysis", "Security Assessment"],
      description: "Specialized training in ethical hacking methodologies and penetration testing using Kali Linux, focusing on identifying and mitigating security vulnerabilities.",
    }
  ];

  return (
    <section id="certifications" className="section-padding">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 gradient-text">
            Certifications & Achievements
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Professional certifications and achievements that validate my technical
            expertise and commitment to continuous learning
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {certifications.map((cert, index) => (
            <Card
              key={cert.credentialId}
              className={`card-hover animate-slide-up h-full`}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-2 flex-1">
                    <CardTitle className="text-lg font-semibold line-clamp-2">
                      {cert.title}
                    </CardTitle>
                    <div className="flex flex-col gap-1 text-muted-foreground text-sm">
                      <div className="flex items-center">
                        <Award className="mr-1 h-4 w-4 text-primary" />
                        <span className="font-medium">{cert.issuer}</span>
                      </div>
                      <div className="flex items-center">
                        <Calendar className="mr-1 h-4 w-4" />
                        <span>{cert.date}</span>
                      </div>
                      {cert.credentialId && (
                        <div className="text-xs">
                          ID: {cert.credentialId}
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="text-2xl">
                    <Award className="h-8 w-8 text-primary" />
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4 flex-1 flex flex-col">
                <p className="text-muted-foreground text-sm leading-relaxed flex-1">
                  {cert.description}
                </p>
                
                <div className="space-y-3">
                  <div>
                    <h4 className="text-sm font-medium mb-2 text-foreground">
                      Skills Validated:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {cert.skills.map((skill) => (
                        <Badge
                          key={skill}
                          variant="secondary"
                          className="text-xs"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  {cert.verifyUrl && (
                    <Button
                      size="sm"
                      variant="outline"
                      className="w-full mt-auto"
                      asChild
                    >
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink className="mr-1 h-4 w-4" />
                        Verify Certification
                      </a>
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-muted-foreground text-sm mb-4">
            All certifications are verifiable through their respective issuing organizations
          </p>
          <Badge variant="outline" className="text-xs">
            <Award className="mr-1 h-3 w-3" />
            Committed to Continuous Learning
          </Badge>
        </div>
      </div>
    </section>
  );
}
