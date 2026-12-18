import { useEffect, useState, useRef, useCallback } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  ExternalLink,
  RefreshCw,
  Flame,
  Trophy,
  Target,
  Activity,
  CheckCircle2,
  AlertCircle,
  Code2,
  GitBranch,
  Star,
  FolderGit2,
  Users,
} from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';
import { links } from '../data/links';

const API_URL = import.meta.env.VITE_API_URL || '';
const LEETCODE_USERNAME = import.meta.env.VITE_LEETCODE_USERNAME || links.leetcodeUsername;
const GITHUB_USERNAME = import.meta.env.VITE_GITHUB_USERNAME || links.githubUsername;

function useScrollReveal() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  return { ref, isInView };
}

function formatRelativeDate(input) {
  const timestampMs = typeof input === 'number' ? input : Date.parse(input);
  if (!timestampMs || Number.isNaN(timestampMs)) return '';
  const diffSec = Math.floor((Date.now() - timestampMs) / 1000);
  if (diffSec < 60) return 'just now';
  if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
  if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
  if (diffSec < 604800) return `${Math.floor(diffSec / 86400)}d ago`;
  return new Date(timestampMs).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

async function fetchTelemetry(endpoint, username, signal) {
  const encodedUser = encodeURIComponent(username);
  const candidates = [
    `/api/${endpoint}?username=${encodedUser}`,
    ...(API_URL ? [`${API_URL.replace(/\/$/, '')}/api/${endpoint}?username=${encodedUser}`] : []),
  ];

  for (const url of candidates) {
    try {
      const res = await fetch(url, { signal });
      if (!res.ok) continue;
      const json = await res.json();
      if (json?.success && json?.data) {
        return json.data;
      }
    } catch (err) {
      if (err.name === 'AbortError') return { aborted: true };
    }
  }
  return null;
}

/** Arc Reactor-inspired segmented SVG ring for Easy / Medium / Hard solved counts */
function ArcProgressRing({ totalSolved, easySolved, mediumSolved, hardSolved, inView }) {
  const size = 210;
  const strokeWidth = 11;
  const center = size / 2;
  const radius = center - 24;
  const circumference = 2 * Math.PI * radius;

  const safeTotal = Math.max(totalSolved || 0, 1);
  const easyLen = ((easySolved || 0) / safeTotal) * circumference;
  const medLen = ((mediumSolved || 0) / safeTotal) * circumference;
  const hardLen = ((hardSolved || 0) / safeTotal) * circumference;

  const segments = [
    { len: easyLen, offset: 0, color: '#10b981', label: 'Easy' },
    { len: medLen, offset: -easyLen, color: '#f59e0b', label: 'Medium' },
    { len: hardLen, offset: -(easyLen + medLen), color: '#ef4444', label: 'Hard' },
  ];

  return (
    <div
      style={{
        position: 'relative',
        width: size,
        height: size,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '0 auto',
      }}
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
        style={{
          position: 'absolute',
          inset: 2,
          borderRadius: '50%',
          border: '1px dashed rgba(0, 212, 255, 0.25)',
          pointerEvents: 'none',
        }}
      />

      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="rgba(0, 212, 255, 0.08)"
          strokeWidth={strokeWidth}
        />

        <g transform={`rotate(-90 ${center} ${center})`}>
          {totalSolved > 0 &&
            segments.map((seg) =>
              seg.len > 0 ? (
                <motion.circle
                  key={seg.label}
                  cx={center}
                  cy={center}
                  r={radius}
                  fill="none"
                  stroke={seg.color}
                  strokeWidth={strokeWidth}
                  strokeLinecap="butt"
                  strokeDasharray={`${seg.len} ${circumference}`}
                  strokeDashoffset={seg.offset}
                  initial={{ opacity: 0 }}
                  animate={inView ? { opacity: 1 } : {}}
                  transition={{ duration: 0.9, ease: 'easeOut' }}
                  style={{ filter: `drop-shadow(0 0 6px ${seg.color}55)` }}
                />
              ) : null
            )}
        </g>

        <circle
          cx={center}
          cy={center}
          r={radius - 18}
          fill="rgba(0, 212, 255, 0.03)"
          stroke="rgba(0, 212, 255, 0.2)"
          strokeWidth="1"
        />
      </svg>

      <div
        style={{
          position: 'absolute',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-hud)',
            fontSize: '0.52rem',
            letterSpacing: '0.2em',
            color: 'rgba(0, 212, 255, 0.7)',
            textTransform: 'uppercase',
            marginBottom: '0.15rem',
          }}
        >
          Solved
        </span>
        <span
          style={{
            fontFamily: 'var(--font-hud)',
            fontSize: '2.3rem',
            fontWeight: 800,
            lineHeight: 1,
            background: 'linear-gradient(135deg, #00d4ff 0%, #fff 65%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          {totalSolved}
        </span>
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.68rem',
            color: 'var(--text-muted)',
            marginTop: '0.25rem',
          }}
        >
          problems
        </span>
      </div>
    </div>
  );
}

