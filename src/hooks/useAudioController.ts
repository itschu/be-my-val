import { useRef, useState } from 'react';

interface UseAudioControllerProps {
  audioSrc: string;
  volume: number;
}

interface UseAudioControllerReturn {
  play: () => void;
  isPlaying: boolean;
}

export const useAudioController = ({
  audioSrc,
  volume,
}: UseAudioControllerProps): UseAudioControllerReturn => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const play = () => {
    try {
      // Clean up any existing audio
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }

      // Create new audio instance
      const audio = new Audio(audioSrc);
      audio.volume = volume;
      audioRef.current = audio;

      // Attempt to play
      const playPromise = audio.play();

      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
          })
          .catch((error) => {
            console.warn('Audio playback failed:', error);
            setIsPlaying(false);
          });
      }
    } catch (error) {
      console.warn('Audio initialization failed:', error);
      setIsPlaying(false);
    }
  };

  return {
    play,
    isPlaying,
  };
};