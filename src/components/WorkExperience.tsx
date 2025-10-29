import { Briefcase, Calendar, MapPin } from "lucide-react";

const WorkExperience = () => {
  const experiences = [
    {
      role: "Data Analyst Intern",
      company: "Tech Company Name",
      location: "City, Country",
      period: "June 2024 - August 2024",
      description: [
        "Analyzed large datasets using Python and Pandas to identify trends and patterns, contributing to data-driven decision making",
        "Created interactive dashboards and visualizations using Matplotlib and Seaborn for stakeholder presentations",
        "Collaborated with cross-functional teams to optimize database queries, improving report generation speed by 30%",
        "Automated data collection processes using Python scripts and APIs, reducing manual work by 15 hours per week"
      ],
      technologies: ["Python", "Pandas", "SQL", "Matplotlib", "Excel"]
    },
    
   
  ];

  return (
    <section id="experience" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Work <span className="text-gradient">Experience</span>
            </h2>
            <div className="w-20 h-1 bg-primary mx-auto mb-8"></div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Professional experiences in data analysis, Python development, and research
            </p>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Vertical line */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-border"></div>

            {/* Experience Items */}
            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <div
                  key={index}
                  className={`relative slide-up ${
                    index % 2 === 0 ? "md:pr-1/2" : "md:pl-1/2 md:ml-auto"
                  }`}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {/* Timeline dot */}
                  <div className="hidden md:block absolute top-8 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background z-10 shadow-glow"></div>

                  {/* Content Card */}
                  <div
                    className={`bg-card rounded-xl p-6 md:p-8 shadow-card border border-border hover:border-primary transition-all duration-300 hover:shadow-glow ${
                      index % 2 === 0 ? "md:mr-8" : "md:ml-8"
                    }`}
                  >
                    {/* Header */}
                    <div className="mb-4">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="text-2xl font-bold text-foreground flex-1">
                          {exp.role}
                        </h3>
                        <Briefcase className="h-6 w-6 text-primary ml-2 flex-shrink-0" />
                      </div>
                      <p className="text-lg text-primary font-semibold mb-3">
                        {exp.company}
                      </p>
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          {exp.period}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    {/* Description */}
                    <ul className="space-y-2 mb-6">
                      {exp.description.map((item, i) => (
                        <li
                          key={i}
                          className="text-foreground flex items-start gap-2"
                        >
                          <span className="text-primary mt-1.5 flex-shrink-0">▸</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full border border-primary/20"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Add your own message */}
          <div className="mt-12 text-center slide-up" style={{ animationDelay: "0.3s" }}>
            <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-lg p-6 border border-primary/20 max-w-2xl mx-auto">
              <p className="text-muted-foreground italic">
                Looking for internship or entry-level opportunities to apply my skills in cyberspace 
                 and forensics analysis. Open to full-time positions starting [currently available].
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkExperience;
