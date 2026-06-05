import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import profilePhoto from '../assets/profile_photo.jpg';
import './Home.css';

const Typewriter = ({ text }) => {
  const [displayedText, setDisplayedText] = useState('');
  
  useEffect(() => {
    let i = 0;
    let isDeleting = false;
    let timeoutId;

    const type = () => {
      if (!isDeleting && i <= text.length) {
        setDisplayedText(text.slice(0, i));
        i++;
        timeoutId = setTimeout(type, 100);
      } else if (isDeleting && i >= 0) {
        setDisplayedText(text.slice(0, i));
        i--;
        timeoutId = setTimeout(type, 50);
      } else if (!isDeleting && i > text.length) {
        isDeleting = true;
        i--;
        timeoutId = setTimeout(type, 2000);
      } else if (isDeleting && i < 0) {
        isDeleting = false;
        i = 0;
        timeoutId = setTimeout(type, 500);
      }
    };
    
    timeoutId = setTimeout(type, 100);
    return () => clearTimeout(timeoutId);
  }, [text]);

  return (
    <span className="typewriter-text color-change-anim">
      {displayedText}
      <span className="cursor">|</span>
    </span>
  );
};

const Home = () => {
  return (
    <motion.div 
      className="page-container"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div 
        className="floating-shape shape-1"
        animate={{ y: [0, -30, 0], x: [0, 20, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className="floating-shape shape-2"
        animate={{ y: [0, 40, 0], x: [0, -20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />
      <div className="container">
        <div className="hero-section">
          <motion.div
            className="hero-image-container"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            onContextMenu={(e) => e.preventDefault()}
            style={{ userSelect: 'none', WebkitUserSelect: 'none' }}
          >
            <div className="image-glow"></div>
            <img 
              src={profilePhoto} 
              alt="K. Priyanka" 
              className="hero-image" 
              draggable="false"
              onDragStart={(e) => e.preventDefault()}
              style={{ pointerEvents: 'none' }}
            />
            {/* Transparent overlay to completely block interaction with the image */}
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 10, borderRadius: '50%' }}></div>
          </motion.div>

          <div className="hero-content">
            <motion.h2
              className="hero-greeting"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              Hello, I am
            </motion.h2>

            <motion.h1
              className="hero-name text-gradient"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              K. Priyanka
            </motion.h1>

            <motion.h3
              className="hero-profession"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              <Typewriter text="Senior Software Engineer" />
            </motion.h3>

            <motion.p
              className="hero-description"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.6 }}
            >
              Senior Software Engineer with 4 years of IT experience specializing in ServiceNow, Jira and
              BMC Remedy Ticketing tools, along with VMware ESXi/NSX-T, PCF module monitoring and
              Data center operations. Experienced in Incident Management, P1 Incident handling and L1
              Operational support across multiple enterprise clients. Proven ability in Vendor
              coordination and ensuring timely resolution of Critical issues.
            </motion.p>

            <motion.div
              className="hero-actions"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.7 }}
            >
              <a href="#contact" onClick={(e) => { e.preventDefault(); document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' }); }}>
                <button className="btn-primary flex-btn">
                  Get in Touch <ArrowRight size={18} />
                </button>
              </a>
              <a href="#resume" onClick={(e) => { e.preventDefault(); document.querySelector('#resume').scrollIntoView({ behavior: 'smooth' }); }}>
                <button className="btn-secondary flex-btn">
                  View Resume <Download size={18} />
                </button>
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Home;
