import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import profilePhoto from '../assets/profile_photo.jpg';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      // Update active section based on scroll position
      const sections = ['home', 'about', 'experience', 'skills', 'resume', 'contact'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          // Check if the section is currently in view (adjust offsets as needed)
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActiveSection(section);
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinks = [
    { name: 'Dashboard', path: '#home', id: 'home' },
    { name: 'About', path: '#about', id: 'about' },
    { name: 'Experience', path: '#experience', id: 'experience' },
    { name: 'Skills', path: '#skills', id: 'skills' },
    { name: 'Resume', path: '#resume', id: 'resume' },
    { name: 'Contact', path: '#contact', id: 'contact' }
  ];

  const handleLinkClick = (e, path) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.querySelector(path);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80, // adjust for navbar height
        behavior: 'smooth'
      });
    }
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled glass-panel' : ''}`}>
      <div className="navbar-container">
        <a href="#home" className="navbar-logo" onClick={(e) => handleLinkClick(e, '#home')}>
          <img src={profilePhoto} alt="Profile Icon" className="navbar-profile-icon" />
          <span className="text-gradient">K. Priyanka</span>
        </a>

        <div className="menu-icon" onClick={toggleMenu}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </div>

        <ul className={isOpen ? 'nav-menu active glass-panel' : 'nav-menu'}>
          {navLinks.map((link) => (
            <li key={link.name} className="nav-item">
              <a 
                href={link.path} 
                className={`nav-links ${activeSection === link.id ? 'active' : ''}`}
                onClick={(e) => handleLinkClick(e, link.path)}
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
