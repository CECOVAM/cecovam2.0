const music = document.getElementById('bg-music');
const musicBtn = document.getElementById('music-btn');
const iconPlay = document.querySelector('.icon-play');
const iconPause = document.querySelector('.icon-pause');
const musicLabel = document.getElementById('music-label');

function toggleMusic() {
    if (music.paused) {
        music.play().then(() => {
            iconPlay.style.display = 'none';
            iconPause.style.display = 'block';
            musicBtn.classList.add('playing');
            musicLabel.textContent = 'Música ON';
        }).catch(e => {
            console.log('Audio requiere interacción del usuario');
            musicLabel.textContent = 'Click to play';
        });
    } else {
        music.pause();
        iconPlay.style.display = 'block';
        iconPause.style.display = 'none';
        musicBtn.classList.remove('playing');
        musicLabel.textContent = 'Música';
    }
}

musicBtn.addEventListener('click', toggleMusic);

// Configurar volumen
music.volume = 0.3;


const counters = document.querySelectorAll('.stat-num[data-target]');
const counterIO = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (!e.isIntersecting) return;
        const el = e.target;
        const target = parseInt(el.dataset.target);
        const duration = 1500;
        const startTime = performance.now();
        
        function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeOutCubic = 1 - Math.pow(1 - progress, 3);
            const currentValue = Math.floor(easeOutCubic * target);
            el.textContent = currentValue;
            
            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                el.textContent = target;
            }
        }
        
        requestAnimationFrame(updateCounter);
        counterIO.unobserve(el);
    });
}, { threshold: 0.5 });

counters.forEach(c => counterIO.observe(c));


document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === "#") return;
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

const drawerLinks = document.querySelectorAll('.drawer a');
const menuToggle = document.getElementById('menu-toggle');

drawerLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (menuToggle && menuToggle.checked) {
            menuToggle.checked = false;
        }
    });
});


window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    if (hero) {
        const scrolled = window.pageYOffset;
        hero.style.transform = `translateY(${scrolled * 0.2}px)`;
    }
});