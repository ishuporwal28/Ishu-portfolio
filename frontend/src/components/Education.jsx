import React from 'react';
import { GraduationCap, BookOpen, Award, MapPin, Calendar } from 'lucide-react';

const Education = () => {
  const educationJourney = [
    {
      degree: "Master of Business Administration (MBA)",
      institution: "LM Thapar School of Management",
      location: "Derabassi, Chandigarh, Punjab",
      period: "2022 - 2024",
      grade: "CGPA: 7.88",
      specialization: "Marketing & Human Resources",
      icon: <GraduationCap size={32} />,
      highlights: [
        "Focus on Marketing and Human Resources",
        "Completed multiple industry-relevant projects",
        "Developed strong analytical and leadership skills"
      ]
    },
    {
      degree: "Bachelor of Business Administration (BBA)",
      institution: "Mount Carmel College",
      location: "Bangalore, Karnataka",
      period: "2019 - 2022",
      grade: "CGPA: 7.26",
      specialization: "Business Management",
      icon: <BookOpen size={32} />,
      highlights: [
        "Comprehensive business foundation",
        "Active participation in college events and competitions",
        "Strong academic performance in core subjects"
      ]
    },
    {
      degree: "Higher Secondary Education",
      institution: "Smart Modern School",
      location: "Tirupur, Tamil Nadu",
      period: "2017 - 2019",
      grade: "Senior Secondary: 79.8%",
      specialization: "Commerce Stream",
      icon: <Award size={32} />,
      highlights: [
        "Secondary (2017): CGPA 8.2",
        "Senior Secondary (2019): 79.8%",
        "Strong foundation in business and commerce fundamentals"
      ]
    }
  ];

  return (
    <section className="education-section">
      <div className="container">
        <div className="section-header">
          <h2 className="heading-2">Educational Journey</h2>
          <div className="section-divider"></div>
          <p className="body-large text-center max-w-3xl mx-auto">
            A progressive academic journey from foundational education to specialized MBA, 
            building comprehensive business knowledge and analytical capabilities.
          </p>
        </div>

        <div className="education-timeline">
          {educationJourney.map((education, index) => (
            <div key={index} className="education-card">
              <div className="education-icon">
                {education.icon}
              </div>
              
              <div className="education-content">
                <div className="education-header">
                  <h3 className="education-degree">{education.degree}</h3>
                  <div className="education-grade">{education.grade}</div>
                </div>
                
                <h4 className="education-institution">{education.institution}</h4>
                
                <div className="education-meta">
                  <span className="education-meta-item">
                    <Calendar size={16} />
                    {education.period}
                  </span>
                  <span className="education-meta-item">
                    <MapPin size={16} />
                    {education.location}
                  </span>
                  <span className="education-meta-item">
                    <BookOpen size={16} />
                    {education.specialization}
                  </span>
                </div>
                
                <div className="education-highlights">
                  <h5 className="highlights-title">Key Highlights:</h5>
                  <ul className="highlights-list">
                    {education.highlights.map((highlight, highlightIndex) => (
                      <li key={highlightIndex} className="highlight-item">
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;