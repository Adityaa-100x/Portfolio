/**
 * ============================================================================
 * ADITYA RAJ PORTFOLIO — CLIENT SCRIPT
 * Lightweight, accessible interactions with zero unnecessary motion
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  initScrollTracker();
  initNavigation();
  initSkillsFilter();
  initProjectModals();
  initEmailCopy();
});

/* ----------------------------------------------------------------------------
   01. SCROLL PROGRESS BAR & ACTIVE SECTION TRACKING (RAF THROTTLED)
   ---------------------------------------------------------------------------- */
function initScrollTracker() {
  const progressBar = document.getElementById('scroll-progress-bar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  let ticking = false;

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (totalHeight > 0 && progressBar) {
          const progress = (window.scrollY / totalHeight) * 100;
          progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
        }
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  const observerOptions = {
    root: null,
    rootMargin: '-30% 0px -40% 0px',
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach((link) => {
          const href = link.getAttribute('href');
          if (href === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach((sec) => observer.observe(sec));
}

/* ----------------------------------------------------------------------------
   02. MOBILE NAVIGATION DRAWER
   ---------------------------------------------------------------------------- */
function initNavigation() {
  const toggleBtn = document.getElementById('mobile-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  if (!toggleBtn || !mobileMenu) return;

  toggleBtn.addEventListener('click', () => {
    const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    toggleBtn.setAttribute('aria-expanded', String(!isExpanded));
    mobileMenu.classList.toggle('open');
    mobileMenu.setAttribute('aria-hidden', String(isExpanded));
  });

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => {
      toggleBtn.setAttribute('aria-expanded', 'false');
      mobileMenu.classList.remove('open');
      mobileMenu.setAttribute('aria-hidden', 'true');
    });
  });

  document.addEventListener('click', (e) => {
    if (!toggleBtn.contains(e.target) && !mobileMenu.contains(e.target) && mobileMenu.classList.contains('open')) {
      toggleBtn.setAttribute('aria-expanded', 'false');
      mobileMenu.classList.remove('open');
      mobileMenu.setAttribute('aria-hidden', 'true');
    }
  });
}

/* ----------------------------------------------------------------------------
   03. SKILLS DOMAIN FILTER (WAI-ARIA TAB COMPLIANT)
   ---------------------------------------------------------------------------- */
function initSkillsFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const skillCards = document.querySelectorAll('.skill-category-card');

  filterBtns.forEach((btn, index) => {
    btn.addEventListener('click', () => {
      const targetFilter = btn.getAttribute('data-filter');

      filterBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
        b.setAttribute('tabindex', '-1');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      btn.setAttribute('tabindex', '0');

      skillCards.forEach((card) => {
        const domain = card.getAttribute('data-domain');
        if (targetFilter === 'all' || domain === targetFilter) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });

    // Keyboard navigation (ArrowLeft / ArrowRight)
    btn.addEventListener('keydown', (e) => {
      let targetIndex = null;
      if (e.key === 'ArrowRight') {
        targetIndex = (index + 1) % filterBtns.length;
      } else if (e.key === 'ArrowLeft') {
        targetIndex = (index - 1 + filterBtns.length) % filterBtns.length;
      }

      if (targetIndex !== null) {
        e.preventDefault();
        filterBtns[targetIndex].focus();
        filterBtns[targetIndex].click();
      }
    });
  });
}

/* ----------------------------------------------------------------------------
   04. PROJECT CASE STUDY MODALS
   ---------------------------------------------------------------------------- */
const PROJECT_DATABASE = {
  p1: {
    tag: 'Production Framework',
    title: 'Crystal Auth System',
    subtitle: 'High-security authentication and session lifecycle framework built from scratch in Python.',
    tech: ['Python 3.11', 'Argon2id', 'AES-256-GCM', 'TOTP MFA', 'Security Audits', 'Cryptography'],
    problem: 'Modern web authentication frequently relies on opaque third-party cloud services or heavy black-box dependencies that expose applications to credential stuffing, supply-chain vulnerabilities, and side-channel timing attacks.',
    architecture: 'Designed entirely around zero third-party auth dependencies. Core password verification leverages Argon2id with adaptive memory costing. Multi-factor authentication implements RFC 6238 TOTP with single-use replay protection buffers. Encrypted session payloads use authenticated AES-GCM with continuous ephemeral key rotation.',
    challenges: [
      {
        title: 'Timing attack elimination',
        solution: 'Implemented constant-time byte comparisons across HMAC validations and token checks, preventing side-channel inference.'
      },
      {
        title: 'State synchronization & replay defense',
        solution: 'Engineered an in-memory sliding window replay filter that invalidates reused TOTP codes within identical clock drift intervals.'
      }
    ],
    github: 'https://github.com/adityarajIITj'
  },
  p2: {
    tag: 'Deep Learning & NLP',
    title: 'Indigenous LLM',
    subtitle: 'Building decoder-only transformer language models from first principles in PyTorch.',
    tech: ['PyTorch', 'Python', 'Transformers', 'CUDA', 'NLP', 'Self-Attention', 'Hugging Face'],
    problem: 'Pre-trained foundation models abstract away fundamental mechanics of tokenization, attention heatmaps, causal masking, and gradient convergence, making deep architectural innovation difficult.',
    architecture: 'Custom implementation of a decoder-only autoregressive transformer. Features a custom Byte-Pair Encoding (BPE) tokenizer, multi-head scaled dot-product attention with causal masking, Rotary Position Embeddings (RoPE), SwiGLU activation, and RMSNorm for stable training dynamics.',
    challenges: [
      {
        title: 'VRAM utilization during pre-training',
        solution: 'Integrated PyTorch mixed-precision (BF16/FP16) autocasting with gradient checkpointing, doubling maximum allowable context sequence lengths.'
      },
      {
        title: 'Attention entropy collapse',
        solution: 'Tuned cosine learning rate warmup schedules and weight decay regularization to stabilize early pre-training loss spikes.'
      }
    ],
    github: 'https://github.com/adityarajIITj'
  },
  p3: {
    tag: 'Systems & ML Tooling',
    title: 'Data Ingestion & ML Pipeline',
    subtitle: 'Automated data ingestion, vector processing, and benchmark pipelines for AI research.',
    tech: ['Python', 'NumPy', 'Pandas', 'SQLite', 'Docker', 'Asyncio', 'Linux'],
    problem: 'Preparing high-quality pre-training corpora requires robust deduplication, parsing, token density estimation, and validation at scale without memory leakage.',
    architecture: 'Asynchronous streaming pipeline orchestrating extraction, normalization, and quality filtering of raw text corpora. Stores structured intermediate representations in chunked Parquet files with fast vector indexing capabilities.',
    challenges: [
      {
        title: 'High-throughput stream parsing',
        solution: 'Utilized Python multiprocessing worker pools with shared memory buffers to bypass GIL bottlenecks during document tokenization.'
      },
      {
        title: 'Deduplication accuracy',
        solution: 'Implemented MinHash LSH (Locality Sensitive Hashing) to detect near-duplicate documents at $O(1)$ lookup time.'
      }
    ],
    github: 'https://github.com/adityarajIITj'
  }
};

function initProjectModals() {
  const modal = document.getElementById('case-study-modal');
  const backdrop = document.getElementById('modal-backdrop');
  const closeBtn = document.getElementById('modal-close-btn');

  const tagEl = document.getElementById('modal-project-tag');
  const titleEl = document.getElementById('modal-project-title');
  const subtitleEl = document.getElementById('modal-project-subtitle');
  const techBarEl = document.getElementById('modal-tech-bar');
  const problemEl = document.getElementById('modal-problem-body');
  const archEl = document.getElementById('modal-architecture-body');
  const challengesEl = document.getElementById('modal-challenges-list');
  const githubLink = document.getElementById('modal-github-link');

  function openModal(projectId) {
    const data = PROJECT_DATABASE[projectId];
    if (!data || !modal) return;

    if (tagEl) tagEl.textContent = data.tag;
    if (titleEl) titleEl.textContent = data.title;
    if (subtitleEl) subtitleEl.textContent = data.subtitle;
    if (problemEl) problemEl.textContent = data.problem;
    if (archEl) archEl.textContent = data.architecture;
    if (githubLink) githubLink.href = data.github;

    if (techBarEl) {
      techBarEl.innerHTML = data.tech
        .map((t) => `<span class="tech-tag">${t}</span>`)
        .join('');
    }

    if (challengesEl) {
      challengesEl.innerHTML = data.challenges
        .map(
          (c) => `
          <div class="modal-challenge-item">
            <strong>${c.title}</strong>
            <span>${c.solution}</span>
          </div>`
        )
        .join('');
    }

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.open-case-study').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const pId = btn.getAttribute('data-project');
      if (pId) openModal(pId);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (backdrop) backdrop.addEventListener('click', closeModal);

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('open')) {
      closeModal();
    }
  });
}

/* ----------------------------------------------------------------------------
   05. ONE-CLICK EMAIL COPY
   ---------------------------------------------------------------------------- */
function initEmailCopy() {
  const copyBtn = document.getElementById('copy-email-btn');
  const emailTextEl = document.getElementById('target-email');
  const copyLabel = document.getElementById('copy-btn-text');
  const toast = document.getElementById('toast-notification');
  const toastMsg = document.getElementById('toast-message');

  let toastTimeout = null;

  if (!copyBtn || !emailTextEl) return;

  copyBtn.addEventListener('click', async () => {
    const email = emailTextEl.textContent.trim();

    try {
      await navigator.clipboard.writeText(email);
      if (copyLabel) copyLabel.textContent = 'Copied';
      if (toastMsg) toastMsg.textContent = 'Email copied to clipboard';

      showToast();

      setTimeout(() => {
        if (copyLabel) copyLabel.textContent = 'Copy email';
      }, 2000);
    } catch {
      const tempInput = document.createElement('input');
      tempInput.value = email;
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand('copy');
      document.body.removeChild(tempInput);

      if (copyLabel) copyLabel.textContent = 'Copied';
      showToast();
      setTimeout(() => {
        if (copyLabel) copyLabel.textContent = 'Copy email';
      }, 2000);
    }
  });

  function showToast() {
    if (!toast) return;
    toast.classList.add('show');
    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toast.classList.remove('show');
    }, 2400);
  }
}
