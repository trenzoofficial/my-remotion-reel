import React from 'react';
import {AbsoluteFill, Series, useCurrentFrame} from 'remotion';
import {ReelProps} from './schema';
import {ThumbnailWall} from './components/ThumbnailWall';
import {SearchBar} from './components/SearchBar';
import {Captions} from './components/Captions';
import {HookScene} from './scenes/HookScene';
import {AgentsGridScene} from './scenes/AgentsGridScene';
import {ScriptCardScene} from './scenes/ScriptCardScene';
import {PackageCardScene} from './scenes/PackageCardScene';

export const YouTubeAutomationReel: React.FC<ReelProps> = (props) => {
  const frame = useCurrentFrame();
  const {hook, agents, script, package: pkg} = props.sceneDurations;

  const s1Start = 0;
  const s2Start = hook;
  const s3Start = hook + agents;
  const s4Start = hook + agents + script;

  let activeQuery = props.searchQueries.hook;
  let queryStartFrame = s1Start;

  if (frame >= s4Start) {
    activeQuery = props.searchQueries.package;
    queryStartFrame = s4Start;
  } else if (frame >= s3Start) {
    activeQuery = props.searchQueries.script;
    queryStartFrame = s3Start;
  } else if (frame >= s2Start) {
    activeQuery = props.searchQueries.agents;
    queryStartFrame = s2Start;
  }

  return (
    <AbsoluteFill>
      <ThumbnailWall />
      <SearchBar query={activeQuery} sceneStartFrame={queryStartFrame} />

      <Series>
        <Series.Sequence durationInFrames={hook}>
          <HookScene />
        </Series.Sequence>

        <Series.Sequence durationInFrames={agents}>
          <AgentsGridScene agentKeys={props.agentKeys} />
        </Series.Sequence>

        <Series.Sequence durationInFrames={script}>
          <ScriptCardScene
            heading={props.scriptHeading}
            lines={props.scriptLines}
          />
        </Series.Sequence>

        <Series.Sequence durationInFrames={pkg}>
          <PackageCardScene
            channelName={props.channelName}
            videoTitle={props.videoTitle}
            thumbnailTopText={props.thumbnailTopText}
            thumbnailBottomText={props.thumbnailBottomText}
            thumbnailDuration={props.thumbnailDuration}
            packageScore={props.packageScore}
          />
        </Series.Sequence>
      </Series>

      <Captions cues={props.captions} />
    </AbsoluteFill>
  );
};
