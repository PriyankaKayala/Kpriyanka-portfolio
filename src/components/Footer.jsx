import React from 'react';
import { Code, Link, Mail } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer glass-panel">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-logo">
            <span className="text-gradient">K. Priyanka</span>
          </div>
          <p className="footer-text">Building robust software solutions.</p>
        </div>
        <div className="footer-socials">
          <a href="#" className="social-icon"><Code size={20} /></a>
          <a href="#" className="social-icon"><Link size={20} /></a>
          <a href="mailto:contact@example.com" className="social-icon"><Mail size={20} /></a>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} K. Priyanka. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
