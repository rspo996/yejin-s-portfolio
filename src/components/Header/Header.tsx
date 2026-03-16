import styles from './Header.module.css';

export const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>[SOUND ENGINEER]</div>
      <nav className={styles.nav}>
        <a href="#projects" className={styles.navLink}>PROJECTS</a>
        <a href="#skills" className={styles.navLink}>SKILLS</a>
        <a href="#about" className={styles.navLink}>ABOUT</a>
        <a href="#contact" className={styles.navLink}>CONTACT</a>
      </nav>
    </header>
  );
};
