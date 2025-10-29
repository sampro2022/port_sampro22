import { Download, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "./ui/button";
import heroImage from "@/assets/hero.jpg";
import profileImage from "@/assets/profile.jpg";

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16"
    >
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/80 to-background"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-16">
          {/* Profile Image */}
          <div className="fade-in">
            <div className="relative">
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl"></div>
              <img
                src={profileImage}
                alt="Profile"
                className="relative w-64 h-64 rounded-full object-cover border-4 border-primary glow"
              />
            </div>
          </div>

          {/* Text Content */}
          <div className="text-center md:text-left max-w-2xl slide-up">
            <h1 className="text-5xl md:text-7xl font-bold mb-4">
              sankumba <span className="text-gradient">Balajo</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-2">
              Cyber security analyst 
            </p>
            <p className="text-lg text-muted-foreground mb-8">
              Second-year Computer Science student specializing in Python
              development, data analytics, and building intelligent solutions
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 justify-center md:justify-start mb-8">
              
              <Button
                asChild
                className="bg-primary text-primary-foreground hover:bg-primary/90 glow"
              >
                <a href="Resume.pdf" download="Chakeur_Resume.pdf">
                  <Download className="mr-2 h-5 w-5" />
                  Download CV
                </a>
              </Button>

              <Button
                  asChild
                  variant="outline"
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                >
                  <a href="mailto:yourname@example.com?subject=Portfolio Contact&body=Hi Chakeur, I saw your portfolio and...">
                    <Mail className="mr-2 h-5 w-5" />
                    Contact Me
                  </a>
              </Button>
            </div>


            {/* Social Links */}
            <div className="flex gap-4 justify-center md:justify-start">
              <a
                href="https://github.com/oussamachakeur"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground hover:text-primary transition-colors duration-300"
              >
                <Github className="h-6 w-6" />
              </a>
              <a
                href="https://github.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground hover:text-primary transition-colors duration-300"
              >
                <Linkedin className="h-6 w-6" />
              </a>
              <a
                href="mailto:chakeuroussama@gmail.com"
                className="text-foreground hover:text-primary transition-colors duration-300"
              >
                <Mail className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
