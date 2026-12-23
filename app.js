(() => {
  'use strict';

  const STORAGE_KEY = 'vignan_projects_workspace_v1';
  const CATEGORIES = ['All', 'Web App', 'AI / ML', 'Mobile', 'CLI / Tool', 'Design', 'Other'];
  const GRADIENTS = [
    'linear-gradient(135deg, #0ea5e9 0%, #6366f1 100%)',
    'linear-gradient(135deg, #10b981 0%, #0284c7 100%)',
    'linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)',
    'linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%)',
    'linear-gradient(135deg, #14b8a6 0%, #0f766e 100%)',
    'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
  ];

  const SAMPLE_PROJECTS = [
    {
      id: 'sample-1',
      title: 'PulseBoard Analytics',
      category: 'Web App',
      status: 'Live',
      summary:
        'A fast real-time metrics dashboard for tracking product signups, latency percentiles, and conversion funnels with shareable views.',
      tags: ['React', 'TypeScript', 'Tailwind CSS'],
      liveUrl: 'https://example.com/pulseboard',
      repoUrl: 'https://github.com/vignan/pulseboard',
      coverMode: 'gradient',
      gradient: GRADIENTS[0],
      imageUrl: '',
      imageData: '',
      featured: true,
      isSample: true,
      createdAt: '2026-12-01T10:00:00.000Z',
      updatedAt: '2026-12-01T10:00:00.000Z',
    },
    {
      id: 'sample-2',
      title: 'NoteForge AI',
      category: 'AI / ML',
      status: 'In Progress',
      summary:
        'Turns raw lecture transcripts and PDFs into structured study flashcards, spaced-repetition decks, and quick concept summaries.',
      tags: ['Python', 'Next.js', 'SQLite'],
      liveUrl: '',
      repoUrl: 'https://github.com/vignan/noteforge-ai',
      coverMode: 'gradient',
      gradient: GRADIENTS[3],
      imageUrl: '',
      imageData: '',
      featured: true,
      isSample: true,
      createdAt: '2026-12-06T14:30:00.000Z',
      updatedAt: '2026-12-06T14:30:00.000Z',
    },
    {
      id: 'sample-3',
      title: 'SnapDeploy CLI',
      category: 'CLI / Tool',
      status: 'Live',
      summary:
        'Zero-config command-line utility that validates environment variables, bundles static sites, and pushes preview builds in seconds.',
      tags: ['Node.js', 'CLI', 'Docker'],
      liveUrl: 'https://example.com/snapdeploy',
      repoUrl: 'https://github.com/vignan/snapdeploy-cli',
      coverMode: 'gradient',
      gradient: GRADIENTS[1],
      imageUrl: '',
      imageData: '',
      featured: false,
      isSample: true,
      createdAt: '2026-12-10T09:15:00.000Z',
      updatedAt: '2026-12-10T09:15:00.000Z',
    },
  ];

  const JOB_READY_PROJECTS = [
    {
      id: 'job-proj-1',
      title: 'HireTrack — Job Pipeline & ATS Matcher',
      category: 'Web App',
      status: 'Live',
      summary:
        'Frontend: React 18 + Vite Kanban board, search, pipeline metrics, and ATS score UI. Backend: Node.js + Express REST API with scrypt + HS256 JWT auth, CRUD routes, and resume keyword matching backed by a relational SQL schema.',
      tags: ['React', 'Vite', 'Node.js', 'Express', 'JWT', 'SQL'],
      liveUrl: '',
      repoUrl: 'https://github.com/vignanvignanmadaka-wq/hiretrack-fullstack',
      coverMode: 'gradient',
      gradient: GRADIENTS[0],
      imageUrl: '',
      imageData: '',
      featured: true,
      isSample: false,
      createdAt: '2026-12-15T12:00:00.000Z',
      updatedAt: '2026-12-16T18:45:00.000Z',
    },
    {
      id: 'job-proj-2',
      title: 'DocuMind — RAG Document Q&A',
      category: 'AI / ML',
      status: 'Live',
      summary:
        'Retrieval-Augmented Generation app that indexes PDFs, Markdown, and technical docs into overlapping chunks with hybrid BM25 + TF-IDF cosine retrieval for cited, hallucination-resistant Q&A.',
      tags: ['Python', 'FastAPI', 'SQLite', 'BM25', 'TF-IDF'],
      liveUrl: '',
      repoUrl: 'https://github.com/vignanvignanmadaka-wq/documind-rag',
      coverMode: 'gradient',
      gradient: GRADIENTS[3],
      imageUrl: '',
      imageData: '',
      featured: true,
      isSample: false,
      createdAt: '2026-12-15T11:30:00.000Z',
      updatedAt: '2026-12-23T16:50:00.000Z',
    },
    {
      id: 'job-proj-3',
      title: 'SyncBoard — Real-Time Team Workspace',
      category: 'Web App',
      status: 'Live',
      summary:
        'Multiplayer Kanban board and live team presence app powered by WebSockets and optimistic UI updates. Showcases version-conflict detection, live activity feeds, and multi-room syncing.',
      tags: ['React', 'Vite', 'Express', 'WebSockets', 'Node.js'],
      liveUrl: '',
      repoUrl: 'https://github.com/vignanvignanmadaka-wq/syncboard-realtime',
      coverMode: 'gradient',
      gradient: GRADIENTS[5],
      imageUrl: '',
      imageData: '',
      featured: true,
      isSample: false,
      createdAt: '2026-12-15T11:00:00.000Z',
      updatedAt: '2026-12-23T16:55:00.000Z',
    },
    {
      id: 'job-proj-4',
      title: 'SkillLink — Skilled Workforce Marketplace',
      category: 'Web App',
      status: 'Live',
      summary:
        'Full-stack MERN digital workforce marketplace connecting customers with verified skilled workers, featuring Haversine geolocation discovery, quote negotiation, Razorpay checkout, and admin analytics.',
      tags: ['MongoDB', 'Express', 'React', 'Node.js', 'Tailwind CSS'],
      liveUrl: '',
      repoUrl: 'https://github.com/vignanvignanmadaka-wq/skilllink-marketplace',
      coverMode: 'gradient',
      gradient: GRADIENTS[2],
      imageUrl: '',
      imageData: '',
      featured: true,
      isSample: false,
      createdAt: '2026-12-15T10:30:00.000Z',
      updatedAt: '2026-12-23T16:50:00.000Z',
    },
    {
      id: 'job-proj-5',
      title: 'RateGuard — API Gateway & URL Shortener',
      category: 'CLI / Tool',
      status: 'Live',
      summary:
        'Zero-dependency Node.js URL shortener and API gateway featuring token-bucket rate limiting, standard X-RateLimit headers, TTL expiration, and click analytics.',
      tags: ['Node.js', 'HTTP', 'Rate Limiting', 'REST API'],
      liveUrl: '',
      repoUrl: 'https://github.com/vignanvignanmadaka-wq/rateguard-gateway',
      coverMode: 'gradient',
      gradient: GRADIENTS[4],
      imageUrl: '',
      imageData: '',
      featured: false,
      isSample: false,
      createdAt: '2026-12-15T10:00:00.000Z',
      updatedAt: '2026-12-23T16:55:00.000Z',
    },
    {
      id: 'job-proj-6',
      title: 'DevCheck CLI — Repository Hygiene Scanner',
      category: 'CLI / Tool',
      status: 'Live',
      summary:
        'Zero-dependency Python CLI auditing repositories before pushing to GitHub for secret leaks, .env parity, broken README links, JSON syntax errors, and oversized assets.',
      tags: ['Python', 'CLI', 'GitHub Actions', 'DevTools'],
      liveUrl: '',
      repoUrl: 'https://github.com/vignanvignanmadaka-wq/devcheck-cli',
      coverMode: 'gradient',
      gradient: GRADIENTS[1],
      imageUrl: '',
      imageData: '',
      featured: false,
      isSample: false,
      createdAt: '2026-12-15T09:30:00.000Z',
      updatedAt: '2026-12-23T16:55:00.000Z',
    },
    {
      id: 'job-proj-7',
      title: 'ModGuard — Salesforce Trust & Safety Console',
      category: 'Web App',
      status: 'Live',
      summary:
        'Salesforce SFDX application for community content moderation queues, automated Apex risk scoring, SLA tracking, enforcement audit logs, and Lightning Web Component appeals desk.',
      tags: ['Salesforce', 'Apex', 'LWC', 'SFDX'],
      liveUrl: '',
      repoUrl: 'https://github.com/vignanvignanmadaka-wq/modguard-salesforce',
      coverMode: 'gradient',
      gradient: GRADIENTS[0],
      imageUrl: '',
      imageData: '',
      featured: false,
      isSample: false,
      createdAt: '2026-12-15T09:00:00.000Z',
      updatedAt: '2026-12-23T16:50:00.000Z',
    },
  ];

  const DEFAULT_STATE = {
    theme: 'dark',
    bannerDismissed: false,
    seededPacks: ['job-ready-v1'],
    profile: {
      name: 'Vignan',
      role: 'Developer & Builder',
      bio: "Welcome to my project hub. Here I collect the apps, experiments, and tools I've built—complete with tech stacks, live demos, and source links.",
      github: 'https://github.com/vignanvignanmadaka-wq',
      linkedin: '',
      email: '',
    },
    projects: [...SAMPLE_PROJECTS, ...JOB_READY_PROJECTS],
  };

  let newlySeededCount = 0;

  let state = loadState();
  let filters = {
    search: '',
    category: 'All',
    status: 'all',
    sort: 'featured',
    view: 'grid',
  };
  let formTags = [];
  let selectedGradient = GRADIENTS[0];
  let selectedCoverMode = 'gradient';
  let uploadedImageData = '';
  let activeDetailId = null;
  let lastDeleted = null;

  const $ = (id) => document.getElementById(id);

  // DOM References
  const els = {
    brandInitials: $('brandInitials'),
    navName: $('navName'),
    heroName: $('heroName'),
    footerName: $('footerName'),
    profileRole: $('profileRole'),
    profileBio: $('profileBio'),
    profileLinks: $('profileLinks'),
    statTotal: $('statTotal'),
    statLive: $('statLive'),
    statFeatured: $('statFeatured'),
    statTech: $('statTech'),
    sampleBanner: $('sampleBanner'),
    bannerClearSamplesBtn: $('bannerClearSamplesBtn'),
    dismissBannerBtn: $('dismissBannerBtn'),
    searchInput: $('searchInput'),
    statusFilter: $('statusFilter'),
    sortSelect: $('sortSelect'),
    gridViewBtn: $('gridViewBtn'),
    listViewBtn: $('listViewBtn'),
    categoryPills: $('categoryPills'),
    projectsContainer: $('projectsContainer'),
    emptyState: $('emptyState'),
    emptyTitle: $('emptyTitle'),
    emptyDesc: $('emptyDesc'),
    emptyAddBtn: $('emptyAddBtn'),
    resetFiltersBtn: $('resetFiltersBtn'),
    themeToggleBtn: $('themeToggleBtn'),
    dataDropdown: $('dataDropdown'),
    dataMenuBtn: $('dataMenuBtn'),
    exportJsonBtn: $('exportJsonBtn'),
    importJsonBtn: $('importJsonBtn'),
    importFileInput: $('importFileInput'),
    addJobProjectsBtn: $('addJobProjectsBtn'),
    clearSamplesBtn: $('clearSamplesBtn'),
    addProjectBtn: $('addProjectBtn'),
    editProfileBtn: $('editProfileBtn'),
    projectModal: $('projectModal'),
    projectModalTitle: $('projectModalTitle'),
    projectForm: $('projectForm'),
    projectIdInput: $('projectIdInput'),
    projectTitleInput: $('projectTitleInput'),
    projectCategoryInput: $('projectCategoryInput'),
    projectStatusInput: $('projectStatusInput'),
    projectSummaryInput: $('projectSummaryInput'),
    tagInput: $('tagInput'),
    formTagChips: $('formTagChips'),
    quickTags: $('quickTags'),
    projectLiveUrlInput: $('projectLiveUrlInput'),
    projectRepoUrlInput: $('projectRepoUrlInput'),
    projectImageUrlInput: $('projectImageUrlInput'),
    projectImageFileInput: $('projectImageFileInput'),
    uploadPreviewName: $('uploadPreviewName'),
    gradientSwatches: $('gradientSwatches'),
    projectFeaturedInput: $('projectFeaturedInput'),
    titleError: $('titleError'),
    summaryError: $('summaryError'),
    liveUrlError: $('liveUrlError'),
    repoUrlError: $('repoUrlError'),
    imageUrlError: $('imageUrlError'),
    detailModal: $('detailModal'),
    detailCover: $('detailCover'),
    detailCategory: $('detailCategory'),
    detailStatus: $('detailStatus'),
    detailFeatured: $('detailFeatured'),
    detailTitle: $('detailTitle'),
    detailDescription: $('detailDescription'),
    detailTags: $('detailTags'),
    detailDates: $('detailDates'),
    detailLinks: $('detailLinks'),
    detailEditBtn: $('detailEditBtn'),
    detailDeleteBtn: $('detailDeleteBtn'),
    profileModal: $('profileModal'),
    profileForm: $('profileForm'),
    profileNameInput: $('profileNameInput'),
    profileRoleInput: $('profileRoleInput'),
    profileBioInput: $('profileBioInput'),
    profileGithubInput: $('profileGithubInput'),
    profileLinkedinInput: $('profileLinkedinInput'),
    profileEmailInput: $('profileEmailInput'),
    toastRegion: $('toastRegion'),
  };

  function cloneDefault() {
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }

  function mergeJobReadyProjects(existingProjects) {
    const existingIds = new Set(existingProjects.map((p) => p.id));
    const toAdd = JOB_READY_PROJECTS.filter((p) => !existingIds.has(p.id)).map((p) => ({ ...p }));
    return { merged: [...toAdd, ...existingProjects], addedCount: toAdd.length };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return cloneDefault();
      const parsed = JSON.parse(raw);
      const seededPacks = Array.isArray(parsed.seededPacks) ? [...parsed.seededPacks] : [];
      let projects = Array.isArray(parsed.projects) ? parsed.projects : [];
      let shouldPersist = false;

      if (!seededPacks.includes('job-ready-v1')) {
        const result = mergeJobReadyProjects(projects);
        projects = result.merged;
        newlySeededCount = result.addedCount;
        seededPacks.push('job-ready-v1');
        shouldPersist = true;
      }

      if (!seededPacks.includes('hiretrack-repo-v1')) {
        const hireIdx = projects.findIndex((p) => p.id === 'job-proj-1');
        if (hireIdx !== -1 && !projects[hireIdx].repoUrl) {
          projects[hireIdx] = { ...JOB_READY_PROJECTS[0] };
          shouldPersist = true;
        }
        seededPacks.push('hiretrack-repo-v1');
        shouldPersist = true;
      }

      if (!seededPacks.includes('github-portfolio-v2')) {
        for (const proj of JOB_READY_PROJECTS) {
          const idx = projects.findIndex((p) => p.id === proj.id);
          if (idx === -1) {
            projects.unshift({ ...proj });
          } else if (projects[idx].isSample || !projects[idx].repoUrl) {
            projects[idx] = { ...proj };
          }
        }
        seededPacks.push('github-portfolio-v2');
        shouldPersist = true;
      }

      const loaded = {
        theme: parsed.theme === 'light' ? 'light' : 'dark',
        bannerDismissed: Boolean(parsed.bannerDismissed),
        seededPacks,
        profile: {
          ...DEFAULT_STATE.profile,
          ...(parsed.profile || {}),
          github: parsed.profile?.github || DEFAULT_STATE.profile.github,
        },
        projects,
      };

      if (shouldPersist) {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(loaded));
        } catch {
          // Ignore quota error on initial migration
        }
      }
      return loaded;
    } catch {
      return cloneDefault();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      showToast('Storage quota reached. Try using smaller images or an Image URL.');
    }
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
  }

  function sanitizeUrl(url) {
    const trimmed = (url || '').trim();
    if (!trimmed) return '';
    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
        return parsed.toString();
      }
      return '';
    } catch {
      return '';
    }
  }

  function isValidOptionalUrl(value) {
    const trimmed = value.trim();
    if (!trimmed) return true;
    return Boolean(sanitizeUrl(trimmed));
  }

  function escapeHtml(value) {
    const div = document.createElement('div');
    div.textContent = value;
    return div.innerHTML;
  }

  function formatDate(iso) {
    try {
      return new Intl.DateTimeFormat(undefined, {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }).format(new Date(iso));
    } catch {
      return '';
    }
  }

  function getCoverStyle(project) {
    if (project.coverMode === 'upload' && project.imageData && project.imageData.startsWith('data:image/')) {
      return `background-image: url("${project.imageData.replace(/["'\\]/g, '')}")`;
    }
    const cleanImgUrl = sanitizeUrl(project.imageUrl);
    if (project.coverMode === 'url' && cleanImgUrl) {
      return `background-image: url("${cleanImgUrl.replace(/["'()\\]/g, encodeURIComponent)}")`;
    }
    return `background: ${project.gradient || GRADIENTS[0]}`;
  }

  function renderProfile() {
    const { name, role, bio, github, linkedin, email } = state.profile;
    const cleanName = (name || 'Vignan').trim() || 'Vignan';
    const initial = cleanName.charAt(0).toUpperCase();

    els.brandInitials.textContent = initial;
    els.navName.textContent = cleanName;
    els.heroName.textContent = cleanName;
    els.footerName.textContent = cleanName;
    els.profileRole.textContent = role || 'Developer & Builder';
    els.profileBio.textContent = bio || DEFAULT_STATE.profile.bio;
    document.title = `${cleanName} — Projects`;

    const links = [];
    if (sanitizeUrl(github)) {
      links.push(
        `<a class="hero-link" href="${escapeHtml(sanitizeUrl(github))}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>`
      );
    }
    if (sanitizeUrl(linkedin)) {
      links.push(
        `<a class="hero-link" href="${escapeHtml(sanitizeUrl(linkedin))}" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>`
      );
    }
    if (email && email.includes('@')) {
      links.push(`<a class="hero-link" href="mailto:${escapeHtml(email.trim())}">${escapeHtml(email.trim())}</a>`);
    }
    els.profileLinks.innerHTML = links.join('');
  }

  function renderStats() {
    const projects = state.projects;
    const uniqueTech = new Set();
    projects.forEach((p) => (p.tags || []).forEach((t) => uniqueTech.add(t.toLowerCase())));

    els.statTotal.textContent = String(projects.length);
    els.statLive.textContent = String(projects.filter((p) => p.status === 'Live').length);
    els.statFeatured.textContent = String(projects.filter((p) => p.featured).length);
    els.statTech.textContent = String(uniqueTech.size);

    const hasSamples = projects.some((p) => p.isSample);
    els.sampleBanner.hidden = !hasSamples || state.bannerDismissed;
    els.clearSamplesBtn.hidden = !hasSamples;
  }

  function renderCategoryPills() {
    const counts = { All: state.projects.length };
    CATEGORIES.slice(1).forEach((cat) => {
      counts[cat] = state.projects.filter((p) => p.category === cat).length;
    });

    els.categoryPills.innerHTML = CATEGORIES.map((cat) => {
      const active = filters.category === cat ? 'active' : '';
      return `
        <button type="button" class="pill ${active}" data-category="${escapeHtml(cat)}" role="tab" aria-selected="${filters.category === cat}">
          <span>${escapeHtml(cat)}</span>
          <span class="pill-count">${counts[cat] ?? 0}</span>
        </button>
      `;
    }).join('');
  }

  function getFilteredProjects() {
    const q = filters.search.trim().toLowerCase();
    const list = state.projects.filter((project) => {
      if (filters.category !== 'All' && project.category !== filters.category) return false;
      if (filters.status !== 'all' && project.status !== filters.status) return false;
      if (!q) return true;
      const hay = [project.title, project.summary, project.category, ...(project.tags || [])]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });

    list.sort((a, b) => {
      if (filters.sort === 'alpha') {
        return a.title.localeCompare(b.title);
      }
      if (filters.sort === 'oldest') {
        return new Date(a.createdAt) - new Date(b.createdAt);
      }
      if (filters.sort === 'newest') {
        return new Date(b.createdAt) - new Date(a.createdAt);
      }
      // featured first, then newest
      if (Boolean(b.featured) !== Boolean(a.featured)) {
        return Number(Boolean(b.featured)) - Number(Boolean(a.featured));
      }
      return new Date(b.createdAt) - new Date(a.createdAt);
    });

    return list;
  }

  function renderProjects() {
    const filtered = getFilteredProjects();
    els.projectsContainer.classList.toggle('list-view', filters.view === 'list');

    const hasActiveFilter =
      filters.search.trim() !== '' || filters.category !== 'All' || filters.status !== 'all';

    if (filtered.length === 0) {
      els.projectsContainer.innerHTML = '';
      els.emptyState.hidden = false;
      if (state.projects.length === 0) {
        els.emptyTitle.textContent = 'No projects yet';
        els.emptyDesc.textContent = `Add your first project to start building ${state.profile.name || 'Vignan'}'s showcase.`;
        els.resetFiltersBtn.hidden = true;
      } else {
        els.emptyTitle.textContent = 'No matching projects';
        els.emptyDesc.textContent = 'Try adjusting your search query or category/status filters.';
        els.resetFiltersBtn.hidden = !hasActiveFilter;
      }
      return;
    }

    els.emptyState.hidden = true;

    const cardsHtml = filtered
      .map((project) => {
        const liveUrl = sanitizeUrl(project.liveUrl);
        const repoUrl = sanitizeUrl(project.repoUrl);
        const tagsHtml = (project.tags || [])
          .slice(0, 5)
          .map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`)
          .join('');
        const extraTags =
          (project.tags || []).length > 5
            ? `<span class="tech-tag">+${project.tags.length - 5}</span>`
            : '';

        return `
          <article class="project-card" data-id="${escapeHtml(project.id)}">
            <div class="card-cover" style="${escapeHtml(getCoverStyle(project))}" data-action="view">
              <div class="card-cover-top">
                <span class="badge">${escapeHtml(project.category)}</span>
                <div class="card-cover-badge-row">
                  ${project.featured ? '<span class="featured-pill">★ Featured</span>' : ''}
                  <span class="status-pill" data-status="${escapeHtml(project.status)}">${escapeHtml(project.status)}</span>
                </div>
              </div>
            </div>

            <div class="card-body">
              <div class="card-title-row">
                <h3 class="card-title" data-action="view">${escapeHtml(project.title)}</h3>
              </div>
              <p class="card-summary" data-action="view">${escapeHtml(project.summary)}</p>
              <div class="tech-list">${tagsHtml}${extraTags}</div>
            </div>

            <div class="card-footer">
              <div class="card-links">
                ${
                  liveUrl
                    ? `<a class="icon-link" href="${escapeHtml(liveUrl)}" target="_blank" rel="noopener noreferrer">Live ↗</a>`
                    : ''
                }
                ${
                  repoUrl
                    ? `<a class="icon-link" href="${escapeHtml(repoUrl)}" target="_blank" rel="noopener noreferrer">Code ↗</a>`
                    : ''
                }
                ${!liveUrl && !repoUrl ? '<span class="tech-tag">Local / Private</span>' : ''}
              </div>
              <div class="card-actions">
                <button type="button" class="card-action-btn" data-action="edit" title="Edit project" aria-label="Edit ${escapeHtml(project.title)}">
                  <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
                </button>
                <button type="button" class="card-action-btn delete" data-action="delete" title="Delete project" aria-label="Delete ${escapeHtml(project.title)}">
                  <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    const addTileHtml = `
      <button type="button" class="add-card-tile" id="gridAddTileBtn">
        <span class="add-card-plus">+</span>
        <strong>Add New Project</strong>
        <span>Showcase another build</span>
      </button>
    `;

    els.projectsContainer.innerHTML = cardsHtml + addTileHtml;
  }

  function renderAll() {
    applyTheme(state.theme);
    renderProfile();
    renderStats();
    renderCategoryPills();
    renderProjects();
  }

  // Modal helpers
  function openModal(modalEl) {
    modalEl.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeModal(modalEl) {
    modalEl.hidden = true;
    if ([els.projectModal, els.detailModal, els.profileModal].every((m) => m.hidden)) {
      document.body.style.overflow = '';
    }
  }

  // Cover & Tag helpers in Project Form
  function renderGradientSwatches() {
    els.gradientSwatches.innerHTML = GRADIENTS.map((grad, idx) => {
      const active = selectedGradient === grad ? 'active' : '';
      return `<button type="button" class="swatch-btn ${active}" data-gradient-idx="${idx}" style="background:${grad}" aria-label="Gradient ${idx + 1}"></button>`;
    }).join('');
  }

  function setCoverMode(mode) {
    selectedCoverMode = mode;
    document.querySelectorAll('.cover-tab').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.coverMode === mode);
    });
    $('coverGradientPanel').hidden = mode !== 'gradient';
    $('coverUrlPanel').hidden = mode !== 'url';
    $('coverUploadPanel').hidden = mode !== 'upload';
  }

  function renderFormTags() {
    els.formTagChips.innerHTML = formTags
      .map(
        (tag, i) => `
        <span class="tag-chip">
          <span>${escapeHtml(tag)}</span>
          <button type="button" data-remove-tag="${i}" aria-label="Remove ${escapeHtml(tag)}">&times;</button>
        </span>
      `
      )
      .join('');
  }

  function addFormTag(rawTag) {
    const clean = rawTag.trim().replace(/,$/, '');
    if (!clean) return;
    if (formTags.some((t) => t.toLowerCase() === clean.toLowerCase())) return;
    if (formTags.length >= 12) {
      showToast('You can add up to 12 tech stack tags per project.');
      return;
    }
    formTags.push(clean);
    renderFormTags();
  }

  function clearFormErrors() {
    els.titleError.textContent = '';
    els.summaryError.textContent = '';
    els.liveUrlError.textContent = '';
    els.repoUrlError.textContent = '';
    els.imageUrlError.textContent = '';
  }

  function openProjectModal(project = null) {
    clearFormErrors();
    if (project) {
      els.projectModalTitle.textContent = 'Edit Project';
      els.projectIdInput.value = project.id;
      els.projectTitleInput.value = project.title;
      els.projectCategoryInput.value = project.category;
      els.projectStatusInput.value = project.status;
      els.projectSummaryInput.value = project.summary;
      els.projectLiveUrlInput.value = project.liveUrl || '';
      els.projectRepoUrlInput.value = project.repoUrl || '';
      els.projectImageUrlInput.value = project.imageUrl || '';
      els.projectFeaturedInput.checked = Boolean(project.featured);
      formTags = [...(project.tags || [])];
      selectedGradient = project.gradient || GRADIENTS[0];
      uploadedImageData = project.imageData || '';
      els.uploadPreviewName.textContent = uploadedImageData
        ? 'Image loaded. Choose a new file to replace it.'
        : 'Choose a PNG, JPG, or WebP screenshot (automatically resized for fast local storage).';
      setCoverMode(project.coverMode || 'gradient');
    } else {
      els.projectModalTitle.textContent = 'Add New Project';
      els.projectForm.reset();
      els.projectIdInput.value = '';
      formTags = [];
      selectedGradient = GRADIENTS[state.projects.length % GRADIENTS.length];
      uploadedImageData = '';
      els.uploadPreviewName.textContent =
        'Choose a PNG, JPG, or WebP screenshot (automatically resized for fast local storage).';
      setCoverMode('gradient');
    }

    renderGradientSwatches();
    renderFormTags();
    openModal(els.projectModal);
    setTimeout(() => els.projectTitleInput.focus(), 40);
  }

  function openDetailModal(projectId) {
    const project = state.projects.find((p) => p.id === projectId);
    if (!project) return;
    activeDetailId = project.id;

    els.detailCover.setAttribute('style', getCoverStyle(project));
    els.detailCategory.textContent = project.category;
    els.detailStatus.textContent = project.status;
    els.detailStatus.setAttribute('data-status', project.status);
    els.detailFeatured.hidden = !project.featured;
    els.detailTitle.textContent = project.title;
    els.detailDescription.textContent = project.summary;

    els.detailTags.innerHTML = (project.tags || []).length
      ? project.tags.map((t) => `<span class="tech-tag">${escapeHtml(t)}</span>`).join('')
      : '<span class="tech-tag">No tech tags listed</span>';

    els.detailDates.textContent = `Added ${formatDate(project.createdAt)} • Updated ${formatDate(project.updatedAt)}`;

    const links = [];
    const liveUrl = sanitizeUrl(project.liveUrl);
    const repoUrl = sanitizeUrl(project.repoUrl);
    if (liveUrl) {
      links.push(`<a class="btn btn-primary btn-sm" href="${escapeHtml(liveUrl)}" target="_blank" rel="noopener noreferrer">Open Live Demo ↗</a>`);
    }
    if (repoUrl) {
      links.push(`<a class="btn btn-secondary btn-sm" href="${escapeHtml(repoUrl)}" target="_blank" rel="noopener noreferrer">View Source ↗</a>`);
    }
    els.detailLinks.innerHTML = links.join('');

    openModal(els.detailModal);
  }

  function deleteProject(projectId) {
    const idx = state.projects.findIndex((p) => p.id === projectId);
    if (idx === -1) return;
    const [removed] = state.projects.splice(idx, 1);
    lastDeleted = { project: removed, index: idx };
    saveState();
    renderAll();

    showToast(`Deleted "${removed.title}"`, {
      actionLabel: 'Undo',
      onAction: () => {
        if (!lastDeleted) return;
        state.projects.splice(lastDeleted.index, 0, lastDeleted.project);
        lastDeleted = null;
        saveState();
        renderAll();
      },
    });
  }

  function showToast(message, options = {}) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    const text = document.createElement('span');
    text.textContent = message;
    toast.appendChild(text);

    if (options.actionLabel && typeof options.onAction === 'function') {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'toast-undo';
      btn.textContent = options.actionLabel;
      btn.addEventListener('click', () => {
        options.onAction();
        toast.remove();
      });
      toast.appendChild(btn);
    }

    els.toastRegion.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 5000);
  }

  function compressImageFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Could not read file'));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error('Invalid image file'));
        img.onload = () => {
          const maxWidth = 960;
          const scale = Math.min(1, maxWidth / img.width);
          const canvas = document.createElement('canvas');
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL('image/jpeg', 0.82));
        };
        img.src = String(reader.result);
      };
      reader.readAsDataURL(file);
    });
  }

  // Event Listeners
  function bindEvents() {
    els.themeToggleBtn.addEventListener('click', () => {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      saveState();
      applyTheme(state.theme);
    });

    // Backup Dropdown
    els.dataMenuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = els.dataDropdown.classList.toggle('open');
      els.dataMenuBtn.setAttribute('aria-expanded', String(isOpen));
    });

    document.addEventListener('click', (e) => {
      if (!els.dataDropdown.contains(e.target)) {
        els.dataDropdown.classList.remove('open');
        els.dataMenuBtn.setAttribute('aria-expanded', 'false');
      }
    });

    els.exportJsonBtn.addEventListener('click', () => {
      els.dataDropdown.classList.remove('open');
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${(state.profile.name || 'vignan').toLowerCase().replace(/\s+/g, '-')}-projects.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('Exported projects backup JSON.');
    });

    els.importJsonBtn.addEventListener('click', () => {
      els.dataDropdown.classList.remove('open');
      els.importFileInput.click();
    });

    els.importFileInput.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const text = await file.text();
        const data = JSON.parse(text);
        if (!Array.isArray(data.projects)) {
          throw new Error('Missing projects array');
        }
        state.projects = data.projects;
        if (data.profile) {
          state.profile = { ...state.profile, ...data.profile };
        }
        saveState();
        renderAll();
        showToast(`Imported ${data.projects.length} project(s).`);
      } catch {
        showToast('Invalid JSON backup file.');
      } finally {
        els.importFileInput.value = '';
      }
    });

    els.addJobProjectsBtn.addEventListener('click', () => {
      els.dataDropdown.classList.remove('open');
      const result = mergeJobReadyProjects(state.projects);
      if (result.addedCount === 0) {
        showToast('All job-ready project ideas are already in your showcase.');
        return;
      }
      state.projects = result.merged;
      if (!state.seededPacks.includes('job-ready-v1')) {
        state.seededPacks.push('job-ready-v1');
      }
      saveState();
      renderAll();
      showToast(`Added ${result.addedCount} job-ready project ideas.`);
    });

    const clearSamples = () => {
      els.dataDropdown.classList.remove('open');
      state.projects = state.projects.filter((p) => !p.isSample);
      saveState();
      renderAll();
      showToast('Removed sample projects.');
    };

    els.clearSamplesBtn.addEventListener('click', clearSamples);
    els.bannerClearSamplesBtn.addEventListener('click', clearSamples);
    els.dismissBannerBtn.addEventListener('click', () => {
      state.bannerDismissed = true;
      saveState();
      renderStats();
    });

    // Search & Filter controls
    els.searchInput.addEventListener('input', (e) => {
      filters.search = e.target.value;
      renderProjects();
    });

    els.statusFilter.addEventListener('change', (e) => {
      filters.status = e.target.value;
      renderProjects();
    });

    els.sortSelect.addEventListener('change', (e) => {
      filters.sort = e.target.value;
      renderProjects();
    });

    els.gridViewBtn.addEventListener('click', () => {
      filters.view = 'grid';
      els.gridViewBtn.classList.add('active');
      els.listViewBtn.classList.remove('active');
      els.gridViewBtn.setAttribute('aria-pressed', 'true');
      els.listViewBtn.setAttribute('aria-pressed', 'false');
      renderProjects();
    });

    els.listViewBtn.addEventListener('click', () => {
      filters.view = 'list';
      els.listViewBtn.classList.add('active');
      els.gridViewBtn.classList.remove('active');
      els.listViewBtn.setAttribute('aria-pressed', 'true');
      els.gridViewBtn.setAttribute('aria-pressed', 'false');
      renderProjects();
    });

    els.categoryPills.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-category]');
      if (!btn) return;
      filters.category = btn.dataset.category;
      renderCategoryPills();
      renderProjects();
    });

    els.resetFiltersBtn.addEventListener('click', () => {
      filters.search = '';
      filters.category = 'All';
      filters.status = 'all';
      els.searchInput.value = '';
      els.statusFilter.value = 'all';
      renderCategoryPills();
      renderProjects();
    });

    // Add project triggers
    els.addProjectBtn.addEventListener('click', () => openProjectModal());
    els.emptyAddBtn.addEventListener('click', () => openProjectModal());

    // Project grid click delegation
    els.projectsContainer.addEventListener('click', (e) => {
      if (e.target.closest('#gridAddTileBtn')) {
        openProjectModal();
        return;
      }
      const card = e.target.closest('.project-card');
      if (!card) return;
      const projectId = card.dataset.id;
      const actionEl = e.target.closest('[data-action]');
      if (!actionEl) return;

      const action = actionEl.dataset.action;
      if (action === 'view') {
        openDetailModal(projectId);
      } else if (action === 'edit') {
        const project = state.projects.find((p) => p.id === projectId);
        if (project) openProjectModal(project);
      } else if (action === 'delete') {
        deleteProject(projectId);
      }
    });

    // Tag input events
    els.tagInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ',') {
        e.preventDefault();
        addFormTag(els.tagInput.value);
        els.tagInput.value = '';
      } else if (e.key === 'Backspace' && !els.tagInput.value && formTags.length) {
        formTags.pop();
        renderFormTags();
      }
    });

    els.formTagChips.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-remove-tag]');
      if (!btn) return;
      formTags.splice(Number(btn.dataset.removeTag), 1);
      renderFormTags();
    });

    els.quickTags.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-tag]');
      if (!btn) return;
      addFormTag(btn.dataset.tag);
    });

    // Cover picker events
    document.querySelectorAll('.cover-tab').forEach((btn) => {
      btn.addEventListener('click', () => setCoverMode(btn.dataset.coverMode));
    });

    els.gradientSwatches.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-gradient-idx]');
      if (!btn) return;
      selectedGradient = GRADIENTS[Number(btn.dataset.gradientIdx)];
      renderGradientSwatches();
    });

    els.projectImageFileInput.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        uploadedImageData = await compressImageFile(file);
        els.uploadPreviewName.textContent = `Ready: ${file.name}`;
      } catch {
        showToast('Could not process that image file.');
      }
    });

    // Project Form Submit
    els.projectForm.addEventListener('submit', (e) => {
      e.preventDefault();
      clearFormErrors();

      if (els.tagInput.value.trim()) {
        addFormTag(els.tagInput.value);
        els.tagInput.value = '';
      }

      const title = els.projectTitleInput.value.trim();
      const summary = els.projectSummaryInput.value.trim();
      const liveUrl = els.projectLiveUrlInput.value.trim();
      const repoUrl = els.projectRepoUrlInput.value.trim();
      const imageUrl = els.projectImageUrlInput.value.trim();

      let hasError = false;
      if (!title) {
        els.titleError.textContent = 'Please enter a project title.';
        hasError = true;
      }
      if (!summary) {
        els.summaryError.textContent = 'Please add a short description.';
        hasError = true;
      }
      if (!isValidOptionalUrl(liveUrl)) {
        els.liveUrlError.textContent = 'Enter a valid http:// or https:// URL.';
        hasError = true;
      }
      if (!isValidOptionalUrl(repoUrl)) {
        els.repoUrlError.textContent = 'Enter a valid http:// or https:// URL.';
        hasError = true;
      }
      if (selectedCoverMode === 'url' && imageUrl && !isValidOptionalUrl(imageUrl)) {
        els.imageUrlError.textContent = 'Enter a valid http:// or https:// image URL.';
        hasError = true;
      }

      if (hasError) return;

      const existingId = els.projectIdInput.value;
      const now = new Date().toISOString();

      if (existingId) {
        const idx = state.projects.findIndex((p) => p.id === existingId);
        if (idx !== -1) {
          state.projects[idx] = {
            ...state.projects[idx],
            title,
            category: els.projectCategoryInput.value,
            status: els.projectStatusInput.value,
            summary,
            tags: [...formTags],
            liveUrl,
            repoUrl,
            coverMode: selectedCoverMode,
            gradient: selectedGradient,
            imageUrl,
            imageData: uploadedImageData,
            featured: els.projectFeaturedInput.checked,
            isSample: false,
            updatedAt: now,
          };
        }
        showToast(`Updated "${title}".`);
      } else {
        const newProject = {
          id: `proj-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          title,
          category: els.projectCategoryInput.value,
          status: els.projectStatusInput.value,
          summary,
          tags: [...formTags],
          liveUrl,
          repoUrl,
          coverMode: selectedCoverMode,
          gradient: selectedGradient,
          imageUrl,
          imageData: uploadedImageData,
          featured: els.projectFeaturedInput.checked,
          isSample: false,
          createdAt: now,
          updatedAt: now,
        };
        state.projects.unshift(newProject);
        showToast(`Added "${title}" to your showcase.`);
      }

      saveState();
      closeModal(els.projectModal);
      renderAll();
    });

    // Detail modal actions
    els.detailEditBtn.addEventListener('click', () => {
      const project = state.projects.find((p) => p.id === activeDetailId);
      closeModal(els.detailModal);
      if (project) openProjectModal(project);
    });

    els.detailDeleteBtn.addEventListener('click', () => {
      const id = activeDetailId;
      closeModal(els.detailModal);
      if (id) deleteProject(id);
    });

    // Profile modal
    els.editProfileBtn.addEventListener('click', () => {
      els.profileNameInput.value = state.profile.name || 'Vignan';
      els.profileRoleInput.value = state.profile.role || '';
      els.profileBioInput.value = state.profile.bio || '';
      els.profileGithubInput.value = state.profile.github || '';
      els.profileLinkedinInput.value = state.profile.linkedin || '';
      els.profileEmailInput.value = state.profile.email || '';
      openModal(els.profileModal);
      setTimeout(() => els.profileNameInput.focus(), 40);
    });

    els.profileForm.addEventListener('submit', (e) => {
      e.preventDefault();
      state.profile = {
        name: els.profileNameInput.value.trim() || 'Vignan',
        role: els.profileRoleInput.value.trim() || 'Developer & Builder',
        bio: els.profileBioInput.value.trim() || DEFAULT_STATE.profile.bio,
        github: els.profileGithubInput.value.trim(),
        linkedin: els.profileLinkedinInput.value.trim(),
        email: els.profileEmailInput.value.trim(),
      };
      saveState();
      closeModal(els.profileModal);
      renderAll();
      showToast('Profile updated.');
    });

    // Modal close buttons & backdrop click
    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = $(btn.dataset.closeModal);
        if (target) closeModal(target);
      });
    });

    [els.projectModal, els.detailModal, els.profileModal].forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeModal(backdrop);
      });
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        [els.projectModal, els.detailModal, els.profileModal].forEach((m) => {
          if (!m.hidden) closeModal(m);
        });
        return;
      }
      if (
        e.key === '/' &&
        document.activeElement.tagName !== 'INPUT' &&
        document.activeElement.tagName !== 'TEXTAREA' &&
        document.activeElement.tagName !== 'SELECT'
      ) {
        e.preventDefault();
        els.searchInput.focus();
      }
    });
  }

  bindEvents();
  renderAll();
  if (newlySeededCount > 0) {
    showToast(`Added ${newlySeededCount} job-ready project templates to your showcase.`);
  }
})();
