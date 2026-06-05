import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import './Experience.css';

const Experience = () => {
  const experiences = [
    {
      role: 'Sr. Software Engineer',
      company: 'Tech Mahindra Limited',
      duration: 'Jan 2023 – Mar 2024',
    },
    {
      role: 'System Administrator',
      company: 'Sirius Computer Solutions India Pvt. Ltd. (CDW Company)',
      duration: 'Jun 2022 – Oct 2022',
    },
    {
      role: 'Support Engineer',
      company: 'TEKSystems Global Services Pvt. Ltd.',
      duration: 'Oct 2020 – Jun 2022',
    },
    {
      role: 'Service Delivery Engineer – I',
      company: 'TrueBlue India LLP (Client: DELL EMC)',
      duration: 'Feb 2019 – Jan 2020',
    }
  ];

  return (
    <div className="page-container experience-section">
      <div className="container">
        <div className="section-header">
          <motion.h2 
            className="section-title text-gradient"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Experience
          </motion.h2>
          <motion.div 
            className="section-line"
            initial={{ width: 0 }}
            whileInView={{ width: "60px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
          />
        </div>

        <div className="timeline">
          {experiences.map((exp, index) => (
            <motion.div 
              key={index} 
              className="timeline-item"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="timeline-icon">
                <Briefcase size={20} />
              </div>
              <div className="timeline-content glass-panel">
                <h3 className="timeline-role">{exp.role}</h3>
                <h4 className="timeline-company text-gradient">{exp.company}</h4>
                <p className="timeline-duration">{exp.duration}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Experience;
