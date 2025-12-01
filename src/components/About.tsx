import { GraduationCap, Code, Database, Brain } from "lucide-react";

const About = () => {
  const highlights = [
    {
      //my name is sankumba
      icon: <GraduationCap className="h-8 w-8 text-primary" />,
      title: "Education",
      description: "Final-year Computer Science student with a foundation in Electromechanical Engineering"
    },
    {
      icon: <Code className="h-8 w-8 text-primary" />,
      title: "Development",
      description: "Proficient in Python development, building games, APIs, and automated solutions"
    },
    {
      icon: <Database className="h-8 w-8 text-primary" />,
      title: "Data Management",
      description: "Strong skills in SQL, PostgreSQL, and database design for data-driven applications"
    },
    {
      icon: <Brain className="h-8 w-8 text-primary" />,
      title: "Data Science",
      description: "Experienced with Pandas, Matplotlib, and data analysis for actionable insights"
    }
  ];

  return (
    <section id="about" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              About <span className="text-gradient">Me</span>
            </h2>
            <div className="w-20 h-1 bg-primary mx-auto mb-8"></div>
          </div>

          {/* Bio Section */}
          <div className="mb-16 slide-up">
            <div className="bg-card rounded-xl p-8 shadow-card border border-border">
              <p className="text-lg text-foreground leading-relaxed mb-4">
                I'm a passionate second-year Computer Science student with a 
                unique background in Electromechanical Engineering. This interdisciplinary
                 foundation gives me a distinct perspective on problem-solving, combining analytical 
                 thinking with technical expertise.
              </p>
              <p className="text-lg text-foreground leading-relaxed mb-4">
                My focus lies in <span className="text-primary font-semibold">cyber security</span> and 
                <span className="text-primary font-semibold"> digital forences </span>, where I've built 
                projects ranging from secure web applications to penetration testing tools and network defense 
                systems. I'm driven by the challenge of safeguarding digital assets and creating cybersecurity 
                solutions that make a real impact.
              </p>
              <p className="text-lg text-foreground leading-relaxed">
                Currently seeking <span className="text-primary font-semibold">internship</span> or 
                <span className="text-primary font-semibold"> entry-level opportunities</span> where 
                I can apply my skills in data analysis, software development, and analytics to solve 
                real-world problems and continue growing as a developer.
              </p>
            </div>
          </div>

          {/* Highlights Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((item, index) => (
              <div
                key={index}
                className="bg-card rounded-xl p-6 shadow-card border border-border hover:border-primary transition-all duration-300 hover:shadow-glow slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="mb-4">{item.icon}</div>
                <h3 className="text-xl font-semibold mb-2 text-foreground">
                  {item.title}
                </h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
