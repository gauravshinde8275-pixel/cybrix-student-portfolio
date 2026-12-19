/* ==========================================================================
   CYBRIX Command Palette (Ctrl+K / Cmd+K)
   Searchable keyboard-first quick launcher for sections, projects, themes,
   3D modes, resume, FAQ assistant, and sharing.
   ========================================================================== */

(function () {
  'use strict';

  const DATA = window.CYBRIX_DATA;
  if (!DATA) return;

  function buildCommands() {
    const navCmds = [
      { id: 'nav-home', group: 'Navigate', label: 'Go to Home', meta: 'Hero & 3D Stage', keywords: 'home hero top start', run: () => scrollToSection('#home') },
      { id: 'nav-about', group: 'Navigate', label: 'Go to About Me', meta: 'Profile & Pillars', keywords: 'about bio profile gaurav', run: () => scrollToSection('#about') },
      { id: 'nav-skills', group: 'Navigate', label: 'Go to Skills & Ecosystem', meta: '11 core technologies', keywords: 'skills tech python css js', run: () => scrollToSection('#skills') },
      { id: 'nav-projects', group: 'Navigate', label: 'Go to Projects Showcase', meta: 'Searchable gallery', keywords: 'projects work portfolio', run: () => scrollToSection('#projects') },
      { id: 'nav-education', group: 'Navigate', label: 'Go to Journey & Achievements', meta: 'Timeline & roadmap', keywords: 'education journey timeline awards certs', run: () => scrollToSection('#education') },
      { id: 'nav-contact', group: 'Navigate', label: 'Go to Contact', meta: 'Email & form', keywords: 'contact email message social', run: () => scrollToSection('#contact') }
    ];

    const projectCmds = DATA.projects.map((p) => ({
      id: `proj-${p.id}`,
      group: 'Projects',
      label: `Open ${p.title}`,
      meta: `${p.statusLabel} · ${p.categoryLabel}`,
      keywords: `project case study modal ${p.title} ${p.keywords}`,
      run: () => {
        if (window.CYBRIX_OPEN_PROJECT) window.CYBRIX_OPEN_PROJECT(p.id);
      }
    }));

    const actionCmds = [
      {
        id: 'act-theme',
        group: 'Appearance & 3D',
        label: 'Toggle Light / Dark Theme',
        meta: 'Dark Premium ↔ Light Minimal',
        keywords: 'theme dark light mode switch appearance',
        run: () => document.getElementById('theme-toggle')?.click()
      },
      {
        id: 'act-3d-core',
        group: 'Appearance & 3D',
        label: 'Switch 3D Stage: Core',
        meta: 'Geodesic Icosahedron',
        keywords: '3d core icosahedron orb',
        run: () => switch3D('core')
      },
      {
        id: 'act-3d-cube',
        group: 'Appearance & 3D',
        label: 'Switch 3D Stage: Cube',
        meta: 'Nested 4D Tesseract',
        keywords: '3d cube tesseract',
        run: () => switch3D('cube')
      },
      {
        id: 'act-3d-helix',
        group: 'Appearance & 3D',
        label: 'Switch 3D Stage: Helix',
        meta: 'Dual Neural Strand',
        keywords: '3d helix dna strand',
        run: () => switch3D('helix')
      },
      {
        id: 'act-faq',
        group: 'Tools & Links',
        label: 'Open Portfolio FAQ Assistant',
        meta: 'Local rule-based guide',
        keywords: 'faq assistant chat help question guide',
        run: () => window.CYBRIX_OPEN_ASSISTANT?.()
      },
      {
        id: 'act-copy-email',
        group: 'Tools & Links',
        label: 'Copy Email Address',
        meta: DATA.profile.email,
        keywords: 'copy email mail contact gaurav',
        run: () => window.CYBRIX_COPY_TEXT?.(DATA.profile.email, `Copied ${DATA.profile.email}`)
      },
      {
        id: 'act-resume',
        group: 'Tools & Links',
        label: 'Download Resume PDF',
        meta: 'Gaurav-Shinde-Resume.pdf',
        keywords: 'resume cv pdf download',
        run: () => {
          const a = document.createElement('a');
          a.href = 'assets/Gaurav-Shinde-Resume.pdf';
          a.download = 'Gaurav-Shinde-Resume.pdf';
          a.click();
          window.CYBRIX_TOAST?.('Downloading Gaurav-Shinde-Resume.pdf...', 'success');
        }
      },
      {
        id: 'act-print',
        group: 'Tools & Links',
        label: 'Print-Friendly Resume View',
        meta: 'Clean print stylesheet',
        keywords: 'print resume pdf export',
        run: () => window.print()
      },
      {
        id: 'act-share',
        group: 'Tools & Links',
        label: 'Share CYBRIX Portfolio',
        meta: 'Web Share or copy URL',
        keywords: 'share link url copy portfolio',
        run: () => window.CYBRIX_SHARE?.()
      },
      {
        id: 'act-github',
        group: 'Tools & Links',
        label: 'Open GitHub Profile',
        meta: 'github.com/gauravshinde8275-pixel',
        keywords: 'github code repositories',
        run: () => window.open(DATA.profile.github, '_blank', 'noopener,noreferrer')
      },
      {
        id: 'act-linkedin',
        group: 'Tools & Links',
        label: 'Open LinkedIn Profile',
        meta: 'linkedin.com/in/nakul-shelke-9113b6431',
        keywords: 'linkedin profile social connect',
        run: () => window.open(DATA.profile.linkedin, '_blank', 'noopener,noreferrer')
      },
      {
        id: 'act-easter',
        group: 'Tools & Links',
        label: 'Trigger CYBRIX Spark Celebration',
        meta: 'Hidden developer Easter egg',
        keywords: 'easter egg confetti secret konami celebration',
        run: () => window.CYBRIX_CELEBRATE?.('CYBRIX Spark unlocked!')
      }
    ];

    return [...navCmds, ...projectCmds, ...actionCmds];
  }

  function scrollToSection(selector) {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function switch3D(mode) {
    scrollToSection('#home');
    setTimeout(() => {
      document.querySelector(`[data-3d-mode="${mode}"]`)?.click();
    }, 220);
  }

  document.addEventListener('DOMContentLoaded', () => {
    const overlay = document.getElementById('cmd-palette');
    const input = document.getElementById('cmd-input');
    const listEl = document.getElementById('cmd-list');
    if (!overlay || !input || !listEl) return;

    const commands = buildCommands();
    let filtered = commands.slice();
    let activeIdx = 0;
    let lastFocus = null;

    function render() {
      if (!filtered.length) {
        listEl.innerHTML = `<div class="cmd-empty">No matching commands found. Try "projects", "theme", "3d", or "resume".</div>`;
        return;
      }

      let lastGroup = '';
      listEl.innerHTML = filtered
        .map((cmd, idx) => {
          const groupHeader = cmd.group !== lastGroup ? `<div class="cmd-group">${cmd.group}</div>` : '';
          lastGroup = cmd.group;
          return `${groupHeader}
            <button
              type="button"
              class="cmd-item ${idx === activeIdx ? 'is-selected' : ''}"
              role="option"
              aria-selected="${idx === activeIdx}"
              data-cmd-idx="${idx}"
            >
              <span class="cmd-item__label">${cmd.label}</span>
              <span class="cmd-item__meta">${cmd.meta}</span>
            </button>`;
        })
        .join('');

      const selectedEl = listEl.querySelector('.cmd-item.is-selected');
      if (selectedEl) selectedEl.scrollIntoView({ block: 'nearest' });
    }

    function open() {
      lastFocus = document.activeElement;
      input.value = '';
      filtered = commands.slice();
      activeIdx = 0;
      render();
      overlay.classList.add('is-open');
      overlay.setAttribute('aria-hidden', 'false');
      document.body.classList.add('modal-open');
      requestAnimationFrame(() => input.focus());
    }

    function close() {
      if (!overlay.classList.contains('is-open')) return;
      overlay.classList.remove('is-open');
      overlay.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('modal-open');
      if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
    }

    function execute(idx) {
      const cmd = filtered[idx];
      if (!cmd) return;
      close();
      setTimeout(() => cmd.run(), 90);
    }

    input.addEventListener('input', () => {
      const q = input.value.trim().toLowerCase();
      filtered = !q
        ? commands.slice()
        : commands.filter((c) => `${c.label} ${c.meta} ${c.group} ${c.keywords}`.toLowerCase().includes(q));
      activeIdx = 0;
      render();
    });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (!filtered.length) return;
        activeIdx = (activeIdx + 1) % filtered.length;
        render();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (!filtered.length) return;
        activeIdx = (activeIdx - 1 + filtered.length) % filtered.length;
        render();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        execute(activeIdx);
      } else if (e.key === 'Escape') {
        e.preventDefault();
        close();
      }
    });

    listEl.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cmd-idx]');
      if (!btn) return;
      execute(Number(btn.dataset.cmdIdx));
    });

    overlay.querySelectorAll('[data-cmd-close]').forEach((el) => {
      el.addEventListener('click', close);
    });

    document.querySelectorAll('[data-open-cmd]').forEach((btn) => {
      btn.addEventListener('click', open);
    });

    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (overlay.classList.contains('is-open')) close();
        else open();
      } else if (e.key === 'Escape' && overlay.classList.contains('is-open')) {
        close();
      }
    });

    window.CYBRIX_OPEN_CMD = open;
  });
})();
