import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowRight, CheckCircle2, Clock, Sparkles, ExternalLink } from 'lucide-react';
import { architectureSystems } from '../data/portfolioData';

const STATUS_META = {
  implemented: {
    label: 'Implemented',
    color: '#10b981',
    bg: 'rgba(16, 185, 129, 0.12)',
    border: 'rgba(16, 185, 129, 0.35)',
    Icon: CheckCircle2,
  },
  demo: {
    label: 'Demo / In Progress',
    color: '#f59e0b',
    bg: 'rgba(245, 158, 11, 0.12)',
    border: 'rgba(245, 158, 11, 0.35)',
    Icon: Sparkles,
  },
  planned: {
    label: 'Planned / Stubbed',
    color: '#38bdf8',
    bg: 'rgba(56, 189, 248, 0.12)',
    border: 'rgba(56, 189, 248, 0.35)',
    Icon: Clock,
  },
};

export default function ArchitectureShowcase() {
  const [systemId, setSystemId] = useState(architectureSystems[0].id);
  const [selectedLayerIdx, setSelectedLayerIdx] = useState(0);

  const system =
    architectureSystems.find((s) => s.id === systemId) || architectureSystems[0];
  const activeLayer = system.layers[selectedLayerIdx] || system.layers[0];
  const activeStatus = STATUS_META[activeLayer.status] || STATUS_META.implemented;
  const ActiveStatusIcon = activeStatus.Icon;

  const handleSelectSystem = (id) => {
    setSystemId(id);
    setSelectedLayerIdx(0);
  };

  return (
    <div
      className="hud-panel"
      style={{
        marginBottom: '4rem',
        padding: 'clamp(1.1rem, 3.5vw, 1.75rem)',
        background: 'rgba(6, 10, 18, 0.92)',
        border: '1px solid rgba(0, 212, 255, 0.18)',
        borderRadius: '10px',
      }}
    >
      {/* Header + System Tabs */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          flexWrap: 'wrap',
          gap: '1.25rem',
          marginBottom: '1.5rem',
        }}
      >
        <div>
          <div
            style={{
              fontFamily: 'var(--font-hud)',
              fontSize: '0.6rem',
              letterSpacing: '0.2em',
              color: 'var(--arc-blue)',
              textTransform: 'uppercase',
              marginBottom: '0.4rem',
            }}
          >
            ◆ Interactive Architecture Showcase
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', maxWidth: 640 }}>
            Inspect repository-grounded system pipelines across Bucky AI, NotePilot AI, OceanStream, and Skill Bharat — clearly distinguishing implemented components from demo or planned layers.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {architectureSystems.map((sys) => {
            const active = sys.id === system.id;
            return (
              <button
                key={sys.id}
                type="button"
                aria-pressed={active}
                onClick={() => handleSelectSystem(sys.id)}
                style={{
                  minHeight: 44,
                  padding: '0.48rem 0.9rem',
                  borderRadius: '4px',
                  border: `1px solid ${active ? sys.color : 'rgba(255,255,255,0.1)'}`,
                  background: active ? `${sys.color}18` : 'rgba(3, 5, 8, 0.8)',
                  color: active ? sys.color : 'var(--text-secondary)',
                  fontFamily: 'var(--font-hud)',
                  fontSize: '0.6rem',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  transition: 'all 0.25s ease',
                }}
              >
                {sys.name.split(' — ')[0]}
              </button>
            );
          })}
        </div>
      </div>

      {/* System summary bar */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '0.75rem',
          padding: '0.85rem 1rem',
          borderRadius: '6px',
          background: 'rgba(3, 5, 8, 0.85)',
          border: `1px solid ${system.color}28`,
          marginBottom: '1.35rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          <span
            style={{
              padding: '0.2rem 0.55rem',
              borderRadius: '3px',
              background: `${system.color}18`,
              border: `1px solid ${system.color}40`,
              color: system.color,
              fontFamily: 'var(--font-hud)',
              fontSize: '0.54rem',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
            }}
          >
            {system.badge}
          </span>
          <span style={{ color: 'var(--text-secondary)', fontSize: '0.86rem' }}>
            {system.summary}
          </span>
        </div>

        <a
          href={system.repo}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.35rem',
            color: system.color,
            fontFamily: 'var(--font-hud)',
            fontSize: '0.58rem',
            letterSpacing: '0.1em',
            textDecoration: 'none',
            textTransform: 'uppercase',
            whiteSpace: 'nowrap',
          }}
        >
          Inspect Repo <ExternalLink size={12} />
        </a>
      </div>

      {/* Pipeline Nodes + Detail Inspector */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
          gap: '1.25rem',
          alignItems: 'start',
        }}
      >
        {/* Interactive pipeline flow */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
          {system.layers.map((layer, idx) => {
            const isActive = idx === selectedLayerIdx;
            const meta = STATUS_META[layer.status] || STATUS_META.implemented;
            const StatusIcon = meta.Icon;
            return (
              <div key={layer.stage}>
                <motion.button
                  type="button"
                  onClick={() => setSelectedLayerIdx(idx)}
                  whileHover={{ x: 3 }}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    padding: '0.85rem 1rem',
                    borderRadius: '6px',
                    background: isActive ? 'rgba(10, 20, 38, 0.96)' : 'rgba(3, 5, 8, 0.8)',
                    border: `1px solid ${isActive ? system.color : 'rgba(255,255,255,0.08)'}`,
                    cursor: 'pointer',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '0.75rem',
                    transition: 'border-color 0.2s ease',
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.68rem',
                        color: system.color,
                        marginBottom: '0.15rem',
                      }}
                    >
                      {layer.stage}
                    </div>
                    <div
                      style={{
                        fontFamily: 'var(--font-heading)',
                        fontWeight: 700,
                        fontSize: '1rem',
                        color: '#e8f4fd',
                      }}
                    >
                      {layer.title}
                    </div>
                  </div>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.3rem',
                      padding: '0.2rem 0.5rem',
                      borderRadius: '3px',
                      background: meta.bg,
                      border: `1px solid ${meta.border}`,
                      color: meta.color,
                      fontFamily: 'var(--font-hud)',
                      fontSize: '0.5rem',
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      whiteSpace: 'nowrap',
                      flexShrink: 0,
                    }}
                  >
                    <StatusIcon size={10} />
                    {meta.label}
                  </span>
                </motion.button>
                {idx < system.layers.length - 1 && (
                  <div style={{ display: 'flex', justifyContent: 'center', padding: '0.15rem 0', opacity: 0.45 }}>
                    <ArrowDown size={13} color={system.color} />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Selected Layer Inspector */}
        <div
          style={{
            padding: '1.35rem',
            borderRadius: '8px',
            background: 'rgba(3, 5, 8, 0.92)',
            border: `1px solid ${system.color}30`,
            minHeight: 240,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '1rem',
          }}
        >
          <div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '0.75rem',
                marginBottom: '0.85rem',
                flexWrap: 'wrap',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.72rem',
                  color: system.color,
                }}
              >
                {activeLayer.stage}
              </span>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  padding: '0.22rem 0.6rem',
                  borderRadius: '3px',
                  background: activeStatus.bg,
                  border: `1px solid ${activeStatus.border}`,
                  color: activeStatus.color,
                  fontFamily: 'var(--font-hud)',
                  fontSize: '0.54rem',
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                }}
              >
                <ActiveStatusIcon size={11} />
                {activeStatus.label}
              </span>
            </div>

            <h4
              style={{
                fontFamily: 'var(--font-heading)',
                fontWeight: 700,
                fontSize: '1.3rem',
                color: '#e8f4fd',
                marginBottom: '0.6rem',
              }}
            >
              {activeLayer.title}
            </h4>

            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.75, marginBottom: '1rem' }}>
              {activeLayer.details}
            </p>
          </div>

          <div
            style={{
              padding: '0.75rem 0.9rem',
              borderRadius: '6px',
              background: 'rgba(0, 212, 255, 0.04)',
              border: '1px solid rgba(0, 212, 255, 0.14)',
            }}
          >
            <div
              style={{
                fontFamily: 'var(--font-hud)',
                fontSize: '0.52rem',
                letterSpacing: '0.16em',
                color: 'var(--text-muted)',
                textTransform: 'uppercase',
                marginBottom: '0.3rem',
              }}
            >
              Technologies &amp; Interfaces
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: '#e8f4fd', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <ArrowRight size={13} color={system.color} style={{ flexShrink: 0 }} />
              <span>{activeLayer.tech}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
