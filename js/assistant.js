/* ==========================================================================
   CYBRIX Portfolio FAQ Assistant
   Clearly labelled local rule-based FAQ guide built strictly on CYBRIX_DATA.
   Zero fake LLM claims, zero exposed API keys, 100% honest & instant.
   ========================================================================== */

(function () {
  'use strict';

  const DATA = window.CYBRIX_DATA;
  if (!DATA) return;

  function answerQuestion(raw) {
    const q = raw.trim().toLowerCase();
    const skillNames = DATA.skillCategories.flatMap((c) => c.skills.map((s) => s.name)).join(', ');

    if (/who|gaurav|about|intro|student|branch|cybrix/.test(q)) {
      return {
        text: `**${DATA.profile.name}** is a **${DATA.profile.education}** in **${DATA.profile.branch}**. Under the personal brand **CYBRIX**, he focuses on clean web development, UI/UX design, programming fundamentals, and AI-assisted workflows.`,
        action: { label: 'Go to About Me', type: 'scroll', target: '#about' }
      };
    }

    if (/tour|travel/.test(q)) {
      return {
        text: 'The **Tours & Travelling Website** is a completed responsive travel showcase built with HTML5, CSS3, and JavaScript featuring destination cards, itinerary badges, and a clean inquiry flow.',
        action: { label: 'Open Case Study', type: 'project', target: 'tours-travelling' }
      };
    }

    if (/cafe|coffee|order/.test(q)) {
      return {
        text: 'The **Cafe Ordering Website** is a completed specialty cafe ordering interface with categorized coffee menus, warm editorial branding, and interactive cart summary logic.',
        action: { label: 'Open Case Study', type: 'project', target: 'cafe-ordering' }
      };
    }

    if (/study|pomodoro|flashcard/.test(q)) {
      return {
        text: '**Smart Study Assistant** is an in-progress productivity workspace combining a circular Pomodoro timer, task checklist, flashcards, and streak visualization.',
        action: { label: 'Open Case Study', type: 'project', target: 'smart-study-assistant' }
      };
    }

    if (/video|edit|reference/.test(q)) {
      return {
        text: '**AI Reference Video Editing Software** is a prototype/concept exploring multi-track timelines, waveform alignment, and AI style-match color grading panels.',
        action: { label: 'Open Case Study', type: 'project', target: 'ai-video-editor' }
      };
    }

    if (/project|build|portfolio|work|app/.test(q)) {
      const titles = DATA.projects.map((p) => `${p.title} (${p.statusLabel})`).join(' · ');
      return {
        text: `CYBRIX features **4 main projects**: ${titles}. You can search, filter, sort, and open full case studies in the Projects section.`,
        action: { label: 'Browse Projects', type: 'scroll', target: '#projects' }
      };
    }

    if (/skill|tech|stack|language|python|node|html|css|javascript|c\+\+/.test(q)) {
      return {
        text: `Listed technologies include: **${skillNames}**. Each skill is organized with an honest qualitative learning stage (no fabricated percentages).`,
        action: { label: 'Explore Skills', type: 'scroll', target: '#skills' }
      };
    }

    if (/contact|email|reach|hire|collab|instagram|social|linkedin/.test(q)) {
      return {
        text: `Reach Gaurav at **${DATA.profile.email}**, on **GitHub** (gauravshinde8275-pixel), **Instagram** (@itzz_gauravshinde), or **LinkedIn** (nakul-shelke-9113b6431). You can also use the contact form for a ready email draft.`,
        action: { label: 'Go to Contact', type: 'scroll', target: '#contact' }
      };
    }

    if (/beauty|bug|competition|contest|award|cert/.test(q)) {
      return {
        text: 'CYBRIX was built for the **BEAUTY & THE BUG UI Design Competition** under **BEAUTY_04 — Best UI: Personal Student Portfolio Page**. Only verified entries are shown — no fabricated awards or certificates.',
        action: { label: 'View Journey', type: 'scroll', target: '#education' }
      };
    }

    if (/resume|cv|pdf|github|download/.test(q)) {
      return {
        text: 'You can download **Gaurav-Shinde-Resume.pdf** directly from the navbar or use Print-Friendly Resume via **Ctrl+K**. GitHub: github.com/gauravshinde8275-pixel.',
        action: { label: 'Download Resume', type: 'resume', target: 'assets/Gaurav-Shinde-Resume.pdf' }
      };
    }

    if (/3d|theme|dark|light|ctrl|shortcut|command/.test(q)) {
      return {
        text: 'Try switching between **Dark Premium** and **Light Minimal** themes, dragging the **3D Hero Stage** (`Core` / `Cube` / `Helix`), or pressing **Ctrl+K** for the Command Palette!',
        action: { label: 'Open Command Palette', type: 'cmd', target: '' }
      };
    }

    return {
      text: 'This is a **local FAQ guide** (not a live AI model), so it answers questions strictly from CYBRIX portfolio data. Try asking about **Gaurav**, **skills**, **projects**, **BEAUTY_04**, **resume**, or **contact**!',
      action: { label: 'Browse All Sections', type: 'scroll', target: '#projects' }
    };
  }

  function formatRichText(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  }

  document.addEventListener('DOMContentLoaded', () => {
    const fab = document.getElementById('faq-fab');
    const drawer = document.getElementById('faq-drawer');
    const closeBtn = document.getElementById('faq-close');
    const messages = document.getElementById('faq-messages');
    const chips = document.getElementById('faq-chips');
    const form = document.getElementById('faq-form');
    const input = document.getElementById('faq-input');
    if (!fab || !drawer || !messages || !form || !input) return;

    function addMessage(sender, text, action = null) {
      const bubble = document.createElement('div');
      bubble.className = `faq-msg faq-msg--${sender}`;
      bubble.innerHTML = `<p>${formatRichText(text)}</p>`;

      if (action) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'faq-action-btn';
        btn.textContent = `${action.label} →`;
        btn.addEventListener('click', () => {
          if (action.type === 'scroll') {
            setOpen(false);
            document.querySelector(action.target)?.scrollIntoView({ behavior: 'smooth' });
          } else if (action.type === 'project') {
            setOpen(false);
            window.CYBRIX_OPEN_PROJECT?.(action.target);
          } else if (action.type === 'resume') {
            const a = document.createElement('a');
            a.href = action.target;
            a.download = 'Gaurav-Shinde-Resume.pdf';
            a.click();
          } else if (action.type === 'cmd') {
            setOpen(false);
            window.CYBRIX_OPEN_CMD?.();
          }
        });
        bubble.appendChild(btn);
      }

      messages.appendChild(bubble);
      messages.scrollTop = messages.scrollHeight;
    }

    function setOpen(open) {
      drawer.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', String(!open));
      fab.setAttribute('aria-expanded', String(open));
      if (open) {
        setTimeout(() => input.focus(), 120);
      }
    }

    function ask(query) {
      const clean = query.trim();
      if (!clean) return;
      addMessage('user', clean);
      const reply = answerQuestion(clean);
      setTimeout(() => {
        addMessage('bot', reply.text, reply.action);
      }, 220);
    }

    // Seed welcome + suggestions
    addMessage(
      'bot',
      'Hi! I am the **CYBRIX Portfolio FAQ Assistant** — a local rule-based guide (not a live AI model). Ask anything about Gaurav, skills, projects, resume, or contact info.'
    );

    if (chips) {
      chips.innerHTML = DATA.faqSuggestions
        .map((q) => `<button type="button" class="faq-chip">${q}</button>`)
        .join('');
      chips.addEventListener('click', (e) => {
        const chip = e.target.closest('.faq-chip');
        if (chip) ask(chip.textContent);
      });
    }

    fab.addEventListener('click', () => setOpen(!drawer.classList.contains('is-open')));
    if (closeBtn) closeBtn.addEventListener('click', () => setOpen(false));

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      ask(input.value);
      input.value = '';
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        setOpen(false);
        fab.focus();
      }
    });

    window.CYBRIX_OPEN_ASSISTANT = () => setOpen(true);
  });
})();
