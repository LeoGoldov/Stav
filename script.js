// ===============================
// Анимация появления секций (Intersection Observer)
// ===============================
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target); // анимация только один раз
    }
  });
}, observerOptions);

// Наблюдаем за всеми секциями с классом fade-in
document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// ===============================
// Прелоадер
// ===============================
window.addEventListener('load', () => {
  const preloader = document.getElementById('preloader');
  if (preloader) {
    setTimeout(() => {
      preloader.classList.add('hidden');
    }, 600);
  }
});

// ===============================
// Счётчик статистики (анимация чисел)
// ===============================
function animateStats() {
  const statNumbers = document.querySelectorAll('.stat-number');
  
  statNumbers.forEach(stat => {
    const target = parseInt(stat.getAttribute('data-target'));
    const duration = 2000; // мс
    const step = Math.ceil(target / (duration / 16)); // ~60fps
    let current = 0;

    function updateNumber() {
      current += step;
      if (current >= target) {
        stat.textContent = target.toLocaleString('ru-RU');
        return;
      }
      stat.textContent = current.toLocaleString('ru-RU');
      requestAnimationFrame(updateNumber);
    }

    updateNumber();
  });
}

// Запускаем счётчики, когда секция статистики появляется в окне
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateStats();
      statsObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

const statsSection = document.querySelector('#stats');
if (statsSection) {
  statsObserver.observe(statsSection);
}

// ===============================
// Карточки с эффектом наклона (3D tilt)
// ===============================
document.querySelectorAll('[data-tilt]').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 15;
    const rotateY = (centerX - x) / 15;

    card.style.transform = `perspective(500px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(500px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    card.style.transition = 'transform 0.5s ease';
  });

  card.addEventListener('mouseenter', () => {
    card.style.transition = 'none';
  });
});

// ===============================
// Кнопка "Наверх" с плавным скроллом
// ===============================
const scrollTopBtn = document.getElementById('scrollTopBtn');

window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    scrollTopBtn.classList.add('visible');
  } else {
    scrollTopBtn.classList.remove('visible');
  }
});

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

// ===============================
// Параллакс-эффект для header при скролле
// ===============================
const headerEl = document.querySelector('header');

window.addEventListener('scroll', () => {
  const scrollPos = window.scrollY;
  if (scrollPos < 400) {
    headerEl.style.backgroundPositionY = `${scrollPos * 0.3}px`;
    headerEl.style.transform = `scale(${1 - scrollPos * 0.0005})`;
    headerEl.style.opacity = `${1 - scrollPos * 0.002}`;
  }
});

// ===============================
// Анимация плавающих точек (canvas particles)
// ===============================
function createParticles() {
  const canvas = document.createElement('canvas');
  canvas.id = 'particles-canvas';
  canvas.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: 0;
  `;
  document.body.prepend(canvas);

  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const particles = [];
  const particleCount = 50;

  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 3 + 1,
      speedX: (Math.random() - 0.5) * 0.5,
      speedY: (Math.random() - 0.5) * 0.5,
      color: `rgba(52, 152, 219, ${Math.random() * 0.3 + 0.1})`
    });
  }

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach(p => {
      p.x += p.speedX;
      p.y += p.speedY;

      if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
      if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();
    });

    requestAnimationFrame(animateParticles);
  }

  animateParticles();

  // Перерисовка при изменении размера окна
  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });
}

// Запускаем частицы только на устройствах без настройки prefers-reduced-motion
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
if (!prefersReducedMotion.matches) {
  createParticles();
}

// ===============================
// Анимация букв заголовка (эффект пишущей машинки)
// ===============================
function typeWriterEffect() {
  const h1 = document.querySelector('header h1');
  if (!h1) return;

  const originalText = h1.textContent;
  h1.textContent = '';

  let charIndex = 0;
  function typeChar() {
    if (charIndex < originalText.length) {
      h1.textContent += originalText[charIndex];
      charIndex++;
      setTimeout(typeChar, 50 + Math.random() * 50);
    }
  }

  // Задержка перед стартом
  setTimeout(typeChar, 1000);
}

// Запускаем пишущую машинку только если не выбрано reduced motion
if (!prefersReducedMotion.matches) {
  typeWriterEffect();
}

// ===============================
// Всплывающие подсказки (tooltip) для li с эмодзи — не требуется, просто декоративно
// ===============================

// ===============================
// Console-приветствие
// ===============================
console.log('%c Ставропольский край %c 💙 Добро пожаловать! ',
  'background:#2c3e50; color:white; font-size:16px; padding:8px 12px; border-radius:4px 0 0 4px;',
  'background:#3498db; color:white; font-size:16px; padding:8px 12px; border-radius:0 4px 4px 0;'
);
