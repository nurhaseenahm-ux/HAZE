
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
// NAVIGATION BUTTONS
// ========================================

document.querySelector('#nav').addEventListener('click', event => {
  const button = event.target.closest('[data-page]');

  if (button) {
    show(button.dataset.page);
  }
});


// ========================================
// SAVE BUTTONS
// ========================================

view.addEventListener('click', async event => {
  const go = event.target.closest('[data-go]');

  if (go) {
    show(go.dataset.go);
    return;
  }

  const button = event.target.closest('button');

  if (!button) return;

  try {

    // DIRECTOR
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

      const user = await getCurrentUser();

      const { error } = await supabaseClient
        .from('projects')
        .insert({
          user_id: user.id,
          title: brief.title,
          project_type: brief.format,
          content: { idea: brief.idea }
        });

      if (error) throw error;

      msg('Creative brief saved to your HAZE account.');

      titleInput.value = '';
      ideaInput.value = '';

      button.disabled = false;
      button.textContent = 'Save brief to HAZE';
    }


    // STORYBOARD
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

      const user = await getCurrentUser();

      const { error } = await supabaseClient
        .from('projects')
        .insert({
          user_id: user.id,
          title: projectName,
          project_type: 'Storyboard Scene',
          content: { description }
        });

      if (error) throw error;

      projectInput.value = '';
      sceneInput.value = '';

      await drawScenes();

      msg('Scene saved to your HAZE account.');

      button.disabled = false;
      button.textContent = 'Save scene to HAZE';
    }


    // MARKETING
    if (button.id === 'saveCampaign') {
      const brandInput = document.querySelector('#brand');
      const audienceInput = document.querySelector('#audience');
      const outcomeInput = document.querySelector('#outcome');

      const campaign = {
        brand: brandInput.value.trim(),
        audience: audienceInput.value.trim(),
        outcome: outcomeInput.value.trim()
      };

      if (!campaign.brand || !campaign.audience || !campaign.outcome) {
        return msg('Complete all campaign fields.');
      }

      button.disabled = true;
      button.textContent = 'Saving...';

      const user = await getCurrentUser();

      const { error } = await supabaseClient
        .from('projects')
        .insert({
          user_id: user.id,
          title: campaign.brand,
          project_type: 'Marketing Campaign',
          content: {
            audience: campaign.audience,
            outcome: campaign.outcome
          }
        });

      if (error) throw error;

      brandInput.value = '';
      audienceInput.value = '';
      outcomeInput.value = '';

      msg('Campaign saved to your HAZE account.');

      button.disabled = false;
      button.textContent = 'Save campaign to HAZE';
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
