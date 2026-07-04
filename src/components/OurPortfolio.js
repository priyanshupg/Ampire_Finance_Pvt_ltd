import React from 'react';
import './OurPortfolio.css';

const OurPortfolio = () => {
  const portfolioItems = [
    {
      title: "LOAN AGAINST PROPERTY",
      description: "Loans in the range of ₹5 lakhs to ₹1 crores."
    },
    {
      title: "LOAN AGAINST SHARES",
      description: "Loan against shares starting from 12%*."
    },
    {
      title: "PERSONAL LOAN",
      description: "Loans availability for 12 to 48 months."
    },
    {
      title: "USED VEHICLE LOAN",
      description: "Loans availability for up to 5 years."
    },
    {
      title: "INVOICE DISCOUNTING",
      description: "Minimizes the impact on financial statements."
    }
  ];

  return (
    <section className="portfolio-section">
      <div className="container">
        <h2 className="portfolio-title">OUR PRODUCT PORTFOLIO</h2>
        <p className="portfolio-subtitle">Discover Flexible Loan Solutions Tailored to Your Unique Financial Needs and Goals</p>
        <div className="portfolio-divider">
          <div className="divider-line"></div>
          <div className="divider-dots">
            <div className="dot"></div>
            <div className="dot"></div>
            <div className="dot"></div>
            <div className="dot"></div>
            <div className="dot"></div>
          </div>
        </div>
        
        <div className="portfolio-cards">
          {portfolioItems.map((item, index) => (
            <div key={index} className="portfolio-card">
              <h3 className="card-title">{item.title}</h3>
              <p className="card-description">
                {item.description}
              </p>
              <button className="card-btn">READ MORE</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurPortfolio;
