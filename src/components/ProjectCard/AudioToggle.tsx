import React from 'react';
import styles from './AudioToggle.module.css';

interface AudioToggleProps {
  isProcessed: boolean;
  onToggle: () => void;
}

const AudioToggle: React.FC<AudioToggleProps> = ({ isProcessed, onToggle }) => {
  const handleClick = (targetState: boolean) => {
    if (isProcessed !== targetState) {
      onToggle();
    }
  };

  return (
    <div className={styles.container}>
      <button
        type="button"
        className={`${styles.toggleButton} ${!isProcessed ? styles.active : ''}`}
        onClick={() => handleClick(false)}
        aria-pressed={!isProcessed}
      >
        DRY
      </button>
      <button
        type="button"
        className={`${styles.toggleButton} ${isProcessed ? styles.active : ''}`}
        onClick={() => handleClick(true)}
        aria-pressed={isProcessed}
      >
        PROCESSED
      </button>
    </div>
  );
};

export default AudioToggle;
