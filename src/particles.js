/**
 * Sistema de partículas de nieve
 * Inspirado en las técnicas de capas, tamaños y trayectorias del script de referencia.
 * Semilla fija para reproducibilidad.
 */

export class SnowSystem {
  constructor(canvas, seed = 47) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.seed = seed;
    this.flakes = [];
    this.width = 0;
    this.height = 0;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    this._initRng(seed);
  }

  _initRng(seed) {
    // Mulberry32
    let s = seed >>> 0;
    this.rng = () => {
      s |= 0; s = (s + 0x6d2b79f5) | 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  resize(w, h) {
    this.width = w;
    this.height = h;
    this.canvas.width = w * this.dpr;
    this.canvas.height = h * this.dpr;
    this.canvas.style.width = w + "px";
    this.canvas.style.height = h + "px";
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this._spawn();
  }

  _spawn() {
    const count = this.reduced ? 40 : Math.min(180, Math.floor((this.width * this.height) / 9000));
    this.flakes = [];
    for (let i = 0; i < count; i++) {
      const depth = this.rng(); // 0 = lejos, 1 = cerca
      this.flakes.push({
        x: this.rng() * this.width,
        y: this.rng() * this.height,
        r: 0.6 + depth * 2.8 + this.rng() * 0.8,
        speed: 0.15 + depth * 1.1 + this.rng() * 0.3,
        drift: (this.rng() - 0.5) * 0.4 * (0.3 + depth),
        opacity: 0.15 + depth * 0.55,
        depth,
        phase: this.rng() * Math.PI * 2
      });
    }
  }

  update(dt, wind = 0) {
    if (this.reduced) return;
    for (const f of this.flakes) {
      f.y += f.speed * dt * 60;
      f.x += (f.drift + wind * (0.3 + f.depth * 0.7)) * dt * 60;
      f.phase += 0.02 * dt * 60;

      if (f.y > this.height + 10) {
        f.y = -10;
        f.x = this.rng() * this.width;
      }
      if (f.x < -20) f.x = this.width + 10;
      if (f.x > this.width + 20) f.x = -10;
    }
  }

  draw(ctx = this.ctx) {
    ctx.save();
    for (const f of this.flakes) {
      const wobble = Math.sin(f.phase) * 0.6 * f.depth;
      ctx.beginPath();
      ctx.arc(f.x + wobble, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(232, 240, 248, ${f.opacity})`;
      ctx.fill();
    }
    ctx.restore();
  }
}

/** Partículas de destello / embers suaves (para momentos clave) */
export class SparkSystem {
  constructor(seed = 91) {
    this.sparks = [];
    this.seed = seed;
    let s = seed >>> 0;
    this.rng = () => {
      s |= 0; s = (s + 0x6d2b79f5) | 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  burst(x, y, count = 24, color = [255, 200, 120]) {
    for (let i = 0; i < count; i++) {
      const angle = this.rng() * Math.PI * 2;
      const speed = 0.4 + this.rng() * 2.2;
      this.sparks.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.6,
        life: 1,
        decay: 0.008 + this.rng() * 0.012,
        r: 0.8 + this.rng() * 1.6,
        color
      });
    }
  }

  update(dt) {
    for (let i = this.sparks.length - 1; i >= 0; i--) {
      const p = this.sparks[i];
      p.x += p.vx * dt * 60;
      p.y += p.vy * dt * 60;
      p.vy += 0.015 * dt * 60;
      p.life -= p.decay * dt * 60;
      if (p.life <= 0) this.sparks.splice(i, 1);
    }
  }

  draw(ctx) {
    for (const p of this.sparks) {
      const a = Math.max(0, p.life);
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * a, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.color[0]},${p.color[1]},${p.color[2]},${a * 0.9})`;
      ctx.fill();
    }
  }
}