function DifficultyBar({ label, solved, total, color, delay = 0, inView }) {
  const pct = total > 0 ? Math.min(100, Math.max(solved > 0 ? 2 : 0, (solved / total) * 100)) : 0;

  return (
    <div style={{ marginBottom: '0.95rem' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'baseline',
          marginBottom: '0.35rem',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-hud)',
            fontSize: '0.66rem',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color,
          }}
        >
          {label}
        </span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: '#e8f4fd' }}>
          {solved}
          <span style={{ color: 'var(--text-muted)', fontSize: '0.7rem' }}>
            {total ? ` / ${total}` : ''}
          </span>
        </span>
      </div>
      <div
        style={{
          width: '100%',
          height: 6,
          background: 'rgba(255, 255, 255, 0.05)',
          borderRadius: 3,
          overflow: 'hidden',
        }}
      >
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${pct}%` } : {}}
          transition={{ duration: 0.9, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
          style={{
            height: '100%',
            background: `linear-gradient(90deg, ${color}88, ${color})`,
            boxShadow: `0 0 10px ${color}60`,
            borderRadius: 3,
          }}
        />
      </div>
    </div>
  );
}

function TelemetryLoader({ label }) {
  return (
    <div
      className="hud-panel"
      style={{
        padding: '2.75rem 1.5rem',
        background: 'rgba(6, 10, 18, 0.9)',
        border: '1px solid rgba(0, 212, 255, 0.16)',
        borderRadius: '10px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.9rem',
        minHeight: 220,
      }}
    >
      <div
        style={{
          width: 38,
          height: 38,
          borderRadius: '50%',
          border: '2px solid rgba(0, 212, 255, 0.25)',
          borderTopColor: '#00d4ff',
          animation: 'spin 1s linear infinite',
          boxShadow: '0 0 18px rgba(0, 212, 255, 0.28)',
        }}
      />
      <div
        style={{
          fontFamily: 'var(--font-hud)',
          fontSize: '0.62rem',
          letterSpacing: '0.18em',
          color: 'rgba(0, 212, 255, 0.75)',
          textTransform: 'uppercase',
        }}
      >
        {label}
      </div>
    </div>
  );
}

function FallbackCard({ icon, handle, title, description, ctaLabel, href, onRetry, accent }) {
  const IconComp = icon;
  return (
    <div
      className="hud-panel"
      style={{
        padding: '2rem',
        background: 'rgba(6, 10, 18, 0.92)',
        border: `1px solid ${accent}30`,
        borderRadius: '10px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        gap: '1rem',
      }}
    >
      <div
        style={{
          width: 60,
          height: 60,
          borderRadius: '50%',
          background: `${accent}16`,
          border: `1px solid ${accent}45`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: accent,
        }}
      >
        <IconComp size={26} />
      </div>
      <div>
        <div
          style={{
            fontFamily: 'var(--font-hud)',
            fontSize: '0.6rem',
            letterSpacing: '0.16em',
            color: accent,
            textTransform: 'uppercase',
            marginBottom: '0.3rem',
          }}
        >
          @{handle}
        </div>
        <h3
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '1.4rem',
            fontWeight: 700,
            color: '#e8f4fd',
            marginBottom: '0.4rem',
          }}
        >
          {title}
        </h3>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', maxWidth: 480, lineHeight: 1.65 }}>
          {description}
        </p>
      </div>
      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        <a href={href} target="_blank" rel="noopener noreferrer" className="btn-primary">
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
            <IconComp size={15} />
            {ctaLabel}
            <ExternalLink size={14} />
          </span>
        </a>
        <button
          type="button"
          onClick={onRetry}
          className="btn-outline"
          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}
        >
          <RefreshCw size={14} />
          Retry
        </button>
      </div>
    </div>
  );
}

export default function DeveloperActivity() {
  const { ref: sectionRef, isInView } = useScrollReveal();

  const [ghStats, setGhStats] = useState(null);
  const [ghLoading, setGhLoading] = useState(true);
  const [ghError, setGhError] = useState(false);

  const [lcStats, setLcStats] = useState(null);
  const [lcLoading, setLcLoading] = useState(true);
  const [lcError, setLcError] = useState(false);

  const refreshGitHub = useCallback(async () => {
    setGhLoading(true);
    setGhError(false);
    const data = await fetchTelemetry('github', GITHUB_USERNAME);
    if (data && !data.aborted) {
      setGhStats(data);
    } else if (!data) {
      setGhError(true);
    }
    setGhLoading(false);
  }, []);

  const refreshLeetCode = useCallback(async () => {
    setLcLoading(true);
    setLcError(false);
    const data = await fetchTelemetry('leetcode', LEETCODE_USERNAME);
    if (data && !data.aborted) {
      setLcStats(data);
    } else if (!data) {
      setLcError(true);
    }
    setLcLoading(false);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    fetchTelemetry('github', GITHUB_USERNAME, controller.signal).then((data) => {
      if (controller.signal.aborted || data?.aborted) return;
      if (data) {
        setGhStats(data);
        setGhError(false);
      } else {
        setGhError(true);
      }
      setGhLoading(false);
    });

    fetchTelemetry('leetcode', LEETCODE_USERNAME, controller.signal).then((data) => {
      if (controller.signal.aborted || data?.aborted) return;
      if (data) {
        setLcStats(data);
        setLcError(false);
      } else {
        setLcError(true);
      }
      setLcLoading(false);
    });

    return () => controller.abort();
  }, []);

  const lcMetricCards = lcStats
    ? [
        {
          icon: Target,
          label: 'Acceptance Rate',
          value: lcStats.acceptanceRate !== null ? `${lcStats.acceptanceRate}%` : 'N/A',
          sub: 'All-time submissions',
          color: '#00d4ff',
        },
        {
          icon: Flame,
          label: 'Current Streak',
          value: lcStats.streak !== null ? `${lcStats.streak}d` : 'N/A',
          sub: lcStats.totalActiveDays !== null ? `${lcStats.totalActiveDays} active days` : 'Calendar activity',
          color: '#f97316',
        },
        {
          icon: Trophy,
          label: 'Contest Rating',
          value: lcStats.contestRating !== null ? String(lcStats.contestRating) : 'Unrated',
          sub:
            lcStats.contestsAttended > 0
              ? `${lcStats.contestsAttended} contests · Top ${lcStats.contestTopPercentage}%`
              : 'No rated contests yet',
          color: '#a855f7',
        },
        {
          icon: Activity,
          label: 'Global Rank',
          value: lcStats.ranking ? `#${lcStats.ranking.toLocaleString('en-US')}` : 'N/A',
          sub: 'LeetCode global standing',
          color: '#10b981',
        },
      ]
    : [];

  return (
    <section
      id="activity"
      className="section"
      style={{
        background: 'linear-gradient(180deg, transparent 0%, rgba(0,212,255,0.025) 50%, transparent 100%)',
      }}
    >
      <div className="container">
        {/* Heading */}
        <motion.div
          ref={sectionRef}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{
            marginBottom: '3rem',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: '1.5rem',
          }}
        >
          <div>
            <div className="hud-label" style={{ marginBottom: '0.75rem' }}>
              05 — Developer Activity
            </div>
            <h2 className="section-title">
              GitHub &amp; <span className="gradient-text-arc">LeetCode</span> Telemetry
            </h2>
            <div className="section-divider" />
            <p className="section-subtitle">
              Real-time public activity synced directly from my GitHub repositories and LeetCode profile — zero fabricated metrics.
            </p>
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            <a
              href={links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
              style={{ padding: '0.68rem 1.35rem', fontSize: '0.68rem' }}
            >
              <FaGithub size={15} /> View GitHub Profile
            </a>
            <a
              href={links.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{ padding: '0.68rem 1.35rem', fontSize: '0.68rem' }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <SiLeetcode size={15} /> View LeetCode Profile <ExternalLink size={13} />
              </span>
            </a>
          </div>
        </motion.div>

        {/* ── PART 1: GITHUB LIVE TELEMETRY ── */}
        <div style={{ marginBottom: '2.25rem' }}>
          {ghLoading && <TelemetryLoader label="Syncing GitHub Repositories..." />}

          {!ghLoading && ghError && (
            <FallbackCard
              icon={FaGithub}
              handle={GITHUB_USERNAME}
              title="GitHub Engineering Repositories"
              description="Live GitHub API telemetry is temporarily unavailable or rate-limited. Visit my GitHub profile directly to explore repositories, commits, and active codebases."
              ctaLabel="View GitHub Profile"
              href={links.github}
              onRetry={refreshGitHub}
              accent="#00d4ff"
            />
          )}

          {!ghLoading && !ghError && ghStats && (
            <div
              className="hud-panel"
              style={{
                padding: 'clamp(1.05rem, 3.5vw, 1.65rem)',
                background: 'rgba(6, 10, 18, 0.92)',
                border: '1px solid rgba(0, 212, 255, 0.18)',
                borderRadius: '10px',
              }}
            >
              {/* Header */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '0.75rem',
                  paddingBottom: '1.15rem',
                  marginBottom: '1.25rem',
                  borderBottom: '1px solid rgba(0, 212, 255, 0.1)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <div
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: '8px',
                      background: 'rgba(0, 212, 255, 0.1)',
                      border: '1px solid rgba(0, 212, 255, 0.35)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#00d4ff',
                    }}
                  >
                    <FaGithub size={19} />
                  </div>
                  <div>
                    <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.15rem', color: '#e8f4fd' }}>
                      @{ghStats.username}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: '#10b981' }}>
                      <span className="status-dot" />
                      GitHub Public Profile Sync
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    onClick={refreshGitHub}
                    aria-label="Refresh GitHub telemetry"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      padding: '0.45rem 0.85rem',
                      borderRadius: '4px',
                      background: 'rgba(0, 212, 255, 0.06)',
                      border: '1px solid rgba(0, 212, 255, 0.2)',
                      color: '#00d4ff',
                      fontFamily: 'var(--font-hud)',
                      fontSize: '0.58rem',
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      cursor: 'pointer',
                    }}
                  >
                    <RefreshCw size={12} /> Sync
                  </button>
                  <a
                    href={ghStats.profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      padding: '0.45rem 0.9rem',
                      borderRadius: '4px',
                      background: 'rgba(255, 255, 255, 0.04)',
                      border: '1px solid rgba(255, 255, 255, 0.12)',
                      color: '#e8f4fd',
                      fontFamily: 'var(--font-hud)',
                      fontSize: '0.58rem',
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      textDecoration: 'none',
                    }}
                  >
                    Open GitHub <ExternalLink size={12} />
                  </a>
                </div>
              </div>

              {/* Real GitHub Metric Strip */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 140px), 1fr))',
                  gap: '0.85rem',
                  marginBottom: '1.35rem',
                }}
              >
                {[
                  { icon: FolderGit2, label: 'Public Repos', value: ghStats.publicRepos, color: '#00d4ff' },
                  { icon: Star, label: 'Total Stars', value: ghStats.totalStars, color: '#f59e0b' },
                  { icon: Users, label: 'Followers', value: ghStats.followers, color: '#a855f7' },
                  {
                    icon: GitBranch,
                    label: 'Primary Languages',
                    value: ghStats.topLanguages?.map((l) => l.name).slice(0, 2).join(' · ') || '—',
                    color: '#10b981',
                  },
                ].map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <div
                      key={stat.label}
                      style={{
                        padding: '0.9rem 1rem',
                        borderRadius: '8px',
                        background: 'rgba(3, 5, 8, 0.85)',
                        border: `1px solid ${stat.color}24`,
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.3rem' }}>
                        <span style={{ fontFamily: 'var(--font-hud)', fontSize: '0.52rem', letterSpacing: '0.12em', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                          {stat.label}
                        </span>
                        <Icon size={14} color={stat.color} />
                      </div>
                      <div style={{ fontFamily: 'var(--font-hud)', fontSize: '1.15rem', fontWeight: 700, color: '#e8f4fd' }}>
                        {stat.value}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Recent Repositories + Recent Public Events */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
                  gap: '1.25rem',
                }}
              >
                {/* Recently Pushed Repositories */}
                <div>
                  <div
                    style={{
                      fontFamily: 'var(--font-hud)',
                      fontSize: '0.58rem',
                      letterSpacing: '0.16em',
                      color: 'var(--text-muted)',
                      textTransform: 'uppercase',
                      marginBottom: '0.75rem',
                    }}
                  >
                    ◆ Recently Updated Repositories
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                    {ghStats.recentRepos?.map((repo) => (
                      <a
                        key={repo.id}
                        href={repo.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          padding: '0.8rem 0.95rem',
                          borderRadius: '6px',
                          background: 'rgba(3, 5, 8, 0.85)',
                          border: '1px solid rgba(0, 212, 255, 0.12)',
                          textDecoration: 'none',
                          display: 'flex',
                          flexWrap: 'wrap',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          gap: '0.55rem',
                        }}
                      >
                        <div style={{ minWidth: 0 }}>
                          <div style={{ color: '#e8f4fd', fontWeight: 600, fontSize: '0.88rem' }}>
                            {repo.name}
                          </div>
                          {repo.description && (
                            <div
                              style={{
                                color: 'var(--text-muted)',
                                fontSize: '0.76rem',
                                whiteSpace: 'nowrap',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                              }}
                            >
                              {repo.description}
                            </div>
                          )}
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flexShrink: 0 }}>
                          {repo.language && (
                            <span className="tech-tag" style={{ fontSize: '0.65rem' }}>
                              {repo.language}
                            </span>
                          )}
                          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--text-muted)' }}>
                            {formatRelativeDate(repo.updatedAt)}
                          </span>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>

                {/* Public Activity Stream */}
                <div>
                  <div
                    style={{
                      fontFamily: 'var(--font-hud)',
                      fontSize: '0.58rem',
                      letterSpacing: '0.16em',
                      color: 'var(--text-muted)',
                      textTransform: 'uppercase',
                      marginBottom: '0.75rem',
                    }}
                  >
                    ◆ Recent Public GitHub Events
                  </div>
                  {ghStats.recentEvents?.length > 0 ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                      {ghStats.recentEvents.map((ev) => (
                        <a
                          key={ev.id}
                          href={ev.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{
                            padding: '0.8rem 0.95rem',
                            borderRadius: '6px',
                            background: 'rgba(3, 5, 8, 0.85)',
                            border: '1px solid rgba(16, 185, 129, 0.16)',
                            textDecoration: 'none',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            gap: '0.75rem',
                          }}
                        >
                          <div style={{ minWidth: 0 }}>
                            <div style={{ color: '#e8f4fd', fontSize: '0.84rem', fontWeight: 500 }}>
                              {ev.action}{' '}
                              <span style={{ color: '#00d4ff', fontFamily: 'var(--font-mono)' }}>{ev.repo}</span>
                            </div>
                          </div>
                          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--text-muted)', flexShrink: 0 }}>
                            {formatRelativeDate(ev.createdAt)}
                          </span>
                        </a>
                      ))}
                    </div>
                  ) : (
                    <div
                      style={{
                        padding: '1rem',
                        borderRadius: '6px',
                        background: 'rgba(3, 5, 8, 0.85)',
                        border: '1px solid rgba(255, 255, 255, 0.08)',
                        color: 'var(--text-secondary)',
                        fontSize: '0.84rem',
                      }}
                    >
                      No recent public GitHub events in the last activity window — inspect repositories directly on GitHub.
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ── PART 2: LEETCODE COMBAT LOG ── */}
        <div id="leetcode" style={{ scrollMarginTop: 90 }}>
          {lcLoading && <TelemetryLoader label="Syncing LeetCode Telemetry..." />}

          {!lcLoading && lcError && (
            <FallbackCard
              icon={SiLeetcode}
              handle={LEETCODE_USERNAME}
              title="LeetCode Problem-Solving Profile"
              description="Live LeetCode statistics are temporarily unreachable from the telemetry proxy. Open my public LeetCode profile directly to view current problem counts, streaks, and submissions."
              ctaLabel="View LeetCode Profile"
              href={links.leetcode}
              onRetry={refreshLeetCode}
              accent="#f59e0b"
            />
          )}

          {!lcLoading && !lcError && lcStats && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div
                className="hud-panel"
                style={{
                  padding: 'clamp(1.05rem, 3.5vw, 1.75rem)',
                  background: 'rgba(6, 10, 18, 0.92)',
                  border: '1px solid rgba(0, 212, 255, 0.18)',
                  borderRadius: '10px',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '0.75rem',
                    paddingBottom: '1.25rem',
                    marginBottom: '1.5rem',
                    borderBottom: '1px solid rgba(0, 212, 255, 0.1)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div
                      style={{
                        width: 38,
                        height: 38,
                        borderRadius: '8px',
                        background: 'rgba(245, 158, 11, 0.12)',
                        border: '1px solid rgba(245, 158, 11, 0.35)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#f59e0b',
                      }}
                    >
                      <SiLeetcode size={19} />
                    </div>
                    <div>
                      <div style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.15rem', color: '#e8f4fd' }}>
                        @{lcStats.username}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: '#10b981' }}>
                        <span className="status-dot" />
                        Live LeetCode Sync
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      onClick={refreshLeetCode}
                      aria-label="Refresh LeetCode telemetry"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        padding: '0.45rem 0.85rem',
                        borderRadius: '4px',
                        background: 'rgba(0, 212, 255, 0.06)',
                        border: '1px solid rgba(0, 212, 255, 0.2)',
                        color: '#00d4ff',
                        fontFamily: 'var(--font-hud)',
                        fontSize: '0.58rem',
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        cursor: 'pointer',
                      }}
                    >
                      <RefreshCw size={12} /> Sync
                    </button>
                    <a
                      href={lcStats.profileUrl || links.leetcode}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        padding: '0.45rem 0.9rem',
                        borderRadius: '4px',
                        background: 'rgba(255, 255, 255, 0.04)',
                        border: '1px solid rgba(255, 255, 255, 0.12)',
                        color: '#e8f4fd',
                        fontFamily: 'var(--font-hud)',
                        fontSize: '0.58rem',
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        textDecoration: 'none',
                      }}
                    >
                      Open Profile <ExternalLink size={12} />
                    </a>
                  </div>
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 245px), 1fr))',
                    gap: '2rem',
                    alignItems: 'center',
                  }}
                >
                  <div style={{ textAlign: 'center' }}>
                    <ArcProgressRing
                      totalSolved={lcStats.totalSolved}
                      easySolved={lcStats.easySolved}
                      mediumSolved={lcStats.mediumSolved}
                      hardSolved={lcStats.hardSolved}
                      inView={isInView}
                    />
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '0.85rem', flexWrap: 'wrap' }}>
                      {[
                        { label: 'Easy', val: lcStats.easySolved, color: '#10b981' },
                        { label: 'Med', val: lcStats.mediumSolved, color: '#f59e0b' },
                        { label: 'Hard', val: lcStats.hardSolved, color: '#ef4444' },
                      ].map((d) => (
                        <div key={d.label} style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.78rem' }}>
                          <span style={{ width: 8, height: 8, borderRadius: '50%', background: d.color, boxShadow: `0 0 6px ${d.color}` }} />
                          <span style={{ color: 'var(--text-muted)' }}>{d.label}:</span>
                          <span style={{ fontFamily: 'var(--font-mono)', color: '#e8f4fd', fontWeight: 600 }}>{d.val}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div
                      style={{
                        fontFamily: 'var(--font-hud)',
                        fontSize: '0.58rem',
                        letterSpacing: '0.18em',
                        color: 'var(--text-muted)',
                        textTransform: 'uppercase',
                        marginBottom: '1rem',
                      }}
                    >
                      ◆ Difficulty Matrix
                    </div>
                    <DifficultyBar label="Easy" solved={lcStats.easySolved} total={lcStats.totalQuestions?.easy} color="#10b981" delay={0.1} inView={isInView} />
                    <DifficultyBar label="Medium" solved={lcStats.mediumSolved} total={lcStats.totalQuestions?.medium} color="#f59e0b" delay={0.2} inView={isInView} />
                    <DifficultyBar label="Hard" solved={lcStats.hardSolved} total={lcStats.totalQuestions?.hard} color="#ef4444" delay={0.3} inView={isInView} />
                    <div
                      style={{
                        marginTop: '1rem',
                        padding: '0.65rem 0.85rem',
                        background: 'rgba(0, 212, 255, 0.04)',
                        border: '1px solid rgba(0, 212, 255, 0.12)',
                        borderRadius: '6px',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.75rem',
                        color: 'var(--text-secondary)',
                        display: 'flex',
                        justifyContent: 'space-between',
                      }}
                    >
                      <span>Total Pool Solved</span>
                      <span style={{ color: '#00d4ff' }}>
                        {lcStats.totalSolved} / {lcStats.totalQuestions?.all || '—'}
                      </span>
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 135px), 1fr))', gap: '0.85rem' }}>
                    {lcMetricCards.map((m) => {
                      const Icon = m.icon;
                      return (
                        <div
                          key={m.label}
                          style={{
                            padding: '1rem',
                            borderRadius: '8px',
                            background: 'rgba(3, 5, 8, 0.85)',
                            border: `1px solid ${m.color}25`,
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '0.35rem',
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                            <span style={{ fontFamily: 'var(--font-hud)', fontSize: '0.52rem', letterSpacing: '0.12em', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
                              {m.label}
                            </span>
                            <Icon size={14} color={m.color} />
                          </div>
                          <div style={{ fontFamily: 'var(--font-hud)', fontSize: '1.2rem', fontWeight: 700, color: '#e8f4fd' }}>
                            {m.value}
                          </div>
                          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{m.sub}</div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {lcStats.recentSubmissions?.length > 0 ? (
                <div
                  className="hud-panel"
                  style={{
                    padding: '1.45rem',
                    background: 'rgba(6, 10, 18, 0.9)',
                    border: '1px solid rgba(0, 212, 255, 0.14)',
                    borderRadius: '10px',
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.9rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'var(--font-hud)', fontSize: '0.6rem', letterSpacing: '0.18em', color: '#00d4ff', textTransform: 'uppercase' }}>
                      <Code2 size={14} /> Recent Accepted Submissions
                    </div>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                      Latest {lcStats.recentSubmissions.length} AC
                    </span>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: '0.75rem' }}>
                    {lcStats.recentSubmissions.map((sub) => (
                      <a
                        key={sub.id}
                        href={sub.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          padding: '0.85rem 1rem',
                          borderRadius: '6px',
                          background: 'rgba(3, 5, 8, 0.85)',
                          border: '1px solid rgba(16, 185, 129, 0.18)',
                          textDecoration: 'none',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '0.35rem',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
                          <span style={{ color: '#e8f4fd', fontWeight: 600, fontSize: '0.86rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {sub.title}
                          </span>
                          <CheckCircle2 size={14} color="#10b981" style={{ flexShrink: 0 }} />
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontFamily: 'var(--font-mono)', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                          <span style={{ color: '#10b981' }}>Accepted</span>
                          <span>{formatRelativeDate(sub.timestamp)}</span>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              ) : (
                <div
                  style={{
                    padding: '1rem 1.25rem',
                    borderRadius: '8px',
                    background: 'rgba(6, 10, 18, 0.85)',
                    border: '1px solid rgba(0, 212, 255, 0.12)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    fontSize: '0.85rem',
                    color: 'var(--text-secondary)',
                  }}
                >
                  <AlertCircle size={15} color="#00d4ff" />
                  No recent public submissions returned yet — view full history on LeetCode.
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
