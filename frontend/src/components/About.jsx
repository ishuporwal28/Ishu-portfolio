import React from 'react';
import { Briefcase, GraduationCap, Users, TrendingUp } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: <Users size={28} />,
      title: "Customer-Focused Approach",
      description: "Building lasting relationships through personalized solutions"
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
      title: "Technical & AI Skills", 
      description: "MS Office, React.js, AI Tools & Creative Technology"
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
              strategic solutions that drive business growth. My expertise spans across consultative 
              selling, customer relationship management, and sales excellence.
            </p>
            <p className="body-medium mb-6">
              Currently serving as Inside Sales Executive at BIONE VENTURES, Bangalore, specializing 
              in genetic and microbiome testing services. I bring a unique combination 
              of academic knowledge and practical sales expertise to every customer interaction.
            </p>
            <p className="body-medium">
              I'm enthusiastic about leveraging my skills in customer engagement, product knowledge, 
              and sales strategy to help individuals make informed health and wellness decisions 
              through personalized insights and lifestyle optimization.
            </p>
          </div>
          
          <div className="about-right-section">
            <div className="profile-photo-container">
              <img 
                src="https://customer-assets.emergentagent.com/job_dev-showcase-343/artifacts/p5pphnmb_1000021348.jpeg" 
                alt="Ishu Porwal N - Professional Photo" 
                className="profile-photo"
              />
              <div className="photo-caption">
                <h4 className="photo-name">Ishu Porwal N</h4>
                <p className="photo-title">MBA • Inside Sales Executive</p>
              </div>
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
      </div>
    </section>
  );
};

export default About;