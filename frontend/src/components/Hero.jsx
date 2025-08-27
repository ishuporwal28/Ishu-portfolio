import React from 'react';
import { ChevronDown, ArrowRight, Briefcase, TrendingUp } from 'lucide-react';

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-background">
        <div className="hero-gradient-overlay"></div>
        <div className="hero-pattern"></div>
      </div>
      
      <div className="hero-content">
        <div className="hero-badge">
          <span className="hero-badge-text">MBA • BUSINESS PROFESSIONAL</span>
        </div>
        
        <div className="hero-title-wrapper">
          <div className="hero-title">ISHU</div>
          <div className="hero-title hero-title-accent">PORWAL N</div>
        </div>
        
        <div className="hero-subtitle">
          <div className="hero-role-tag">
            <Briefcase size={20} />
            <span>Inside Sales Executive at Bione Ventures</span>
          </div>
          <div className="hero-speciality">
            <TrendingUp size={20} />
            <span>B2C Sales • Health Tech • Customer Relationship Management</span>
          </div>
        </div>
        
        <p className="hero-description">
          Innovative MBA professional transforming customer experiences through personalized health solutions 
          and genetic insights. Currently driving B2C sales excellence at BIONE VENTURES, Bangalore, with 
          expertise in consultative selling and customer relationship management in the health tech sector.
        </p>
        
        <div className="hero-actions">
          <button className="btn-primary btn-hero">
            <span>View My Work</span>
            <ArrowRight size={18} />
          </button>
          <button className="btn-secondary btn-hero">
            <span>Get In Touch</span>
          </button>
        </div>
        
        <div className="hero-stats">
          <div className="hero-stat">
            <div className="hero-stat-number">MBA</div>
            <div className="hero-stat-label">Graduate</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-number">6+</div>
            <div className="hero-stat-label">Months Exp</div>
          </div>
          <div className="hero-stat">
            <div className="hero-stat-number">5+</div>
            <div className="hero-stat-label">Certifications</div>
          </div>
        </div>
      </div>
      
      <div className="scroll-indicator">
        <div className="scroll-text">SCROLL TO EXPLORE</div>
        <ChevronDown size={24} className="animate-bounce" />
      </div>
    </section>
  );
};

export default Hero;