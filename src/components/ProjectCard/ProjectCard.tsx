import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause } from 'lucide-react';
import styles from './ProjectCard.module.css';
import AudioToggle from './AudioToggle';

interface ProjectCardProps {
  title: string;
  tags: string[];
  description: string;
  videoPlaceholder?: string;
  audioDry?: string;
  audioProcessed?: string;
}

export const ProjectCard = ({ 
  title, 
  tags, 
  description, 
  videoPlaceholder,
  audioDry = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', // Placeholder
  audioProcessed = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' // Placeholder
}: ProjectCardProps) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isProcessed, setIsProcessed] = useState(false);
  
  const dryAudioRef = useRef<HTMLAudioElement | null>(null);
  const processedAudioRef = useRef<HTMLAudioElement | null>(null);

  // Sync playback between dry and processed
  const toggleAudioSource = () => {
    const fromAudio = isProcessed ? processedAudioRef.current : dryAudioRef.current;
    const toAudio = !isProcessed ? processedAudioRef.current : dryAudioRef.current;
    
    if (fromAudio && toAudio) {
      toAudio.currentTime = fromAudio.currentTime;
      if (isPlaying) {
        toAudio.play().catch(() => {});
        fromAudio.pause();
      }
    }
    setIsProcessed(!isProcessed);
  };

  const togglePlay = () => {
    const activeAudio = isProcessed ? processedAudioRef.current : dryAudioRef.current;
    if (activeAudio) {
      if (isPlaying) {
        activeAudio.pause();
      } else {
        activeAudio.play().catch(() => {});
      }
      setIsPlaying(!isPlaying);
    }
  };

  // Cleanup on unmount
  useEffect(() => {
    const dryAudio = dryAudioRef.current;
    const processedAudio = processedAudioRef.current;
    return () => {
      dryAudio?.pause();
      processedAudio?.pause();
    };
  }, []);

  return (
    <motion.div 
      className={styles.card}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      <div className={styles.videoArea}>
        <div className={styles.placeholder}>
          {videoPlaceholder ? (
            <img src={videoPlaceholder} alt={title} className={styles.previewImage} />
          ) : (
            <>
              <Play size={48} className={styles.playIcon} />
              <span className={styles.previewText}>PREVIEW_MODULE</span>
            </>
          )}
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.tagList}>
          {tags.map((tag, index) => (
            <span key={index} className={styles.tag}>// {tag}</span>
          ))}
        </div>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>

        {/* Custom Audio Player */}
        <div className={styles.audioPlayer}>
          <div className={styles.playerControls}>
            <button 
              className={styles.playButton} 
              onClick={togglePlay}
              aria-label={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" />}
            </button>
            
            <div className={styles.waveformContainer}>
              <div className={`${styles.waveform} ${isPlaying ? styles.animating : ''}`}>
                {[...Array(20)].map((_, i) => (
                  <div key={i} className={styles.waveBar} style={{ height: `${Math.random() * 80 + 20}%` }}></div>
                ))}
              </div>
            </div>

            <AudioToggle isProcessed={isProcessed} onToggle={toggleAudioSource} />
          </div>
        </div>
      </div>

      {/* Hidden Audio Elements */}
      <audio ref={dryAudioRef} src={audioDry} preload="auto" loop />
      <audio ref={processedAudioRef} src={audioProcessed} preload="auto" loop />
    </motion.div>
  );
};
