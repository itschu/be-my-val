import { AppConfig } from '../types';

export const appConfig: AppConfig = {
  audio: {
    src: '/assets/audio/background-music.mp3',
    volume: 0.5
  },
  progressIndicator: {
    type: 'dots',
    position: 'side'
  },
  messages: {
    welcomeTitle: 'A Journey of Love',
    welcomeSubtitle: 'A story written in the stars, just for you',
    finalQuestion: 'Will you be my Valentine?',
    celebration: "You've filled my heart with joy! 💕",
    playfulNoMessages: [
      'Are you certain, my love? 🥺',
      'Take a moment to reconsider... 💭',
      'My heart skips a beat hoping for yes 💫',
      'One more chance, darling? 🙏',
      'I have so much love to give... 💝',
      'Say yes and make me the happiest ✨',
    ]
  }
};