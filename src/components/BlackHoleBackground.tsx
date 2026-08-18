import React, { useEffect, useRef } from 'react';

export const BlackHoleBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Singularity center position (top right offset for dynamic background composition)
    let time = 0;

    // Accretion disk spiraling particles
    const numAccretionParticles = 140;
    const accretionParticles = Array.from({ length: numAccretionParticles }, () => {
      const radius = Math.random() * 320 + 80;
      const angle = Math.random() * Math.PI * 2;
      const speed = (0.003 + Math.random() * 0.008) * (180 / radius);
      return {
        radius,
        angle,
        speed,
        size: Math.random() * 2.2 + 0.6,
        color: Math.random() > 0.6 ? '#8b5cf6' : Math.random() > 0.3 ? '#06b6d4' : '#ec4899',
        alpha: Math.random() * 0.8 + 0.2,
      };
    });

    // Ambient floating starfield particles
    const numStars = 90;
    const stars = Array.from({ length: numStars }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: Math.random() * 1.5 + 0.3,
      speedX: (Math.random() - 0.5) * 0.3,
      speedY: (Math.random() - 0.5) * 0.3,
      alpha: Math.random() * 0.7 + 0.2,
    }));

    const render = () => {
      time += 0.015;
      ctx.fillStyle = '#02040a';
      ctx.fillRect(0, 0, width, height);

      const bhX = width * 0.78;
      const bhY = height * 0.35;
      const holeRadius = 65 + Math.sin(time * 2) * 3;

      // 1. Outer Accretion Aura Glow
      const auraGrad = ctx.createRadialGradient(bhX, bhY, holeRadius * 0.8, bhX, bhY, holeRadius * 6);
      auraGrad.addColorStop(0, 'rgba(139, 92, 246, 0.4)');
      auraGrad.addColorStop(0.2, 'rgba(6, 182, 212, 0.25)');
      auraGrad.addColorStop(0.5, 'rgba(236, 72, 153, 0.12)');
      auraGrad.addColorStop(0.8, 'rgba(124, 58, 237, 0.04)');
      auraGrad.addColorStop(1, 'rgba(2, 4, 10, 0)');

      ctx.fillStyle = auraGrad;
      ctx.beginPath();
      ctx.arc(bhX, bhY, holeRadius * 6, 0, Math.PI * 2);
      ctx.fill();

      // 2. Swirling Accretion Disk Particles
      accretionParticles.forEach((p) => {
        p.angle += p.speed;
        p.radius -= 0.08;
        if (p.radius < holeRadius * 0.9) {
          p.radius = Math.random() * 320 + 120;
        }

        // Elliptical tilted orbit for realistic 3D accretion disk perspective
        const x = bhX + Math.cos(p.angle) * p.radius * 1.4;
        const y = bhY + Math.sin(p.angle) * (p.radius * 0.5);

        ctx.beginPath();
        ctx.arc(x, y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha * (p.radius / 340);
        ctx.shadowBlur = 10;
        ctx.shadowColor = p.color;
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.shadowBlur = 0;
      });

      // 3. Photon Ring & Event Horizon Core
      const ringGrad = ctx.createRadialGradient(bhX, bhY, holeRadius * 0.9, bhX, bhY, holeRadius * 1.25);
      ringGrad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
      ringGrad.addColorStop(0.3, 'rgba(139, 92, 246, 0.9)');
      ringGrad.addColorStop(0.7, 'rgba(6, 182, 212, 0.6)');
      ringGrad.addColorStop(1, 'rgba(2, 4, 10, 0)');

      ctx.fillStyle = ringGrad;
      ctx.beginPath();
      ctx.arc(bhX, bhY, holeRadius * 1.25, 0, Math.PI * 2);
      ctx.fill();

      // Central Black Hole Void Core
      ctx.fillStyle = '#000000';
      ctx.beginPath();
      ctx.arc(bhX, bhY, holeRadius, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(139, 92, 246, 0.6)';
      ctx.lineWidth = 2;
      ctx.stroke();

      // 4. Background Starfield
      stars.forEach((s) => {
        s.x += s.speedX;
        s.y += s.speedY;

        if (s.x < 0) s.x = width;
        if (s.x > width) s.x = 0;
        if (s.y < 0) s.y = height;
        if (s.y > height) s.y = 0;

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.globalAlpha = s.alpha * (0.6 + Math.sin(time + s.x) * 0.4);
        ctx.fill();
        ctx.globalAlpha = 1;
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-90 transition-opacity duration-500"
    />
  );
};
