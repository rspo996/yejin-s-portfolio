import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import styles from './ProjectCard.module.css';

interface ProjectCardProps {
  title: string;
  tags: string[];
  description: string;
  videoPlaceholder?: string;
}

export const ProjectCard = ({ title, tags, description }: ProjectCardProps) => {
  return (
    <motion.div 
      className={styles.card}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.4 }}
    >
      <div className={styles.videoArea}>
        <div className={styles.placeholder}>
          <Play size={48} className={styles.playIcon} />
          <span>PREVIEW</span>
        </div>
      </div>
      <div className={styles.content}>
        <div className={styles.tagList}>
          {tags.map((tag, index) => (
            <span key={index} className={styles.tag}>#{tag}</span>
          ))}
        </div>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
      </div>
    </motion.div>
  );
};
