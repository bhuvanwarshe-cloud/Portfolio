import { useEffect, useState } from 'react';
import { FolderGit2, Activity, FileText, Mail } from 'lucide-react';

const DOCK_ITEMS = [
  { id: 'projects', label: 'Projects', Icon: FolderGit2 },
  { id: 'activity', label: 'Activity', Icon: Activity },
  { id: 'resume', label: 'Résumé', Icon: FileText },
  { id: 'contact', label: 'Contact', Icon: Mail },
];

export default function MobileBottomNav() {
  const [activeId, setActiveId] = useState('projects');

  useEffect(() => {
    const targets = DOCK_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (!targets.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0 }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav aria-label="Quick mobile navigation" className="mobile-bottom-dock">
      {DOCK_ITEMS.map((item) => {
        const Icon = item.Icon;
        const isActive = activeId === item.id;
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={(e) => {
              e.preventDefault();
              scrollTo(item.id);
            }}
            style={{
              minHeight: 46,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.2rem',
              textDecoration: 'none',
              color: isActive ? '#00d4ff' : 'var(--text-secondary)',
              fontFamily: 'var(--font-hud)',
              fontSize: '0.52rem',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              borderRadius: '6px',
              background: isActive ? 'rgba(0, 212, 255, 0.08)' : 'transparent',
              transition: 'color 0.2s ease, background 0.2s ease',
            }}
          >
            <Icon size={17} />
            <span>{item.label}</span>
          </a>
        );
      })}
    </nav>
  );
}
