const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.site-nav');
const themeButton = document.querySelector('.theme-toggle');
const themeGlyph = themeButton?.querySelector('.theme-glyph');
const themeColor = document.querySelector('meta[name="theme-color"]');

const savedTheme = localStorage.getItem('portfolio-theme');
if (savedTheme === 'light' || savedTheme === 'dark') {
  document.documentElement.dataset.theme = savedTheme;
}

function updateThemeControl() {
  const isLight = document.documentElement.dataset.theme === 'light';
  const nextTheme = isLight ? 'dark' : 'light';
  const label = `Switch to ${nextTheme} theme`;

  themeButton?.setAttribute('aria-label', label);
  themeButton?.setAttribute('title', label);
  if (themeGlyph) themeGlyph.textContent = isLight ? '☾' : '☼';
  themeColor?.setAttribute('content', isLight ? '#f5f7fb' : '#0d1421');
}

updateThemeControl();

themeButton?.addEventListener('click', () => {
  const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = nextTheme;
  localStorage.setItem('portfolio-theme', nextTheme);
  updateThemeControl();
});

menuButton?.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  navigation?.classList.toggle('is-open', !isOpen);
});

navigation?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navigation.classList.remove('is-open');
    menuButton?.setAttribute('aria-expanded', 'false');
    menuButton?.setAttribute('aria-label', 'Open navigation');
  });
});

const projectDialog = document.querySelector('#project-dialog');
const projectDialogTitle = projectDialog?.querySelector('#project-dialog-title');
const projectDialogDescription = projectDialog?.querySelector('#project-dialog-description');
const projectDialogTags = projectDialog?.querySelector('#project-dialog-tags');
const projectDialogSource = projectDialog?.querySelector('#project-dialog-source');
const projectDialogClose = projectDialog?.querySelector('.project-dialog-close');

if (!projectDialog || !projectDialogTitle || !projectDialogDescription || !projectDialogTags || !projectDialogSource || !projectDialogClose) {
  throw new Error('Project details dialog markup is incomplete.');
}

document.querySelectorAll('.project-details-trigger').forEach((button) => {
  button.addEventListener('click', () => {
    const card = button.closest('.project-card');
    const title = card?.querySelector('.project-heading h3')?.textContent?.trim();
    const description = card?.querySelector('.project-info>p')?.textContent?.trim();
    const repositoryUrl = card?.dataset.githubUrl;

    if (!card || !title || !description || !repositoryUrl) {
      throw new Error('Project details are missing required card content.');
    }

    projectDialogTitle.textContent = title;
    projectDialogDescription.textContent = description;
    projectDialogTags.replaceChildren(...Array.from(card.querySelectorAll('.project-tags span'), (tag) => {
      const chip = document.createElement('span');
      chip.textContent = tag.textContent;
      return chip;
    }));
    projectDialogSource.href = repositoryUrl;
    projectDialogSource.setAttribute('aria-label', `View ${title} repository on GitHub`);
    projectDialog.showModal();
  });
});

projectDialogClose.addEventListener('click', () => projectDialog.close());
projectDialog.addEventListener('click', (event) => {
  if (event.target === projectDialog) projectDialog.close();
});

const contactForm = document.querySelector('#contact-form');
const formNote = document.querySelector('#form-note');

contactForm?.addEventListener('submit', (event) => {
  event.preventDefault();

  const formData = new FormData(contactForm);
  const name = String(formData.get('name') ?? '').trim();
  const email = String(formData.get('email') ?? '').trim();
  const message = String(formData.get('message') ?? '').trim();
  const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
  const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${email}`);

  if (formNote) formNote.textContent = 'Your email app should open with the message ready to send.';
  window.location.href = `mailto:rathodmayur1922@gmail.com?subject=${subject}&body=${body}`;
});
