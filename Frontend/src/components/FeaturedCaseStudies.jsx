import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, AlertTriangle, Wrench, Cpu, Lightbulb, UserCheck } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { featuredCaseStudies } from '../data/portfolioData';

export default function FeaturedCaseStudies() {
  const [selectedId, setSelectedId] = useState(featuredCaseStudies[0].id);
  const active =
    featuredCaseStudies.find((item) => item.id === selectedId) || featuredCaseStudies[0];

  return (
    <div style={{ marginBottom: '4rem' }}>
      {/* Sub-heading */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem',
          marginBottom: '1.35rem',
        }}
      >
        <div
          style={{
            fontFamily: 'var(--font-hud)',
            fontSize: '0.62rem',
            letterSpacing: '0.2em',
            color: 'var(--arc-blue)',
            textTransform: 'uppercase',
          }}
        >
          ◆ Featured Engineering Case Studies (Top 3)
        </div>
        <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
          Select a flagship project to inspect problem, architecture &amp; engineering challenges
        </span>
      </div>

      {/* 3-card selector row */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))',
          gap: '0.85rem',
          marginBottom: '1.25rem',
        }}
      >
        {featuredCaseStudies.map((study) => {
          const isSelected = study.id === active.id;
          return (
            <button
              key={study.id}
              type="button"
              onClick={() => setSelectedId(study.id)}
              aria-pressed={isSelected}
              style={{
                textAlign: 'left',
                padding: '1.05rem 1.15rem',
                borderRadius: '8px',
                background: isSelected ? 'rgba(10, 18, 35, 0.96)' : 'rgba(6, 10, 18, 0.85)',
                border: `1px solid ${isSelected ? study.color : 'rgba(0, 212, 255, 0.12)'}`,
                boxShadow: isSelected ? `0 0 24px ${study.color}20` : 'none',
                cursor: 'pointer',
                transition: 'all 0.25s ease',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '0.4rem',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-hud)',
                    fontSize: '0.58rem',
                    letterSpacing: '0.16em',
                    color: study.color,
                  }}
                >
                  CASE {study.rank}
                </span>
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    background: isSelected ? study.color : 'rgba(255,255,255,0.16)',
                    boxShadow: isSelected ? `0 0 8px ${study.color}` : 'none',
                  }}
                />
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 700,
                  fontSize: '1.1rem',
                  color: '#e8f4fd',
                  marginBottom: '0.15rem',
                }}
              >
                {study.title}
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                {study.category}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Case Study Dossier */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
          className="hud-panel"
          style={{
            padding: 'clamp(1.1rem, 3.5vw, 1.75rem)',
            background: 'rgba(6, 10, 18, 0.94)',
            border: `1px solid ${active.color}38`,
            borderRadius: '10px',
          }}
        >
          {/* Header */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              flexWrap: 'wrap',
              gap: '1rem',
              paddingBottom: '1.25rem',
              marginBottom: '1.35rem',
              borderBottom: '1px solid rgba(0, 212, 255, 0.1)',
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: 'var(--font-hud)',
                  fontSize: '0.58rem',
                  letterSpacing: '0.18em',
                  color: active.color,
                  textTransform: 'uppercase',
                  marginBottom: '0.25rem',
                }}
              >
                {active.category}
              </div>
              <h3
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 700,
                  fontSize: 'clamp(1.35rem, 2.5vw, 1.75rem)',
                  color: '#e8f4fd',
                }}
              >
                {active.title}
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '0.2rem' }}>
                {active.subtitle}
              </p>
            </div>

            <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
              <a
                href={active.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
                style={{ padding: '0.55rem 1.15rem', fontSize: '0.66rem' }}
              >
                <FaGithub size={14} /> GitHub
              </a>
              {active.demo && (
                <a
                  href={active.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                  style={{ padding: '0.55rem 1.15rem', fontSize: '0.66rem' }}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                    <ExternalLink size={14} /> Live Demo
                  </span>
                </a>
              )}
            </div>
          </div>

          {/* Structured Case Study Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 250px), 1fr))',
              gap: '1rem',
              marginBottom: '1.35rem',
            }}
          >
            {[
              { icon: AlertTriangle, label: 'Problem Statement', body: active.problem, color: '#ef4444' },
              { icon: Lightbulb, label: 'Engineering Solution', body: active.solution, color: '#10b981' },
              { icon: Cpu, label: 'System Architecture', body: active.architecture, color: active.color },
              { icon: UserCheck, label: 'My Contribution', body: active.contribution, color: '#a855f7' },
              { icon: Wrench, label: 'Technical Challenges', body: active.challenges, color: '#f59e0b' },
            ].map((block) => {
              const Icon = block.icon;
              return (
                <div
                  key={block.label}
                  style={{
                    padding: '1rem 1.1rem',
                    borderRadius: '8px',
                    background: 'rgba(3, 5, 8, 0.85)',
                    border: `1px solid ${block.color}22`,
                    borderLeft: `3px solid ${block.color}`,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.45rem',
                      fontFamily: 'var(--font-hud)',
                      fontSize: '0.58rem',
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      color: block.color,
                      marginBottom: '0.45rem',
                    }}
                  >
                    <Icon size={13} />
                    {block.label}
                  </div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.86rem', lineHeight: 1.7 }}>
                    {block.body}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Tech Stack */}
          <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '0.45rem' }}>
            <span
              style={{
                fontFamily: 'var(--font-hud)',
                fontSize: '0.56rem',
                letterSpacing: '0.16em',
                color: 'var(--text-muted)',
                textTransform: 'uppercase',
                marginRight: '0.35rem',
              }}
            >
              Stack:
            </span>
            {active.tech.map((t) => (
              <span key={t} className="tech-tag">
                {t}
              </span>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
