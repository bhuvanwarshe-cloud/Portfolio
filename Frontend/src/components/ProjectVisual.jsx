import { motion } from 'framer-motion';

/**
 * Bespoke Stark-HUD abstract SVG visuals tailored to each project's domain.
 * Keeps every card consistent in dark HUD framing while expressing project identity.
 */
export default function ProjectVisual({ project, hovered = false, compact = false }) {
  const accent = project.color || '#00d4ff';
  const secondary = project.secondaryColor || accent;

  return (
    <div
      style={{
        height: compact ? 'clamp(140px, 26vw, 168px)' : 'clamp(145px, 28vw, 185px)',
        background:
          project.visualType === 'ocean'
            ? 'linear-gradient(160deg, rgba(2, 24, 48, 0.96) 0%, rgba(3, 12, 28, 0.98) 100%)'
            : project.visualType === 'workforce'
            ? 'linear-gradient(160deg, rgba(16, 18, 28, 0.96) 0%, rgba(5, 14, 22, 0.98) 100%)'
            : 'rgba(3, 5, 8, 0.94)',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
    >
      {/* Subtle HUD coordinate grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            linear-gradient(${accent}12 1px, transparent 1px),
            linear-gradient(90deg, ${accent}12 1px, transparent 1px)
          `,
          backgroundSize: '26px 26px',
          opacity: hovered ? 0.95 : 0.45,
          transition: 'opacity 0.35s ease',
        }}
      />

      {/* Ambient radial glow */}
      <div
        style={{
          position: 'absolute',
          width: 240,
          height: 240,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${accent}22 0%, ${secondary}10 45%, transparent 72%)`,
          opacity: hovered ? 1 : 0.65,
          transition: 'opacity 0.35s ease',
          pointerEvents: 'none',
        }}
      />

      {/* Domain-specific vector graphics */}
      <svg
        viewBox="0 0 360 160"
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          opacity: hovered ? 0.92 : 0.7,
          transition: 'opacity 0.35s ease',
          pointerEvents: 'none',
        }}
      >
        {project.visualType === 'ocean' && (
          <g>
            {/* Bathymetry wave contours */}
            <path
              d="M0 112 Q 60 88, 120 110 T 240 104 T 360 112"
              fill="none"
              stroke="#06b6d4"
              strokeWidth="1.6"
              strokeOpacity="0.55"
            />
            <path
              d="M0 128 Q 75 108, 150 126 T 300 122 T 360 130"
              fill="none"
              stroke="#0284c7"
              strokeWidth="1.4"
              strokeOpacity="0.5"
            />
            <path
              d="M0 142 Q 90 130, 180 142 T 360 140"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="1"
              strokeOpacity="0.35"
            />
            {/* Argo float telemetry rings */}
            <circle cx="90" cy="64" r="18" fill="none" stroke="#06b6d4" strokeOpacity="0.3" strokeDasharray="3 3" />
            <circle cx="90" cy="64" r="3.5" fill="#22d3ee" />
            <circle cx="272" cy="52" r="22" fill="none" stroke="#38bdf8" strokeOpacity="0.28" strokeDasharray="4 3" />
            <circle cx="272" cy="52" r="3.5" fill="#38bdf8" />
            <line x1="90" y1="64" x2="272" y2="52" stroke="#06b6d4" strokeOpacity="0.22" strokeDasharray="2 4" />
            <text x="16" y="148" fill="#67e8f9" fillOpacity="0.55" fontSize="8" fontFamily="Orbitron, monospace">
              ARGO / ZARR STREAM · PHY + BGC
            </text>
          </g>
        )}

        {project.visualType === 'workforce' && (
          <g>
            {/* Saffron-to-emerald analytical bar & 12-month forecast curve */}
            {[38, 56, 48, 72, 64, 88, 78, 96].map((h, idx) => (
              <rect
                key={idx}
                x={46 + idx * 34}
                y={132 - h * 0.72}
                width="14"
                height={h * 0.72}
                rx="2"
                fill={idx % 2 === 0 ? '#f97316' : '#10b981'}
                fillOpacity={idx > 4 ? '0.42' : '0.26'}
              />
            ))}
            <polyline
              points="53,102 87,88 121,94 155,74 189,78 223,58 257,62 291,44"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="2"
              strokeOpacity="0.75"
            />
            <circle cx="291" cy="44" r="4" fill="#10b981" />
            <text x="16" y="148" fill="#fdba74" fillOpacity="0.65" fontSize="8" fontFamily="Orbitron, monospace">
              SIH26246 · MSDE DEMAND-SUPPLY ENGINE
            </text>
          </g>
        )}

        {project.visualType === 'voice' && (
          <g>
            {/* Voice waveform bars */}
            {[24, 48, 34, 68, 86, 52, 92, 62, 78, 40, 56, 28].map((h, idx) => (
              <rect
                key={idx}
                x={76 + idx * 18}
                y={80 - h / 2}
                width="6"
                height={h}
                rx="3"
                fill="#00d4ff"
                fillOpacity={0.22 + (idx % 3) * 0.12}
              />
            ))}
            <circle cx="180" cy="80" r="56" fill="none" stroke="#00d4ff" strokeOpacity="0.22" strokeDasharray="4 4" />
          </g>
        )}

        {project.visualType === 'notes' && (
          <g>
            {/* Knowledge graph nodes */}
            <line x1="80" y1="54" x2="180" y2="80" stroke="#38bdf8" strokeOpacity="0.35" />
            <line x1="280" y1="50" x2="180" y2="80" stroke="#8b5cf6" strokeOpacity="0.35" />
            <line x1="95" y1="118" x2="180" y2="80" stroke="#8b5cf6" strokeOpacity="0.35" />
            <line x1="265" y1="116" x2="180" y2="80" stroke="#38bdf8" strokeOpacity="0.35" />
            <circle cx="80" cy="54" r="10" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" strokeOpacity="0.55" />
            <circle cx="280" cy="50" r="10" fill="rgba(139,92,246,0.16)" stroke="#8b5cf6" strokeOpacity="0.55" />
            <circle cx="95" cy="118" r="9" fill="rgba(139,92,246,0.16)" stroke="#8b5cf6" strokeOpacity="0.5" />
            <circle cx="265" cy="116" r="9" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" strokeOpacity="0.5" />
          </g>
        )}

        {project.visualType === 'campus' && (
          <g>
            {/* Tri-role academic network */}
            <polygon points="180,30 92,124 268,124" fill="none" stroke="#a855f7" strokeOpacity="0.32" strokeDasharray="4 3" />
            <circle cx="180" cy="30" r="7" fill="#a855f7" fillOpacity="0.45" />
            <circle cx="92" cy="124" r="7" fill="#7c3aed" fillOpacity="0.45" />
            <circle cx="268" cy="124" r="7" fill="#00d4ff" fillOpacity="0.45" />
          </g>
        )}

        {project.visualType === 'muse' && (
          <g>
            {/* Architectural ticket pass outline */}
            <rect x="64" y="36" width="232" height="88" rx="8" fill="none" stroke="#f59e0b" strokeOpacity="0.32" strokeDasharray="6 4" />
            <line x1="232" y1="36" x2="232" y2="124" stroke="#ec4899" strokeOpacity="0.3" strokeDasharray="3 3" />
            <rect x="246" y="64" width="32" height="32" rx="3" fill="none" stroke="#f59e0b" strokeOpacity="0.35" />
          </g>
        )}

        {project.visualType === 'circuit' && (
          <g>
            {/* PCB circuit traces */}
            <path d="M24 52 H110 L132 74 H228 L250 52 H336" fill="none" stroke="#10b981" strokeOpacity="0.45" strokeWidth="1.6" />
            <path d="M24 108 H96 L118 88 H242 L264 108 H336" fill="none" stroke="#00d4ff" strokeOpacity="0.4" strokeWidth="1.6" />
            <circle cx="110" cy="52" r="3" fill="#10b981" />
            <circle cx="250" cy="52" r="3" fill="#10b981" />
            <circle cx="96" cy="108" r="3" fill="#00d4ff" />
            <circle cx="264" cy="108" r="3" fill="#00d4ff" />
          </g>
        )}

        {project.visualType === 'pulse' && (
          <g>
            <polyline
              points="20,104 75,104 95,62 115,118 140,42 165,112 190,74 220,96 260,56 340,86"
              fill="none"
              stroke="#00d4ff"
              strokeWidth="1.8"
              strokeOpacity="0.5"
            />
          </g>
        )}

        {project.visualType === 'shield' && (
          <g>
            <circle cx="180" cy="80" r="56" fill="none" stroke="#ef4444" strokeOpacity="0.28" />
            <circle cx="180" cy="80" r="38" fill="none" stroke="#ffd700" strokeOpacity="0.25" strokeDasharray="4 4" />
            <line x1="180" y1="20" x2="180" y2="140" stroke="#ef4444" strokeOpacity="0.2" />
            <line x1="120" y1="80" x2="240" y2="80" stroke="#ef4444" strokeOpacity="0.2" />
          </g>
        )}
      </svg>

      {/* Center icon badge */}
      <motion.div
        animate={hovered ? { scale: 1.12, rotate: 4 } : { scale: 1, rotate: 0 }}
        transition={{ duration: 0.3 }}
        style={{
          width: 68,
          height: 68,
          borderRadius: '14px',
          background: 'rgba(6, 10, 18, 0.92)',
          border: `1px solid ${accent}50`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backdropFilter: 'blur(10px)',
          fontSize: '2rem',
          zIndex: 1,
          boxShadow: hovered ? `0 0 28px ${accent}40` : `0 0 14px ${accent}18`,
          transition: 'box-shadow 0.35s ease',
        }}
      >
        {project.icon}
      </motion.div>

      {/* Top-left optional badge (SIH / Future) */}
      {(project.metaBadge || project.status === 'future') && (
        <div
          style={{
            position: 'absolute',
            top: '0.7rem',
            left: '0.7rem',
            padding: '0.22rem 0.6rem',
            background: project.status === 'future' ? 'rgba(239,68,68,0.14)' : 'rgba(6, 10, 18, 0.85)',
            border: `1px solid ${project.status === 'future' ? 'rgba(239,68,68,0.45)' : `${accent}55`}`,
            borderRadius: '3px',
            fontFamily: 'var(--font-hud)',
            fontSize: '0.55rem',
            letterSpacing: '0.1em',
            color: project.status === 'future' ? '#ef4444' : accent,
            zIndex: 2,
          }}
        >
          {project.status === 'future' ? 'FUTURE BUILD' : project.metaBadge}
        </div>
      )}

      {/* HUD corner brackets */}
      {[
        { top: 8, left: 8, borderTopWidth: 1.5, borderLeftWidth: 1.5 },
        { top: 8, right: 8, borderTopWidth: 1.5, borderRightWidth: 1.5 },
        { bottom: 8, left: 8, borderBottomWidth: 1.5, borderLeftWidth: 1.5 },
        { bottom: 8, right: 8, borderBottomWidth: 1.5, borderRightWidth: 1.5 },
      ].map((corner, ci) => (
        <div
          key={ci}
          style={{
            position: 'absolute',
            width: 11,
            height: 11,
            borderColor: `${accent}60`,
            borderStyle: 'solid',
            borderWidth: 0,
            opacity: hovered ? 1 : 0.45,
            transition: 'opacity 0.3s ease',
            ...corner,
          }}
        />
      ))}
    </div>
  );
}
