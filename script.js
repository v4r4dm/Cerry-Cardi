// ===========================
// NAVBAR scroll
// ===========================
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ===========================
// BURGER MENU
// ===========================
const burger  = document.getElementById('burger');
const mobNav  = document.getElementById('mobNav');
burger.addEventListener('click', () => mobNav.classList.toggle('open'));
function closeBurger() { mobNav.classList.remove('open'); }

// ===========================
// PRODUCT FILTER TABS
// ===========================
function filterProduct(cat, btn) {
  // update active tab
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');

  // show/hide cards
  document.querySelectorAll('.prod-card').forEach(card => {
    if (cat === 'all' || card.dataset.cat === cat) {
      card.classList.remove('hidden');
    } else {
      card.classList.add('hidden');
    }
  });
}

// ===========================
// TESTIMONI SLIDER
// ===========================
const testiItems = document.querySelectorAll('.testi-item');
const testiDots  = document.querySelectorAll('.tdot');
let testiCurrent = 0;

// set first active
testiItems[0].classList.add('active');

function showTesti(n) {
  testiItems[testiCurrent].classList.remove('active');
  testiDots[testiCurrent].classList.remove('active');
  testiCurrent = (n + testiItems.length) % testiItems.length;
  testiItems[testiCurrent].classList.add('active');
  testiDots[testiCurrent].classList.add('active');
}

function nextTesti() { showTesti(testiCurrent + 1); }
function prevTesti() { showTesti(testiCurrent - 1); }

testiDots.forEach((dot, i) => dot.addEventListener('click', () => showTesti(i)));

// auto slide testimoni setiap 4 detik
setInterval(nextTesti, 4000);

// ===========================
// FAQ ACCORDION
// ===========================
function toggleFaq(btn) {
  const answer  = btn.nextElementSibling;
  const isOpen  = btn.classList.contains('open');

  // tutup semua dulu
  document.querySelectorAll('.faq-q').forEach(q => {
    q.classList.remove('open');
    q.nextElementSibling.classList.remove('open');
  });

  // buka yang diklik (kalau belum open)
  if (!isOpen) {
    btn.classList.add('open');
    answer.classList.add('open');
  }
}

// ===========================
// REVEAL on scroll
// ===========================
const revealEls = document.querySelectorAll('.reveal');
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
revealEls.forEach(el => revealObs.observe(el));

// ===========================
// SMOOTH SCROLL
// ===========================
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 66, behavior: 'smooth' });
      closeBurger();
    }
  });
});
