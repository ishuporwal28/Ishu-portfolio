import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';

const WhatsAppPlugin = () => {
  const [isOpen, setIsOpen] = useState(false);
  
  const phoneNumber = "+917558175767"; // Your phone number with country code
  const defaultMessage = "Hi Ishu! I came across your portfolio and I'm interested in discussing potential opportunities. Looking forward to connecting with you!";
  
  const openWhatsApp = () => {
    const encodedMessage = encodeURIComponent(defaultMessage);
    const whatsappUrl = `https://wa.me/${phoneNumber.replace('+', '')}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <>
      {/* Floating WhatsApp Button */}
      <div className="whatsapp-float">
        <button 
          className="whatsapp-button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Contact via WhatsApp"
        >
          <MessageCircle size={28} />
          <span className="whatsapp-pulse"></span>
        </button>
      </div>

      {/* WhatsApp Chat Popup */}
      {isOpen && (
        <div className="whatsapp-popup">
          <div className="whatsapp-header">
            <div className="whatsapp-profile">
              <div className="whatsapp-avatar">
                <img 
                  src="https://customer-assets.emergentagent.com/job_dev-showcase-343/artifacts/p5pphnmb_1000021348.jpeg" 
                  alt="Ishu Porwal N"
                  className="whatsapp-avatar-img"
                />
                <span className="whatsapp-online-indicator"></span>
              </div>
              <div className="whatsapp-info">
                <h4 className="whatsapp-name">Ishu Porwal N</h4>
                <p className="whatsapp-status">Inside Sales Executive • MBA</p>
              </div>
            </div>
            <button 
              className="whatsapp-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
            >
              <X size={20} />
            </button>
          </div>
          
          <div className="whatsapp-body">
            <div className="whatsapp-message">
              <div className="message-bubble received">
                <p>👋 Hi there! Thanks for visiting my portfolio.</p>
              </div>
            </div>
            <div className="whatsapp-message">
              <div className="message-bubble received">
                <p>I'm Ishu, an MBA professional specializing in inside sales and customer relationship management. Whether you're looking for business development expertise, sales consultation, or want to explore collaboration opportunities, I'd love to connect with you!</p>
              </div>
            </div>
            <div className="whatsapp-message">
              <div className="message-bubble received">
                <p>Click below to start our conversation on WhatsApp 📱</p>
              </div>
            </div>
          </div>
          
          <div className="whatsapp-footer">
            <button 
              className="whatsapp-start-chat"
              onClick={openWhatsApp}
            >
              <MessageCircle size={20} />
              Start Conversation
            </button>
          </div>
        </div>
      )}

      {/* Overlay */}
      {isOpen && (
        <div 
          className="whatsapp-overlay"
          onClick={() => setIsOpen(false)}
        ></div>
      )}
    </>
  );
};

export default WhatsAppPlugin;