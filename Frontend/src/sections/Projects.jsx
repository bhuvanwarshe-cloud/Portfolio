import { useState, useRef, useEffect, useMemo } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ExternalLink, X, Lock, Star, Layers, CheckCircle2, Clock, Sparkles } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { projects } from '../data/portfolioData';
import { links } from '../data/links';
import ProjectVisual from '../components/ProjectVisual';
import FeaturedCaseStudies from '../components/FeaturedCaseStudies';
import ArchitectureShowcase from '../components/ArchitectureShowcase';

function useScrollReveal() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  return { ref, isInView };
}

const FILTER_TABS = [
  { id: 'all', label: 'All Systems' },
  { id: 'data-ai', label: 'AI & Data Science' },
  { id: 'fullstack', label: 'Full Stack & Hardware' },
];

/** Iron Man interface project card */
function ProjectCard({ project, index, onOpen }) {
  const { ref, isInView } = useScrollReveal();
  const [hovered, setHovered] = useState(false);
  const isFuture = project.status === 'future';
  const hasGithub = Boolean(project.github && project.github !== '#');
  const hasDemo = Boolean(project.demo && project.demo !== '#');
  const visibleTech = project.tech.slice(0, 5);
  const extraTechCount = Math.max(0, project.tech.length - visibleTech.length);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onOpen(project);
    }
  };

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onOpen(project)}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label={`Inspect ${project.title} details`}
      className={`project-card ${isFuture ? 'future-project' : ''}`}
      whileHover={{ y: -8 }}
      whileTap={{ scale: 0.99 }}
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        outline: 'none',
      }}
    >
      {/* Top status bar */}
      <div
        style={{
          height: 3,
          background: project.gradient,
          boxShadow: hovered ? `0 0 14px ${project.color}80` : 'none',
          transition: 'box-shadow 0.35s ease',
          flexShrink: 0,
        }}
      />

      {/* Bespoke HUD visual header */}
      <div style={{ position: 'relative', flexShrink: 0 }}>
        <ProjectVisual project={project} hovered={hovered} />
        {project.featured && (
          <div
            style={{
              position: 'absolute',
              top: '0.7rem',
              right: '0.7rem',
              padding: '0.22rem 0.6rem',
              background: 'rgba(255,215,0,0.12)',
              border: '1px solid rgba(255,215,0,0.38)',
              borderRadius: '3px',
              fontFamily: 'var(--font-hud)',
              fontSize: '0.54rem',
              letterSpacing: '0.1em',
              color: '#ffd700',
              display: 'flex',
              alignItems: 'center',
              gap: '0.3rem',
              zIndex: 2,
            }}
          >
            <Star size={9} fill="#ffd700" />
            FEATURED
          </div>
        )}
      </div>

      {/* Card content */}
      <div
        style={{
          padding: '1.35rem',
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: '0.6rem',
            marginBottom: '0.45rem',
          }}
        >
          <h3
            style={{
              fontFamily: 'var(--font-heading)',
              fontWeight: 700,
              fontSize: '1.18rem',
              color: '#e8f4fd',
              letterSpacing: '0.01em',
              lineHeight: 1.25,
            }}
          >
            {project.title}
          </h3>
          <span
            style={{
              fontFamily: 'var(--font-hud)',
              fontSize: '0.52rem',
              letterSpacing: '0.08em',
              color: project.color,
              border: `1px solid ${project.color}35`,
              background: `${project.color}10`,
              padding: '0.18rem 0.5rem',
              borderRadius: '3px',
              whiteSpace: 'nowrap',
              flexShrink: 0,
            }}
          >
            {project.category}
          </span>
        </div>

        <p
          style={{
            color: 'var(--text-secondary)',
            fontSize: '0.875rem',
            lineHeight: 1.7,
            marginBottom: '1.1rem',
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {project.description}
        </p>

        {/* Bottom-pinned stack + actions for uniform card alignment */}
        <div style={{ marginTop: 'auto' }}>
          {/* Tech stack */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.15rem' }}>
            {visibleTech.map((t) => (
              <span key={t} className="tech-tag">
                {t}
              </span>
            ))}
            {extraTechCount > 0 && (
              <span
                className="tech-tag"
                style={{
                  color: 'var(--text-secondary)',
                  borderColor: 'rgba(255,255,255,0.14)',
                  background: 'rgba(255,255,255,0.04)',
                }}
              >
                +{extraTechCount}
              </span>
            )}
          </div>

          {/* Action buttons */}
          <div style={{ display: 'flex', gap: '0.65rem' }}>
            {isFuture ? (
              <div
                style={{
                  flex: 1,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.4rem',
                  padding: '0.55rem 1rem',
                  background: 'rgba(255,215,0,0.06)',
                  border: '1px solid rgba(255,215,0,0.22)',
                  borderRadius: '4px',
                  fontFamily: 'var(--font-hud)',
                  fontSize: '0.62rem',
                  letterSpacing: '0.1em',
                  color: '#ffd700',
                }}
              >
                <Lock size={12} />
                CLASSIFIED — IN DEV
              </div>
            ) : (
              <>
                {hasGithub && (
                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      padding: '0.52rem 0.9rem',
                      background: 'rgba(255,255,255,0.04)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      borderRadius: '4px',
                      color: 'var(--text-secondary)',
                      textDecoration: 'none',
                      fontFamily: 'var(--font-hud)',
                      fontSize: '0.62rem',
                      letterSpacing: '0.08em',
                      flex: 1,
                      justifyContent: 'center',
                      transition: 'all 0.25s ease',
                    }}
                    whileHover={{
                      background: 'rgba(255,255,255,0.09)',
                      color: '#e8f4fd',
                      borderColor: 'rgba(255,255,255,0.25)',
                    }}
                  >
                    <FaGithub size={14} /> GitHub
                  </motion.a>
                )}

                {hasDemo && (
                  <motion.a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      padding: '0.52rem 0.9rem',
                      background: project.gradient,
                      border: 'none',
                      borderRadius: '4px',
                      color: '#fff',
                      textDecoration: 'none',
                      fontFamily: 'var(--font-hud)',
                      fontSize: '0.62rem',
                      letterSpacing: '0.08em',
                      flex: 1,
                      justifyContent: 'center',
                      boxShadow: `0 2px 12px ${project.color}30`,
                    }}
                    whileHover={{ opacity: 0.92, scale: 1.02 }}
                  >
                    <ExternalLink size={14} /> Live Demo
                  </motion.a>
                )}

                {!hasDemo && (
                  <motion.button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpen(project);
                    }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      padding: '0.52rem 0.9rem',
                      background: `${project.color}14`,
                      border: `1px solid ${project.color}40`,
                      borderRadius: '4px',
                      color: project.color,
                      cursor: 'pointer',
                      fontFamily: 'var(--font-hud)',
                      fontSize: '0.62rem',
                      letterSpacing: '0.08em',
                      flex: 1,
                      justifyContent: 'center',
                    }}
                    whileHover={{ background: `${project.color}24` }}
                  >
                    <Layers size={13} /> Specs
                  </motion.button>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

