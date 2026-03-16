import { motion } from 'framer-motion';
import { CheckCircle2, Zap, Monitor, Music, Layers, Cpu } from 'lucide-react';
import styles from './Skills.module.css';

const currentSkills = [
  { name: 'Cubase Pro', icon: <Music size={20} />, level: 'Expert' },
  { name: 'Logic Pro', icon: <Layers size={20} />, level: 'Advanced' },
  { name: 'Sound FX Design', icon: <Zap size={20} />, level: 'Expert' },
  { name: 'Mixing & Mastering', icon: <Cpu size={20} />, level: 'Advanced' },
];

const learningPath = [
  { name: 'Wwise', description: 'Audio Middleware for Games' },
  { name: 'Unity', description: 'Game Engine Integration' },
  { name: 'Unreal Engine', description: 'Technical Sound Design' },
  { name: 'C# Programming', description: 'Scripting for Interactive Audio' },
];

export const Skills = () => {
  return (
    <section id="skills" className={styles.skills}>
      <div className={styles.container}>
        <motion.h2 
          className={styles.sectionTitle}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          TECHNICAL SKILLS
        </motion.h2>

        <div className={styles.grid}>
          {/* Current Toolkit */}
          <motion.div 
            className={styles.skillGroup}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h3 className={styles.groupTitle}>
              <CheckCircle2 className={styles.iconMint} /> Current Toolkit
            </h3>
            <div className={styles.skillList}>
              {currentSkills.map((skill, index) => (
                <div key={index} className={styles.skillItem}>
                  <div className={styles.skillHeader}>
                    <span className={styles.skillIcon}>{skill.icon}</span>
                    <span className={styles.skillName}>{skill.name}</span>
                    <span className={styles.skillLevel}>{skill.level}</span>
                  </div>
                  <div className={styles.progressBar}>
                    <motion.div 
                      className={styles.progressFill}
                      initial={{ width: 0 }}
                      whileInView={{ width: skill.level === 'Expert' ? '95%' : '80%' }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.5 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Learning Path */}
          <motion.div 
            className={styles.skillGroup}
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
          >
            <h3 className={styles.groupTitle}>
              <Zap className={styles.iconOrange} /> Learning Path
            </h3>
            <div className={styles.roadmapList}>
              {learningPath.map((item, index) => (
                <div key={index} className={styles.roadmapItem}>
                  <div className={styles.roadmapDot}></div>
                  <div className={styles.roadmapContent}>
                    <h4 className={styles.roadmapName}>{item.name}</h4>
                    <p className={styles.roadmapDesc}>{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
