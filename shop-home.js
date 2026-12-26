// Preserve links and bookmarks from when the Mail Club occupied the homepage.
const mailClubAnchors = ['#membership', '#archive', '#inside', '#questions', '#collage'];

if (mailClubAnchors.includes(window.location.hash)) {
  const mailClub = new URL('mail-club.html', window.location.href);
  mailClub.search = window.location.search;
  mailClub.hash = window.location.hash;
  window.location.replace(mailClub.href);
}

const catalog = document.querySelector('#catalog');
const looks = [...catalog.querySelectorAll('.look')];
const controls = catalog.querySelector('.controls');
const statusText = catalog.querySelector('[role="status"]');
let current = 0;

function turn(direction) {
  const focused = looks[current].contains(document.activeElement);
  looks[current].hidden = true;
  current = (current + direction + looks.length) % looks.length;
  const look = looks[current];
  look.hidden = false;
  statusText.textContent = `${current + 1} of ${looks.length}. ${look.querySelector('.ticket').innerText}`;
  if (focused) look.querySelector('a').focus({preventScroll: true});
}

if (looks.length > 1) enableCarousel();

function enableCarousel() {
  catalog.setAttribute("aria-roledescription", "carousel");
  controls.hidden = false;
  controls.firstElementChild.addEventListener('click', () => turn(-1));
  controls.lastElementChild.addEventListener('click', () => turn(1));
  catalog.addEventListener('keydown', event => {
    if (event.altKey || event.metaKey || event.ctrlKey) return;
    if (event.key === 'ArrowLeft') turn(-1);
    if (event.key === 'ArrowRight') turn(1);
  });

  let start;
  catalog.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, {passive: true});
  catalog.addEventListener('touchend', event => {
    if (!start) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - start.clientX;
    if (Math.abs(dx) > Math.max(54, 1.5 * Math.abs(end.clientY - start.clientY))) {
      if (event.cancelable) event.preventDefault();
      turn(dx < 0 ? 1 : -1);
    }
    start = null;
  }, {passive: false});
}
