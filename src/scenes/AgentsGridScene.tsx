import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {AgentKey} from '../schema';
import {PromptBar} from '../components/PromptBar';

interface AgentsGridSceneProps {
  agentKeys: AgentKey[];
}

export const AgentsGridScene: React.FC<AgentsGridSceneProps> = ({agentKeys}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const tiltX = interpolate(frame, [0, 35, 120], [34, 18, 12], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const tiltZ = interpolate(frame, [0, 35, 120], [-8, -2, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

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
          width: 920,
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 22,
          marginTop: 60,
          transform: `perspective(1200px) rotateX(${tiltX}deg) rotateZ(${tiltZ}deg)`,
        }}
      >
        {agentKeys.map((agent, index) => {
          const delay = index * 3;
          const enter = spring({
            frame: Math.max(0, frame - delay),
            fps,
            config: {damping: 14, stiffness: 120},
          });

          const translateY = interpolate(enter, [0, 1], [60, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });

          const opacity = interpolate(enter, [0, 1], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });

          return (
            <div
              key={agent.command}
              style={{
                height: 185,
                borderRadius: 28,
                background: 'linear-gradient(180deg, #27272a 0%, #141416 100%)',
                border: '1.5px solid rgba(255,255,255,0.16)',
                boxShadow:
                  '0 18px 0 #7f1d1d, 0 28px 46px rgba(220,38,38,0.42), inset 0 2px 6px rgba(255,255,255,0.2)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 10,
                padding: 16,
                opacity,
                transform: `translateY(${translateY}px)`,
              }}
            >
              <div style={{fontSize: 38, color: '#f87171'}}>{agent.icon}</div>
              <div
                style={{
                  fontSize: 22,
                  fontWeight: 800,
                  color: '#ffffff',
                  fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace',
                }}
              >
                {agent.command}
              </div>
              <div style={{fontSize: 18, fontWeight: 600, color: '#a1a1aa'}}>
                {agent.label}
              </div>
            </div>
          );
        })}
      </div>

      <PromptBar command="How can I help you today?" />
    </AbsoluteFill>
  );
};
