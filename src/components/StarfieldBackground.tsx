import React, { useEffect, useRef } from 'react';
import type { BackgroundStyleId } from '../types/game';

interface StarfieldBackgroundProps {
  speedMultiplier?: number;
  densityMultiplier?: number;
  shootingStarsEnabled?: boolean;
  starColors?: string[];
  backgroundStyle?: BackgroundStyleId;
  animationsEnabled?: boolean;
  paused?: boolean;
}

interface Star {
  x: number;
  y: number;
  size: number;
  alpha: number;
  twinkleSpeed: number;
  phase: number;
  vx: number;
  vy: number;
  rgb: [number, number, number];
  depth: number;
}

interface GalaxyDot {
  radius: number;
  angle: number;
  arm: number;
  spread: number;
  size: number;
  alpha: number;
  rgb: [number, number, number];
  speed: number;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  length: number;
  rgb: [number, number, number];
}

interface NebulaBlob {
  x: number;
  y: number;
  radius: number;
  vx: number;
  vy: number;
  phase: number;
  rgb: [number, number, number];
  alpha: number;
}

function hexToRgb(color: string, fallback: [number, number, number] = [196, 181, 253]): [number, number, number] {
  const clean = (color || '').trim().replace('#', '');
  if (clean.length === 3) {
    const r = parseInt(clean[0] + clean[0], 16);
    const g = parseInt(clean[1] + clean[1], 16);
    const b = parseInt(clean[2] + clean[2], 16);
    if (!Number.isNaN(r) && !Number.isNaN(g) && !Number.isNaN(b)) return [r, g, b];
  }
  if (clean.length >= 6) {
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    if (!Number.isNaN(r) && !Number.isNaN(g) && !Number.isNaN(b)) return [r, g, b];
  }
  return fallback;
}

function getBackdropGradient(style: BackgroundStyleId, primary: string, secondary: string): string {
  switch (style) {
    case 'galaxy':
      return `radial-gradient(circle at 50% 48%, rgba(88, 28, 135, 0.28) 0%, rgba(15, 23, 42, 0.42) 48%, rgba(2, 6, 23, 0.72) 100%), radial-gradient(60% 48% at 15% 15%, ${primary}20 0%, transparent 70%), radial-gradient(50% 45% at 85% 85%, ${secondary}1a 0%, transparent 70%)`;
    case 'nebula':
      return `radial-gradient(60% 50% at 22% 25%, rgba(192, 38, 211, 0.26) 0%, transparent 70%), radial-gradient(58% 52% at 80% 72%, rgba(6, 182, 212, 0.24) 0%, transparent 72%), radial-gradient(45% 40% at 55% 45%, rgba(99, 102, 241, 0.2) 0%, transparent 75%)`;
    case 'aurora':
      return `linear-gradient(180deg, rgba(2, 6, 23, 0.85) 0%, rgba(6, 78, 59, 0.22) 55%, rgba(8, 47, 73, 0.35) 100%)`;
    case 'meteor-shower':
      return `linear-gradient(155deg, rgba(2, 6, 23, 0.75) 0%, rgba(23, 37, 84, 0.38) 52%, rgba(30, 27, 75, 0.48) 100%)`;
    case 'synth-grid':
      return `linear-gradient(180deg, rgba(9, 4, 24, 0.82) 0%, rgba(46, 16, 101, 0.46) 52%, rgba(157, 23, 77, 0.28) 64%, rgba(9, 6, 22, 0.86) 100%)`;
    case 'deep-ocean':
      return `linear-gradient(180deg, rgba(6, 78, 99, 0.32) 0%, rgba(8, 47, 73, 0.42) 45%, rgba(2, 12, 27, 0.78) 100%)`;
    case 'minimal':
      return `radial-gradient(65% 50% at 20% 15%, ${primary}1c 0%, transparent 70%), radial-gradient(55% 50% at 85% 85%, ${secondary}16 0%, transparent 72%)`;
    case 'starfield':
    default:
      return `radial-gradient(65% 52% at 20% 18%, ${primary}18 0%, transparent 70%), radial-gradient(55% 48% at 82% 82%, ${secondary}18 0%, transparent 72%)`;
  }
}

