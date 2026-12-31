document.addEventListener('DOMContentLoaded', () => {
    const audio = document.getElementById('theme-song');
    const btn   = document.getElementById('sound-toggle');
    if (!audio || !btn) return;

    const saved = localStorage.getItem('music-on') === 'true';

    btn.setAttribute('aria-pressed', String(saved));
    btn.setAttribute('aria-label', saved ? 'Mute music' : 'Unmute music');

    // Try to start playback muted
    const tryPlay = audio.play();
    if (tryPlay && typeof tryPlay.catch === 'function') {
        tryPlay.catch(() => {
            // Autoplay blocked — button will be the way in
        });
    }


    if (saved) {
        audio.muted = false;
        audio.volume = 0.4;   // start gentle, not full blast
    } else {
        audio.muted = true;
        audio.volume = 0;
    }

    btn.addEventListener('click', () => {
        const nowOn = btn.getAttribute('aria-pressed') === 'true';
        const nextOn = !nowOn;

        if (nextOn) {
            audio.muted = false;
            // Ensure audio is actually playing (in case autoplay was blocked)
            if (audio.paused) {
                const p = audio.play();
                if (p && typeof p.catch === 'function') p.catch(() => {});
            }
            fadeVolume(audio, 0, 0.4, 400);
        } else {
            fadeVolume(audio, audio.volume, 0, 300, () => {
                audio.muted = true;
            });
        }

        btn.setAttribute('aria-pressed', String(nextOn));
        btn.setAttribute('aria-label', nextOn ? 'Mute music' : 'Unmute music');
        localStorage.setItem('music-on', String(nextOn));
    });
});

// Tiny volume fade so unmute isn't a jump-scare :p
function fadeVolume(el, from, to, duration, onDone) {
    const start = performance.now();
    const step = (now) => {
        const t = Math.min((now - start) / duration, 1);
        el.volume = from + (to - from) * t;
        if (t < 1) {
            requestAnimationFrame(step);
        } else if (onDone) {
            onDone();
        }
    };
    requestAnimationFrame(step);
}

