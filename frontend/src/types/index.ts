export interface EEGData { channels: string[]; sample_rate: number; data: Record<string, number[]>; time: number[]; duration: number; }
export interface BandPower { delta: number; theta: number; alpha: number; beta: number; gamma: number; }
export interface BrainState {
  focus: number;
  relaxation: number;
  fatigue: number;
  status: 'focused' | 'relaxed' | 'fatigued' | 'neutral';
  statusLabel: string;
  statusColor: string;
  timestamp: number;
}
export interface ChannelCorrelation {
  channel: string;
  targetChannel: string;
  correlation: number;
  coherence: number;
}
export interface CorrelationData {
  targetChannel: string;
  correlations: ChannelCorrelation[];
}

export interface RecordingFrame {
  relativeTime: number;
  eeg: EEGData;
  bands: BandPower;
  brainState: BrainState;
}

export interface Recording {
  id: string;
  name: string;
  channel: string;
  startTime: number;
  endTime: number;
  duration: number;
  frames: RecordingFrame[];
}

export interface PlaybackState {
  isPlaying: boolean;
  currentTime: number;
  currentFrame: RecordingFrame | null;
}

export interface ScenarioTemplate {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  targetState: 'focused' | 'relaxed' | 'fatigued';
  recommendedChannel: string;
  recommendedDuration: number;
  highlightBand: 'delta' | 'theta' | 'alpha' | 'beta' | 'gamma';
  tips: string[];
}

export const SCENARIO_TEMPLATES: ScenarioTemplate[] = [
  {
    id: 'focus',
    name: '专注测试',
    description: '监测注意力集中程度，评估专注力水平与稳定性',
    icon: '🎯',
    color: '#1976d2',
    targetState: 'focused',
    recommendedChannel: 'Fp1',
    recommendedDuration: 600,
    highlightBand: 'beta',
    tips: ['保持安静环境，减少干扰', '选择需要高度集中的认知任务', '关注 β 波段功率变化趋势', '建议每次至少采集 5 分钟'],
  },
  {
    id: 'relaxation',
    name: '放松测试',
    description: '监测身心放松程度，评估冥想或休息效果',
    icon: '🍃',
    color: '#388e3c',
    targetState: 'relaxed',
    recommendedChannel: 'O1',
    recommendedDuration: 900,
    highlightBand: 'alpha',
    tips: ['选择安静舒适的环境', '闭眼或注视固定点', '关注 α 波段功率提升', '深呼吸有助于进入放松状态'],
  },
  {
    id: 'fatigue',
    name: '疲劳测试',
    description: '监测疲劳积累过程，评估持续工作后的脑力消耗',
    icon: '😴',
    color: '#d32f2f',
    targetState: 'fatigued',
    recommendedChannel: 'F3',
    recommendedDuration: 1200,
    highlightBand: 'theta',
    tips: ['在连续工作后进行采集', '执行重复性认知任务加速疲劳', '关注 θ 波段功率上升', '建议采集时长 10 分钟以上'],
  },
];
