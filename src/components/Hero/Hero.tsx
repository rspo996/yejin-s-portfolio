import { motion } from 'framer-motion';
import styles from './Hero.module.css';

export const Hero = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.overlay}></div>
      <motion.div 
        className={styles.content}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <motion.span 
          className={styles.tagline}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          GAME SOUND DESIGNER
        </motion.span>
        <motion.h1 
          className={styles.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          사운드로 게임에 생명력을 불어넣다
        </motion.h1>
        <motion.p 
          className={styles.description}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          단순한 효과음을 넘어, 플레이어의 몰입을 완성하는 정교한 청각적 경험을 설계합니다.
          현재 Cubase Pro를 기반으로 고품질 SFX를 제작하며, Wwise와 Unity를 통해 상호작용하는 사운드 시스템을 학습하고 있습니다.
        </motion.p>
        <motion.div 
          className={styles.ctaContainer}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.5 }}
        >
          <a href="#projects" className={styles.primaryCta}>View Projects</a>
          <a href="#contact" className={styles.secondaryCta}>Contact Me</a>
        </motion.div>
      </motion.div>
    </section>
  );
};
