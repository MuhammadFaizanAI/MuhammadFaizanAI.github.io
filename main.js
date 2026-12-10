import { PORTFOLIO } from './content.js';

function initTheme() {
  const btn = document.getElementById('theme-toggle');
  const saved = (() => {
    try {
      return localStorage.getItem('pf-theme');
    } catch {
      return null;
    }
  })();

  const prefersDark =
    window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  let theme = saved || (prefersDark ? 'dark' : 'light');

  const apply = (next) => {
    theme = next;
    document.documentElement.setAttribute('data-theme', theme);
    if (btn) btn.textContent = theme === 'dark' ? 'Light' : 'Dark';
    try {
      localStorage.setItem('pf-theme', theme);
    } catch {
      // Ignore storage errors
    }
  };

  apply(theme);

  btn?.addEventListener('click', () => {
    apply(theme === 'dark' ? 'light' : 'dark');
  });
}

function renderPortfolio() {
  document.title = `${PORTFOLIO.name} — Computer Science Student`;

  const brandEl = document.getElementById('brand-name');
  if (brandEl) brandEl.textContent = PORTFOLIO.name;

  const eyebrowEl = document.getElementById('hero-eyebrow');
  if (eyebrowEl) eyebrowEl.textContent = PORTFOLIO.eyebrow;

  const titleEl = document.getElementById('hero-title');
  if (titleEl) titleEl.textContent = PORTFOLIO.headline;

  const bioEl = document.getElementById('hero-bio');
  if (bioEl) bioEl.textContent = PORTFOLIO.bio;

  const actionsEl = document.getElementById('hero-actions');
  if (actionsEl) {
    actionsEl.innerHTML = '';
    for (const act of PORTFOLIO.actions) {
      const a = document.createElement('a');
      a.className = `btn ${act.primary ? 'btn-primary' : ''}`;
      a.href = act.href;
      a.textContent = act.label;
      if (act.external) {
        a.target = '_blank';
        a.rel = 'noreferrer';
      }
      actionsEl.appendChild(a);
    }
  }

  const projectsEl = document.getElementById('project-list');
  if (projectsEl) {
    projectsEl.innerHTML = '';
    for (const proj of PORTFOLIO.projects) {
      const card = document.createElement('article');
      card.className = 'project-card';

      const top = document.createElement('div');
      top.className = 'project-top';

      const h3 = document.createElement('h3');
      h3.className = 'project-title';
      h3.textContent = proj.title;

      const link = document.createElement('a');
      link.className = 'project-link';
      link.href = proj.url;
      link.textContent = proj.linkLabel || 'View';
      link.target = '_blank';
      link.rel = 'noreferrer';

      top.append(h3, link);

      const desc = document.createElement('p');
      desc.className = 'project-desc';
      desc.textContent = proj.description;

      const tags = document.createElement('div');
      tags.className = 'tags';
      for (const s of proj.stack) {
        const span = document.createElement('span');
        span.className = 'tag';
        span.textContent = s;
        tags.appendChild(span);
      }

      card.append(top, desc, tags);
      projectsEl.appendChild(card);
    }
  }

  const skillsEl = document.getElementById('skill-groups');
  if (skillsEl) {
    skillsEl.innerHTML = '';
    for (const grp of PORTFOLIO.skills) {
      const box = document.createElement('div');
      box.className = 'skill-group';

      const h3 = document.createElement('h3');
      h3.textContent = grp.group;

      const p = document.createElement('p');
      p.textContent = grp.items;

      box.append(h3, p);
      skillsEl.appendChild(box);
    }
  }

  const contactEl = document.getElementById('contact-row');
  if (contactEl) {
    contactEl.innerHTML = '';
    for (const item of PORTFOLIO.contact) {
      const a = document.createElement('a');
      a.className = 'btn';
      a.href = item.href;
      a.textContent = item.label;
      if (item.href.startsWith('http')) {
        a.target = '_blank';
        a.rel = 'noreferrer';
      }
      contactEl.appendChild(a);
    }
  }

  const footerEl = document.getElementById('footer-text');
  if (footerEl) footerEl.textContent = PORTFOLIO.footer;
}

initTheme();
renderPortfolio();
