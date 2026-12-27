import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';

interface SearchBarProps {
  query: string;
  sceneStartFrame: number;
}

export const SearchBar: React.FC<SearchBarProps> = ({query, sceneStartFrame}) => {
  const frame = useCurrentFrame();
  const localFrame = Math.max(0, frame - sceneStartFrame);

  const visibleChars = Math.floor(
    interpolate(localFrame, [0, 32], [0, query.length], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }),
  );

  const displayText = query.slice(0, visibleChars);
  const cursorVisible = Math.floor(frame / 10) % 2 === 0;

  return (
    <div
      style={{
        position: 'absolute',
        top: 90,
        left: 56,
        right: 56,
        height: 92,
        borderRadius: 46,
        backgroundColor: 'rgba(255, 255, 255, 0.96)',
        boxShadow: '0 22px 50px rgba(0, 0, 0, 0.45)',
        display: 'flex',
        alignItems: 'center',
        padding: '0 28px',
        gap: 18,
        zIndex: 40,
        fontFamily: 'system-ui, -apple-system, sans-serif',
      }}
    >
      {/* YouTube-style badge */}
      <div
        style={{
          width: 48,
          height: 34,
          borderRadius: 9,
          backgroundColor: '#FF0033',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        <div
          style={{
            width: 0,
            height: 0,
            borderTop: '8px solid transparent',
            borderBottom: '8px solid transparent',
            borderLeft: '14px solid #FFFFFF',
            marginLeft: 3,
          }}
        />
      </div>

      {/* Typing query */}
      <div
        style={{
          flex: 1,
          fontSize: 30,
          fontWeight: 600,
          color: '#18181b',
          whiteSpace: 'nowrap',
          overflow: 'hidden',
        }}
      >
        {displayText}
        <span
          style={{
            opacity: cursorVisible ? 1 : 0,
            color: '#FF0033',
            fontWeight: 700,
          }}
        >
          |
        </span>
      </div>

      {/* Notification dot */}
      <div style={{position: 'relative', fontSize: 30, lineHeight: 1}}>
        <span style={{color: '#27272a'}}>🔔</span>
        <div
          style={{
            position: 'absolute',
            top: -2,
            right: -2,
            width: 14,
            height: 14,
            borderRadius: 7,
            backgroundColor: '#FF0033',
            border: '2px solid #ffffff',
          }}
        />
      </div>

      {/* Avatar circle */}
      <div
        style={{
          width: 48,
          height: 48,
          borderRadius: 24,
          background: 'linear-gradient(135deg, #2563eb 0%, #1e293b 100%)',
          color: '#ffffff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 22,
          fontWeight: 800,
          flexShrink: 0,
        }}
      >
        Y
      </div>
    </div>
  );
};
