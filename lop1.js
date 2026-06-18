// ==================== CURSOR PERSONALIZADO ====================
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursor-ring');
let mouseX = 0,
  mouseY = 0;
let ringX = 0,
  ringY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top = mouseY + 'px';
});

function animateRing() {
  ringX += (mouseX - ringX) * 0.12;
  ringY += (mouseY - ringY) * 0.12;
  ring.style.left = ringX + 'px';
  ring.style.top = ringY + 'px';
  requestAnimationFrame(animateRing);
}
animateRing();

// Hover en elementos clickeables
const clickables = document.querySelectorAll('a, button, .work-item, .service-card');
clickables.forEach((el) => {
  el.addEventListener('mouseenter', () => {
    cursor.style.width = '6px';
    cursor.style.height = '6px';
    ring.style.width = '56px';
    ring.style.height = '56px';
    ring.style.opacity = '0.4';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.width = '8px';
    cursor.style.height = '8px';
    ring.style.width = '36px';
    ring.style.height = '36px';
    ring.style.opacity = '0.6';
  });
});

// ==================== REDIRECCIÓN AL HACER CLIC EN LAS ESPECIALIDADES ====================
const workItems = document.querySelectorAll('.work-item');
workItems.forEach((item) => {
  item.addEventListener('click', (e) => {
    // Evitar que el clic se propague si hay elementos internos
    e.stopPropagation();
    const url = item.getAttribute('data-url');
    if (url) {
      window.location.href = url;
    }
  });
});

// ==================== REVEAL ANIMATION ====================
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
reveals.forEach((r) => observer.observe(r));

// ==================== PARALLAX HERO ====================
document.addEventListener('mousemove', (e) => {
  const bg = document.querySelector('.hero-bg');
  if (!bg) return;
  const x = (e.clientX / window.innerWidth - 0.5) * 18;
  const y = (e.clientY / window.innerHeight - 0.5) * 18;
  bg.style.transform = `translate(${x}px, ${y}px)`;
});

// ==================== NAVEGACIÓN ACTIVA ====================
const navItems = document.querySelectorAll('.nav-list li');
const sections = document.querySelectorAll('section');

function setActiveNav() {
  let current = '';
  const scrollPos = window.scrollY + 150;
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
      current = section.getAttribute('id');
    }
  });
  
  navItems.forEach(item => {
    item.classList.remove('active');
    const link = item.querySelector('a');
    if (link && link.getAttribute('href') === `#${current}`) {
      item.classList.add('active');
    }
  });
}

window.addEventListener('scroll', setActiveNav);
setActiveNav();

// ==================== SMOOTH SCROLL PARA ENLACES DEL NAV ====================
document.querySelectorAll('.nav-list a').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    if (targetId && targetId !== '#') {
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    }
  });
});

// ==================== EFECTO DE CARGA PARA EL HERO ====================
window.addEventListener('load', () => {
  document.body.style.opacity = '1';
});

window.addEventListener('pageshow', () => {
  const menuToggle = document.getElementById('menu-toggle');

  if (menuToggle) {
    menuToggle.checked = false;
  }
});