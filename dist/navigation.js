// Anchor navigation works without JavaScript. Keep the current section
// highlighted even when the final sections share one screen.
const items = [...document.querySelectorAll('nav a')];
const sections = items.map(link => document.querySelector(link.hash));
function highlight() {
  const selected = items.findIndex(link => link.hash === location.hash);
  const top = document.querySelector('header').getBoundingClientRect().height;
  const boundary = top + Math.min(innerHeight * .28, 225);
  const positions = sections.map(section => section.getBoundingClientRect().top);
  let active = Math.max(0, positions.findLastIndex(y => y <= boundary));
  if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2 && scrollY > 1) {
    active = selected > 0 && positions[selected] >= top - 3 ? selected : items.length - 1;
  }
  items.forEach((link, i) => {
    if (i === active) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll',highlight,{passive:true});
window.addEventListener('resize',highlight);
window.addEventListener('hashchange',highlight);
window.addEventListener('pageshow',highlight);
highlight();
