document.addEventListener('DOMContentLoaded', () => {
  const root = document.body.dataset.root || '';

  /* ---------- Clean addresses: hide "index.html" in the address bar (live site only) ---------- */
  // Previewing from local files still uses index.html, because a bare folder link would open a file listing.
  if (location.protocol.startsWith('http')) {
    document.querySelectorAll('a[href$="index.html"]').forEach(a => {
      a.setAttribute('href', a.getAttribute('href').replace(/index\.html$/, '') || './');
    });
    if (/\/index\.html$/.test(location.pathname)) {
      history.replaceState(null, '', location.pathname.replace(/index\.html$/, '') + location.search + location.hash);
    }
  }

  /* ---------- Build project cards from js/projects.js ---------- */
  const card = (p, i) => {
    const src = p.image ? `${root}${encodeURI(p.image)}` : '';
    const pos = p.position ? ` style="object-position:${p.position}"` : '';
    const img = p.image ? `<img src="${src}" alt="${p.title}" loading="lazy"${pos}>` : '';
    return `
      <a class="project-card${p.image ? '' : ' missing-image'}" href="${root}projects/${p.slug}.html" data-type="${p.type}">
        <div class="project-image${p.tone === 'dark' ? ' tone-dark' : ''}">${img}<span>${String(i + 1).padStart(2, '0')}</span>${p.summary ? `<p class="card-summary">${p.summary}</p>` : ''}</div>
        <h2>${p.title}</h2>
        <p>${p.tags}</p>
        ${p.course ? `<p class="course">${p.course}</p>` : ''}
      </a>`;
  };

  const projects = window.PROJECTS || [];
  document.querySelectorAll('[data-projects]').forEach(el => {
    const f = el.dataset.projects;
    const list = f === 'featured' ? projects.filter(p => p.featured)
      : f === 'school' || f === 'personal' ? projects.filter(p => p.type === f)
      : projects;
    el.innerHTML = list.map(card).join('');
  });

  /* ---------- Previous / next project buttons (project pages) ---------- */
  const caseStudy = document.querySelector('main.case-study');
  if (caseStudy && projects.length) {
    const slug = location.pathname.split('/').pop().replace(/\.html$/, '');
    const i = projects.findIndex(p => p.slug === slug);
    if (i > -1) {
      const prev = projects[(i - 1 + projects.length) % projects.length];
      const next = projects[(i + 1) % projects.length];
      const makeNav = extra => {
        const nav = document.createElement('nav');
        nav.className = `project-nav${extra}`;
        nav.setAttribute('aria-label', 'More projects');
        nav.innerHTML = `
          <a class="pn-prev" href="${prev.slug}.html"><span class="eyebrow">← PREVIOUS PROJECT</span><strong>${prev.title}</strong></a>
          <a class="pn-next" href="${next.slug}.html"><span class="eyebrow">NEXT PROJECT →</span><strong>${next.title}</strong></a>`;
        return nav;
      };
      caseStudy.appendChild(makeNav(''));
    }
  }

  /* ---------- Home carousel arrows ---------- */
  const track = document.querySelector('.carousel-track');
  if (track) {
    const step = () => (track.querySelector('.project-card')?.offsetWidth || 300) + 24;
    document.querySelector('.carousel-prev')?.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
    document.querySelector('.carousel-next')?.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));

    // Fade cards in/out as they enter and leave the visible area of the scroller
    if ('IntersectionObserver' in window) {
      const fader = new IntersectionObserver(entries => entries.forEach(e => {
        e.target.classList.toggle('faded', e.intersectionRatio < 0.6);
      }), { root: track, threshold: [0, 0.6, 1] });
      // The first and last cards never fade
      track.querySelectorAll('.project-card:not(:first-child):not(:last-child)').forEach(c => fader.observe(c));
    }

    // Only fade the scroller's edges when there's more content in that direction
    const updateEdges = () => {
      track.classList.toggle('at-start', track.scrollLeft <= 2);
      track.classList.toggle('at-end', track.scrollLeft + track.clientWidth >= track.scrollWidth - 2);
    };
    track.addEventListener('scroll', updateEdges, { passive: true });
    window.addEventListener('resize', updateEdges);
    updateEdges();

    // Keep the arrows vertically centered on the card images
    const centerArrows = () => {
      const img = track.querySelector('.project-image');
      if (!img) return;
      const top = img.offsetTop + img.offsetHeight / 2;
      document.querySelectorAll('.carousel-arrow').forEach(a => { a.style.top = `${top}px`; });
    };
    centerArrows();
    window.addEventListener('resize', centerArrows);
  }

  /* ---------- Work page filter ---------- */
  document.querySelectorAll('.filter button').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter button').forEach(b => b.classList.toggle('active', b === btn));
      const f = btn.dataset.filter;
      // Show only the selected section (Engineering or Personal), or both for ALL
      document.querySelectorAll('.work-section[data-section]').forEach(s => {
        s.hidden = f !== 'all' && s.dataset.section !== f;
      });
    });
  });

  /* ---------- Missing images show a neutral placeholder ---------- */
  document.querySelectorAll('img').forEach(img => img.addEventListener('error', () => {
    img.style.opacity = '0';
    img.closest('.project-card, .case-hero, .portrait')?.classList.add('missing-image');
  }));

  /* ---------- Equal-height rows: size each image by its aspect ratio ---------- */
  // data-ratio overrides the image's own shape (used for cropped images)
  // Works for images and videos
  const natW = m => m.naturalWidth || m.videoWidth || 0;
  const natH = m => m.naturalHeight || m.videoHeight || 0;
  const ratio = m => +m.dataset.ratio || natW(m) / natH(m);
  const itemOf = m => m.closest('figure') || m;
  const layoutRows = () => {
    document.querySelectorAll('.gallery.justify').forEach(row => {
      const media = [...row.querySelectorAll('img, video')];
      if (media.some(m => !m.dataset.ratio && !natW(m))) return;
      const prev = row.previousElementSibling;
      const small = window.innerWidth <= 700;
      let h = null;
      if (row.classList.contains('match-above') && prev && prev.matches('.gallery.justify') && !small) {
        // Same height as the row above, centered, not stretched to full width
        h = prev.querySelector('img, video')?.getBoundingClientRect().height || null;
      } else if (!small && !('fill' in row.dataset)) {
        // Fill the width, but never taller than data-max-h or 80% of the window (then center the row)
        const cap = Math.min(+row.dataset.maxH || Infinity, window.innerHeight * 0.8);
        const gap = parseFloat(getComputedStyle(row).columnGap) || 0;
        const sum = media.reduce((s, m) => s + ratio(m), 0);
        const fill = (row.clientWidth - gap * (media.length - 1)) / sum;
        if (fill > cap) h = cap;
      }
      row.style.justifyContent = h ? 'center' : '';
      media.forEach(m => { itemOf(m).style.flex = h ? `0 0 ${h * ratio(m)}px` : `${ratio(m)} 1 0`; });
    });
  };
  document.querySelectorAll('.gallery.justify img').forEach(img => img.complete || img.addEventListener('load', layoutRows));
  document.querySelectorAll('.gallery.justify video').forEach(v => v.readyState >= 1 || v.addEventListener('loadedmetadata', layoutRows));
  layoutRows();
  window.addEventListener('load', layoutRows);
  window.addEventListener('resize', layoutRows);

  /* ---------- Click a gallery image to enlarge it ---------- */
  document.querySelectorAll('.gallery img').forEach(img => img.addEventListener('click', () => {
    const box = document.createElement('div');
    box.className = 'lightbox';
    box.innerHTML = `<img src="${img.src}" alt="${img.alt}">`;
    const close = () => { box.classList.remove('open'); setTimeout(() => box.remove(), 200); document.removeEventListener('keydown', onKey); };
    const onKey = e => { if (e.key === 'Escape') close(); };
    box.addEventListener('click', close);
    document.addEventListener('keydown', onKey);
    document.body.appendChild(box);
    requestAnimationFrame(() => box.classList.add('open'));
  }));

  /* ---------- Skill proficiency dots (data-level 1–5) ---------- */
  const levelNames = ['', 'Beginner', 'Novice', 'Proficient', 'Advanced', 'Expert'];
  document.querySelectorAll('.skill-tags [data-level], .skill-legend [data-level]').forEach(el => {
    const lvl = Math.max(0, Math.min(5, parseInt(el.dataset.level, 10) || 0));
    const dots = document.createElement('i');
    dots.className = 'dots';
    dots.setAttribute('aria-hidden', 'true');
    dots.innerHTML = Array.from({ length: 5 }, (_, k) => `<b${k < lvl ? ' class="on"' : ''}></b>`).join('');
    // Legend: dots before the label, except the last item ("Expert"), which puts them after
    if (el.classList.contains('legend-item') && !el.classList.contains('legend-end')) el.prepend(dots); else el.append(dots);
    if (!el.classList.contains('legend-item')) el.title = `${el.textContent} — ${levelNames[lvl] || ''}`;
  });

  /* ---------- Reveal on scroll ---------- */
  const items = document.querySelectorAll('.work-grid .project-card, .case-section, .timeline-item');
  items.forEach(el => el.classList.add('reveal'));
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.08 });
    items.forEach(el => observer.observe(el));
  } else {
    items.forEach(el => el.classList.add('visible'));
  }
});
