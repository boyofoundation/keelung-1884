// js/engine/AudioEngine.js
import { eventBus } from '../core/EventBus.js';
import { store } from '../core/Store.js';

/**
 * AudioEngine - 純前端 Web Audio API 即時聲效與氛圍音樂程序化合成器
 * 100% 離線運行，無需任何外部音效或 MP3 檔案
 */
class AudioEngine {
  constructor() {
    this.ctx = null;
    this.isInitialized = false;
    this.masterGain = null;
    this.sfxGain = null;
    this.ambientGain = null;
    this.musicGain = null;

    // 環境音節點
    this.rainNode = null;
    this.rainFilter = null;
    this.currentAmbientType = null;

    // 背景音樂排程器
    this.musicInterval = null;
    this.currentScale = [];

    // 狀態設定
    this.isEnabled = true;
    this.musicVol = 0.6;
    this.sfxVol = 0.7;
  }

  /**
   * 使用者互動時解鎖 AudioContext
   */
  init() {
    if (this.isInitialized) {
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      return;
    }

    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();

      // 建立總混音器
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(1.0, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);

      // SFX 分軌
      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.setValueAtTime(this.sfxVol, this.ctx.currentTime);
      this.sfxGain.connect(this.masterGain);

      // Ambient 分軌
      this.ambientGain = this.ctx.createGain();
      this.ambientGain.gain.setValueAtTime(0.4, this.ctx.currentTime);
      this.ambientGain.connect(this.masterGain);

      // Music 分軌
      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.setValueAtTime(this.musicVol, this.ctx.currentTime);
      this.musicGain.connect(this.masterGain);

      this.isInitialized = true;
      console.log('[AudioEngine] Web Audio context initialized.');

      this.bindEvents();
    } catch (e) {
      console.warn('[AudioEngine] Web Audio not supported or blocked:', e);
    }
  }

  bindEvents() {
    eventBus.on('audio:playSfx', (sfxName) => this.playSfx(sfxName));
    eventBus.on('audio:setAmbient', (ambientType) => this.setAmbient(ambientType));
    eventBus.on('audio:stopAmbient', () => this.stopAmbient());
    eventBus.on('audio:playTheme', (faction) => this.startFactionMusic(faction));
    eventBus.on('audio:toggleMute', () => this.toggleMute());
  }

  ensureContext() {
    if (!this.isInitialized) {
      this.init();
    } else if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  toggleMute() {
    this.ensureContext();
    this.isEnabled = !this.isEnabled;
    if (this.masterGain) {
      this.masterGain.gain.setValueAtTime(this.isEnabled ? 1.0 : 0.0, this.ctx.currentTime);
    }
    return this.isEnabled;
  }

  /**
   * 播放各類音效 (程序化合成)
   */
  playSfx(type) {
    if (!this.isEnabled) return;
    this.ensureContext();
    if (!this.ctx) return;

    const t = this.ctx.currentTime;

    switch (type) {
      case 'click':
      case 'ui_click':
        this.synthClick(t);
        break;
      case 'page_turn':
      case 'parchment':
        this.synthParchment(t);
        break;
      case 'cannon':
      case 'artillery':
        this.synthCannon(t);
        break;
      case 'gunshot':
      case 'rifle':
        this.synthGunshot(t);
        break;
      case 'drum':
      case 'war_drum':
        this.synthWarDrum(t);
        break;
      case 'bugle_charge':
        this.synthBugle(t, [261.63, 329.63, 392.00, 523.25]); // C4-E4-G4-C5
        break;
      case 'qing_horn':
        this.synthQingHorn(t);
        break;
      case 'success':
        this.synthChime(t, [392, 523.25, 659.25, 783.99]); // G4-C5-E5-G5
        break;
      case 'warning':
      case 'danger':
        this.synthWarning(t);
        break;
      case 'water_splash':
        this.synthSplash(t);
        break;
      default:
        this.synthClick(t);
    }
  }

  // --- 合成各類程序化音效 ---

  synthClick(t) {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(800, t);
    osc.frequency.exponentialRampToValueAtTime(200, t + 0.04);
    gain.gain.setValueAtTime(0.3, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.04);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(t);
    osc.stop(t + 0.05);
  }

  synthParchment(t) {
    const bufferSize = this.ctx.sampleRate * 0.15;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.4));
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1200, t);
    filter.Q.setValueAtTime(1.5, t);
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.25, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.15);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);
    noise.start(t);
  }

  synthCannon(t) {
    // 砲聲：白噪聲衝擊波 + 超低頻 35Hz Sub-Bass 衰減
    const duration = 1.8;
    const bufferSize = this.ctx.sampleRate * duration;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.18));
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(600, t);
    filter.frequency.exponentialRampToValueAtTime(60, t + duration);

    const noiseGain = this.ctx.createGain();
    noiseGain.gain.setValueAtTime(0.9, t);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, t + duration);

    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(this.sfxGain);
    noise.start(t);

    // 低頻震波
    const osc = this.ctx.createOscillator();
    const oscGain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(90, t);
    osc.frequency.exponentialRampToValueAtTime(30, t + 0.8);
    oscGain.gain.setValueAtTime(0.8, t);
    oscGain.gain.exponentialRampToValueAtTime(0.001, t + 1.2);
    osc.connect(oscGain);
    oscGain.connect(this.sfxGain);
    osc.start(t);
    osc.stop(t + 1.2);
  }

  synthGunshot(t) {
    const duration = 0.35;
    const bufferSize = this.ctx.sampleRate * duration;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.08));
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1800, t);
    filter.frequency.exponentialRampToValueAtTime(200, t + duration);
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.8, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + duration);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);
    noise.start(t);
  }

  synthWarDrum(t) {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(110, t);
    osc.frequency.exponentialRampToValueAtTime(45, t + 0.3);
    gain.gain.setValueAtTime(0.7, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(t);
    osc.stop(t + 0.35);
  }

  synthBugle(t, notes) {
    notes.forEach((freq, idx) => {
      const start = t + idx * 0.18;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, start);

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1400, start);

      gain.gain.setValueAtTime(0, start);
      gain.gain.linearRampToValueAtTime(0.35, start + 0.03);
      gain.gain.setValueAtTime(0.3, start + 0.14);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.22);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(start);
      osc.stop(start + 0.23);
    });
  }

  synthQingHorn(t) {
    // 中式銅角號/大號聲 (沉雄微帶粗獷)
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc1.type = 'sawtooth';
    osc2.type = 'triangle';
    osc1.frequency.setValueAtTime(130.81, t); // C3
    osc2.frequency.setValueAtTime(131.5, t);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(450, t);
    filter.frequency.linearRampToValueAtTime(800, t + 0.4);
    filter.frequency.exponentialRampToValueAtTime(300, t + 1.2);

    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(0.4, t + 0.2);
    gain.gain.setValueAtTime(0.35, t + 0.8);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 1.3);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);

    osc1.start(t);
    osc2.start(t);
    osc1.stop(t + 1.3);
    osc2.stop(t + 1.3);
  }

  synthChime(t, notes) {
    notes.forEach((freq, idx) => {
      const start = t + idx * 0.12;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.3, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.6);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(start);
      osc.stop(start + 0.6);
    });
  }

  synthWarning(t) {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(300, t);
    osc.frequency.linearRampToValueAtTime(200, t + 0.15);
    osc.frequency.linearRampToValueAtTime(300, t + 0.3);
    gain.gain.setValueAtTime(0.35, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.45);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(t);
    osc.stop(t + 0.45);
  }

  synthSplash(t) {
    const duration = 0.5;
    const bufferSize = this.ctx.sampleRate * duration;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.25));
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(800, t);
    filter.frequency.linearRampToValueAtTime(350, t + duration);
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.4, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + duration);
    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);
    noise.start(t);
  }

  // --- 環境音：基隆冬雨、海浪、風聲 ---

  setAmbient(type) {
    if (!this.isEnabled) return;
    this.ensureContext();
    if (!this.ctx) return;
    if (this.currentAmbientType === type && this.rainNode) return;

    this.stopAmbient();
    this.currentAmbientType = type;

    // 建立粉紅/棕色噪聲生成長循環環境雨聲
    const bufferDuration = 5.0;
    const bufferSize = this.ctx.sampleRate * bufferDuration;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    
    let lastOut = 0.0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      // 模擬粉紅噪聲
      data[i] = (lastOut + (0.02 * white)) / 1.02;
      lastOut = data[i];
      data[i] *= 3.5;
    }

    this.rainNode = this.ctx.createBufferSource();
    this.rainNode.buffer = buffer;
    this.rainNode.loop = true;

    this.rainFilter = this.ctx.createBiquadFilter();
    this.rainFilter.type = 'lowpass';
    
    if (type === 'rain_heavy') {
      this.rainFilter.frequency.setValueAtTime(1400, this.ctx.currentTime);
      this.ambientGain.gain.setValueAtTime(0.45, this.ctx.currentTime);
    } else if (type === 'rain_light') {
      this.rainFilter.frequency.setValueAtTime(700, this.ctx.currentTime);
      this.ambientGain.gain.setValueAtTime(0.25, this.ctx.currentTime);
    } else if (type === 'ocean_wind') {
      this.rainFilter.frequency.setValueAtTime(450, this.ctx.currentTime);
      this.ambientGain.gain.setValueAtTime(0.3, this.ctx.currentTime);
    } else {
      this.rainFilter.frequency.setValueAtTime(900, this.ctx.currentTime);
      this.ambientGain.gain.setValueAtTime(0.3, this.ctx.currentTime);
    }

    this.rainNode.connect(this.rainFilter);
    this.rainFilter.connect(this.ambientGain);
    this.rainNode.start();
  }

  stopAmbient() {
    if (this.rainNode) {
      try {
        this.rainNode.stop();
        this.rainNode.disconnect();
      } catch (e) {}
      this.rainNode = null;
      this.currentAmbientType = null;
    }
  }

  // --- 程序化背景音樂合成 (Pentatonic / Solemn Chords) ---

  startFactionMusic(faction) {
    if (!this.isEnabled) return;
    this.ensureContext();
    if (!this.ctx) return;

    if (this.musicInterval) {
      clearInterval(this.musicInterval);
      this.musicInterval = null;
    }

    let notes = [];
    if (faction === 'qing') {
      // 宮商角徵羽 中國古典五聲五調 (D4, E4, G4, A4, C5, D5)
      notes = [293.66, 329.63, 392.00, 440.00, 523.25, 587.33];
    } else if (faction === 'france') {
      // 歐式小調沉思 (A3, C4, D4, E4, F4, G4, A4)
      notes = [220.00, 261.63, 293.66, 329.63, 349.23, 392.00, 440.00];
    } else {
      // 原民/海洋島嶼五聲調 (G3, B3, D4, E4, G4, B4)
      notes = [196.00, 246.94, 293.66, 329.63, 392.00, 493.88];
    }

    let step = 0;
    const playNote = () => {
      if (!this.isEnabled || !this.ctx) return;
      const t = this.ctx.currentTime;
      const freq = notes[Math.floor(Math.random() * notes.length)];
      
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      osc.type = faction === 'france' ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, t);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(800, t);

      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.12, t + 0.2);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 2.0);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.musicGain);

      osc.start(t);
      osc.stop(t + 2.1);
      step++;
    };

    // 每 1.8 秒產生一個溫和的調和音符
    playNote();
    this.musicInterval = setInterval(playNote, 1800);
  }

  stopMusic() {
    if (this.musicInterval) {
      clearInterval(this.musicInterval);
      this.musicInterval = null;
    }
  }
}

export const audioEngine = new AudioEngine();
