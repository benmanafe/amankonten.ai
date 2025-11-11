import React from 'react';
import { Platform } from './types';
import { LinkedInIcon } from './components/icons/LinkedInIcon';
import { TwitterIcon } from './components/icons/TwitterIcon';
import { InstagramIcon } from './components/icons/InstagramIcon';
import { TikTokIcon } from './components/icons/TikTokIcon';

interface PlatformConfig {
  name: string;
  // Fix: Replaced JSX.Element with React.ReactElement to resolve namespace issue.
  icon: React.ReactElement;
  aspectRatio: '1:1' | '16:9' | '9:16';
}

export const PLATFORM_CONFIG: Record<Platform, PlatformConfig> = {
  [Platform.INSTAGRAM]: {
    name: 'Instagram',
    icon: <InstagramIcon />,
    aspectRatio: '1:1',
  },
  [Platform.TIKTOK]: {
    name: 'TikTok',
    icon: <TikTokIcon />,
    aspectRatio: '9:16',
  },
  [Platform.TWITTER]: {
    name: 'X/Twitter',
    icon: <TwitterIcon />,
    aspectRatio: '16:9',
  },
  [Platform.LINKEDIN]: {
    name: 'LinkedIn',
    icon: <LinkedInIcon />,
    aspectRatio: '1:1',
  },
};