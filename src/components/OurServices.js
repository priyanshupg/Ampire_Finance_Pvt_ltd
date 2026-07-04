import React from 'react';
import './OurServices.css';

const OurServices = () => {
  const services = [
    {
      title: "Loan Against Property",
      description: "Unlock the value of your property with our competitive loan against property solutions. Get up to 70% of your property value with flexible repayment options and attractive interest rates starting from 12% p.a.",
      image: "🏠"
    },
    {
      title: "Loans Against Shares",
      description: "Leverage your investment portfolio to meet your financial needs. We offer loans against shares with quick processing and competitive rates. Keep your investments while accessing liquidity.",
      image: "📈"
    },
    {
      title: "Invoice Discounting",
      description: "Convert your outstanding invoices into immediate cash flow. Perfect for businesses looking to improve working capital management and maintain steady cash flow for operations.",
      image: "📋"
    },
    {
      title: "Personal Loans",
      description: "Meet your personal financial goals with our hassle-free personal loans. Quick approval, minimal documentation, and competitive interest rates. Get funds up to ₹5 lakhs within 24 hours.",
      image: "💼"
    },
    {
      title: "Used Vehicle Loan",
      description: "Drive away with your dream vehicle through our used vehicle financing solutions. Flexible terms, competitive rates, and quick processing for both cars and two-wheelers.",
      image: "🚗"
    }
  ];

  return (
    <section className="services-section">
      <div className="services-container">
        <div className="services-header">
          <h2 className="services-title">OUR SERVICES</h2>
          <p className="services-subtitle">
            Comprehensive financial solutions tailored to meet your diverse needs
          </p>
        </div>
        
        <div className="services-grid">
          {services.map((service, index) => (
            <div key={index} className={`service-card ${index % 2 === 1 ? 'reverse' : ''}`}>
              <div className="service-content">
                <div className="service-icon">
                  <span>{service.image}</span>
                </div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>
                <button className="learn-more-btn">Learn More</button>
              </div>
              <div className="service-image">
                <div className="image-placeholder">
                  <span>{service.image}</span>
                  <p>Service Image</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurServices;
