import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Download, Eye } from 'lucide-react';
import './Resume.css';

const Resume = () => {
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
            My Resume
          </motion.h2>
          <motion.div 
            className="section-line"
            initial={{ width: 0 }}
            animate={{ width: "60px" }}
            transition={{ duration: 0.8, delay: 0.3 }}
          />
        </div>

        <div className="resume-content">
          <motion.div 
            className="resume-card glass-panel"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <div className="resume-icon-wrapper">
              <FileText size={64} className="text-primary" />
            </div>
            
            <h3 className="resume-title">K. Priyanka - Curriculum Vitae</h3>
            <p className="resume-desc">
              Senior Software Engineer with expertise in Java, Spring Boot, and Modern Web Development.
              Click below to download or view my full professional resume.
            </p>
            
            <div className="resume-actions">
              <a href="/Priya_Resume.pdf" download="K_Priyanka_Resume.pdf" className="btn-primary flex-btn">
                Download PDF <Download size={18} />
              </a>
              <button className="btn-secondary flex-btn" onClick={() => alert('Resume preview modal would open here.')}>
                Preview <Eye size={18} />
              </button>
            </div>
            
            <div className="resume-highlights">
              <h4>Quick Highlights:</h4>
              <ul>
                <li>B.Tech in Computer Science Engineering (Aditya Engineering College)</li>
                <li>Expert in Java & Spring Boot backend services</li>
                <li>Certified Scrum Master</li>
                <li>Proficient in ITIL & Service Now Administration</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default Resume;
