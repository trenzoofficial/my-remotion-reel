import {z} from 'zod';

export const AgentKeySchema = z.object({
  command: z.string(),
  label: z.string(),
  icon: z.string(),
});

export const CaptionCueSchema = z.object({
  text: z.string(),
  highlight: z.string().optional(),
  fromFrame: z.number().int().nonnegative(),
  toFrame: z.number().int().positive(),
});

export const ReelSchema = z.object({
  channelName: z.string(),
  videoTitle: z.string(),
  thumbnailTopText: z.string(),
  thumbnailBottomText: z.string(),
  thumbnailDuration: z.string(),
  packageScore: z.string(),
  scriptHeading: z.string(),
  scriptLines: z.array(z.string()),
  agentKeys: z.array(AgentKeySchema),
  captions: z.array(CaptionCueSchema),
  searchQueries: z.object({
    hook: z.string(),
    agents: z.string(),
    script: z.string(),
    package: z.string(),
  }),
  sceneDurations: z.object({
    hook: z.number().int().positive(),
    agents: z.number().int().positive(),
    script: z.number().int().positive(),
    package: z.number().int().positive(),
  }),
});

export type ReelProps = z.infer<typeof ReelSchema>;
export type AgentKey = z.infer<typeof AgentKeySchema>;
export type CaptionCue = z.infer<typeof CaptionCueSchema>;
