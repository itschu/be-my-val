export interface PoemSection {
  id: string;
  order: number;
  text: string;
}

export interface PolaroidAsset {
  id: string;
  src: string;
  alt: string;
  allowedSectionIds?: string[];
  importance?: 'high' | 'normal';
}

export interface AppConfig {
  audio: {
    src: string;
    volume: number;
  };
  progressIndicator: {
    type: 'dots';
    position: 'side';
  };
  messages: {
    welcomeTitle: string;
    welcomeSubtitle: string;
    finalQuestion: string;
    celebration: string;
    playfulNoMessages: string[];
  };
}

export interface PolaroidPlacement {
  assetId: string;
  sectionId: string;
  xPct: number;
  yPct: number;
  rotationDeg: number;
  zIndex: number;
  hidden: boolean;
  isPortrait?: boolean;
}