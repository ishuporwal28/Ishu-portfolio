import React, { useState } from 'react';
import { Mail, Phone, Linkedin, MapPin, Send, User, MessageSquare, CheckCircle, AlertCircle } from 'lucide-react';
import { useToast } from '../hooks/use-toast';
import axios from 'axios';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
  const API = `${BACKEND_URL}/api`;

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await axios.post(`${API}/contact`, formData);
      
      if (response.data.success) {
        // Show success toast
        toast({
          title: "Message Sent Successfully!",
          description: response.data.message,
          variant: "default",
        });

        // Reset form
        setFormData({
          name: '',
          email: '',
          subject: '',
          message: ''
        });
      }
    } catch (error) {
      // Show error toast
      const errorMessage = error.response?.data?.detail || "Failed to send message. Please try again.";
      
      toast({
        title: "Message Failed",
        description: errorMessage,
        variant: "destructive",
      });

      console.error('Contact form submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: <Phone size={24} />,
      title: "Phone",
      value: "+91 7558175767",
      link: "tel:+917558175767"
    },
    {
      icon: <Mail size={24} />,
      title: "Email",
      value: "porwalishu4@gmail.com",
      link: "mailto:porwalishu4@gmail.com"
    },
    {
      icon: <Mail size={24} />,
      title: "Academic Email", 
      value: "iishu_mba22@thapar.edu",
      link: "mailto:iishu_mba22@thapar.edu"
    },
    {
      icon: <Linkedin size={24} />,
      title: "LinkedIn",
      value: "linkedin.com/in/ishu-porwal-n-983618248",
      link: "https://www.linkedin.com/in/ishu-porwal-n-983618248"
    }
  ];

  return (
    <section className="contact-section">
      <div className="container">
        <div className="section-header">
          <h2 className="heading-2">Let's Connect</h2>
          <div className="section-divider"></div>
          <p className="body-large text-center max-w-3xl mx-auto">
            Ready to drive business growth together? I'm always open to discussing 
            new opportunities, partnerships, and innovative business solutions.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <h3 className="heading-4 mb-32">Get In Touch</h3>
            <p className="body-medium mb-40">
              Whether you're looking for a skilled business development professional, 
              need consultation on account management strategies, or want to explore 
              collaboration opportunities, I'd love to hear from you.
            </p>
            
            <div className="contact-methods">
              {contactInfo.map((contact, index) => (
                <a 
                  key={index}
                  href={contact.link}
                  className="contact-method"
                  target={contact.link.startsWith('http') ? '_blank' : undefined}
                  rel={contact.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                >
                  <div className="contact-method-icon">
                    {contact.icon}
                  </div>
                  <div className="contact-method-info">
                    <h4 className="contact-method-title">{contact.title}</h4>
                    <p className="contact-method-value">{contact.value}</p>
                  </div>
                </a>
              ))}
            </div>

            <div className="availability-info">
              <h4 className="heading-5 mb-16">Current Availability</h4>
              <p className="body-small">
                Currently serving as Inside Sales Executive at BIONE VENTURES, Bangalore. 
                Open to discussing future opportunities and consultancy projects.
              </p>
            </div>
          </div>

          <div className="contact-form">
            <form onSubmit={handleSubmit} className="form">
              <h3 className="heading-4 mb-32">Send a Message</h3>
              
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name" className="form-label">
                    <User size={18} />
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="Your full name"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="email" className="form-label">
                    <Mail size={18} />
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="your.email@example.com"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="subject" className="form-label">
                    <MessageSquare size={18} />
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className="form-input"
                    placeholder="What would you like to discuss?"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="message" className="form-label">
                    <MessageSquare size={18} />
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    className="form-textarea"
                    placeholder="Tell me more about your requirements, project, or how we can work together..."
                    rows={6}
                    required
                  ></textarea>
                </div>
              </div>

              <button type="submit" className="btn-primary btn-submit" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <div className="loading-spinner"></div>
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;