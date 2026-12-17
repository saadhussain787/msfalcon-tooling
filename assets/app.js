/**
 * MS Falcon Tooling Inc. — Client-Side Interactivity
 * Accessible mobile navigation, capability tabs, native <dialog> part lightbox,
 * and Modern Web Guidance compliant RFQ validation.
 */

(() => {
  // 1. Mobile Navigation Drawer
  const menuBtn = document.querySelector('[data-menu-toggle]');
  const mobileNav = document.getElementById('mobile-nav');
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', () => {
      const expanded = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!expanded));
      mobileNav.classList.toggle('is-open', !expanded);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileNav.classList.contains('is-open')) {
        menuBtn.setAttribute('aria-expanded', 'false');
        mobileNav.classList.remove('is-open');
        menuBtn.focus();
      }
    });
  }

  // 2. Service / Capability Tabs
  const tabLists = document.querySelectorAll('[role="tablist"]');
  tabLists.forEach((tablist) => {
    const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const targetId = tab.getAttribute('aria-controls');
        tabs.forEach((t) => {
          const isSelected = t === tab;
          t.setAttribute('aria-selected', String(isSelected));
          const panelId = t.getAttribute('aria-controls');
          const panel = document.getElementById(panelId);
          if (panel) panel.hidden = !isSelected;
        });
      });

      tab.addEventListener('keydown', (e) => {
        const idx = tabs.indexOf(tab);
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          tabs[(idx + 1) % tabs.length].click();
          tabs[(idx + 1) % tabs.length].focus();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          tabs[(idx - 1 + tabs.length) % tabs.length].click();
          tabs[(idx - 1 + tabs.length) % tabs.length].focus();
        }
      });
    });
  });

  // 3. Molded Parts Filter & Lightbox (<dialog>)
  const filterButtons = document.querySelectorAll('[data-part-filter]');
  const partCards = document.querySelectorAll('[data-part-category]');
  if (filterButtons.length && partCards.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.partFilter;
        filterButtons.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        partCards.forEach((card) => {
          const match = filter === 'all' || card.dataset.partCategory === filter;
          card.hidden = !match;
        });
      });
    });
  }

  const dialog = document.getElementById('part-lightbox');
  if (dialog && typeof dialog.showModal === 'function') {
    const lbImg = dialog.querySelector('[data-lb-img]');
    const lbTitle = dialog.querySelector('[data-lb-title]');
    const lbDesc = dialog.querySelector('[data-lb-desc]');
    const closeBtn = dialog.querySelector('[data-lb-close]');

    document.querySelectorAll('[data-part-trigger]').forEach((btn) => {
      btn.addEventListener('click', () => {
        lbImg.src = btn.dataset.img;
        lbImg.alt = btn.dataset.title;
        lbTitle.textContent = btn.dataset.title;
        lbDesc.textContent = btn.dataset.desc;
        dialog.showModal();
      });
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', () => dialog.close());
    }
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) dialog.close();
    });
  }

  // 4. Accessible RFQ Form Validation & Working Quote Summary Generator
  const forms = document.querySelectorAll('[data-rfq-form]');
  forms.forEach((form) => {
    const controls = Array.from(form.querySelectorAll('input, select, textarea'));
    const statusBox = form.querySelector('[data-form-status]');
    const fileInput = form.querySelector('input[type="file"]');
    const fileHint = form.querySelector('[data-file-hint]');

    if (fileInput && fileHint) {
      fileInput.addEventListener('change', () => {
        if (fileInput.files && fileInput.files.length > 0) {
          const f = fileInput.files[0];
          const kb = Math.max(1, Math.round(f.size / 1024));
          fileHint.textContent = `Attached: ${f.name} (${kb} KB)`;
        } else {
          fileHint.textContent = 'Accepted: STEP, IGES, STL, PDF, DWG, DXF, or ZIP (max 25 MB).';
        }
      });
    }

    const syncFieldState = (el) => {
      const errorId = el.dataset.error;
      const errEl = errorId ? document.getElementById(errorId) : null;
      const valid = el.checkValidity();

      el.setAttribute('aria-invalid', String(!valid));
      el.classList.toggle('is-invalid', !valid);
      if (errEl) {
        errEl.classList.toggle('is-visible', !valid);
        if (!valid) {
          el.setAttribute('aria-describedby', errorId);
        } else {
          el.removeAttribute('aria-describedby');
        }
      }
      return valid;
    };

    controls.forEach((el) => {
      el.setAttribute('aria-invalid', 'false');
      el.addEventListener('blur', () => {
        if (el.value.trim() !== '' || el.hasAttribute('required')) {
          syncFieldState(el);
        }
      });
      el.addEventListener('input', () => {
        if (el.getAttribute('aria-invalid') === 'true') {
          syncFieldState(el);
        }
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let firstInvalid = null;
      let allValid = true;

      controls.forEach((el) => {
        if (!syncFieldState(el)) {
          allValid = false;
          if (!firstInvalid) firstInvalid = el;
        }
      });

      if (!allValid && firstInvalid) {
        firstInvalid.focus();
        return;
      }

      const data = new FormData(form);
      const name = String(data.get('name') || '').trim();
      const email = String(data.get('email') || '').trim();
      const service = String(data.get('service') || 'Precision Machining & Injection Molding');
      const qty = String(data.get('volume') || 'Not specified');
      const message = String(data.get('message') || '').trim();
      const refId = `MSF-${Date.now().toString().slice(-6)}`;

      const mailtoSubject = encodeURIComponent(`[RFQ ${refId}] ${service} — ${name}`);
      const mailtoBody = encodeURIComponent(
        `Quote Reference: ${refId}\nName: ${name}\nEmail: ${email}\nService: ${service}\nEstimated Volume: ${qty}\n\nProject Details:\n${message}`
      );

      if (statusBox) {
        statusBox.innerHTML = `
          <strong>Quote Request Prepared (${refId})</strong>
          <p style="margin: 6px 0 10px;">Thank you, ${name.replace(/[<>&"]/g, '')}. Your RFQ summary is ready for our Scarborough engineering desk.</p>
          <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;">
            <a class="btn btn--primary btn--sm" href="mailto:info@msfalcon.ca?subject=${mailtoSubject}&body=${mailtoBody}">Send via Email Client</a>
            <a class="btn btn--secondary btn--sm" href="tel:+14162646472">Call +1-416-264-6472</a>
          </div>
        `;
        statusBox.classList.add('is-visible');
        statusBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }

      form.reset();
      controls.forEach((el) => el.setAttribute('aria-invalid', 'false'));
    });
  });

  // 5. GPU-Composited Scroll Reveal Observer
  const revealTargets = document.querySelectorAll('.section-header, .photo-card, .journey-step, .card, .part-card, .split-feature');
  if (revealTargets.length && 'IntersectionObserver' in window) {
    const revealAllAboveOrInView = () => {
      const vh = window.innerHeight || 900;
      revealTargets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 1.05) {
          el.classList.add('is-visible');
        }
      });
    };

    revealTargets.forEach((el, idx) => {
      el.classList.add('reveal');
      el.style.transitionDelay = `${(idx % 4) * 55}ms`;
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -20px 0px' }
    );

    revealTargets.forEach((el) => io.observe(el));
    revealAllAboveOrInView();
    window.addEventListener('scroll', revealAllAboveOrInView, { passive: true });
    window.addEventListener('hashchange', revealAllAboveOrInView);
  }
})();
