import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { 
  Code2, 
  Download, 
  Mail, 
  Github, 
  Linkedin, 
  User, 
  Briefcase, 
  ExternalLink,
  Monitor,
  Database,
  Palette,
  Globe,
  Smartphone,
  Coffee
} from "lucide-react";

const Index = () => {
  const skills = [
    { name: "HTML", icon: Globe },
    { name: "CSS", icon: Palette },
    { name: "JavaScript", icon: Code2 },
    { name: "React", icon: Monitor },
    { name: "Tailwind CSS", icon: Palette },
    { name: "Node.js", icon: Database },
    { name: "Git", icon: Github },
    { name: "Responsive Design", icon: Smartphone }
  ];

  const projects = [
    {
      title: "E-Commerce Website",
      description: "Modern e-commerce platform dengan React dan Tailwind CSS",
      tech: ["React", "Tailwind", "JavaScript"]
    },
    {
      title: "Todo App",
      description: "Aplikasi manajemen tugas dengan fitur CRUD lengkap",
      tech: ["React", "LocalStorage", "CSS"]
    },
    {
      title: "Weather App",
      description: "Aplikasi cuaca dengan integrasi API real-time",
      tech: ["JavaScript", "API", "CSS"]
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-background to-card"></div>
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <div className="mb-8">
            <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center">
              <Code2 size={64} className="text-primary-foreground" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              John Doe
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8">
              Fresh Graduate | Aspiring Developer
            </p>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Passionate about creating innovative web solutions and turning ideas into reality through code
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="group">
              <Download className="mr-2 h-4 w-4 group-hover:translate-y-0.5 transition-transform" />
              Download CV
            </Button>
            <Button variant="outline" size="lg" className="group">
              <Mail className="mr-2 h-4 w-4 group-hover:scale-110 transition-transform" />
              Contact Me
            </Button>
          </div>
        </div>
      </section>

      {/* About Me Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 flex items-center justify-center gap-3">
              <User className="text-primary" />
              About Me
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto"></div>
          </div>
          <Card className="border-border">
            <CardContent className="p-8">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div>
                  <h3 className="text-2xl font-semibold mb-4 text-primary">Tentang Saya</h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    Saya adalah fresh graduate dari jurusan Teknik Informatika dengan passion yang besar 
                    dalam pengembangan web dan aplikasi. Selama masa kuliah, saya telah mempelajari 
                    berbagai teknologi modern dan mengembangkan beberapa proyek untuk mengasah kemampuan coding.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Saya sangat antusias untuk memulai karier sebagai developer dan berkontribusi 
                    dalam tim yang inovatif. Selalu eager to learn dan mengikuti perkembangan teknologi terbaru.
                  </p>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                    <Briefcase className="text-primary" size={20} />
                    <span>Fresh Graduate - Teknik Informatika</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                    <Coffee className="text-primary" size={20} />
                    <span>Coffee Enthusiast & Problem Solver</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                    <Code2 className="text-primary" size={20} />
                    <span>Passionate Web Developer</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 px-6 bg-card/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 flex items-center justify-center gap-3">
              <Code2 className="text-primary" />
              Skills & Technologies
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto"></div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {skills.map((skill, index) => {
              const IconComponent = skill.icon;
              return (
                <Card key={index} className="border-border hover:border-primary/50 transition-all duration-300 group cursor-pointer">
                  <CardContent className="p-6 text-center">
                    <IconComponent className="mx-auto mb-3 text-primary group-hover:scale-110 transition-transform" size={32} />
                    <h3 className="font-semibold group-hover:text-primary transition-colors">{skill.name}</h3>
                  </CardContent>
                </Card>
              );
            })}
          </div>
          <div className="text-center">
            <h3 className="text-xl font-semibold mb-6">Soft Skills</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {["Problem Solving", "Team Work", "Communication", "Time Management", "Adaptability", "Critical Thinking"].map((soft, index) => (
                <Badge key={index} variant="secondary" className="px-4 py-2 text-sm hover:bg-primary hover:text-primary-foreground transition-colors cursor-pointer">
                  {soft}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 flex items-center justify-center gap-3">
              <Briefcase className="text-primary" />
              Projects & Portfolio
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto"></div>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card key={index} className="border-border hover:border-primary/50 transition-all duration-300 group">
                <CardContent className="p-6">
                  <div className="h-48 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg mb-4 flex items-center justify-center group-hover:from-primary/30 group-hover:to-accent/30 transition-all">
                    <Monitor className="text-primary/70" size={48} />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
                  <p className="text-muted-foreground mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech, techIndex) => (
                      <Badge key={techIndex} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <Button variant="outline" size="sm" className="w-full group/btn">
                    <ExternalLink className="mr-2 h-3 w-3 group-hover/btn:translate-x-0.5 transition-transform" />
                    View Project
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 px-6 bg-card/50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 flex items-center justify-center gap-3">
              <Mail className="text-primary" />
              Get In Touch
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto"></div>
          </div>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-semibold mb-6">Contact Form</h3>
              <form className="space-y-6">
                <div>
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" placeholder="Your name" className="mt-2" />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="your.email@example.com" className="mt-2" />
                </div>
                <div>
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" placeholder="Your message..." className="mt-2 min-h-[120px]" />
                </div>
                <Button className="w-full" size="lg">
                  <Mail className="mr-2 h-4 w-4" />
                  Send Message
                </Button>
              </form>
            </div>
            <div>
              <h3 className="text-2xl font-semibold mb-6">Connect With Me</h3>
              <div className="space-y-4">
                <Card className="border-border hover:border-primary/50 transition-colors">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-primary/20 rounded-lg">
                        <Mail className="text-primary" size={20} />
                      </div>
                      <div>
                        <h4 className="font-medium">Email</h4>
                        <p className="text-muted-foreground">john.doe@example.com</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="border-border hover:border-primary/50 transition-colors">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-primary/20 rounded-lg">
                        <Linkedin className="text-primary" size={20} />
                      </div>
                      <div>
                        <h4 className="font-medium">LinkedIn</h4>
                        <p className="text-muted-foreground">linkedin.com/in/johndoe</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="border-border hover:border-primary/50 transition-colors">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-primary/20 rounded-lg">
                        <Github className="text-primary" size={20} />
                      </div>
                      <div>
                        <h4 className="font-medium">GitHub</h4>
                        <p className="text-muted-foreground">github.com/johndoe</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-border">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-muted-foreground">© 2024 John Doe. Built with React & Tailwind CSS</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
