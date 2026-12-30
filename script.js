document.documentElement.classList.add('js');

const header = document.querySelector('.site-header');
const menuButton = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function setMenu(open) {
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  header.classList.toggle('menu-open', open);
  document.body.style.overflow = open ? 'hidden' : '';
  mobileMenu.inert = !open;
}

setMenu(false);

menuButton.addEventListener('click', () => {
  setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
});

mobileMenu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenu(false));
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menuButton.focus();
  }
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 700 && menuButton.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
  }
});

function updateHeader() {
  header.classList.toggle('scrolled', window.scrollY > 24);
}

updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px' });

document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

const navLinks = document.querySelectorAll('.desktop-nav a');
const sections = document.querySelectorAll('#work, #about, #contact');
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navLinks.forEach((link) => {
        const active = link.getAttribute('href') === `#${entry.target.id}`;
        link.classList.toggle('active', active);
        if (active) {
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    }
  });
}, { rootMargin: '-30% 0px -55%', threshold: 0 });

sections.forEach((section) => sectionObserver.observe(section));

if (window.matchMedia('(pointer: fine)').matches && !reducedMotion.matches) {
  document.querySelectorAll('[data-tilt]').forEach((element) => {
    element.addEventListener('pointermove', (event) => {
      const bounds = element.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      element.style.setProperty('--rx', `${-y * 5}deg`);
      element.style.setProperty('--ry', `${x * 5}deg`);
    });

    element.addEventListener('pointerleave', () => {
      element.style.setProperty('--rx', '0deg');
      element.style.setProperty('--ry', '0deg');
    });
  });
}

const copyButton = document.querySelector('#copy-email');
const toast = document.querySelector('#toast');
let toastTimer;

copyButton.addEventListener('click', async () => {
  const emailAddress = 'mayarsayyaf@gmail.com';
  try {
    await navigator.clipboard.writeText(emailAddress);
  } catch {
    const input = document.createElement('textarea');
    input.value = emailAddress;
    input.style.position = 'fixed';
    input.style.opacity = '0';
    document.body.appendChild(input);
    input.select();
    document.execCommand('copy');
    input.remove();
  }
  copyButton.querySelector('.copy-label').textContent = 'Copied';
  toast.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('visible');
    copyButton.querySelector('.copy-label').textContent = 'Copy email';
  }, 2200);
});

const profileImage = document.querySelector('.profile-image-wrap img');
profileImage.addEventListener('error', () => {
  profileImage.hidden = true;
});

document.querySelector('#year').textContent = new Date().getFullYear();
