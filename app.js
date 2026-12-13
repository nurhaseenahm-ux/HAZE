// ========================================
// HAZE — SUPABASE CONFIGURATION
// ========================================

const SUPABASE_URL = 'https://pwcddnwjdxsrtijgzwgm.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_FcJd8OKKVJeV8IjqGH3jhg_Wjwwtlet';

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);

const view = document.querySelector('#view');
const crumb = document.querySelector('#crumb');
const toast = document.querySelector('#toast');


// ========================================
// DASHBOARD PAGES
// ========================================

const pages = {
  overview: () => `
    <div class="hero">
      <div class="eyebrow">ALL-IN-ONE AI CREATIVE ECOSYSTEM</div>
      <h1>CREATE<br><em>BEYOND LIMITS.</em></h1>
      <p>One workspace for creative direction, visual production, story development and marketing. Build your idea from first thought to final campaign.</p>
      <button class="primary" data-go="director">Start creating ↗</button>
      <button class="secondary" data-go="storyboard">Open storyboard</button>
    </div>

    <div class="head">
      <div>
        <h2>Your creative workspace</h2>
        <span class="muted">Four departments. One place to create.</span>
      </div>
      <span class="pill">SUPABASE CONNECTED</span>
    </div>

    <div class="grid">
      ${[
        ['director','✦','Director','Develop concepts, scripts and production plans.'],
        ['projects','▣','My Projects','Open, edit and manage your saved creative work.'],
        ['creative','▧','Creative Tools','Image, video, characters, voice, music and editing.'],
        ['storyboard','▤','Storyboard','Organize stories into scenes and shots.'],
        ['marketing','◎','Marketing','Campaigns, ad copy and social content planning.']
      ].map(x => `
        <article class="tile" data-go="${x[0]}">
          <span class="icon">${x[1]}</span>
          <b>${x[2]}</b>
          <p>${x[3]}</p>
        </article>
      `).join('')}
    </div>

    <div class="notice">
      <strong>Workspace status:</strong>
      Account authentication and project database storage are connected.
      AI generation and credit billing still require provider integrations.
    </div>
  `,

  projects: () => `
    <div class="eyebrow">YOUR WORKSPACE / MY PROJECTS</div>
    <h1>Everything you create, in one place.</h1>
    <p class="muted">Open, edit or delete projects saved to your HAZE account.</p>

   <div class="head">
  <div>
    <h2>Your projects</h2>
    <span class="pill" id="projects-count">0 PROJECTS</span>
  </div>
</div>

<div class="field" style="margin:18px 0;">
  <input
    id="project-search"
    type="search"
    placeholder="Search your projects..."
    autocomplete="off"
  >
</div>

<div class="field" style="margin:12px 0 18px;">
  <select id="project-category" style="width:100%;">
    <option value="all">All Categories</option>
  </select>
</div>

<div class="field" style="margin:12px 0 18px;">
  <select id="project-sort" style="width:100%;">
    <option value="newest">Newest First</option>
    <option value="oldest">Oldest First</option>
    <option value="az">Name: A–Z</option>
    <option value="za">Name: Z–A</option>
  </select>
</div>

<div id="projects-list" class="grid">
      <div class="empty">Loading your projects...</div>
    </div>

    <div id="project-details" class="panel" style="display:none;margin-top:24px;"></div>

    <div id="project-editor" class="panel" style="display:none;margin-top:24px;">
      <h2>Edit project</h2>

      <div class="field">
        <label>PROJECT TITLE</label>
        <input id="edit-project-title" placeholder="Project title">
      </div>

      <div class="field">
        <label>PROJECT TYPE</label>
        <input id="edit-project-type" disabled>
      </div>

      <div class="field">
        <label>PROJECT CONTENT (JSON)</label>
        <textarea id="edit-project-content" style="min-height:220px;font-family:monospace;"></textarea>
      </div>

      <button class="primary" id="saveProjectEdit">Save changes</button>
      <button class="secondary" id="cancelProjectEdit">Cancel</button>

      <p class="muted">Keep the content in valid JSON format.</p>
    </div>
  `,

  director: () => `
    <div class="eyebrow">DEPARTMENT 01 / DIRECTOR</div>
    <h1>Creative direction starts here.</h1>
    <p class="muted">Turn an idea into a clear creative brief.</p>

    <div class="cols">
      <div class="panel">
        <h2>New creative brief</h2>

        <div class="field">
          <label>PROJECT TITLE</label>
          <input id="title" placeholder="e.g. The Last Light">
        </div>

        <div class="field">
          <label>YOUR IDEA</label>
          <textarea id="idea" placeholder="Describe the emotion, audience and outcome..."></textarea>
        </div>

        <div class="field">
          <label>FORMAT</label>
          <select id="format">
            <option>Short film</option>
            <option>Vertical micro-drama</option>
            <option>Product advertisement</option>
            <option>Social media campaign</option>
          </select>
        </div>

        <button class="primary" id="saveBrief">Save brief to HAZE</button>
      </div>

      <div class="panel">
        <h3>Director workflow</h3>
        <p>01 Concept → 02 Script → 03 Scenes → 04 Shots → 05 Production plan</p>
        <div class="notice">Your creative brief will be saved to your HAZE account.</div>
      </div>
    </div>
  `,

  creative: () => `
    <div class="eyebrow">DEPARTMENT 02 / CREATIVE TOOLS</div>
    <h1>Creative production hub.</h1>
    <p class="muted">Planned tools and provider connections.</p>

    <div class="grid">
      ${[
        ['▧','AI Image'],
        ['▶','AI Video'],
        ['♙','AI Characters'],
        ['◖','AI Voice'],
        ['♫','AI Music'],
        ['✧','Image editing'],
        ['▣','Video editing'],
        ['◇','3D Studio']
      ].map(x => `
        <article class="tile">
          <span class="icon">${x[0]}</span>
          <b>${x[1]}</b>
          <p>Provider connection required</p>
          <span class="pill">Not connected</span>
        </article>
      `).join('')}
    </div>

    <div class="notice">
      <strong>Provider plan:</strong>
      Higgsfield, idea.ai, OpenArt and Leonardo.
      Each will only be enabled when an authorized supported connection is available.
    </div>
  `,

  storyboard: () => `
    <div class="eyebrow">DEPARTMENT 03 / STORYBOARD</div>
    <h1>See the story before it moves.</h1>

    <div class="panel">
      <div class="field">
        <label>PROJECT NAME</label>
        <input id="project" placeholder="Your project name">
      </div>

      <div class="field">
        <label>SCENE DESCRIPTION</label>
        <textarea id="scene" placeholder="Describe what happens in this scene..."></textarea>
      </div>

      <button class="primary" id="addScene">Save scene to HAZE</button>
    </div>

    <div class="head">
      <h2>Scene board</h2>
      <span class="pill" id="count">0 SCENES</span>
    </div>

    <div id="scenes" class="grid">
      <div class="empty">Loading scenes...</div>
    </div>
  `,

  marketing: () => `
    <div class="eyebrow">DEPARTMENT 04 / MARKETING</div>
    <h1>Make the message matter.</h1>

    <div class="cols">
      <div class="panel">
        <h2>Campaign planner</h2>

        <div class="field">
          <label>BRAND / PRODUCT</label>
          <input id="brand" placeholder="Brand name">
        </div>

        <div class="field">
          <label>TARGET AUDIENCE</label>
          <input id="audience" placeholder="Who do you want to reach?">
        </div>

        <div class="field">
          <label>CAMPAIGN OUTCOME</label>
          <textarea id="outcome" placeholder="What should the audience feel or achieve?"></textarea>
        </div>

        <button class="primary" id="saveCampaign">Save campaign to HAZE</button>
      </div>

      <div class="panel">
        <h3>Marketing toolkit</h3>
        <p>Strategy · Ad copy · UGC scripts · Video ads · Posters · Content calendar · Brand voice · Channel planning</p>
        <div class="notice">Campaign briefs are saved to your HAZE account.</div>
      </div>
    </div>
  `
};


