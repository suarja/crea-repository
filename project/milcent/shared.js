/* ============================================
   MIL & CENT — shared scripts
   nav + reveal + cinema
   ============================================ */

(function() {
  // ============ MOBILE NAV ============
  const menuBtn = document.getElementById('menuBtn');
  const navLinks = document.getElementById('navLinks');
  const syncMobileNav = () => {
    const isOpen = navLinks?.classList.contains('open');
    menuBtn?.classList.toggle('active', !!isOpen);
    document.body.classList.toggle('nav-open', !!isOpen);
  };
  menuBtn?.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    syncMobileNav();
  });
  navLinks?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 900) {
        navLinks.classList.remove('open');
        document.querySelectorAll('.has-drop.active').forEach(item => item.classList.remove('active'));
        syncMobileNav();
      }
    });
  });
  document.querySelectorAll('.has-drop > .drop-trigger').forEach(t => {
    t.addEventListener('click', (e) => {
      if (window.innerWidth <= 900) {
        e.preventDefault();
        t.parentElement.classList.toggle('active');
      }
    });
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 900) {
      navLinks?.classList.remove('open');
      document.querySelectorAll('.has-drop.active').forEach(item => item.classList.remove('active'));
    }
    syncMobileNav();
  });
  syncMobileNav();

  // ============ REVEAL ON SCROLL ============
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -10% 0px' });
  document.querySelectorAll('[data-reveal]').forEach(el => io.observe(el));

  // ============ HEADER SCROLL ============
  const header = document.getElementById('header');
  if (header) {
    window.addEventListener('scroll', () => {
      header.style.background = window.scrollY > 40
        ? 'rgba(244, 237, 228, 0.94)'
        : 'rgba(244, 237, 228, 0.85)';
    }, { passive: true });
  }
})();

// ============ CINEMA OVERLAY (for galleries) ============
window.openCinema = function(items, startIdx) {
  let idx = startIdx;
  const data = items.map(it => ({
    tag: it.querySelector('.ph-tag')?.textContent || '',
    label: it.querySelector('.ph-label')?.innerHTML || '',
    img: it.querySelector('.ph img')?.getAttribute('src') || '',
    title: it.querySelector('h3, h4')?.innerHTML || '',
    meta: it.querySelector('[data-meta]')?.textContent || it.querySelector('.film-meta, .gal-meta')?.textContent || '',
    desc: it.querySelector('[data-desc]')?.textContent || '',
    price: it.querySelector('[data-price]')?.textContent || '',
  }));

  const overlay = document.createElement('div');
  overlay.className = 'cinema-overlay';
  overlay.innerHTML = `
    <button class="cin-close" aria-label="Fermer">×</button>
    <div class="cin-stage">
      <button class="cin-nav cin-prev" aria-label="Précédent">←</button>
      <div class="cin-frame">
        <div class="cin-ph ph">
          <span class="ph-tag" id="cinTag"></span>
          <div class="ph-label" id="cinLabel"></div>
        </div>
      </div>
      <button class="cin-nav cin-next" aria-label="Suivant">→</button>
    </div>
    <div class="cin-meta">
      <div class="cin-meta-left">
        <span class="mono" id="cinIdx"></span>
        <h3 id="cinTitle"></h3>
      </div>
      <div class="cin-meta-right">
        <span class="cin-metatext mono" id="cinMeta"></span>
        <span class="cin-desc" id="cinDesc"></span>
        <a href="contact.html" class="link-arrow" style="color: var(--sand); border-color: var(--sand); margin-top: 0.5rem;">Commander cette pièce →</a>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);
  document.body.style.overflow = 'hidden';
  requestAnimationFrame(() => overlay.classList.add('in'));

  const render = () => {
    const d = data[idx];
    const phEl = overlay.querySelector('.cin-ph');
    overlay.querySelector('#cinTag').textContent = d.tag;
    if (d.img) {
      phEl.classList.add('has-img');
      let imgEl = phEl.querySelector('img');
      if (!imgEl) {
        imgEl = document.createElement('img');
        phEl.appendChild(imgEl);
      }
      imgEl.src = d.img;
    } else {
      phEl.classList.remove('has-img');
      const imgEl = phEl.querySelector('img');
      if (imgEl) imgEl.remove();
      overlay.querySelector('#cinLabel').innerHTML = d.label;
    }
    overlay.querySelector('#cinTitle').innerHTML = d.title;
    overlay.querySelector('#cinMeta').textContent = d.meta;
    overlay.querySelector('#cinDesc').textContent = d.desc;
    overlay.querySelector('#cinIdx').textContent =
      `${String(idx+1).padStart(2,'0')} / ${String(data.length).padStart(2,'0')}`;
  };
  render();

  const close = () => {
    overlay.classList.remove('in');
    setTimeout(() => { overlay.remove(); document.body.style.overflow = ''; }, 400);
  };
  overlay.querySelector('.cin-close').addEventListener('click', close);
  overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
  overlay.querySelector('.cin-prev').addEventListener('click', () => {
    idx = (idx - 1 + data.length) % data.length; render();
  });
  overlay.querySelector('.cin-next').addEventListener('click', () => {
    idx = (idx + 1) % data.length; render();
  });
  const kh = (e) => {
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') { idx = (idx - 1 + data.length) % data.length; render(); }
    if (e.key === 'ArrowRight') { idx = (idx + 1) % data.length; render(); }
  };
  document.addEventListener('keydown', kh);
  overlay.addEventListener('transitionend', (e) => {
    if (e.target === overlay && !overlay.classList.contains('in')) {
      document.removeEventListener('keydown', kh);
    }
  });
};
