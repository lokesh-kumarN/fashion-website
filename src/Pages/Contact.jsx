import React from "react";
import './CSS/Contact.css'
export default function ContactPage() {
  return (
    <div className="contact-page">
      <div className="contact-container">
        <div className="contact-form">
          <form>
            <input type="text" placeholder="Name" required />
            <input type="email" placeholder="Email" required />
            <input type="tel" placeholder="Phone" />
            <textarea placeholder="Message" required></textarea>
            <button type="submit">Message</button>
          </form>
        </div>
        <div className="contact-info">
          <h2>CONTACT US</h2>

          <div className="info-box">
            <h4>PHONE</h4>
            <p>+91 88255 68276</p>
          </div>

          <div className="info-box">
            <h4>EMAIL</h4>
            <p>stylepunk@gmail.com</p>
          </div>

          <div className="info-box">
            <h4>ADDRESS</h4>
            <p>16/10 Eswaran koil street, Erukencherry chennai -600118</p>
          </div>

        </div>
      </div>
    </div>
  );
}