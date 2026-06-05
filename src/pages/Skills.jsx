import React from 'react';
import { motion } from 'framer-motion';
import { Coffee, Leaf, Layers, Cloud, Database, Users, CheckCircle2 } from 'lucide-react';
import './Skills.css';

const Skills = () => {
  const skillsList = [
    { name: 'Java', icon: <Coffee size={32} />, color: '#f89820' },
    { name: 'Spring Boot', icon: <Leaf size={32} />, color: '#6db33f' },
    { name: 'ITIL', icon: <Layers size={32} />, color: '#005a9c' },
    { name: 'Service Now Admin', icon: <Cloud size={32} />, color: '#81b5a1' },
    { name: 'Storage Management', icon: <Database size={32} />, color: '#4a90e2' },
    { name: 'Scrum Master', icon: <Users size={32} />, color: '#e74c3c' },
  ];

  const highlights = [
    "Incident, Problem and Change Management: Service Now, Jira and BMC Remedy",
    "VMware vSphere, ESXi & NSX-T Monitoring",
    "ISILON hardware failure checks & health monitoring",
    "PCF module monitoring and health checks",
    "Datacenter break-fix operations",
    "RCM upgrade coordination with DELL EMC / VMware / Pivotal",
    "Managing P1 calls & vendor coordination",
    "Technical Documentation & SOPs"
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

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
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            My Skills
          </motion.h2>
          <motion.div 
            className="section-line"
            initial={{ width: 0 }}
            whileInView={{ width: "60px" }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          />
        </div>

        <motion.div 
          className="skills-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {skillsList.map((skill, index) => (
            <motion.div 
              key={index} 
              className="skill-card glass-panel"
              variants={itemVariants}
              whileHover={{ scale: 1.05, translateY: -5 }}
            >
              <div 
                className="skill-icon-wrapper" 
                style={{ color: skill.color, backgroundColor: `${skill.color}15` }}
              >
                {skill.icon}
              </div>
              <h3 className="skill-name">{skill.name}</h3>
              <div className="skill-progress-bg">
                <motion.div 
                  className="skill-progress-fill"
                  style={{ backgroundColor: skill.color }}
                  initial={{ width: 0 }}
                  whileInView={{ width: '85%' }}
                  transition={{ duration: 1, delay: 0.5 + (index * 0.1) }}
                  viewport={{ once: true }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.h3 
          className="mt-12 text-gradient"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Quick Highlights
        </motion.h3>

        <div className="highlights-grid">
          {highlights.map((highlight, index) => (
            <motion.div 
              key={index}
              className="highlight-item"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-20px" }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <CheckCircle2 size={24} className="highlight-icon" />
              <p className="highlight-text">{highlight}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default Skills;
