(() => {
  'use strict';

  const root = document.documentElement;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. Progressive Scroll Reveal
     ------------------------------------------------------------------------ */
  const revealNodes = document.querySelectorAll('[data-reveal]');
  if (revealNodes.length > 0 && 'IntersectionObserver' in window && !prefersReducedMotion) {
    root.classList.add('js-ready');

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
    );

    revealNodes.forEach((node) => {
      const rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        node.classList.add('is-visible');
      } else {
        revealObserver.observe(node);
      }
    });
  } else {
    revealNodes.forEach((node) => node.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     2. Theme Toggle (Light / Dark)
     ------------------------------------------------------------------------ */
  const themeToggle = document.getElementById('theme-toggle');
  const themeLabel = document.getElementById('theme-toggle-label');

  function getSavedTheme() {
    try {
      return localStorage.getItem('theme');
    } catch {
      return null;
    }
  }

  function saveTheme(theme) {
    try {
      localStorage.setItem('theme', theme);
    } catch {
      /* Ignore storage restrictions */
    }
  }

  function applyTheme(theme) {
    const isDark = theme === 'dark';
    if (isDark) {
      root.setAttribute('data-theme', 'dark');
    } else {
      root.removeAttribute('data-theme');
    }

    if (themeToggle) {
      themeToggle.setAttribute('aria-pressed', String(isDark));
      themeToggle.setAttribute(
        'aria-label',
        isDark ? 'Switch to light theme' : 'Switch to dark theme'
      );
    }

    if (themeLabel) {
      themeLabel.textContent = isDark ? 'Light' : 'Dark';
    }
  }

  const initialTheme =
    getSavedTheme() || (root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');
  applyTheme(initialTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const nextTheme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(nextTheme);
      saveTheme(nextTheme);
    });
  }

  /* ------------------------------------------------------------------------
     3. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById('mobile-menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');

  function setMobileMenuOpen(open) {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    mobileNav.classList.toggle('is-open', open);
    mobileNav.hidden = !open;
  }

  if (menuToggle && mobileNav) {
    setMobileMenuOpen(false);

    menuToggle.addEventListener('click', () => {
      const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      setMobileMenuOpen(!isExpanded);
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMobileMenuOpen(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
        setMobileMenuOpen(false);
        menuToggle.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Scroll Progress Bar & Active Section Navigation
     ------------------------------------------------------------------------ */
  const progressBar = document.getElementById('scroll-progress');
  const navLinks = Array.from(document.querySelectorAll('.desktop-nav .nav-link[href^="#"]'));
  const sections = navLinks
    .map((link) => {
      const targetId = link.getAttribute('href').slice(1);
      const section = document.getElementById(targetId);
      return section ? { link, section } : null;
    })
    .filter(Boolean);

  let scrollRafPending = false;

  function updateScrollProgress() {
    scrollRafPending = false;
    if (!progressBar) return;
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / scrollHeight) * 100)) : 0;
    progressBar.style.width = `${progress.toFixed(2)}%`;
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!scrollRafPending) {
        scrollRafPending = true;
        window.requestAnimationFrame(updateScrollProgress);
      }
    },
    { passive: true }
  );
  updateScrollProgress();

  if (sections.length > 0 && 'IntersectionObserver' in window) {
    const activeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((link) => {
              const isMatch = link.getAttribute('href') === `#${id}`;
              if (isMatch) {
                link.setAttribute('aria-current', 'true');
              } else {
                link.removeAttribute('aria-current');
              }
            });
          }
        });
      },
      { rootMargin: '-32% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach(({ section }) => activeObserver.observe(section));
  }

  /* ------------------------------------------------------------------------
     5. Interactive AutoPR 5-Stage Architecture Explorer
     ------------------------------------------------------------------------ */
  const stageData = [
    {
      eyebrow: 'Stage 01 · Triage Node',
      title: 'Automated Issue Triage',
      desc: 'Evaluates incoming GitHub issue tickets before spending retrieval or synthesis compute. Issues lacking reproduction context or actionable specifications are escalated early to a human maintainer.',
      chips: ['LangGraph Node', 'Actionability Gate', 'Early Escalation'],
      input: 'GitHub Issue Ticket',
      output: 'is_actionable == True → Retrieval | False → Escalate',
      loop: 'Pre-flight gate; runs once at ticket ingestion.',
      highlightLoop: false
    },
    {
      eyebrow: 'Stage 02 · Hybrid Context Retrieval',
      title: 'AST, BM25 & Dense Vector Search',
      desc: 'Combines structural Python AST parsing, exact identifier matching via BM25, and dense semantic embeddings (BAAI/bge-small-en-v1.5), fused cleanly with Reciprocal Rank Fusion (k = 60).',
      chips: ['Python AST', 'BM25 Lexical', 'BAAI/bge-small-en-v1.5', 'RRF (k=60)'],
      input: 'Actionable Issue + Repository Tree',
      output: 'Ranked Code & Symbol Context Bundle',
      loop: 'Feeds grounded repository symbols directly into solution planning.',
      highlightLoop: false
    },
    {
      eyebrow: 'Stage 03 · Plan & Patch',
      title: 'Solution Planning & Code Patching',
      desc: 'Synthesizes a targeted repair plan and concrete code patches using Google Gemini inside a LangGraph state machine. Accepts both initial context and stderr repair feedback on retry cycles.',
      chips: ['LangGraph State', 'Google Gemini', 'Targeted Patching'],
      input: 'Ranked Context + Prior Failing Test Feedback (on retry)',
      output: 'Candidate Code Patch',
      loop: 'Target node of the iterative repair loop when sandbox tests fail.',
      highlightLoop: true
    },
    {
      eyebrow: 'Stage 04 · Sandbox Verification Engine',
      title: 'Isolated Ephemeral Test Execution',
      desc: 'Applies candidate patches inside an isolated ephemeral workspace guarded by strict execution timeouts and runs the project pytest suite to verify correctness objectively.',
      chips: ['Ephemeral Workspace', 'pytest Runner', 'Timeout Guards'],
      input: 'Candidate Code Patch',
      output: 'Exit Code, Failing Test Names & Captured stderr',
      loop: 'If tests fail and retries remain, routes diagnostics back to Stage 03.',
      highlightLoop: true
    },
    {
      eyebrow: 'Stage 05 · Self-Repair or Pull Request',
      title: 'Verified PR Generation & Escalation',
      desc: 'Ingests pytest exit codes, failing test names, and stderr across retry attempts until tests pass—opening a production-ready Pull Request only after verification succeeds, or escalating cleanly when retries exhaust.',
      chips: ['Iterative Repair Loop', 'PR Automation', 'Human Escalation'],
      input: 'Verified Sandbox Result or Exhausted Retry State',
      output: 'Opened GitHub Pull Request (Pass) / Escalation Report',
      loop: 'Closes the verification loop—only green builds produce Pull Requests.',
      highlightLoop: true
    }
  ];

  const stageTabs = Array.from(document.querySelectorAll('.stage-tab[role="tab"]'));
  const stagePanel = document.getElementById('stage-panel');
  const stagePrevBtn = document.getElementById('stage-prev');
  const stageNextBtn = document.getElementById('stage-next');
  const stageCounter = document.getElementById('stage-counter');
  const retryLoopBar = document.getElementById('retry-loop-bar');

  const stageEyebrowEl = document.getElementById('stage-eyebrow');
  const stageTitleEl = document.getElementById('stage-title');
  const stageDescEl = document.getElementById('stage-desc');
  const stageChipsEl = document.getElementById('stage-chips');
  const stageInputEl = document.getElementById('stage-input');
  const stageOutputEl = document.getElementById('stage-output');
  const stageLoopEl = document.getElementById('stage-loop');

  let activeStageIndex = 0;

  function renderStage(index, moveFocus = false) {
    if (index < 0 || index >= stageData.length) return;
    activeStageIndex = index;
    const data = stageData[index];

    stageTabs.forEach((tab, i) => {
      const selected = i === index;
      tab.setAttribute('aria-selected', String(selected));
      tab.setAttribute('tabindex', selected ? '0' : '-1');
      if (selected && moveFocus) {
        tab.focus();
      }
    });

    if (stagePanel && stageTabs[index]) {
      stagePanel.setAttribute('aria-labelledby', stageTabs[index].id);
    }

    if (stageEyebrowEl) stageEyebrowEl.textContent = data.eyebrow;
    if (stageTitleEl) stageTitleEl.textContent = data.title;
    if (stageDescEl) stageDescEl.textContent = data.desc;
    if (stageInputEl) stageInputEl.textContent = data.input;
    if (stageOutputEl) stageOutputEl.textContent = data.output;
    if (stageLoopEl) stageLoopEl.textContent = data.loop;

    if (stageChipsEl) {
      stageChipsEl.replaceChildren(
        ...data.chips.map((label) => {
          const span = document.createElement('span');
          span.className = 'stage-chip';
          span.textContent = label;
          return span;
        })
      );
    }

    if (stageCounter) {
      stageCounter.textContent = `Stage ${index + 1} of ${stageData.length}`;
    }

    if (stagePrevBtn) {
      stagePrevBtn.disabled = index === 0;
    }

    if (stageNextBtn) {
      stageNextBtn.disabled = index === stageData.length - 1;
    }

    if (retryLoopBar) {
      retryLoopBar.classList.toggle('is-highlighted', data.highlightLoop);
    }
  }

  if (stageTabs.length === stageData.length) {
    stageTabs.forEach((tab, index) => {
      tab.addEventListener('click', () => renderStage(index));

      tab.addEventListener('keydown', (event) => {
        if (event.key === 'ArrowRight') {
          event.preventDefault();
          renderStage((index + 1) % stageTabs.length, true);
        } else if (event.key === 'ArrowLeft') {
          event.preventDefault();
          renderStage((index - 1 + stageTabs.length) % stageTabs.length, true);
        } else if (event.key === 'Home') {
          event.preventDefault();
          renderStage(0, true);
        } else if (event.key === 'End') {
          event.preventDefault();
          renderStage(stageTabs.length - 1, true);
        }
      });
    });

    if (stagePrevBtn) {
      stagePrevBtn.addEventListener('click', () => {
        if (activeStageIndex > 0) renderStage(activeStageIndex - 1);
      });
    }

    if (stageNextBtn) {
      stageNextBtn.addEventListener('click', () => {
        if (activeStageIndex < stageData.length - 1) renderStage(activeStageIndex + 1);
      });
    }

    renderStage(0);
  }

  /* ------------------------------------------------------------------------
     6. Repository Category Filter
     ------------------------------------------------------------------------ */
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn[data-filter]'));
  const repoItems = Array.from(document.querySelectorAll('#repo-list .repo-item'));
  const filterStatus = document.getElementById('repo-filter-status');

  function applyRepoFilter(filter) {
    let visibleCount = 0;

    repoItems.forEach((item) => {
      const type = item.getAttribute('data-type');
      const matches = filter === 'all' || type === filter;
      item.hidden = !matches;
      if (matches) visibleCount += 1;
    });

    filterButtons.forEach((btn) => {
      const isSelected = btn.getAttribute('data-filter') === filter;
      btn.setAttribute('aria-pressed', String(isSelected));
    });

    if (filterStatus) {
      const label =
        filter === 'all'
          ? 'all repositories'
          : filter === 'original'
            ? 'original repositories'
            : 'forked repositories';
      filterStatus.textContent = `Showing ${visibleCount} ${label}.`;
    }
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyRepoFilter(btn.getAttribute('data-filter') || 'all');
    });
  });

  /* ------------------------------------------------------------------------
     7. Copy @sherbx Handle Utility
     ------------------------------------------------------------------------ */
  const copyHandleBtn = document.getElementById('copy-handle-btn');
  const copyStatus = document.getElementById('copy-status');
  let copyTimeoutId = null;

  async function copyText(value) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(value);
      return;
    }

    const textarea = document.createElement('textarea');
    textarea.value = value;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    if (!ok) {
      throw new Error('Clipboard copy failed');
    }
  }

  if (copyHandleBtn) {
    copyHandleBtn.addEventListener('click', async () => {
      try {
        await copyText('@sherbx');
        if (copyStatus) {
          copyStatus.textContent = 'Copied @sherbx to clipboard.';
        }
      } catch {
        if (copyStatus) {
          copyStatus.textContent = 'Handle: @sherbx (copy unavailable in this browser context).';
        }
      }

      if (copyTimeoutId) window.clearTimeout(copyTimeoutId);
      copyTimeoutId = window.setTimeout(() => {
        if (copyStatus) copyStatus.textContent = '';
      }, 3200);
    });
  }
})();
