// 빛과소금 — Main Application Entry
// 기독교 세계관 토론 플랫폼

import './style.css';
import { Router } from './router.js';
import { renderHome } from './pages/home.js';
import { renderContent } from './pages/content.js';
import { renderCategory } from './pages/category.js';
import { renderAbout } from './pages/about.js';

// --- App Initialization ---
const app = document.getElementById('app');
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.getElementById('nav-links');

// --- Router Setup ---
const router = new Router();

router.on('/', () => {
  renderHome(app);
  setActiveNav('home');
});

router.on('/content/:id', (params) => {
  renderContent(app, params);
  setActiveNav(null);
});

router.on('/category/:id', (params) => {
  renderCategory(app, params);
  setActiveNav('category');
});

router.on('/about', () => {
  renderAbout(app);
  setActiveNav('about');
});

// Set active link
function setActiveNav(page) {
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.dataset.page === page);
  });
}

// --- Scroll Effects ---
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  navbar.classList.toggle('scrolled', scrollY > 50);
  lastScroll = scrollY;
}, { passive: true });

// --- Mobile Menu Toggle ---
navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');

  // Animate hamburger to X
  const spans = navToggle.querySelectorAll('span');
  if (navLinks.classList.contains('open')) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }
});

// Close mobile menu on link click
navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    const spans = navToggle.querySelectorAll('span');
    spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  });
});

// --- Start Router ---
router.start();
