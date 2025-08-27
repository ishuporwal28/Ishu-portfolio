import React from 'react';
import { ExternalLink, Github, Award, FileText, TrendingUp } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "Research Report on Overview of Hotels and Restaurants in B2B Sales",
      category: "Business Research",
      description: "Comprehensive analysis of B2B sales strategies and market dynamics in the hospitality industry. Conducted in-depth research on hotels and restaurants sales processes, identifying key opportunities and challenges in B2B market penetration.",
      technologies: ["Market Research", "Data Analysis", "B2B Strategy", "Industry Analysis"],
      achievements: [
        "Identified 40+ key success factors in hospitality B2B sales",
        "Developed strategic recommendations for market expansion"
      ],
      icon: <TrendingUp size={24} />,
      status: "Research Complete"
    },
    {
      title: "Sustainability in Practice: Women's Menstrual Health Solutions", 
      category: "Social Impact Research",
      description: "Researched and developed sustainable solutions for challenges faced by young girls and women during menstruation. Focused on creating accessible, environmentally-friendly healthcare solutions and addressing societal barriers.",
      technologies: ["Primary Research", "Survey Design", "Sustainability Analysis", "Social Impact Assessment"],
      achievements: [
        "Surveyed 200+ participants across demographics",
        "Proposed 5 sustainable solution frameworks for menstrual health"
      ],
      icon: <Award size={24} />,
      status: "Published"
    },
    {
      title: "CRM Optimization Framework",
      category: "Process Improvement", 
      description: "Designed and implemented customer relationship management processes that improved client retention and streamlined sales operations during tenure at Bhash Software Labs.",
      technologies: ["CRM Systems", "Process Design", "Sales Automation", "Performance Analytics"],
      achievements: [
        "Improved client retention rate by 35%",
        "Reduced sales cycle time by 25%"
      ],
      icon: <FileText size={24} />,
      status: "Implemented"
    },
    {
      title: "Inside Sales Excellence Framework",
      category: "Sales Strategy",
      description: "Developing comprehensive inside sales strategies at Bione Ventures, focusing on lead generation, client acquisition, and revenue optimization for B2B markets.",
      technologies: ["Sales Strategy", "Lead Generation", "Client Acquisition", "Revenue Optimization"],
      achievements: [
        "Implementing data-driven sales approaches",
        "Building scalable client acquisition processes"
      ],
      icon: <ExternalLink size={24} />,
      status: "Ongoing"
    }
  ];

  const certifications = [
    {
      name: "Know Your Customers",
      provider: "Coursera",
      category: "Customer Analytics"
    },
    {
      name: "Marketing Analytics",
      provider: "Coursera", 
      category: "Data Analysis"
    },
    {
      name: "Effective Problem Solving and Decision Making",
      provider: "Coursera",
      category: "Leadership"
    },
    {
      name: "ChatGPT & AI Tools Workshop",
      provider: "Be10x",
      category: "Technology"
    },
    {
      name: "ChatGPT & AI Hacks with MS Office",
      provider: "Skill Nation",
      category: "Productivity"
    }
  ];

  return (
    <section className="projects-section">
      <div className="container">
        <div className="section-header">
          <h2 className="heading-2">Projects & Research</h2>
          <div className="section-divider"></div>
          <p className="body-large text-center max-w-3xl mx-auto">
            A collection of impactful projects, research initiatives, and strategic implementations 
            that demonstrate my ability to drive business results and create meaningful solutions.
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-header">
                <div className="project-icon">
                  {project.icon}
                </div>
                <div className="project-status">
                  {project.status}
                </div>
              </div>
              
              <div className="project-content">
                <span className="project-category">{project.category}</span>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                
                <div className="project-technologies">
                  {project.technologies.map((tech, techIndex) => (
                    <span key={techIndex} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="project-achievements">
                  <h4 className="achievements-title">Key Outcomes:</h4>
                  <ul className="achievements-list-compact">
                    {project.achievements.map((achievement, achIndex) => (
                      <li key={achIndex} className="achievement-compact">
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="certifications-section">
          <h3 className="heading-3">Professional Certifications</h3>
          <div className="certifications-grid">
            {certifications.map((cert, index) => (
              <div key={index} className="certification-card">
                <div className="certification-info">
                  <h4 className="certification-name">{cert.name}</h4>
                  <p className="certification-provider">{cert.provider}</p>
                  <span className="certification-category">{cert.category}</span>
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