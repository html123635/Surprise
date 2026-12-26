let birthdayAudioContext;
let currentBirthdaySong;

function playBirthdaySong() {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    try {
        birthdayAudioContext ||= new AudioContextClass();
        const context = birthdayAudioContext;
        if (context.state === 'suspended') context.resume().catch(() => {});

        if (currentBirthdaySong) currentBirthdaySong.disconnect();
        const volume = context.createGain();
        volume.gain.value = 0.15;
        volume.connect(context.destination);
        currentBirthdaySong = volume;

        const notes = [
            [392, 0.5], [392, 0.5], [440, 1], [392, 1], [523.25, 1], [493.88, 2],
            [392, 0.5], [392, 0.5], [440, 1], [392, 1], [587.33, 1], [523.25, 2],
            [392, 0.5], [392, 0.5], [783.99, 1], [659.25, 1], [523.25, 1], [493.88, 1], [440, 2],
            [698.46, 0.5], [698.46, 0.5], [659.25, 1], [523.25, 1], [587.33, 1], [523.25, 2]
        ];
        const beat = 60 / 145;
        let start = context.currentTime + 0.05;

        for (const [frequency, beats] of notes) {
            const duration = beats * beat;
            const oscillator = context.createOscillator();
            const envelope = context.createGain();
            oscillator.type = 'triangle';
            oscillator.frequency.value = frequency;
            envelope.gain.setValueAtTime(0.001, start);
            envelope.gain.linearRampToValueAtTime(1, start + 0.02);
            envelope.gain.exponentialRampToValueAtTime(0.001, start + duration * 0.9);
            oscillator.connect(envelope);
            envelope.connect(volume);
            oscillator.start(start);
            oscillator.stop(start + duration);
            start += duration;
        }

        setTimeout(() => {
            volume.disconnect();
            if (currentBirthdaySong === volume) currentBirthdaySong = null;
        }, (start - context.currentTime + 1) * 1000);
    } catch (error) {
        // The visual surprise still works if audio is unavailable.
    }
}
