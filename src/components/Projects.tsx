import { ExternalLink, Github } from "lucide-react";
import { Button } from "./ui/button";
import gameImage from "@/assets/project-game.jpg";
import dataImage from "@/assets/project-data.jpg";
import databaseImage from "@/assets/project-database.jpg";

const Projects = () => {
  const projects = [
    {
      title: "Python Game Project",
      description: "An interactive game built with Python featuring engaging gameplay mechanics, score tracking, and dynamic user interactions. Demonstrates OOP principles and game development fundamentals.",
      image: gameImage,
      tags: ["Python", "Pygame", "OOP","loops"],
      github: "https://github.com/yourusername/project1",
      demo: "#"
    },
    {
      title: "Data Analysis API",
      description: "RESTful API for data processing and analysis, integrating multiple data sources. Features data visualization endpoints using Pandas and Matplotlib for statistical insights.",
      image: dataImage,
      tags: ["Python", "Flask", "Pandas", "APIs"],
      github: "https://github.com/yourusername/project2",
      demo: "#"
    },
    {
      title: "SQL Database System",
      description: "Comprehensive database design and implementation for inventory management. Includes complex queries, stored procedures, and optimized indexing for performance.",
      image: databaseImage,
      tags: ["SQL", "PostgreSQL", "Database Design"],
      github: "https://github.com/yourusername/project3",
      demo: "#"
    }
  ];

  return (
    <section id="projects" className="py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Featured <span className="text-gradient">Projects</span>
            </h2>
            <div className="w-20 h-1 bg-primary mx-auto mb-8"></div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A showcase of my work in Python development, data analysis, and database management
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-card rounded-xl overflow-hidden shadow-card border border-border hover:border-primary transition-all duration-300 hover:shadow-glow slide-up group"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Project Image */}
                <div className="relative overflow-hidden h-48">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-60"></div>
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-3 text-foreground">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 line-clamp-3">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full border border-primary/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="flex gap-4">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                      asChild
                    >
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <Github className="mr-2 h-4 w-4" />
                        Code
                      </a>
                    </Button>
                    <Button
                      size="sm"
                      className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
                      asChild
                    >
                      <a href={project.demo} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Demo
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