// ========================================
// HAZE STUDIO EXPANSION — NEW WORKSPACES
// ========================================

const newStudioPages = {
  'ai-image': {
    number: '01',
    title: 'AI Image Studio',
    description: 'Create and refine visual ideas in one creative workspace.',
    tools: ['Text to Image', 'Image to Image', 'Image Editing', 'Background Removal', 'Upscaling'],
    status: 'Provider integration required'
  },

  'ai-video': {
    number: '02',
    title: 'AI Video Studio',
    description: 'Build cinematic videos from creative concepts and visual references.',
    tools: ['Text to Video', 'Image to Video', 'Video to Video', 'Video Effects', 'Video Editing'],
    status: 'Provider integration required'
  },

  'ai-music': {
    number: '03',
    title: 'AI Music Studio',
    description: 'Develop original music concepts and soundtracks.',
    tools: ['Text to Music', 'Instrumental', 'Soundtrack', 'Music Library'],
    status: 'Provider integration required'
  },

  'ai-voice': {
    number: '04',
    title: 'AI Voice Studio',
    description: 'Create voiceovers and speech for creative projects.',
    tools: ['Text to Speech', 'Voice Selection', 'Voiceover', 'Audio Export'],
    status: 'Provider integration required'
  },

  'ai-3d': {
    number: '05',
    title: 'AI 3D Studio',
    description: 'Organize 3D concepts, assets and production workflows.',
    tools: ['3D Concepts', '3D Assets', 'Model Preview', 'Export Workflow'],
    status: 'Integration required'
  },

  character: {
    number: '06',
    title: 'Character Studio',
    description: 'Develop and organize consistent creative characters.',
    tools: ['Character Profile', 'Appearance Reference', 'Wardrobe', 'Character Library'],
    status: 'Workspace setup'
  },

  cinema: {
    number: '07',
    title: 'Cinema Studio',
    description: 'Plan cinematic scenes, camera language and production direction.',
    tools: ['Camera Setup', 'Lens Selection', 'Lighting', 'Shot Planning', 'Scene Direction'],
    status: 'Workspace setup'
  },

  canvas: {
    number: '08',
    title: 'Creative Canvas',
    description: 'Bring creative references, ideas and production notes together.',
    tools: ['Creative Board', 'Visual References', 'Idea Notes', 'Workflow Planning'],
    status: 'Workspace setup'
  },

  community: {
    number: '09',
    title: 'HAZE Community',
    description: 'Discover creative work and connect with other creators.',
    tools: ['Explore', 'Creator Profiles', 'Publications', 'Saved Works'],
    status: 'Community integration required'
  },

  wallet: {
    number: '10',
    title: 'HAZE Wallet',
    description: 'Manage your credits and review your account transactions.',
    tools: ['Credit Balance', 'Credit Packages', 'Transaction History', 'Usage'],
    status: 'Wallet integration required'
  }
};

