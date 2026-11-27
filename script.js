const menuButton = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  siteNav.classList.toggle('is-open', !isOpen);
});

siteNav.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    menuButton.setAttribute('aria-expanded', 'false');
    siteNav.classList.remove('is-open');
  }
});

const publishToggle = document.querySelector('.publish-toggle');
const statusLabel = document.querySelector('.status-label');
const statusLight = document.querySelector('.status-light');
const publishMessage = document.querySelector('.publish-message');

publishToggle.addEventListener('click', () => {
  const isLive = publishToggle.getAttribute('aria-pressed') === 'true';
  const nextIsLive = !isLive;
  publishToggle.setAttribute('aria-pressed', String(nextIsLive));
  statusLabel.textContent = nextIsLive ? 'LIVE RELEASE' : 'DRAFT PREVIEW';
  statusLight.style.background = nextIsLive ? '#35bd80' : '#e8b532';
  statusLight.style.boxShadow = nextIsLive
    ? '0 0 0 4px rgba(53, 189, 128, .15)'
    : '0 0 0 4px rgba(232, 181, 50, .2)';
  publishToggle.querySelector('strong').textContent = nextIsLive ? 'Release page is live' : 'Release page is a draft';
  publishToggle.querySelector('small').textContent = nextIsLive
    ? 'Demo control · click to preview draft state'
    : 'Preview only · nothing is published or saved';
  publishMessage.textContent = nextIsLive
    ? 'Back to live view. This demo does not publish or save changes.'
    : 'Draft preview enabled. The official listening links remain available.';
});

const signupForm = document.querySelector('.signup-form');
const formMessage = document.querySelector('.form-message');

signupForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!signupForm.reportValidity()) return;
  formMessage.textContent = "You're on the list — in this prototype, your email isn't stored or sent.";
  signupForm.reset();
});

const releaseCards = [...document.querySelectorAll('.music-card')];
const filterButtons = document.querySelectorAll('.music-filter');
const filterCount = document.querySelector('.filter-count');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    let visibleCount = 0;

    filterButtons.forEach((filterButton) => {
      const isActive = filterButton === button;
      filterButton.classList.toggle('is-active', isActive);
      filterButton.setAttribute('aria-pressed', String(isActive));
    });

    releaseCards.forEach((card) => {
      const matches = filter === 'all' || card.dataset.release.split(' ').includes(filter);
      card.hidden = !matches;
      if (matches) visibleCount += 1;
    });

    filterCount.textContent = `${visibleCount} ${visibleCount === 1 ? 'release' : 'releases'}`;
  });
});

document.querySelectorAll('.hero, .updates-section, .music-card').forEach((surface) => {
  surface.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'touch') return;
    const bounds = surface.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width) * 100;
    const y = ((event.clientY - bounds.top) / bounds.height) * 100;
    surface.style.setProperty('--pointer-x', `${x}%`);
    surface.style.setProperty('--pointer-y', `${y}%`);
  });

  surface.addEventListener('pointerleave', () => {
    surface.style.removeProperty('--pointer-x');
    surface.style.removeProperty('--pointer-y');
  });
});
