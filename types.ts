
export interface AgentMetrics {
  gpuUtil: number; // percentage
  memory: number; // MB
  tps: number; // Tokens per second
  latency: number; // ms
  temperature: number; // Celsius
  totalTokens: number;
}

export interface Agent {
  id: string;
  name: string;
  role: string; // e.g., "Democrat", "Republican", "Security Council Member"
  persona: string; // Detailed system prompt or personality description
  port: string; // e.g., "8080", "11434"
  color: string; // Tailwind color class prefix e.g., "blue", "red"
  avatar: string;
  isTyping?: boolean;
  metrics?: AgentMetrics;
}

export interface Message {
  id: string;
  senderId: string; // 'moderator' or agent.id
  text: string;
  timestamp: number;
  type: 'text' | 'system';
}

export type ViewMode = 'setup' | 'conference';

export const AGENT_COLORS = [
  { name: 'Blue', value: 'blue', hex: '#3b82f6' },
  { name: 'Red', value: 'red', hex: '#ef4444' },
  { name: 'Green', value: 'emerald', hex: '#10b981' },
  { name: 'Purple', value: 'purple', hex: '#8b5cf6' },
  { name: 'Orange', value: 'orange', hex: '#f97316' },
  { name: 'Cyan', value: 'cyan', hex: '#06b6d4' },
  { name: 'Pink', value: 'pink', hex: '#ec4899' },
  { name: 'Yellow', value: 'yellow', hex: '#eab308' },
];

export const PRESETS = {
  DEBATE: [
    { name: 'Candidate A', role: 'Democrat', persona: 'You are a progressive democrat debating fiscal policy.', color: 'blue', avatar: 'https://picsum.photos/seed/forest/500' },
    { name: 'Candidate B', role: 'Republican', persona: 'You are a conservative republican debating fiscal policy.', color: 'red', avatar: 'https://picsum.photos/seed/night/500' },
  ],
  UN_COUNCIL: [
    { name: 'USA', role: 'Representative', persona: 'You represent the interests of the United States.', color: 'blue', avatar: 'https://picsum.photos/seed/usa/200' },
    { name: 'China', role: 'Representative', persona: 'You represent the interests of the People\'s Republic of China.', color: 'red', avatar: 'https://picsum.photos/seed/chn/200' },
    { name: 'France', role: 'Representative', persona: 'You represent the interests of France.', color: 'purple', avatar: 'https://picsum.photos/seed/fra/200' },
    { name: 'UK', role: 'Representative', persona: 'You represent the interests of the United Kingdom.', color: 'cyan', avatar: 'https://picsum.photos/seed/uk/200' },
  ]
};