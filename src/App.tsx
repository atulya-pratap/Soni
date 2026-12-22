import React, { useState, useEffect, useRef, useCallback } from 'react';
import * as THREE from 'three';
import {
  Crown,
  Sparkles,
  Volume2,
  VolumeX,
  Music,
  ChevronLeft,
  ChevronRight,
  X,
  Compass,
  RotateCcw,
  HelpCircle,
  Flower2,
  Move,
  Download,
  Play,
  Pause
} from 'lucide-react';

// ============================================================================
// DEFAULT ROYAL DATA — MEMORIES, PLAQUES & INITIAL PLACEHOLDER ARTWORK
// ============================================================================
const INITIAL_MEMORIES = [
  {
    id: 1,
    code: 'MEMORY 01',
    title: 'Your smile is contagious.',
    subtitle: 'Chapter I of the Royal Archives',
    caption: 'You have a way of making ordinary moments feel special.',
    date: 'The First Royal Chronicle',
    position: { x: -8.6, y: 4.5, z: 18, rotY: Math.PI / 2 },
    viewPos: { x: -3.2, y: 4.4, z: 18 },
    themeColors: ['#4a0e1e', '#d4af37', '#f8bbd0'],
    motif: 'sunrise',
    imageUrl: './photo1.jpg'
  },
  {
    id: 2,
    code: 'MEMORY 02',
    title: 'You are incredibly intelligent.',
    subtitle: 'Chapter II of the Royal Archives',
    caption: 'Never forget how brilliant that mind of yours is.',
    date: 'Golden Afternoon Echoes',
    position: { x: 8.6, y: 4.5, z: 12, rotY: -Math.PI / 2 },
    viewPos: { x: 3.2, y: 4.4, z: 12 },
    themeColors: ['#2c1810', '#e8b4bc', '#f3e5ab'],
    motif: 'stars',
    imageUrl: './photo2.jpg'
  },
  {
    id: 3,
    code: 'MEMORY 03',
    title: 'You are a whole princess.',
    subtitle: 'Chapter III of the Royal Archives',
    caption: 'A little sass, a lot of grace, and endless charm. 👑',
    date: 'The Sweetest Decree',
    position: { x: -8.6, y: 4.5, z: 4, rotY: Math.PI / 2 },
    viewPos: { x: -3.2, y: 4.4, z: 4 },
    themeColors: ['#3b0a18', '#f48fb1', '#fff8e7'],
    motif: 'beautiful',
    imageUrl: './photo3.jpg'
  },
  {
    id: 4,
    code: 'MEMORY 04',
    title: 'You are prettier than you realise.',
    subtitle: 'Chapter IV of the Royal Archives',
    caption:
      'And it’s not just about your appearance. "One thing I genuinely admire about you is your maturity. The way you understand things, handle situations and see beyond the obvious is something worth appreciating. You have a thoughtful side that makes you wiser than you probably give yourself credit for. Never lose that." 💗',
    date: 'Timeless Horizons',
    position: { x: 8.6, y: 4.5, z: -4, rotY: -Math.PI / 2 },
    viewPos: { x: 3.2, y: 4.4, z: -4 },
    themeColors: ['#4a1525', '#d4af37', '#fce4ec'],
    motif: 'palace',
    imageUrl: './photo4.jpg'
  },
  {
    id: 5,
    code: 'MEMORY 05',
    title: 'You are effortlessly charming.',
    subtitle: 'Chapter V of the Royal Archives',
    caption: 'You don’t even realise how lovely your presence is.',
    date: 'Forever & Always',
    position: { x: -8.6, y: 4.5, z: -12.5, rotY: Math.PI / 2 },
    viewPos: { x: -3.2, y: 4.4, z: -12.5 },
    themeColors: ['#2a0812', '#e6c65a', '#f8bbd0'],
    motif: 'crown',
    imageUrl: './photo5.jpg'
  }
];

const GARDEN_PLAQUES = [
  {
    id: 'plaque-1',
    title: 'FIRST ROYAL INSCRIPTION',
    quote: 'Your presence makes ordinary moments special.',
    subtext: 'Engraved in the Western Rose Arbor',
    position: { x: -3.8, y: 1.5, z: -49 },
    viewPos: { x: -1.2, y: 2.3, z: -46.5 }
  },
  {
    id: 'plaque-2',
    title: 'SECOND ROYAL INSCRIPTION',
    quote: 'Some people bring their own sunshine.',
    subtext: 'Engraved beside the Imperial Fountain',
    position: { x: 3.8, y: 1.5, z: -63 },
    viewPos: { x: 1.2, y: 2.3, z: -60.5 }
  },
  {
    id: 'plaque-3',
    title: 'THIRD ROYAL INSCRIPTION',
    quote: 'Every rose has its own story.',
    subtext: 'Engraved at the Sovereign Terrace',
    position: { x: -3.8, y: 1.5, z: -76 },
    viewPos: { x: -1.2, y: 2.3, z: -73.5 }
  }
];

const SCENE_WAYPOINTS = [
  {
    id: 'exterior',
    label: 'I. Palace Exterior',
    shortLabel: 'Exterior',
    pos: { x: 0, y: 3.6, z: 72 },
    lookAt: { x: 0, y: 7.5, z: 32 },
    description: 'The Grand Courtyard of The Disney Regency at golden sunset.'
  },
  {
    id: 'entrance',
    label: 'II. Grand Entrance',
    shortLabel: 'Doors',
    pos: { x: 0, y: 3.3, z: 44.5 },
    lookAt: { x: 0, y: 4.2, z: 35 },
    description: 'The ceremonial carved walnut doors of the palace.'
  },
  {
    id: 'gallery',
    label: 'III. Royal Gallery',
    shortLabel: 'Gallery',
    pos: { x: 0, y: 3.4, z: 26 },
    lookAt: { x: 0, y: 4.0, z: 0 },
    description: 'The grand colonnade illuminated by crystal chandeliers.'
  },
  {
    id: 'memories',
    label: 'IV. Memory Gallery',
    shortLabel: 'Memories',
    pos: { x: 0, y: 3.4, z: 12 },
    lookAt: { x: -8.6, y: 4.4, z: 11 },
    description: 'Five cherished royal frames holding personalized memories.'
  },
  {
    id: 'portrait',
    label: 'V. Portrait Hall',
    shortLabel: 'Portrait',
    pos: { x: 0, y: 3.4, z: -21.5 },
    lookAt: { x: 0, y: 4.8, z: -30 },
    description: 'The Sovereign Rotunda featuring Soni’s centerpiece portrait.'
  },
  {
    id: 'garden',
    label: 'VI. Rose Garden',
    shortLabel: 'Rose Garden',
    pos: { x: 0, y: 3.2, z: -45 },
    lookAt: { x: 0, y: 3.0, z: -68 },
    description: 'Sunlit rose arches, floating petals, and engraved golden plaques.'
  },
  {
    id: 'letter',
    label: 'VII. Royal Letter',
    shortLabel: 'Letter',
    pos: { x: 0, y: 2.9, z: -83.5 },
    lookAt: { x: 0, y: 1.9, z: -88.5 },
    description: 'An antique writing desk bearing a wax-sealed royal decree.'
  },
  {
    id: 'crown',
    label: 'VIII. Crown Ceremony',
    shortLabel: 'Crown',
    pos: { x: 0, y: 3.1, z: -96.5 },
    lookAt: { x: 0, y: 2.9, z: -102.5 },
    description: 'The Royal Pavilion where Princess Soni claims her birthday crown.'
  },
  {
    id: 'reveal',
    label: 'IX. Royal Reveal',
    shortLabel: 'Finale',
    pos: { x: 0, y: 19.5, z: -134 },
    lookAt: { x: 0, y: 12.5, z: 28 },
    description: 'The grand finale overlooking the palace and rose kingdom.'
  }
];

// ============================================================================
// WEB AUDIO API ORCHESTRAL & SOUND EFFECTS ENGINE (100% SELF-CONTAINED)
// ============================================================================
class RoyalAudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.musicGain = null;
    this.sfxGain = null;
    this.bgmAudio = null;
    this.isPlaying = false;
    this.isMuted = false;
    this.musicVolume = 0.55;
    this.sfxEnabled = true;
    this.loopTimer = null;
    this.fadeTimer = null;
    this.lastStepTime = 0;
  }

  init() {
    if (!this.bgmAudio) {
      this.bgmAudio = new Audio('./music.mp3');
      this.bgmAudio.loop = true;
      this.bgmAudio.volume = 0;
    }
    if (this.ctx) {
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      return;
    }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.musicGain = this.ctx.createGain();
    this.sfxGain = this.ctx.createGain();

    this.masterGain.gain.value = this.isMuted ? 0 : 1;
    this.musicGain.gain.value = this.musicVolume;
    this.sfxGain.gain.value = this.sfxEnabled ? 0.65 : 0;

    this.musicGain.connect(this.masterGain);
    this.sfxGain.connect(this.masterGain);
    this.masterGain.connect(this.ctx.destination);
  }

  startMusic() {
    this.init();
    if (this.isPlaying) return;
    this.isPlaying = true;
    if (this.bgmAudio) {
      this.bgmAudio.volume = 0;
      this.bgmAudio.muted = this.isMuted;
      this.bgmAudio.play().catch(() => {});
      if (this.fadeTimer) clearInterval(this.fadeTimer);
      const startTime = performance.now();
      const fadeDuration = 1800;
      this.fadeTimer = setInterval(() => {
        if (!this.bgmAudio) {
          clearInterval(this.fadeTimer);
          this.fadeTimer = null;
          return;
        }
        const progress = Math.min(1, (performance.now() - startTime) / fadeDuration);
        const eased = 1 - Math.pow(1 - progress, 3);
        this.bgmAudio.volume = this.isMuted ? 0 : this.musicVolume * eased;
        if (progress >= 1) {
          clearInterval(this.fadeTimer);
          this.fadeTimer = null;
        }
      }, 45);
    }
  }

  setVolume(val) {
    this.musicVolume = val;
    if (this.fadeTimer) {
      clearInterval(this.fadeTimer);
      this.fadeTimer = null;
    }
    if (this.bgmAudio) {
      this.bgmAudio.volume = this.isMuted ? 0 : val;
    }
    if (this.musicGain && this.ctx) {
      this.musicGain.gain.setTargetAtTime(val, this.ctx.currentTime, 0.1);
    }
  }

  setMuted(muted) {
    this.isMuted = muted;
    if (this.bgmAudio) {
      this.bgmAudio.muted = muted;
      this.bgmAudio.volume = muted ? 0 : this.musicVolume;
    }
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(muted ? 0 : 1, this.ctx.currentTime, 0.1);
    }
  }

  setSfxEnabled(enabled) {
    this.sfxEnabled = enabled;
    if (this.sfxGain && this.ctx) {
      this.sfxGain.gain.setTargetAtTime(enabled ? 0.65 : 0, this.ctx.currentTime, 0.1);
    }
  }

  playSparkle() {
    this.init();
    if (!this.ctx || !this.sfxEnabled || this.isMuted) return;
    const now = this.ctx.currentTime;
    const notes = [783.99, 987.77, 1174.66, 1567.98, 2093.0];
    notes.forEach((f, idx) => {
      const osc = this.ctx.createOscillator();
      const env = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, now + idx * 0.055);
      env.gain.setValueAtTime(0.001, now + idx * 0.055);
      env.gain.linearRampToValueAtTime(0.05, now + idx * 0.055 + 0.02);
      env.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.055 + 0.75);
      osc.connect(env);
      env.connect(this.sfxGain);
      osc.start(now + idx * 0.055);
      osc.stop(now + idx * 0.055 + 0.8);
    });
  }

  playDoorOpen() {
    this.init();
    if (!this.ctx || !this.sfxEnabled || this.isMuted) return;
    const now = this.ctx.currentTime;

    const bass = this.ctx.createOscillator();
    const bassEnv = this.ctx.createGain();
    bass.type = 'triangle';
    bass.frequency.setValueAtTime(65.41, now);
    bass.frequency.exponentialRampToValueAtTime(130.81, now + 2.8);

    bassEnv.gain.setValueAtTime(0.001, now);
    bassEnv.gain.linearRampToValueAtTime(0.18, now + 0.8);
    bassEnv.gain.exponentialRampToValueAtTime(0.0001, now + 3.2);

    bass.connect(bassEnv);
    bassEnv.connect(this.sfxGain);
    bass.start(now);
    bass.stop(now + 3.3);

    setTimeout(() => this.playSparkle(), 700);
  }

  playCrownClimax() {
    this.init();
    if (!this.ctx || this.isMuted) return;
    const now = this.ctx.currentTime;
    const fanfare = [
      { f: 261.63, t: 0, d: 1.8 },
      { f: 329.63, t: 0.15, d: 1.8 },
      { f: 392.0, t: 0.3, d: 1.8 },
      { f: 523.25, t: 0.45, d: 2.6 },
      { f: 659.25, t: 0.75, d: 3.0 },
      { f: 783.99, t: 1.05, d: 3.6 },
      { f: 1046.5, t: 1.35, d: 4.2 }
    ];
    fanfare.forEach((n) => {
      const osc = this.ctx.createOscillator();
      const env = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(n.f, now + n.t);
      env.gain.setValueAtTime(0.0001, now + n.t);
      env.gain.linearRampToValueAtTime(0.09, now + n.t + 0.12);
      env.gain.exponentialRampToValueAtTime(0.0001, now + n.t + n.d);
      osc.connect(env);
      env.connect(this.sfxGain);
      osc.start(now + n.t);
      osc.stop(now + n.t + n.d + 0.1);
    });
  }

  playFootstep() {
    if (!this.ctx || !this.sfxEnabled || this.isMuted) return;
    const now = performance.now();
    if (now - this.lastStepTime < 390) return;
    this.lastStepTime = now;

    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(115, t);
    osc.frequency.exponentialRampToValueAtTime(48, t + 0.07);

    env.gain.setValueAtTime(0.04, t);
    env.gain.exponentialRampToValueAtTime(0.0001, t + 0.08);

    osc.connect(env);
    env.connect(this.sfxGain);
    osc.start(t);
    osc.stop(t + 0.085);
  }

  playSealBreak() {
    this.init();
    if (!this.ctx || !this.sfxEnabled || this.isMuted) return;
    const now = this.ctx.currentTime;
    const snap = this.ctx.createOscillator();
    const snapEnv = this.ctx.createGain();
    snap.type = 'triangle';
    snap.frequency.setValueAtTime(520, now);
    snap.frequency.exponentialRampToValueAtTime(140, now + 0.09);
    snapEnv.gain.setValueAtTime(0.08, now);
    snapEnv.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);
    snap.connect(snapEnv);
    snapEnv.connect(this.sfxGain);
    snap.start(now);
    snap.stop(now + 0.13);
    setTimeout(() => this.playSparkle(), 90);
  }

  playFirework() {
    if (!this.ctx || !this.sfxEnabled || this.isMuted) return;
    const now = this.ctx.currentTime;
    const thump = this.ctx.createOscillator();
    const thumpEnv = this.ctx.createGain();
    thump.type = 'sine';
    thump.frequency.setValueAtTime(160, now);
    thump.frequency.exponentialRampToValueAtTime(42, now + 0.25);
    thumpEnv.gain.setValueAtTime(0.045, now);
    thumpEnv.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);
    thump.connect(thumpEnv);
    thumpEnv.connect(this.sfxGain);
    thump.start(now);
    thump.stop(now + 0.32);

    const chimes = [1046.5, 1318.5, 1567.98, 2093.0];
    chimes.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const env = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq + (Math.random() - 0.5) * 35, now + 0.04 + idx * 0.04);
      env.gain.setValueAtTime(0.0001, now + 0.04 + idx * 0.04);
      env.gain.linearRampToValueAtTime(0.018, now + 0.06 + idx * 0.04);
      env.gain.exponentialRampToValueAtTime(0.0001, now + 0.55 + idx * 0.06);
      osc.connect(env);
      env.connect(this.sfxGain);
      osc.start(now + 0.04 + idx * 0.04);
      osc.stop(now + 0.65 + idx * 0.06);
    });
  }

  dispose() {
    this.isPlaying = false;
    if (this.fadeTimer) clearInterval(this.fadeTimer);
    if (this.bgmAudio) {
      this.bgmAudio.pause();
      this.bgmAudio = null;
    }
    if (this.loopTimer) clearInterval(this.loopTimer);
    if (this.ctx) {
      this.ctx.close().catch(() => {});
    }
  }
}

// ============================================================================
// PROCEDURAL CANVAS TEXTURE GENERATORS FOR 3D PALACE MATERIALS & FRAMES
// ============================================================================
function createMarbleTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#f6efe6';
  ctx.fillRect(0, 0, 512, 512);

  const tileSize = 128;
  for (let y = 0; y < 4; y++) {
    for (let x = 0; x < 4; x++) {
      const isAlt = (x + y) % 2 === 1;
      ctx.fillStyle = isAlt ? '#eadbc8' : '#fbf7f2';
      ctx.fillRect(x * tileSize, y * tileSize, tileSize, tileSize);

      ctx.strokeStyle = 'rgba(212, 175, 55, 0.35)';
      ctx.lineWidth = 2;
      ctx.strokeRect(x * tileSize + 4, y * tileSize + 4, tileSize - 8, tileSize - 8);
    }
  }

  ctx.strokeStyle = 'rgba(180, 150, 130, 0.16)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 18; i++) {
    ctx.beginPath();
    ctx.moveTo(Math.random() * 512, Math.random() * 512);
    ctx.bezierCurveTo(
      Math.random() * 512,
      Math.random() * 512,
      Math.random() * 512,
      Math.random() * 512,
      Math.random() * 512,
      Math.random() * 512
    );
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 18);
  return tex;
}

function createCarpetTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#4a0e1e';
  ctx.fillRect(0, 0, 256, 512);

  ctx.fillStyle = '#d4af37';
  ctx.fillRect(10, 0, 8, 512);
  ctx.fillRect(238, 0, 8, 512);
  ctx.fillStyle = '#f3e5ab';
  ctx.fillRect(24, 0, 3, 512);
  ctx.fillRect(229, 0, 3, 512);

  ctx.strokeStyle = 'rgba(212, 175, 55, 0.25)';
  ctx.lineWidth = 2;
  for (let y = 32; y < 512; y += 64) {
    ctx.beginPath();
    ctx.arc(128, y, 18, 0, Math.PI * 2);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 7);
  return tex;
}

