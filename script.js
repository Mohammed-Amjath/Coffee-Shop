/* =========================
   DARK MODE TOGGLE + SAVE
========================= */

const toggle = document.getElementById('dark-mode-toggle');

function toggleDarkMode() {
  document.body.classList.toggle('dark-mode');

  const isDark = document.body.classList.contains('dark-mode');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');

  toggle.textContent = isDark ? '☀️' : '🌙';
}

function loadTheme() {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
    toggle.textContent = '☀️';
  }
}

toggle.addEventListener('click', toggleDarkMode);
window.addEventListener('load', loadTheme);


/* =========================
   SMOOTH SCROLL
========================= */

function smoothScroll(targetSelector) {
  const target = document.querySelector(targetSelector);
  if (target) {
    target.scrollIntoView({ behavior: 'smooth' });
  }
}

document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    smoothScroll(link.getAttribute('href'));
  });
});


/* =========================
   CONTACT FORM VALIDATION
========================= */

const contactForm = document.querySelector('.contact-form');

function isValidEmail(email) {
  const pattern = /^[^ ]+@[^ ]+\.[a-z]{2,}$/;
  return pattern.test(email);
}

function validateContactForm(name, email, message) {
  if (!name || !email || !message) {
    alert("Please fill all fields!");
    return false;
  }

  if (!isValidEmail(email)) {
    alert("Please enter a valid email address!");
    return false;
  }

  return true;
}

function showSuccessMessage(name) {
  alert(`Thank you, ${name}! Your message has been sent.`);
}

contactForm.addEventListener('submit', e => {
  e.preventDefault();

  const name = contactForm.querySelector('input[type="text"]').value.trim();
  const email = contactForm.querySelector('input[type="email"]').value.trim();
  const message = contactForm.querySelector('textarea').value.trim();

  if (!validateContactForm(name, email, message)) return;

  showSuccessMessage(name);
  contactForm.reset();
});


/* =========================
   SCROLL REVEAL ANIMATION
========================= */

function revealOnScroll() {
  document.querySelectorAll('.reveal').forEach(element => {
    const elementTop = element.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (elementTop < windowHeight - 100) {
      element.classList.add('active');
    }
  });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);
