// Small things every page uses.

// The menu button on phones
const menu = document.querySelector('#menu');
const menuButton = document.querySelector('.menu-button');

menuButton.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', open);
});

menu.addEventListener('click', () => {
  menu.classList.remove('open');
  menuButton.setAttribute('aria-expanded', false);
});

// Mark the section you're reading in the bar at the top
const watcher = new IntersectionObserver((sections) => {
  for (const section of sections) {
    const link = menu.querySelector(`a[href="#${section.target.id}"]`);
    if (link) link.classList.toggle('here', section.isIntersecting);
  }
}, { rootMargin: '-45% 0px -50% 0px' });

document.querySelectorAll('section[id], footer[id]').forEach((section) => watcher.observe(section));

// The two "View my resume" buttons are plain links to the PDF.
// On a laptop they open it inside the page instead. Phones are bad at that, so there they stay links.
const viewer = document.querySelector('.viewer');

if (viewer) {
  const topButton = document.querySelector('.hero a[href="resume.pdf"]');
  const button = document.querySelector('#resume a[href="resume.pdf"]');
  const canShowHere = () => window.innerWidth > 600 && navigator.pdfViewerEnabled !== false;

  const show = (open) => {
    viewer.hidden = !open;
    button.textContent = open ? 'Close my resume' : 'View my resume';
    button.setAttribute('aria-expanded', open);
  };

  button.addEventListener('click', (event) => {
    if (!canShowHere()) return;
    event.preventDefault();
    show(viewer.hidden);
  });

  topButton.addEventListener('click', (event) => {
    if (!canShowHere()) return;
    event.preventDefault();
    show(true);
    button.focus({ preventScroll: true });
    button.scrollIntoView();
  });
}

// La Liga page: step through the tests with the slider.
// Green seasons are the ones the model learned from, the yellow one is what it predicted next.
const slider = document.querySelector('#season');

if (slider) {
  const seasons = document.querySelectorAll('.seasons li');

  const showTest = () => {
    const learned = Number(slider.value);
    seasons.forEach((season, i) => {
      season.classList.toggle('learn', i < learned);
      season.classList.toggle('test', i === learned);
    });
    document.querySelector('figcaption .learn').textContent = `Learn from ${learned} season${learned === 1 ? '' : 's'}`;
    document.querySelector('figcaption .test').textContent = `Then predict ${seasons[learned].textContent}`;
  };

  slider.addEventListener('input', showTest);
  showTest();
}
