/* ==========================================================================
   PARTICLES.JS — Friendship Particle System (Ambient Glowing Web & Confetti)
   ===========================================================================
   1. Ambient: Glowing multi-color particles with connecting friendship node lines
   2. Confetti: Explosive celebration bursts with stars, hearts & rectangles
   ========================================================================== */

const ParticleSystem = (() => {
  // ─── Ambient Particle Web ───────────────────────────────────────────
  const ambient = {
    canvas: null,
    ctx: null,
    particles: [],
    animationId: null,
    isRunning: false,
    colors: [],
    mouseX: -1000,
    mouseY: -1000,

    init() {
      this.canvas = document.getElementById('ambient-canvas');
      if (!this.canvas) return;
      this.ctx = this.canvas.getContext('2d');
      this.resize();
      window.addEventListener('resize', () => this.resize());

      document.addEventListener('mousemove', (e) => {
        this.mouseX = e.clientX;
        this.mouseY = e.clientY;
      });
    },

    resize() {
      if (!this.canvas) return;
      this.canvas.width = window.innerWidth;
      this.canvas.height = window.innerHeight;
    },

    startWithColor(r, g, b) {
      this.colors = [
        { r, g, b },                              // Golden Amber accent
        { r: 251, g: 133, b: 0 },               // Sunset Coral
        { r: 247, g: 37, b: 133 },               // Rose Glow
        { r: 114, g: 9, b: 183 },                // Violet
        { r: 76, g: 201, b: 240 },               // Cyan
      ];

      this.createParticles();
      this.isRunning = true;
      this.animate();
    },

    createParticles() {
      const count = Math.min(85, Math.max(45, Math.floor(window.innerWidth / 16)));
      this.particles = [];

      for (let i = 0; i < count; i++) {
        const color = this.colors[Math.floor(Math.random() * this.colors.length)];
        this.particles.push({
          x: Math.random() * this.canvas.width,
          y: Math.random() * this.canvas.height,
          radius: Math.random() * 2.8 + 0.6,
          color,
          opacity: Math.random() * 0.5 + 0.15,
          vx: (Math.random() - 0.5) * 0.45,
          vy: (Math.random() - 0.5) * 0.35 - 0.08,
          pulseSpeed: Math.random() * 0.008 + 0.003,
          pulseOffset: Math.random() * Math.PI * 2,
        });
      }
    },

    animate() {
      if (!this.isRunning || !this.ctx) return;

      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      const time = Date.now() * 0.001;
      const w = this.canvas.width;
      const h = this.canvas.height;

      // Draw connecting node lines (representing friendship bonds)
      for (let i = 0; i < this.particles.length; i++) {
        for (let j = i + 1; j < this.particles.length; j++) {
          const dx = this.particles[i].x - this.particles[j].x;
          const dy = this.particles[i].y - this.particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 125) {
            const alpha = (1 - dist / 125) * 0.08;
            this.ctx.beginPath();
            this.ctx.moveTo(this.particles[i].x, this.particles[i].y);
            this.ctx.lineTo(this.particles[j].x, this.particles[j].y);
            this.ctx.strokeStyle = `rgba(${this.colors[0].r}, ${this.colors[0].g}, ${this.colors[0].b}, ${alpha})`;
            this.ctx.lineWidth = 0.6;
            this.ctx.stroke();
          }
        }
      }

      // Draw glowing particles
      this.particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -20) p.x = w + 20;
        if (p.x > w + 20) p.x = -20;
        if (p.y < -20) p.y = h + 20;
        if (p.y > h + 20) p.y = -20;

        const pulse = Math.sin(time * p.pulseSpeed * 60 + p.pulseOffset) * 0.5 + 0.5;
        const alpha = p.opacity * (0.4 + pulse * 0.6);

        const mdx = p.x - this.mouseX;
        const mdy = p.y - this.mouseY;
        const mDist = Math.sqrt(mdx * mdx + mdy * mdy);
        const mouseGlow = mDist < 200 ? (1 - mDist / 200) * 0.55 : 0;

        const finalAlpha = Math.min(1, alpha + mouseGlow);
        const finalRadius = p.radius + mouseGlow * 2;

        const gradient = this.ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, finalRadius * 3.5);
        gradient.addColorStop(0, `rgba(${p.color.r}, ${p.color.g}, ${p.color.b}, ${finalAlpha})`);
        gradient.addColorStop(0.5, `rgba(${p.color.r}, ${p.color.g}, ${p.color.b}, ${finalAlpha * 0.35})`);
        gradient.addColorStop(1, `rgba(${p.color.r}, ${p.color.g}, ${p.color.b}, 0)`);

        this.ctx.beginPath();
        this.ctx.arc(p.x, p.y, finalRadius * 3.5, 0, Math.PI * 2);
        this.ctx.fillStyle = gradient;
        this.ctx.fill();

        this.ctx.beginPath();
        this.ctx.arc(p.x, p.y, finalRadius * 0.7, 0, Math.PI * 2);
        this.ctx.fillStyle = `rgba(${Math.min(255, p.color.r + 60)}, ${Math.min(255, p.color.g + 60)}, ${Math.min(255, p.color.b + 60)}, ${finalAlpha * 0.9})`;
        this.ctx.fill();
      });

      this.animationId = requestAnimationFrame(() => this.animate());
    }
  };

  // ─── Confetti Cannon ────────────────────────────────────────────────
  const confetti = {
    canvas: null,
    ctx: null,
    particles: [],
    animationId: null,
    isRunning: false,

    init() {
      this.canvas = document.getElementById('confetti-canvas');
      if (!this.canvas) return;
      this.ctx = this.canvas.getContext('2d');
      this.resize();
      window.addEventListener('resize', () => this.resize());
    },

    resize() {
      if (!this.canvas) return;
      this.canvas.width = window.innerWidth;
      this.canvas.height = window.innerHeight;
    },

    burst(originX, originY, count = 220) {
      const colors = [
        '#FFB703', '#FB8500', '#F72585', '#7209B7',
        '#4CC9F0', '#FFD93D', '#6BCB77', '#f5f2ec',
        '#4ecdc4', '#ff70a6', '#ff9770'
      ];

      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const velocity = Math.random() * 15 + 4;
        const size = Math.random() * 10 + 3;

        this.particles.push({
          x: originX,
          y: originY,
          vx: Math.cos(angle) * velocity,
          vy: Math.sin(angle) * velocity - 5,
          width: size,
          height: size * (Math.random() * 0.6 + 0.4),
          color: colors[Math.floor(Math.random() * colors.length)],
          rotation: Math.random() * 360,
          rotationSpeed: (Math.random() - 0.5) * 14,
          gravity: 0.11 + Math.random() * 0.08,
          drag: 0.98 + Math.random() * 0.015,
          opacity: 1,
          fadeSpeed: 0.004 + Math.random() * 0.006,
          shape: Math.random() > 0.4 ? 'rect' : 'circle',
        });
      }

      if (!this.isRunning) {
        this.isRunning = true;
        this.animate();
      }
    },

    animate() {
      if (!this.isRunning || !this.ctx) return;

      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      this.particles = this.particles.filter(p => p.opacity > 0.01);

      if (this.particles.length === 0) {
        this.isRunning = false;
        return;
      }

      this.particles.forEach(p => {
        p.vx *= p.drag;
        p.vy *= p.drag;
        p.vy += p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.rotationSpeed;
        p.opacity -= p.fadeSpeed;

        this.ctx.save();
        this.ctx.translate(p.x, p.y);
        this.ctx.rotate((p.rotation * Math.PI) / 180);
        this.ctx.globalAlpha = Math.max(0, p.opacity);
        this.ctx.fillStyle = p.color;
        this.ctx.shadowColor = p.color;
        this.ctx.shadowBlur = 6;

        if (p.shape === 'rect') {
          this.ctx.fillRect(-p.width / 2, -p.height / 2, p.width, p.height);
        } else {
          this.ctx.beginPath();
          this.ctx.arc(0, 0, p.width / 2, 0, Math.PI * 2);
          this.ctx.fill();
        }

        this.ctx.restore();
      });

      this.animationId = requestAnimationFrame(() => this.animate());
    }
  };

  return {
    initAmbient: () => ambient.init(),
    initConfetti: () => confetti.init(),
    setAmbientColor: (r, g, b) => {
      ambient.init();
      ambient.startWithColor(r, g, b);
    },
    confettiBurst: (x, y, count) => confetti.burst(x, y, count),
  };
})();