Object.entries(newStudioPages).forEach(([pageId, studio]) => {
  pages[pageId] = () => `
    <div class="eyebrow">
      HAZE STUDIO / ${studio.number}
    </div>

    <div class="hero">
      <h1>${studio.title}</h1>
      <p>${studio.description}</p>
      <span class="pill">${studio.status}</span>
    </div>

    <div class="head">
      <div>
        <h2>Workspace tools</h2>
        <span class="muted">
          Your ${studio.title} workspace.
        </span>
      </div>
    </div>

    <div class="grid">
      ${studio.tools.map((tool, index) => `
        <article class="tile">
          <span class="icon">✦</span>
          <b>${tool}</b>
          <p>Workspace component ${index + 1}.</p>
        </article>
      `).join('')}
    </div>

    <div class="notice">
      <strong>Workspace status:</strong>
      ${studio.status}.
      Tools will be activated as their functions and integrations are implemented.
    </div>
  `;
});

// ========================================
// NAVIGATION
// ========================================

function show(name) {
  view.innerHTML = (pages[name] || pages.overview)();

  crumb.textContent = name[0].toUpperCase() + name.slice(1);

  document.querySelectorAll('nav button').forEach(button => {
    button.classList.toggle('active', button.dataset.page === name);
  });

  if (name === 'storyboard') {
    drawScenes();
  }

  if (name === 'projects') {
    drawProjects();
  }
}


// ========================================
// NOTIFICATIONS
// ========================================

function msg(message) {
  toast.textContent = message;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 3500);
}


// ========================================
// HTML SECURITY
// ========================================

function esc(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[character]));
}


// ========================================
// GET CURRENT USER
// ========================================

async function getCurrentUser() {
  const { data, error } = await supabaseClient.auth.getUser();

  if (error) throw error;
  if (!data.user) throw new Error('Please log in again.');

  return data.user;
}


// ========================================
// LOAD USER PROFILE INTO SIDEBAR
// ========================================

async function loadSidebarProfile() {
  const fullNameElement = document.getElementById('sidebar-fullname');
  const usernameElement = document.getElementById('sidebar-username');

  if (!fullNameElement || !usernameElement) return;

  try {
    const user = await getCurrentUser();

    const { data, error } = await supabaseClient
      .from('profiles')
      .select('display_name, username')
      .eq('id', user.id)
      .single();

    if (error) throw error;

    fullNameElement.textContent = data.display_name || 'HAZE Creator';
    usernameElement.textContent = data.username || '';

  } catch (error) {
    fullNameElement.textContent = 'HAZE Creator';
    usernameElement.textContent = '';

    console.error('Profile loading error:', error.message);
  }
}


// ========================================
// CLEAR SIDEBAR PROFILE
// ========================================

function clearSidebarProfile() {
  const fullNameElement = document.getElementById('sidebar-fullname');
  const usernameElement = document.getElementById('sidebar-username');

  if (fullNameElement) {
    fullNameElement.textContent = 'Not logged in';
  }

  if (usernameElement) {
    usernameElement.textContent = '';
  }
}


// ========================================
// LOAD STORYBOARD SCENES FROM SUPABASE
// ========================================

async function drawScenes() {
  const count = document.querySelector('#count');
  const container = document.querySelector('#scenes');

  if (!count || !container) return;

  container.innerHTML = '<div class="empty">Loading scenes...</div>';

  try {
    const user = await getCurrentUser();

    const { data, error } = await supabaseClient
      .from('projects')
      .select('*')
      .eq('user_id', user.id)
      .eq('project_type', 'Storyboard Scene')
      .order('created_at', { ascending: true });

    if (error) throw error;

    const scenes = data || [];

    count.textContent = scenes.length + ' SCENES';

    container.innerHTML = scenes.length
      ? scenes.map((item, index) => {
          const content = item.content || {};

          return `
            <article class="tile">
              <span class="pill">SCENE ${index + 1}</span>
              <b>${esc(item.title)}</b>
              <p>${esc(content.description || '')}</p>
            </article>
          `;
        }).join('')
      : '<div class="empty">No scenes yet.</div>';

  } catch (error) {
    container.innerHTML = '<div class="empty">Could not load scenes.</div>';
    msg(error.message);
  }
}


// ========================================
// MY PROJECTS
// ========================================

let editingProjectId = null;
let editingProjectStudio = null;
let editingProjectOriginalType = null;

