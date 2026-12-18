import { useEffect, useRef } from 'react';

/**
 * Iron Man HUD-style animated particle background
 * Optimized for mobile performance and reduced-motion preferences.
 */
export default function ParticleBackground() {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: -999, y: -999 });
  const glowRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const prefersReducedMotion =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const isMobile = window.innerWidth < 768;

    let animId;
    let particles = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();

    if (prefersReducedMotion) {
      return undefined;
    }

    const PARTICLE_COUNT = isMobile ? 22 : 68;
    const CONNECTION_DIST = isMobile ? 85 : 140;
    const MOUSE_REPEL_DIST = 110;

    const COLORS = [
      'rgba(0, 212, 255, ',
      'rgba(0, 140, 255, ',
      'rgba(100, 200, 255, ',
      'rgba(255, 32, 32, ',
    ];

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const colorBase = COLORS[Math.random() < 0.85 ? Math.floor(Math.random() * 3) : 3];
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        radius: Math.random() * 1.4 + 0.5,
        alpha: Math.random() * 0.45 + 0.2,
        colorBase,
        pulseSpeed: Math.random() * 0.02 + 0.005,
        pulseOffset: Math.random() * Math.PI * 2,
      });
    }

    let frame = 0;

    const animate = () => {
      frame++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      particles.forEach((p, i) => {
        if (!isMobile && mx > 0 && my > 0) {
          const dx = p.x - mx;
          const dy = p.y - my;
          const distToMouse = Math.sqrt(dx * dx + dy * dy);
          if (distToMouse > 0 && distToMouse < MOUSE_REPEL_DIST) {
            const force = (MOUSE_REPEL_DIST - distToMouse) / MOUSE_REPEL_DIST;
            p.vx += (dx / distToMouse) * force * 0.14;
            p.vy += (dy / distToMouse) * force * 0.14;
          }
        }

        p.vx *= 0.985;
        p.vy *= 0.985;

        const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
        if (speed > 1.3) {
          p.vx = (p.vx / speed) * 1.3;
          p.vy = (p.vy / speed) * 1.3;
        }

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        const pulse = Math.sin(frame * p.pulseSpeed + p.pulseOffset) * 0.22 + 0.78;
        const finalAlpha = p.alpha * pulse;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 2.2, 0, Math.PI * 2);
        ctx.fillStyle = `${p.colorBase}${finalAlpha * 0.3})`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${p.colorBase}${Math.min(finalAlpha + 0.3, 1)})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const other = particles[j];
          const cdx = p.x - other.x;
          const cdy = p.y - other.y;
          const dist = Math.sqrt(cdx * cdx + cdy * cdy);

          if (dist < CONNECTION_DIST) {
            const lineAlpha = (1 - dist / CONNECTION_DIST) * 0.16;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(other.x, other.y);
            ctx.strokeStyle = `rgba(0, 212, 255, ${lineAlpha})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      });

      if (!isMobile && mx > 0 && my > 0) {
        particles.forEach((p) => {
          const dx = p.x - mx;
          const dy = p.y - my;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 160) {
            const alpha = (1 - dist / 160) * 0.35;
            ctx.beginPath();
            ctx.moveTo(mx, my);
            ctx.lineTo(p.x, p.y);
            ctx.strokeStyle = `rgba(0, 212, 255, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        });
      }

      animId = requestAnimationFrame(animate);
    };

    animate();

    const onMouseMove = (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
      if (glowRef.current) {
        glowRef.current.style.left = `${e.clientX}px`;
        glowRef.current.style.top = `${e.clientY}px`;
      }
    };

    const onMouseLeave = () => {
      mouseRef.current = { x: -999, y: -999 };
    };

    if (!isMobile) {
      window.addEventListener('mousemove', onMouseMove, { passive: true });
      window.addEventListener('mouseleave', onMouseLeave);
    }
    window.addEventListener('resize', resize);

    return () => {
      cancelAnimationFrame(animId);
      if (!isMobile) {
        window.removeEventListener('mousemove', onMouseMove);
        window.removeEventListener('mouseleave', onMouseLeave);
      }
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} id="particle-canvas" />
      <div className="hud-scanline" />
      <div ref={glowRef} className="cursor-glow hidden md:block" style={{ opacity: 0.75 }} />
    </>
  );
}
