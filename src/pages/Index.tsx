import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Code2,
  Download,
  Mail,
  Github,
  Linkedin,
  User,
  Briefcase,
  ExternalLink,
  Bug,
  Palette,
  Globe,
  Smartphone,
  Coffee,
  Figma,
  PanelsTopLeft,
  Copy,
  X,
  SquareCode
} from "lucide-react";
import BatikScanner from "../assets/batikscanner.jpg";


const Index = () => {
  const skills = [
    { name: "HTML", icon: Globe },
    { name: "CSS", icon: Palette },
    { name: "JavaScript", icon: Code2 },
    { name: "React", icon: PanelsTopLeft },
    { name: "Kotlin", icon: Smartphone },
    { name: "Git", icon: Github },
    { name: "Figma", icon: Figma },
    { name: "Python", icon: SquareCode }
  ];

  const projects = [
    {
      image: BatikScanner,
      title: "KulTura",
      description: "An Machine Learning-based Cloud App for classifying Indonesian cultural elements",
      tech: ["Kotlin", "Figma", "API", "Retrofit"]
    },
    {
      image: BatikScanner,
      title: "BatikScanner",
      description: "An Machine Learning-based Android App for Batik Pattern Recognition",
      tech: ["Kotlin", "Python", "CNN", "TensorFlow Lite"]
    },
    {
      image: BatikScanner,
      title: "Koti",
      description: "A Static Business Profile Website for Kopi Koti Cafe",
      tech: ["HTML", "CSS", "JavaScript", "React"]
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
              Maulana Ilham Arizqi
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8">
              Informatics Graduate | Tech Enthusiast | Aspiring Developer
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
            <Button
              variant="outline"
              size="lg"
              className="group"
              onClick={() => {
                const heading = Array.from(document.querySelectorAll('h2')).find(h =>
                  h.textContent?.trim().includes('Get In Touch')
                );
                const section = heading?.closest('section');
                if (section) section.scrollIntoView({ behavior: 'smooth' });
              }}
            >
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
              <div className="grid md:grid-cols-1 gap-8 items-center">
                <div>
                  <Tabs defaultValue="id" className="w-full">
                    <TabsList className="mb-4">
                      <TabsTrigger value="id">ID</TabsTrigger>
                      <TabsTrigger value="en">EN</TabsTrigger>
                    </TabsList>
                    <TabsContent value="id" className="min-h-[220px]">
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
                    </TabsContent>
                    <TabsContent value="en" className="min-h-[220px]">
                      <h3 className="text-2xl font-semibold mb-4 text-primary">About Me</h3>
                      <p className="text-muted-foreground mb-4 leading-relaxed">
                        I am a fresh graduate from Informatics Engineering with a strong passion
                        for web and application development. During my studies, I have learned
                        various modern technologies and developed several projects to hone my coding skills.
                      </p>
                      <p className="text-muted-foreground leading-relaxed">
                        I am highly enthusiastic about starting a career as a developer and contributing
                        to an innovative team. I am always eager to learn and keep up with the latest technological developments.
                      </p>
                    </TabsContent>
                  </Tabs>
                </div>
                <div className="space-y-4 items-center">
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                    <Briefcase className="text-primary" size={20} />
                    <span>Informatika - Universitas Gunadarma</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                    <Bug className="text-primary" size={20} />
                    <span>Critical Thinking & Problem Solver</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                    <Code2 className="text-primary" size={20} />
                    <span>Passionate Developer</span>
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
              Skills & Interests
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto"></div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6 min-h-[150px]">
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
          <div className="grid md:grid-cols-3 gap-8 min-h-[200px]">
            {projects.map((project, index) => (
              <Card key={index} className="border-border hover:border-primary/50 transition-all duration-300 group">
                <CardContent className="p-6">
                  <div className="h-48 rounded-lg mb-4 overflow-hidden relative bg-gradient-to-br from-primary/20 to-accent/20 group-hover:from-primary/30 group-hover:to-accent/30 transition-all cursor-pointer min-h-[220px]">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover object-center"
                      onClick={() => {
                        const dlg = document.getElementById(`dlg-${index}`) as HTMLDialogElement | null;
                        if (dlg && typeof dlg.showModal === "function") dlg.showModal();
                        else if (dlg) dlg.setAttribute("open", "");
                      }}
                    />
                  </div>
                  <dialog
                    id={`dlg-${index}`}
                    className="p-0 m-15 lg max-w-7xl w-full rounded-lg">
                    <div className="p-1 lg relative">
                      <button
                        onClick={() => {
                          const dlg = document.getElementById(`dlg-${index}`) as HTMLDialogElement | null;
                          if (dlg) dlg.close();
                        }}
                        className="absolute top-2 right-2 z-20 bg-white/70 hover:bg-black/10 text-secondary px-2 py-1 rounded-lg"
                        aria-label="Close image"
                      >
                        <X size={30} />
                      </button>
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-auto max-h-[100vh] object-contain"
                      />
                    </div>
                  </dialog>
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors cursor-default">{project.title}</h3>
                  <p className="text-muted-foreground mb-4 cursor-default">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4 cursor-default">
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
            <h2 className="text-3xl md:text-4xl font-bold mb-4 flex items-center justify-center gap-3 cursor-default">
              <Mail className="text-primary" />
              Get In Touch
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto"></div>
          </div>
          <div>
            <div className="max-w-2xl mx-auto mb-4">
              <h3 className="text-2xl font-semibold mb-6 cursor-default">Connect With Me</h3>
              <div className="space-y-4">
                <Card className="border-border hover:border-primary/50 transition-colors">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4 cursor-default">
                      <div className="p-3 bg-primary/20 rounded-lg">
                        <Mail className="text-primary" size={20} />
                      </div>
                      <div className="flex items-center justify-between w-full">
                        <div>
                          <h4 className="font-medium">Email</h4>
                          <p className="text-muted-foreground">kikimaulana935@gmail.com</p>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => navigator.clipboard.writeText("kikimaulana935@gmail.com")}
                          className="text-muted-foreground hover:text-primary"
                        >
                          <Copy size={16} />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="border-border hover:border-primary/50 transition-colors">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4 cursor-default">
                      <div className="p-3 bg-primary/20 rounded-lg">
                        <Linkedin className="text-primary" size={20} />
                      </div>
                      <div className="flex items-center justify-between w-full">
                        <div>
                          <h4 className="font-medium">LinkedIn</h4>
                          <p className="text-muted-foreground">linkedin.com/in/ariizqii</p>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => window.open("https://linkedin.com/in/ariizqii", "_blank")}
                          className="text-muted-foreground hover:text-primary"
                        >
                          <ExternalLink size={16} />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="border-border hover:border-primary/50 transition-colors">
                  <CardContent className="p-4">
                    <div className="flex items-center gap-4 cursor-default">
                      <div className="p-3 bg-primary/20 rounded-lg">
                        <Github className="text-primary" size={20} />
                      </div>
                      <div className="flex items-center justify-between w-full">
                        <div>
                          <h4 className="font-medium">GitHub</h4>
                          <p className="text-muted-foreground">github.com/Aiirizz</p>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => window.open("https://github.com/Aiirizz", "_blank")}
                          className="text-muted-foreground hover:text-primary"
                        >
                          <ExternalLink size={16} />
                        </Button>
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
      <footer className="py-8 px-6 border-t border-border cursor-default">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-muted-foreground">©{new Date().getFullYear()} Maulana Ilham Arizqi</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
