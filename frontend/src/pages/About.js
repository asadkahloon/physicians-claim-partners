import React from 'react';
import './About.css';

export default function About() {
  return (
    <div className="about">
      <h1>About Physicians Claim Partners</h1>

      <p>
        Physicians Claim Partners is led by two accomplished physicians serving
        as equal Co-CEOs, bringing clinical expertise and operational excellence
        to medical and dental billing.
      </p>

      <div className="team">
        <h2>Our Co-CEOs</h2>

        <div className="team-cards">
          <div className="card">
            <div className="photo-placeholder"></div>
            <h3>Dr. Rasa Tharp, MD</h3>
            <p><strong>Co-CEO</strong></p>
            <p>
              Dr. Rasa Tharp, MD, is a physician leader with extensive experience
              in healthcare management and medical billing, focused on compliance,
              efficiency, and revenue optimization.
            </p>
          </div>

          <div className="card">
            <div className="photo-placeholder"></div>
            <h3>Dr. M Asad Mumtaz</h3>
            <p><strong>Co-CEO</strong></p>
            <p>
              Dr. M Asad Mumtaz is a physician specializing in medical and dental
              billing operations, revenue cycle management, and scalable
              healthcare solutions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
