import { Component } from 'react';
import './Portfolio.css';

class Portfolio extends Component {
  constructor(props) {
    super(props);
    this.state = {
      projects: [
        {
          project_image: "",
          title: "E-commerce Website",
          description: "A full-stack e-commerce platform built with React and Node.js",
          technologies: ["React", "Node.js", "MongoDB", "CSS3"],
        },
        {
          project_image: "",
          title: "Task Management App",
          description: "A collaborative task management application with real-time updates",
          technologies: ["React", "Socket.io", "Express", "PostgreSQL"],
        },
      ]
    };
  }

  render() {
    return (
      <div className="portfolio-section">
        <h1 className="portfolio-title">My Portfolio</h1>
        <div className="portfolio-cards">
        {
          //Use this section to list your projects dynamically from state using the map function
          this.state.projects.map((project,projIndex)=>(
              <div key={projIndex} className="project-each">
                
                <div className="project-image">
                  <div className="project-image-placeholder">Project Image</div>
                </div>

                <div className="project-content">
                  <h2 className="project-title">{project.title}</h2>
                  <p className="project-description">{project.description}</p>
                  <div className="project-technologies">
                    {project.technologies.map((technology,techIndex)=>(
                      <span key={techIndex} className="tech-each">{technology}</span>
                    ))}
                  </div>

                  <div className="project-button">
                    <button className="button-demo">Live Demo</button>
                    <button className="button-code">View Code</button>
                  </div>

                </div>
              </div>
          ))
        }
        </div>
      </div>
    );
  }
}

export default Portfolio;