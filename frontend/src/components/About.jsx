import React from 'react';
import { Briefcase, GraduationCap, Users, TrendingUp } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: <GraduationCap size={28} />,
      title: "Educational Background",
      description: "MBA from LM Thapar, BBA from Mount Carmel College"
    },
    {
      icon: <Briefcase size={28} />,
      title: "6+ Months Experience",
      description: "Inside Sales & Customer Relationship Management"
    },
    {
      icon: <Users size={28} />,
      title: "Communication Skills",
      description: "Strong interpersonal and client engagement abilities"
    },
    {
      icon: <TrendingUp size={28} />,
      title: "Sales Professional",
      description: "Proven track record in B2C health tech sales"
    }
  ];

  return (
    <section className="about-section">
      <div className="container">
        <div className="section-header">
          <h2 className="heading-2">About Me</h2>
          <div className="section-divider"></div>
        </div>
        
        <div className="about-grid">
          <div className="about-content">
            <h3 className="heading-4 mb-6">Driving Business Growth Through Strategic Relationships</h3>
            <p className="body-large mb-6">
              I'm an innovative and people-focused MBA professional with a passion for creating 
              strategic solutions that drive business growth. My educational journey includes an MBA 
              from LM Thapar School of Management and BBA from Mount Carmel College, Bangalore.
            </p>
            <p className="body-medium mb-6">
              Currently serving as Inside Sales Executive at BIONE VENTURES, Bangalore, specializing 
              in B2C sales for genetic and microbiome testing services. My expertise spans across 
              consultative selling, customer relationship management, and health tech solutions.
            </p>
            <p className="body-medium">
              I'm enthusiastic about leveraging my skills in customer engagement, product knowledge, 
              and sales strategy to help individuals make informed health and wellness decisions 
              through personalized genetic insights and lifestyle optimization.
            </p>
          </div>
          
          <div className="highlights-grid">
            {highlights.map((highlight, index) => (
              <div key={index} className="highlight-card">
                <div className="highlight-icon">
                  {highlight.icon}
                </div>
                <h4 className="highlight-title">{highlight.title}</h4>
                <p className="highlight-description">{highlight.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;