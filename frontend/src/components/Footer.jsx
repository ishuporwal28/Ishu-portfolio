import React from 'react';
import { Mail, Phone, Linkedin, Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  const quickLinks = [
    { name: 'About', href: '#about' },
    { name: 'Education', href: '#education' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' }
  ];

  const contactLinks = [
    {
      icon: <Mail size={18} />,
      name: 'porwalishu4@gmail.com',
      href: 'mailto:porwalishu4@gmail.com'
    },
    {
      icon: <Phone size={18} />,
      name: '+91 7558175767',
      href: 'tel:+917558175767'
    },
    {
      icon: <Linkedin size={18} />,
      name: 'LinkedIn Profile',
      href: 'https://www.linkedin.com/in/ishu-porwal-n-983618248'
    }
  ];

  const handleLinkClick = (href) => {
    if (href.startsWith('#')) {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.open(href, '_blank', 'noopener noreferrer');
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-brand">
              <h3 className="footer-brand-name">ISHU PORWAL N</h3>
              <p className="footer-brand-tagline">
                MBA • Business Development Professional
              </p>
              <p className="footer-description">
                Driving business growth through strategic relationships, 
                innovative solutions, and data-driven decision making.
              </p>
            </div>
          </div>

          <div className="footer-section">
            <h4 className="footer-section-title">Quick Links</h4>
            <ul className="footer-links">
              {quickLinks.map((link, index) => (
                <li key={index} className="footer-link-item">
                  <a 
                    href={link.href}
                    className="footer-link"
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(link.href);
                    }}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-section-title">Get In Touch</h4>
            <ul className="footer-contact-list">
              {contactLinks.map((contact, index) => (
                <li key={index} className="footer-contact-item">
                  <a 
                    href={contact.href}
                    className="footer-contact-link"
                    target={contact.href.startsWith('http') ? '_blank' : undefined}
                    rel={contact.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  >
                    {contact.icon}
                    <span>{contact.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-section-title">Current Role</h4>
            <div className="current-role">
              <p className="role-title">Inside Sales Executive</p>
              <p className="role-company">BIONE VENTURES</p>
              <p className="role-period">Current Position • Bangalore</p>
              <p className="role-description">
                Leading B2C sales for genetic and microbiome testing services, focusing on 
                customer education and personalized health solutions.
              </p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-content">
            <p className="footer-copyright">
              © {currentYear} Ishu Porwal N. All rights reserved.
            </p>
            <div className="footer-credits">
              <span>Made with</span>
              <Heart size={16} className="footer-heart" />
              <span>for business growth</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;