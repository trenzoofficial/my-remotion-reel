import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';

const TILE_TITLES = [
  'HOW IT WORKS',
  'FASTEST JET',
  'CPU LOGIC',
  'AIRFLOW',
  'MICROCHIPS',
  'WATCH GEARS',
  'OPTICS 101',
  'AI AGENTS',
  'JET ENGINE',
  'LENSES',
  'ROCKET FUEL',
  'BATTERY TECH',
];

export const ThumbnailWall: React.FC = () => {
  const frame = useCurrentFrame();
  const driftY = interpolate(frame, [0, 450], [0, -140], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0e0c0d',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: -260,
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 28,
          transform: `perspective(1200px) rotate(-11deg) rotateX(18deg) translateY(${driftY}px)`,
          opacity: 0.24,
        }}
      >
        {TILE_TITLES.map((title, idx) => (
          <div
            key={title}
            style={{
              height: 240,
              borderRadius: 20,
              background:
                idx % 3 === 0
                  ? 'linear-gradient(135deg, #3b1315 0%, #1a1718 100%)'
                  : idx % 2 === 0
                    ? 'linear-gradient(135deg, #22262e 0%, #141214 100%)'
                    : 'linear-gradient(135deg, #2e2116 0%, #161314 100%)',
              border: '1px solid rgba(255,255,255,0.08)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'rgba(255,255,255,0.72)',
              fontFamily: 'system-ui, -apple-system, sans-serif',
              fontSize: 30,
              fontWeight: 800,
              letterSpacing: 1.5,
              textAlign: 'center',
              padding: 18,
            }}
          >
            {title}
          </div>
        ))}
      </div>

      {/* Vignette + Red Glow */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(255,46,46,0.16) 0%, rgba(12,10,11,0.74) 55%, rgba(8,7,8,0.96) 100%)',
        }}
      />
    </AbsoluteFill>
  );
};
