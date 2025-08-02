import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Heart, Code, Coffee } from "lucide-react";

export function About() {
  const interests = [
    "Cybersecurity",
    "Machine Learning",
    "Software Development",
    "Malware Analysis",
    "Open Source",
    "Networking",
  ];

  return (
    <section id="about" className="section-padding bg-muted/30">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 gradient-text">
            About Me
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Passionate developer with a love for creating innovative solutions
            and learning new technologies
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* About Text */}
          <div className="space-y-6 animate-slide-up">
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold mb-4 flex items-center">
                <Code className="mr-2 h-6 w-6 text-primary" />
                My Journey
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                I'm a Computer Science graduate from Basaveshwar Engineering College
                with a strong passion for software development and cybersecurity. My
                journey in technology has been driven by curiosity and a desire to
                solve complex problems through innovative solutions.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                I have hands-on experience in machine learning, malware analysis,
                and full-stack development. My technical interests span across
                cybersecurity, software engineering, and emerging technologies
                that can make a positive impact on the world.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-2xl font-semibold mb-4 flex items-center">
                <Heart className="mr-2 h-6 w-6 text-primary" />
                What I Love
              </h3>
              <div className="flex flex-wrap gap-2">
                {interests.map((interest) => (
                  <Badge
                    key={interest}
                    variant="secondary"
                    className="text-sm hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
                  >
                    {interest}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          {/* Education & Stats */}
          <div className="space-y-6 animate-slide-up delay-200">
            <Card className="card-hover">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <GraduationCap className="mr-3 h-8 w-8 text-primary" />
                  <div>
                    <h3 className="text-xl font-semibold">Education</h3>
                    <p className="text-muted-foreground">Academic Background</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <div>
                    <h4 className="font-medium">Bachelor's in Computer Science</h4>
                    <p className="text-sm text-muted-foreground">
                      Basaveshwar Engineering College • 2020-2024
                    </p>
                  </div>
                  <div>
                    <h4 className="font-medium">Relevant Coursework</h4>
                    <p className="text-sm text-muted-foreground">
                      Data Structures, Algorithms, Software Engineering, Database Systems, Web Development
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="card-hover">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  <Coffee className="mr-3 h-8 w-8 text-primary" />
                  <div>
                    <h3 className="text-xl font-semibold">Fun Facts</h3>
                    <p className="text-muted-foreground">Beyond Coding</p>
                  </div>
                </div>
                <div className="space-y-2 text-sm text-muted-foreground">
                  <p>☕ Coffee enthusiast - I run on caffeine and code</p>
                  <p>🎮 Gaming in spare time for creative inspiration</p>
                  <p>📚 Always reading about emerging technologies</p>
                  <p>🌱 Advocate for sustainable coding practices</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
