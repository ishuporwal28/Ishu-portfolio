import React from 'react';
import { ExternalLink, Github, Award, FileText, TrendingUp } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "B2B Sales Strategy Dashboard",
      category: "Business Analytics",
      description: "Comprehensive analysis and strategic recommendations for hotels and restaurants in B2B sales. Created data-driven insights to optimize client acquisition and revenue generation strategies.",
      technologies: ["Excel", "JMP Software", "Data Analytics", "Market Research"],
      achievements: [
        "Identified 40% improvement opportunities in client acquisition",
        "Developed actionable recommendations for revenue optimization"
      ],
      icon: <TrendingUp size={24} />,
      status: "Research Complete"
    },
    {
      title: "Women's Health Sustainability Initiative", 
      category: "Social Impact Research",
      description: "Researched and developed solutions for challenges faced by young girls and women during menstruation. Focused on sustainability practices and accessible healthcare solutions.",
      technologies: ["Primary Research", "Survey Design", "Data Analysis", "Solution Architecture"],
      achievements: [
        "Surveyed 200+ participants across demographics",
        "Proposed 5 sustainable solution frameworks"
      ],
      icon: <Award size={24} />,
      status: "Published"
    },
    {
      title: "CRM Optimization Framework",
      category: "Process Improvement", 
      description: "Designed and implemented customer relationship management processes that improved client retention and streamlined sales operations for B2B software solutions.",
      technologies: ["CRM Systems", "Process Design", "Automation", "Performance Analytics"],
      achievements: [
        "Improved client retention rate by 35%",
        "Reduced sales cycle time by 25%"
      ],
      icon: <FileText size={24} />,
      status: "Implemented"
    },
    {
      title: "Digital Transformation in Healthcare Accounts",
      category: "Account Management",
      description: "Led digital transformation initiatives for hospital accounts at Bajaj Finserv Health, focusing on technology adoption and process modernization.",
      technologies: ["Digital Strategy", "Stakeholder Management", "Change Management", "Technology Integration"],
      achievements: [
        "Successfully onboarded 15+ healthcare institutions",
        "Achieved 95% client satisfaction rate"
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