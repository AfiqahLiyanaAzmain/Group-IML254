/* ============================================
   DAILY BREW - Main JavaScript (main.js)
   IML254: Introduction to Web Content Development
   ============================================ */

// === HAMBURGER MENU ===
const hamburger = document.getElementById('hamburger');
const mainNav   = document.getElementById('main-nav');

if (hamburger && mainNav) {
    hamburger.addEventListener('click', function () {
        mainNav.classList.toggle('open');
        const isOpen = mainNav.classList.contains('open');
        hamburger.setAttribute('aria-expanded', isOpen);
    });
}

// === ACTIVE NAV LINK ===
(function highlightActiveNav() {
    const path = window.location.pathname.split('/').pop() || 'index.html';
    const links = document.querySelectorAll('#main-nav a');
    links.forEach(link => {
        const href = link.getAttribute('href');
        if (href === path || (path === '' && href === 'index.html')) {
            link.classList.add('active');
        }
    });
})();

// === SMOOTH SCROLL for anchor links ===
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// === MENU TABS (menu.html) ===
function initMenuTabs() {
    const tabs = document.querySelectorAll('.menu-tab[data-cat]');
    const sections = document.querySelectorAll('.menu-section');
    if (!tabs.length) return;

    tabs.forEach(tab => {
        tab.addEventListener('click', function (e) {
            e.preventDefault();
            const cat = this.dataset.cat;
            tabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            if (cat === 'all') {
                sections.forEach(s => s.style.display = '');
            } else {
                sections.forEach(s => {
                    s.style.display = (s.dataset.cat === cat) ? '' : 'none';
                });
            }
        });
    });
}
initMenuTabs();

// === GALLERY LIGHTBOX ===
function initLightbox() {
    const items = document.querySelectorAll('.gallery-item[data-caption]');
    const lightbox = document.getElementById('lightbox');
    if (!lightbox || !items.length) return;

    const emojiEl = lightbox.querySelector('.lightbox-emoji');
    const imgEl = lightbox.querySelector('.lightbox-img');
    const captionEl = lightbox.querySelector('.lightbox-caption');
    const closeBtn = lightbox.querySelector('.lightbox-close');

    items.forEach(item => {
        item.addEventListener('click', function () {
            const photo = this.querySelector('img');
            if (photo) {
                imgEl.src = photo.src;
                imgEl.alt = photo.alt || '';
                imgEl.style.display = '';
                emojiEl.style.display = 'none';
            } else {
                emojiEl.textContent = this.dataset.emoji || '☕';
                emojiEl.style.display = '';
                imgEl.style.display = 'none';
                imgEl.src = '';
            }
            captionEl.textContent = this.dataset.caption || '';
            lightbox.classList.add('open');
        });
        item.setAttribute('tabindex', '0');
        item.addEventListener('keydown', e => { if (e.key === 'Enter') item.click(); });
    });

    closeBtn.addEventListener('click', () => lightbox.classList.remove('open'));
    lightbox.addEventListener('click', function (e) {
        if (e.target === this) this.classList.remove('open');
    });
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') lightbox.classList.remove('open');
    });
}
initLightbox();

// === FORM VALIDATION (contact.html, reservation.html, login.html, feedback.html) ===
function initForms() {
    document.querySelectorAll('form[data-validate]').forEach(form => {
    // Skip forms that have their own custom submit handler
    if (['reservation-form','contact-form','feedback-form','careers-form','loyalty-form'].indexOf(form.id) !== -1) return;
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            let valid = true;
            const required = form.querySelectorAll('[required]');
            required.forEach(field => {
                field.style.borderColor = '';
                if (!field.value.trim()) {
                    field.style.borderColor = '#c0392b';
                    valid = false;
                }
            });
            // Email check
            const emailField = form.querySelector('input[type="email"]');
            if (emailField && emailField.value) {
                const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRx.test(emailField.value)) {
                    emailField.style.borderColor = '#c0392b';
                    valid = false;
                }
            }
            const msg = form.querySelector('.form-msg');
            if (valid) {
                if (msg) {
                    msg.className = 'alert alert-success';
                    msg.textContent = form.dataset.successMsg || 'Thank you! Your submission was received.';
                    msg.style.display = '';
                }
                form.reset();
                setTimeout(() => { if (msg) msg.style.display = 'none'; }, 5000);
            } else {
                if (msg) {
                    msg.className = 'alert alert-error';
                    msg.textContent = 'Please fill in all required fields correctly.';
                    msg.style.display = '';
                }
            }
        });
    });
}
initForms();

