import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';

interface PromptBarProps {
  command: string;
}

export const PromptBar: React.FC<PromptBarProps> = ({command}) => {
  const frame = useCurrentFrame();
  const visibleChars = Math.floor(
    interpolate(frame, [10, 42], [0, command.length], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }),
  );
  const showCursor = Math.floor(frame / 9) % 2 === 0;

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 110,
        left: 64,
        right: 64,
        height: 108,
        borderRadius: 30,
        backgroundColor: '#1f1d1b',
        border: '2px solid rgba(255,255,255,0.12)',
        boxShadow: '0 24px 60px rgba(0,0,0,0.55)',
        display: 'flex',
        alignItems: 'center',
        padding: '0 24px',
        gap: 18,
        fontFamily: 'system-ui, -apple-system, sans-serif',
      }}
    >
      {/* Coral/orange starburst mark */}
      <div
        style={{
          color: '#e87a54',
          fontSize: 38,
          fontWeight: 800,
          lineHeight: 1,
        }}
      >
        ✳
      </div>

      <div
        style={{
          flex: 1,
          fontSize: 32,
          fontWeight: 500,
          color: '#f5f5f4',
          fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
        }}
      >
        {command.slice(0, visibleChars)}
        <span style={{color: '#e87a54', opacity: showCursor ? 1 : 0}}>|</span>
      </div>

      <div
        style={{
          width: 58,
          height: 58,
          borderRadius: 29,
          backgroundColor: '#d96b43',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#ffffff',
          fontSize: 30,
          fontWeight: 800,
        }}
      >
        ↑
      </div>
    </div>
  );
};
