import React from 'react'
import './Footer.css'
import { Link } from "react-router-dom";
import footer_logo from '../Assets/logo3.png'
import instagram_icon from '../Assets/instagram_icon.png'
import pinterest_icon from '../Assets/pintester_icon.png'
import whatsapp_icon from '../Assets/whatsapp_icon.png'

export const Footer = () => {
  return (
    <div className='footer'>
      <div className="footer-content">
        <div className="footer-logo">
          <img src={footer_logo} alt="logo" />
        </div>

        {/* Footer Links with React Router */}
        <ul className="footer-links">
          <li><Link to="/Company">Company</Link></li>
          <li><Link to="/About">About</Link></li>
          <li><Link to="/offices">Offices</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>

        {/* Social Media Icons */}
        <div className="footer-social-icon">
          <div className="footer-icons-container">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
              <img src={instagram_icon} alt="Instagram" />
            </a>
          </div>
          <div className="footer-icons-container">
            <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer">
              <img src={pinterest_icon} alt="Pinterest" />
            </a>
          </div>
          <div className="footer-icons-container">
            <a href="https://wa.me/yourwhatsapplink" target="_blank" rel="noopener noreferrer">
              <img src={whatsapp_icon} alt="WhatsApp" />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-copyright">
        <hr />
        <p>© 2025 StylePunk | All Rights Reserved.</p>
      </div>
      <div className="footer-designname">
        Designed By<h4>Lokesh Kumar</h4> 

      </div>
    </div>
  )
}
