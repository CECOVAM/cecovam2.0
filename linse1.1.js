 // Stat counters
    const statNumbers = document.querySelectorAll('.stat-num');
    const startCounting = (el) => {
        const target = parseInt(el.getAttribute('data-target'));
        if (isNaN(target)) return;
        let current = 0;
        const increment = target / 60;
        const update = () => {
            current += increment;
            if (current < target) {
                el.innerText = Math.floor(current);
                requestAnimationFrame(update);
            } else {
                el.innerText = target;
            }
        };
        update();
    };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                startCounting(el);
                observer.unobserve(el);
            }
        });
    }, { threshold: 0.3 });
    statNumbers.forEach(stat => observer.observe(stat));

    // WhatsApp CTA
    document.getElementById('whatsappBtn')?.addEventListener('click', () => {
        window.open('https://wa.me/521234567890?text=Hola%2C%20me%20interesa%20inscribirme%20en%20Ingenier%C3%ADa%20Mecatr%C3%B3nica', '_blank');
    });

    // Music mock (no actual audio but preserves UI interaction)
    const musicBtn = document.getElementById('music-btn');
    const playIcon = musicBtn?.querySelector('.icon-play');
    const pauseIcon = musicBtn?.querySelector('.icon-pause');
    const musicLabel = document.getElementById('music-label');
    let isPlaying = false;
    musicBtn?.addEventListener('click', () => {
        isPlaying = !isPlaying;
        if (playIcon && pauseIcon) {
            playIcon.style.display = isPlaying ? 'none' : 'block';
            pauseIcon.style.display = isPlaying ? 'block' : 'none';
        }
        if (musicLabel) musicLabel.innerText = isPlaying ? 'Pausa' : 'Música';
        musicBtn.classList.toggle('playing', isPlaying);
        // No actual audio to avoid cross-origin issues
    });
