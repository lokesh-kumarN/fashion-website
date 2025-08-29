// src/Pages/About.jsx
import React from "react";
import "./CSS/About.css";
import Aboutimg from '../Components/Assets/about.png'
const About = () => {
  return (
    <div className="about">
      <h1 className="about-title">ABOUT US</h1>
      <div className="about-container">
        {/* Left side - Image */}
        <div className="about-img">
          <img src={Aboutimg} alt="About us" />
        </div>

        {/* Right side - Text */}
        <div className="about-text">
          <p>
            At StylePunk, we believe fashion is more than just clothing – it’s an attitude, a lifestyle, and a way to express who you are. Born out of a passion for bold trends and edgy streetwear, StylePunk brings you a 
            curated collection of fashion that blends style, comfort, and individuality.
          </p>
          <p>
            Whether you’re chasing the latest trends or creating your own, StylePunk is your go-to destination for quality fashion at affordable prices. We are committed to making your shopping experience seamless, with secure checkout, fast delivery, and customer-first service.

Join the StylePunk community today and redefine the way you dress, live, and express yourself. Because here, style isn’t just worn – it’s lived.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
