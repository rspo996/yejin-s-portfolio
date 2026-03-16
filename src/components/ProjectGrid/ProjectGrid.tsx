import { ProjectCard } from '../ProjectCard/ProjectCard';
import styles from './ProjectGrid.module.css';

const projects = [
  {
    title: 'Cyberpunk Action SFX Reel',
    tags: ['Cubase', 'SFX', 'Synthesizer'],
    description: '고주파 에너지 효과음과 기계적 작동음을 강조한 사이버펑크 스타일의 사운드 릴입니다.',
  },
  {
    title: 'Fantasy RPG Ambience',
    tags: ['Logic Pro', 'Ambience', 'Foley'],
    description: '몰입감을 극대화하기 위한 자연 환경음과 마법 효과음 디자인 프로젝트입니다.',
  },
  {
    title: 'Interactive Audio with Wwise',
    tags: ['Wwise', 'Unity', 'Interactive'],
    description: '캐릭터의 상태와 환경의 변화에 따라 실시간으로 변화하는 사운드 시스템 구현 사례입니다.',
  },
  {
    title: 'UI/UX Sound Design Kit',
    tags: ['SFX', 'UI', 'Minimal'],
    description: '모바일 및 PC 게임 인터페이스를 위한 깔끔하고 직관적인 사운드 세트입니다.',
  },
];

export const ProjectGrid = () => {
  return (
    <section id="projects" className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>SOUND REELS</h2>
        <div className={styles.grid}>
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
};
