import { useEffect, useRef } from "react";

function StarCursor() {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: -999, y: -999 });
  const trailRef = useRef([]);
  const rafRef = useRef(null);
  const lastEmitRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    // Resize handler
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Mouse move — record position + spawn trail particles
    const onMove = (e) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;

      // Spawn a trail particle (throttled to avoid over-fill)
      const now = performance.now();
      if (now - lastEmitRef.current < 16) return; // ~60fps cap
      lastEmitRef.current = now;

      // Random sparkle burst — 1–3 particles per move
      const burst = 1 + Math.floor(Math.random() * 3);
      for (let i = 0; i < burst; i++) {
        trailRef.current.push({
          x: e.clientX + (Math.random() - 0.5) * 8,
          y: e.clientY + (Math.random() - 0.5) * 8,
          vx: (Math.random() - 0.5) * 0.6,
          vy: (Math.random() - 0.5) * 0.6 + 0.2, // slight downward drift
          life: 1,
          decay: 0.015 + Math.random() * 0.02,
          size: 1 + Math.random() * 2.5,
          hue: Math.random() < 0.7 ? 0 : 220, // 0 = white, 220 = blue
        });
      }
    };

    // Touch support
    const onTouch = (e) => {
      const t = e.touches[0];
      if (t) onMove({ clientX: t.clientX, clientY: t.clientY });
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("touchmove", onTouch);

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const { x, y } = mouseRef.current;

      // ── Draw main star cursor ──
      if (x > 0 && y > 0) {
        // Outer glow
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, 24);
        gradient.addColorStop(0, "rgba(237, 223, 224, 0.9)");
        gradient.addColorStop(0.4, "rgba(237, 223, 224, 0.3)");
        gradient.addColorStop(1, "rgba(237, 223, 224, 0)");
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(x, y, 24, 0, Math.PI * 2);
        ctx.fill();

        // Cross-flare (4-point star)
        ctx.strokeStyle = "rgba(255, 255, 255, 0.85)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        // Vertical flare
        ctx.moveTo(x, y - 10);
        ctx.lineTo(x, y + 10);
        // Horizontal flare
        ctx.moveTo(x - 10, y);
        ctx.lineTo(x + 10, y);
        ctx.stroke();

        // Diagonal soft flares
        ctx.strokeStyle = "rgba(255, 255, 255, 0.4)";
        ctx.beginPath();
        ctx.moveTo(x - 6, y - 6);
        ctx.lineTo(x + 6, y + 6);
        ctx.moveTo(x - 6, y + 6);
        ctx.lineTo(x + 6, y - 6);
        ctx.stroke();

        // Bright core
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(x, y, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // ── Draw + update trail particles ──
      trailRef.current = trailRef.current.filter((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.02; // gravity
        p.life -= p.decay;
        if (p.life <= 0) return false;

        const alpha = Math.max(0, p.life);
        const color =
          p.hue === 220
            ? `rgba(180, 200, 255, ${alpha})`
            : `rgba(255, 255, 255, ${alpha})`;

        // Glow
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 4);
        g.addColorStop(0, color);
        g.addColorStop(1, "rgba(255,255,255,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 4, 0, Math.PI * 2);
        ctx.fill();

        // Core dot
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        return true;
      });

      rafRef.current = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("touchmove", onTouch);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[9999]"
      style={{ mixBlendMode: "screen" }}
    />
  );
}

export default StarCursor;