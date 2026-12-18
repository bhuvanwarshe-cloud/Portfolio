import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { FileText, Download, ExternalLink, Eye, EyeOff, GraduationCap, Award, MapPin, Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';
import { resumeMetadata, personalInfo } from '../data/portfolioData';
import { links } from '../data/links';

function useScrollReveal() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  return { ref, isInView };
}

export default function Resume() {
  const { ref: sectionRef, isInView } = useScrollReveal();
  const [showInlinePreview, setShowInlinePreview] = useState(false);

  return (
    <section
      id="resume"
      className="section"
      style={{
        background: 'linear-gradient(180deg, transparent 0%, rgba(0,212,255,0.025) 50%, transparent 100%)',
      }}
    >
      <div className="container">
        <motion.div
          ref={sectionRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: '3rem' }}
        >
          <div className="hud-label" style={{ marginBottom: '0.75rem' }}>
            07 — Official Dossier
          </div>
          <h2 className="section-title">
            Candidate <span className="gradient-text-arc">Résumé</span>
          </h2>
          <div className="section-divider" />
          <p className="section-subtitle">
            View or download my verified PDF résumé directly — structured for technical recruiters and engineering hiring teams.
          </p>
        </motion.div>

        <div
          className="hud-panel"
          style={{
            padding: 'clamp(1.15rem, 3.5vw, 2rem)',
            background: 'rgba(6, 10, 18, 0.94)',
            border: '1px solid rgba(0, 212, 255, 0.22)',
            borderRadius: '10px',
          }}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
              gap: 'clamp(1.35rem, 3.5vw, 2rem)',
              alignItems: 'center',
            }}
          >
            {/* Left: Verified Candidate Summary */}
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.85rem',
                  marginBottom: '1.25rem',
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: '10px',
                    background: 'rgba(0, 212, 255, 0.1)',
                    border: '1px solid rgba(0, 212, 255, 0.35)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#00d4ff',
                    flexShrink: 0,
                  }}
                >
                  <FileText size={22} />
                </div>
                <div>
                  <h3
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontWeight: 700,
                      fontSize: '1.45rem',
                      color: '#e8f4fd',
                      lineHeight: 1.15,
                    }}
                  >
                    {resumeMetadata.candidateName}
                  </h3>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', color: '#00d4ff', marginTop: '0.2rem' }}>
                    {resumeMetadata.fileName}
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', marginBottom: '1.5rem' }}>
                <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-start', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  <GraduationCap size={16} color="#00d4ff" style={{ marginTop: 3, flexShrink: 0 }} />
                  <div>
                    <strong style={{ color: '#e8f4fd' }}>{resumeMetadata.degree}</strong>
                    <div>
                      {resumeMetadata.institution} · {resumeMetadata.graduation}
                    </div>
                    <div style={{ color: '#10b981', fontFamily: 'var(--font-mono)', fontSize: '0.78rem', marginTop: '0.15rem' }}>
                      CGPA: {resumeMetadata.cgpa} · {resumeMetadata.semester}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-start', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  <Award size={16} color="#f59e0b" style={{ marginTop: 3, flexShrink: 0 }} />
                  <div>
                    {resumeMetadata.achievements.map((ach) => (
                      <div key={ach}>{ach}</div>
                    ))}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1.2rem', flexWrap: 'wrap', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                    <MapPin size={14} color="#00d4ff" /> {resumeMetadata.location}
                  </span>
                  <a
                    href={links.mailto}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', color: '#00d4ff', textDecoration: 'none' }}
                  >
                    <Mail size={14} /> {personalInfo.email}
                  </a>
                </div>
              </div>

              {/* Recruiter Social Strip */}
              <div style={{ display: 'flex', gap: '0.65rem', flexWrap: 'wrap' }}>
                {[
                  { label: 'GitHub', href: links.github, Icon: FaGithub },
                  { label: 'LinkedIn', href: links.linkedin, Icon: FaLinkedin },
                  { label: 'LeetCode', href: links.leetcode, Icon: SiLeetcode },
                ].map((item) => {
                  const Icon = item.Icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tech-tag"
                      style={{ textDecoration: 'none', gap: '0.4rem', padding: '0.35rem 0.75rem' }}
                    >
                      <Icon size={13} /> {item.label}
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Right: View & Download Actions Card */}
            <div
              style={{
                padding: '1.6rem',
                borderRadius: '8px',
                background: 'rgba(3, 5, 8, 0.9)',
                border: '1px solid rgba(0, 212, 255, 0.16)',
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem',
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-hud)',
                  fontSize: '0.58rem',
                  letterSpacing: '0.18em',
                  color: 'var(--text-muted)',
                  textTransform: 'uppercase',
                }}
              >
                ◆ Verified PDF Actions
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.86rem', lineHeight: 1.65 }}>
                Open the full PDF directly in a browser tab or download a copy for offline review. Both actions work cleanly across desktop and mobile devices.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <a
                  href={resumeMetadata.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                  style={{ justifyContent: 'center', width: '100%' }}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <ExternalLink size={15} /> View Résumé (PDF)
                  </span>
                </a>

                <a
                  href={resumeMetadata.fileUrl}
                  download={resumeMetadata.fileName}
                  className="btn-outline"
                  style={{ justifyContent: 'center', width: '100%' }}
                >
                  <Download size={15} /> Download Résumé
                </a>

                <button
                  type="button"
                  onClick={() => setShowInlinePreview((prev) => !prev)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.45rem',
                    minHeight: 44,
                    padding: '0.6rem 1rem',
                    borderRadius: '4px',
                    background: 'rgba(255, 255, 255, 0.03)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    color: 'var(--text-secondary)',
                    fontFamily: 'var(--font-hud)',
                    fontSize: '0.6rem',
                    letterSpacing: '0.12em',
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                  }}
                >
                  {showInlinePreview ? <EyeOff size={14} /> : <Eye size={14} />}
                  {showInlinePreview ? 'Hide Inline Preview' : 'Toggle Inline PDF Preview'}
                </button>
              </div>
            </div>
          </div>

          {/* Optional Inline PDF Preview */}
          {showInlinePreview && (
            <div
              style={{
                marginTop: '1.75rem',
                borderRadius: '8px',
                overflow: 'hidden',
                border: '1px solid rgba(0, 212, 255, 0.2)',
                background: '#0a0f1a',
              }}
            >
              <object
                data={resumeMetadata.fileUrl}
                type="application/pdf"
                aria-label="Bhuvan Warshe Résumé PDF Preview"
                style={{
                  width: '100%',
                  height: 'clamp(360px, 68vh, 820px)',
                  border: 'none',
                  display: 'block',
                }}
              >
                <div style={{ padding: '1.5rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                  <p style={{ marginBottom: '1rem', fontSize: '0.9rem' }}>
                    Embedded PDF preview is not supported in this mobile browser. Open or download the PDF directly below:
                  </p>
                  <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <a href={resumeMetadata.fileUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                      <span>Open PDF in Browser</span>
                    </a>
                    <a href={resumeMetadata.fileUrl} download={resumeMetadata.fileName} className="btn-outline">
                      Download PDF
                    </a>
                  </div>
                </div>
              </object>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