// === NEWSLETTER FORM ===
function initNewsletter() {
    const form = document.getElementById('newsletter-form');
    if (!form) return;
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        const email = form.querySelector('input[type="email"]').value;
        const msg = document.getElementById('newsletter-msg');
        if (email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            msg.textContent = '✓ Thank you for subscribing!';
            msg.className = 'alert alert-success';
            msg.style.display = '';
            form.reset();
        } else {
            msg.textContent = 'Please enter a valid email address.';
            msg.className = 'alert alert-error';
            msg.style.display = '';
        }
        setTimeout(() => { msg.style.display = 'none'; }, 4000);
    });
}
initNewsletter();

// === COUNTER ANIMATION ===
function animateCounters() {
    const counters = document.querySelectorAll('.counter[data-target]');
    if (!counters.length) return;
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.dataset.target, 10);
                const suffix = el.dataset.suffix || '';
                let current = 0;
                const step = Math.ceil(target / 60);
                const interval = setInterval(() => {
                    current = Math.min(current + step, target);
                    el.textContent = current.toLocaleString() + suffix;
                    if (current >= target) clearInterval(interval);
                }, 25);
                observer.unobserve(el);
            }
        });
    }, { threshold: 0.5 });
    counters.forEach(c => observer.observe(c));
}
animateCounters();

// === SCROLL FADE IN ===
function initScrollReveal() {
    const els = document.querySelectorAll('.reveal');
    if (!els.length) return;
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });
    els.forEach(el => observer.observe(el));
}
initScrollReveal();

// === LOYALTY STAMP CARD ===
function initStampCard() {
    const btn = document.getElementById('add-stamp');
    const stamps = document.querySelectorAll('.stamp');
    if (!btn || !stamps.length) return;
    let count = 0;
    btn.addEventListener('click', function () {
        if (count < stamps.length) {
            stamps[count].classList.add('filled');
            stamps[count].textContent = '☕';
            count++;
        }
        if (count === stamps.length) {
            const reward = document.getElementById('stamp-reward');
            if (reward) reward.style.display = '';
            this.disabled = true;
            this.textContent = 'Reward Unlocked!';
        }
    });
}
initStampCard();

// === BACK TO TOP ===
(function initBackToTop() {
    const btn = document.getElementById('back-to-top');
    if (!btn) return;
    window.addEventListener('scroll', () => {
        btn.style.display = window.scrollY > 300 ? 'block' : 'none';
    });
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();

// === RESERVATION DATE/TIME VALIDATION ===
(function initReservation() {
    const dateInput = document.getElementById('res-date');
    if (!dateInput) return;
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
})();

// === SEARCH (simple highlight) ===
function initSearch() {
    const input = document.getElementById('search-input');
    const btn   = document.getElementById('search-btn');
    if (!input || !btn) return;
    btn.addEventListener('click', doSearch);
    input.addEventListener('keydown', e => { if (e.key === 'Enter') doSearch(); });
    function doSearch() {
        const query = input.value.trim().toLowerCase();
        const results = document.getElementById('search-results');
        if (!results) return;
        if (!query) { results.innerHTML = ''; return; }
        const pages = [
            { title: 'Home', url: 'index.html', kw: 'daily brew coffee shop welcome' },
            { title: 'About Us', url: 'about.html', kw: 'about history story team barista' },
            { title: 'Menu', url: 'menu.html', kw: 'menu coffee espresso latte cappuccino tea food cake' },
            { title: 'Drinks', url: 'menu-drinks.html', kw: 'hot cold coffee espresso americano latte mocha iced frappe smoothie juice tea' },
            { title: 'Food', url: 'menu-food.html', kw: 'food cake pastry sandwich croissant snack' },
            { title: 'Reservations', url: 'reservation.html', kw: 'book table reserve seat reservation' },
            { title: 'Gallery', url: 'gallery.html', kw: 'gallery photos pictures ambiance cafe' },
            { title: 'Events', url: 'events.html', kw: 'events live music open mic workshop' },
            { title: 'Loyalty Programme', url: 'loyalty.html', kw: 'loyalty rewards points stamp membership' },
            { title: 'News & Blog', url: 'blog.html', kw: 'news blog articles coffee tips recipes' },
            { title: 'Contact', url: 'contact.html', kw: 'contact address location phone email map' },
            { title: 'FAQ', url: 'faq.html', kw: 'faq questions answers delivery parking wifi' },
            { title: 'Careers', url: 'careers.html', kw: 'jobs careers hiring barista staff work' },
            { title: 'Feedback', url: 'feedback.html', kw: 'feedback review rating opinion survey' },
        ];
        const found = pages.filter(p => p.kw.includes(query) || p.title.toLowerCase().includes(query));
        if (found.length) {
            results.innerHTML = '<ul>' + found.map(p =>
                `<li><a href="${p.url}">${p.title}</a></li>`).join('') + '</ul>';
        } else {
            results.innerHTML = '<p style="color:#888">No results found for "<strong>' + query + '</strong>".</p>';
        }
    }
}
initSearch();
