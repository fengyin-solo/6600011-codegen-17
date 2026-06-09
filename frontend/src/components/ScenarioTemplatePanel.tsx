import React, { useState } from 'react';
import { useEEGStore } from '../store/eeg';
import { SCENARIO_TEMPLATES, ScenarioTemplate } from '../types';

const CHANNEL_NAMES: Record<string, string> = {
  Fp1: '左前额', Fp2: '右前额', F3: '左额', F4: '右额',
  C3: '左中央', C4: '右中央', P3: '左顶', P4: '右顶',
  O1: '左枕', O2: '右枕',
};

const BAND_LABELS: Record<string, string> = {
  delta: 'δ (0.5-4Hz)',
  theta: 'θ (4-8Hz)',
  alpha: 'α (8-13Hz)',
  beta: 'β (13-30Hz)',
  gamma: 'γ (30-100Hz)',
};

const formatDuration = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  return `${mins} 分钟`;
};

const TemplateCard: React.FC<{
  template: ScenarioTemplate;
  isActive: boolean;
  isRecording: boolean;
  onSelect: () => void;
  onStart: () => void;
}> = ({ template, isActive, isRecording, onSelect, onStart }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      style={{
        borderRadius: '10px',
        border: isActive ? `2px solid ${template.color}` : '1px solid #e0e0e0',
        background: isActive
          ? `linear-gradient(135deg, ${template.color}10, ${template.color}05)`
          : '#fff',
        overflow: 'hidden',
        transition: 'all 0.3s ease',
        boxShadow: isActive ? `0 2px 12px ${template.color}30` : 'none',
      }}
    >
      <div
        style={{
          padding: '14px',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
        }}
        onClick={() => setExpanded(!expanded)}
      >
        <div
          style={{
            width: '44px',
            height: '44px',
            borderRadius: '10px',
            background: isActive
              ? template.color
              : `${template.color}18`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '22px',
            flexShrink: 0,
            transition: 'all 0.3s ease',
            boxShadow: isActive ? `0 2px 8px ${template.color}40` : 'none',
          }}
        >
          {template.icon}
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{
            fontSize: '14px',
            fontWeight: 700,
            color: isActive ? template.color : '#333',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
          }}>
            {template.name}
            {isActive && (
              <span style={{
                fontSize: '10px',
                padding: '2px 6px',
                background: template.color,
                color: '#fff',
                borderRadius: '4px',
                fontWeight: 600,
              }}>
                已选择
              </span>
            )}
          </div>
          <div style={{
            fontSize: '12px',
            color: '#666',
            marginTop: '2px',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}>
            {template.description}
          </div>
        </div>
        <span style={{
          fontSize: '12px',
          color: '#999',
          transform: expanded ? 'rotate(180deg)' : 'rotate(0)',
          transition: 'transform 0.2s ease',
        }}>
          ▼
        </span>
      </div>

      {expanded && (
        <div style={{
          padding: '0 14px 14px',
          borderTop: '1px solid #f0f0f0',
          marginTop: '0',
          paddingTop: '12px',
        }}>
          <div style={{
            display: 'flex',
            gap: '8px',
            flexWrap: 'wrap',
            marginBottom: '12px',
          }}>
            <span style={{
              fontSize: '11px',
              padding: '4px 8px',
              background: '#f5f5f5',
              borderRadius: '4px',
              color: '#555',
            }}>
              推荐通道: {CHANNEL_NAMES[template.recommendedChannel]}
            </span>
            <span style={{
              fontSize: '11px',
              padding: '4px 8px',
              background: '#f5f5f5',
              borderRadius: '4px',
              color: '#555',
            }}>
              建议时长: {formatDuration(template.recommendedDuration)}
            </span>
            <span style={{
              fontSize: '11px',
              padding: '4px 8px',
              background: `${template.color}15`,
              borderRadius: '4px',
              color: template.color,
              fontWeight: 500,
            }}>
              关注波段: {BAND_LABELS[template.highlightBand]}
            </span>
          </div>

          <div style={{ marginBottom: '12px' }}>
            <div style={{ fontSize: '11px', fontWeight: 600, color: '#666', marginBottom: '6px' }}>
              实验建议
            </div>
            {template.tips.map((tip, i) => (
              <div key={i} style={{
                fontSize: '11px',
                color: '#777',
                padding: '3px 0',
                paddingLeft: '12px',
                position: 'relative',
              }}>
                <span style={{
                  position: 'absolute',
                  left: 0,
                  color: template.color,
                }}>•</span>
                {tip}
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '8px' }}>
            {!isActive ? (
              <button
                onClick={(e) => { e.stopPropagation(); onSelect(); }}
                style={{
                  flex: 1,
                  padding: '10px',
                  background: template.color,
                  color: '#fff',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '13px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'transform 0.2s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.02)')}
                onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
              >
                套用此模板
              </button>
            ) : !isRecording ? (
              <button
                onClick={(e) => { e.stopPropagation(); onStart(); }}
                style={{
                  flex: 1,
                  padding: '10px',
                  background: `linear-gradient(135deg, ${template.color}, ${template.color}cc)`,
                  color: '#fff',
                  border: 'none',
                  borderRadius: '8px',
                  fontSize: '13px',
                  fontWeight: 600,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  transition: 'transform 0.2s',
                  boxShadow: `0 2px 8px ${template.color}40`,
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.02)')}
                onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
              >
                <span style={{ fontSize: '14px' }}>⏺</span>
                开始 {template.name}采集
              </button>
            ) : (
              <div style={{
                flex: 1,
                padding: '10px',
                background: `${template.color}10`,
                borderRadius: '8px',
                textAlign: 'center',
                fontSize: '13px',
                color: template.color,
                fontWeight: 500,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
              }}>
                <span style={{
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: template.color,
                  animation: 'templatePulse 1s infinite',
                }} />
                采集进行中...
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export const ScenarioTemplatePanel: React.FC = () => {
  const { activeTemplate, isRecording, applyTemplate, clearTemplate, startRecording } = useEEGStore();

  const handleSelectTemplate = (template: ScenarioTemplate) => {
    if (isRecording) return;
    applyTemplate(template);
  };

  const handleStartFromTemplate = () => {
    if (!activeTemplate || isRecording) return;
    startRecording();
  };

  const handleClearTemplate = () => {
    if (isRecording) return;
    clearTemplate();
  };

  return (
    <div style={{
      padding: '16px',
      background: '#fff',
      borderRadius: '12px',
      margin: '16px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
    }}>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '12px',
      }}>
        <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '18px' }}>📋</span>
          实验场景模板
        </h3>
        {activeTemplate && (
          <button
            onClick={handleClearTemplate}
            disabled={isRecording}
            style={{
              padding: '4px 10px',
              background: isRecording ? '#f5f5f5' : '#ffebee',
              color: isRecording ? '#bbb' : '#d32f2f',
              border: 'none',
              borderRadius: '4px',
              fontSize: '11px',
              cursor: isRecording ? 'not-allowed' : 'pointer',
              fontWeight: 500,
            }}
          >
            ✕ 取消模板
          </button>
        )}
      </div>

      {activeTemplate && !isRecording && (
        <div style={{
          padding: '10px 14px',
          background: `linear-gradient(135deg, ${activeTemplate.color}15, ${activeTemplate.color}08)`,
          border: `1px solid ${activeTemplate.color}30`,
          borderRadius: '8px',
          marginBottom: '12px',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
        }}>
          <span style={{ fontSize: '20px' }}>{activeTemplate.icon}</span>
          <div>
            <div style={{ fontSize: '12px', fontWeight: 600, color: activeTemplate.color }}>
              当前模板: {activeTemplate.name}
            </div>
            <div style={{ fontSize: '11px', color: '#888', marginTop: '1px' }}>
              通道: {CHANNEL_NAMES[activeTemplate.recommendedChannel]} · 关注: {BAND_LABELS[activeTemplate.highlightBand]}
            </div>
          </div>
        </div>
      )}

      {activeTemplate && isRecording && (
        <div style={{
          padding: '12px 14px',
          background: `linear-gradient(135deg, ${activeTemplate.color}18, ${activeTemplate.color}08)`,
          border: `2px solid ${activeTemplate.color}`,
          borderRadius: '10px',
          marginBottom: '12px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
            <span style={{ fontSize: '24px' }}>{activeTemplate.icon}</span>
            <div>
              <div style={{ fontSize: '14px', fontWeight: 700, color: activeTemplate.color }}>
                {activeTemplate.name} · 采集中
              </div>
              <div style={{ fontSize: '11px', color: '#888', marginTop: '2px' }}>
                {CHANNEL_NAMES[activeTemplate.recommendedChannel]} · {BAND_LABELS[activeTemplate.highlightBand]}
              </div>
            </div>
          </div>
          <div style={{
            height: '4px',
            background: `${activeTemplate.color}20`,
            borderRadius: '2px',
            overflow: 'hidden',
          }}>
            <div style={{
              height: '100%',
              width: '40%',
              background: activeTemplate.color,
              borderRadius: '2px',
              animation: 'templateProgress 2s ease-in-out infinite',
            }} />
          </div>
        </div>
      )}

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {SCENARIO_TEMPLATES.map((template) => (
          <TemplateCard
            key={template.id}
            template={template}
            isActive={activeTemplate?.id === template.id}
            isRecording={isRecording}
            onSelect={() => handleSelectTemplate(template)}
            onStart={handleStartFromTemplate}
          />
        ))}
      </div>

      <style>{`
        @keyframes templatePulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.2); }
        }
        @keyframes templateProgress {
          0% { width: 10%; margin-left: 0; }
          50% { width: 50%; margin-left: 25%; }
          100% { width: 10%; margin-left: 90%; }
        }
      `}</style>
    </div>
  );
};
