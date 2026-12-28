import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

/* ========================================
   SECTION TITLE START
======================================== */
const SectionTitle = ({
  title,
  shadowText,
  subtitle,
  showDivider = true,
  delay = 0.3,
  duration = 0.7,
  stagger = 0.045,
  triggerOffset = "top 85%",
  className = "",
  titleClassName = "",
  shadowClassName = "",
}) => {
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const wrapperRef = useRef(null);
  const canvasRef = useRef(null);

  // GSAP Entrance animation
  useEffect(() => {
    const heading = titleRef.current;
    if (!heading) return;

    // Set initial animated properties on the heading itself
    gsap.set(heading, {
      opacity: 0,
      y: 30,
      scale: 0.95,
      filter: "blur(4px)",
    });

    // Create ScrollTrigger timeline
    const anim = gsap.timeline({
      delay: delay,
      scrollTrigger: {
        trigger: heading,
        start: triggerOffset,
        toggleActions: "play none none none",
      },
    });

    anim.to(heading, {
      opacity: 1,
      y: 0,
      scale: 1,
      filter: "blur(0px)",
      duration: duration,
      ease: "power3.out",
    });

    return () => {
      // Kill ScrollTrigger instances on component unmount
      if (anim.scrollTrigger) anim.scrollTrigger.kill();
      anim.kill();
    };
  }, [title, delay, duration, triggerOffset]);

  // DeepSeek Canvas outline tracing animation
  useEffect(() => {
    const canvas = canvasRef.current;
    const heading = titleRef.current;
    const wrapper = wrapperRef.current;
    if (!canvas || !heading || !wrapper) return;

    const ctx = canvas.getContext("2d");
    let W = 0, H = 0, dpr = 1;
    let fontSize = 0;
    let fontFamily = "'Playfair Display', Georgia, serif";

    let outlinePoints = [];
    let particleProgress = 0;
    const PARTICLE_SPEED = 0.0018;
    const PARTICLE_SIZE = 3.5;
    const GLOW_RADIUS = 12;

    let strokeOffset = 0;
    const STROKE_SPEED = 0.012;
    const STROKE_DASH_LENGTH = 120;
    const STROKE_GAP = 60;

    let sweepProgress = 0;
    const SWEEP_SPEED = 0.0035;

    let sparkles = [];
    const initSparkles = () => {
      sparkles = [];
      for (let i = 0; i < 18; i++) {
        sparkles.push({
          x: Math.random(),
          y: Math.random(),
          size: 0.5 + Math.random() * 1.5,
          speed: 0.005 + Math.random() * 0.02,
          phase: Math.random() * Math.PI * 2,
          alpha: 0.2 + Math.random() * 0.5,
        });
      }
    };
    initSparkles();

    const measure = () => {
      const rect = wrapper.getBoundingClientRect();
      dpr = window.devicePixelRatio || 1;
      W = rect.width;
      H = rect.height;
      if (W === 0 || H === 0) return;

      canvas.width = W * dpr;
      canvas.height = H * dpr;
      canvas.style.width = W + "px";
      canvas.style.height = H + "px";
      ctx.scale(dpr, dpr);

      const style = window.getComputedStyle(heading);
      fontSize = parseFloat(style.fontSize);
      fontFamily = style.fontFamily || "'Playfair Display', Georgia, serif";
      rebuildOutline();
    };

    const rebuildOutline = () => {
      if (W < 10 || H < 10 || fontSize < 10) return;
      const scale = 1;
      const cw = Math.ceil(W * scale);
      const ch = Math.ceil(H * scale);
      const tempCanvas = document.createElement("canvas");
      tempCanvas.width = cw;
      tempCanvas.height = ch;
      const tCtx = tempCanvas.getContext("2d");
      tCtx.fillStyle = "#000";
      tCtx.fillRect(0, 0, cw, ch);
      tCtx.textAlign = "center";
      tCtx.textBaseline = "middle";
      tCtx.font = `${fontSize * scale}px ${fontFamily}`;
      tCtx.fillStyle = "#fff";
      tCtx.fillText(title, cw / 2, ch / 2);

      const imageData = tCtx.getImageData(0, 0, cw, ch);
      const data = imageData.data;
      const width = cw, height = ch;
      const edges = [];
      const threshold = 128;

      for (let y = 1; y < height - 1; y++) {
        for (let x = 1; x < width - 1; x++) {
          const idx = (y * width + x) * 4;
          if (data[idx] > threshold) {
            let isEdge = false;
            for (let dy = -1; dy <= 1; dy++) {
              for (let dx = -1; dx <= 1; dx++) {
                if (dx === 0 && dy === 0) continue;
                const ni = ((y + dy) * width + (x + dx)) * 4;
                if (data[ni] < threshold) {
                  isEdge = true;
                  break;
                }
              }
              if (isEdge) break;
            }
            if (isEdge) edges.push({ x: x / scale, y: y / scale });
          }
        }
      }

      if (edges.length < 20) {
        outlinePoints = [];
        return;
      }

      const sorted = [];
      const visited = new Uint8Array(edges.length);
      let current = 0;
      let startIdx = 0,
        minDist = Infinity;
      for (let i = 0; i < edges.length; i++) {
        const d = edges[i].x + edges[i].y * 0.1;
        if (d < minDist) {
          minDist = d;
          startIdx = i;
        }
      }
      sorted.push({ x: edges[startIdx].x, y: edges[startIdx].y });
      visited[startIdx] = 1;
      current = startIdx;
      const maxPoints = 800;
      let iterations = 0;
      while (sorted.length < maxPoints && iterations < edges.length * 2) {
        iterations++;
        let nearest = -1,
          nearDist = Infinity;
        const cx = edges[current].x,
          cy = edges[current].y;
        for (let i = 0; i < edges.length; i++) {
          if (visited[i]) continue;
          const dx = edges[i].x - cx,
            dy = edges[i].y - cy;
          const d = dx * dx + dy * dy;
          if (d < nearDist) {
            nearDist = d;
            nearest = i;
          }
        }
        if (nearest === -1 || nearDist > 200) break;
        sorted.push({ x: edges[nearest].x, y: edges[nearest].y });
        visited[nearest] = 1;
        current = nearest;
      }

      if (sorted.length > 10) {
        const smoothed = [];
        const windowSize = 3;
        for (let i = 0; i < sorted.length; i++) {
          let sx = 0,
            sy = 0,
            count = 0;
          for (let j = -windowSize; j <= windowSize; j++) {
            const idx = (i + j + sorted.length) % sorted.length;
            sx += sorted[idx].x;
            sy += sorted[idx].y;
            count++;
          }
          smoothed.push({ x: sx / count, y: sy / count });
        }
        outlinePoints = smoothed;
      } else {
        outlinePoints = sorted;
      }

      if (outlinePoints.length < 20) {
        outlinePoints = [];
        const cx = W / 2,
          cy = H / 2;
        const rx = W * 0.38,
          ry = H * 0.35;
        for (let i = 0; i < 60; i++) {
          const a = (i / 60) * Math.PI * 2;
          outlinePoints.push({ x: cx + Math.cos(a) * rx, y: cy + Math.sin(a) * ry });
        }
      }
    };

    const drawFallback = () => {
      const cx = W / 2,
        cy = H / 2;
      const rx = W * 0.38,
        ry = H * 0.35;
      const grad = ctx.createLinearGradient(0, 0, W, H);
      grad.addColorStop(0, "#b8860b");
      grad.addColorStop(0.5, "#f5e08a");
      grad.addColorStop(1, "#b8860b");
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      ctx.strokeStyle = grad;
      ctx.lineWidth = 2;
      ctx.setLineDash([40, 30]);
      ctx.lineDashOffset = -strokeOffset * 70;
      ctx.stroke();
      ctx.setLineDash([]);
      const angle = particleProgress * Math.PI * 2;
      const px = cx + Math.cos(angle) * rx,
        py = cy + Math.sin(angle) * ry;
      const grd = ctx.createRadialGradient(px, py, 0, px, py, GLOW_RADIUS);
      grd.addColorStop(0, "rgba(255, 215, 100, 1)");
      grd.addColorStop(0.3, "rgba(212, 175, 55, 0.5)");
      grd.addColorStop(1, "rgba(212, 175, 55, 0)");
      ctx.beginPath();
      ctx.arc(px, py, GLOW_RADIUS, 0, Math.PI * 2);
      ctx.fillStyle = grd;
      ctx.fill();
      ctx.shadowColor = "rgba(255, 215, 100, 0.6)";
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.arc(px, py, PARTICLE_SIZE, 0, Math.PI * 2);
      ctx.fillStyle = "#fff8e0";
      ctx.fill();
      ctx.shadowBlur = 0;
    };

    const drawSweep = (pts) => {
      if (pts.length < 4) return;
      const x1 = -W * 0.2 + sweepProgress * W * 1.4;
      const y1 = -H * 0.2 + sweepProgress * H * 1.4;
      const x2 = x1 + W * 0.6,
        y2 = y1 + H * 0.6;
      ctx.save();
      ctx.beginPath();
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.closePath();
      ctx.clip();
      const grad = ctx.createLinearGradient(x1, y1, x2, y2);
      grad.addColorStop(0, "rgba(255, 215, 100, 0)");
      grad.addColorStop(0.3, "rgba(255, 215, 100, 0.08)");
      grad.addColorStop(0.5, "rgba(255, 215, 100, 0.18)");
      grad.addColorStop(0.7, "rgba(255, 215, 100, 0.08)");
      grad.addColorStop(1, "rgba(255, 215, 100, 0)");
      const sw = Math.min(W, H) * 0.3;
      ctx.beginPath();
      ctx.moveTo(x1 - sw * 0.5, y1 - sw * 0.5);
      ctx.lineTo(x2 + sw * 0.5, y2 + sw * 0.5);
      ctx.lineTo(x2 - sw * 0.5, y2 - sw * 0.5);
      ctx.lineTo(x1 + sw * 0.5, y1 + sw * 0.5);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.restore();
    };

    const drawSparkles = (pts) => {
      if (pts.length < 4) return;
      const time = Date.now() / 1000;
      for (const s of sparkles) {
        const idx =
          Math.floor((s.x + time * s.speed * 0.1) * pts.length) % pts.length;
        const p = pts[idx];
        const angle = s.phase + time * 0.5;
        const offset = 6 + Math.sin(time * 0.7 + s.phase) * 4;
        const ox = Math.cos(angle) * offset,
          oy = Math.sin(angle) * offset;
        const alpha = s.alpha * (0.6 + 0.4 * Math.sin(time * s.speed * 3 + s.phase));
        const grd = ctx.createRadialGradient(
          p.x + ox,
          p.y + oy,
          0,
          p.x + ox,
          p.y + oy,
          s.size * 4
        );
        grd.addColorStop(0, `rgba(255, 215, 100, ${alpha * 0.8})`);
        grd.addColorStop(0.5, `rgba(212, 175, 55, ${alpha * 0.3})`);
        grd.addColorStop(1, "rgba(212, 175, 55, 0)");
        ctx.beginPath();
        ctx.arc(p.x + ox, p.y + oy, s.size * 4, 0, Math.PI * 2);
        ctx.fillStyle = grd;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(p.x + ox, p.y + oy, s.size * 0.4, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 240, ${alpha * 0.5})`;
        ctx.fill();
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      if (outlinePoints.length < 4) {
        drawFallback();
        return;
      }
      const pts = outlinePoints,
        total = pts.length;

      // gold stroke
      const grad = ctx.createLinearGradient(0, 0, W, H);
      grad.addColorStop(0.0, "#b8860b");
      grad.addColorStop(0.25, "#d4af37");
      grad.addColorStop(0.50, "#f5e08a");
      grad.addColorStop(0.75, "#d4af37");
      grad.addColorStop(1.0, "#b8860b");

      ctx.beginPath();
      for (let i = 0; i < total; i++) {
        const p = pts[i];
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.closePath();
      ctx.strokeStyle = grad;
      ctx.lineWidth = 2.2;
      ctx.setLineDash([STROKE_DASH_LENGTH, STROKE_GAP]);
      ctx.lineDashOffset = -strokeOffset * (STROKE_DASH_LENGTH + STROKE_GAP);
      ctx.stroke();
      ctx.setLineDash([]);

      // glow stroke
      ctx.beginPath();
      for (let i = 0; i < total; i++) {
        const p = pts[i];
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.closePath();
      ctx.strokeStyle = "rgba(212, 175, 55, 0.15)";
      ctx.lineWidth = 6;
      ctx.shadowColor = "rgba(212, 175, 55, 0.2)";
      ctx.shadowBlur = 20;
      ctx.stroke();
      ctx.shadowBlur = 0;

      // light sweep
      drawSweep(pts);

      // particle
      const idx = Math.floor(particleProgress * total) % total;
      const p = pts[idx];
      const grd = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, GLOW_RADIUS);
      grd.addColorStop(0, "rgba(255, 215, 100, 1)");
      grd.addColorStop(0.2, "rgba(255, 215, 100, 0.8)");
      grd.addColorStop(0.5, "rgba(212, 175, 55, 0.3)");
      grd.addColorStop(1, "rgba(212, 175, 55, 0)");
      ctx.beginPath();
      ctx.arc(p.x, p.y, GLOW_RADIUS, 0, Math.PI * 2);
      ctx.fillStyle = grd;
      ctx.fill();

      ctx.shadowColor = "rgba(255, 215, 100, 0.8)";
      ctx.shadowBlur = 16;
      ctx.beginPath();
      ctx.arc(p.x, p.y, PARTICLE_SIZE, 0, Math.PI * 2);
      ctx.fillStyle = "#fff8e0";
      ctx.fill();
      ctx.shadowBlur = 8;
      ctx.beginPath();
      ctx.arc(p.x, p.y, PARTICLE_SIZE * 0.5, 0, Math.PI * 2);
      ctx.fillStyle = "#fff";
      ctx.fill();
      ctx.shadowBlur = 0;

      // trail
      for (let t = 1; t <= 6; t++) {
        const trailIdx = (idx - t * 3 + total) % total;
        const tp = pts[trailIdx];
        const alpha = 1 - t / 7;
        const size = PARTICLE_SIZE * (1 - t / 8) * 0.6;
        ctx.beginPath();
        ctx.arc(tp.x, tp.y, size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 215, 100, ${alpha * 0.3})`;
        ctx.fill();
      }

      drawSparkles(pts);
    };

    let lastTime = 0;
    let animFrameId = null;

    const animate = (time) => {
      const dt = lastTime ? Math.min((time - lastTime) / 16, 3) : 1;
      lastTime = time;
      strokeOffset = (strokeOffset + STROKE_SPEED * dt) % 1;
      particleProgress = (particleProgress + PARTICLE_SPEED * dt) % 1;
      sweepProgress = (sweepProgress + SWEEP_SPEED * dt) % 1;
      draw();
      animFrameId = requestAnimationFrame(animate);
    };

    const handleRebuild = () => {
      measure();
    };

    measure();
    animFrameId = requestAnimationFrame(animate);

    const resizeObserver = new ResizeObserver(handleRebuild);
    resizeObserver.observe(wrapper);

    const handleResize = () => {
      measure();
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animFrameId);
      resizeObserver.disconnect();
      window.removeEventListener("resize", handleResize);
    };
  }, [title]);

  return (
    <div className={`premium-title-section ${className}`} ref={containerRef}>
      {/* Background radial gold glow */}
      <div className="ambient-glow"></div>

      {/* Main Title letters wrapper */}
      <div className="main-title-wrapper" ref={wrapperRef}>
        <h2 className={`main-title gold-heading ${titleClassName}`} ref={titleRef}>
          {title}
        </h2>
        <canvas ref={canvasRef} id="strokeCanvas"></canvas>

        {/* Text shadow backing */}
        <div className={`main-title-shadow ${shadowClassName}`}>
          {shadowText || title}
        </div>
      </div>

      {/* Optional luxury subtitle */}
      {subtitle && (
        <span className="sub-title">
          ✦ {subtitle} ✦
        </span>
      )}

      {/* Optional gold divider */}
      {showDivider && (
        <div className="title-divider">
          <span className="line"></span>
          <span className="diamond">◆</span>
          <span className="line"></span>
        </div>
      )}
    </div>
  );
};
/* ========================================
   SECTION TITLE END
======================================== */

export default SectionTitle;
