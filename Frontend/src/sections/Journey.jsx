import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { journeyMilestones } from '../data/portfolioData';

function useScrollReveal() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  return { ref, isInView };
}

export default function Journey() {
  const { ref: sectionRef, isInView } = useScrollReveal();

  return (
    <section
      id="journey"
      className="section"
      style={{
        background: 'linear-gradient(180deg, transparent 0%, rgba(168,85,247,0.02) 50%, transparent 100%)',
      }}
    >
      <div className="container">
        <motion.div
          ref={sectionRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: '3.25rem' }}
        >
          <div className="hud-label" style={{ marginBottom: '0.75rem' }}>
            06 — Engineering Journey
          </div>
          <h2 className="section-title">
            Academic &amp; <span className="gradient-text-arc">Builder</span> Timeline
          </h2>
          <div className="section-divider" />
          <p className="section-subtitle">
            Verified milestones across Electronics &amp; Telecommunication engineering at YCCE, hackathons, and full-stack AI system development.
          </p>
        </motion.div>

        {/* Vertical Timeline */}
        <div
          style={{
            position: 'relative',
            paddingLeft: 'clamp(1.35rem, 4vw, 2rem)',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.25rem',
          }}
        >
          {/* Glowing vertical rail */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: 7,
              top: 8,
              bottom: 8,
              width: 2,
              background: 'linear-gradient(180deg, #00d4ff, #a855f7, #f97316, #10b981)',
              opacity: 0.45,
            }}
          />

          {journeyMilestones.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              style={{ position: 'relative' }}
            >
              {/* Node marker */}
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  left: 'calc(-1 * clamp(1.35rem, 4vw, 2rem))',
                  top: 22,
                  width: 14,
                  height: 14,
                  borderRadius: '50%',
                  background: '#030508',
                  border: `2px solid ${item.color}`,
                  boxShadow: `0 0 12px ${item.color}80`,
                }}
              />

              <div
                className="hud-panel"
                style={{
                  padding: 'clamp(1.05rem, 3.2vw, 1.5rem)',
                  background: 'rgba(6, 10, 18, 0.92)',
                  border: `1px solid ${item.color}28`,
                  borderRadius: '10px',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '0.6rem',
                    marginBottom: '0.55rem',
                  }}
                >
                  <span
                    style={{
                      padding: '0.2rem 0.6rem',
                      borderRadius: '3px',
                      background: `${item.color}16`,
                      border: `1px solid ${item.color}40`,
                      color: item.color,
                      fontFamily: 'var(--font-hud)',
                      fontSize: '0.55rem',
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                    }}
                  >
                    {item.badge}
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.74rem',
                      color: 'var(--text-muted)',
                    }}
                  >
                    {item.period}
                  </span>
                </div>

                <h3
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontWeight: 700,
                    fontSize: '1.22rem',
                    color: '#e8f4fd',
                    marginBottom: '0.15rem',
                  }}
                >
                  {item.title}
                </h3>
                <div
                  style={{
                    fontSize: '0.84rem',
                    color: item.color,
                    marginBottom: '0.7rem',
                    fontWeight: 500,
                  }}
                >
                  {item.organization}
                </div>

                <p
                  style={{
                    color: 'var(--text-secondary)',
                    fontSize: '0.9rem',
                    lineHeight: 1.75,
                    marginBottom: '0.9rem',
                  }}
                >
                  {item.description}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
                  {item.tags.map((tag) => (
                    <span key={tag} className="tech-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