async function drawProjects() {
  const count = document.querySelector('#projects-count');
  const container = document.querySelector('#projects-list');
  const searchBar = document.querySelector('#project-search');
  const categoryFilter = document.querySelector('#project-category');
  const sortSelect = document.querySelector('#project-sort');
  const details = document.querySelector('#project-details');
  const editor = document.querySelector('#project-editor');

  if (!count || !container) return;

  container.innerHTML = '<div class="empty">Loading your projects...</div>';

  if (details) details.style.display = 'none';
  if (editor) editor.style.display = 'none';

  editingProjectId = null;
  editingProjectStudio = null;
  editingProjectOriginalType = null;

  try {
    const user = await getCurrentUser();

    const { data, error } = await supabaseClient
      .from('projects')
      .select('id, user_id, title, project_type, content, created_at, updated_at')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (error) throw error;

    const projects = data || [];

    count.textContent = `${projects.length} PROJECT${projects.length === 1 ? '' : 'S'}`;

    // Populate categories automatically
    if (categoryFilter) {
      const categories = [...new Set(
        projects.map(item => item.project_type || 'Project')
      )].sort();

      categoryFilter.innerHTML = `
        <option value="all">All Categories</option>
        ${categories.map(category => `
          <option value="${esc(category)}">${esc(category)}</option>
        `).join('')}
      `;
    }

    async function renderProjectCards(items) {
      const projectCards = await Promise.all(items.map(async item => {
        const created = item.created_at
          ? new Date(item.created_at).toLocaleDateString()
          : 'Date unavailable';

        const content = item.content && typeof item.content === 'object'
          ? item.content
          : {};

        const preview = Object.entries(content)
          .filter(([key, value]) =>
            !['image_path', 'image_bucket'].includes(key) &&
            typeof value === 'string'
          )
          .map(([, value]) => value)
          .join(' · ');

        let thumbnailUrl = '';

        if (content.image_path) {
          const { data: signedImage } = await supabaseClient.storage
            .from(content.image_bucket || 'haze-media')
            .createSignedUrl(content.image_path, 3600);

          thumbnailUrl = signedImage?.signedUrl || '';
        }

        return `
          <article class="tile">
            <span class="pill">${esc(item.project_type || 'Project')}</span>
            <b>${esc(item.title || 'Untitled project')}</b>

            ${thumbnailUrl ? `
              <img src="${esc(thumbnailUrl)}"
                alt="${esc(item.title || 'AI Image')}"
                loading="lazy"
                style="width:100%;aspect-ratio:1/1;object-fit:cover;border-radius:10px;margin-top:12px;">
            ` : ''}

            <p>${esc(preview.slice(0, 150) ||
              (thumbnailUrl ? 'Generated AI image' : 'No text preview available.'))}</p>

            <small class="muted">Created ${esc(created)}</small>

            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px;">
              <button class="secondary" data-project-action="open" data-project-id="${esc(item.id)}">Open</button>
              <button class="secondary" data-project-action="duplicate" data-project-id="${esc(item.id)}">Copy</button>
              <button class="secondary" data-project-action="delete" data-project-id="${esc(item.id)}">Delete</button>
            </div>
          </article>
        `;
      }));

      if (projectCards.length) {
        container.innerHTML = projectCards.join('');
      } else {
        container.innerHTML = projects.length
          ? '<div class="empty">No matching projects found.</div>'
          : '<div class="empty">No projects yet. Save a brief, scene or campaign and it will appear here.</div>';
      }
    }

  
async function applyProjectFilters() {
  const keyword = searchBar?.value.toLowerCase().trim() || '';
  const selectedCategory = categoryFilter?.value || 'all';
  const sortOrder = sortSelect?.value || 'newest';

  const filteredProjects = projects.filter(item => {
    const title = (item.title || 'Untitled project').toLowerCase();
    const matchesSearch = title.includes(keyword);

    const matchesCategory = selectedCategory === 'all' ||
      (item.project_type || 'Project') === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  filteredProjects.sort((a, b) => {
    if (sortOrder === 'newest') {
      return new Date(b.created_at || 0) - new Date(a.created_at || 0);
    }

    if (sortOrder === 'oldest') {
      return new Date(a.created_at || 0) - new Date(b.created_at || 0);
    }

    const titleA = (a.title || 'Untitled project').toLowerCase();
    const titleB = (b.title || 'Untitled project').toLowerCase();

    if (sortOrder === 'az') {
      return titleA.localeCompare(titleB);
    }

    if (sortOrder === 'za') {
      return titleB.localeCompare(titleA);
    }

    return 0;
  });

  await renderProjectCards(filteredProjects);
}

if (searchBar) {
  searchBar.oninput = applyProjectFilters;
}

if (categoryFilter) {
  categoryFilter.onchange = applyProjectFilters;
}

if (sortSelect) {
  sortSelect.onchange = applyProjectFilters;
}

    
    await applyProjectFilters();

  } catch (error) {
    container.innerHTML = '<div class="empty">Could not load your projects.</div>';
    msg('My Projects error: ' + error.message);
  }
}


// ========================================
// GET ONE PROJECT BELONGING TO CURRENT USER
// ========================================

async function getOwnedProject(projectId) {
  const user = await getCurrentUser();

  const { data, error } = await supabaseClient
    .from('projects')
    .select('id, user_id, title, project_type, content, created_at, updated_at')
    .eq('id', projectId)
    .eq('user_id', user.id)
    .single();

  if (error) throw error;

  return data;
}


// ========================================
// OPEN PROJECT — READ-ONLY PREVIEW
// ========================================


async function openProject(projectId) {
  const project = await getOwnedProject(projectId);

  const details = document.querySelector('#project-details');
  const editor = document.querySelector('#project-editor');

  if (!details) return;

  if (editor) editor.style.display = 'none';

  details.style.display = 'block';

  const content = project.content && typeof project.content === 'object'
    ? project.content
    : {};

  let projectImageUrl = '';

  if (content.image_path) {
    const { data: signedImage, error: imageUrlError } =
      await supabaseClient.storage
        .from(content.image_bucket || 'haze-media')
        .createSignedUrl(content.image_path, 3600);

    if (imageUrlError) throw imageUrlError;

    projectImageUrl = signedImage?.signedUrl || '';
  }

  const previewFields = [];

  if (content.idea) previewFields.push(['Creative idea', content.idea]);
  if (content.description) previewFields.push(['Scene description', content.description]);
  if (content.audience) previewFields.push(['Target audience', content.audience]);
  if (content.outcome) previewFields.push(['Campaign outcome', content.outcome]);

  Object.entries(content).forEach(([key, value]) => {
    const alreadyShown = [
      'idea', 'description', 'audience', 'outcome',
      'image_path', 'image_bucket'
    ].includes(key);

    if (alreadyShown || value === null || value === undefined || value === '') {
      return;
    }

    const readableKey = key
      .replace(/[_-]/g, ' ')
      .replace(/\b\w/g, character => character.toUpperCase());

    const readableValue = typeof value === 'object'
      ? JSON.stringify(value, null, 2)
      : String(value);

    previewFields.push([readableKey, readableValue]);
  });

  details.innerHTML = `
    <div class="head">
      <div>
        <span class="pill">${esc(project.project_type || 'Project')}</span>
        <h2>${esc(project.title || 'Untitled project')}</h2>
      </div>
      <button class="secondary" data-project-action="close-details">Close</button>
    </div>

    ${projectImageUrl ? `
      <img src="${esc(projectImageUrl)}"
        alt="${esc(project.title || 'HAZE AI Image')}"
        style="display:block;width:100%;max-width:760px;border-radius:14px;margin:16px 0;">
    ` : ''}

    <h3>Project preview</h3>

    <div style="display:grid;gap:14px;margin:18px 0;">
      ${
        previewFields.length
          ? previewFields.map(([label, value]) => `
              <section style="background:#17191e;padding:16px;border-radius:12px;">
                <small class="muted">${esc(label)}</small>
                <p style="white-space:pre-wrap;overflow-wrap:anywhere;margin:8px 0 0;">${esc(value)}</p>
              </section>
            `).join('')
          : '<p class="muted">This project does not have previewable text content yet.</p>'
      }
    </div>

    <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:18px;">
      <button class="primary"
        data-project-action="continue-edit"
        data-project-id="${esc(project.id)}">
        Continue Editing
      </button>
      <button class="secondary" data-project-action="close-details">
        Back to projects
      </button>
    </div>

    <small class="muted" style="display:block;margin-top:16px;">
      Created: ${esc(project.created_at
        ? new Date(project.created_at).toLocaleString()
        : 'Unknown')}
    </small>
  `;

  details.scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  });
}


