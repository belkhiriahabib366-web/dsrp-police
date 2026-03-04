// ========== ACTIVE NAVIGATION ==========
document.addEventListener('DOMContentLoaded', function() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage) {
            link.classList.add('active');
        }
    });
});

// ========== NAVBAR SCROLL EFFECT ==========
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(5, 5, 5, 0.98)';
        navbar.style.backdropFilter = 'blur(10px)';
    } else {
        navbar.style.background = 'rgba(10, 10, 10, 0.95)';
    }
});

// ========== SCROLL REVEAL ANIMATIONS ==========
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observer pour tous les cards
document.querySelectorAll('.rule-card, .rank-card, .robbery-card, .boosting-class, .radio-code-card, .quick-item, .etiquette-item').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'all 0.6s ease-out';
    observer.observe(card);
});

// ========== MOUSE MOVE EFFECT ==========
document.querySelectorAll('.rule-card').forEach(card => {
    card.addEventListener('mousemove', function(e) {
        const rect = this.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        
        const effect = this.querySelector('.rule-effect');
        if (effect) {
            effect.style.setProperty('--x', x + '%');
            effect.style.setProperty('--y', y + '%');
        }
    });
});

// ========== TYPING EFFECT ==========
const subtitle = document.querySelector('.hero-subtitle');
if (subtitle && window.location.pathname.includes('index.html')) {
    const text = subtitle.textContent;
    subtitle.textContent = '';
    let i = 0;
    
    function typeWriter() {
        if (i < text.length) {
            subtitle.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 50);
        }
    }
    
    setTimeout(typeWriter, 2000);
}

// ========== RANDOM PARTICLES ==========
function createParticles() {
    const hero = document.querySelector('.hero');
    if (!hero) return;
    
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.width = Math.random() * 3 + 'px';
        particle.style.height = particle.style.width;
        particle.style.background = `rgba(74, 107, 138, ${Math.random() * 0.5})`;
        particle.style.position = 'absolute';
        particle.style.borderRadius = '50%';
        particle.style.pointerEvents = 'none';
        particle.style.animation = `floatParticle ${5 + Math.random() * 10}s linear infinite`;
        particle.style.animationDelay = Math.random() * 5 + 's';
        hero.appendChild(particle);
    }
}

// Style pour les particules
const style = document.createElement('style');
style.textContent = `
    @keyframes floatParticle {
        from { transform: translateY(0) rotate(0deg); }
        to { transform: translateY(-100vh) rotate(360deg); }
    }
`;
document.head.appendChild(style);

// Lancer les particules
createParticles();

// ========== RADIO FREQUENCY ANIMATION ==========
const frequency = document.querySelector('.radio-frequency');
if (frequency) {
    setInterval(() => {
        const freq = (151.515 + Math.random() * 0.01).toFixed(3);
        frequency.textContent = freq + ' MHz';
    }, 100);
}

// ========== CONSOLE GREETING ==========
console.log('%c🚔 DSRP DS POLICE', 'color: #4a6b8a; font-size: 20px; font-weight: bold;');
console.log('%cWebsite loaded with effects!', 'color: white; font-size: 16px;');
console.log('%c🔥 10-18 and 10-90 have emergency effects', 'color: #ff1744; font-size: 14px;');