/** Project detail modal */
function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;
  const isFuture = project.status === 'future';
  const hasGithub = Boolean(project.github && project.github !== '#');
  const hasDemo = Boolean(project.demo && project.demo !== '#');

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.88)',
        backdropFilter: 'blur(12px)',
        zIndex: 9000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.25rem',
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.94, y: 15 }}
        onClick={(e) => e.stopPropagation()}
        className="hud-panel"
        style={{
          width: '100%',
          maxWidth: 680,
          maxHeight: '90vh',
          overflowY: 'auto',
          background: 'rgba(6, 10, 18, 0.99)',
          border: `1px solid ${project.color}40`,
          borderRadius: '10px',
          boxShadow: `0 40px 80px rgba(0,0,0,0.75), 0 0 60px ${project.color}18`,
        }}
      >
        {/* Modal gradient top */}
        <div style={{ height: 4, background: project.gradient }} />

        {/* Modal header visual */}
        <div style={{ position: 'relative', borderBottom: '1px solid rgba(0,212,255,0.1)' }}>
          <ProjectVisual project={project} hovered compact />
          <motion.button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            style={{
              position: 'absolute',
              top: '0.9rem',
              right: '0.9rem',
              width: 34,
              height: 34,
              background: 'rgba(6, 10, 18, 0.92)',
              border: '1px solid rgba(255,255,255,0.14)',
              borderRadius: '4px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: 'var(--text-secondary)',
              zIndex: 5,
            }}
            whileHover={{ background: 'rgba(239,68,68,0.2)', color: '#ef4444', borderColor: 'rgba(239,68,68,0.4)' }}
          >
            <X size={15} />
          </motion.button>
        </div>

        <div style={{ padding: '1.65rem' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              marginBottom: '0.75rem',
              gap: '1rem',
              flexWrap: 'wrap',
            }}
          >
            <div>
              <h2
                id="project-modal-title"
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 700,
                  fontSize: '1.55rem',
                  color: '#e8f4fd',
                  letterSpacing: '0.02em',
                }}
              >
                {project.title}
              </h2>
              {project.subtitle && (
                <div style={{ fontSize: '0.85rem', color: project.color, marginTop: '0.15rem' }}>
                  {project.subtitle}
                </div>
              )}
            </div>

            <div style={{ display: 'flex', gap: '0.5rem', flexShrink: 0, flexWrap: 'wrap' }}>
              <span
                style={{
                  padding: '0.24rem 0.7rem',
                  background: `${project.color}14`,
                  border: `1px solid ${project.color}35`,
                  borderRadius: '3px',
                  fontFamily: 'var(--font-hud)',
                  fontSize: '0.58rem',
                  letterSpacing: '0.1em',
                  color: project.color,
                }}
              >
                {project.category}
              </span>
              {isFuture && (
                <span
                  style={{
                    padding: '0.24rem 0.7rem',
                    background: 'rgba(255,215,0,0.08)',
                    border: '1px solid rgba(255,215,0,0.3)',
                    borderRadius: '3px',
                    fontFamily: 'var(--font-hud)',
                    fontSize: '0.58rem',
                    letterSpacing: '0.1em',
                    color: '#ffd700',
                  }}
                >
                  FUTURE PROJECT
                </span>
              )}
            </div>
          </div>

          <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '1.35rem', fontSize: '0.94rem' }}>
            {project.description}
          </p>

          {/* Key technical highlights */}
          {project.highlights?.length > 0 && (
            <div style={{ marginBottom: '1.35rem' }}>
              <div
                style={{
                  fontFamily: 'var(--font-hud)',
                  fontSize: '0.58rem',
                  letterSpacing: '0.18em',
                  color: 'var(--text-muted)',
                  textTransform: 'uppercase',
                  marginBottom: '0.65rem',
                }}
              >
                ◆ Key Capabilities &amp; Architecture
              </div>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '0.55rem',
                      color: 'var(--text-secondary)',
                      fontSize: '0.86rem',
                      lineHeight: 1.6,
                    }}
                  >
                    <span style={{ color: project.color, marginTop: '0.1rem', flexShrink: 0 }}>▹</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Honest implementation status panel (e.g. Skill Bharat Phase 1 vs Phase 2) */}
          {project.implementationStatus && (
            <div
              style={{
                padding: '1rem',
                borderRadius: '6px',
                background: 'rgba(255, 255, 255, 0.025)',
                border: `1px solid ${project.color}30`,
                marginBottom: '1.35rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.6rem',
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-hud)',
                  fontSize: '0.58rem',
                  letterSpacing: '0.18em',
                  color: project.color,
                  textTransform: 'uppercase',
                }}
              >
                ◆ Implementation Status (Verified)
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                <CheckCircle2 size={14} color="#10b981" style={{ marginTop: 2, flexShrink: 0 }} />
                <span>
                  <strong style={{ color: '#e8f4fd' }}>Completed:</strong> {project.implementationStatus.completed}
                </span>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                <Sparkles size={14} color="#f59e0b" style={{ marginTop: 2, flexShrink: 0 }} />
                <span>
                  <strong style={{ color: '#e8f4fd' }}>Demo Mode:</strong> {project.implementationStatus.partial}
                </span>
              </div>
              <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                <Clock size={14} color="#38bdf8" style={{ marginTop: 2, flexShrink: 0 }} />
                <span>
                  <strong style={{ color: '#e8f4fd' }}>Planned Integrations:</strong> {project.implementationStatus.planned}
                </span>
              </div>
            </div>
          )}

          {/* Full tech stack */}
          <div style={{ marginBottom: '1.5rem' }}>
            <div
              style={{
                fontFamily: 'var(--font-hud)',
                fontSize: '0.58rem',
                letterSpacing: '0.2em',
                color: 'var(--text-muted)',
                textTransform: 'uppercase',
                marginBottom: '0.7rem',
              }}
            >
              ◆ Tech Stack
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
              {project.tech.map((t) => (
                <span key={t} className="tech-tag" style={{ fontSize: '0.78rem' }}>
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap' }}>
            {isFuture ? (
              <div
                style={{
                  flex: 1,
                  padding: '0.8rem',
                  background: 'rgba(255,215,0,0.06)',
                  border: '1px solid rgba(255,215,0,0.2)',
                  borderRadius: '4px',
                  fontFamily: 'var(--font-hud)',
                  fontSize: '0.68rem',
                  letterSpacing: '0.12em',
                  color: '#ffd700',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                }}
              >
                <Lock size={14} />
                UNDER CONSTRUCTION — CLASSIFIED BUILD
              </div>
            ) : (
              <>
                {hasGithub && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline"
                    style={{ flex: '1 1 180px', justifyContent: 'center', display: 'flex', gap: '0.5rem', alignItems: 'center' }}
                  >
                    <FaGithub size={15} /> GitHub
                  </a>
                )}
                {hasDemo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary"
                    style={{ flex: '1 1 180px', justifyContent: 'center' }}
                  >
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <ExternalLink size={15} /> Live Demo
                    </span>
                  </a>
                )}
              </>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [activeProject, setActiveProject] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');
  const { ref: headRef, isInView: headInView } = useScrollReveal();

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return projects;
    return projects.filter((p) => p.filterGroup === activeFilter);
  }, [activeFilter]);

  return (
    <section id="projects" className="section">
      <div className="container">
        {/* Heading */}
        <motion.div
          ref={headRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: '2.25rem' }}
        >
          <div className="hud-label" style={{ marginBottom: '0.75rem' }}>04 — Mission Log</div>
          <h2 className="section-title">
            Deployed <span className="gradient-text-arc">Systems</span>
          </h2>
          <div className="section-divider" />
          <p className="section-subtitle">
            Real production systems across AI, scientific computing, labour-market analytics, and full-stack engineering. Click any system card for full architecture specs.
          </p>
        </motion.div>

        {/* Featured 3 Case Studies */}
        <FeaturedCaseStudies />

        {/* Interactive Architecture Showcase */}
        <ArchitectureShowcase />

        {/* Complete Project Explorer heading */}
        <div
          style={{
            fontFamily: 'var(--font-hud)',
            fontSize: '0.62rem',
            letterSpacing: '0.2em',
            color: 'var(--arc-blue)',
            textTransform: 'uppercase',
            marginBottom: '1rem',
          }}
        >
          ◆ Complete Project Explorer ({projects.length} Systems)
        </div>

        {/* Category filter bar */}
        <div
          role="group"
          aria-label="Filter projects by domain"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.65rem',
            marginBottom: '2.25rem',
          }}
        >
          {FILTER_TABS.map((tab) => {
            const count =
              tab.id === 'all'
                ? projects.length
                : projects.filter((p) => p.filterGroup === tab.id).length;
            const active = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveFilter(tab.id)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.5rem 1rem',
                  borderRadius: '4px',
                  border: active ? '1px solid var(--arc-blue)' : '1px solid rgba(0, 212, 255, 0.14)',
                  background: active ? 'rgba(0, 212, 255, 0.12)' : 'rgba(6, 10, 18, 0.85)',
                  color: active ? '#00d4ff' : 'var(--text-secondary)',
                  fontFamily: 'var(--font-hud)',
                  fontSize: '0.62rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  transition: 'all 0.25s ease',
                  boxShadow: active ? '0 0 18px rgba(0, 212, 255, 0.18)' : 'none',
                }}
              >
                <span>{tab.label}</span>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.68rem',
                    opacity: 0.85,
                  }}
                >
                  [{count}]
                </span>
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(310px, 1fr))',
            gap: '1.5rem',
            alignItems: 'stretch',
          }}
        >
          {filteredProjects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              onOpen={setActiveProject}
            />
          ))}
        </div>

        {/* View more GitHub CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          style={{ textAlign: 'center', marginTop: '3.5rem' }}
        >
          <a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
          >
            <FaGithub size={16} />
            All Systems on GitHub
          </a>
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {activeProject && (
          <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
        )}
      </AnimatePresence>
    </section>
  );
}
