// Música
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
if (music) music.volume = 0.3;

// Contadores animados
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

// Smooth scroll para anclas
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

// Cerrar drawer al hacer clic en un enlace
const drawerLinks = document.querySelectorAll('.drawer a');
const menuToggle = document.getElementById('menu-toggle');

drawerLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (menuToggle && menuToggle.checked) {
            menuToggle.checked = false;
        }
    });
});

// Efecto parallax en hero
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    if (hero) {
        const scrolled = window.pageYOffset;
        hero.style.transform = `translateY(${scrolled * 0.2}px)`;
    }
});

// ═══════════════════════════════════════════
// BOTÓN WHATSAPP - NÚMERO DE LA ESCUELA
// ═══════════════════════════════════════════
const whatsappBtn = document.getElementById('whatsappBtn');
if (whatsappBtn) {
    whatsappBtn.addEventListener('click', () => {
        // CAMBIA ESTE NÚMERO POR EL WHATSAPP REAL DE TECSUM
        // Formato: código país + número (sin + ni espacios)
        // Ejemplo México: 521234567890
        const phoneNumber = '521234567890';
        const message = encodeURIComponent('Hola, estoy interesado(a) en la carrera de Enfermería en TECSUM. Me gustaría recibir más información sobre inscripciones.');
        window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
    });
}