function createMemoryFrameCanvasTexture(memory, loadedImg = null) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 640;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, 512, 640);
  grad.addColorStop(0, memory.themeColors[0]);
  grad.addColorStop(0.6, '#2a0812');
  grad.addColorStop(1, '#1a050b');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 640);

  ctx.strokeStyle = '#d4af37';
  ctx.lineWidth = 8;
  ctx.strokeRect(20, 20, 472, 600);
  ctx.strokeStyle = 'rgba(243, 229, 171, 0.5)';
  ctx.lineWidth = 2;
  ctx.strokeRect(32, 32, 448, 576);

  if (loadedImg) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(36, 36, 440, 460);
    ctx.clip();
    const imgRatio = loadedImg.width / loadedImg.height;
    const boxW = 440;
    const boxH = 460;
    const boxRatio = boxW / boxH;
    let drawW = boxW;
    let drawH = boxH;
    let offsetX = 36;
    let offsetY = 36;
    if (imgRatio > boxRatio) {
      drawW = boxH * imgRatio;
      offsetX = 36 - (drawW - boxW) / 2;
    } else {
      drawH = boxW / imgRatio;
      offsetY = 36 - (drawH - boxH) / 2;
    }
    ctx.drawImage(loadedImg, offsetX, offsetY, drawW, drawH);
    ctx.restore();
  } else {
    const glow = ctx.createRadialGradient(256, 250, 20, 256, 250, 210);
    glow.addColorStop(0, 'rgba(243, 229, 171, 0.35)');
    glow.addColorStop(0.5, 'rgba(216, 167, 177, 0.15)');
    glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(40, 40, 432, 440);

    ctx.save();
    ctx.translate(256, 235);
    ctx.strokeStyle = '#f3e5ab';
    ctx.lineWidth = 3;

    ctx.beginPath();
    ctx.arc(0, 0, 88, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(212, 175, 55, 0.45)';
    ctx.beginPath();
    ctx.arc(0, 0, 104, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = '#d4af37';
    ctx.beginPath();
    ctx.moveTo(-45, 25);
    ctx.lineTo(-55, -25);
    ctx.lineTo(-22, 2);
    ctx.lineTo(0, -42);
    ctx.lineTo(22, 2);
    ctx.lineTo(55, -25);
    ctx.lineTo(45, 25);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  ctx.fillStyle = 'rgba(26, 5, 11, 0.92)';
  ctx.fillRect(36, 496, 440, 108);
  ctx.strokeStyle = '#d4af37';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(36, 496, 440, 108);

  ctx.fillStyle = '#d4af37';
  ctx.font = 'bold 18px Cinzel, Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(memory.code, 256, 530);

  ctx.fillStyle = '#fdfbf7';
  ctx.font = '600 26px "Cormorant Garamond", Georgia, serif';
  const shortTitle =
    memory.title.length > 34 ? memory.title.slice(0, 32) + '...' : memory.title;
  ctx.fillText(shortTitle, 256, 562);

  ctx.fillStyle = '#e8b4bc';
  ctx.font = 'italic 18px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('Tap to Open Royal Memory', 256, 588);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createRoyalPortraitTexture(loadedImg = null) {
  const canvas = document.createElement('canvas');
  canvas.width = 600;
  canvas.height = 780;
  const ctx = canvas.getContext('2d');

  const bg = ctx.createRadialGradient(300, 340, 40, 300, 360, 420);
  bg.addColorStop(0, '#631429');
  bg.addColorStop(0.55, '#3b0a18');
  bg.addColorStop(1, '#1a040a');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 600, 780);

  ctx.strokeStyle = '#d4af37';
  ctx.lineWidth = 12;
  ctx.strokeRect(24, 24, 552, 732);
  ctx.strokeStyle = '#f3e5ab';
  ctx.lineWidth = 3;
  ctx.strokeRect(40, 40, 520, 700);

  if (loadedImg) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(46, 46, 508, 575);
    ctx.clip();

    const imgRatio = loadedImg.width / loadedImg.height;
    const boxW = 508;
    const boxH = 575;
    const boxRatio = boxW / boxH;
    let drawW = boxW;
    let drawH = boxH;
    let offsetX = 46;
    let offsetY = 46;

    if (imgRatio > boxRatio) {
      drawW = boxH * imgRatio;
      offsetX = 46 - (drawW - boxW) / 2;
    } else {
      drawH = boxW / imgRatio;
      offsetY = 46 - (drawH - boxH) / 2;
    }
    ctx.drawImage(loadedImg, offsetX, offsetY, drawW, drawH);
    ctx.restore();
  } else {
    const halo = ctx.createRadialGradient(300, 290, 15, 300, 290, 190);
    halo.addColorStop(0, 'rgba(243, 229, 171, 0.45)');
    halo.addColorStop(0.6, 'rgba(212, 175, 55, 0.14)');
    halo.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = halo;
    ctx.fillRect(50, 50, 500, 540);

    ctx.strokeStyle = '#d4af37';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.ellipse(300, 300, 145, 185, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.save();
    ctx.translate(300, 200);
    ctx.fillStyle = '#f3e5ab';
    ctx.beginPath();
    ctx.moveTo(-50, 22);
    ctx.lineTo(-62, -28);
    ctx.lineTo(-24, 0);
    ctx.lineTo(0, -46);
    ctx.lineTo(24, 0);
    ctx.lineTo(62, -28);
    ctx.lineTo(50, 22);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    ctx.fillStyle = '#fdfbf7';
    ctx.font = 'italic bold 120px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('S', 300, 355);

    ctx.fillStyle = '#f3e5ab';
    ctx.font = 'italic 20px Georgia, serif';
    ctx.fillText('Her Royal Highness', 300, 425);
  }

  ctx.fillStyle = 'rgba(24, 4, 10, 0.95)';
  ctx.fillRect(46, 624, 508, 110);
  ctx.strokeStyle = '#d4af37';
  ctx.lineWidth = 2;
  ctx.strokeRect(46, 624, 508, 110);

  ctx.fillStyle = '#d4af37';
  ctx.font = '600 18px Cinzel, Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('HER ROYAL HIGHNESS', 300, 658);

  ctx.fillStyle = '#fdfbf7';
  ctx.font = 'bold 28px Cinzel, Georgia, serif';
  ctx.fillText('PRINCESS SONI', 300, 696);

  ctx.fillStyle = '#e8b4bc';
  ctx.font = 'italic 19px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('Tap to Inspect Royal Portrait', 300, 724);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let currY = y;
  words.forEach((word, i) => {
    const testLine = line + word + ' ';
    if (ctx.measureText(testLine).width > maxWidth && i > 0) {
      ctx.fillText(line.trim(), x, currY);
      line = word + ' ';
      currY += lineHeight;
    } else {
      line = testLine;
    }
  });
  if (line.trim()) {
    ctx.fillText(line.trim(), x, currY);
  }
}

function createGardenPlaqueTexture(plaque) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 348;
  const ctx = canvas.getContext('2d');

  const bg = ctx.createLinearGradient(0, 0, 512, 348);
  bg.addColorStop(0, '#3a2410');
  bg.addColorStop(0.5, '#271709');
  bg.addColorStop(1, '#1a0f05');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 348);

  // Double engraved gold borders
  ctx.strokeStyle = '#d4af37';
  ctx.lineWidth = 8;
  ctx.strokeRect(14, 14, 484, 320);
  ctx.strokeStyle = 'rgba(243, 229, 171, 0.55)';
  ctx.lineWidth = 2;
  ctx.strokeRect(26, 26, 460, 296);

  // Corner brass rivets
  [
    [36, 36],
    [476, 36],
    [36, 312],
    [476, 312]
  ].forEach(([rx, ry]) => {
    ctx.fillStyle = '#f3e5ab';
    ctx.beginPath();
    ctx.arc(rx, ry, 5, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.fillStyle = '#d4af37';
  ctx.font = 'bold 17px Cinzel, Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(plaque.title, 256, 78);

  // Delicate divider
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.65)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(156, 98);
  ctx.lineTo(356, 98);
  ctx.stroke();

  ctx.fillStyle = '#fdfbf7';
  ctx.font = 'italic 600 32px "Cormorant Garamond", Georgia, serif';
  wrapCanvasText(ctx, `"${plaque.quote}"`, 256, 152, 410, 42);

  ctx.fillStyle = '#e8b4bc';
  ctx.font = 'italic 20px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(plaque.subtext, 256, 272);

  ctx.fillStyle = 'rgba(243, 229, 171, 0.72)';
  ctx.font = '14px Cinzel, Georgia, serif';
  ctx.fillText('TAP TO READ INSCRIPTION', 256, 304);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createGlowSpriteTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 1, 32, 32, 32);
  g.addColorStop(0, 'rgba(255, 255, 255, 1)');
  g.addColorStop(0.28, 'rgba(255, 238, 178, 0.9)');
  g.addColorStop(0.65, 'rgba(244, 178, 110, 0.25)');
  g.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function createLanternTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 128);
  g.addColorStop(0, '#ffd485');
  g.addColorStop(0.45, '#ffebae');
  g.addColorStop(0.82, '#ffbc5a');
  g.addColorStop(1, '#d97a29');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 128);
  ctx.strokeStyle = 'rgba(130, 55, 10, 0.22)';
  ctx.lineWidth = 2;
  for (let y = 24; y < 120; y += 26) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(64, y);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

async function generateRoyalCertificate(portraitUrl) {
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // proceed with fallback serif
    }
  }
  return new Promise((resolve) => {
    const draw = (loadedImg) => {
      const canvas = document.createElement('canvas');
      canvas.width = 1200;
      canvas.height = 1600;
      const ctx = canvas.getContext('2d');

      // Deep velvet burgundy backdrop
      const outerGrad = ctx.createLinearGradient(0, 0, 1200, 1600);
      outerGrad.addColorStop(0, '#2a0612');
      outerGrad.addColorStop(0.5, '#3b0a18');
      outerGrad.addColorStop(1, '#1a0309');
      ctx.fillStyle = outerGrad;
      ctx.fillRect(0, 0, 1200, 1600);

      // Parchment center sheet
      const pad = 68;
      const pGrad = ctx.createRadialGradient(600, 740, 80, 600, 800, 780);
      pGrad.addColorStop(0, '#fffdf7');
      pGrad.addColorStop(0.62, '#f5ead6');
      pGrad.addColorStop(1, '#e6d2b0');
      ctx.fillStyle = pGrad;
      ctx.fillRect(pad, pad, 1200 - pad * 2, 1600 - pad * 2);

      // Ornate gold frames
      ctx.strokeStyle = '#c59b27';
      ctx.lineWidth = 10;
      ctx.strokeRect(pad + 18, pad + 18, 1200 - (pad + 18) * 2, 1600 - (pad + 18) * 2);
      ctx.strokeStyle = '#8b6a15';
      ctx.lineWidth = 2.5;
      ctx.strokeRect(pad + 34, pad + 34, 1200 - (pad + 34) * 2, 1600 - (pad + 34) * 2);

      // Corner rosettes
      [
        [pad + 34, pad + 34],
        [1200 - pad - 34, pad + 34],
        [pad + 34, 1600 - pad - 34],
        [1200 - pad - 34, 1600 - pad - 34]
      ].forEach(([cx, cy]) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(Math.PI / 4);
        ctx.fillStyle = '#d4af37';
        ctx.fillRect(-10, -10, 20, 20);
        ctx.fillStyle = '#5c0e22';
        ctx.fillRect(-5, -5, 10, 10);
        ctx.restore();
      });

      // Top crown emblem
      ctx.save();
      ctx.translate(600, 215);
      ctx.fillStyle = '#d4af37';
      ctx.strokeStyle = '#8b6a15';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-66, 30);
      ctx.lineTo(-80, -28);
      ctx.lineTo(-32, 2);
      ctx.lineTo(0, -52);
      ctx.lineTo(32, 2);
      ctx.lineTo(80, -28);
      ctx.lineTo(66, 30);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#8b6a15';
      ctx.fillRect(-68, 36, 136, 10);
      ctx.restore();

      ctx.textAlign = 'center';
      ctx.fillStyle = '#7a091e';
      ctx.font = 'bold 24px Cinzel, Georgia, serif';
      ctx.fillText('THE DISNEY REGENCY', 600, 315);

      ctx.fillStyle = '#8b6a15';
      ctx.font = '600 18px Cinzel, Georgia, serif';
      ctx.fillText('OFFICIAL ROYAL BIRTHDAY PROCLAMATION', 600, 354);

      // Divider rule
      ctx.strokeStyle = '#c59b27';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(310, 382);
      ctx.lineTo(890, 382);
      ctx.stroke();

      // Portrait Oval Frame
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(600, 610, 165, 200, 0, 0, Math.PI * 2);
      ctx.fillStyle = '#3b0a18';
      ctx.fill();
      ctx.clip();
      if (loadedImg) {
        const boxW = 330;
        const boxH = 400;
        const imgRatio = loadedImg.width / loadedImg.height;
        const boxRatio = boxW / boxH;
        let dw = boxW;
        let dh = boxH;
        let ox = 600 - boxW / 2;
        let oy = 610 - boxH / 2;
        if (imgRatio > boxRatio) {
          dw = boxH * imgRatio;
          ox = 600 - dw / 2;
        } else {
          dh = boxW / imgRatio;
          oy = 610 - dh / 2;
        }
        ctx.drawImage(loadedImg, ox, oy, dw, dh);
      } else {
        ctx.fillStyle = '#f3e5ab';
        ctx.font = 'italic bold 128px "Cormorant Garamond", Georgia, serif';
        ctx.fillText('S', 600, 650);
      }
      ctx.restore();

      // Gold oval rings
      ctx.strokeStyle = '#d4af37';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.ellipse(600, 610, 168, 203, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = '#8b6a15';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.ellipse(600, 610, 180, 215, 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.fillStyle = '#5c3a21';
      ctx.font = 'italic 30px "Cormorant Garamond", Georgia, serif';
      ctx.fillText('By decree of the Golden Court, it is hereby proclaimed that', 600, 888);

      ctx.fillStyle = '#3b0a18';
      ctx.font = 'bold 54px Cinzel, Georgia, serif';
      ctx.fillText('PRINCESS SONI', 600, 962);

      ctx.fillStyle = '#7a091e';
      ctx.font = '600 22px Cinzel, Georgia, serif';
      ctx.fillText('HER ROYAL HIGHNESS • SOVEREIGN OF THE ROSE KINGDOM', 600, 1006);

      ctx.fillStyle = '#2c1810';
      ctx.font = 'italic 31px "Cormorant Garamond", Georgia, serif';
      wrapCanvasText(
        ctx,
        'has claimed her rightful crown in recognition of her radiant smile, unmistakable brilliance, effortless grace, and thoughtful heart.',
        600,
        1078,
        820,
        44
      );

      // Decorative seal on bottom left
      ctx.save();
      ctx.translate(295, 1345);
      ctx.fillStyle = '#7a091e';
      ctx.beginPath();
      ctx.arc(0, 0, 68, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#d4af37';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, 0, 56, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#f3e5ab';
      ctx.font = 'bold 18px Cinzel, Georgia, serif';
      ctx.fillText('ROYAL', 0, -6);
      ctx.fillText('SEAL', 0, 18);
      ctx.restore();

      // Date & Signature bottom right
      const dateStr = new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
      ctx.fillStyle = '#5c3a21';
      ctx.font = 'italic 26px "Cormorant Garamond", Georgia, serif';
      ctx.textAlign = 'right';
      ctx.fillText('Sealed in Golden Light', 970, 1318);
      ctx.strokeStyle = '#8b6a15';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(640, 1336);
      ctx.lineTo(970, 1336);
      ctx.stroke();
      ctx.fillStyle = '#3b0a18';
      ctx.font = 'bold 24px Cinzel, Georgia, serif';
      ctx.fillText('YOUR ROYAL KINGDOM', 970, 1372);
      ctx.fillStyle = '#7a091e';
      ctx.font = '600 18px Cinzel, Georgia, serif';
      ctx.fillText(`HAPPY BIRTHDAY • ${dateStr.toUpperCase()}`, 970, 1404);

      resolve(canvas.toDataURL('image/png'));
    };

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => draw(img);
    img.onerror = () => draw(null);
    img.src = portraitUrl;
  });
}

const PLACEHOLDER_IMG =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="480">' +
      '<rect width="100%" height="100%" fill="#3b0a18"/>' +
      '<path d="M120 300 L100 180 L170 240 L200 150 L230 240 L300 180 L280 300 Z" fill="#d4af37"/>' +
      '<text x="200" y="360" font-family="Georgia,serif" font-size="20" fill="#f3e5ab" text-anchor="middle">Photo coming soon</text>' +
      '</svg>'
  );
