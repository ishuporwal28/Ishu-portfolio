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
              strategic solutions that drive business growth. My expertise spans across business 
              development, inside sales, and client relationship management.
            </p>
            <p className="body-medium mb-6">
              Currently serving as Inside Sales Executive at Bione Ventures, with previous experience 
              at leading companies like Bajaj Finserv Health and Dabur India Limited. I bring a unique 
              combination of academic knowledge and practical sales expertise to every role.
            </p>
            <p className="body-medium">
              I'm enthusiastic about leveraging my skills in client prospecting, B2B conversions, 
              and account management to contribute to organizational success and drive meaningful 
              business outcomes through strategic relationship building.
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