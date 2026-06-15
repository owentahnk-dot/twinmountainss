// Loads shared header/footer partials and wires up shared interactions.

async function loadPartial(selector, url) {
  const target = document.querySelector(selector);
  if (!target) return;
  const res = await fetch(url);
  target.innerHTML = await res.text();
}

function setActiveNav() {
  const page = document.body.dataset.page;
  if (!page) return;
  document.querySelectorAll('.nav-links a').forEach((link) => {
    const pages = (link.dataset.page || '').split(' ');
    if (pages.includes(page)) {
      link.classList.add('active');
    }
  });
}

function initNavToggle() {
  const toggle = document.getElementById('nav-toggle');
  const links = document.getElementById('nav-links');
  if (!toggle || !links) return;
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
}

function setFooterYear() {
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
}

function initGallerySwap() {
  const mainImg = document.querySelector('.gallery-main img');
  const thumbs = document.querySelectorAll('.gallery-thumbs img');
  if (!mainImg || !thumbs.length) return;

  thumbs.forEach((thumb) => {
    thumb.addEventListener('click', () => {
      const mainSrc = mainImg.src;
      const mainAlt = mainImg.alt;
      mainImg.src = thumb.src;
      mainImg.alt = thumb.alt;
      thumb.src = mainSrc;
      thumb.alt = mainAlt;
    });
  });
}

document.addEventListener('DOMContentLoaded', async () => {
  await Promise.all([
    loadPartial('#site-header', 'header.html'),
    loadPartial('#site-footer', 'footer.html'),
  ]);
  setActiveNav();
  initNavToggle();
  setFooterYear();
  initGallerySwap();
});
