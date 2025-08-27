import React from 'react';
import { ChevronDown } from 'lucide-react';

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-background">
        <div className="hero-overlay"></div>
      </div>
      <div className="hero-content">
        <div className="hero-title">ISHU PORWAL N</div>
        <div className="hero-subtitle">MBA • Business Development • Key Account Manager</div>
        <p className="hero-description">
          Innovative, people-focused professional with expertise in B2B sales, 
          client relationship management, and team leadership. Transforming business 
          challenges into growth opportunities.
        </p>
        <div className="hero-actions">
          <button className="btn-primary">View My Work</button>
          <button className="btn-secondary">Contact Me</button>
        </div>
      </div>
      <div className="scroll-indicator">
        <ChevronDown size={24} className="animate-bounce" />
      </div>
    </section>
  );
};

export default Hero;