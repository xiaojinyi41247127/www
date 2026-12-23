'use strict';
const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#nav');
function closeMenu() {
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
  menu.setAttribute('aria-label', '開啟導覽選單');
}
menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? '關閉導覽選單' : '開啟導覽選單');
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
document.addEventListener('keydown', e => { if(e.key === 'Escape') closeMenu(); });
window.addEventListener('resize', () => { if(window.innerWidth > 860) closeMenu(); });
const topButton = document.querySelector('.backtop');
const updateTop = () => { topButton.hidden = window.scrollY < 500; };
window.addEventListener('scroll', updateTop, {passive: true});
updateTop();
topButton.addEventListener('click', () => window.scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'}));
const photos = Array.from(document.querySelectorAll('.photo-button'));
const dialog = document.querySelector('#gallery');
let current = 0;
let lastTrigger = null;
const names = ['第一款','第二款','第三款'];
function showPhoto(i) {
  current = (i + photos.length) % photos.length;
  const photo = photos[current].querySelector('img');
  const preview = document.querySelector('#gallery-image');
  preview.src = photo.getAttribute('src');
  preview.alt = photo.alt;
  document.querySelector('#gallery-title').textContent = names[current];
  document.querySelector('#gallery-count').textContent = (current + 1) + ' / ' + photos.length;
}
photos.forEach((button,i) => button.addEventListener('click', () => {
  if(typeof dialog.showModal !== 'function') { location.href = button.querySelector('img').src; return; }
  lastTrigger = button;
  showPhoto(i);
  dialog.showModal();
}));
document.querySelector('.close-gallery').addEventListener('click', () => dialog.close());
document.querySelector('#prev').addEventListener('click', () => showPhoto(current-1));
document.querySelector('#next').addEventListener('click', () => showPhoto(current+1));
dialog.addEventListener('click', e => { if(e.target === dialog) dialog.close(); });
dialog.addEventListener('keydown', e => {
  if(e.key === 'ArrowLeft') showPhoto(current-1);
  if(e.key === 'ArrowRight') showPhoto(current+1);
});
dialog.addEventListener('close', () => lastTrigger?.focus());
if('IntersectionObserver' in window) {
  const links = [...nav.querySelectorAll('a')];
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting) links.forEach(link => link.classList.toggle('active', link.hash === '#' + entry.target.id));
    });
  }, {rootMargin:'-25% 0px -60% 0px'});
  links.forEach(link => { const target = document.querySelector(link.hash); if(target) observer.observe(target); });
}
