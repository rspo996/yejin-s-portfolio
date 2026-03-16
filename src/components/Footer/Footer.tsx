import { Mail, Linkedin, Github } from 'lucide-react';
import styles from './Footer.module.css';

export const Footer = () => {
  return (
    <footer id="contact" className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.info}>
            <h2 className={styles.title}>LET'S CREATE SOUND TOGETHER</h2>
            <p className={styles.desc}>게임의 몰입도를 높이는 최상의 사운드 솔루션을 제안합니다.</p>
          </div>
          <div className={styles.socials}>
            <a href="mailto:contact@example.com" className={styles.socialLink}>
              <Mail size={24} />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
              <Linkedin size={24} />
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className={styles.socialLink}>
              <Github size={24} />
            </a>
          </div>
        </div>
        <div className={styles.bottom}>
          <p className={styles.copyright}>© 2026 Sound Engineer Portfolio. All rights reserved.</p>
          <div className={styles.links}>
            <span>Built with React & Framer Motion</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