// ========================================
// EDIT PROJECT — JSON FALLBACK
// ========================================

async function startProjectEdit(projectId) {
  const project = await getOwnedProject(projectId);

  const editor = document.querySelector('#project-editor');
  const details = document.querySelector('#project-details');

  editingProjectId = project.id;
  editingProjectStudio = null;
  editingProjectOriginalType = project.project_type || null;

  document.querySelector('#edit-project-title').value =
    project.title || '';

  document.querySelector('#edit-project-type').value =
    project.project_type || '';

  document.querySelector('#edit-project-content').value =
    JSON.stringify(project.content || {}, null, 2);

  if (details) {
    details.style.display = 'none';
  }

  editor.style.display = 'block';

  editor.scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  });
}


// ========================================
// CONTINUE EDITING IN ORIGINAL STUDIO
// ========================================

async function continueProjectInStudio(projectId) {
  const project = await getOwnedProject(projectId);

  const content = project.content && typeof project.content === 'object'
    ? project.content
    : {};

  const type = project.project_type || '';

  editingProjectId = project.id;
  editingProjectOriginalType = type;

  if (type === 'Marketing Campaign') {
    editingProjectStudio = 'marketing';
    show('marketing');

    document.querySelector('#brand').value = project.title || '';
    document.querySelector('#audience').value = content.audience || '';
    document.querySelector('#outcome').value = content.outcome || '';

    document.querySelector('#saveCampaign').textContent =
      'Update campaign in HAZE';

  } else if (type === 'Storyboard Scene') {
    editingProjectStudio = 'storyboard';
    show('storyboard');

    document.querySelector('#project').value = project.title || '';
    document.querySelector('#scene').value = content.description || '';

    document.querySelector('#addScene').textContent =
      'Update scene in HAZE';

  } else if (
    [
      'Short film',
      'Vertical micro-drama',
      'Product advertisement',
      'Social media campaign'
    ].includes(type)
  ) {
    editingProjectStudio = 'director';
    show('director');

    document.querySelector('#title').value = project.title || '';
    document.querySelector('#idea').value = content.idea || '';
    document.querySelector('#format').value = type;

    document.querySelector('#saveBrief').textContent =
      'Update brief in HAZE';

  } else {
    editingProjectStudio = null;
    editingProjectOriginalType = null;

    await startProjectEdit(projectId);
    return;
  }

  msg('Project loaded. Continue editing and save your changes.');
}


// ========================================
// SAVE NEW OR UPDATE EXISTING STUDIO PROJECT
// ========================================

async function saveStudioProject({
  title,
  projectType,
  content,
  studio
}) {
  const user = await getCurrentUser();
  let result;

  if (editingProjectId && editingProjectStudio === studio) {
    // Update the existing project instead of creating a duplicate.
    result = await supabaseClient
      .from('projects')
      .update({
        title,
        project_type: editingProjectOriginalType || projectType,
        content,
        updated_at: new Date().toISOString()
      })
      .eq('id', editingProjectId)
      .eq('user_id', user.id)
      .select('id')
      .single();

  } else {
    // Create a new project when no existing project is being edited.
    result = await supabaseClient
      .from('projects')
      .insert({
        user_id: user.id,
        title,
        project_type: projectType,
        content
      })
      .select('id')
      .single();
  }

  if (result.error) throw result.error;

  editingProjectId = null;
  editingProjectStudio = null;
  editingProjectOriginalType = null;
}


// ========================================
// DELETE PROJECT
// ========================================

async function deleteProject(projectId) {
  if (!confirm('Delete this project permanently? This cannot be undone.')) {
    return;
  }

  const user = await getCurrentUser();

  const { error } = await supabaseClient
    .from('projects')
    .delete()
    .eq('id', projectId)
    .eq('user_id', user.id);

  if (error) throw error;

  msg('Project deleted.');

  await drawProjects();
}


