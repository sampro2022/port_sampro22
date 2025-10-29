import { Code, Database, BarChart, FileCode, Server, GitBranch } from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: <Code className="h-8 w-8 text-primary" />,
      skills: [
        { name: "Python", level: 60 },
        { name: "SQL", level: 70 },
        { name: "JavaScript", level: 25 },
      ]
    },
    {
      title: "Data Science & Analysis",
      icon: <BarChart className="h-8 w-8 text-primary" />,
      skills: [
        { name: "Pandas", level: 50 },
        { name: "Matplotlib", level: 25 },
        { name: "NumPy", level: 50 },
      ]
    },
    {
      title: "Databases",
      icon: <Database className="h-8 w-8 text-primary" />,
      skills: [
        { name: "PostgreSQL", level: 85 },
        { name: "MySQL", level: 80 },

      ]
    },
    {
      title: "Tools & Technologies",
      icon: <FileCode className="h-8 w-8 text-primary" />,
      skills: [
        { name: "Git", level: 85 },
        { name: "Wireshark", level: 80 },
        { name: "Google secop", level: 80 },
        { name: "Virus Total", level: 80 },
         { name: "Linux", level: 60 },
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Skills & <span className="text-gradient">Expertise</span>
            </h2>
            <div className="w-20 h-1 bg-primary mx-auto mb-8"></div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Technical proficiencies across data science, development, and analytics
            </p>
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {skillCategories.map((category, categoryIndex) => (
              <div
                key={categoryIndex}
                className="bg-card rounded-xl p-8 shadow-card border border-border hover:border-primary transition-all duration-300 slide-up"
                style={{ animationDelay: `${categoryIndex * 0.1}s` }}
              >
                {/* Category Header */}
                <div className="flex items-center gap-4 mb-6">
                  {category.icon}
                  <h3 className="text-2xl font-semibold text-foreground">
                    {category.title}
                  </h3>
                </div>

                {/* Skills List */}
                <div className="space-y-6">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex}>
                      <div className="flex justify-between mb-2">
                        <span className="text-foreground font-medium">
                          {skill.name}
                        </span>
                        <span className="text-primary font-semibold">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
                        <div
                          className="bg-gradient-to-r from-primary to-primary/70 h-full rounded-full transition-all duration-1000 ease-out"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Additional Skills Tags */}
          <div className="mt-12 text-center slide-up">
            <h4 className="text-xl font-semibold mb-6 text-foreground">
              Additional Technologies
            </h4>
            <div className="flex flex-wrap justify-center gap-3">
              {["Jupyter", "VS Code", "Linux", "REST APIs", "JSON"].map((tech, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-card text-foreground rounded-full border border-border hover:border-primary hover:shadow-glow transition-all duration-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
