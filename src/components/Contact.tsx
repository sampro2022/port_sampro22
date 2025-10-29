import { Mail, Linkedin, Github, Download, MapPin, Phone } from "lucide-react";
import { Button } from "./ui/button";

const Contact = () => {
  const contactInfo = [
    {
      icon: <Mail className="h-6 w-6" />,
      label: "Email",
      value: "sankungb8@gamil.com",
      link: "mailto:sankungb8@gmail.com"
    },
    {
      icon: <Phone className="h-6 w-6" />,
      label: "Phone",
      value: "+2202105505",
      link: "tel:+2202105505"
    },
    {
      icon: <MapPin className="h-6 w-6" />,
      label: "Location",
      value: "alor setar Kedah, Malaysia",
      link: null
    }
  ];

  const socialLinks = [
    {
      icon: <Github className="h-8 w-8" />,
      name: "GitHub",
      url: "https://github.com/oussamachakeur",
      username: "@oussamachakeur"
    },
    {
      icon: <Linkedin className="h-8 w-8" />,
      name: "LinkedIn",
      url: "https://linkedin.com/in/chakeur-oussama",
      username: "oussama chakeur"
    }
  ];

  return (
    <section id="contact" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Get In <span className="text-gradient">Touch</span>
            </h2>
            <div className="w-20 h-1 bg-primary mx-auto mb-8"></div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              I'm actively seeking opportunities in data science, software development, 
              and analytics. Let's connect!
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="slide-up">
              <div className="bg-card rounded-xl p-8 shadow-card border border-border">
                <h3 className="text-2xl font-bold mb-6 text-foreground">
                  Contact Information
                </h3>
                
                <div className="space-y-6 mb-8">
                  {contactInfo.map((info, index) => (
                    <div key={index} className="flex items-start gap-4">
                      <div className="text-primary mt-1">{info.icon}</div>
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">
                          {info.label}
                        </p>
                        {info.link ? (
                          <a
                            href={info.link}
                            className="text-foreground hover:text-primary transition-colors duration-300 font-medium"
                          >
                            {info.value}
                          </a>
                        ) : (
                          <p className="text-foreground font-medium">
                            {info.value}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* CV Download */}
                <Button
                asChild
                className="bg-primary text-primary-foreground hover:bg-primary/90 glow"
              >
                <a href="Resume.pdf" download="Sankumba_Resume.pdf">
                  <Download className="mr-2 h-5 w-5" />
                  Download CV
                </a>
              </Button>
              </div>
            </div>

            {/* Social Links */}
            <div className="slide-up" style={{ animationDelay: "0.1s" }}>
              <div className="bg-card rounded-xl p-8 shadow-card border border-border h-full">
                <h3 className="text-2xl font-bold mb-6 text-foreground">
                  Connect With Me
                </h3>
                
                <div className="space-y-6 mb-8">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 p-4 bg-secondary/50 rounded-lg border border-border hover:border-primary transition-all duration-300 hover:shadow-glow group"
                    >
                      <div className="text-foreground group-hover:text-primary transition-colors duration-300">
                        {social.icon}
                      </div>
                      <div>
                        <p className="text-foreground font-semibold mb-1">
                          {social.name}
                        </p>
                        <p className="text-muted-foreground text-sm">
                          {social.username}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>

                {/* Call to Action */}
                <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-lg p-6 border border-primary/20">
                  <p className="text-foreground font-medium mb-4">
                    Interested in working together or have a question?
                  </p>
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
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
