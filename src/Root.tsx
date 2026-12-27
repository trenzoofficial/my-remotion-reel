import React from 'react';
import {Composition} from 'remotion';
import {ReelProps, ReelSchema} from './schema';
import {YouTubeAutomationReel} from './Video';

export const defaultReelProps: ReelProps = {
  channelName: 'Your Channel',
  videoTitle: 'How Does a Mechanical Watch Work?',
  thumbnailTopText: 'NO',
  thumbnailBottomText: 'BATTERY?',
  thumbnailDuration: '0:38',
  packageScore: '87/100',
  scriptHeading: 'How does a mechanical watch work?',
  scriptLines: [
    'Ek mechanical ghadi bina battery ke kaise chalti hai?',
    'Andar ek coiled spring hoti hai jise mainspring kehte hain.',
    'Yeh spring dhire-dhire energy release karti hai.',
    'Gear train us energy ko precise ticks mein todta hai.',
    'Balance wheel har second same rhythm maintain karta hai.',
  ],
  agentKeys: [
    {command: '/yt-viral', label: 'Ideas', icon: '↗'},
    {command: '/yt-script', label: 'Script', icon: '✎'},
    {command: '/yt-package', label: 'Thumb', icon: '▣'},
    {command: '/yt-edit', label: 'Cuts', icon: '✂'},
    {command: '/yt-retention', label: 'Hook', icon: '◴'},
    {command: '/yt-comment', label: 'Reply', icon: '◉'},
    {command: '/yt-plan', label: 'Plan', icon: '▤'},
    {command: '/yt-shorts', label: 'Shorts', icon: '▷'},
    {command: '/yt-seo', label: 'SEO', icon: '⌕'},
    {command: '/yt-chapters', label: 'Steps', icon: '≡'},
    {command: '/yt-hook', label: 'Intro', icon: '⚡'},
  ],
  captions: [
    {text: 'Poora YouTube automate karo', highlight: 'automate', fromFrame: 0, toFrame: 85},
    {text: '11 AI agents ke saath', highlight: '11', fromFrame: 90, toFrame: 205},
    {text: 'Live script typing ready', highlight: 'script', fromFrame: 210, toFrame: 325},
    {text: 'Title aur thumbnail packed', highlight: 'thumbnail', fromFrame: 330, toFrame: 445},
  ],
  searchQueries: {
    hook: 'youtube automation',
    agents: 'claude skill install',
    script: 'mechanical watch script',
    package: 'watch thumbnail ideas',
  },
  sceneDurations: {
    hook: 90,
    agents: 120,
    script: 120,
    package: 120,
  },
};

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="YouTubeAutomationReel"
      component={YouTubeAutomationReel}
      durationInFrames={450}
      fps={30}
      width={1080}
      height={1920}
      schema={ReelSchema}
      defaultProps={defaultReelProps}
      calculateMetadata={async ({props}) => {
        const total =
          props.sceneDurations.hook +
          props.sceneDurations.agents +
          props.sceneDurations.script +
          props.sceneDurations.package;

        return {
          durationInFrames: total,
          fps: 30,
          width: 1080,
          height: 1920,
          props,
        };
      }}
    />
  );
};
