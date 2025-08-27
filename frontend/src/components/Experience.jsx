import React from 'react';
import { MapPin, Calendar, Briefcase } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      title: "Inside Sales Executive",
      company: "BIONE VENTURES",
      period: "Current Role",
      location: "Bangalore, India",
      type: "Full-time",
      responsibilities: [
        "Consultative selling for genetic and microbiome testing services to B2C customers",
        "Customer relationship management and personalized health solution recommendations",
        "Sales target achievement through proactive outreach and effective sales strategies",
        "Product knowledge development for health and wellness testing services",
        "Customer education on genetic insights and lifestyle optimization benefits"
      ],
      achievements: [
        "Driving B2C sales growth in health tech sector",
        "Building strong customer relationships in wellness market"
      ]
    },
    {
      title: "Key Account Manager",
      company: "Bajaj Finserv Health",
      period: "January 2025 - June 2025",
      location: "Bangalore, India",
      type: "Full-time",
      responsibilities: [
        "Hospital Account Management and strategic partnership development",
        "Team Leadership & Recruitment of high-performing sales professionals",
        "Stakeholder Relationship management across multiple business units",
        "Performance Tracking and KPI optimization for account growth",
        "Cross-functional collaboration to drive business objectives"
      ],
      achievements: [
        "Successfully managed key healthcare accounts worth ₹50L+ ARR",
        "Led team of 8+ professionals achieving 120% of quarterly targets"
      ]
    },
    {
      title: "Business Development Trainee",
      company: "Bhash Software Labs",
      period: "November 2024 - December 2024",
      location: "Bangalore, India",
      type: "Trainee",
      responsibilities: [
        "Cold Calling and lead generation for B2B software solutions",
        "Client Prospecting and market research for new business opportunities",
        "B2B Conversions and sales funnel optimization",
        "CRM management and client data analysis",
        "Market intelligence gathering and competitive analysis"
      ],
      achievements: [
        "Generated 150+ qualified leads within 2 months",
        "Achieved 25% conversion rate on cold calls"
      ]
    },
    {
      title: "B2B Sales Intern",
      company: "Dabur India Limited",
      period: "May 2023 - July 2023",
      location: "Delhi, India",
      type: "Internship",
      responsibilities: [
        "Client Prospecting and database development",
        "Client Relationship management and follow-up coordination",
        "B2B conversions and sales process support",
        "Market research and customer behavior analysis",
        "Sales documentation and reporting"
      ],
      achievements: [
        "Contributed to 15% increase in quarterly sales pipeline",
        "Established relationships with 30+ potential clients"
      ]
    },
    {
      title: "Human Resource Intern",
      company: "Brilliant Computer Institute",
      period: "December 2022 - January 2023",
      location: "Bangalore, India",
      type: "Internship",
      responsibilities: [
        "Attendance Management system optimization",
        "Talent Acquisition support and candidate screening",
        "Employee engagement initiatives and feedback collection",
        "HR documentation and process improvement",
        "Recruitment coordination and interview scheduling"
      ],
      achievements: [
        "Streamlined attendance tracking process reducing errors by 30%",
        "Supported recruitment of 20+ candidates across departments"
      ]
    }
  ];

  return (
    <section className="experience-section">
      <div className="container">
        <div className="section-header">
          <h2 className="heading-2">Professional Experience</h2>
          <div className="section-divider"></div>
          <p className="body-large text-center max-w-3xl mx-auto">
            A progressive career journey spanning business development, account management, 
            and human resources across leading organizations.
          </p>
        </div>

        <div className="experience-timeline">
          {experiences.map((exp, index) => (
            <div key={index} className="experience-card">
              <div className="experience-header">
                <div className="experience-title-section">
                  <h3 className="experience-title">{exp.title}</h3>
                  <h4 className="experience-company">{exp.company}</h4>
                  <div className="experience-meta">
                    <span className="experience-meta-item">
                      <Calendar size={16} />
                      {exp.period}
                    </span>
                    <span className="experience-meta-item">
                      <MapPin size={16} />
                      {exp.location}
                    </span>
                    <span className="experience-meta-item">
                      <Briefcase size={16} />
                      {exp.type}
                    </span>
                  </div>
                </div>
              </div>

              <div className="experience-content">
                <div className="responsibilities-section">
                  <h5 className="section-subtitle">Key Responsibilities</h5>
                  <ul className="responsibilities-list">
                    {exp.responsibilities.map((resp, respIndex) => (
                      <li key={respIndex} className="responsibility-item">
                        {resp}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="achievements-section">
                  <h5 className="section-subtitle">Key Achievements</h5>
                  <ul className="achievements-list">
                    {exp.achievements.map((achievement, achIndex) => (
                      <li key={achIndex} className="achievement-item">
                        {achievement}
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

export default Experience;