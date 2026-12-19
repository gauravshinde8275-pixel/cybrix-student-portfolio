/* ==========================================================================
   CYBRIX Main Application Controller (World-Class Edition)
   Honest qualitative skill stages, ecosystem map, searchable/sortable
   projects, case-study modal tabs + gallery, verified achievements,
   magnetic CTAs, preloader, PWA hook, share API, deep links & Easter egg.
   ========================================================================== */

(function () {
  'use strict';

  const DATA = window.CYBRIX_DATA;
  if (!DATA) return;

  const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FINE_POINTER = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const ICONS = {
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
    sparkles: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3z"/></svg>',
    github: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>',
    external: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
    info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>',
    chevronDown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>',
    arrowRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',
    share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>'
  };

  /* --- Toast Notification --- */
  function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;
    toast.setAttribute('role', 'status');
    toast.innerHTML = `${type === 'success' ? ICONS.check : ICONS.info}<span></span>`;
    toast.querySelector('span').textContent = message;
    while (container.children.length >= 2) container.firstElementChild.remove();
    container.appendChild(toast);
    window.setTimeout(() => {
      toast.classList.add('is-leaving');
      window.setTimeout(() => toast.remove(), 260);
    }, 3400);
  }
  window.CYBRIX_TOAST = showToast;

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const temp = document.createElement('textarea');
    temp.value = text;
    temp.style.position = 'fixed';
    temp.style.opacity = '0';
    document.body.appendChild(temp);
    temp.select();
    const ok = document.execCommand('copy');
    temp.remove();
    return ok;
  }

  window.CYBRIX_COPY_TEXT = async (text, msg) => {
    try {
      await copyText(text);
      showToast(msg || `Copied ${text}`, 'success');
    } catch {
      showToast(text, 'info');
    }
  };

  window.CYBRIX_SHARE = async (customUrl, customTitle) => {
    const url = customUrl || window.location.href.split('#')[0];
    const title = customTitle || 'CYBRIX — Gaurav Shinde Portfolio';
    if (navigator.share) {
      try {
        await navigator.share({ title, url });
        return;
      } catch {
        /* fallback to clipboard */
      }
    }
    await window.CYBRIX_COPY_TEXT(url, 'Portfolio link copied to clipboard!');
  };

  /* --- Preloader (Fast & Non-Blocking) --- */
  function initPreloader() {
    const preloader = document.getElementById('preloader');
    if (!preloader) return;
    const done = () => preloader.classList.add('is-done');
    if (document.readyState === 'complete') {
      setTimeout(done, REDUCED_MOTION ? 0 : 280);
    } else {
      window.addEventListener('load', () => setTimeout(done, REDUCED_MOTION ? 0 : 340), { once: true });
      setTimeout(done, 1100);
    }
  }

  /* --- 1. Theme Switch --- */
  function initTheme() {
    const root = document.documentElement;
    const toggle = document.getElementById('theme-toggle');
    const metaTheme = document.getElementById('theme-color-meta');
    if (!toggle) return;

    function applyTheme(theme, notify = false) {
      root.setAttribute('data-theme', theme);
      const isLight = theme === 'light';
      toggle.setAttribute('aria-pressed', String(isLight));
      toggle.setAttribute('aria-label', isLight ? 'Switch to dark mode' : 'Switch to light mode');
      if (metaTheme) metaTheme.setAttribute('content', isLight ? '#f4f8fc' : '#0b1220');
      try { localStorage.setItem('cybrix-theme', theme); } catch {}
      if (notify) {
        showToast(isLight ? 'Switched to Light Minimal theme' : 'Switched to Dark Premium theme', 'info');
      }
    }

    applyTheme(root.getAttribute('data-theme') === 'light' ? 'light' : 'dark', false);
    toggle.addEventListener('click', () => {
      applyTheme(root.getAttribute('data-theme') === 'light' ? 'dark' : 'light', true);
    });
  }

  /* --- 2. Typing Text Animation --- */
  function initTypingAnimation() {
    const el = document.getElementById('typing-text');
    const roles = DATA.profile.typingRoles;
    if (!el || !roles?.length) return;
    if (REDUCED_MOTION) { el.textContent = roles[0]; return; }

    let roleIdx = 0;
    let charIdx = roles[0].length;
    let deleting = false;

    function tick() {
      const word = roles[roleIdx];
      let delay = deleting ? 40 : 72;
      if (!deleting) {
        el.textContent = word.slice(0, charIdx);
        if (charIdx === word.length) { deleting = true; delay = 1850; }
        else charIdx++;
      } else {
        charIdx--;
        el.textContent = word.slice(0, charIdx);
        if (charIdx === 0) { deleting = false; roleIdx = (roleIdx + 1) % roles.length; delay = 360; }
      }
      window.setTimeout(tick, delay);
    }
    window.setTimeout(() => { deleting = true; tick(); }, 1800);
  }

  /* --- 3. Scroll Chrome & Timeline Spine --- */
  function initScrollChrome() {
    const header = document.getElementById('site-header');
    const progressBar = document.getElementById('scroll-progress-bar');
    const backToTop = document.getElementById('back-to-top');
    const footerBtt = document.getElementById('footer-back-to-top');
    const bttCircle = document.getElementById('btt-progress-circle');
    const timeline = document.getElementById('education-timeline');
    const timelineProgress = document.getElementById('timeline-progress');

    const circumference = 2 * Math.PI * 24;
    if (bttCircle) {
      bttCircle.style.strokeDasharray = `${circumference}`;
      bttCircle.style.strokeDashoffset = `${circumference}`;
    }

    let ticking = false;
    function update() {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;

      if (header) header.classList.toggle('is-scrolled', scrollY > 24);
      if (progressBar) progressBar.style.transform = `scaleX(${ratio})`;
      if (backToTop) backToTop.classList.toggle('is-visible', scrollY > 420);
      const faqFab = document.getElementById('faq-fab');
      if (faqFab) faqFab.classList.toggle('is-mobile-visible', scrollY > 220);
      if (bttCircle) bttCircle.style.strokeDashoffset = `${circumference * (1 - ratio)}`;

      if (timeline && timelineProgress) {
        const rect = timeline.getBoundingClientRect();
        const triggerPoint = window.innerHeight * 0.72;
        const clamped = Math.min(1, Math.max(0, (triggerPoint - rect.top) / Math.max(1, rect.height)));
        timelineProgress.style.height = `${(clamped * 100).toFixed(1)}%`;
        timeline.querySelectorAll('.timeline-item').forEach((item) => {
          item.classList.toggle('is-active', item.getBoundingClientRect().top < triggerPoint);
        });
      }
      ticking = false;
    }

    window.addEventListener('scroll', () => {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener('resize', update, { passive: true });

    const scrollTopAction = () => {
      window.scrollTo({ top: 0, behavior: REDUCED_MOTION ? 'auto' : 'smooth' });
    };
    backToTop?.addEventListener('click', scrollTopAction);
    footerBtt?.addEventListener('click', scrollTopAction);
    update();
  }

  /* --- 4. Navigation & Active Section Detection --- */
  function initNavigation() {
    const toggle = document.getElementById('menu-toggle');
    const mobileNav = document.getElementById('mobile-nav');
    const backdrop = document.getElementById('mobile-nav-backdrop');
    const navLinks = document.querySelectorAll('#desktop-nav .nav-link, .mobile-nav__link');

    function setOpen(open) {
      if (!toggle || !mobileNav) return;
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
      mobileNav.classList.toggle('is-open', open);
      mobileNav.setAttribute('aria-hidden', String(!open));
      document.body.classList.toggle('nav-open', open);
    }

    if (toggle && mobileNav) {
      toggle.addEventListener('click', () => {
        setOpen(toggle.getAttribute('aria-expanded') !== 'true');
      });
      backdrop?.addEventListener('click', () => setOpen(false));
      mobileNav.querySelectorAll('a, button').forEach((el) => el.addEventListener('click', () => setOpen(false)));
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileNav.classList.contains('is-open')) {
          setOpen(false);
          toggle.focus();
        }
      });
    }

    const sections = Array.from(document.querySelectorAll('main section[id]'));
    if ('IntersectionObserver' in window && sections.length) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.getAttribute('id');
              navLinks.forEach((link) => link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`));
            }
          });
        },
        { rootMargin: '-38% 0px -52% 0px', threshold: 0.01 }
      );
      sections.forEach((sec) => observer.observe(sec));
    }
  }

  /* --- 5. Scroll Reveals & Animated Counters --- */
  function initRevealsAndCounters() {
    const reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && !REDUCED_MOTION) {
      const io = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -36px 0px' }
      );
      reveals.forEach((el) => io.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add('is-visible'));
    }

    const statsGrid = document.getElementById('stats-grid');
    const counters = document.querySelectorAll('[data-counter]');
    if (!statsGrid || !counters.length || REDUCED_MOTION) return;

    let fired = false;
    const statsIo = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !fired) {
        fired = true;
        counters.forEach((el) => {
          const target = Number(el.dataset.counter);
          const suffix = el.dataset.suffix || '';
          const duration = 1050;
          const start = performance.now();
          const step = (now) => {
            const t = Math.min(1, (now - start) / duration);
            el.textContent = `${Math.round((1 - Math.pow(1 - t, 3)) * target)}${suffix}`;
            if (t < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        });
        statsIo.disconnect();
      }
    }, { threshold: 0.35 });
    statsIo.observe(statsGrid);
  }

  /* --- 6. Honest Skills Explorer & Ecosystem Map --- */
  function initSkills() {
    const groupsContainer = document.getElementById('skills-groups');
    const inspector = document.getElementById('skill-inspector');
    const filterBar = document.getElementById('skill-filter-bar');
    const ecosystemGrid = document.getElementById('ecosystem-grid');
    if (!groupsContainer || !inspector) return;

    const allSkills = DATA.skillCategories.flatMap((cat) =>
      cat.skills.map((skill) => ({ ...skill, categoryId: cat.id, categoryTitle: cat.title }))
    );

    let activeCategory = 'all';
    let selectedSkillId = 'python';

    function renderInspector(skillId) {
      const skill = allSkills.find((s) => s.id === skillId) || allSkills[0];
      if (!skill) return;
      selectedSkillId = skill.id;

      groupsContainer.querySelectorAll('.skill-tag').forEach((btn) => {
        const isSelected = btn.dataset.skillId === skill.id;
        btn.classList.toggle('is-selected', isSelected);
        btn.setAttribute('aria-pressed', String(isSelected));
      });

      const stepsHtml = [1, 2, 3, 4]
        .map((n) => `<div class="stage-step ${n <= skill.stage ? 'is-filled' : ''}"></div>`)
        .join('');
      const labelsHtml = [1, 2, 3, 4]
        .map((n) => `<span class="${n === skill.stage ? 'is-current' : ''}">${DATA.stageNames[n]}</span>`)
        .join('');

      const focusHtml = (skill.focusAreas || [])
        .map((f) => `<span class="focus-chip">${f}</span>`)
        .join('');

      const relatedHtml = skill.projects.length
        ? skill.projects
            .map((pid) => {
              const proj = DATA.projects.find((p) => p.id === pid);
              if (!proj) return '';
              return `<button type="button" class="inspector-project-btn" data-open-project="${proj.id}">
                <span>${proj.shortTitle}</span>${ICONS.arrowRight}
              </button>`;
            })
            .join('')
        : '<span style="font-size:0.86rem;color:var(--text-muted)">Applied in core CS labs &amp; logic practice.</span>';

      inspector.innerHTML = `
        <div class="is-swapping">
          <span class="inspector-badge">${skill.categoryTitle}</span>
          <div class="inspector-header">
            <h3 class="inspector-title">${skill.name}</h3>
            <span class="status-badge status-badge--progress">${skill.stageLabel}</span>
          </div>
          <p class="inspector-section-label">Learning Stage (Qualitative)</p>
          <div class="stage-steps" aria-label="Learning stage ${skill.stage} of 4: ${skill.stageLabel}">${stepsHtml}</div>
          <div class="stage-labels">${labelsHtml}</div>
          <p class="inspector-desc">${skill.description}</p>
          <p class="inspector-section-label">Key Focus Areas</p>
          <div class="inspector-focus-tags">${focusHtml}</div>
          <p class="inspector-section-label">Current Milestone</p>
          <div class="inspector-milestone">${skill.milestone}</div>
          <p class="inspector-section-label">Applied In Projects</p>
          <div class="inspector-projects">${relatedHtml}</div>
          <div class="inspector-hint">
            ${ICONS.info}
            <span>Honest qualitative stages — no fabricated percentages.</span>
          </div>
        </div>
      `;
    }

    function renderGroups() {
      const visibleCats = activeCategory === 'all'
        ? DATA.skillCategories
        : DATA.skillCategories.filter((c) => c.id === activeCategory);

      groupsContainer.innerHTML = visibleCats
        .map(
          (cat) => `
          <div class="card skill-group spotlight-card is-swapping">
            <div class="skill-group__header">
              <h3 class="skill-group__title">${ICONS[cat.icon] || ICONS.code}<span>${cat.title}</span></h3>
              <span class="skill-group__count">${cat.skills.length} skills</span>
            </div>
            <div class="skill-tags">
              ${cat.skills
                .map(
                  (skill) => `
                <button
                  type="button"
                  class="skill-tag ${skill.id === selectedSkillId ? 'is-selected' : ''}"
                  data-skill-id="${skill.id}"
                  aria-pressed="${skill.id === selectedSkillId}"
                >
                  <span class="skill-tag__dot" aria-hidden="true"></span>
                  <span>${skill.name}</span>
                  <span class="skill-tag__stage">${skill.stageLabel}</span>
                </button>`
                )
                .join('')}
            </div>
          </div>`
        )
        .join('');

      const visibleSkills = visibleCats.flatMap((c) => c.skills);
      if (!visibleSkills.some((s) => s.id === selectedSkillId) && visibleSkills.length) {
        selectedSkillId = visibleSkills[0].id;
      }
      renderInspector(selectedSkillId);
    }

    if (ecosystemGrid && DATA.ecosystem) {
      ecosystemGrid.innerHTML = DATA.ecosystem
        .map(
          (layer) => `
          <div class="card ecosystem-card spotlight-card tilt-card">
            <h4 class="ecosystem-card__title">${layer.title}</h4>
            <p class="ecosystem-card__desc">${layer.desc}</p>
            <div class="ecosystem-pills">
              ${layer.items.map((item) => `<span class="ecosystem-pill">${item}</span>`).join('')}
            </div>
          </div>`
        )
        .join('');
    }

    groupsContainer.addEventListener('click', (e) => {
      const tag = e.target.closest('.skill-tag');
      if (tag) {
        renderInspector(tag.dataset.skillId);
      }
    });

    filterBar?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-skill-filter]');
      if (!btn) return;
      activeCategory = btn.dataset.skillFilter;
      filterBar.querySelectorAll('.filter-btn').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderGroups();
    });

    renderGroups();
  }

  /* --- 7. Searchable, Sortable Projects Showcase & Case Study Modal --- */
  function initProjects() {
    const grid = document.getElementById('projects-grid');
    const filterBar = document.getElementById('project-filter-bar');
    const searchInput = document.getElementById('project-search');
    const searchClear = document.getElementById('project-search-clear');
    const sortSelect = document.getElementById('project-sort');
    const resultCount = document.getElementById('projects-result-count');
    const modal = document.getElementById('project-modal');
    const modalDialog = document.getElementById('modal-dialog');
    if (!grid || !modal) return;

    let currentFilter = 'all';
    let currentQuery = '';
    let currentSort = 'featured';
    let currentModalProjectId = null;
    let currentTab = 'overview';
    let lastTriggerEl = null;

    const statusClass = (s) =>
      s === 'completed' ? 'status-badge--completed' : s === 'prototype' ? 'status-badge--prototype' : 'status-badge--progress';

    function filterByCategory(list, filter) {
      if (filter === 'all') return list;
      if (filter === 'web' || filter === 'ai') return list.filter((p) => p.category === filter);
      if (filter === 'completed') return list.filter((p) => p.status === 'completed');
      if (filter === 'progress') return list.filter((p) => p.status === 'progress' || p.status === 'prototype');
      return list;
    }

    function getVisibleProjects() {
      let list = filterByCategory(DATA.projects.slice(), currentFilter);
      const q = currentQuery.trim().toLowerCase();
      if (q) {
        list = list.filter((p) =>
          `${p.title} ${p.summary} ${p.categoryLabel} ${p.tech.join(' ')} ${p.keywords || ''}`.toLowerCase().includes(q)
        );
      }
      if (currentSort === 'az') list.sort((a, b) => a.title.localeCompare(b.title));
      else if (currentSort === 'status') list.sort((a, b) => a.statusRank - b.statusRank);
      else list.sort((a, b) => a.featuredRank - b.featuredRank);
      return list;
    }

    if (filterBar) {
      ['all', 'web', 'ai', 'completed', 'progress'].forEach((key) => {
        const badge = filterBar.querySelector(`[data-count-for="${key}"]`);
        if (badge) badge.textContent = String(filterByCategory(DATA.projects, key).length);
      });
    }

    function renderGrid() {
      const list = getVisibleProjects();
      if (resultCount) {
        resultCount.textContent = `Showing ${list.length} of ${DATA.projects.length} project${DATA.projects.length === 1 ? '' : 's'}`;
      }
      if (searchClear) searchClear.hidden = !currentQuery.trim();

      if (!list.length) {
        grid.innerHTML = `
          <div class="empty-state">
            <h3>No matching projects found</h3>
            <p style="color:var(--text-secondary);margin:8px 0 16px">Try clearing your search or choosing a different category.</p>
            <button type="button" class="btn btn-secondary btn-sm" id="reset-project-filters">Reset Filters</button>
          </div>`;
        document.getElementById('reset-project-filters')?.addEventListener('click', () => {
          currentQuery = '';
          currentFilter = 'all';
          currentSort = 'featured';
          if (searchInput) searchInput.value = '';
          if (sortSelect) sortSelect.value = 'featured';
          filterBar?.querySelectorAll('.filter-btn').forEach((b) => {
            const act = b.dataset.projectFilter === 'all';
            b.classList.toggle('is-active', act);
            b.setAttribute('aria-selected', String(act));
          });
          renderGrid();
        });
        return;
      }

      grid.innerHTML = list
        .map(
          (project, idx) => `
          <article class="card project-card spotlight-card tilt-card is-entering" style="--stagger: ${idx * 65}ms">
            <div class="project-card__media">
              <img
                src="${project.image}"
                alt="${project.imageAlt}"
                width="1280"
                height="720"
                loading="lazy"
                class="project-card__img"
              />
              <div class="project-card__media-overlay">
                <span class="status-badge ${statusClass(project.status)}">${project.statusLabel}</span>
                <span class="project-card__category-pill">${project.categoryLabel}</span>
              </div>
            </div>
            <div class="project-card__body">
              <h3 class="project-card__title">${project.title}</h3>
              <p class="project-card__desc">${project.summary}</p>
              <ul class="tech-list" aria-label="Technologies used">
                ${project.tech.slice(0, 4).map((t) => `<li class="tech-pill">${t}</li>`).join('')}
                ${project.tech.length > 4 ? `<li class="tech-pill">+${project.tech.length - 4}</li>` : ''}
              </ul>
              <div class="project-card__actions">
                <button type="button" class="btn btn-primary btn-sm" data-open-project="${project.id}">
                  <span>Case Study</span>${ICONS.arrowRight}
                </button>
                <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm" aria-label="Open GitHub for ${project.title}">
                  ${ICONS.github}<span>GitHub</span>
                </a>
              </div>
            </div>
          </article>`
        )
        .join('');
    }

    function renderModalTab(project, tab) {
      currentTab = tab;
      const panel = document.getElementById('modal-tab-panel');
      document.querySelectorAll('[data-modal-tab]').forEach((b) => {
        const active = b.dataset.modalTab === tab;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      if (!panel) return;

      if (tab === 'case') {
        panel.innerHTML = `
          <div class="case-grid is-swapping">
            <div class="case-box"><h5>Challenge</h5><p>${project.problem}</p></div>
            <div class="case-box"><h5>Solution</h5><p>${project.solution}</p></div>
            <div class="case-box"><h5>Outcome</h5><p>${project.outcome}</p></div>
          </div>`;
      } else if (tab === 'features') {
        panel.innerHTML = `
          <div class="is-swapping">
            <ul class="modal__features">${project.features.map((f) => `<li>${ICONS.check}<span>${f}</span></li>`).join('')}</ul>
          </div>`;
      } else {
        panel.innerHTML = `
          <div class="is-swapping">
            <p style="color:var(--text-secondary);line-height:1.7;margin-bottom:1rem">${project.approach}</p>
            <div class="modal__facts" style="margin-bottom:0">
              <div><span class="modal-fact__label">Role</span><span class="modal-fact__value">${project.role}</span></div>
              <div><span class="modal-fact__label">Status</span><span class="modal-fact__value">${project.statusLabel}</span></div>
              <div><span class="modal-fact__label">Timeline</span><span class="modal-fact__value">${project.timeline}</span></div>
            </div>
          </div>`;
      }
    }

    function populateModal(project) {
      currentModalProjectId = project.id;
      const img = document.getElementById('modal-image');
      img.src = project.image;
      img.alt = project.imageAlt;
      img.style.objectPosition = 'center center';
      img.classList.remove('is-zoomed');

      const galleryEl = document.getElementById('modal-gallery-thumbs');
      if (galleryEl && project.gallery?.length) {
        galleryEl.innerHTML = project.gallery
          .map(
            (g, i) => `
            <button type="button" class="gallery-thumb ${i === 0 ? 'is-active' : ''}" data-gallery-idx="${i}">
              ${g.caption.split('—')[0].trim()}
            </button>`
          )
          .join('');
        galleryEl.onclick = (e) => {
          const btn = e.target.closest('[data-gallery-idx]');
          if (!btn) return;
          const idx = Number(btn.dataset.galleryIdx);
          const item = project.gallery[idx];
          if (!item) return;
          img.src = item.src;
          img.alt = `${project.title} — ${item.caption}`;
          img.style.objectPosition = item.focus || 'center center';
          img.classList.toggle('is-zoomed', Boolean(item.zoom));
          galleryEl.querySelectorAll('.gallery-thumb').forEach((b) => b.classList.toggle('is-active', b === btn));
        };
      }

      const statusEl = document.getElementById('modal-status');
      statusEl.className = `status-badge ${statusClass(project.status)}`;
      statusEl.textContent = project.statusLabel;

      document.getElementById('modal-category').textContent = project.categoryLabel;
      document.getElementById('modal-year').textContent = project.year;
      document.getElementById('modal-title').textContent = project.title;
      document.getElementById('modal-summary').textContent = project.summary;
      document.getElementById('modal-tech').innerHTML = project.tech.map((t) => `<span class="tech-pill">${t}</span>`).join('');

      renderModalTab(project, 'overview');

      const demoHtml = project.demoUrl
        ? `<a href="${project.demoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">${ICONS.external}<span>Live Demo</span></a>`
        : `<button type="button" class="btn btn-secondary btn-sm" data-demo-note="${project.id}">${ICONS.info}<span>Demo Info</span></button>`;

      document.getElementById('modal-links').innerHTML = `
        <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">${ICONS.github}<span>${project.githubLabel}</span></a>
        ${demoHtml}
        <button type="button" class="btn btn-secondary btn-sm" id="modal-share-btn">${ICONS.share}<span>Share</span></button>
      `;

      document.getElementById('modal-share-btn')?.addEventListener('click', () => {
        const shareUrl = `${window.location.href.split('#')[0]}#project=${project.id}`;
        window.CYBRIX_SHARE(shareUrl, `${project.title} — CYBRIX`);
      });

      modalDialog.scrollTop = 0;
    }

    function openModal(projectId, triggerEl) {
      const project = DATA.projects.find((p) => p.id === projectId);
      if (!project) return;
      lastTriggerEl = triggerEl || document.activeElement;
      populateModal(project);
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('modal-open');
      requestAnimationFrame(() => modal.querySelector('.modal__close')?.focus());
    }
    window.CYBRIX_OPEN_PROJECT = (id) => openModal(id);

    function closeModal() {
      if (!modal.classList.contains('is-open')) return;
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('modal-open');
      if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') lastTriggerEl.focus();
    }

    function stepModal(delta) {
      const idx = DATA.projects.findIndex((p) => p.id === currentModalProjectId);
      if (idx === -1) return;
      populateModal(DATA.projects[(idx + delta + DATA.projects.length) % DATA.projects.length]);
    }

    document.addEventListener('click', (e) => {
      const opener = e.target.closest('[data-open-project]');
      if (opener) { openModal(opener.dataset.openProject, opener); return; }
      const tabBtn = e.target.closest('[data-modal-tab]');
      if (tabBtn && currentModalProjectId) {
        const proj = DATA.projects.find((p) => p.id === currentModalProjectId);
        if (proj) { renderModalTab(proj, tabBtn.dataset.modalTab); }
        return;
      }
      const demoNoteBtn = e.target.closest('[data-demo-note]');
      if (demoNoteBtn) {
        const proj = DATA.projects.find((p) => p.id === demoNoteBtn.dataset.demoNote);
        if (proj) showToast(proj.demoNote, 'info');
      }
    });

    modal.querySelectorAll('[data-modal-close]').forEach((el) => el.addEventListener('click', closeModal));
    document.getElementById('modal-prev')?.addEventListener('click', () => stepModal(-1));
    document.getElementById('modal-next')?.addEventListener('click', () => stepModal(1));

    document.addEventListener('keydown', (e) => {
      if (!modal.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeModal();
      else if (e.key === 'ArrowRight') stepModal(1);
      else if (e.key === 'ArrowLeft') stepModal(-1);
      else if (e.key === 'Tab') {
        const focusables = modalDialog.querySelectorAll('a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])');
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });

    filterBar?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-project-filter]');
      if (!btn) return;
      currentFilter = btn.dataset.projectFilter;
      filterBar.querySelectorAll('.filter-btn').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderGrid();
    });

    searchInput?.addEventListener('input', () => {
      currentQuery = searchInput.value;
      renderGrid();
    });

    searchClear?.addEventListener('click', () => {
      currentQuery = '';
      if (searchInput) { searchInput.value = ''; searchInput.focus(); }
      renderGrid();
    });

    sortSelect?.addEventListener('change', () => {
      currentSort = sortSelect.value;
      renderGrid();
    });

    renderGrid();

    // Open deep-linked project modal automatically (#project=smart-study-assistant)
    if (window.location.hash.startsWith('#project=')) {
      const pid = window.location.hash.replace('#project=', '').trim();
      setTimeout(() => openModal(pid), 450);
    }
  }

  /* --- 8. Education Timeline & Verified Achievements --- */
  function initTimelineAndAchievements() {
    const timeline = document.getElementById('education-timeline');
    if (timeline) {
      const frag = document.createDocumentFragment();
      DATA.education.forEach((item, idx) => {
        const article = document.createElement('article');
        article.className = 'timeline-item reveal';
        article.style.setProperty('--reveal-delay', `${idx * 70}ms`);
        const expanded = idx === 0;
        const detailsId = `timeline-details-${idx}`;
        article.innerHTML = `
          <div class="timeline-node" aria-hidden="true"></div>
          <div class="card timeline-card spotlight-card">
            <div class="timeline-card__top">
              <span class="timeline-period">${item.period}</span>
              <span class="timeline-kind">${item.kind}</span>
            </div>
            <h3 class="timeline-title">${item.title}</h3>
            <p class="timeline-org">${item.organization}</p>
            <p class="timeline-summary">${item.summary}</p>
            <button type="button" class="timeline-toggle" aria-expanded="${expanded}" aria-controls="${detailsId}">
              <span>${expanded ? 'Hide milestones' : 'View milestones'}</span>${ICONS.chevronDown}
            </button>
            <div class="timeline-details ${expanded ? 'is-open' : ''}" id="${detailsId}">
              <div class="timeline-details__inner">
                <ul class="timeline-list">${item.highlights.map((h) => `<li>${h}</li>`).join('')}</ul>
              </div>
            </div>
          </div>`;
        const toggleBtn = article.querySelector('.timeline-toggle');
        const detailsEl = article.querySelector('.timeline-details');
        toggleBtn.addEventListener('click', () => {
          const isOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
          toggleBtn.setAttribute('aria-expanded', String(!isOpen));
          toggleBtn.querySelector('span').textContent = isOpen ? 'View milestones' : 'Hide milestones';
          detailsEl.classList.toggle('is-open', !isOpen);
        });
        frag.appendChild(article);
      });
      timeline.appendChild(frag);
    }

    const achGrid = document.getElementById('achievements-grid');
    if (achGrid && DATA.achievements) {
      achGrid.innerHTML = DATA.achievements
        .map(
          (a) => `
          <article class="card achievement-card spotlight-card tilt-card reveal">
            <div class="achievement-card__top">
              <span class="achievement-card__kind">${a.kind}</span>
              <span class="status-badge ${a.status === 'Launched' ? 'status-badge--completed' : a.status === 'Upcoming' ? 'status-badge--prototype' : 'status-badge--progress'}">${a.status}</span>
            </div>
            <h4 class="achievement-card__title">${a.title}</h4>
            <p class="achievement-card__org">${a.org}</p>
            <p class="achievement-card__summary">${a.summary}</p>
          </article>`
        )
        .join('');
    }
  }

  /* --- 9. Quick Actions: Copy, Resume, Share, Print, LinkedIn --- */
  function initQuickActions() {
    document.querySelectorAll('[data-copy-email]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const email = btn.dataset.copyEmail || DATA.profile.email;
        await window.CYBRIX_COPY_TEXT(email, `Copied ${email} to clipboard`);
        const label = btn.querySelector('.copy-label');
        if (label) {
          btn.classList.add('is-copied');
          label.textContent = 'Copied!';
          setTimeout(() => { btn.classList.remove('is-copied'); label.textContent = 'Copy'; }, 2200);
        }
      });
    });

    document.querySelectorAll('[data-resume-download]').forEach((link) => {
      link.addEventListener('click', () => {
        showToast('Downloading Gaurav-Shinde-Resume.pdf...', 'success');
      });
    });

    document.querySelectorAll('[data-share-portfolio]').forEach((btn) => {
      btn.addEventListener('click', () => window.CYBRIX_SHARE());
    });

    document.querySelectorAll('[data-print-resume]').forEach((btn) => {
      btn.addEventListener('click', () => window.print());
    });

    const linkedinUrl = DATA.profile.linkedin && DATA.profile.linkedin.trim();
    const handleLinkedIn = () => {
      if (linkedinUrl) window.open(linkedinUrl, '_blank', 'noopener,noreferrer');
      else showToast('LinkedIn URL not added yet — update profile.linkedin in js/data.js', 'info');
    };
    const liText = document.getElementById('linkedin-trigger');
    const liBtn = document.getElementById('linkedin-btn');
    if (linkedinUrl && liText) liText.textContent = linkedinUrl.replace(/^https?:\/\/(www\.)?/, '');
    liText?.addEventListener('click', handleLinkedIn);
    liBtn?.addEventListener('click', handleLinkedIn);
  }

  /* --- 10. Contact Form (Validation + Honeypot Spam Protection + Mailto) --- */
  function initContactForm() {
    const form = document.getElementById('contact-form');
    const summary = document.getElementById('form-error-summary');
    const submitBtn = document.getElementById('contact-submit');
    const successBox = document.getElementById('form-success');
    const successText = document.getElementById('form-success-text');
    const mailtoLink = document.getElementById('mailto-launch-link');
    const resetBtn = document.getElementById('form-reset-btn');
    const honeypot = document.getElementById('contact-website');
    if (!form) return;

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    const fields = {
      name: {
        input: document.getElementById('contact-name'),
        errorEl: document.getElementById('name-error'),
        label: 'Full Name',
        validate: (v) => (v.trim() && v.trim().length < 2 ? 'Name should be at least 2 characters.' : '')
      },
      email: {
        input: document.getElementById('contact-email'),
        errorEl: document.getElementById('email-error'),
        label: 'Email Address',
        validate: (v) => (v.trim() && !emailPattern.test(v.trim()) ? 'Enter a valid email address.' : '')
      },
      subject: {
        input: document.getElementById('contact-subject'),
        errorEl: document.getElementById('subject-error'),
        label: 'Subject',
        validate: (v) => (v.trim() && v.trim().length < 3 ? 'Subject should be at least 3 characters.' : '')
      },
      message: {
        input: document.getElementById('contact-message'),
        errorEl: document.getElementById('message-error'),
        label: 'Message',
        validate: () => ''
      }
    };

    const touched = new Set();
    let lastSubmitTime = 0;

    function buildMailtoUrl({ recipient, nameVal, emailVal, subjectVal, messageVal }) {
      const subject = subjectVal
        ? `Portfolio Inquiry — Contact: ${subjectVal}`
        : 'Portfolio Inquiry — Contact';

      const senderName = nameVal || '[Sender Name]';
      const customNoteBlock = messageVal ? `\n\nMessage:\n${messageVal}` : '';
      const replyLine = emailVal ? `\nEmail: ${emailVal}` : '';

      const body = [
        'Hello,',
        '',
        'I visited your portfolio and would like to connect with you.',
        '',
        'I am interested in discussing your projects, technical skills and potential collaboration opportunities.',
        '',
        `Please feel free to get back to me.${customNoteBlock}`,
        '',
        'Best regards,',
        `${senderName}${replyLine}`
      ].join('\n');

      return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }

    function launchMailto(url) {
      const launcher = document.createElement('a');
      launcher.href = url;
      launcher.style.display = 'none';
      document.body.appendChild(launcher);
      launcher.click();
      launcher.remove();
    }

    function checkField(key) {
      const f = fields[key];
      const msg = f.validate(f.input.value);
      f.errorEl.textContent = msg;
      f.input.setAttribute('aria-invalid', msg ? 'true' : 'false');
      return msg;
    }

    Object.keys(fields).forEach((key) => {
      const f = fields[key];
      f.input.addEventListener('blur', () => {
        if (f.input.value.trim() !== '') { touched.add(key); checkField(key); }
      });
      f.input.addEventListener('input', () => {
        if (touched.has(key) || f.input.getAttribute('aria-invalid') === 'true') checkField(key);
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      // Honeypot check (bots silently ignored)
      if (honeypot && honeypot.value.trim() !== '') return;

      // Validate configured recipient email address first
      const recipient = (DATA.profile.email || '').trim();
      if (!recipient || !emailPattern.test(recipient)) {
        summary.hidden = false;
        summary.innerHTML =
          '<strong>Recipient email is not configured.</strong> Please ask the portfolio owner to set a valid email address in <code>js/data.js</code> (<code>profile.email</code>).';
        summary.focus();
        showToast('Recipient email is not configured yet.', 'info');
        return;
      }

      // Simple client-side submit cooldown
      const now = Date.now();
      if (now - lastSubmitTime < 1500) {
        showToast('Please wait a moment before clicking again.', 'info');
        return;
      }

      // Validate any fields that the visitor actually filled in
      const errors = [];
      Object.keys(fields).forEach((key) => {
        const val = fields[key].input.value.trim();
        if (val) {
          touched.add(key);
          const msg = checkField(key);
          if (msg) errors.push({ label: fields[key].label, msg, id: fields[key].input.id });
        } else {
          fields[key].errorEl.textContent = '';
          fields[key].input.setAttribute('aria-invalid', 'false');
        }
      });

      if (errors.length) {
        summary.hidden = false;
        summary.innerHTML = `<strong>Please fix ${errors.length} issue${errors.length === 1 ? '' : 's'} before continuing:</strong><ul>${errors
          .map((er) => `<li><a href="#${er.id}">${er.label}:</a> ${er.msg}</li>`)
          .join('')}</ul>`;
        summary.focus();
        showToast('Please check the highlighted form fields.', 'info');
        return;
      }

      lastSubmitTime = now;
      summary.hidden = true;
      summary.innerHTML = '';

      const nameVal = fields.name.input.value.trim();
      const emailVal = fields.email.input.value.trim();
      const subjectVal = fields.subject.input.value.trim();
      const messageVal = fields.message.input.value.trim();
      const mailto = buildMailtoUrl({ recipient, nameVal, emailVal, subjectVal, messageVal });

      if (mailtoLink) mailtoLink.href = mailto;
      if (successText) {
        const greeting = nameVal ? `Thanks, ${nameVal}! ` : '';
        successText.textContent = `${greeting}Opening your default email app with a prepared draft to ${recipient}. If it does not open automatically, click the button below.`;
      }

      const labelEl = submitBtn.querySelector('.submit-label');
      const finishSend = () => {
        submitBtn.classList.remove('is-sending');
        submitBtn.classList.add('is-sent');
        if (labelEl) labelEl.textContent = 'Draft Ready!';
        launchMailto(mailto);
        showToast(`Email draft prepared for ${recipient}`, 'success');

        setTimeout(() => {
          form.hidden = true;
          successBox.hidden = false;
          submitBtn.disabled = false;
          submitBtn.classList.remove('is-sent');
          if (labelEl) labelEl.textContent = 'Prepare Email Message';
        }, 420);
      };

      if (REDUCED_MOTION) {
        finishSend();
      } else {
        submitBtn.disabled = true;
        submitBtn.classList.remove('is-sent');
        submitBtn.classList.add('is-sending');
        if (labelEl) labelEl.textContent = 'Launching Draft...';
        setTimeout(finishSend, 780);
      }
    });

    resetBtn?.addEventListener('click', () => {
      form.reset();
      touched.clear();
      Object.keys(fields).forEach((key) => {
        fields[key].errorEl.textContent = '';
        fields[key].input.setAttribute('aria-invalid', 'false');
      });
      summary.hidden = true;
      successBox.hidden = true;
      form.hidden = false;
      fields.name.input.focus();
    });
  }

  /* --- 11. Interactive Cursor, 3D Tilt, Glare & Magnetic Buttons --- */
  function initPointerEffects() {
    if (!FINE_POINTER || REDUCED_MOTION) return;

    const ring = document.getElementById('cursor-ring');
    const dot = document.getElementById('cursor-dot');

    if (ring && dot) {
      let mx = -100, my = -100, rx = -100, ry = -100, started = false;
      window.addEventListener('pointermove', (e) => {
        mx = e.clientX; my = e.clientY;
        dot.style.transform = `translate3d(${mx - 3}px, ${my - 3}px, 0)`;
        if (!started) { started = true; ring.classList.add('is-active'); dot.classList.add('is-active'); rx = mx; ry = my; }
      }, { passive: true });
      document.addEventListener('pointerleave', () => { ring.classList.remove('is-active'); dot.classList.remove('is-active'); });
      document.addEventListener('pointerenter', () => { if (started) { ring.classList.add('is-active'); dot.classList.add('is-active'); } });
      document.addEventListener('pointerdown', () => ring.classList.add('is-pressed'));
      document.addEventListener('pointerup', () => ring.classList.remove('is-pressed'));
      const sel = 'a, button, input, textarea, select, [role="tab"], .skill-tag, .project-card';
      document.addEventListener('pointerover', (e) => { if (e.target.closest(sel)) ring.classList.add('is-hovering'); });
      document.addEventListener('pointerout', (e) => { if (e.target.closest(sel)) ring.classList.remove('is-hovering'); });

      const loop = () => {
        rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16;
        const size = ring.classList.contains('is-hovering') ? 28 : ring.classList.contains('is-pressed') ? 13 : 17;
        ring.style.transform = `translate3d(${rx - size}px, ${ry - size}px, 0)`;
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
    }

    // Delegated Spotlight & 3D Tilt + Glare
    document.addEventListener('pointermove', (e) => {
      const card = e.target.closest('.spotlight-card');
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
      if (card.classList.contains('tilt-card')) {
        const px = (x / rect.width - 0.5) * 2;
        const py = (y / rect.height - 0.5) * 2;
        const maxRot = card.classList.contains('project-card') ? 6 : 4.5;
        card.style.setProperty('--glare-x', `${((x / rect.width) * 100).toFixed(1)}%`);
        card.style.setProperty('--glare-y', `${((y / rect.height) * 100).toFixed(1)}%`);
        card.style.transform = `perspective(1100px) rotateY(${(px * maxRot).toFixed(2)}deg) rotateX(${(-py * maxRot).toFixed(2)}deg) translateY(-5px)`;
      }
    }, { passive: true });

    document.addEventListener('pointerout', (e) => {
      const card = e.target.closest('.tilt-card');
      if (card && !card.contains(e.relatedTarget)) card.style.transform = '';
    });

    // Subtle Magnetic CTA Buttons
    document.querySelectorAll('.btn-magnetic').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.16;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.2;
        btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
      });
      btn.addEventListener('pointerleave', () => {
        btn.style.transform = '';
      });
    });

    // 3D Hero Portrait Stage Tilt & Specular Glare
    const portraitStage = document.getElementById('portrait-stage');
    const heroSection = document.getElementById('home');
    if (portraitStage && heroSection) {
      let targetRX = 0, targetRY = 0, currentRX = 0, currentRY = 0, glareX = 50, glareY = 30, stageRaf = null;
      const animateStage = () => {
        currentRX += (targetRX - currentRX) * 0.1;
        currentRY += (targetRY - currentRY) * 0.1;
        portraitStage.style.transform = `rotateX(${currentRX.toFixed(2)}deg) rotateY(${currentRY.toFixed(2)}deg)`;
        portraitStage.style.setProperty('--glare-x', `${glareX.toFixed(1)}%`);
        portraitStage.style.setProperty('--glare-y', `${glareY.toFixed(1)}%`);
        stageRaf = Math.abs(targetRX - currentRX) > 0.02 || Math.abs(targetRY - currentRY) > 0.02
          ? requestAnimationFrame(animateStage) : null;
      };
      heroSection.addEventListener('pointermove', (e) => {
        const rect = portraitStage.getBoundingClientRect();
        const nx = Math.max(-1, Math.min(1, (e.clientX - (rect.left + rect.width / 2)) / 280));
        const ny = Math.max(-1, Math.min(1, (e.clientY - (rect.top + rect.height / 2)) / 280));
        targetRY = nx * 12; targetRX = -ny * 10;
        glareX = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
        glareY = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
        if (!stageRaf) stageRaf = requestAnimationFrame(animateStage);
      }, { passive: true });
      heroSection.addEventListener('pointerleave', () => {
        targetRX = 0; targetRY = 0;
        if (!stageRaf) stageRaf = requestAnimationFrame(animateStage);
      });
    }
  }

  /* --- 12. 3D Controls Toast, Keyboard A11y & Easter Egg Celebration --- */
  function initControlsA11yAndEasterEgg() {
    document.querySelectorAll('[data-3d-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const labels = {
          core: '3D Core: Geodesic Icosahedron active',
          cube: '3D Cube: Nested Tesseract active',
          helix: '3D Helix: Dual Neural Strand active'
        };
        if (labels[btn.dataset['3dMode']]) showToast(labels[btn.dataset['3dMode']], 'info');
      });
    });

    document.querySelectorAll('[role="tablist"]').forEach((tablist) => {
      tablist.addEventListener('keydown', (e) => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
        const idx = tabs.indexOf(document.activeElement);
        if (idx === -1) return;
        e.preventDefault();
        const nextIdx = e.key === 'ArrowRight' ? (idx + 1) % tabs.length : (idx - 1 + tabs.length) % tabs.length;
        tabs[nextIdx].focus();
        tabs[nextIdx].click();
      });
    });

    // Subtle confetti celebration (Konami code or 5 rapid clicks on header logo)
    function celebrate(msg) {
      showToast(msg || 'CYBRIX Developer Mode unlocked!', 'success');
      if (REDUCED_MOTION) return;

      const c = document.createElement('canvas');
      c.className = 'celebrate-canvas';
      c.width = window.innerWidth;
      c.height = window.innerHeight;
      document.body.appendChild(c);
      const ctx = c.getContext('2d');
      const colors = ['#38BDF8', '#7DD3FC', '#0EA5E9', '#E0F2FE', '#34D399', '#94A3B8'];
      const sparks = Array.from({ length: 78 }, () => ({
        x: c.width / 2 + (Math.random() - 0.5) * 180,
        y: c.height * 0.36,
        vx: (Math.random() - 0.5) * 11,
        vy: -Math.random() * 9 - 4,
        size: Math.random() * 6 + 3,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 1
      }));

      const draw = () => {
        ctx.clearRect(0, 0, c.width, c.height);
        let alive = false;
        sparks.forEach((p) => {
          p.vy += 0.28;
          p.x += p.vx;
          p.y += p.vy;
          p.life -= 0.015;
          if (p.life > 0) {
            alive = true;
            ctx.globalAlpha = Math.max(0, p.life);
            ctx.fillStyle = p.color;
            ctx.fillRect(p.x, p.y, p.size, p.size * 0.6);
          }
        });
        if (alive) requestAnimationFrame(draw);
        else c.remove();
      };
      requestAnimationFrame(draw);
    }
    window.CYBRIX_CELEBRATE = celebrate;

    // Konami Code
    const konami = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let kIdx = 0;
    document.addEventListener('keydown', (e) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      if (key === konami[kIdx]) {
        kIdx++;
        if (kIdx === konami.length) { kIdx = 0; celebrate('Konami Code detected — CYBRIX Spark!'); }
      } else {
        kIdx = 0;
      }
    });

    // 5 rapid clicks on brand logo
    const logo = document.querySelector('.site-header .brand-logo');
    let logoClicks = 0, logoTimer;
    logo?.addEventListener('click', () => {
      logoClicks++;
      clearTimeout(logoTimer);
      logoTimer = setTimeout(() => { logoClicks = 0; }, 1400);
      if (logoClicks >= 5) { logoClicks = 0; celebrate('Hidden Easter Egg found — Nice curiosity!'); }
    });
  }

  /* --- 13. PWA Service Worker & Install Prompt --- */
  function initPWA() {
    if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === '127.0.0.1' || location.hostname === 'localhost')) {
      navigator.serviceWorker.register('sw.js').catch(() => {});
    }
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      window.CYBRIX_INSTALL_PROMPT = e;
    });
  }

  function initFooterYear() {
    const yearEl = document.getElementById('current-year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  document.addEventListener('DOMContentLoaded', () => {
    initPreloader();
    initTheme();
    initFooterYear();
    initTimelineAndAchievements();
    initSkills();
    initProjects();
    initQuickActions();
    initContactForm();
    initNavigation();
    initTypingAnimation();
    initScrollChrome();
    initRevealsAndCounters();
    initControlsA11yAndEasterEgg();
    initPointerEffects();
    initPWA();
  });
})();