export const StarfieldBackground: React.FC<StarfieldBackgroundProps> = ({
  speedMultiplier = 1,
  densityMultiplier = 1.2,
  shootingStarsEnabled = true,
  starColors: customStarColors,
  backgroundStyle = 'galaxy',
  animationsEnabled = true,
  paused = false
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const primaryColor = (customStarColors && customStarColors[0]) || '#a78bfa';
  const secondaryColor = (customStarColors && customStarColors[1]) || '#38bdf8';

  useEffect(() => {
    if (paused || backgroundStyle === 'minimal') return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reduceMotion = motionQuery.matches || !animationsEnabled;

    const speed = Math.max(0.25, Math.min(2.2, speedMultiplier));
    const density = Math.max(0.45, Math.min(2, densityMultiplier));

    const paletteRaw =
      customStarColors && customStarColors.length > 0
        ? customStarColors
        : ['#f8fafc', '#c4b5fd', '#7dd3fc', '#f9a8d4', '#a7f3d0'];
    const paletteRgb = paletteRaw.map((c) => hexToRgb(c));

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let animId: number | null = null;
    let time = 0;

    let stars: Star[] = [];
    let galaxyDots: GalaxyDot[] = [];
    let nebulae: NebulaBlob[] = [];
    let meteors: ShootingStar[] = [];

    const syncSize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const seedScene = () => {
      const areaFactor = Math.min(1.6, Math.max(0.65, (width * height) / (1280 * 720)));
      const baseStars =
        backgroundStyle === 'meteor-shower'
          ? 165
          : backgroundStyle === 'starfield'
          ? 190
          : backgroundStyle === 'galaxy'
          ? 135
          : backgroundStyle === 'deep-ocean'
          ? 70
          : 110;
      const starCount = Math.round(baseStars * density * areaFactor);

      stars = Array.from({ length: starCount }, (_, i) => {
        const depth = 0.25 + Math.random() * 0.95;
        const rgb =
          backgroundStyle === 'deep-ocean'
            ? (i % 2 === 0 ? [103, 232, 249] : [167, 243, 208])
            : paletteRgb[i % paletteRgb.length];
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          size: (0.65 + Math.random() * (backgroundStyle === 'deep-ocean' ? 2.4 : 1.75)) * depth,
          alpha: 0.28 + Math.random() * 0.68,
          twinkleSpeed: 0.012 + Math.random() * 0.028,
          phase: Math.random() * Math.PI * 2,
          vx:
            backgroundStyle === 'deep-ocean'
              ? (Math.random() - 0.5) * 0.14 * speed
              : -0.04 * depth * speed,
          vy:
            backgroundStyle === 'deep-ocean'
              ? -(0.18 + Math.random() * 0.35) * depth * speed
              : 0.018 * depth * speed,
          rgb: rgb as [number, number, number],
          depth
        };
      });

      if (backgroundStyle === 'galaxy') {
        const armCount = 4;
        const maxR = Math.min(width, height) * 0.62;
        const dotCount = Math.round(280 * density);
        const galaxyPalette: [number, number, number][] = [
          [245, 208, 254],
          [196, 181, 253],
          [125, 211, 252],
          [253, 224, 71],
          hexToRgb(primaryColor, [167, 139, 250]),
          hexToRgb(secondaryColor, [56, 189, 248])
        ];
        galaxyDots = Array.from({ length: dotCount }, (_, i) => {
          const arm = i % armCount;
          const rNorm = Math.pow(Math.random(), 0.72);
          const radius = 14 + rNorm * maxR;
          const spread = (Math.random() - 0.5) * (0.28 + rNorm * 0.55);
          return {
            radius,
            angle: (arm / armCount) * Math.PI * 2 + rNorm * 3.8 + spread,
            arm,
            spread,
            size: (1 - rNorm * 0.55) * (1.1 + Math.random() * 1.9),
            alpha: (1 - rNorm * 0.52) * (0.35 + Math.random() * 0.55),
            rgb: galaxyPalette[i % galaxyPalette.length],
            speed: (0.00055 + (1 - rNorm) * 0.0009) * speed
          };
        });
      } else {
        galaxyDots = [];
      }

      if (backgroundStyle === 'nebula' || backgroundStyle === 'galaxy') {
        const nebulaColors: [number, number, number][] =
          backgroundStyle === 'nebula'
            ? [
                [192, 38, 211],
                [6, 182, 212],
                [99, 102, 241],
                [244, 63, 94],
                [56, 189, 248]
              ]
            : [
                [139, 92, 246],
                [56, 189, 248],
                [236, 72, 153]
              ];
        const blobCount = backgroundStyle === 'nebula' ? 6 : 3;
        nebulae = Array.from({ length: blobCount }, (_, i) => ({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: (backgroundStyle === 'nebula' ? 240 : 210) + Math.random() * 210,
          vx: (Math.random() - 0.5) * 0.16 * speed,
          vy: (Math.random() - 0.5) * 0.12 * speed,
          phase: Math.random() * Math.PI * 2,
          rgb: nebulaColors[i % nebulaColors.length],
          alpha: backgroundStyle === 'nebula' ? 0.14 : 0.08
        }));
      } else {
        nebulae = [];
      }

      meteors = [];
    };

    const spawnMeteor = () => {
      const fromTop = Math.random() < 0.72;
      const x = fromTop ? Math.random() * width * 1.15 : width + 40;
      const y = fromTop ? -30 : Math.random() * height * 0.45;
      const angle = (Math.PI * 0.72) + (Math.random() - 0.5) * 0.22;
      const mag = (backgroundStyle === 'meteor-shower' ? 8.5 : 10) + Math.random() * 5.5;
      meteors.push({
        x,
        y,
        vx: Math.cos(angle) * mag * speed,
        vy: Math.sin(angle) * mag * speed,
        life: 0,
        maxLife: 42 + Math.random() * 28,
        length: 90 + Math.random() * 110,
        rgb: paletteRgb[Math.floor(Math.random() * paletteRgb.length)]
      });
    };

    syncSize();
    seedScene();

    const handleResize = () => {
      syncSize();
      seedScene();
      if (reduceMotion) draw(1, false);
    };
    window.addEventListener('resize', handleResize, { passive: true });

    const draw = (dt: number, animate: boolean) => {
      ctx.clearRect(0, 0, width, height);
      if (animate) time += 0.012 * dt * speed;

      // 1. Nebula clouds (for nebula & galaxy)
      for (const blob of nebulae) {
        if (animate) {
          blob.phase += 0.004 * dt * speed;
          blob.x += (blob.vx + Math.sin(blob.phase) * 0.08) * dt;
          blob.y += (blob.vy + Math.cos(blob.phase * 0.8) * 0.06) * dt;
          if (blob.x < -blob.radius) blob.x = width + blob.radius;
          if (blob.x > width + blob.radius) blob.x = -blob.radius;
          if (blob.y < -blob.radius) blob.y = height + blob.radius;
          if (blob.y > height + blob.radius) blob.y = -blob.radius;
        }
        const [r, g, b] = blob.rgb;
        const grad = ctx.createRadialGradient(blob.x, blob.y, 0, blob.x, blob.y, blob.radius);
        grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${blob.alpha})`);
        grad.addColorStop(0.5, `rgba(${r}, ${g}, ${b}, ${(blob.alpha * 0.35).toFixed(4)})`);
        grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(blob.x, blob.y, blob.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Aurora silky ribbons
      if (backgroundStyle === 'aurora') {
        const ribbons = [
          { baseY: height * 0.24, amp: 55, freq: 0.0024, color: [52, 211, 153], alpha: 0.14 },
          { baseY: height * 0.34, amp: 68, freq: 0.0019, color: [34, 211, 238], alpha: 0.11 },
          { baseY: height * 0.28, amp: 48, freq: 0.0029, color: [167, 139, 250], alpha: 0.08 }
        ];
        ribbons.forEach((rb, idx) => {
          const [r, g, b] = rb.color;
          ctx.save();
          ctx.beginPath();
          const step = 40;
          ctx.moveTo(-20, 0);
          for (let x = -20; x <= width + 40; x += step) {
            const y =
              rb.baseY +
              Math.sin(x * rb.freq + time * 1.15 + idx * 1.9) * rb.amp +
              Math.cos(x * rb.freq * 0.55 - time * 0.7) * (rb.amp * 0.4);
            ctx.lineTo(x, y);
          }
          ctx.lineTo(width + 40, height * 0.78);
          ctx.lineTo(-20, height * 0.78);
          ctx.closePath();

          const grad = ctx.createLinearGradient(0, rb.baseY - rb.amp, 0, rb.baseY + 210);
          grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, 0)`);
          grad.addColorStop(0.32, `rgba(${r}, ${g}, ${b}, ${rb.alpha})`);
          grad.addColorStop(0.65, `rgba(${r}, ${g}, ${b}, ${(rb.alpha * 0.35).toFixed(4)})`);
          grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
          ctx.fillStyle = grad;
          ctx.fill();
          ctx.restore();
        });
      }

      // 3. Deep ocean light shafts
      if (backgroundStyle === 'deep-ocean') {
        for (let i = 0; i < 4; i++) {
          const sway = Math.sin(time * 0.55 + i * 1.6) * 45;
          const xTop = width * (0.14 + i * 0.24) + sway;
          const grad = ctx.createLinearGradient(xTop, 0, xTop + 60, height * 0.85);
          grad.addColorStop(0, 'rgba(103, 232, 249, 0.11)');
          grad.addColorStop(0.6, 'rgba(34, 211, 238, 0.03)');
          grad.addColorStop(1, 'rgba(34, 211, 238, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.moveTo(xTop - 36, 0);
          ctx.lineTo(xTop + 54, 0);
          ctx.lineTo(xTop + 170, height * 0.9);
          ctx.lineTo(xTop - 75, height * 0.9);
          ctx.closePath();
          ctx.fill();
        }
      }

      // 4. Spiral Galaxy core & arms
      if (backgroundStyle === 'galaxy') {
        const cx = width * 0.52;
        const cy = height * 0.48;
        const coreR = Math.min(width, height) * 0.2;
        const coreGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, coreR);
        coreGrad.addColorStop(0, 'rgba(255, 251, 235, 0.34)');
        coreGrad.addColorStop(0.24, 'rgba(196, 181, 253, 0.22)');
        coreGrad.addColorStop(0.58, 'rgba(79, 70, 229, 0.09)');
        coreGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = coreGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, coreR, 0, Math.PI * 2);
        ctx.fill();

        const tiltY = 0.58;
        const rotOffset = -0.34;
        const cosR = Math.cos(rotOffset);
        const sinR = Math.sin(rotOffset);

        for (const d of galaxyDots) {
          if (animate) d.angle += d.speed * dt;
          const lx = Math.cos(d.angle) * d.radius;
          const ly = Math.sin(d.angle) * d.radius * tiltY;
          const x = cx + lx * cosR - ly * sinR;
          const y = cy + lx * sinR + ly * cosR;
          if (x < -10 || x > width + 10 || y < -10 || y > height + 10) continue;
          const [r, g, b] = d.rgb;
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${d.alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, y, d.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 5. Crisp parallax stars
      for (const s of stars) {
        if (animate) {
          s.phase += s.twinkleSpeed * dt;
          s.x += s.vx * dt;
          s.y += s.vy * dt;
          if (s.x < -8) s.x = width + 8;
          else if (s.x > width + 8) s.x = -8;
          if (s.y < -8) s.y = height + 8;
          else if (s.y > height + 8) s.y = -8;
        }
        const twinkle = 0.58 + 0.42 * Math.sin(s.phase);
        const alpha = s.alpha * twinkle;
        const [r, g, b] = s.rgb;

        if (s.size > 1.35 || backgroundStyle === 'deep-ocean') {
          const halo = s.size * (backgroundStyle === 'deep-ocean' ? 4.2 : 3.2);
          const gGrad = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, halo);
          gGrad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${(alpha * 0.55).toFixed(3)})`);
          gGrad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
          ctx.fillStyle = gGrad;
          ctx.beginPath();
          ctx.arc(s.x, s.y, halo, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${Math.min(0.95, alpha).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // 6. Retro Synth Horizon Grid
      if (backgroundStyle === 'synth-grid') {
        const horizonY = height * 0.62;
        const sunX = width * 0.5;
        const sunR = Math.min(width, height) * 0.16;

        const sunGrad = ctx.createLinearGradient(sunX, horizonY - sunR, sunX, horizonY + sunR * 0.25);
        sunGrad.addColorStop(0, 'rgba(253, 224, 71, 0.72)');
        sunGrad.addColorStop(0.55, 'rgba(244, 114, 182, 0.56)');
        sunGrad.addColorStop(1, 'rgba(190, 24, 93, 0.12)');
        ctx.fillStyle = sunGrad;
        ctx.beginPath();
        ctx.arc(sunX, horizonY, sunR, Math.PI, Math.PI * 2);
        ctx.fill();

        ctx.save();
        ctx.strokeStyle = 'rgba(244, 114, 182, 0.28)';
        ctx.lineWidth = 1;
        const gridBottom = height + 4;
        const center = width * 0.5;
        const vLines = 18;
        for (let i = -vLines; i <= vLines; i++) {
          const bottomX = center + i * (width / 12);
          ctx.beginPath();
          ctx.moveTo(center + i * 14, horizonY);
          ctx.lineTo(bottomX, gridBottom);
          ctx.stroke();
        }
        const scroll = (time * 0.65) % 1;
        for (let i = 0; i < 12; i++) {
          const t = (i + scroll) / 12;
          const y = horizonY + Math.pow(t, 2.2) * (gridBottom - horizonY);
          ctx.strokeStyle = `rgba(34, 211, 238, ${(0.08 + t * 0.28).toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(width, y);
          ctx.stroke();
        }
        ctx.restore();
      }

      // 7. Shooting stars / meteors
      if (animate && shootingStarsEnabled && backgroundStyle !== 'deep-ocean') {
        const chance = backgroundStyle === 'meteor-shower' ? 0.055 : 0.008;
        if (meteors.length < (backgroundStyle === 'meteor-shower' ? 7 : 3) && Math.random() < chance * speed) {
          spawnMeteor();
        }
      }

      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        if (animate) {
          m.life += dt;
          m.x += m.vx * dt;
          m.y += m.vy * dt;
        }
        const progress = m.life / m.maxLife;
        if (progress >= 1) {
          meteors.splice(i, 1);
          continue;
        }
        const fade = progress < 0.2 ? progress / 0.2 : Math.max(0, 1 - (progress - 0.2) / 0.8);
        const norm = Math.hypot(m.vx, m.vy) || 1;
        const tx = m.x - (m.vx / norm) * m.length;
        const ty = m.y - (m.vy / norm) * m.length;
        const [r, g, b] = m.rgb;

        const grad = ctx.createLinearGradient(m.x, m.y, tx, ty);
        grad.addColorStop(0, `rgba(255, 255, 255, ${(fade * 0.92).toFixed(3)})`);
        grad.addColorStop(0.28, `rgba(${r}, ${g}, ${b}, ${(fade * 0.65).toFixed(3)})`);
        grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

        ctx.strokeStyle = grad;
        ctx.lineWidth = backgroundStyle === 'meteor-shower' ? 2 : 1.75;
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(tx, ty);
        ctx.stroke();

        ctx.fillStyle = `rgba(255, 255, 255, ${(fade * 0.95).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(m.x, m.y, 1.9, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const stopLoop = () => {
      if (animId !== null) {
        cancelAnimationFrame(animId);
        animId = null;
      }
    };

    let last = performance.now();
    const tick = (now: number) => {
      const elapsed = Math.min(48, Math.max(4, now - last));
      last = now;
      draw(elapsed / 16.667, true);
      animId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      stopLoop();
      if (document.hidden) return;
      if (reduceMotion) {
        draw(1, false);
        return;
      }
      last = performance.now();
      animId = requestAnimationFrame(tick);
    };

    const onVisibility = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };
    const onMotionChange = (e: MediaQueryListEvent) => {
      reduceMotion = e.matches || !animationsEnabled;
      startLoop();
    };

    document.addEventListener('visibilitychange', onVisibility);
    motionQuery.addEventListener('change', onMotionChange);
    startLoop();

    return () => {
      stopLoop();
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', onVisibility);
      motionQuery.removeEventListener('change', onMotionChange);
    };
  }, [
    speedMultiplier,
    densityMultiplier,
    shootingStarsEnabled,
    customStarColors,
    backgroundStyle,
    animationsEnabled,
    paused,
    primaryColor,
    secondaryColor
  ]);

  if (paused) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background: getBackdropGradient(backgroundStyle, primaryColor, secondaryColor)
        }}
      />
      {backgroundStyle !== 'minimal' && (
        <canvas ref={canvasRef} className="w-full h-full block" />
      )}
    </div>
  );
};
