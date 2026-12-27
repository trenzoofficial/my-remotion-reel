import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';

export const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const pop = spring({
    frame,
    fps,
    config: {damping: 12, stiffness: 110},
  });

  const floatY = interpolate(frame, [0, 45, 90], [0, -18, 0], {
    easing: Easing.inOut(Easing.sin),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const scale = interpolate(pop, [0, 1], [0.72, 1], {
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
      {/* Monitor frame with 3D-styled glossy YouTube play button */}
      <div
        style={{
          width: 720,
          height: 520,
          borderRadius: 44,
          background: 'linear-gradient(160deg, #1e1c1e 0%, #100f10 100%)',
          border: '2px solid rgba(255,255,255,0.12)',
          boxShadow: '0 40px 90px rgba(0,0,0,0.7), 0 0 80px rgba(255,0,51,0.22)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `perspective(1100px) rotateY(-8deg) rotateX(6deg) translateY(${floatY}px) scale(${scale})`,
          position: 'relative',
        }}
      >
        {/* Status dots */}
        <div
          style={{
            position: 'absolute',
            left: 34,
            top: 40,
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
          }}
        >
          {[0, 1, 2, 3].map((dot) => (
            <div
              key={dot}
              style={{
                width: 14,
                height: 14,
                borderRadius: 7,
                backgroundColor: dot < 3 ? '#22c55e' : 'rgba(34,197,94,0.3)',
              }}
            />
          ))}
        </div>

        {/* Play Button */}
        <div
          style={{
            width: 280,
            height: 196,
            borderRadius: 46,
            background: 'linear-gradient(180deg, #ff2a4b 0%, #c80024 100%)',
            boxShadow:
              '0 26px 50px rgba(200,0,36,0.5), inset 0 6px 14px rgba(255,255,255,0.35)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              width: 0,
              height: 0,
              borderTop: '42px solid transparent',
              borderBottom: '42px solid transparent',
              borderLeft: '72px solid #ffffff',
              marginLeft: 14,
              filter: 'drop-shadow(0 6px 12px rgba(0,0,0,0.3))',
            }}
          />
        </div>

        <div
          style={{
            marginTop: 42,
            fontSize: 28,
            fontWeight: 700,
            color: 'rgba(255,255,255,0.85)',
            letterSpacing: 1.5,
          }}
        >
          AI AUTOMATION WORKFLOW
        </div>
      </div>
    </AbsoluteFill>
  );
};