// ========================================
// DUPLICATE PROJECT
// ========================================

async function duplicateProject(projectId) {
  const project = await getOwnedProject(projectId);
  const user = await getCurrentUser();

  const originalContent = project.content &&
    typeof project.content === 'object'
      ? project.content
      : {};

  // Create a separate copy of the project content
  const copiedContent = JSON.parse(
    JSON.stringify(originalContent)
  );

  const { error } = await supabaseClient
    .from('projects')
    .insert({
      user_id: user.id,
      title: `${project.title || 'Untitled project'} (Copy)`,
      project_type: project.project_type,
      content: copiedContent
    });

  if (error) throw error;

  msg('Project duplicated successfully.');

  await drawProjects();
}


// ========================================
// SAVE PROJECT EDIT — JSON FALLBACK
// ========================================

async function saveProjectChanges() {
  if (!editingProjectId) {
    throw new Error('No project is selected for editing.');
  }

  const title = document
    .querySelector('#edit-project-title')
    .value.trim();

  const contentText = document
    .querySelector('#edit-project-content')
    .value.trim();

  if (!title) {
    throw new Error('Project title cannot be empty.');
  }

  let content;

  try {
    content = contentText ? JSON.parse(contentText) : {};
  } catch {
    throw new Error(
      'Project content is not valid JSON. Please check the format.'
    );
  }

  const user = await getCurrentUser();

  const { error } = await supabaseClient
    .from('projects')
    .update({
      title,
      content,
      updated_at: new Date().toISOString()
    })
    .eq('id', editingProjectId)
    .eq('user_id', user.id);

  if (error) throw error;

  msg('Project changes saved.');

  await drawProjects();
}


// ========================================
// NAVIGATION BUTTONS
// ========================================

// Add My Projects to the existing sidebar navigation.
const navContainer = document.querySelector('#nav');

if (
  navContainer &&
  !navContainer.querySelector('[data-page="projects"]')
) {
  const projectsNavButton = document.createElement('button');

  projectsNavButton.type = 'button';
  projectsNavButton.dataset.page = 'projects';
  projectsNavButton.textContent = 'My Projects';

  navContainer.appendChild(projectsNavButton);
}

document.querySelector('#nav').addEventListener('click', event => {
  const button = event.target.closest('[data-page]');

  if (button) {
    show(button.dataset.page);
  }
});


// ========================================
// SAVE BUTTONS & PROJECT ACTIONS
// ========================================

view.addEventListener('click', async event => {
  const go = event.target.closest('[data-go]');

  if (go) {
    show(go.dataset.go);
    return;
  }

  // MY PROJECTS ACTIONS
  const projectAction = event.target.closest('[data-project-action]');

  if (projectAction) {
    const action = projectAction.dataset.projectAction;
    const projectId = projectAction.dataset.projectId;

    try {
      if (action === 'open') {
        await openProject(projectId);
      }

      if (action === 'edit') {
        await startProjectEdit(projectId);
      }

      if (action === 'continue-edit') {
        await continueProjectInStudio(projectId);
      }

      if (action === 'delete') {
        await deleteProject(projectId);
      }

      if (action === 'duplicate') {
        await duplicateProject(projectId);
      }

      if (action === 'close-details') {
        const details = document.querySelector('#project-details');

        if (details) {
          details.style.display = 'none';
        }
      }

    } catch (error) {
      msg('Project action failed: ' + error.message);
    }

    return;
  }

  const button = event.target.closest('button');

  if (!button) return;

  try {

    // SAVE PROJECT EDIT — JSON FALLBACK
    if (button.id === 'saveProjectEdit') {
      button.disabled = true;
      button.textContent = 'Saving...';

      try {
        await saveProjectChanges();
      } finally {
        button.disabled = false;
        button.textContent = 'Save changes';
      }

      return;
    }

    // CANCEL PROJECT EDIT
    if (button.id === 'cancelProjectEdit') {
      editingProjectId = null;
      editingProjectStudio = null;
      editingProjectOriginalType = null;

      const editor = document.querySelector('#project-editor');

      if (editor) {
        editor.style.display = 'none';
      }

      return;
    }


    // ========================================
    // DIRECTOR — SAVE OR UPDATE BRIEF
    // ========================================

    if (button.id === 'saveBrief') {
      const titleInput = document.querySelector('#title');
      const ideaInput = document.querySelector('#idea');
      const formatInput = document.querySelector('#format');

      const brief = {
        title: titleInput.value.trim(),
        idea: ideaInput.value.trim(),
        format: formatInput.value
      };

      if (!brief.title || !brief.idea) {
        return msg('Add a title and idea first.');
      }

      button.disabled = true;
      button.textContent = 'Saving...';

      const isUpdating =
        Boolean(editingProjectId && editingProjectStudio === 'director');

      await saveStudioProject({
        title: brief.title,
        projectType: brief.format,
        content: {
          idea: brief.idea
        },
        studio: 'director'
      });

      msg(isUpdating
        ? 'Creative brief updated.'
        : 'Creative brief saved to your HAZE account.');

      titleInput.value = '';
      ideaInput.value = '';
      button.disabled = false;
      button.textContent = 'Save brief to HAZE';
      return;
    }


    // ========================================
    // STORYBOARD — SAVE OR UPDATE SCENE
    // ========================================

    if (button.id === 'addScene') {
      const projectInput = document.querySelector('#project');
      const sceneInput = document.querySelector('#scene');

      const projectName = projectInput.value.trim();
      const description = sceneInput.value.trim();

      if (!projectName || !description) {
        return msg('Add project name and scene description.');
      }

      button.disabled = true;
      button.textContent = 'Saving...';

          const isUpdating =
        Boolean(editingProjectId && editingProjectStudio === 'storyboard');

      await saveStudioProject({
        title: projectName,
        projectType: 'Storyboard Scene',
        content: {
          description
        },
        studio: 'storyboard'
      });

      projectInput.value = '';
      sceneInput.value = '';
      button.disabled = false;
      button.textContent = 'Save scene to HAZE';

      await drawScenes();

      msg(isUpdating
        ? 'Storyboard scene updated.'
        : 'Scene saved to your HAZE account.');
      return;
    }


    // ========================================
    // MARKETING — SAVE OR UPDATE CAMPAIGN
    // ========================================

    if (button.id === 'saveCampaign') {
      const brandInput = document.querySelector('#brand');
      const audienceInput = document.querySelector('#audience');
      const outcomeInput = document.querySelector('#outcome');

      const campaign = {
        brand: brandInput.value.trim(),
        audience: audienceInput.value.trim(),
        outcome: outcomeInput.value.trim()
      };

      if (
        !campaign.brand ||
        !campaign.audience ||
        !campaign.outcome
      ) {
        return msg('Complete all campaign fields.');
      }

      button.disabled = true;
      button.textContent = 'Saving...';

      const isUpdating =
        Boolean(editingProjectId && editingProjectStudio === 'marketing');

      await saveStudioProject({
        title: campaign.brand,
        projectType: 'Marketing Campaign',
        content: {
          audience: campaign.audience,
          outcome: campaign.outcome
        },
        studio: 'marketing'
      });

      brandInput.value = '';
      audienceInput.value = '';
      outcomeInput.value = '';
      button.disabled = false;
      button.textContent = 'Save campaign to HAZE';

      msg(isUpdating
        ? 'Marketing campaign updated.'
        : 'Campaign saved to your HAZE account.');
      return;
    }

  } catch (error) {
    msg('Save failed: ' + error.message);

    const currentButton = event.target.closest('button');

    if (currentButton) {
      currentButton.disabled = false;
    }
  }
});


