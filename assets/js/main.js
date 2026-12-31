// ======================================
// Mobile Navigation
// ======================================
const navToggle = document.getElementById('nav-toggle');
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.querySelectorAll('.nav a');

navToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
    navToggle.classList.toggle('active');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// ======================================
// Scroll Spy (Active Menu Link)
// ======================================
const sections = document.querySelectorAll('section[id]');

const setActiveLink = (id) => {
    navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
    });
};

const sectionObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                setActiveLink(entry.target.getAttribute('id'));
            }
        });
    },
    {
        root: null,
        rootMargin: '-40% 0px -55% 0px',
        threshold: 0
    }
);

sections.forEach((section) => sectionObserver.observe(section));

window.addEventListener('scroll', () => {
    // Limpa o destaque se voltar totalmente ao topo (Hero)
    if (window.scrollY < 100) {
        navLinks.forEach((link) => link.classList.remove('active'));
        return;
    }

    // Garante que "Contato" fique ativo ao chegar no final da página
    const isAtBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 10;

    if (isAtBottom) {
        setActiveLink('contact');
    }
}, { passive: true });

// ======================================
// Image Modal (Lightbox)
// ======================================
const modal = document.getElementById('imageModal');
const modalImage = document.getElementById('modalImage');

document.querySelectorAll('.zoomable-img').forEach(image => {
    image.addEventListener('click', () => {
        modal.classList.add('active');
        modalImage.src = image.src;
        modalImage.alt = image.alt;
    });
});

modal.addEventListener('click', () => {
    modal.classList.remove('active');
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        modal.classList.remove('active');
    }
});

// ======================================
// Theme Toggle
// ======================================
const savedTheme = localStorage.getItem('theme');

if (savedTheme) {
    document.documentElement.setAttribute('data-theme', savedTheme);
} else {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
}

const themeToggle = document.querySelector('.theme-toggle');

themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
});

// ======================================
// Experience Accordion
// ======================================
class ExperienceAccordion {
    constructor(el) {
        this.el = el;
        this.summary = el.querySelector('summary');
        this.content = el.querySelector('.experience-details__content');
        this.animation = null;
        this.isClosing = false;
        this.isExpanding = false;

        this.summary.addEventListener('click', (e) => this.onClick(e));
    }

    onClick(e) {
        e.preventDefault();
        this.el.style.overflow = 'hidden';

        if (this.isClosing || !this.el.open) {
            this.open();
        } else if (this.isExpanding || this.el.open) {
            this.shrink();
        }
    }

    shrink() {
        this.isClosing = true;
        const startHeight = `${this.el.offsetHeight}px`;
        const endHeight = `${this.summary.offsetHeight}px`;

        if (this.animation) this.animation.cancel();

        this.animation = this.el.animate(
            { height: [startHeight, endHeight] },
            { duration: 300, easing: 'cubic-bezier(0.4, 0, 0.2, 1)' }
        );

        this.animation.onfinish = () => this.onAnimationFinish(false);
        this.animation.oncancel = () => (this.isClosing = false);
    }

    open() {
        this.el.style.height = `${this.el.offsetHeight}px`;
        this.el.open = true;
        window.requestAnimationFrame(() => this.expand());
    }

    expand() {
        this.isExpanding = true;

        const contentStyles = window.getComputedStyle(this.content);
        const marginTop = parseFloat(contentStyles.marginTop) || 0;

        const startHeight = `${this.el.offsetHeight}px`;
        const endHeight = `${this.summary.offsetHeight + this.content.offsetHeight + marginTop}px`;

        if (this.animation) this.animation.cancel();

        this.animation = this.el.animate(
            { height: [startHeight, endHeight] },
            { duration: 350, easing: 'cubic-bezier(0.4, 0, 0.2, 1)' }
        );

        this.animation.onfinish = () => this.onAnimationFinish(true);
        this.animation.oncancel = () => (this.isExpanding = false);
    }

    onAnimationFinish(open) {
        this.el.open = open;
        this.animation = null;
        this.isClosing = false;
        this.isExpanding = false;
        this.el.style.height = this.el.style.overflow = '';
    }
}

document.querySelectorAll('.experience-details').forEach((el) => {
    new ExperienceAccordion(el);
});

const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = String(new Date().getFullYear());