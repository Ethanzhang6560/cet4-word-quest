/* ============================================================
   Audio: tiny Web Audio synth + speech synthesis
   ============================================================ */
(function(){
  const WR = window.WR = window.WR || {};

  class SoundEngine {
    constructor(){
      this.ctx = null;
      this.master = null;
      this.enabled = true;
      this.volume = 0.22;
      this._last = 0;
    }
    ensure(){
      if (this.ctx) {
        if (this.ctx.state === 'suspended') this.ctx.resume();
        return;
      }
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.volume;
      this.master.connect(this.ctx.destination);
    }
    setEnabled(on){ this.enabled = !!on; }
    setVolume(v){ this.volume = Math.max(0, Math.min(1, v)); if (this.master) this.master.gain.value = this.volume; }
    _tone(freq, dur, type='square', gain=0.08, delay=0, slideTo=null){
      if (!this.enabled) return;
      this.ensure();
      if (!this.ctx) return;
      const t0 = this.ctx.currentTime + delay;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t0);
      if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t0 + dur);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(gain, t0 + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      osc.connect(g); g.connect(this.master);
      osc.start(t0); osc.stop(t0 + dur + 0.02);
    }
    _noise(dur=0.18, gain=0.05, delay=0){
      if (!this.enabled) return;
      this.ensure();
      if (!this.ctx) return;
      const t0 = this.ctx.currentTime + delay;
      const len = Math.floor(this.ctx.sampleRate * dur);
      const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i=0;i<len;i++) data[i] = (Math.random()*2-1) * (1 - i/len);
      const src = this.ctx.createBufferSource(); src.buffer = buf;
      const g = this.ctx.createGain(); g.gain.value = gain;
      const f = this.ctx.createBiquadFilter(); f.type='lowpass'; f.frequency.value=1400;
      src.connect(f); f.connect(g); g.connect(this.master); src.start(t0);
    }
    click(){ this._tone(620, .05, 'square', .035, 0, 520); }
    open(){ this._tone(420, .06, 'triangle', .04); this._tone(640, .09, 'triangle', .035, .05); }
    close(){ this._tone(520, .05, 'triangle', .03); this._tone(380, .08, 'triangle', .025, .04); }
    correct(combo=0){
      const base = 520 + Math.min(combo, 12) * 22;
      this._tone(base, .09, 'square', .045);
      this._tone(base * 1.25, .12, 'triangle', .04, .07);
      this._tone(base * 1.5, .16, 'triangle', .03, .14);
      this._noise(.06, .012);
    }
    wrong(){
      this._tone(180, .22, 'sawtooth', .05, 0, 90);
      this._tone(110, .26, 'square', .035, .03, 70);
      this._noise(.18, .03);
    }
    combo(n=5){
      this._tone(600 + n*18, .07, 'square', .04);
      this._tone(900 + n*18, .1, 'square', .035, .06);
    }
    levelUp(){
      const notes = [523, 659, 784, 1047, 1319];
      notes.forEach((f,i) => this._tone(f, .18, 'triangle', .06, i*.09));
      this._tone(1568, .35, 'sine', .04, .45);
    }
    victory(){
      const notes = [392, 523, 659, 784, 1047, 1319];
      notes.forEach((f,i) => this._tone(f, .22, 'square', .045, i*.11));
      this._tone(1568, .5, 'triangle', .05, .66);
      this._noise(.4, .02, .3);
    }
    defeat(){
      [392, 330, 262, 196].forEach((f,i) => this._tone(f, .3, 'triangle', .05, i*.14, f*.9));
    }
    coin(){ this._tone(988, .06, 'square', .04); this._tone(1319, .12, 'square', .035, .06); }
    hit(){ this._tone(140, .08, 'sawtooth', .04, 0, 80); this._noise(.06, .02); }
    heal(){ this._tone(440, .12, 'sine', .05); this._tone(660, .16, 'sine', .04, .08); this._tone(880, .2, 'sine', .03, .16); }
    freeze(){ this._tone(1200, .1, 'sine', .03); this._tone(800, .18, 'sine', .025, .08); }
    hint(){ this._tone(880, .05, 'triangle', .03); this._tone(1180, .08, 'triangle', .025, .04); }
    type(){ this._tone(700 + Math.random()*180, .025, 'square', .012); }
    tick(){ this._tone(880, .035, 'square', .02); }
  }

  const engine = new SoundEngine();

  const TTS = {
    voice: null,
    pick(){
      if (!('speechSynthesis' in window)) return null;
      const voices = window.speechSynthesis.getVoices();
      if (!voices.length) return null;
      const preferred = [
        /Samantha/i, /Google US English/i, /Microsoft Aria/i, /Microsoft Jenny/i,
        /Microsoft Zira/i, /Alex/i, /Daniel/i
      ];
      for (const re of preferred) {
        const v = voices.find(v => re.test(v.name));
        if (v) return v;
      }
      return voices.find(v => /^en[-_]/i.test(v.lang)) || null;
    },
    speak(text, opts={}){
      if (!text || !('speechSynthesis' in window)) return false;
      try {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(String(text));
        u.lang = 'en-US';
        u.rate = opts.rate != null ? opts.rate : 0.9;
        u.pitch = opts.pitch != null ? opts.pitch : 1;
        u.volume = 1;
        const v = this.voice || this.pick();
        if (v) u.voice = v;
        window.speechSynthesis.speak(u);
        return true;
      } catch(e){ return false; }
    },
    stop(){
      if ('speechSynthesis' in window) {
        try { window.speechSynthesis.cancel(); } catch(e){}
      }
    }
  };

  if ('speechSynthesis' in window) {
    TTS.pick();
    window.speechSynthesis.onvoiceschanged = () => { TTS.voice = TTS.pick(); };
  }

  WR.Audio = engine;
  WR.audio = engine;
  WR.TTS = TTS;
})();
