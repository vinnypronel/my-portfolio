// Small, dry mechanical cues for the hands-on controls. The context is created
// only after a gesture, so entering the room does not start audio playback.
export function deckSounds() {
  let context: AudioContext | null = null;

  function audio() {
    if (!context) context = new AudioContext();
    if (context.state === "suspended") void context.resume();
    return context;
  }

  function noise(ctx: AudioContext, start: number, duration: number,
    frequency: number, volume: number) {
    const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * duration), ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = frequency;
    filter.Q.value = 0.75;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(volume, start + 0.003);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    source.connect(filter).connect(gain).connect(ctx.destination);
    source.start(start);
    source.stop(start + duration);
  }

  function tap(frequency: number, volume: number, duration: number) {
    const ctx = audio();
    const start = ctx.currentTime;
    noise(ctx, start, duration, frequency * 2.3, volume * 0.7);
    const oscillator = ctx.createOscillator();
    oscillator.type = "triangle";
    oscillator.frequency.setValueAtTime(frequency, start);
    oscillator.frequency.exponentialRampToValueAtTime(frequency * 0.58, start + duration);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(volume, start);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    oscillator.connect(gain).connect(ctx.destination);
    oscillator.start(start);
    oscillator.stop(start + duration);
  }

  return {
    buttonDown(index: number) { tap([610, 460, 540][index], 0.055, 0.055); },
    buttonUp(index: number) { tap([850, 710, 760][index], 0.025, 0.035); },
    armLift() { tap(420, 0.045, 0.085); },
    armMove() {
      const ctx = audio();
      noise(ctx, ctx.currentTime, 0.065, 1250, 0.012);
    },
    armSettle() { tap(350, 0.065, 0.11); },
    dispose() { if (context) void context.close(); context = null; },
  };
}
