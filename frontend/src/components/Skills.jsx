import React from 'react';
import { Code, Users, BarChart3, MessageSquare, Target, Zap } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      category: "Technical Skills",
      icon: <Code size={32} />,
      skills: [
        { name: "MS Office Suite", level: 95 },
        { name: "MS Excel (Advanced)", level: 90 },
        { name: "JMP Software", level: 85 },
        { name: "CRM Systems", level: 88 },
        { name: "AI Tools (ChatGPT)", level: 80 }
      ]
    },
    {
      category: "Business Development",
      icon: <Target size={32} />,
      skills: [
        { name: "Client Prospecting", level: 92 },
        { name: "B2B Sales", level: 90 },
        { name: "Account Management", level: 88 },
        { name: "Cold Calling", level: 85 },
        { name: "Revenue Generation", level: 87 }
      ]
    },
    {
      category: "Leadership & Management",
      icon: <Users size={32} />,
      skills: [
        { name: "Team Leadership", level: 90 },
        { name: "Stakeholder Management", level: 88 },
        { name: "Performance Tracking", level: 85 },
        { name: "Talent Acquisition", level: 82 },
        { name: "Project Management", level: 85 }
      ]
    },
    {
      category: "Communication & Analytics",
      icon: <BarChart3 size={32} />,
      skills: [
        { name: "Client Relationship Management", level: 93 },
        { name: "Marketing Analytics", level: 80 },
        { name: "Problem Solving", level: 88 },
        { name: "Interpersonal Skills", level: 95 },
        { name: "Presentation Skills", level: 87 }
      ]
    }
  ];

  return (
    <section className="skills-section">
      <div className="container">
        <div className="section-header">
          <h2 className="heading-2">Skills & Expertise</h2>
          <div className="section-divider"></div>
          <p className="body-large text-center max-w-3xl mx-auto">
            A comprehensive skill set combining technical proficiency, business acumen, 
            and leadership capabilities developed through academic excellence and professional experience.
          </p>
        </div>

        <div className="skills-grid">
          {skillCategories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="skill-category-card">
              <div className="skill-category-header">
                <div className="skill-category-icon">
                  {category.icon}
                </div>
                <h3 className="heading-5">{category.category}</h3>
              </div>
              
              <div className="skills-list">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="skill-item">
                    <div className="skill-info">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-percentage">{skill.level}%</span>
                    </div>
                    <div className="skill-progress">
                      <div 
                        className="skill-progress-bar"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;