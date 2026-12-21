const trailer = document.querySelector('.seas dialog');
const movie = trailer.querySelector('video');
if (trailer.showModal) {
  document.querySelector('.watch').addEventListener('click', event => {
    event.preventDefault();
    trailer.showModal();
    movie.play().catch(() => {});
  });
  trailer.querySelector('button').onclick = () => trailer.close();
  trailer.addEventListener('click', event => {
    if (event.target === trailer) trailer.close();
  });
  trailer.addEventListener('close', () => movie.pause());
}
const reader = document.querySelector('.reader');
const pages = reader.querySelectorAll('figure');
let page = 0;
function step(direction) {
  pages[page].setAttribute('aria-hidden', 'true');
  page = (page + direction + pages.length) % pages.length;
  pages[page].removeAttribute('aria-hidden');
}
reader.querySelectorAll('button').forEach((button, index) => {
  button.onclick = () => step(index ? 1 : -1);
});
reader.querySelector('.turn').hidden = false;
let start;
reader.addEventListener('touchstart', event => {
  start = event.touches.length === 1 ? event.touches[0] : null;
}, { passive: true });
reader.addEventListener('touchend', event => {
  if (!start) return;
  const {clientX, clientY} = event.changedTouches[0];
  const dx = clientX - start.clientX;
  if (Math.abs(dx) > Math.max(50, Math.abs(clientY - start.clientY) * 1.5)) step(dx < 0 ? 1 : -1);
  start = null;
});
const seas = document.querySelectorAll('.panes button');
seas.forEach(button => {
  button.onclick = () => seas.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
});
