import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {PromptBar} from '../components/PromptBar';

interface ScriptCardSceneProps {
  heading: string;
  lines: string[];
}

export const ScriptCardScene: React.FC<ScriptCardSceneProps> = ({heading, lines}) => {
  const frame = useCurrentFrame();

  const cardY = interpolate(frame, [0, 20], [100, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const cardOpacity = interpolate(frame, [0, 18], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const totalChars = lines.join(' ').length;
  const typedChars = Math.floor(
    interpolate(frame, [18, 95], [0, Math.min(totalChars, 110)], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }),
  );

  let remaining = typedChars;

  return (
    <AbsoluteFill
      style={{
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'system-ui, -apple-system, sans-serif',
      }}
    >
      <div
        style={{
          width: 860,
          minHeight: 760,
          borderRadius: 34,
          backgroundColor: '#faf6ee',
          color: '#1c1917',
          padding: '54px 56px',
          boxShadow: '0 40px 90px rgba(0,0,0,0.6)',
          transform: `perspective(1200px) rotate(-3deg) rotateX(8deg) translateY(${cardY}px)`,
          opacity: cardOpacity,
          marginTop: 40,
        }}
      >
        <div
          style={{
            display: 'inline-block',
            backgroundColor: '#e87a54',
            color: '#ffffff',
            fontSize: 22,
            fontWeight: 900,
            letterSpacing: 2,
            padding: '8px 18px',
            borderRadius: 10,
            marginBottom: 26,
          }}
        >
          SCRIPT
        </div>

        <div
          style={{
            fontSize: 44,
            fontWeight: 900,
            lineHeight: 1.15,
            marginBottom: 38,
            color: '#111827',
          }}
        >
          {heading}
        </div>

        <div style={{display: 'flex', flexDirection: 'column', gap: 22}}>
          {lines.map((line, idx) => {
            const sliceLen = Math.max(0, Math.min(line.length, remaining));
            const shown = line.slice(0, sliceLen);
            remaining -= sliceLen;

            return (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  gap: 20,
                  fontSize: 28,
                  lineHeight: 1.35,
                  borderBottom: '1px solid rgba(0,0,0,0.08)',
                  paddingBottom: 14,
                }}
              >
                <span style={{color: '#a8a29e', fontWeight: 700, width: 30}}>
                  {idx + 1}
                </span>
                <span style={{color: '#292524', fontWeight: 600, flex: 1}}>
                  {shown}
                  {sliceLen > 0 && sliceLen < line.length && (
                    <span style={{color: '#e87a54'}}>|</span>
                  )}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <PromptBar command="/yt-script" />
    </AbsoluteFill>
  );
};
