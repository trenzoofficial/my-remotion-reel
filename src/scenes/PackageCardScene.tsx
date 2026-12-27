import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {PromptBar} from '../components/PromptBar';

interface PackageCardSceneProps {
  channelName: string;
  videoTitle: string;
  thumbnailTopText: string;
  thumbnailBottomText: string;
  thumbnailDuration: string;
  packageScore: string;
}

export const PackageCardScene: React.FC<PackageCardSceneProps> = ({
  channelName,
  videoTitle,
  thumbnailTopText,
  thumbnailBottomText,
  thumbnailDuration,
  packageScore,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: {damping: 13, stiffness: 105},
  });

  const scale = interpolate(enter, [0, 1], [0.85, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const badgePop = spring({
    frame: Math.max(0, frame - 20),
    fps,
    config: {damping: 11, stiffness: 140},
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
          width: 880,
          borderRadius: 36,
          backgroundColor: '#18181b',
          border: '2px solid rgba(255,255,255,0.14)',
          boxShadow: '0 40px 90px rgba(0,0,0,0.65)',
          overflow: 'hidden',
          transform: `perspective(1200px) rotate(1.5deg) scale(${scale})`,
          position: 'relative',
          marginTop: 40,
        }}
      >
        {/* Split Thumbnail Preview */}
        <div
          style={{
            height: 495,
            background: 'linear-gradient(125deg, #27272a 0%, #27272a 52%, #14532d 52%, #166534 100%)',
            position: 'relative',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            padding: '0 56px',
          }}
        >
          <div
            style={{
              fontSize: 96,
              fontWeight: 950,
              color: '#ffffff',
              lineHeight: 0.95,
              textShadow: '0 8px 24px rgba(0,0,0,0.45)',
            }}
          >
            {thumbnailTopText}
          </div>
          <div
            style={{
              fontSize: 88,
              fontWeight: 950,
              color: '#facc15',
              lineHeight: 1.0,
              textShadow: '0 8px 24px rgba(0,0,0,0.45)',
            }}
          >
            {thumbnailBottomText}
          </div>

          {/* Duration Pill */}
          <div
            style={{
              position: 'absolute',
              right: 28,
              bottom: 24,
              backgroundColor: 'rgba(0,0,0,0.82)',
              color: '#ffffff',
              fontSize: 24,
              fontWeight: 800,
              padding: '6px 14px',
              borderRadius: 10,
            }}
          >
            {thumbnailDuration}
          </div>
        </div>

        {/* Metadata Footer */}
        <div
          style={{
            padding: '32px 36px',
            display: 'flex',
            alignItems: 'center',
            gap: 22,
          }}
        >
          <div
            style={{
              width: 68,
              height: 68,
              borderRadius: 34,
              background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 30,
              fontWeight: 900,
              flexShrink: 0,
            }}
          >
            {channelName.charAt(0).toUpperCase()}
          </div>
          <div style={{flex: 1}}>
            <div style={{fontSize: 34, fontWeight: 800, color: '#ffffff', lineHeight: 1.2}}>
              {videoTitle}
            </div>
            <div style={{fontSize: 24, color: '#a1a1aa', marginTop: 6, fontWeight: 600}}>
              {channelName} · Draft
            </div>
          </div>
        </div>

        {/* Floating Score Badge */}
        <div
          style={{
            position: 'absolute',
            top: 28,
            right: 28,
            backgroundColor: '#2563eb',
            color: '#ffffff',
            fontSize: 30,
            fontWeight: 900,
            padding: '12px 24px',
            borderRadius: 20,
            boxShadow: '0 14px 32px rgba(37,99,235,0.5)',
            transform: `scale(${badgePop})`,
          }}
        >
          {packageScore}
        </div>
      </div>

      <PromptBar command="/yt-package" />
    </AbsoluteFill>
  );
};
