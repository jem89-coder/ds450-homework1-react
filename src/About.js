import { Component } from 'react';
import './About.css';

class About extends Component {
  about_summaries = [
    "Hello! I'm a passionate developer with a love for creating innovative solutions and beautiful user experiences. I enjoy working with modern technologies and constantly learning new skills.",
    "With a background in computer science and a keen eye for design, I strive to bridge the gap between functionality and aesthetics in every project I work on."
  ]
  skillset = ["React", "JavaScript", "CSS3", "HTML5", "Node.js", "Git"]

  AboutView() {
    return (
      <div>
        <div className="summary-points">
          {this.about_summaries.map((d, i) => (
            <p key={i}>{d}</p>
          ))}
        </div>

        <div className="skills-section">
          <h2 className="skillset-title">Skills & Technologies</h2>
          <div className="skills-points">
            {this.skillset.map((d,i)=>(
              <p key={i}>{d}</p>
            ))}
          </div>
        </div>
      </div>
    )
  }

  PhotoView() {
    return (
      <div className="about-image">
        <div className="image-placeholder">Your Photo</div>
      </div>
    )
  }

  render() {
    return (
      <div className="about-section">
        <h1 className="about-title">About Me</h1>

        <div className="about-summary">
          {this.AboutView()}
        </div>

        <div className="personal-photo-section">
          {this.PhotoView()}
        </div>
      </div>
    );
  }
}

export default About;