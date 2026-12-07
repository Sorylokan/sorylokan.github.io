// Sorylokan — petits comportements du site. Pas de dépendance.

// Thème : bascule clair / sombre, mémorisée dans le navigateur.
document.querySelector('.theme-btn')?.addEventListener('click', () => {
  const root = document.documentElement;
  const current = root.dataset.theme
    || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  const next = current === 'light' ? 'dark' : 'light';
  root.dataset.theme = next;
  localStorage.setItem('theme', next);
});

// Work : filtre par catégorie depuis l'ancre (#streamerbot…), pilotée par la barre latérale.
const cards = document.querySelectorAll('.card[data-cat]');
if (cards.length) {
  const title = document.querySelector('[data-work-title]');
  const applyFilter = () => {
    const cat = decodeURIComponent(location.hash.slice(1));
    let label = null;
    cards.forEach((c) => {
      const match = !cat || c.dataset.cat === cat;
      c.hidden = !match;
      if (match && cat) label = c.dataset.catLabel;
    });
    if (title) title.textContent = label || title.dataset.workTitle;
    document.querySelectorAll('.side-cat').forEach((a) => {
      a.classList.toggle('is-active', a.dataset.cat === cat);
    });
    const work = document.querySelector('.side-nav a[href$="/work/"]');
    if (work) {
      if (cat) { work.removeAttribute('aria-current'); work.classList.add('is-parent'); }
      else { work.setAttribute('aria-current', 'page'); work.classList.remove('is-parent'); }
    }
  };
  addEventListener('hashchange', applyFilter);
  applyFilter();
}

// Page projet : sommaire « On this page » si le texte a au moins 3 sections.
const toc = document.querySelector('.toc');
if (toc) {
  const heads = document.querySelectorAll('.doc h2[id]');
  if (heads.length >= 3) {
    const list = toc.querySelector('ul');
    heads.forEach((h) => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = '#' + h.id;
      a.textContent = h.textContent;
      li.append(a);
      list.append(li);
    });
    toc.hidden = false;
  }
}

// Boutons « copier » : <button class="btn" data-copy="..."> ou data-copy-src="/fichier.txt".
document.querySelectorAll('[data-copy], [data-copy-src]').forEach((btn) => {
  btn.addEventListener('click', async () => {
    let text = btn.dataset.copy;
    if (!text && btn.dataset.copySrc) text = (await (await fetch(btn.dataset.copySrc)).text()).trim();
    await navigator.clipboard.writeText(text);
    const label = btn.querySelector('span');
    const before = label.textContent;
    label.textContent = (window.T && window.T.copy_done) || 'Copied';
    btn.classList.add('is-done');
    setTimeout(() => { label.textContent = before; btn.classList.remove('is-done'); }, 1800);
  });
});

// Twitch : badge LIVE si le stream est en cours (service public decapi.me, sans clé).
const live = document.querySelector('[data-twitch]');
if (live) {
  fetch('https://decapi.me/twitch/uptime/' + live.dataset.twitch)
    .then((r) => r.text())
    .then((t) => { if (!/offline|error|not found/i.test(t)) live.classList.add('is-live'); })
    .catch(() => {});
}