// ========================================
// INITIAL DASHBOARD
// ========================================

show('overview');


// ========================================
// AUTH ELEMENTS
// ========================================

const authScreen = document.getElementById('auth-screen');
const authEmail = document.getElementById('auth-email');
const authPassword = document.getElementById('auth-password');
const authSubmit = document.getElementById('auth-submit');
const authToggle = document.getElementById('auth-toggle');
const authTitle = document.getElementById('auth-title');
const authMessage = document.getElementById('auth-message');

const signupFields = document.getElementById('signup-fields');
const authFullname = document.getElementById('auth-fullname');
const authUsername = document.getElementById('auth-username');
const usernameMessage = document.getElementById('username-message');
const authConfirmPassword = document.getElementById('auth-confirm-password');

let isSignup = false;


// ========================================
// SHOW / HIDE AUTH SCREEN
// ========================================

function showAuthScreen(showLogin) {
  authScreen.style.display = showLogin ? 'flex' : 'none';
}


// ========================================
// LOGIN / SIGNUP MODE
// ========================================

function updateAuthMode() {
  signupFields.style.display = isSignup ? 'block' : 'none';

  authConfirmPassword.style.display = isSignup ? 'block' : 'none';

  authTitle.textContent = isSignup ? 'Create Account' : 'Welcome Back';

  authSubmit.textContent = isSignup ? 'Create Account' : 'Login';

  authToggle.textContent = isSignup ? 'Back to Login' : 'Create an account';

  authMessage.textContent = '';
  usernameMessage.textContent = '';
}

authToggle.addEventListener('click', () => {
  isSignup = !isSignup;
  updateAuthMode();
});


// ========================================
// AUTH SUBMIT
// ========================================

authSubmit.addEventListener('click', async () => {
  const email = authEmail.value.trim();
  const password = authPassword.value;

  if (!email || !password) {
    authMessage.textContent = 'Please enter your email and password.';
    return;
  }

  let fullName = '';
  let username = '';

  if (isSignup) {
    fullName = authFullname.value.trim();
    username = authUsername.value.trim().toLowerCase();

    const usernamePattern = /^@[a-z0-9][a-z0-9_]{2,29}$/;

    if (!fullName) {
      authMessage.textContent = 'Please enter your full name.';
      return;
    }

    if (!usernamePattern.test(username)) {
      usernameMessage.textContent =
        'Use @ followed by 3–30 lowercase letters, numbers or underscores.';
      return;
    }

    if (password.length < 8) {
      authMessage.textContent =
        'Password must contain at least 8 characters.';
      return;
    }

    if (password !== authConfirmPassword.value) {
      authMessage.textContent = 'Passwords do not match.';
      return;
    }
  }

  authSubmit.disabled = true;
  authMessage.textContent = 'Please wait...';

  try {
    const result = isSignup
      ? await supabaseClient.auth.signUp({
          email,
          password,
          options: {
            data: {
              display_name: fullName,
              username: username
            }
          }
        })
      : await supabaseClient.auth.signInWithPassword({
          email,
          password
        });

    if (result.error) {
      if (result.error.code === '23505') {
        throw new Error(
          'This HAZE ID is already taken. Please choose another.'
        );
      }

      throw result.error;
    }

    if (isSignup && !result.data.session) {
      authMessage.textContent =
        'Account created! Please check your email to confirm your account.';
    } else {
      authMessage.textContent = 'Welcome to HAZE!';

      await loadSidebarProfile();
    }

  } catch (error) {
    authMessage.textContent = error.message;

  } finally {
    authSubmit.disabled = false;
  }
});


