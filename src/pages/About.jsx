import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Code } from 'lucide-react';
import collegeBackground from '../assets/college_background.png';
import './About.css';

const About = () => {
  return (
    <motion.div 
      className="page-container"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container">
        <div className="section-header">
          <motion.h2 
            className="section-title text-gradient"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            About Me
          </motion.h2>
          <motion.div 
            className="section-line"
            initial={{ width: 0 }}
            animate={{ width: "60px" }}
            transition={{ duration: 0.8, delay: 0.3 }}
          />
        </div>

        <div className="about-content">
          <motion.div 
            className="about-image-wrapper"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="college-card glass-panel">
              <img src={collegeBackground} alt="Aditya Engineering College" className="college-image" />
              <div className="college-overlay">
                <GraduationCap size={48} className="college-icon" />
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="about-text-wrapper"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <div className="about-card glass-panel">
              <div className="card-icon-wrapper">
                <Code size={24} className="card-icon text-primary" />
              </div>
              <h3 className="about-subtitle">Educational Background</h3>
              <p className="about-text">
                I graduated from <strong>Aditya Engineering College</strong> with an excellent academic record, 
                specializing in the domain of <strong>Computer Science Engineering</strong>. 
              </p>
              <p className="about-text">
                During my time there, I developed a strong foundation in algorithmic thinking, 
                software architecture, and modern programming paradigms. My education equipped me 
                with the analytical skills necessary to tackle complex engineering challenges and 
                build scalable, efficient software systems.
              </p>
              
              <div className="stats-container">
                <div className="stat-item">
                  <h4 className="text-gradient">B.Tech</h4>
                  <p>Degree</p>
                </div>
                <div className="stat-item">
                  <h4 className="text-gradient">CSE</h4>
                  <p>Branch</p>
                </div>
                <div className="stat-item">
                  <h4 className="text-gradient">Excellent</h4>
                  <p>Performance</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default About;
