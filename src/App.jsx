
import './App.css';
import myProfile from './assets/GradPic2.jpg';
import myProfile2 from './assets/GradPicEdit.jpg';
import ProjectCard from "./components/ProjectCard";
import portfolio from './assets/projects/portfolio.jpg';
import weather from './assets/projects/weather.jpg';
import todo from './assets/projects/todo.jpg';
import motofuel from './assets/projects/motofuel.jpg';


export default function App() {

  const projects = [
    {
      title: "Developer Portfolio",
      image: portfolio,
      tech: ["React", "CSS", "Responsive"],
      description:
        "A personal portfolio built with React featuring responsive layouts and reusable components.",
      github: "https://github.com/ThreeSixty360",
      demo: "#",
    },

    {
      title: "Weather App",
      image: weather,
      tech: ["React", "API", "CSS"],
      description:
        "Weather application using the OpenWeather API with live weather search.",
      github: "#",
      demo: "#",
    },

    {
      title: "Todo App",
      image: todo,
      tech: ["React", "useState", "JavaScript"],
      description:
        "Task management application demonstrating React state management.",
      github: "#",
      demo: "#",
    },

    {
      title: "MotoFuel Calculator",
      image: motofuel,
      tech: ["React", "JavaScript", "CSS"],
      description: "Calculate fuel cost, fuel range, and peso per kilometer for motorcycles.",
      github: "#",
      demo: "#"
    }
  ];

  return (
    <>
      <nav className="navbar">
        <div className="logo">
          <span className="logo-dot"></span>
          Raymond Gantala
        </div>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <main className="main-content" id="about">
        <section className="container_1" id="hero">
          <div className="hero-text">
            <div className="status-badge">
              🟢 Open to Junior Software Developer Opportunities
            </div>
            <p className="greeting">👋 Hello, I'm</p>

            <h1>Raymond Gantala</h1>

            <h2 className="hero-role">
              Junior Software Developer
            </h2>

            <p className="hero-description">
              Computer Engineering graduate focused on building responsive, user-friendly web applications with React, JavaScript, and Python.
              Currently looking for my first Junior Software Developer opportunity while continuously learning through real-world projects.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="btn primary">
                🚀 View Projects
              </a>

              <a
                href="/IT_Support_Resume_2x2(ATS).pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn secondary"
              >
                📄 View Resume
              </a>
            </div>
            <div className="scroll-indicator">
              ↓ Scroll Down
            </div>

            <div className="tech-stack">
              <span>HTML</span>
              <span>CSS</span>
              <span>JavaScript</span>
              <span>React</span>
              <span>Python</span>
            </div>

          </div>

          <div className="hero-image">
            <img
              src={myProfile}
              alt="Raymond Gantala"
              className="pfp pfp-default"
            />

            <img
              src={myProfile2}
              alt="Raymond Gantala"
              className="pfp pfp-hover"
            />
          </div>

        </section>

        <section className="projects" id="projects">
          <div className="section-heading">
            <p className="section-label">FEATURED PROJECTS</p>
            <h2>Things I've Built</h2>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <ProjectCard
                key={project.title}
                title={project.title}
                image={project.image}
                tech={project.tech}
                description={project.description}
                github={project.github}
                demo={project.demo}
              />
            ))}
          </div>
        </section>

        <section className="contact" id="contact">
          <h2>Contact</h2>
          <p>+63 0900 000 0000</p>

          <div className="social-links">
            <a href="https://github.com/ThreeSixty360">GitHub</a>
            <a href="https://linkedin.com/in/yourusername">LinkedIn</a>
            <a href="mailto:rcgantala99@gmail.com">Email</a>
          </div>

        </section>



      </main>
      <footer className="footer">
        <p>&copy; 2024 Raymond Gantala. All rights reserved.</p>
      </footer>
    </>
  );
}