// ========================================
// AUTH SESSION
// ========================================

supabaseClient.auth.onAuthStateChange((event, session) => {
  showAuthScreen(!session);

  if (session) {
    setTimeout(() => {
      loadSidebarProfile();
    }, 0);
  } else {
    clearSidebarProfile();
  }
});


// ========================================
// INITIALIZE HAZE AUTH
// ========================================

(async function initializeHAZEAuth() {
  const { data, error } = await supabaseClient.auth.getSession();

  if (error) {
    authMessage.textContent = error.message;
    showAuthScreen(true);
    return;
  }

  showAuthScreen(!data.session);

  if (data.session) {
    await loadSidebarProfile();
  } else {
    clearSidebarProfile();
  }
})();


// ========================================
// HAZE AI IMAGE STUDIO
// ========================================

pages["ai-image"] = () => `
  <section class="studio-page">
    <div class="page-heading">
      <span class="eyebrow">HAZE CREATIVE STUDIO</span>
      <h1>AI Image Studio</h1>
      <p>Turn your imagination into visuals.</p>
    </div>

    <div class="studio-panel">

      <label for="haze-image-model">AI Model</label>
      <select id="haze-image-model">
        <option value="flux-schnell">FLUX Schnell</option>
      </select>

      <label for="haze-image-prompt">Describe your image</label>
      <textarea
        id="haze-image-prompt"
        rows="5"
        maxlength="2048"
        placeholder="Describe the image you want to create..."
      ></textarea>

      <div class="studio-panel" style="margin-top:20px;">
        <label style="display:block; margin-bottom:12px;">
          Image Size & Resolution
        </label>

        <div style="
          padding:16px;
          border:1px solid #343B41;
          border-radius:12px;
          background:#171B1F;
        ">
          <strong style="display:block; margin-bottom:8px;">
            FLUX Schnell — Default Size
          </strong>

          <p style="margin:0; color:#929BA2; font-size:13px;">
            This model uses its default output dimensions.
            Custom resolution and aspect ratio are unavailable.
          </p>
        </div>
      </div>

      <button id="haze-generate-image" class="primary-button">
        Generate Image
      </button>

      <p id="haze-image-status" aria-live="polite"></p>

      <div id="haze-image-result"></div>
    </div>
  </section>
`;


if (view) {
  view.addEventListener("click", async (event) => {
    const button = event.target.closest("#haze-generate-image");

    if (!button) return;

    const promptInput = document.getElementById("haze-image-prompt");
    const status = document.getElementById("haze-image-status");
    const result = document.getElementById("haze-image-result");

    const prompt = promptInput?.value.trim();

    if (!prompt) {
      status.textContent = "Please describe your image first.";
      return;
    }

    button.disabled = true;
    button.textContent = "Generating...";
    status.textContent = "Creating your image. Please wait...";
    result.innerHTML = "";

    let uploadedImagePath = null;
let projectSaved = false;

    try {
      const { data: sessionData, error: sessionError } =
        await supabaseClient.auth.getSession();

      if (sessionError || !sessionData?.session?.access_token) {
        throw new Error("Please log in to HAZE first.");
      }

      const model =
        document.getElementById("haze-image-model")?.value || "flux-schnell";

      const response = await fetch("/api/generate-image", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${sessionData.session.access_token}`
        },
        body: JSON.stringify({ prompt, model })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Image generation failed.");
      }

      if (!data.image) {
        throw new Error("No image was returned.");
      }

      status.textContent = "Image generated. Saving to My Projects...";

      const imageBlob = await fetch(data.image).then(res => res.blob());
      const extension = imageBlob.type === "image/png" ? "png" : "jpg";

      const user = await getCurrentUser();

      uploadedImagePath =
        `${user.id}/ai-images/${crypto.randomUUID()}.${extension}`;

      const { error: uploadError } = await supabaseClient.storage
        .from("haze-media")
        .upload(uploadedImagePath, imageBlob, {
          contentType: imageBlob.type || "image/jpeg",
          upsert: false
        });

      if (uploadError) throw uploadError;

      const projectTitle = prompt.length > 60
        ? `${prompt.slice(0, 57)}...`
        : prompt;

      const { error: saveError } = await supabaseClient
        .from("projects")
        .insert({
          user_id: user.id,
          title: projectTitle,
          project_type: "AI Image",
          content: {
            prompt,
            model,
            image_bucket: "haze-media",
            image_path: uploadedImagePath
          }
        });

      if (saveError) throw saveError;
      projectSaved = true;

      const { data: signedImage, error: signedUrlError } =
        await supabaseClient.storage
          .from("haze-media")
          .createSignedUrl(uploadedImagePath, 3600);

      if (signedUrlError) throw signedUrlError;

      const image = document.createElement("img");
      image.src = signedImage.signedUrl;
      image.alt = "HAZE AI generated image";
      image.style.width = "100%";
      image.style.borderRadius = "12px";

      result.appendChild(image);

      status.textContent = "Image generated and saved to My Projects.";

    } catch (error) {
     if (uploadedImagePath && !projectSaved) {
  await supabaseClient.storage
    .from("haze-media")
    .remove([uploadedImagePath]);
}

      status.textContent = error.message || "Something went wrong.";

    } finally {
      button.disabled = false;
      button.textContent = "Generate Image";
    }
  });
}