const handleImgError = (e) => {
  e.currentTarget.onerror = null;
  e.currentTarget.src = PLACEHOLDER_IMG;
};

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  const [stage, setStage] = useState('invitation');
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [activeWaypoint, setActiveWaypoint] = useState('exterior');
  const [doorsOpened, setDoorsOpened] = useState(false);
  const [crownClaimed, setCrownClaimed] = useState(false);

  const [nearbyPrompt, setNearbyPrompt] = useState(null);
  const [activeMemoryIndex, setActiveMemoryIndex] = useState(null);
  const [portraitModalOpen, setPortraitModalOpen] = useState(false);
  const [activePlaque, setActivePlaque] = useState(null);
  const [letterModalOpen, setLetterModalOpen] = useState(false);
  const [letterPhase, setLetterPhase] = useState('sealed');
  const [controlsModalOpen, setControlsModalOpen] = useState(false);
  const [crownRevealCardOpen, setCrownRevealCardOpen] = useState(false);
  const [tourActive, setTourActive] = useState(false);
  const [certStatus, setCertStatus] = useState('idle');

  const memories = INITIAL_MEMORIES;
  const shrutiPortraitUrl = './photo6.jpg';

  const [isMuted, setIsMuted] = useState(false);
  const [musicVolume, setMusicVolume] = useState(0.55);
  const [sfxEnabled, setSfxEnabled] = useState(true);
  const [webglError, setWebglError] = useState(false);

  const mountRef = useRef(null);
  const audioRef = useRef(null);
  const tourTimerRef = useRef(null);
  const tourStepRef = useRef(0);
  const tourActiveRef = useRef(false);
  const sealTimerRef = useRef(null);
  const sceneObjectsRef = useRef({
    camera: null,
    leftDoorPivot: null,
    rightDoorPivot: null,
    crownGroup: null,
    crownLight: null,
    doorsOpening: false,
    doorsOpenAmount: 0,
    crownClaimedAnim: false,
    crownHeightOffset: 0,
    fireworksActive: false,
    cameraTween: null,
    playerYaw: 0,
    playerPitch: 0,
    moveState: { forward: 0, right: 0 },
    isDraggingLook: false,
    modalOpen: false
  });
  const handlersRef = useRef({});

  useEffect(() => {
    audioRef.current = new RoyalAudioEngine();
    return () => {
      if (tourTimerRef.current) clearTimeout(tourTimerRef.current);
      if (sealTimerRef.current) clearTimeout(sealTimerRef.current);
      if (audioRef.current) audioRef.current.dispose();
    };
  }, []);

  useEffect(() => {
    sceneObjectsRef.current.fireworksActive = stage === 'final_reveal';
  }, [stage]);

  useEffect(() => {
    sceneObjectsRef.current.modalOpen =
      stage === 'invitation' ||
      activeMemoryIndex !== null ||
      portraitModalOpen ||
      activePlaque !== null ||
      letterModalOpen ||
      crownRevealCardOpen ||
      controlsModalOpen;
  }, [
    stage,
    activeMemoryIndex,
    portraitModalOpen,
    activePlaque,
    letterModalOpen,
    crownRevealCardOpen,
    controlsModalOpen
  ]);

  // Real preloading of the 6 palace photos + fonts (with safety timeout so it never stalls)
  useEffect(() => {
    if (stage !== 'invitation') return;
    const imageUrls = [
      ...INITIAL_MEMORIES.map((m) => m.imageUrl).filter(Boolean),
      './photo6.jpg'
    ];
    let completed = 0;
    const total = imageUrls.length + 1; // +1 for webfont readiness
    let cancelled = false;

    const markDone = () => {
      if (cancelled) return;
      completed = Math.min(total, completed + 1);
      setLoadingProgress(Math.round((completed / total) * 100));
    };

    imageUrls.forEach((url) => {
      const img = new Image();
      img.onload = markDone;
      img.onerror = markDone;
      img.src = url;
    });

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(markDone).catch(markDone);
    } else {
      markDone();
    }

    const safety = setTimeout(() => {
      if (!cancelled) setLoadingProgress(100);
    }, 4500);

    return () => {
      cancelled = true;
      clearTimeout(safety);
    };
  }, [stage]);

  const flyCameraTo = useCallback((targetPos, targetLookAt, duration = 2400, onComplete = null) => {
    const sc = sceneObjectsRef.current;
    if (!sc.camera) return;

    const startPos = sc.camera.position.clone();
    const forward = new THREE.Vector3(0, 0, -1).applyQuaternion(sc.camera.quaternion);
    const startLookAt = startPos.clone().add(forward.multiplyScalar(10));

    sc.cameraTween = {
      startPos,
      endPos: new THREE.Vector3(targetPos.x, targetPos.y, targetPos.z),
      startLookAt,
      endLookAt: new THREE.Vector3(targetLookAt.x, targetLookAt.y, targetLookAt.z),
      startTime: performance.now(),
      duration,
      onComplete
    };
  }, []);

  const stopGuidedTour = useCallback(() => {
    tourActiveRef.current = false;
    setTourActive(false);
    if (tourTimerRef.current) {
      clearTimeout(tourTimerRef.current);
      tourTimerRef.current = null;
    }
  }, []);

  const openRoyalLetter = useCallback(() => {
    if (sealTimerRef.current) clearTimeout(sealTimerRef.current);
    setLetterPhase('sealed');
    setLetterModalOpen(true);
    setActiveWaypoint('letter');
    if (audioRef.current) audioRef.current.playSparkle();
    flyCameraTo({ x: 0, y: 2.6, z: -85.2 }, { x: 0, y: 1.75, z: -88.5 }, 1300);
  }, [flyCameraTo]);

  const breakWaxSeal = useCallback(() => {
    setLetterPhase((prev) => {
      if (prev !== 'sealed') return prev;
      if (audioRef.current) audioRef.current.playSealBreak();
      if (sealTimerRef.current) clearTimeout(sealTimerRef.current);
      sealTimerRef.current = setTimeout(() => {
        setLetterPhase('open');
      }, 540);
      return 'breaking';
    });
  }, []);

  const handleDownloadCertificate = useCallback(async () => {
    if (certStatus === 'saving') return;
    setCertStatus('saving');
    if (audioRef.current) audioRef.current.playSparkle();
    try {
      const dataUrl = await generateRoyalCertificate(shrutiPortraitUrl);
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = 'Princess-Soni-Royal-Birthday-Certificate.png';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setCertStatus('saved');
      setTimeout(() => setCertStatus('idle'), 2800);
    } catch {
      setCertStatus('idle');
    }
  }, [certStatus, shrutiPortraitUrl]);

  const navigateToWaypoint = useCallback(
    (waypointId, fromTour = false) => {
      if (!fromTour) stopGuidedTour();
      const wp = SCENE_WAYPOINTS.find((w) => w.id === waypointId);
      if (!wp) return;

      setActiveMemoryIndex(null);
      setPortraitModalOpen(false);
      setActivePlaque(null);
      setLetterModalOpen(false);
      setCrownRevealCardOpen(false);

      const interiorScenes = [
        'gallery',
        'memories',
        'portrait',
        'garden',
        'letter',
        'crown',
        'reveal'
      ];
      if (interiorScenes.includes(waypointId) && !doorsOpened) {
        setDoorsOpened(true);
        sceneObjectsRef.current.doorsOpening = true;
      }

      if (waypointId === 'reveal') {
        setStage('final_reveal');
      } else {
        setStage('exploring');
      }
      setActiveWaypoint(waypointId);
      if (audioRef.current) audioRef.current.playSparkle();

      flyCameraTo(wp.pos, wp.lookAt, 2400, () => {
        const sc = sceneObjectsRef.current;
        if (!sc.camera) return;
        const euler = new THREE.Euler().setFromQuaternion(sc.camera.quaternion, 'YXZ');
        sc.playerYaw = euler.y;
        sc.playerPitch = euler.x;
      });
    },
    [doorsOpened, flyCameraTo, stopGuidedTour]
  );

  const handleEnterPalace = () => {
    stopGuidedTour();
    if (audioRef.current) {
      audioRef.current.startMusic();
      audioRef.current.playSparkle();
    }
    setStage('cinematic_intro');
    setActiveWaypoint('exterior');

    const sc = sceneObjectsRef.current;
    if (sc.camera) {
      sc.camera.position.set(0, 6.2, 84);
      sc.camera.lookAt(0, 8.0, 32);
    }

    flyCameraTo(
      { x: 0, y: 3.3, z: 44.5 },
      { x: 0, y: 4.2, z: 35 },
      5200,
      () => {
        setStage('exploring');
        setActiveWaypoint('entrance');
        const euler = new THREE.Euler().setFromQuaternion(sc.camera.quaternion, 'YXZ');
        sc.playerYaw = euler.y;
        sc.playerPitch = euler.x;
      }
    );
  };

  const handleOpenGrandDoors = useCallback(() => {
    if (doorsOpened) return;
    setDoorsOpened(true);
    sceneObjectsRef.current.doorsOpening = true;
    if (audioRef.current) {
      audioRef.current.playDoorOpen();
    }
    setActiveWaypoint('gallery');

    flyCameraTo(
      { x: 0, y: 3.4, z: 24 },
      { x: 0, y: 4.2, z: -5 },
      3600,
      () => {
        const sc = sceneObjectsRef.current;
        if (!sc.camera) return;
        const euler = new THREE.Euler().setFromQuaternion(sc.camera.quaternion, 'YXZ');
        sc.playerYaw = euler.y;
        sc.playerPitch = euler.x;
      }
    );
  }, [doorsOpened, flyCameraTo]);

  const handleClaimCrown = useCallback(() => {
    if (crownClaimed) {
      setCrownRevealCardOpen(true);
      return;
    }
    setCrownClaimed(true);
    sceneObjectsRef.current.crownClaimedAnim = true;
    if (audioRef.current) {
      audioRef.current.playCrownClimax();
    }
    flyCameraTo(
      { x: 0, y: 3.2, z: -98.2 },
      { x: 0, y: 3.9, z: -102.5 },
      2200,
      () => {
        setTimeout(() => {
          setCrownRevealCardOpen(true);
        }, 900);
      }
    );
  }, [crownClaimed, flyCameraTo]);

  const handleLaunchFinalReveal = useCallback(() => {
    stopGuidedTour();
    setCrownRevealCardOpen(false);
    setLetterModalOpen(false);
    setPortraitModalOpen(false);
    setActiveMemoryIndex(null);
    setActivePlaque(null);
    setStage('final_reveal');
    setActiveWaypoint('reveal');
    if (audioRef.current) {
      audioRef.current.playCrownClimax();
    }
    flyCameraTo(
      { x: 0, y: 19.5, z: -134 },
      { x: 0, y: 12.5, z: 28 },
      4600
    );
  }, [flyCameraTo, stopGuidedTour]);

  const focusMemoryFrame = useCallback(
    (index) => {
      const mem = memories[index];
      if (!mem) return;
      setActiveMemoryIndex(index);
      setActiveWaypoint('memories');
      if (audioRef.current) audioRef.current.playSparkle();
      flyCameraTo(
        mem.viewPos,
        { x: mem.position.x, y: mem.position.y, z: mem.position.z },
        1400
      );
    },
    [flyCameraTo, memories]
  );

  const focusPlaque = useCallback(
    (plaque) => {
      if (!plaque) return;
      if (audioRef.current) audioRef.current.playSparkle();
      setActivePlaque(plaque);
      setActiveWaypoint('garden');
      flyCameraTo(
        plaque.viewPos,
        { x: plaque.position.x, y: 1.5, z: plaque.position.z },
        1300
      );
    },
    [flyCameraTo]
  );

  const startGuidedTour = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.startMusic();
    }
    if (tourTimerRef.current) clearTimeout(tourTimerRef.current);
    tourActiveRef.current = true;
    setTourActive(true);
    setControlsModalOpen(false);

    const steps = [
      { dur: 3800, run: () => navigateToWaypoint('entrance', true) },
      {
        dur: 4200,
        run: () => {
          setDoorsOpened(true);
          sceneObjectsRef.current.doorsOpening = true;
          if (audioRef.current) audioRef.current.playDoorOpen();
          setActiveWaypoint('gallery');
          setStage('exploring');
          flyCameraTo({ x: 0, y: 3.4, z: 24 }, { x: 0, y: 4.2, z: -5 }, 3200);
        }
      },
      { dur: 4600, run: () => focusMemoryFrame(0) },
      { dur: 4600, run: () => focusMemoryFrame(1) },
      { dur: 4600, run: () => focusMemoryFrame(2) },
      { dur: 5800, run: () => focusMemoryFrame(3) },
      { dur: 4600, run: () => focusMemoryFrame(4) },
      {
        dur: 5000,
        run: () => {
          setActiveMemoryIndex(null);
          setActiveWaypoint('portrait');
          setPortraitModalOpen(true);
          if (audioRef.current) audioRef.current.playSparkle();
          flyCameraTo({ x: 0, y: 4.5, z: -24.5 }, { x: 0, y: 4.9, z: -31.2 }, 1500);
        }
      },
      {
        dur: 3400,
        run: () => {
          setPortraitModalOpen(false);
          navigateToWaypoint('garden', true);
        }
      },
      { dur: 3600, run: () => focusPlaque(GARDEN_PLAQUES[0]) },
      { dur: 3600, run: () => focusPlaque(GARDEN_PLAQUES[1]) },
      { dur: 3600, run: () => focusPlaque(GARDEN_PLAQUES[2]) },
      {
        dur: 1700,
        run: () => {
          setActivePlaque(null);
          openRoyalLetter();
        }
      },
      {
        dur: 6800,
        run: () => {
          breakWaxSeal();
        }
      },
      {
        dur: 6800,
        run: () => {
          setLetterModalOpen(false);
          setActiveWaypoint('crown');
          handleClaimCrown();
        }
      },
      {
        dur: 0,
        run: () => {
          handleLaunchFinalReveal();
        }
      }
    ];

    tourStepRef.current = 0;
    const runNext = () => {
      if (!tourActiveRef.current) return;
      const idx = tourStepRef.current;
      if (idx >= steps.length) {
        stopGuidedTour();
        return;
      }
      const step = steps[idx];
      tourStepRef.current += 1;
      step.run();
      if (step.dur > 0) {
        tourTimerRef.current = setTimeout(runNext, step.dur);
      } else {
        stopGuidedTour();
      }
    };
    runNext();
  }, [
    breakWaxSeal,
    flyCameraTo,
    focusMemoryFrame,
    focusPlaque,
    handleClaimCrown,
    handleLaunchFinalReveal,
    navigateToWaypoint,
    openRoyalLetter,
    stopGuidedTour
  ]);

  handlersRef.current = {
    handleOpenGrandDoors,
    focusMemoryFrame,
    handleClaimCrown,
    openRoyalLetter,
    focusPlaque
  };

  // ============================================================================
  // THREE.JS COMPLETE 3D PALACE CONSTRUCTION & INTERACTION LOOP
  // ============================================================================
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    } catch (err) {
      setWebglError(true);
      return;
    }

    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#2c0c18');
    scene.fog = new THREE.FogExp2('#38121f', 0.0068);

    const camera = new THREE.PerspectiveCamera(
      55,
      container.clientWidth / container.clientHeight,
      0.1,
      320
    );
    camera.position.set(0, 5.5, 82);
    camera.lookAt(0, 7.5, 32);
    sceneObjectsRef.current.camera = camera;

    const marbleFloorTex = createMarbleTexture();
    const carpetTex = createCarpetTexture();

    const matGold = new THREE.MeshStandardMaterial({
      color: '#d4af37',
      metalness: 0.85,
      roughness: 0.22
    });
    const matChampagneGold = new THREE.MeshStandardMaterial({
      color: '#f3e5ab',
      metalness: 0.75,
      roughness: 0.28,
      emissive: '#422d05',
      emissiveIntensity: 0.2
    });
    const matCreamStone = new THREE.MeshStandardMaterial({
      color: '#f5ebe1',
      roughness: 0.65,
      metalness: 0.05
    });
    const matWarmIvory = new THREE.MeshStandardMaterial({
      color: '#fdfbf7',
      roughness: 0.45,
      metalness: 0.08
    });
    const matBurgundyVelvet = new THREE.MeshStandardMaterial({
      color: '#4a0e1e',
      roughness: 0.78,
      metalness: 0.08
    });
    const matDarkWalnut = new THREE.MeshStandardMaterial({
      color: '#2c1810',
      roughness: 0.42,
      metalness: 0.15
    });
    const matMarbleFloor = new THREE.MeshStandardMaterial({
      map: marbleFloorTex,
      roughness: 0.18,
      metalness: 0.12
    });
    const matCarpet = new THREE.MeshStandardMaterial({
      map: carpetTex,
      roughness: 0.85
    });
    const matMansardRoof = new THREE.MeshStandardMaterial({
      color: '#28232c',
      roughness: 0.5,
      metalness: 0.3
    });
    const matWarmWindow = new THREE.MeshBasicMaterial({
      color: '#ffdf9e'
    });
    const matHedge = new THREE.MeshStandardMaterial({
      color: '#223d28',
      roughness: 0.88
    });

    const hemiLight = new THREE.HemisphereLight('#ffe5b4', '#3b0a18', 0.75);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight('#ffb86c', 1.85);
    sunLight.position.set(45, 58, -95);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 2048;
    sunLight.shadow.mapSize.height = 2048;
    sunLight.shadow.camera.near = 10;
    sunLight.shadow.camera.far = 260;
    sunLight.shadow.camera.left = -75;
    sunLight.shadow.camera.right = 75;
    sunLight.shadow.camera.top = 75;
    sunLight.shadow.camera.bottom = -75;
    scene.add(sunLight);

    const skyGeo = new THREE.SphereGeometry(240, 32, 24);
    const skyCanvas = document.createElement('canvas');
    skyCanvas.width = 64;
    skyCanvas.height = 256;
    const sCtx = skyCanvas.getContext('2d');
    const skyGrad = sCtx.createLinearGradient(0, 0, 0, 256);
    skyGrad.addColorStop(0, '#160512');
    skyGrad.addColorStop(0.38, '#3b0f26');
    skyGrad.addColorStop(0.62, '#8b263d');
    skyGrad.addColorStop(0.78, '#d96b43');
    skyGrad.addColorStop(0.9, '#f7b267');
    skyGrad.addColorStop(1, '#fae19c');
    sCtx.fillStyle = skyGrad;
    sCtx.fillRect(0, 0, 64, 256);
    const skyTex = new THREE.CanvasTexture(skyCanvas);
    skyTex.colorSpace = THREE.SRGBColorSpace;
    const skyMesh = new THREE.Mesh(
      skyGeo,
      new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, fog: false })
    );
    scene.add(skyMesh);

    const sunDisc = new THREE.Mesh(
      new THREE.CircleGeometry(18, 32),
      new THREE.MeshBasicMaterial({ color: '#ffe8a3', fog: false })
    );
    sunDisc.position.set(0, 26, -195);
    scene.add(sunDisc);

    const glowSpriteTex = createGlowSpriteTexture();

    // Soft sunset halo behind sun disc
    const sunHalo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowSpriteTex,
        color: '#ffcf78',
        transparent: true,
        opacity: 0.48,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        fog: false
      })
    );
    sunHalo.position.set(0, 26, -196);
    sunHalo.scale.set(92, 92, 1);
    scene.add(sunHalo);

    // Delicate twilight starfield across upper sky dome
    const starCount = 280;
    const starGeo = new THREE.BufferGeometry();
    const starPositions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.random() * (Math.PI * 0.42);
      const r = 215;
      starPositions[i * 3] = Math.sin(phi) * Math.cos(theta) * r;
      starPositions[i * 3 + 1] = Math.cos(phi) * r + 10;
      starPositions[i * 3 + 2] = Math.sin(phi) * Math.sin(theta) * r;
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starMat = new THREE.PointsMaterial({
      color: '#fff4cf',
      size: 1.85,
      map: glowSpriteTex,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      fog: false
    });
    const starField = new THREE.Points(starGeo, starMat);
    scene.add(starField);

    // Radiant Golden Crescent Moon behind the palace skyline (seen from Finale)
    const moonCanvas = document.createElement('canvas');
    moonCanvas.width = 256;
    moonCanvas.height = 256;
    const mCtx = moonCanvas.getContext('2d');
    mCtx.fillStyle = '#fff5d1';
    mCtx.beginPath();
    mCtx.arc(128, 128, 72, 0, Math.PI * 2);
    mCtx.fill();
    mCtx.globalCompositeOperation = 'destination-out';
    mCtx.beginPath();
    mCtx.arc(154, 108, 62, 0, Math.PI * 2);
    mCtx.fill();
    const moonTex = new THREE.CanvasTexture(moonCanvas);
    moonTex.colorSpace = THREE.SRGBColorSpace;
    const moonSprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: moonTex,
        transparent: true,
        opacity: 0.94,
        depthWrite: false,
        fog: false
      })
    );
    moonSprite.position.set(34, 46, 125);
    moonSprite.scale.set(22, 22, 1);
    scene.add(moonSprite);

    const moonHalo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowSpriteTex,
        color: '#ffe9a8',
        transparent: true,
        opacity: 0.34,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        fog: false
      })
    );
    moonHalo.position.set(34, 46, 126);
    moonHalo.scale.set(52, 52, 1);
    scene.add(moonHalo);

    const interactables = [];

    // SCENE 1: EXTERIOR
    const courtyardGround = new THREE.Mesh(
      new THREE.PlaneGeometry(180, 90),
      new THREE.MeshStandardMaterial({ color: '#cbb9a8', roughness: 0.85 })
    );
    courtyardGround.rotation.x = -Math.PI / 2;
    courtyardGround.position.set(0, 0, 78);
    courtyardGround.receiveShadow = true;
    scene.add(courtyardGround);

    const approachPath = new THREE.Mesh(new THREE.PlaneGeometry(11, 56), matCreamStone);
    approachPath.rotation.x = -Math.PI / 2;
    approachPath.position.set(0, 0.02, 64);
    approachPath.receiveShadow = true;
    scene.add(approachPath);

    const fountainGroup = new THREE.Group();
    fountainGroup.position.set(0, 0, 62);
    const basin = new THREE.Mesh(new THREE.CylinderGeometry(5.5, 6.0, 0.9, 32), matCreamStone);
    basin.position.y = 0.45;
    fountainGroup.add(basin);

    const waterPool = new THREE.Mesh(
      new THREE.CylinderGeometry(5.1, 5.1, 0.75, 32),
      new THREE.MeshStandardMaterial({
        color: '#4ea8de',
        roughness: 0.1,
        metalness: 0.6,
        transparent: true,
        opacity: 0.82
      })
    );
    waterPool.position.y = 0.5;
    fountainGroup.add(waterPool);

    const tier1 = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.5, 2.2, 16), matCreamStone);
    tier1.position.y = 1.4;
    fountainGroup.add(tier1);

    const tierBowl = new THREE.Mesh(new THREE.CylinderGeometry(2.8, 1.2, 0.55, 24), matGold);
    tierBowl.position.y = 2.4;
    fountainGroup.add(tierBowl);

    const spireTop = new THREE.Mesh(new THREE.ConeGeometry(0.45, 1.4, 16), matGold);
    spireTop.position.y = 3.2;
    fountainGroup.add(spireTop);

    // Animated sparkling fountain jets & water ripples
    const fountainDropCount = 128;
    const fountainDropGeo = new THREE.BufferGeometry();
    const fountainDropPos = new Float32Array(fountainDropCount * 3);
    const fountainDropMeta = [];
    for (let i = 0; i < fountainDropCount; i++) {
      const isCenter = i < 24;
      const angle = isCenter ? Math.random() * Math.PI * 2 : ((i - 24) % 8) * ((Math.PI * 2) / 8);
      fountainDropMeta.push({
        isCenter,
        angle,
        phase: Math.random(),
        speed: isCenter ? 0.8 + Math.random() * 0.25 : 0.65 + Math.random() * 0.22,
        spread: isCenter ? 0.35 : 2.3 + Math.random() * 0.35
      });
    }
    fountainDropGeo.setAttribute('position', new THREE.BufferAttribute(fountainDropPos, 3));
    const fountainSpray = new THREE.Points(
      fountainDropGeo,
      new THREE.PointsMaterial({
        color: '#dff4ff',
        map: glowSpriteTex,
        size: 0.42,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    fountainGroup.add(fountainSpray);

    const fountainRipples = [];
    for (let r = 0; r < 2; r++) {
      const rip = new THREE.Mesh(
        new THREE.RingGeometry(1.15, 1.32, 32),
        new THREE.MeshBasicMaterial({
          color: '#e6f7ff',
          transparent: true,
          opacity: 0.45,
          side: THREE.DoubleSide,
          depthWrite: false
        })
      );
      rip.rotation.x = -Math.PI / 2;
      rip.position.y = 0.9;
      rip.userData = { offset: r * 0.5 };
      fountainGroup.add(rip);
      fountainRipples.push(rip);
    }

    scene.add(fountainGroup);

    [-16, 16].forEach((sideX) => {
      for (let z = 46; z <= 82; z += 12) {
        const hedge = new THREE.Mesh(new THREE.BoxGeometry(6, 1.1, 8), matHedge);
        hedge.position.set(sideX, 0.55, z);
        hedge.castShadow = true;
        scene.add(hedge);

        const trunk = new THREE.Mesh(
          new THREE.CylinderGeometry(0.25, 0.35, 1.4, 8),
          matDarkWalnut
        );
        trunk.position.set(sideX, 0.7, z);
        scene.add(trunk);

        const foliage = new THREE.Mesh(new THREE.ConeGeometry(1.5, 6.5, 12), matHedge);
        foliage.position.set(sideX, 4.2, z);
        foliage.castShadow = true;
        scene.add(foliage);
      }
    });

    [-6.5, 6.5].forEach((lx) => {
      [44, 54, 70, 80].forEach((lz) => {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.18, 3.8, 10), matGold);
        post.position.set(lx, 1.9, lz);
        scene.add(post);

        const globe = new THREE.Mesh(
          new THREE.SphereGeometry(0.38, 12, 12),
          new THREE.MeshBasicMaterial({ color: '#ffebb3' })
        );
        globe.position.set(lx, 3.95, lz);
        scene.add(globe);
      });
    });

    const facadeGroup = new THREE.Group();
    facadeGroup.position.set(0, 0, 36);

    [-26, 26].forEach((wingX) => {
      const wing = new THREE.Mesh(new THREE.BoxGeometry(36, 16, 8), matCreamStone);
      wing.position.set(wingX, 8, 0);
      wing.castShadow = true;
      wing.receiveShadow = true;
      facadeGroup.add(wing);

      const roof = new THREE.Mesh(new THREE.ConeGeometry(26, 5.5, 4), matMansardRoof);
      roof.rotation.y = Math.PI / 4;
      roof.scale.set(1, 1, 0.32);
      roof.position.set(wingX, 18.7, 0);
      facadeGroup.add(roof);

      for (let wx = wingX - 13; wx <= wingX + 13; wx += 6.5) {
        [4.8, 11.2].forEach((wy) => {
          // Front courtyard-facing golden windows
          const winFrame = new THREE.Mesh(new THREE.BoxGeometry(2.6, 4.2, 0.3), matGold);
          winFrame.position.set(wx, wy, 4.05);
          facadeGroup.add(winFrame);

          const winGlass = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 3.8), matWarmWindow);
          winGlass.position.set(wx, wy, 4.22);
          facadeGroup.add(winGlass);

          // Rear garden-facing glowing windows (visible in Grand Finale panorama)
          const backFrame = new THREE.Mesh(new THREE.BoxGeometry(2.6, 4.2, 0.3), matGold);
          backFrame.position.set(wx, wy, -4.05);
          facadeGroup.add(backFrame);

          const backGlass = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 3.8), matWarmWindow);
          backGlass.position.set(wx, wy, -4.22);
          backGlass.rotation.y = Math.PI;
          facadeGroup.add(backGlass);
        });
      }
    });

    // Fairytale cylindrical side turrets & golden finials framing the palace skyline
    [
      { x: -42, h: 20, r: 3.1, spireH: 10 },
      { x: -16, h: 22, r: 2.5, spireH: 9.5 },
      { x: 16, h: 22, r: 2.5, spireH: 9.5 },
      { x: 42, h: 20, r: 3.1, spireH: 10 }
    ].forEach((tr) => {
      const tower = new THREE.Mesh(
        new THREE.CylinderGeometry(tr.r * 0.96, tr.r, tr.h, 18),
        matCreamStone
      );
      tower.position.set(tr.x, tr.h / 2, 0);
      tower.castShadow = true;
      facadeGroup.add(tower);

      const band = new THREE.Mesh(
        new THREE.TorusGeometry(tr.r * 1.02, 0.22, 10, 24),
        matGold
      );
      band.rotation.x = Math.PI / 2;
      band.position.set(tr.x, tr.h - 0.1, 0);
      facadeGroup.add(band);

      const spire = new THREE.Mesh(
        new THREE.ConeGeometry(tr.r * 1.18, tr.spireH, 18),
        matMansardRoof
      );
      spire.position.set(tr.x, tr.h + tr.spireH / 2, 0);
      facadeGroup.add(spire);

      const finial = new THREE.Mesh(new THREE.SphereGeometry(0.45, 10, 10), matGold);
      finial.position.set(tr.x, tr.h + tr.spireH + 0.35, 0);
      facadeGroup.add(finial);

      const towerWin = new THREE.Mesh(
        new THREE.PlaneGeometry(1.3, 2.5),
        matWarmWindow
      );
      towerWin.position.set(tr.x, tr.h - 4.2, -tr.r - 0.05);
      towerWin.rotation.y = Math.PI;
      facadeGroup.add(towerWin);
    });

    // Rear golden terrace trim & central glowing rose window
    const rearRoseWindow = new THREE.Mesh(new THREE.CircleGeometry(2.6, 24), matWarmWindow);
    rearRoseWindow.position.set(0, 12.2, -4.32);
    rearRoseWindow.rotation.y = Math.PI;
    facadeGroup.add(rearRoseWindow);

    const rearRoseRing = new THREE.Mesh(new THREE.TorusGeometry(2.65, 0.24, 12, 28), matGold);
    rearRoseRing.position.set(0, 12.2, -4.28);
    facadeGroup.add(rearRoseRing);

    const centerHeader = new THREE.Mesh(new THREE.BoxGeometry(16, 7.5, 8.5), matCreamStone);
    centerHeader.position.set(0, 12.25, 0);
    facadeGroup.add(centerHeader);

    const pediment = new THREE.Mesh(new THREE.ConeGeometry(10.5, 4.2, 4), matGold);
    pediment.rotation.y = Math.PI / 4;
    pediment.scale.set(1.15, 1, 0.45);
    pediment.position.set(0, 18.0, 1.5);
    facadeGroup.add(pediment);

    const centralDome = new THREE.Mesh(
      new THREE.SphereGeometry(6.8, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2),
      matMansardRoof
    );
    centralDome.position.set(0, 16, -2);
    facadeGroup.add(centralDome);

    const domeSpire = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.45, 6.5, 12), matGold);
    domeSpire.position.set(0, 25.5, -2);
    facadeGroup.add(domeSpire);

    [-6.8, -4.6, 4.6, 6.8].forEach((colX) => {
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.65, 14, 16), matWarmIvory);
      col.position.set(colX, 7, 4.3);
      col.castShadow = true;
      facadeGroup.add(col);

      const cap = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.7, 1.5), matGold);
      cap.position.set(colX, 14.1, 4.3);
      facadeGroup.add(cap);
    });

    scene.add(facadeGroup);

    // SCENE 2: GRAND DOORS
    const jambLeft = new THREE.Mesh(new THREE.BoxGeometry(0.9, 8.8, 1.8), matGold);
    jambLeft.position.set(-3.85, 4.4, 36);
    scene.add(jambLeft);

    const jambRight = new THREE.Mesh(new THREE.BoxGeometry(0.9, 8.8, 1.8), matGold);
    jambRight.position.set(3.85, 4.4, 36);
    scene.add(jambRight);

    const lintelTop = new THREE.Mesh(new THREE.BoxGeometry(8.8, 1.2, 2.0), matGold);
    lintelTop.position.set(0, 8.9, 36);
    scene.add(lintelTop);

    [-6.15, 6.15].forEach((wx) => {
      const sideWall = new THREE.Mesh(new THREE.BoxGeometry(3.7, 8.8, 1.8), matCreamStone);
      sideWall.position.set(wx, 4.4, 36);
      sideWall.castShadow = true;
      sideWall.receiveShadow = true;
      scene.add(sideWall);
    });

    const leftDoorPivot = new THREE.Group();
    leftDoorPivot.position.set(-3.4, 0, 36);
    const rightDoorPivot = new THREE.Group();
    rightDoorPivot.position.set(3.4, 0, 36);

    const buildPalaceDoorLeaf = (isLeft) => {
      const leafGroup = new THREE.Group();
      const offsetX = isLeft ? 1.7 : -1.7;

      const panel = new THREE.Mesh(new THREE.BoxGeometry(3.38, 8.4, 0.36), matDarkWalnut);
      panel.position.set(offsetX, 4.2, 0);
      panel.castShadow = true;
      leafGroup.add(panel);

      [2.1, 6.2].forEach((py) => {
        const moulding = new THREE.Mesh(new THREE.BoxGeometry(2.5, 3.1, 0.42), matGold);
        moulding.position.set(offsetX, py, 0);
        leafGroup.add(moulding);

        const innerWood = new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.8, 0.45), matDarkWalnut);
        innerWood.position.set(offsetX, py, 0);
        leafGroup.add(innerWood);
      });

      const crest = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.48, 20), matGold);
      crest.rotation.x = Math.PI / 2;
      crest.position.set(offsetX, 4.5, 0);
      leafGroup.add(crest);

      const handleX = isLeft ? 3.05 : -3.05;
      const handle = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.05, 12, 24), matChampagneGold);
      handle.position.set(handleX, 3.8, 0.28);
      leafGroup.add(handle);

      panel.userData = { interactType: 'grand_doors' };
      interactables.push(panel);
      return leafGroup;
    };

    leftDoorPivot.add(buildPalaceDoorLeaf(true));
    rightDoorPivot.add(buildPalaceDoorLeaf(false));
    scene.add(leftDoorPivot);
    scene.add(rightDoorPivot);

    sceneObjectsRef.current.leftDoorPivot = leftDoorPivot;
    sceneObjectsRef.current.rightDoorPivot = rightDoorPivot;

    const doorwaySpillLight = new THREE.PointLight('#ffcf75', 2.4, 24);
    doorwaySpillLight.position.set(0, 5.5, 32);
    scene.add(doorwaySpillLight);

    // SCENE 3 & 4: GALLERY & MEMORY FRAMES
    const interiorFloor = new THREE.Mesh(new THREE.PlaneGeometry(24, 76), matMarbleFloor);
    interiorFloor.rotation.x = -Math.PI / 2;
    interiorFloor.position.set(0, 0.01, -2);
    interiorFloor.receiveShadow = true;
    scene.add(interiorFloor);

    const royalRunner = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 74), matCarpet);
    royalRunner.rotation.x = -Math.PI / 2;
    royalRunner.position.set(0, 0.03, -1);
    royalRunner.receiveShadow = true;
    scene.add(royalRunner);

    const galleryCeiling = new THREE.Mesh(new THREE.PlaneGeometry(24, 56), matWarmIvory);
    galleryCeiling.rotation.x = Math.PI / 2;
    galleryCeiling.position.set(0, 12.5, 9);
    scene.add(galleryCeiling);

    [-10.2, 10.2].forEach((wallX) => {
      const mainWall = new THREE.Mesh(new THREE.BoxGeometry(0.8, 12.5, 54), matCreamStone);
      mainWall.position.set(wallX, 6.25, 9);
      mainWall.receiveShadow = true;
      scene.add(mainWall);

      const wainscot = new THREE.Mesh(new THREE.BoxGeometry(0.95, 2.6, 54), matDarkWalnut);
      wainscot.position.set(wallX, 1.3, 9);
      scene.add(wainscot);

      const goldChairRail = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.18, 54), matGold);
      goldChairRail.position.set(wallX, 2.65, 9);
      scene.add(goldChairRail);
    });

    for (let z = 30; z >= -14; z -= 8) {
      [-8.8, 8.8].forEach((colX) => {
        const pillar = new THREE.Mesh(
          new THREE.CylinderGeometry(0.45, 0.52, 11.8, 16),
          matWarmIvory
        );
        pillar.position.set(colX, 5.9, z);
        pillar.castShadow = true;
        scene.add(pillar);

        const base = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.6, 1.3), matGold);
        base.position.set(colX, 0.3, z);
        scene.add(base);

        const cap = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.65, 1.35), matGold);
        cap.position.set(colX, 11.9, z);
        scene.add(cap);
      });
    }

    [22, 6, -8].forEach((bz) => {
      [-5.6, 5.6].forEach((bx) => {
        const benchGroup = new THREE.Group();
        benchGroup.position.set(bx, 0, bz);
        const cushion = new THREE.Mesh(
          new THREE.BoxGeometry(1.2, 0.35, 3.2),
          matBurgundyVelvet
        );
        cushion.position.y = 0.75;
        benchGroup.add(cushion);

        const trim = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.12, 3.26), matGold);
        trim.position.y = 0.55;
        benchGroup.add(trim);
        scene.add(benchGroup);
      });
    });

    const chandelierPositionsZ = [26, 14, 2, -10];
    chandelierPositionsZ.forEach((cz) => {
      const chand = new THREE.Group();
      chand.position.set(0, 10.2, cz);

      const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.4, 8), matGold);
      chain.position.y = 1.2;
      chand.add(chain);

      const ring1 = new THREE.Mesh(new THREE.TorusGeometry(1.6, 0.09, 12, 24), matGold);
      ring1.rotation.x = Math.PI / 2;
      chand.add(ring1);

      const ring2 = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.07, 12, 20), matGold);
      ring2.rotation.x = Math.PI / 2;
      ring2.position.y = 0.55;
      chand.add(ring2);

      for (let i = 0; i < 8; i++) {
        const angle = (i / 8) * Math.PI * 2;
        const bulb = new THREE.Mesh(
          new THREE.SphereGeometry(0.14, 8, 8),
          new THREE.MeshBasicMaterial({ color: '#fff3c4' })
        );
        bulb.position.set(Math.cos(angle) * 1.6, 0.22, Math.sin(angle) * 1.6);
        chand.add(bulb);
      }

      const chandLight = new THREE.PointLight('#ffcf78', 1.25, 22);
      chandLight.position.set(0, -0.4, 0);
      chand.add(chandLight);

      scene.add(chand);
    });

    const rayMat = new THREE.MeshBasicMaterial({
      color: '#ffe49e',
      transparent: true,
      opacity: 0.065,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide
    });
    [24, 8, -6].forEach((rz) => {
      const rayCone = new THREE.Mesh(new THREE.ConeGeometry(3.2, 13, 16, 1, true), rayMat);
      rayCone.position.set(5.2, 6.2, rz);
      rayCone.rotation.z = Math.PI / 5.5;
      scene.add(rayCone);
    });

    const loadedFrameRefreshers = [];
    INITIAL_MEMORIES.forEach((mem, index) => {
      const frameGroup = new THREE.Group();
      frameGroup.position.set(mem.position.x, mem.position.y, mem.position.z);
      frameGroup.rotation.y = mem.position.rotY;

      const outerGold = new THREE.Mesh(new THREE.BoxGeometry(3.2, 4.0, 0.22), matGold);
      outerGold.castShadow = true;
      frameGroup.add(outerGold);

      const frameMat = new THREE.MeshBasicMaterial({
        map: createMemoryFrameCanvasTexture(mem, null)
      });
      const canvasMesh = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 3.5), frameMat);
      canvasMesh.position.z = 0.12;
      canvasMesh.userData = { interactType: 'memory', memoryIndex: index };
      frameGroup.add(canvasMesh);
      interactables.push(canvasMesh);

      let loadedMemImg = null;
      loadedFrameRefreshers.push(() => {
        if (frameMat.map) frameMat.map.dispose();
        frameMat.map = createMemoryFrameCanvasTexture(mem, loadedMemImg);
        frameMat.needsUpdate = true;
      });

      if (mem.imageUrl) {
        const memImg = new Image();
        memImg.onload = () => {
          loadedMemImg = memImg;
          if (frameMat.map) frameMat.map.dispose();
          frameMat.map = createMemoryFrameCanvasTexture(mem, memImg);
          frameMat.needsUpdate = true;
        };
        memImg.src = mem.imageUrl;
      }

      const lampBar = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.4, 8), matGold);
      lampBar.rotation.z = Math.PI / 2;
      lampBar.position.set(0, 2.25, 0.35);
      frameGroup.add(lampBar);

      scene.add(frameGroup);
    });

    // SCENE 5: PORTRAIT HALL
    const rotundaGroup = new THREE.Group();
    rotundaGroup.position.set(0, 0, -28);

    [-12.5, 12.5].forEach((rx) => {
      const rWall = new THREE.Mesh(new THREE.BoxGeometry(1.0, 12.5, 22), matBurgundyVelvet);
      rWall.position.set(rx, 6.25, 0);
      rotundaGroup.add(rWall);
    });

    const portraitDais = new THREE.Mesh(new THREE.CylinderGeometry(4.8, 5.2, 0.45, 32), matGold);
    portraitDais.position.set(0, 0.22, -3.2);
    rotundaGroup.add(portraitDais);

    const innerDais = new THREE.Mesh(
      new THREE.CylinderGeometry(4.5, 4.5, 0.5, 32),
      matBurgundyVelvet
    );
    innerDais.position.set(0, 0.25, -3.2);
    rotundaGroup.add(innerDais);

    const portraitHolder = new THREE.Group();
    portraitHolder.position.set(0, 4.9, -3.2);

    const masterOuterFrame = new THREE.Mesh(new THREE.BoxGeometry(4.6, 5.8, 0.35), matGold);
    masterOuterFrame.castShadow = true;
    portraitHolder.add(masterOuterFrame);

    const crownTopper = new THREE.Mesh(new THREE.ConeGeometry(0.75, 0.9, 6), matChampagneGold);
    crownTopper.position.set(0, 3.25, 0.1);
    portraitHolder.add(crownTopper);

    const portraitTex = createRoyalPortraitTexture(null);
    const portraitMat = new THREE.MeshBasicMaterial({ map: portraitTex });
    const portraitCanvasMesh = new THREE.Mesh(new THREE.PlaneGeometry(4.0, 5.2), portraitMat);
    portraitCanvasMesh.position.z = 0.2;
    portraitCanvasMesh.userData = { interactType: 'portrait' };
    portraitHolder.add(portraitCanvasMesh);
    interactables.push(portraitCanvasMesh);

    let loadedPortraitImg = null;
    const defaultPortraitImg = new Image();
    defaultPortraitImg.onload = () => {
      loadedPortraitImg = defaultPortraitImg;
      if (portraitMat.map) portraitMat.map.dispose();
      portraitMat.map = createRoyalPortraitTexture(defaultPortraitImg);
      portraitMat.needsUpdate = true;
    };
    defaultPortraitImg.src = './photo6.jpg';

    // Subtle sacred golden halo behind Princess Shruti's portrait frame
    const portraitHalo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowSpriteTex,
        color: '#ffdf8a',
        transparent: true,
        opacity: 0.44,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    portraitHalo.position.set(0, 0.2, -0.35);
    portraitHalo.scale.set(9.8, 11.4, 1);
    portraitHolder.add(portraitHalo);

    loadedFrameRefreshers.push(() => {
      if (portraitMat.map) portraitMat.map.dispose();
      portraitMat.map = createRoyalPortraitTexture(loadedPortraitImg);
      portraitMat.needsUpdate = true;
    });

    const portraitSpot = new THREE.PointLight('#ffdf91', 2.2, 16);
    portraitSpot.position.set(0, 3.8, 3.5);
    portraitHolder.add(portraitSpot);

    rotundaGroup.add(portraitHolder);

    [-3.4, 3.4].forEach((sx) => {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.14, 1.2, 12), matGold);
      post.position.set(sx, 0.6, 0.5);
      rotundaGroup.add(post);
    });

    scene.add(rotundaGroup);

    // SCENE 6: ROSE GARDEN
    const gardenGround = new THREE.Mesh(
      new THREE.PlaneGeometry(160, 110),
      new THREE.MeshStandardMaterial({ color: '#1f3622', roughness: 0.92 })
    );
    gardenGround.rotation.x = -Math.PI / 2;
    gardenGround.position.set(0, 0, -88);
    gardenGround.receiveShadow = true;
    scene.add(gardenGround);

    const gardenPath = new THREE.Mesh(new THREE.PlaneGeometry(6.8, 72), matCreamStone);
    gardenPath.rotation.x = -Math.PI / 2;
    gardenPath.position.set(0, 0.03, -74);
    gardenPath.receiveShadow = true;
    scene.add(gardenPath);

    const rosePinkMat = new THREE.MeshStandardMaterial({ color: '#e8b4bc', roughness: 0.5 });
    const deepRoseMat = new THREE.MeshStandardMaterial({ color: '#c95b76', roughness: 0.5 });
    const ivoryRoseMat = new THREE.MeshStandardMaterial({ color: '#fdfbf7', roughness: 0.5 });
    const roseMaterials = [rosePinkMat, deepRoseMat, ivoryRoseMat];

    [-44, -56, -68, -80].forEach((archZ) => {
      const archGroup = new THREE.Group();
      archGroup.position.set(0, 0, archZ);

      [-3.6, 3.6].forEach((ax) => {
        const col = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 4.8, 12), matGold);
        col.position.set(ax, 2.4, 0);
        archGroup.add(col);
      });

      const archTop = new THREE.Mesh(
        new THREE.TorusGeometry(3.6, 0.16, 12, 28, Math.PI),
        matGold
      );
      archTop.position.set(0, 4.8, 0);
      archGroup.add(archTop);

      for (let i = 0; i <= 10; i++) {
        const angle = (i / 10) * Math.PI;
        const rx = Math.cos(angle) * 3.6;
        const ry = 4.8 + Math.sin(angle) * 3.6;
        const bloom = new THREE.Mesh(
          new THREE.DodecahedronGeometry(0.32, 1),
          roseMaterials[i % roseMaterials.length]
        );
        bloom.position.set(rx, ry, (Math.random() - 0.5) * 0.3);
        archGroup.add(bloom);
      }

      scene.add(archGroup);
    });

    const swayingFoliage = [];
    for (let z = -42; z >= -94; z -= 5.5) {
      [-6.2, 6.2].forEach((bx, sideIdx) => {
        const bushGroup = new THREE.Group();
        bushGroup.position.set(bx + (Math.random() - 0.5) * 0.8, 0, z);

        const leafMound = new THREE.Mesh(new THREE.SphereGeometry(1.35, 12, 10), matHedge);
        leafMound.scale.set(1.2, 0.85, 1.1);
        leafMound.position.y = 0.85;
        leafMound.castShadow = true;
        bushGroup.add(leafMound);

        for (let r = 0; r < 9; r++) {
          const theta = (r / 9) * Math.PI * 2;
          const rose = new THREE.Mesh(
            new THREE.DodecahedronGeometry(0.22, 1),
            roseMaterials[(r + sideIdx) % roseMaterials.length]
          );
          rose.position.set(
            Math.cos(theta) * 1.1,
            1.1 + (r % 3) * 0.25,
            Math.sin(theta) * 0.95
          );
          bushGroup.add(rose);
        }

        scene.add(bushGroup);
        swayingFoliage.push(bushGroup);
      });
    }

    GARDEN_PLAQUES.forEach((plaque) => {
      const pGroup = new THREE.Group();
      pGroup.position.set(plaque.position.x, 0, plaque.position.z);
      pGroup.rotation.y = plaque.position.x < 0 ? Math.PI / 5 : -Math.PI / 5;

      const pedestal = new THREE.Mesh(
        new THREE.CylinderGeometry(0.42, 0.55, 1.35, 16),
        matCreamStone
      );
      pedestal.position.y = 0.675;
      pedestal.castShadow = true;
      pGroup.add(pedestal);

      const pedestalRing = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.05, 10, 24), matGold);
      pedestalRing.rotation.x = Math.PI / 2;
      pedestalRing.position.y = 1.34;
      pGroup.add(pedestalRing);

      const plaqueHolder = new THREE.Group();
      plaqueHolder.position.set(0, 1.58, 0);
      plaqueHolder.rotation.x = -Math.PI / 6;

      const brassPlate = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.96, 0.12), matGold);
      brassPlate.userData = { interactType: 'plaque', plaqueData: plaque };
      plaqueHolder.add(brassPlate);
      interactables.push(brassPlate);

      const plaqueMat = new THREE.MeshBasicMaterial({ map: createGardenPlaqueTexture(plaque) });
      const engravedFace = new THREE.Mesh(
        new THREE.PlaneGeometry(1.3, 0.86),
        plaqueMat
      );
      engravedFace.position.z = 0.066;
      engravedFace.userData = { interactType: 'plaque', plaqueData: plaque };
      plaqueHolder.add(engravedFace);
      interactables.push(engravedFace);

      loadedFrameRefreshers.push(() => {
        if (plaqueMat.map) plaqueMat.map.dispose();
        plaqueMat.map = createGardenPlaqueTexture(plaque);
        plaqueMat.needsUpdate = true;
      });

      pGroup.add(plaqueHolder);
      scene.add(pGroup);
    });

    // Redraw all 3D canvas typography once Google Fonts finish loading
    let sceneAlive = true;
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!sceneAlive) return;
        loadedFrameRefreshers.forEach((fn) => fn());
      });
    }

    // SCENE 7: ROYAL LETTER DESK
    const deskGroup = new THREE.Group();
    deskGroup.position.set(0, 0, -88.5);

    const deskTop = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.22, 1.8), matDarkWalnut);
    deskTop.position.y = 1.55;
    deskTop.castShadow = true;
    deskGroup.add(deskTop);

    const deskGoldTrim = new THREE.Mesh(new THREE.BoxGeometry(3.3, 0.1, 1.9), matGold);
    deskGoldTrim.position.y = 1.52;
    deskGroup.add(deskGoldTrim);

    [
      [-1.35, -0.7],
      [1.35, -0.7],
      [-1.35, 0.7],
      [1.35, 0.7]
    ].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.07, 1.5, 12), matDarkWalnut);
      leg.position.set(lx, 0.75, lz);
      deskGroup.add(leg);
    });

    const envelopeMesh = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.08, 0.65), matWarmIvory);
    envelopeMesh.position.set(0, 1.71, 0.1);
    envelopeMesh.rotation.y = 0.08;
    envelopeMesh.userData = { interactType: 'letter' };
    deskGroup.add(envelopeMesh);
    interactables.push(envelopeMesh);

    const waxSeal = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.11, 0.05, 16),
      new THREE.MeshStandardMaterial({ color: '#8b001a', roughness: 0.3, metalness: 0.2 })
    );
    waxSeal.position.set(0, 1.75, 0.12);
    waxSeal.userData = { interactType: 'letter' };
    deskGroup.add(waxSeal);
    interactables.push(waxSeal);

    const candelabra = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.22, 0.65, 12), matGold);
    candelabra.position.set(-1.1, 1.95, -0.35);
    deskGroup.add(candelabra);

    const deskLight = new THREE.PointLight('#ffcf70', 1.8, 12);
    deskLight.position.set(0, 2.8, 0.4);
    deskGroup.add(deskLight);

    scene.add(deskGroup);

    // SCENE 8: CROWN PAVILION
    const pavilionGroup = new THREE.Group();
    pavilionGroup.position.set(0, 0, -102.5);

    [
      { r: 7.2, h: 0.3, y: 0.15 },
      { r: 6.2, h: 0.3, y: 0.45 },
      { r: 5.2, h: 0.3, y: 0.75 }
    ].forEach((st) => {
      const step = new THREE.Mesh(
        new THREE.CylinderGeometry(st.r, st.r + 0.2, st.h, 36),
        matCreamStone
      );
      step.position.y = st.y;
      step.receiveShadow = true;
      pavilionGroup.add(step);
    });

    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2 + Math.PI / 6;
      const px = Math.cos(angle) * 4.5;
      const pz = Math.sin(angle) * 4.5;
      const pCol = new THREE.Mesh(
        new THREE.CylinderGeometry(0.32, 0.38, 6.2, 16),
        matWarmIvory
      );
      pCol.position.set(px, 3.9, pz);
      pCol.castShadow = true;
      pavilionGroup.add(pCol);
    }

    const pavilionRing = new THREE.Mesh(new THREE.TorusGeometry(4.5, 0.32, 16, 48), matGold);
    pavilionRing.rotation.x = Math.PI / 2;
    pavilionRing.position.y = 7.1;
    pavilionGroup.add(pavilionRing);

    const crownPedestal = new THREE.Mesh(
      new THREE.CylinderGeometry(0.72, 0.92, 1.55, 24),
      matWarmIvory
    );
    crownPedestal.position.y = 1.65;
    crownPedestal.castShadow = true;
    crownPedestal.userData = { interactType: 'crown' };
    pavilionGroup.add(crownPedestal);
    interactables.push(crownPedestal);

    const cushionMesh = new THREE.Mesh(
      new THREE.BoxGeometry(1.15, 0.28, 1.15),
      matBurgundyVelvet
    );
    cushionMesh.position.y = 2.5;
    cushionMesh.userData = { interactType: 'crown' };
    pavilionGroup.add(cushionMesh);
    interactables.push(cushionMesh);

    const crownGroup = new THREE.Group();
    crownGroup.position.set(0, 2.85, 0);

    const baseBand = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.065, 16, 36), matGold);
    baseBand.rotation.x = Math.PI / 2;
    crownGroup.add(baseBand);

    const upperBand = new THREE.Mesh(
      new THREE.TorusGeometry(0.51, 0.035, 12, 36),
      matChampagneGold
    );
    upperBand.rotation.x = Math.PI / 2;
    upperBand.position.y = 0.14;
    crownGroup.add(upperBand);

    const rubyMat = new THREE.MeshStandardMaterial({
      color: '#e0115f',
      roughness: 0.1,
      metalness: 0.4,
      emissive: '#6b052b',
      emissiveIntensity: 0.5
    });
    const pearlMat = new THREE.MeshStandardMaterial({
      color: '#fffdf9',
      roughness: 0.15,
      metalness: 0.2
    });

    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const r = 0.49;
      const sx = Math.cos(a) * r;
      const sz = Math.sin(a) * r;
      const spireH = i % 2 === 0 ? 0.46 : 0.3;

      const spire = new THREE.Mesh(new THREE.ConeGeometry(0.085, spireH, 8), matGold);
      spire.position.set(sx, 0.15 + spireH / 2, sz);
      crownGroup.add(spire);

      const pearl = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 12), pearlMat);
      pearl.position.set(sx, 0.16 + spireH, sz);
      crownGroup.add(pearl);

      const gem = new THREE.Mesh(new THREE.OctahedronGeometry(0.065, 0), rubyMat);
      gem.position.set(Math.cos(a) * 0.54, 0.05, Math.sin(a) * 0.54);
      crownGroup.add(gem);
    }

    const crownHitBox = new THREE.Mesh(
      new THREE.SphereGeometry(0.95, 12, 12),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    crownHitBox.userData = { interactType: 'crown' };
    crownGroup.add(crownHitBox);
    interactables.push(crownHitBox);

    const crownLight = new THREE.PointLight('#ffd86b', 2.2, 18);
    crownLight.position.set(0, 1.2, 0);
    crownGroup.add(crownLight);

    pavilionGroup.add(crownGroup);
    scene.add(pavilionGroup);

    sceneObjectsRef.current.crownGroup = crownGroup;
    sceneObjectsRef.current.crownLight = crownLight;

    // PARTICLES
    const dustCount = 420;
    const dustGeo = new THREE.BufferGeometry();
    const dustPos = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      dustPos[i * 3] = (Math.random() - 0.5) * 44;
      dustPos[i * 3 + 1] = 0.6 + Math.random() * 11;
      dustPos[i * 3 + 2] = 85 - Math.random() * 200;
    }
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    const dustPoints = new THREE.Points(
      dustGeo,
      new THREE.PointsMaterial({
        color: '#fae094',
        map: glowSpriteTex,
        size: 0.34,
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    scene.add(dustPoints);

    // Rose Garden warm floating fireflies
    const fireflyCount = 68;
    const fireflyGeo = new THREE.BufferGeometry();
    const fireflyPos = new Float32Array(fireflyCount * 3);
    const fireflyBase = [];
    for (let i = 0; i < fireflyCount; i++) {
      const fx = (Math.random() - 0.5) * 26;
      const fy = 0.9 + Math.random() * 5.2;
      const fz = -40 - Math.random() * 68;
      fireflyPos[i * 3] = fx;
      fireflyPos[i * 3 + 1] = fy;
      fireflyPos[i * 3 + 2] = fz;
      fireflyBase.push({ x: fx, y: fy, z: fz, phase: Math.random() * Math.PI * 2 });
    }
    fireflyGeo.setAttribute('position', new THREE.BufferAttribute(fireflyPos, 3));
    const fireflyMat = new THREE.PointsMaterial({
      color: '#ffe58f',
      map: glowSpriteTex,
      size: 0.62,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const fireflies = new THREE.Points(fireflyGeo, fireflyMat);
    scene.add(fireflies);

    // Floating Tangled-inspired Sky Lanterns rising above the garden & palace horizon
    const lanternTex = createLanternTexture();
    const lanternGeo = new THREE.CylinderGeometry(0.42, 0.3, 0.88, 10, 1, true);
    const lanternMat = new THREE.MeshBasicMaterial({
      map: lanternTex,
      transparent: true,
      opacity: 0.92,
      side: THREE.DoubleSide
    });
    const lanternMeshes = [];
    for (let i = 0; i < 30; i++) {
      const lg = new THREE.Group();
      const body = new THREE.Mesh(lanternGeo, lanternMat);
      lg.add(body);
      const glow = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: glowSpriteTex,
          color: '#ffce70',
          transparent: true,
          opacity: 0.42,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        })
      );
      glow.scale.set(2.4, 2.4, 1);
      lg.add(glow);

      const spreadSide = Math.random() < 0.5 ? -1 : 1;
      lg.position.set(
        spreadSide * (10 + Math.random() * 44),
        6 + Math.random() * 38,
        -118 + Math.random() * 195
      );
      lg.userData = {
        speedY: 0.018 + Math.random() * 0.028,
        phase: Math.random() * Math.PI * 2,
        driftAmp: 0.008 + Math.random() * 0.012
      };
      scene.add(lg);
      lanternMeshes.push(lg);
    }

    // Golden & Rose Fireworks Pool (visible behind the palace silhouette in Scene 9)
    const fireworkColors = ['#f3e5ab', '#ffd166', '#f48fb1', '#fff5d6', '#ffb7c5'];
    const fireworkParticlesPerBurst = 56;
    const fireworkBursts = [];
    const spawnFireworkBurst = (originX, originY, originZ, colorHex) => {
      const geo = new THREE.BufferGeometry();
      const positions = new Float32Array(fireworkParticlesPerBurst * 3);
      const velocities = [];
      for (let i = 0; i < fireworkParticlesPerBurst; i++) {
        positions[i * 3] = originX;
        positions[i * 3 + 1] = originY;
        positions[i * 3 + 2] = originZ;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        const speed = 0.24 + Math.random() * 0.38;
        velocities.push({
          vx: Math.sin(phi) * Math.cos(theta) * speed,
          vy: Math.cos(phi) * speed,
          vz: Math.sin(phi) * Math.sin(theta) * speed
        });
      }
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const mat = new THREE.PointsMaterial({
        color: colorHex,
        map: glowSpriteTex,
        size: 2.3,
        transparent: true,
        opacity: 1,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        fog: false
      });
      const pts = new THREE.Points(geo, mat);
      scene.add(pts);
      fireworkBursts.push({ pts, geo, mat, velocities, age: 0, maxAge: 1.9 + Math.random() * 0.6 });
    };
    let lastFireworkTime = 0;

    const petalCount = 110;
    const petalMeshes = [];
    const petalGeo = new THREE.CircleGeometry(0.14, 6);
    petalGeo.scale(1.4, 0.85, 1);
    for (let i = 0; i < petalCount; i++) {
      const pMesh = new THREE.Mesh(
        petalGeo,
        new THREE.MeshBasicMaterial({
          color: i % 2 === 0 ? '#f48fb1' : '#f8bbd0',
          side: THREE.DoubleSide
        })
      );
      pMesh.position.set(
        (Math.random() - 0.5) * 36,
        1.0 + Math.random() * 14,
        -35 - Math.random() * 85
      );
      pMesh.userData = {
        speedY: 0.012 + Math.random() * 0.018,
        driftX: (Math.random() - 0.5) * 0.02,
        rotSpeed: 0.015 + Math.random() * 0.025,
        phase: Math.random() * Math.PI * 2
      };
      scene.add(pMesh);
      petalMeshes.push(pMesh);
    }

    // INPUT LISTENERS
    const keysPressed = {};
    const handleKeyDown = (e) => {
      keysPressed[e.code] = true;
    };
    const handleKeyUp = (e) => {
      keysPressed[e.code] = false;
    };

    renderer.domElement.style.touchAction = 'none';
    let activePointerId = null;
    let pointerDownPos = { x: 0, y: 0 };
    let lastPointerPos = { x: 0, y: 0 };

    const handlePointerDown = (e) => {
      if (e.target !== renderer.domElement) return;
      sceneObjectsRef.current.isDraggingLook = true;
      activePointerId = e.pointerId;
      pointerDownPos = { x: e.clientX, y: e.clientY };
      lastPointerPos = { x: e.clientX, y: e.clientY };
      renderer.domElement.style.cursor = 'grabbing';
    };

    let lastHoverCheck = 0;
    const handlePointerMove = (e) => {
      if (!sceneObjectsRef.current.isDraggingLook) {
        if (e.pointerType === 'mouse' && e.target === renderer.domElement) {
          const now = performance.now();
          if (now - lastHoverCheck > 80) {
            lastHoverCheck = now;
            const rect = renderer.domElement.getBoundingClientRect();
            mouseVec.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
            mouseVec.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
            raycaster.setFromCamera(mouseVec, camera);
            const hits = raycaster.intersectObjects(interactables, false);
            renderer.domElement.style.cursor =
              hits.length > 0 && hits[0].distance < 26 ? 'pointer' : 'grab';
          }
        }
        return;
      }
      if (e.pointerId !== activePointerId) return;
      const dx = e.clientX - lastPointerPos.x;
      const dy = e.clientY - lastPointerPos.y;
      lastPointerPos = { x: e.clientX, y: e.clientY };

      const isTouch = e.pointerType === 'touch';
      const yawSpeed = isTouch ? 0.0095 : 0.0032;
      const pitchSpeed = isTouch ? 0.007 : 0.0025;

      const sc = sceneObjectsRef.current;
      sc.playerYaw -= dx * yawSpeed;
      sc.playerPitch = Math.max(-0.55, Math.min(0.55, sc.playerPitch - dy * pitchSpeed));
    };

    const raycaster = new THREE.Raycaster();
    const mouseVec = new THREE.Vector2();

    const handlePointerUp = (e) => {
      if (!sceneObjectsRef.current.isDraggingLook) return;
      sceneObjectsRef.current.isDraggingLook = false;
      renderer.domElement.style.cursor = 'grab';

      const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
      if (dist < 10 && e.target === renderer.domElement) {
        const rect = renderer.domElement.getBoundingClientRect();
        mouseVec.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        mouseVec.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

        raycaster.setFromCamera(mouseVec, camera);
        const hits = raycaster.intersectObjects(interactables, false);
        if (hits.length > 0 && hits[0].distance < 26) {
          const data = hits[0].object.userData;
          if (data.interactType === 'grand_doors') {
            handlersRef.current.handleOpenGrandDoors();
          } else if (data.interactType === 'memory') {
            handlersRef.current.focusMemoryFrame(data.memoryIndex);
          } else if (data.interactType === 'portrait') {
            if (audioRef.current) audioRef.current.playSparkle();
            setPortraitModalOpen(true);
            flyCameraTo({ x: 0, y: 4.5, z: -24.5 }, { x: 0, y: 4.9, z: -31.2 }, 1400);
          } else if (data.interactType === 'plaque') {
            handlersRef.current.focusPlaque(data.plaqueData);
          } else if (data.interactType === 'letter') {
            handlersRef.current.openRoyalLetter();
          } else if (data.interactType === 'crown') {
            handlersRef.current.handleClaimCrown();
          }
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);

    const handleResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    let animId;
    let lastProximityCheck = 0;
    let prevNow = performance.now();
    let prevFireworksActive = false;

    const animate = (now) => {
      animId = requestAnimationFrame(animate);
      const dt = Math.min(0.05, Math.max(0.001, (now - prevNow) * 0.001));
      prevNow = now;
      const t = now * 0.001;
      const sc = sceneObjectsRef.current;

      if (portraitHalo) {
        portraitHalo.material.opacity = 0.36 + Math.sin(t * 1.6) * 0.09;
      }

      if (sc.doorsOpening && sc.doorsOpenAmount < 1) {
        sc.doorsOpenAmount = Math.min(1, sc.doorsOpenAmount + dt * 0.54);
        const eased = 1 - Math.pow(1 - sc.doorsOpenAmount, 3);
        const targetAngle = eased * (Math.PI * 0.62);
        if (sc.leftDoorPivot) sc.leftDoorPivot.rotation.y = targetAngle;
        if (sc.rightDoorPivot) sc.rightDoorPivot.rotation.y = -targetAngle;
      }

      if (sc.crownGroup) {
        sc.crownGroup.rotation.y = t * (sc.crownClaimedAnim ? 1.15 : 0.45);
        if (sc.crownClaimedAnim && sc.crownHeightOffset < 1.15) {
          sc.crownHeightOffset = Math.min(1.15, sc.crownHeightOffset + dt * 0.48);
        }
        sc.crownGroup.position.y = 2.85 + sc.crownHeightOffset + Math.sin(t * 2.2) * 0.06;
        if (sc.crownClaimedAnim && sc.crownLight) {
          sc.crownLight.intensity = 3.8 + Math.sin(t * 4) * 0.6;
        }
      }

      swayingFoliage.forEach((bush, idx) => {
        bush.rotation.z = Math.sin(t * 1.4 + idx) * 0.022;
      });

      const stepFactor = dt * 60;
      petalMeshes.forEach((p) => {
        p.position.y -= p.userData.speedY * stepFactor;
        p.position.x += Math.sin(t + p.userData.phase) * 0.015 * stepFactor;
        p.rotation.x += p.userData.rotSpeed * stepFactor;
        p.rotation.y += p.userData.rotSpeed * 0.8 * stepFactor;
        if (p.position.y < 0.2) {
          p.position.y = 13.5;
        }
      });

      const posAttr = dustGeo.getAttribute('position');
      for (let i = 0; i < dustCount; i++) {
        let py = posAttr.getY(i) + 0.004 * stepFactor;
        if (py > 12) py = 0.6;
        posAttr.setY(i, py);
      }
      posAttr.needsUpdate = true;

      // Subtle twilight star shimmer
      starMat.opacity = 0.56 + Math.sin(t * 1.1) * 0.16;

      // Courtyard fountain water jet animation
      const fAttr = fountainDropGeo.getAttribute('position');
      for (let i = 0; i < fountainDropCount; i++) {
        const m = fountainDropMeta[i];
        const u = (t * m.speed + m.phase) % 1;
        if (m.isCenter) {
          const r = u * m.spread;
          const y = 3.85 + 2.8 * u - 3.3 * u * u;
          fAttr.setXYZ(i, Math.cos(m.angle) * r, y, Math.sin(m.angle) * r);
        } else {
          const r = 0.35 + u * m.spread;
          const y = 2.65 + 2.9 * u - 4.7 * u * u;
          fAttr.setXYZ(i, Math.cos(m.angle) * r, Math.max(0.88, y), Math.sin(m.angle) * r);
        }
      }
      fAttr.needsUpdate = true;

      fountainRipples.forEach((rip) => {
        const ru = (t * 0.55 + rip.userData.offset) % 1;
        const scale = 1 + ru * 3.1;
        rip.scale.set(scale, scale, 1);
        rip.material.opacity = (1 - ru) * 0.42;
      });

      // Rose Garden fireflies
      const ffAttr = fireflyGeo.getAttribute('position');
      for (let i = 0; i < fireflyCount; i++) {
        const b = fireflyBase[i];
        ffAttr.setXYZ(
          i,
          b.x + Math.sin(t * 0.7 + b.phase) * 0.7,
          b.y + Math.sin(t * 1.2 + b.phase * 1.7) * 0.45,
          b.z + Math.cos(t * 0.6 + b.phase) * 0.7
        );
      }
      ffAttr.needsUpdate = true;
      fireflyMat.opacity = 0.55 + Math.sin(t * 2.1) * 0.25;

      // Floating glowing sky lanterns
      lanternMeshes.forEach((lg) => {
        lg.position.y += lg.userData.speedY * dt * 60;
        lg.position.x += Math.sin(t * 0.45 + lg.userData.phase) * lg.userData.driftAmp * dt * 60;
        lg.rotation.y = Math.sin(t * 0.35 + lg.userData.phase) * 0.15;
        if (lg.position.y > 52) {
          lg.position.y = 4.5;
        }
      });

      // Immediate double opening salvo on entering Scene 9 + continuous finale bursts
      if (sc.fireworksActive && !prevFireworksActive) {
        spawnFireworkBurst(-24, 38, 48, '#f3e5ab');
        spawnFireworkBurst(24, 42, 52, '#f48fb1');
        lastFireworkTime = t;
        if (audioRef.current) audioRef.current.playFirework();
      }
      prevFireworksActive = sc.fireworksActive;

      if (sc.fireworksActive && t - lastFireworkTime > 1.25) {
        lastFireworkTime = t;
        const fx = (Math.random() - 0.5) * 72;
        const fy = 28 + Math.random() * 22;
        const fz = 42 + Math.random() * 24;
        const color = fireworkColors[Math.floor(Math.random() * fireworkColors.length)];
        spawnFireworkBurst(fx, fy, fz, color);
        if (audioRef.current) audioRef.current.playFirework();
      }

      const stepScale = dt * 60;
      const damp = Math.pow(0.985, stepScale);
      for (let b = fireworkBursts.length - 1; b >= 0; b--) {
        const burst = fireworkBursts[b];
        burst.age += dt;
        const progress = burst.age / burst.maxAge;
        if (progress >= 1) {
          scene.remove(burst.pts);
          burst.geo.dispose();
          burst.mat.dispose();
          fireworkBursts.splice(b, 1);
          continue;
        }
        const bPos = burst.geo.getAttribute('position');
        for (let i = 0; i < fireworkParticlesPerBurst; i++) {
          const v = burst.velocities[i];
          v.vx *= damp;
          v.vy = v.vy * damp - 0.0055 * stepScale;
          v.vz *= damp;
          bPos.setXYZ(
            i,
            bPos.getX(i) + v.vx * stepScale,
            bPos.getY(i) + v.vy * stepScale,
            bPos.getZ(i) + v.vz * stepScale
          );
        }
        bPos.needsUpdate = true;
        burst.mat.opacity = Math.max(0, 1 - Math.pow(progress, 1.35));
        burst.mat.size = 2.4 + progress * 1.25;
      }

      if (sc.cameraTween) {
        const tw = sc.cameraTween;
        const progress = Math.min(1, (now - tw.startTime) / tw.duration);
        const ease =
          progress < 0.5
            ? 4 * progress * progress * progress
            : 1 - Math.pow(-2 * progress + 2, 3) / 2;

        camera.position.lerpVectors(tw.startPos, tw.endPos, ease);
        const currentLook = new THREE.Vector3().lerpVectors(tw.startLookAt, tw.endLookAt, ease);
        camera.lookAt(currentLook);

        if (progress >= 1) {
          const endEuler = new THREE.Euler().setFromQuaternion(camera.quaternion, 'YXZ');
          sc.playerYaw = endEuler.y;
          sc.playerPitch = endEuler.x;
          const cb = tw.onComplete;
          sc.cameraTween = null;
          if (cb) cb();
        }
      } else if (!sc.modalOpen) {
        let moveZ = sc.moveState.forward;
        let moveX = sc.moveState.right;

        if (keysPressed['KeyW'] || keysPressed['ArrowUp']) moveZ += 1;
        if (keysPressed['KeyS'] || keysPressed['ArrowDown']) moveZ -= 1;
        if (keysPressed['KeyA'] || keysPressed['ArrowLeft']) moveX -= 1;
        if (keysPressed['KeyD'] || keysPressed['ArrowRight']) moveX += 1;

        const euler = new THREE.Euler(sc.playerPitch, sc.playerYaw, 0, 'YXZ');
        camera.quaternion.setFromEuler(euler);

        if (Math.abs(moveZ) > 0.05 || Math.abs(moveX) > 0.05) {
          const speed = 0.16;
          const forwardVec = new THREE.Vector3(0, 0, -1).applyAxisAngle(
            new THREE.Vector3(0, 1, 0),
            sc.playerYaw
          );
          const rightVec = new THREE.Vector3(1, 0, 0).applyAxisAngle(
            new THREE.Vector3(0, 1, 0),
            sc.playerYaw
          );

          const nextPos = camera.position
            .clone()
            .addScaledVector(forwardVec, moveZ * speed)
            .addScaledVector(rightVec, moveX * speed);

          if (!sc.doorsOpening && nextPos.z < 38.2 && camera.position.z >= 38.2) {
            nextPos.z = 38.2;
          }

          const maxHalfWidth = nextPos.z > 36 || nextPos.z < -38 ? 14 : 7.4;
          nextPos.x = Math.max(-maxHalfWidth, Math.min(maxHalfWidth, nextPos.x));
          nextPos.z = Math.max(-112, Math.min(86, nextPos.z));

          nextPos.y = 3.3 + Math.sin(t * 8.5) * 0.045;
          camera.position.copy(nextPos);

          if (audioRef.current) audioRef.current.playFootstep();
        }
      }

      if (now - lastProximityCheck > 180) {
        lastProximityCheck = now;
        const cz = camera.position.z;
        const cx = camera.position.x;

        let detected = null;

        if (!sc.doorsOpening && cz > 36 && cz < 50) {
          detected = {
            type: 'doors',
            title: 'Welcome, Your Highness.',
            subtitle: 'The doors are waiting for you.',
            buttonText: 'OPEN THE DOORS'
          };
        }

        if (!detected) {
          INITIAL_MEMORIES.forEach((m, idx) => {
            const dist = Math.hypot(cx - m.position.x, cz - m.position.z);
            if (dist < 7.5) {
              detected = {
                type: 'memory',
                memoryIndex: idx,
                title: `${m.code} — ${m.title}`,
                subtitle: 'Tap below to inspect this royal memory frame',
                buttonText: 'OPEN MEMORY CARD'
              };
            }
          });
        }

        if (!detected && Math.hypot(cx - 0, cz - -26) < 8.5) {
          detected = {
            type: 'portrait',
            title: 'Some princesses wear tikas too.',
            subtitle: 'The Sovereign Portrait of Princess Soni',
            buttonText: 'INSPECT ROYAL PORTRAIT'
          };
        }

        if (!detected) {
          GARDEN_PLAQUES.forEach((pl) => {
            const dist = Math.hypot(cx - pl.position.x, cz - pl.position.z);
            if (dist < 5.8) {
              detected = {
                type: 'plaque',
                plaque: pl,
                title: pl.title,
                subtitle: `"${pl.quote}"`,
                buttonText: 'READ ROYAL PLAQUE'
              };
            }
          });
        }

        if (!detected && Math.hypot(cx - 0, cz - -85.5) < 6.8) {
          detected = {
            type: 'letter',
            title: 'TO: HER ROYAL HIGHNESS SONI',
            subtitle: 'A wax-sealed royal letter rests upon the writing desk.',
            buttonText: 'OPEN ROYAL LETTER'
          };
        }

        if (!detected && Math.hypot(cx - 0, cz - -99) < 7.8) {
          detected = {
            type: 'crown',
            title: 'Every princess deserves her crown.',
            subtitle: 'The Royal Pavilion of Princess Soni',
            buttonText: 'CLAIM YOUR CROWN'
          };
        }

        setNearbyPrompt(detected);
      }

      renderer.render(scene, camera);
    };

    animId = requestAnimationFrame(animate);

    return () => {
      sceneAlive = false;
      cancelAnimationFrame(animId);
      fireworkBursts.forEach((b) => {
        scene.remove(b.pts);
        b.geo.dispose();
        b.mat.dispose();
      });
      glowSpriteTex.dispose();
      lanternTex.dispose();
      moonTex.dispose();
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
    };
  }, [flyCameraTo]);

  const setMobileMove = (forward, right) => {
    if ((forward !== 0 || right !== 0) && tourActiveRef.current) {
      stopGuidedTour();
    }
    sceneObjectsRef.current.moveState = { forward, right };
  };

  // Smart keyboard shortcuts: Escape closes active modal first, Arrows cycle Memories
  useEffect(() => {
    const onKey = (e) => {
      if (e.code === 'Escape') {
        if (activeMemoryIndex !== null) {
          stopGuidedTour();
          setActiveMemoryIndex(null);
        } else if (portraitModalOpen) {
          stopGuidedTour();
          setPortraitModalOpen(false);
        } else if (activePlaque) {
          stopGuidedTour();
          setActivePlaque(null);
        } else if (letterModalOpen) {
          stopGuidedTour();
          setLetterModalOpen(false);
        } else if (crownRevealCardOpen) {
          stopGuidedTour();
          setCrownRevealCardOpen(false);
        } else {
          setControlsModalOpen((prev) => !prev);
        }
      } else if (activeMemoryIndex !== null && e.code === 'ArrowLeft') {
        stopGuidedTour();
        focusMemoryFrame((activeMemoryIndex - 1 + memories.length) % memories.length);
      } else if (activeMemoryIndex !== null && e.code === 'ArrowRight') {
        stopGuidedTour();
        focusMemoryFrame((activeMemoryIndex + 1) % memories.length);
      } else if (stage === 'invitation' && (e.code === 'Enter' || e.code === 'Space')) {
        e.preventDefault();
        handleEnterPalace();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [
    activeMemoryIndex,
    activePlaque,
    crownRevealCardOpen,
    focusMemoryFrame,
    letterModalOpen,
    memories.length,
    portraitModalOpen,
    stage,
    stopGuidedTour
  ]);

  const currentMemory = activeMemoryIndex !== null ? memories[activeMemoryIndex] : null;
  const currentWaypointIdx = Math.max(
    0,
    SCENE_WAYPOINTS.findIndex((w) => w.id === activeWaypoint)
  );
  const journeyPercent = ((currentWaypointIdx + 1) / SCENE_WAYPOINTS.length) * 100;
  const activePlaqueIdx = activePlaque
    ? GARDEN_PLAQUES.findIndex((p) => p.id === activePlaque.id)
    : -1;

  if (webglError) {
    return (
      <div className="min-h-screen bg-[#24050e] text-[#fdfbf7] flex flex-col items-center justify-center p-8 text-center font-editorial">
        <Crown className="w-16 h-16 text-[#d4af37] mb-4 animate-crown-float" />
        <h1 className="font-display text-3xl font-bold tracking-[0.15em] text-[#f3e5ab] mb-2">
          THE DISNEY REGENCY
        </h1>
        <p className="max-w-md text-lg text-[#e8b4bc]">
          Happy Birthday, Your Highness Soni! Please enable hardware acceleration (WebGL) in
          your browser to explore your 3D Royal Palace.
        </p>
      </div>
    );
  }

  return (
    <div className="relative w-full h-[100dvh] overflow-hidden bg-[#1a040a] select-none font-editorial text-[#fdfbf7]">
      {/* 3D THREE.JS PALACE CANVAS */}
      <div
        ref={mountRef}
        style={{ touchAction: 'none' }}
        className={`w-full h-full touch-none transition-all duration-700 ${
          activeMemoryIndex !== null ||
          portraitModalOpen ||
          activePlaque !== null ||
          letterModalOpen ||
          crownRevealCardOpen
            ? 'blur-[4px] scale-[1.01] brightness-75'
            : ''
        }`}
      />

      {/* Subtle Golden Vignette Overlay */}
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          background:
            'radial-gradient(circle at center, transparent 58%, rgba(20, 3, 9, 0.65) 100%)'
        }}
      />

      {/* ====================================================================
          OPENING SEQUENCE — THE ROYAL INVITATION
      ==================================================================== */}
      {stage === 'invitation' && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-b from-[#1a040b] via-[#2e0713] to-[#170308] p-4 sm:p-6 text-center overflow-y-auto">
          <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-55">
            {[...Array(24)].map((_, i) => (
              <div
                key={i}
                className="absolute rounded-full bg-[#f3e5ab] animate-pulse"
                style={{
                  width: `${2 + (i % 4)}px`,
                  height: `${2 + (i % 4)}px`,
                  left: `${(i * 19) % 100}%`,
                  top: `${(i * 27) % 100}%`,
                  animationDuration: `${2.2 + (i % 3) * 0.7}s`,
                  boxShadow: '0 0 8px rgba(243, 229, 171, 0.75)'
                }}
              />
            ))}
          </div>

          <div className="animate-royal-fade-up relative max-w-xl w-full border border-[#d4af37]/55 bg-[#24050e]/88 backdrop-blur-md p-7 sm:p-12 rounded-sm shadow-[0_0_95px_rgba(212,175,55,0.2)] my-auto">
            <div className="absolute inset-2 border border-[#d4af37]/25 pointer-events-none" />
            <div className="corner-flourish corner-tl" />
            <div className="corner-flourish corner-tr" />
            <div className="corner-flourish corner-bl" />
            <div className="corner-flourish corner-br" />

            <div className="mx-auto mb-5 w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-[#d4af37] bg-[#3b0a18] flex items-center justify-center shadow-[0_0_32px_rgba(212,175,55,0.38)] animate-crown-float">
              <Crown className="w-8 h-8 sm:w-10 sm:h-10 text-[#f3e5ab]" />
            </div>

            <p className="font-display text-[10px] sm:text-xs tracking-[0.34em] uppercase text-[#e8b4bc] mb-2">
              A Royal Birthday Dedication
            </p>
            <h1 className="font-display text-2xl sm:text-5xl font-bold tracking-[0.14em] text-[#f3e5ab] mb-2 drop-shadow-[0_2px_18px_rgba(212,175,55,0.28)]">
              THE DISNEY REGENCY
            </h1>
            <p className="text-lg sm:text-2xl italic text-[#d8a7b1] mb-6 sm:mb-8">
              A Royal Experience for Princess Soni
            </p>

            <div className="max-w-xs mx-auto mb-6 sm:mb-8">
              <div className="flex items-center justify-between font-display text-[10px] sm:text-xs tracking-[0.22em] text-[#f3e5ab]/85 uppercase mb-2">
                <span>{loadingProgress >= 100 ? 'Your palace awaits' : 'Preparing your palace...'}</span>
                <span>{loadingProgress}%</span>
              </div>
              <div className="w-full h-1.5 bg-[#160308] border border-[#d4af37]/40 overflow-hidden rounded-full">
                <div
                  className="h-full bg-gradient-to-r from-[#b8860b] via-[#f3e5ab] to-[#d4af37] transition-all duration-300"
                  style={{ width: `${loadingProgress}%` }}
                />
              </div>
            </div>

            <div className="flex flex-col items-center gap-3">
              <button
                onClick={handleEnterPalace}
                className="btn-royal-gold font-display group relative inline-flex items-center gap-2 sm:gap-3 px-7 sm:px-9 py-3.5 sm:py-4 text-[#1f040b] font-bold tracking-[0.2em] text-xs sm:text-sm uppercase rounded-sm shadow-[0_0_35px_rgba(212,175,55,0.45)] hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-[#24050e]" />
                <span>Enter the Palace</span>
                <Sparkles className="w-4 h-4 text-[#24050e]" />
              </button>

              <button
                onClick={startGuidedTour}
                className="font-display inline-flex items-center gap-1.5 px-4 py-1.5 text-[10px] sm:text-[11px] tracking-[0.22em] uppercase text-[#f3e5ab]/80 hover:text-[#fdfbf7] border-b border-transparent hover:border-[#d4af37]/70 transition cursor-pointer"
              >
                <Play className="w-3 h-3 text-[#d4af37]" />
                <span>Or Sit Back for a Guided Tour</span>
              </button>
            </div>

            <p className="mt-6 text-xs sm:text-sm italic text-[#e8b4bc]/75">
              I hope your wait will be worth it.
            </p>
          </div>
        </div>
      )}

      {/* CINEMATIC INTRO SUBTITLE OVERLAY */}
      {stage === 'cinematic_intro' && (
        <div className="pointer-events-none fixed inset-x-0 top-20 z-30 flex flex-col items-center text-center px-4 animate-royal-fade-up">
          <p className="font-display text-[11px] tracking-[0.38em] uppercase text-[#f3e5ab] mb-1 drop-shadow">
            THE DISNEY REGENCY
          </p>
          <h2 className="text-2xl sm:text-4xl italic text-[#fdfbf7] drop-shadow-[0_4px_20px_rgba(0,0,0,0.8)]">
            Welcome home, Your Highness...
          </h2>
        </div>
      )}

      {/* ====================================================================
          TOP NAVIGATION & ROYAL AUDIO BAR (MOBILE READY)
      ==================================================================== */}
      {stage !== 'invitation' && (
        <header className="fixed top-0 inset-x-0 z-30 flex items-center justify-between px-3 sm:px-8 py-2.5 sm:py-3.5 bg-gradient-to-b from-[#1a040a]/95 via-[#1a040a]/65 to-transparent">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <div className="w-8 h-8 sm:w-9 sm:h-9 shrink-0 rounded-full border border-[#d4af37] bg-[#3b0a18]/90 flex items-center justify-center shadow-[0_0_15px_rgba(212,175,55,0.3)]">
              <Crown className="w-4 h-4 text-[#f3e5ab]" />
            </div>
            <div className="truncate">
              <div className="font-display text-[11px] sm:text-sm font-bold tracking-[0.15em] sm:tracking-[0.2em] text-[#f3e5ab] uppercase truncate">
                The Disney Regency
              </div>
              <div className="text-xs sm:text-[13px] text-[#e8b4bc] italic hidden sm:block truncate">
                {SCENE_WAYPOINTS.find((w) => w.id === activeWaypoint)?.description}
              </div>
            </div>
          </div>

          {/* Right Controls: All accessible on both Phone and Desktop */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              onClick={() => (tourActive ? stopGuidedTour() : startGuidedTour())}
              className={`font-display flex items-center gap-1.5 px-2.5 py-1.5 rounded-sm border text-[10px] sm:text-[11px] tracking-wider uppercase transition cursor-pointer ${
                tourActive
                  ? 'border-[#f3e5ab] bg-[#d4af37] text-[#1a040a] font-bold shadow-[0_0_18px_rgba(212,175,55,0.5)]'
                  : 'border-[#d4af37]/60 bg-[#3b0a18]/85 hover:bg-[#4a0e1e] text-[#f3e5ab]'
              }`}
              title={tourActive ? 'Pause Guided Royal Tour' : 'Start Guided Royal Tour'}
            >
              {tourActive ? (
                <>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#1a040a] animate-tour-dot" />
                  <Pause className="w-3 h-3" />
                  <span className="hidden sm:inline">Pause</span>
                </>
              ) : (
                <>
                  <Play className="w-3 h-3 text-[#d4af37]" />
                  <span>Tour</span>
                </>
              )}
            </button>

            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-sm border border-[#d4af37]/35 bg-[#24050e]/80">
              <Music className="w-3.5 h-3.5 text-[#d4af37]" />
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={musicVolume}
                onChange={(e) => {
                  const v = parseFloat(e.target.value);
                  setMusicVolume(v);
                  if (audioRef.current) audioRef.current.setVolume(v);
                }}
                className="w-20 accent-[#d4af37] cursor-pointer"
              />
            </div>

            <button
              onClick={() => {
                const next = !sfxEnabled;
                setSfxEnabled(next);
                if (audioRef.current) audioRef.current.setSfxEnabled(next);
              }}
              className={`px-2 py-1.5 rounded-sm border text-[10px] sm:text-xs tracking-wider uppercase transition cursor-pointer ${
                sfxEnabled
                  ? 'border-[#d4af37]/60 bg-[#3b0a18]/80 text-[#f3e5ab]'
                  : 'border-white/20 bg-black/50 text-white/40'
              }`}
              title="Toggle Sound Effects"
            >
              SFX
            </button>

            <button
              onClick={() => {
                const next = !isMuted;
                setIsMuted(next);
                if (audioRef.current) audioRef.current.setMuted(next);
              }}
              className="p-1.5 sm:p-2 rounded-sm border border-[#d4af37]/50 bg-[#3b0a18]/80 hover:bg-[#4a0e1e] text-[#f3e5ab] transition cursor-pointer"
              title={isMuted ? 'Unmute Audio' : 'Mute Audio'}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setControlsModalOpen(true)}
              className="p-1.5 sm:p-2 rounded-sm border border-[#d4af37]/50 bg-[#3b0a18]/80 hover:bg-[#4a0e1e] text-[#f3e5ab] transition cursor-pointer"
              title="Settings, Volume & Guide"
            >
              <HelpCircle className="w-4 h-4" />
            </button>
          </div>
        </header>
      )}

      {/* ====================================================================
          CONTEXTUAL FLOATING INTERACTION PROMPT (POSITIONED ABOVE MOBILE D-PAD)
      ==================================================================== */}
      {stage === 'exploring' &&
        nearbyPrompt &&
        activeMemoryIndex === null &&
        !portraitModalOpen &&
        !activePlaque &&
        !letterModalOpen &&
        !crownRevealCardOpen && (
          <div className="fixed inset-x-0 bottom-36 sm:bottom-20 z-30 flex justify-center px-3 pointer-events-none">
            <div className="pointer-events-auto max-w-sm sm:max-w-md w-full bg-[#24050e]/95 border border-[#d4af37] px-4 py-3.5 sm:px-6 sm:py-5 rounded-sm text-center shadow-[0_0_45px_rgba(0,0,0,0.9)] backdrop-blur-md">
              <p className="text-sm sm:text-xl font-bold text-[#f3e5ab] mb-0.5 line-clamp-1">
                {nearbyPrompt.title}
              </p>
              <p className="text-[11px] sm:text-sm italic text-[#e8b4bc] mb-3 line-clamp-2">
                {nearbyPrompt.subtitle}
              </p>

              <button
                onClick={() => {
                  if (nearbyPrompt.type === 'doors') {
                    handleOpenGrandDoors();
                  } else if (nearbyPrompt.type === 'memory') {
                    focusMemoryFrame(nearbyPrompt.memoryIndex);
                  } else if (nearbyPrompt.type === 'portrait') {
                    if (audioRef.current) audioRef.current.playSparkle();
                    setPortraitModalOpen(true);
                  } else if (nearbyPrompt.type === 'plaque') {
                    focusPlaque(nearbyPrompt.plaque);
                  } else if (nearbyPrompt.type === 'letter') {
                    openRoyalLetter();
                  } else if (nearbyPrompt.type === 'crown') {
                    handleClaimCrown();
                  }
                }}
                className="btn-royal-gold font-display inline-flex items-center gap-2 px-5 py-2 sm:px-6 sm:py-2.5 text-[#1f040b] font-bold text-[11px] sm:text-xs tracking-[0.18em] uppercase rounded-sm shadow-[0_0_25px_rgba(212,175,55,0.45)] active:scale-95 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{nearbyPrompt.buttonText}</span>
              </button>
            </div>
          </div>
        )}

      {/* ====================================================================
          MOBILE / TOUCH VIRTUAL JOYSTICK D-PAD (HIDDEN WHEN ANY CARD IS OPEN)
      ==================================================================== */}
      {stage !== 'invitation' &&
        stage !== 'final_reveal' &&
        activeMemoryIndex === null &&
        !portraitModalOpen &&
        !activePlaque &&
        !letterModalOpen &&
        !crownRevealCardOpen &&
        !controlsModalOpen && (
          <div
            style={{ touchAction: 'none', WebkitUserSelect: 'none', userSelect: 'none' }}
            onContextMenu={(e) => e.preventDefault()}
            className="fixed bottom-12 left-3 z-30 flex flex-col items-center gap-1 pointer-events-auto"
          >
            <button
              type="button"
              onPointerDown={(e) => {
                e.preventDefault();
                setMobileMove(1, 0);
              }}
              onPointerUp={() => setMobileMove(0, 0)}
              onPointerCancel={() => setMobileMove(0, 0)}
              onPointerLeave={() => setMobileMove(0, 0)}
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-sm bg-[#24050e]/95 border border-[#d4af37] flex items-center justify-center text-sm text-[#f3e5ab] shadow-lg active:bg-[#d4af37] active:text-[#24050e] cursor-pointer"
              title="Walk Forward (W)"
            >
              ▲
            </button>
            <div className="flex gap-1">
              <button
                type="button"
                onPointerDown={(e) => {
                  e.preventDefault();
                  setMobileMove(0, -1);
                }}
                onPointerUp={() => setMobileMove(0, 0)}
                onPointerCancel={() => setMobileMove(0, 0)}
                onPointerLeave={() => setMobileMove(0, 0)}
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-sm bg-[#24050e]/95 border border-[#d4af37] flex items-center justify-center text-sm text-[#f3e5ab] shadow-lg active:bg-[#d4af37] active:text-[#24050e] cursor-pointer"
                title="Step Left (A)"
              >
                ◀
              </button>
              <button
                type="button"
                onPointerDown={(e) => {
                  e.preventDefault();
                  setMobileMove(-1, 0);
                }}
                onPointerUp={() => setMobileMove(0, 0)}
                onPointerCancel={() => setMobileMove(0, 0)}
                onPointerLeave={() => setMobileMove(0, 0)}
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-sm bg-[#24050e]/95 border border-[#d4af37] flex items-center justify-center text-sm text-[#f3e5ab] shadow-lg active:bg-[#d4af37] active:text-[#24050e] cursor-pointer"
                title="Walk Backward (S)"
              >
                ▼
              </button>
              <button
                type="button"
                onPointerDown={(e) => {
                  e.preventDefault();
                  setMobileMove(0, 1);
                }}
                onPointerUp={() => setMobileMove(0, 0)}
                onPointerCancel={() => setMobileMove(0, 0)}
                onPointerLeave={() => setMobileMove(0, 0)}
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-sm bg-[#24050e]/95 border border-[#d4af37] flex items-center justify-center text-sm text-[#f3e5ab] shadow-lg active:bg-[#d4af37] active:text-[#24050e] cursor-pointer"
                title="Step Right (D)"
              >
                ▶
              </button>
            </div>
            <span className="text-[9px] tracking-widest uppercase text-[#f3e5ab] bg-[#1a040a]/80 px-1.5 py-0.5 rounded">
              Move / Drag Look
            </span>
          </div>
        )}

      {/* ====================================================================
          SCENE 4 MODAL — THE ROYAL GALLERY OF MEMORIES CARD VIEWER (SCROLLABLE ON PHONE)
      ==================================================================== */}
      {currentMemory && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-sm">
          <div className="animate-royal-modal relative max-w-3xl w-full bg-[#24050e] border-2 border-[#d4af37] rounded-sm shadow-[0_0_75px_rgba(212,175,55,0.32)]">
            <div className="corner-flourish corner-tl z-10" />
            <div className="corner-flourish corner-bl z-10" />
            <div className="corner-flourish corner-tr z-10" />
            <div className="corner-flourish corner-br z-10" />
            {/* Pinned directly to card corner so it never detaches on mobile */}
            <button
              onClick={() => {
                stopGuidedTour();
                setActiveMemoryIndex(null);
              }}
              className="absolute -top-3.5 -right-3.5 sm:top-3.5 sm:right-3.5 z-20 w-9 h-9 rounded-full bg-[#1a040a] border-2 border-[#d4af37] flex items-center justify-center text-[#f3e5ab] hover:bg-[#d4af37] hover:text-[#1a040a] shadow-lg transition cursor-pointer"
              aria-label="Close memory card"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="max-h-[85dvh] overflow-y-auto grid grid-cols-1 md:grid-cols-2">
              {/* Left Column: Photograph Display */}
              <div className="relative bg-[#160309] flex flex-col items-center justify-center p-4 sm:p-6 border-b md:border-b-0 md:border-r border-[#d4af37]/40">
                {currentMemory.imageUrl ? (
                  <img
                    src={currentMemory.imageUrl}
                    alt={currentMemory.title}
                    onError={handleImgError}
                    className="w-full max-h-56 sm:max-h-80 object-contain sm:object-cover border border-[#d4af37] ring-1 ring-[#f3e5ab]/25 rounded-sm shadow-[0_8px_32px_rgba(0,0,0,0.6)]"
                  />
                ) : (
                  <div className="w-full h-52 sm:h-80 border border-[#d4af37]/60 bg-gradient-to-b from-[#3b0a18] to-[#1a040a] flex flex-col items-center justify-center p-4 text-center rounded-sm">
                    <Crown className="w-10 h-10 sm:w-14 sm:h-14 text-[#d4af37] mb-2 opacity-90" />
                    <p className="font-display text-xs tracking-[0.25em] uppercase text-[#f3e5ab] mb-1">
                      {currentMemory.code}
                    </p>
                    <p className="text-lg font-bold text-[#fdfbf7] mb-1">
                      {currentMemory.title}
                    </p>
                  </div>
                )}
              </div>

              {/* Right Column: Editorial Memory Story & Navigation */}
              <div className="p-5 sm:p-8 flex flex-col justify-between bg-gradient-to-br from-[#2b0712] to-[#190309]">
                <div>
                  <div className="font-display text-[10px] sm:text-[11px] tracking-[0.28em] uppercase text-[#d4af37] mb-1">
                    The Royal Gallery of Memories
                  </div>
                  <div className="font-display text-xs tracking-[0.18em] text-[#e8b4bc] mb-3">
                    {currentMemory.code}
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold text-[#f3e5ab] mb-3 leading-snug">
                    {currentMemory.title}
                  </h3>

                  <div className="w-16 h-0.5 bg-gradient-to-r from-[#d4af37] to-transparent mb-4" />

                  <p className="text-base sm:text-xl leading-relaxed text-[#fdfbf7]/92 italic mb-6">
                    "{currentMemory.caption}"
                  </p>
                </div>

                {/* Previous / Next Memory Controls */}
                <div className="pt-3 border-t border-[#d4af37]/30 flex items-center justify-between gap-2">
                  <button
                    onClick={() => {
                      stopGuidedTour();
                      const prevIdx =
                        (activeMemoryIndex - 1 + memories.length) % memories.length;
                      focusMemoryFrame(prevIdx);
                    }}
                    className="font-display inline-flex items-center gap-1 px-3 py-2 border border-[#d4af37]/60 rounded-sm text-[11px] tracking-wider uppercase text-[#f3e5ab] hover:bg-[#d4af37] hover:text-[#1a040a] transition cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Prev</span>
                  </button>

                  <span className="font-display text-xs tracking-widest text-[#e8b4bc]">
                    {activeMemoryIndex + 1} / {memories.length}
                  </span>

                  <button
                    onClick={() => {
                      stopGuidedTour();
                      const nextIdx = (activeMemoryIndex + 1) % memories.length;
                      focusMemoryFrame(nextIdx);
                    }}
                    className="font-display inline-flex items-center gap-1 px-3 py-2 border border-[#d4af37]/60 rounded-sm text-[11px] tracking-wider uppercase text-[#f3e5ab] hover:bg-[#d4af37] hover:text-[#1a040a] transition cursor-pointer"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          SCENE 5 MODAL — THE ROYAL PORTRAIT HALL (SCROLLABLE ON PHONE)
      ==================================================================== */}
      {portraitModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-sm">
          <div className="animate-royal-modal relative max-w-lg w-full max-h-[88dvh] overflow-y-auto bg-[#24050e] border-2 border-[#d4af37] p-6 sm:p-8 rounded-sm text-center shadow-[0_0_85px_rgba(212,175,55,0.38)]">
            <div className="corner-flourish corner-tl" />
            <div className="corner-flourish corner-br" />
            <button
              onClick={() => {
                stopGuidedTour();
                setPortraitModalOpen(false);
              }}
              className="sticky sm:absolute top-2 right-2 ml-auto w-9 h-9 rounded-full bg-[#1a040a] border-2 border-[#d4af37] flex items-center justify-center text-[#f3e5ab] hover:bg-[#d4af37] hover:text-[#1a040a] transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <p className="font-display text-[11px] tracking-[0.32em] uppercase text-[#d4af37] mb-1">
              The Royal Portrait Hall
            </p>
            <h3 className="text-2xl sm:text-3xl font-bold text-[#f3e5ab] italic mb-5">
              "Some princesses wear tikas too."
            </h3>

            <div className="mx-auto w-56 h-72 sm:w-64 sm:h-80 p-1.5 border-2 border-[#d4af37] bg-[#1a040a] rounded-sm shadow-[0_0_40px_rgba(212,175,55,0.35)] mb-6">
              <div className="w-full h-full border border-[#f3e5ab]/50 overflow-hidden bg-[#3b0a18] flex items-center justify-center">
                {shrutiPortraitUrl ? (
                  <img
                    src={shrutiPortraitUrl}
                    alt="Princess Soni Royal Portrait"
                    onError={handleImgError}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="p-4 text-center">
                    <Crown className="w-12 h-12 text-[#f3e5ab] mx-auto mb-2" />
                    <p className="font-display text-base font-bold text-[#fdfbf7]">
                      HER ROYAL HIGHNESS
                    </p>
                    <p className="font-display text-lg font-bold text-[#d4af37] mb-2">
                      PRINCESS SONI
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center justify-center">
              <button
                onClick={() => {
                  setPortraitModalOpen(false);
                  navigateToWaypoint('garden');
                }}
                className="font-display w-full sm:w-auto px-6 py-2.5 border border-[#d4af37] text-[#f3e5ab] text-[11px] tracking-[0.22em] uppercase rounded-sm hover:bg-[#d4af37] hover:text-[#1a040a] transition cursor-pointer"
              >
                Enter the Rose Garden →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          SCENE 6 MODAL — INTERACTIVE ROSE GARDEN BRASS PLAQUE (SEQUENTIAL)
      ==================================================================== */}
      {activePlaque && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/72 backdrop-blur-sm">
          <div className="animate-royal-modal relative max-w-md w-full max-h-[85dvh] overflow-y-auto bg-gradient-to-b from-[#3d2914] via-[#2b1b0c] to-[#1f1207] border-2 border-[#d4af37] p-7 sm:p-9 rounded-sm text-center shadow-[0_0_65px_rgba(212,175,55,0.4)]">
            <div className="absolute inset-2 border border-[#f3e5ab]/30 pointer-events-none" />
            <div className="corner-flourish corner-tl" />
            <div className="corner-flourish corner-tr" />
            <div className="corner-flourish corner-bl" />
            <div className="corner-flourish corner-br" />
            <button
              onClick={() => {
                stopGuidedTour();
                setActivePlaque(null);
              }}
              className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-[#1f1207]/90 border border-[#d4af37]/70 flex items-center justify-center text-[#f3e5ab] hover:bg-[#d4af37] hover:text-[#1f1207] transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <Flower2 className="w-9 h-9 text-[#e8b4bc] mx-auto mb-3" />
            <p className="font-display text-[11px] tracking-[0.26em] uppercase text-[#d4af37] mb-2">
              {activePlaque.title}
            </p>
            <blockquote className="text-2xl sm:text-3xl font-semibold italic text-[#f3e5ab] my-4 leading-snug">
              "{activePlaque.quote}"
            </blockquote>
            <p className="text-sm text-[#e8b4bc] italic mb-6">{activePlaque.subtext}</p>
            {activePlaqueIdx >= 0 && activePlaqueIdx < GARDEN_PLAQUES.length - 1 ? (
              <button
                onClick={() => {
                  stopGuidedTour();
                  focusPlaque(GARDEN_PLAQUES[activePlaqueIdx + 1]);
                }}
                className="btn-royal-gold font-display px-6 py-2.5 text-[#1a040a] font-bold text-[11px] tracking-[0.2em] uppercase rounded-sm shadow-lg cursor-pointer"
              >
                Continue Through the Garden →
              </button>
            ) : (
              <button
                onClick={() => {
                  stopGuidedTour();
                  setActivePlaque(null);
                  openRoyalLetter();
                }}
                className="btn-royal-gold font-display px-6 py-2.5 text-[#1a040a] font-bold text-[11px] tracking-[0.2em] uppercase rounded-sm shadow-lg cursor-pointer"
              >
                Go to the Royal Letter →
              </button>
            )}
          </div>
        </div>
      )}

      {/* ====================================================================
          SCENE 7 MODAL — WAX-SEALED ENVELOPE → UNFURLING ROYAL PARCHMENT LETTER
      ==================================================================== */}
      {letterModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/82 backdrop-blur-sm">
          {letterPhase !== 'open' ? (
            <div className="animate-royal-modal relative max-w-md w-full bg-gradient-to-b from-[#3d0b1a] via-[#2c0713] to-[#1d040c] border-2 border-[#d4af37] p-8 sm:p-10 rounded-sm text-center shadow-[0_0_95px_rgba(212,175,55,0.42)]">
              <div className="absolute inset-2 border border-[#d4af37]/30 pointer-events-none" />
              <div className="corner-flourish corner-tl" />
              <div className="corner-flourish corner-tr" />
              <div className="corner-flourish corner-bl" />
              <div className="corner-flourish corner-br" />
              <button
                onClick={() => {
                  stopGuidedTour();
                  setLetterModalOpen(false);
                }}
                className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-[#1a040a] border border-[#d4af37]/70 flex items-center justify-center text-[#f3e5ab] hover:bg-[#d4af37] hover:text-[#1a040a] transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <p className="font-display text-[11px] tracking-[0.34em] uppercase text-[#d4af37] mb-2">
                By Royal Courier
              </p>
              <h3 className="font-display text-lg sm:text-xl font-bold tracking-[0.14em] text-[#f3e5ab] mb-1">
                TO: HER ROYAL HIGHNESS SONI
              </h3>
              <p className="text-base italic text-[#e8b4bc] mb-7">
                A sealed royal decree awaits your touch.
              </p>

              <button
                onClick={breakWaxSeal}
                className={`mx-auto w-24 h-24 rounded-full bg-gradient-to-br from-[#9e0b26] via-[#7a091e] to-[#4b0310] border-2 border-[#d4af37] flex flex-col items-center justify-center text-[#f3e5ab] cursor-pointer ${
                  letterPhase === 'breaking' ? 'animate-seal-crack' : 'animate-seal-pulse'
                }`}
                title="Break the Royal Wax Seal"
              >
                <Crown className="w-9 h-9 text-[#f3e5ab]" />
                <span className="font-display text-[9px] tracking-[0.2em] uppercase mt-0.5">
                  Break Seal
                </span>
              </button>

              <p className="mt-6 font-display text-[10px] tracking-[0.26em] uppercase text-[#f3e5ab]/70">
                {letterPhase === 'breaking' ? 'Unfurling parchment...' : 'Tap the wax seal to open'}
              </p>
            </div>
          ) : (
            <div
              className="animate-parchment-unfurl relative max-w-xl w-full max-h-[88dvh] overflow-y-auto p-6 sm:p-12 rounded-sm shadow-[0_0_95px_rgba(212,175,55,0.48)] border-4 border-[#c59b27] text-[#2c1810]"
              style={{
                background:
                  'radial-gradient(circle at center, #fdfbf7 0%, #f5ead6 70%, #e6d3b3 100%)'
              }}
            >
              <button
                onClick={() => {
                  stopGuidedTour();
                  setLetterModalOpen(false);
                }}
                className="sticky top-1 float-right w-8 h-8 rounded-full bg-[#3b0a18] text-[#f3e5ab] flex items-center justify-center hover:bg-[#591125] transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex flex-col items-center mb-5 clear-both">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#7a091e] border-2 border-[#d4af37] flex items-center justify-center shadow-md mb-2">
                  <Crown className="w-6 h-6 sm:w-7 sm:h-7 text-[#f3e5ab]" />
                </div>
                <p className="font-display text-[10px] sm:text-[11px] tracking-[0.28em] uppercase text-[#7a091e] font-bold text-center">
                  TO: HER ROYAL HIGHNESS SONI
                </p>
              </div>

              <div className="space-y-3.5 text-base sm:text-xl leading-relaxed font-editorial text-[#2c1810]">
                <p
                  className="animate-letter-line font-bold text-xl sm:text-2xl text-[#4a0e1e]"
                  style={{ animationDelay: '150ms' }}
                >
                  Dear Soni,
                </p>
                <p className="animate-letter-line" style={{ animationDelay: '350ms' }}>
                  Some people have a way of making even the simplest moments memorable. You're one
                  of those people.
                </p>
                <p className="animate-letter-line" style={{ animationDelay: '600ms' }}>
                  From your thoughtful way of looking at things to your brilliant little mind, from
                  your quick answers to your wonderfully unpredictable conversations, there's always
                  something that makes you unmistakably you.
                </p>
                <p className="animate-letter-line" style={{ animationDelay: '850ms' }}>
                  And honestly, a birthday as special as yours deserves a royal celebration all its
                  own!
                </p>
                <p
                  className="animate-letter-line font-bold text-[#7a091e] text-xl sm:text-2xl py-1 italic"
                  style={{ animationDelay: '1100ms' }}
                >
                  Happy Birthday, Your Highness.
                </p>
                <p className="animate-letter-line" style={{ animationDelay: '1350ms' }}>
                  May you always have reasons to smile, dreams worth chasing, adventures worth
                  remembering, and people who remind you how wonderful you are.
                </p>
                <div
                  className="animate-letter-line pt-3 text-right"
                  style={{ animationDelay: '1600ms' }}
                >
                  <p className="italic text-[#5c3a21]">With royal regards,</p>
                  <p className="font-display font-bold text-sm sm:text-base tracking-[0.12em] text-[#4a0e1e] uppercase">
                    Your Royal Kingdom.
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-center">
                <button
                  onClick={() => {
                    stopGuidedTour();
                    setLetterModalOpen(false);
                    navigateToWaypoint('crown');
                  }}
                  className="font-display w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#4a0e1e] text-[#f3e5ab] border border-[#d4af37] text-[11px] font-bold tracking-[0.18em] uppercase rounded-sm hover:bg-[#3b0a18] shadow-lg transition cursor-pointer"
                >
                  <Crown className="w-4 h-4 text-[#d4af37]" />
                  <span>Proceed to Crown Ceremony →</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ====================================================================
          SCENE 8 MODAL — CROWN CLAIMED & PERSONALIZED PORTRAIT REVEAL
      ==================================================================== */}
      {crownRevealCardOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
          <div className="animate-royal-modal relative max-w-md w-full max-h-[88dvh] overflow-y-auto bg-[#24050e]/95 border-2 border-[#d4af37] p-6 sm:p-8 rounded-sm text-center shadow-[0_0_95px_rgba(212,175,55,0.55)]">
            <div className="corner-flourish corner-tl" />
            <div className="corner-flourish corner-tr" />
            <div className="corner-flourish corner-bl" />
            <div className="corner-flourish corner-br" />
            <button
              onClick={() => {
                stopGuidedTour();
                setCrownRevealCardOpen(false);
              }}
              className="absolute top-3 right-3 w-8 h-8 rounded-full bg-[#1a040a] border border-[#d4af37] flex items-center justify-center text-[#f3e5ab] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <Crown className="w-10 h-10 sm:w-12 sm:h-12 text-[#f3e5ab] mx-auto mb-2 animate-crown-float" />
            <p className="font-display text-[11px] tracking-[0.32em] uppercase text-[#d4af37] mb-1">
              The Royal Coronation
            </p>
            <h3 className="font-display text-xl sm:text-2xl font-bold tracking-[0.08em] text-[#fdfbf7] mb-4">
              Her Royal Highness Soni
            </h3>

            {shrutiPortraitUrl && (
              <div className="mx-auto w-36 h-44 sm:w-44 sm:h-52 p-1 border-2 border-[#d4af37] bg-[#1a040a] rounded-sm mb-4 shadow-[0_0_32px_rgba(212,175,55,0.4)]">
                <img
                  src={shrutiPortraitUrl}
                  alt="Princess Soni"
                  onError={handleImgError}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <p className="text-base sm:text-lg italic text-[#e8b4bc] mb-5">
              "The crown is yours, Your Highness. May your kingdom forever shine in golden light."
            </p>

            <div className="flex flex-col gap-2.5">
              <button
                onClick={handleLaunchFinalReveal}
                className="btn-royal-gold font-display w-full py-3.5 text-[#1a040a] font-bold text-xs tracking-[0.18em] uppercase rounded-sm shadow-[0_0_35px_rgba(243,229,171,0.55)] hover:scale-[1.02] cursor-pointer"
              >
                Witness the Final Royal Reveal
              </button>

              <button
                onClick={handleDownloadCertificate}
                className="font-display w-full inline-flex items-center justify-center gap-2 py-2.5 border border-[#d4af37]/75 bg-[#3b0a18]/85 hover:bg-[#4a0e1e] text-[#f3e5ab] text-[11px] tracking-[0.18em] uppercase rounded-sm transition cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-[#d4af37]" />
                <span>
                  {certStatus === 'saving'
                    ? 'Preparing Certificate...'
                    : certStatus === 'saved'
                      ? 'Certificate Saved!'
                      : 'Save Royal Certificate'}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          FINAL SCENE (SCENE 9) — LOWER-BALANCED SO PALACE & FIREWORKS SHINE
      ==================================================================== */}
      {stage === 'final_reveal' && (
        <div className="pointer-events-none fixed inset-0 z-30 flex flex-col items-center justify-end pb-16 sm:pb-20 px-3 sm:px-4 text-center">
          <div className="animate-royal-fade-up pointer-events-auto relative max-w-2xl w-full max-h-[60dvh] overflow-y-auto bg-[#1a040a]/72 backdrop-blur-md border border-[#d4af37]/75 px-5 py-6 sm:px-10 sm:py-8 rounded-sm shadow-[0_0_85px_rgba(212,175,55,0.3)]">
            <div className="corner-flourish corner-tl" />
            <div className="corner-flourish corner-tr" />
            <div className="corner-flourish corner-bl" />
            <div className="corner-flourish corner-br" />

            <div className="mx-auto mb-2.5 w-11 h-11 sm:w-12 sm:h-12 rounded-full border-2 border-[#d4af37] bg-[#3b0a18]/90 flex items-center justify-center shadow-[0_0_25px_rgba(212,175,55,0.5)] animate-crown-float">
              <Crown className="w-5 h-5 sm:w-6 sm:h-6 text-[#f3e5ab]" />
            </div>

            <p className="font-display text-[10px] sm:text-xs tracking-[0.34em] uppercase text-[#e8b4bc] mb-1">
              The Disney Regency Proclaims
            </p>
            <h1 className="font-display text-2xl sm:text-4xl font-bold tracking-[0.14em] text-[#f3e5ab] mb-0.5 drop-shadow">
              HAPPY BIRTHDAY
            </h1>
            <h2 className="font-display text-lg sm:text-2xl font-bold tracking-[0.2em] text-[#fdfbf7] mb-3">
              PRINCESS SONI
            </h2>

            <div className="w-20 h-0.5 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent mx-auto mb-3" />

            <p className="text-base sm:text-xl italic text-[#f3e5ab] mb-5">
              "Your birthday has finally arrived. Stay magical, Your Highness."
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5">
              <button
                onClick={handleDownloadCertificate}
                className="btn-royal-gold font-display w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 text-[#1a040a] font-bold text-[11px] tracking-[0.16em] uppercase rounded-sm shadow-lg cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>
                  {certStatus === 'saving'
                    ? 'Saving...'
                    : certStatus === 'saved'
                      ? 'Saved!'
                      : 'Save Certificate'}
                </span>
              </button>

              <button
                onClick={() => {
                  setStage('exploring');
                  navigateToWaypoint('exterior');
                }}
                className="font-display w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 border border-[#d4af37] bg-[#3b0a18]/85 text-[#f3e5ab] font-bold text-[11px] tracking-[0.16em] uppercase rounded-sm hover:bg-[#4a0e1e] transition cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Replay</span>
              </button>

              <button
                onClick={() => {
                  setStage('exploring');
                  navigateToWaypoint('gallery');
                }}
                className="font-display w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 border border-[#d4af37]/60 bg-[#24050e]/85 text-[#f3e5ab] text-[11px] tracking-[0.16em] uppercase rounded-sm hover:bg-[#3b0a18] transition cursor-pointer"
              >
                <Compass className="w-3.5 h-3.5" />
                <span>Explore</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          CONTROLS, AUDIO VOLUME & PALACE GUIDE MODAL (INCLUDES MOBILE VOLUME)
      ==================================================================== */}
      {controlsModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
          <div className="animate-royal-modal relative max-w-md w-full max-h-[88dvh] overflow-y-auto bg-[#24050e] border-2 border-[#d4af37] p-6 sm:p-8 rounded-sm shadow-2xl">
            <div className="corner-flourish corner-tl" />
            <div className="corner-flourish corner-br" />
            <button
              onClick={() => setControlsModalOpen(false)}
              className="absolute top-3 right-3 w-8 h-8 rounded-full border border-[#d4af37] flex items-center justify-center text-[#f3e5ab] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="font-display text-lg sm:text-xl font-bold text-[#f3e5ab] tracking-[0.14em] uppercase mb-4">
              Royal Settings & Guide
            </h3>

            {/* Mobile-Accessible Music Volume Slider */}
            <div className="p-3.5 mb-5 rounded-sm border border-[#d4af37]/40 bg-[#3b0a18]/60">
              <div className="flex items-center justify-between font-display text-[11px] text-[#f3e5ab] uppercase tracking-wider mb-2">
                <span className="flex items-center gap-1.5">
                  <Music className="w-3.5 h-3.5 text-[#d4af37]" />
                  Royal Music Volume
                </span>
                <span>{Math.round(musicVolume * 100)}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={musicVolume}
                onChange={(e) => {
                  const v = parseFloat(e.target.value);
                  setMusicVolume(v);
                  if (audioRef.current) audioRef.current.setVolume(v);
                }}
                className="w-full accent-[#d4af37] cursor-pointer"
              />
            </div>

            <ul className="space-y-3 text-sm sm:text-base text-[#fdfbf7]/90 mb-6">
              <li className="flex items-start gap-2.5">
                <Move className="w-4 h-4 text-[#d4af37] shrink-0 mt-1" />
                <span>
                  <strong className="text-[#f3e5ab]">Walk Freely:</strong> Use the on-screen touch
                  arrows (bottom-left) or <strong>W, A, S, D</strong> keys to walk through every
                  room and garden.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Compass className="w-4 h-4 text-[#d4af37] shrink-0 mt-1" />
                <span>
                  <strong className="text-[#f3e5ab]">Look Around:</strong> Touch and drag anywhere
                  on the 3D palace to look around freely.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Play className="w-4 h-4 text-[#d4af37] shrink-0 mt-1" />
                <span>
                  <strong className="text-[#f3e5ab]">Guided Tour:</strong> Tap <em>Tour</em> in
                  the top bar to sit back and enjoy an automatic royal walkthrough ending in
                  fireworks.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Sparkles className="w-4 h-4 text-[#d4af37] shrink-0 mt-1" />
                <span>
                  <strong className="text-[#f3e5ab]">Jump to Any Room:</strong> Swipe the bottom
                  bar left/right to visit all 9 palace milestones.
                </span>
              </li>
            </ul>

            <button
              onClick={() => setControlsModalOpen(false)}
              className="btn-royal-gold font-display w-full py-2.5 text-[#1a040a] font-bold text-xs tracking-[0.2em] uppercase rounded-sm cursor-pointer"
            >
              Resume Royal Experience
            </button>
          </div>
        </div>
      )}

      {/* ====================================================================
          BOTTOM MILESTONE / SCENE SELECTOR HUD BAR (SWIPEABLE ON MOBILE)
      ==================================================================== */}
      {stage !== 'invitation' && (
        <nav className="fixed bottom-0 inset-x-0 z-30 bg-gradient-to-t from-[#160308] via-[#160308]/95 to-transparent pt-2.5 pb-2 px-2 sm:px-3">
          {/* Sleek Royal Journey Progress Line */}
          <div className="max-w-5xl mx-auto mb-1.5 h-[2px] bg-[#d4af37]/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#b8860b] via-[#f3e5ab] to-[#d4af37] transition-all duration-700 ease-out"
              style={{ width: `${journeyPercent}%` }}
            />
          </div>
          <div className="max-w-5xl mx-auto flex items-center justify-start sm:justify-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            {SCENE_WAYPOINTS.map((wp) => {
              const isActive = activeWaypoint === wp.id;
              return (
                <button
                  key={wp.id}
                  onClick={() => navigateToWaypoint(wp.id)}
                  className={`font-display shrink-0 px-2.5 sm:px-3 py-1.5 rounded-sm text-[9.5px] sm:text-[10.5px] tracking-wider uppercase transition cursor-pointer border ${
                    isActive
                      ? 'bg-[#d4af37] text-[#1a040a] border-[#f3e5ab] font-bold shadow-[0_0_15px_rgba(212,175,55,0.5)]'
                      : 'bg-[#2a0611]/90 text-[#f3e5ab]/85 border-[#d4af37]/35 hover:border-[#d4af37] hover:text-[#fdfbf7]'
                  }`}
                >
                  {wp.shortLabel}
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </div>
  );
}
