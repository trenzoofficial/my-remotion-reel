import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {CaptionCue} from '../schema';

interface CaptionsProps {
  cues: CaptionCue[];
}

export const Captions: React.FC<CaptionsProps> = ({cues}) => {
  const frame = useCurrentFrame();
  const active = cues.find((c) => frame >= c.fromFrame && frame <= c.toFrame);

  if (!active) {
    return null;
  }

  const localFrame = frame - active.fromFrame;
  const opacity = interpolate(localFrame, [0, 8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const translateY = interpolate(localFrame, [0, 8], [18, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const words = active.text.split(' ');

  return (
    <div
      style={{
        position: 'absolute',
        top: 232,
        left: 64,
        right: 64,
        textAlign: 'center',
        opacity,
        transform: `translateY(${translateY}px)`,
        zIndex: 35,
        fontFamily: 'system-ui, -apple-system, sans-serif',
      }}
    >
      <div
        style={{
          display: 'inline-block',
          fontSize: 54,
          fontWeight: 900,
          lineHeight: 1.15,
          letterSpacing: -1,
          color: '#ffffff',
          textShadow: '0 8px 28px rgba(0,0,0,0.85)',
        }}
      >
        {words.map((word, idx) => {
          const isHighlight =
            active.highlight &&
            word.toLowerCase().replace(/[^a-z0-9]/gi, '') ===
              active.highlight.toLowerCase().replace(/[^a-z0-9]/gi, '');
          return (
            <span
              key={`${word}-${idx}`}
              style={{
                color: isHighlight ? '#facc15' : '#ffffff',
                marginRight: idx < words.length - 1 ? 14 : 0,
              }}
            >
              {word}
            </span>
          );
        })}
      </div>
    </div>
  );
};
