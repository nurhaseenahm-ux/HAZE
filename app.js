const SUPABASE_URL = 'https://pwcddnwjdxsrtijgzwgm.supabase.co';

const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_FcJd8OKKVJeV8IjqGH3jhg_Wjwwtlet';

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);const view=document.querySelector('#view'),crumb=document.querySelector('#crumb'),toast=document.querySelector('#toast');
const pages={
overview:()=>`<div class="hero"><div class="eyebrow">ALL-IN-ONE AI CREATIVE ECOSYSTEM</div><h1>CREATE<br><em>BEYOND LIMITS.</em></h1><p>One workspace for creative direction, visual production, story development and marketing. Build your idea from first thought to final campaign.</p><button class="primary" data-go="director">Start creating ↗</button><button class="secondary" data-go="storyboard">Open storyboard</button></div><div class="head"><div><h2>Your creative workspace</h2><span class="muted">Four departments. One place to create.</span></div><span class="pill">FOUNDATION PREVIEW</span></div><div class="grid">${[['director','✦','Director','Develop concepts, scripts and production plans.'],['creative','▧','Creative Tools','Image, video, characters, voice, music and editing.'],['storyboard','▤','Storyboard','Organize stories into scenes and shots.'],['marketing','◎','Marketing','Campaigns, ad copy and social content planning.']].map(x=>`<article class="tile" data-go="${x[0]}"><span class="icon">${x[1]}</span><b>${x[2]}</b><p>${x[3]}</p></article>`).join('')}</div><div class="notice"><strong>Honest integration status:</strong> AI providers, login, database, storage and credit billing are not connected yet. Generation is not represented as active until secure real integrations are configured.</div>`,
director:()=>`<div class="eyebrow">DEPARTMENT 01 / DIRECTOR</div><h1>Creative direction starts here.</h1><p class="muted">Turn an idea into a clear creative brief.</p><div class="cols"><div class="panel"><h2>New creative brief</h2><div class="field"><label>PROJECT TITLE</label><input id="title" placeholder="e.g. The Last Light"></div><div class="field"><label>YOUR IDEA</label><textarea id="idea" placeholder="Describe the emotion, audience and outcome..."></textarea></div><div class="field"><label>FORMAT</label><select id="format"><option>Short film</option><option>Vertical micro-drama</option><option>Product advertisement</option><option>Social media campaign</option></select></div><button class="primary" id="saveBrief">Save brief locally</button></div><div class="panel"><h3>Director workflow</h3><p>01 Concept → 02 Script → 03 Scenes → 04 Shots → 05 Production plan</p><div class="notice">AI script generation is not connected. This form saves only in this browser.</div></div></div>`,
creative:()=>`<div class="eyebrow">DEPARTMENT 02 / CREATIVE TOOLS</div><h1>Creative production hub.</h1><p class="muted">Planned tools and provider connections.</p><div class="grid">${[['▧','AI Image'],['▶','AI Video'],['♙','AI Characters'],['◖','AI Voice'],['♫','AI Music'],['✧','Image editing'],['▣','Video editing'],['◇','3D Studio']].map(x=>`<article class="tile"><span class="icon">${x[0]}</span><b>${x[1]}</b><p>Provider connection required</p><span class="pill">Not connected</span></article>`).join('')}</div><div class="notice"><strong>Provider plan:</strong> Higgsfield, idea.ai, OpenArt and Leonardo. Each will only be enabled when an authorized supported connection is available.</div>`,
storyboard:()=>`<div class="eyebrow">DEPARTMENT 03 / STORYBOARD</div><h1>See the story before it moves.</h1><div class="panel"><div class="field"><label>PROJECT NAME</label><input id="project" placeholder="Your project name"></div><div class="field"><label>SCENE DESCRIPTION</label><textarea id="scene" placeholder="Describe what happens in this scene..."></textarea></div><button class="primary" id="addScene">Add scene</button></div><div class="head"><h2>Scene board</h2><span class="pill" id="count">0 SCENES</span></div><div id="scenes" class="grid"><div class="empty">No scenes yet.</div></div>`,
marketing:()=>`<div class="eyebrow">DEPARTMENT 04 / MARKETING</div><h1>Make the message matter.</h1><div class="cols"><div class="panel"><h2>Campaign planner</h2><div class="field"><label>BRAND / PRODUCT</label><input id="brand" placeholder="Brand name"></div><div class="field"><label>TARGET AUDIENCE</label><input id="audience" placeholder="Who do you want to reach?"></div><div class="field"><label>CAMPAIGN OUTCOME</label><textarea id="outcome" placeholder="What should the audience feel or achieve?"></textarea></div><button class="primary" id="saveCampaign">Save campaign brief</button></div><div class="panel"><h3>Marketing toolkit</h3><p>Strategy · Ad copy · UGC scripts · Video ads · Posters · Content calendar · Brand voice · Channel planning</p><div class="notice">AI campaign generation will be enabled after a real provider is connected.</div></div></div>`};
function show(name){view.innerHTML=(pages[name]||pages.overview)();crumb.textContent=name[0].toUpperCase()+name.slice(1);document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('active',b.dataset.page===name));if(name==='storyboard')drawScenes()}
function msg(s){toast.textContent=s;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),2300)}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function drawScenes(){let a=JSON.parse(localStorage.getItem('hazeScenes')||'[]');document.querySelector('#count').textContent=a.length+' SCENES';document.querySelector('#scenes').innerHTML=a.length?a.map((s,i)=>`<article class="tile"><span class="pill">SCENE ${i+1}</span><b>${esc(s.name)}</b><p>${esc(s.desc)}</p></article>`).join(''):'<div class="empty">No scenes yet.</div>'}
document.querySelector('#nav').addEventListener('click',e=>{let b=e.target.closest('[data-page]');if(b)show(b.dataset.page)});
view.addEventListener('click',async e=>{let go=e.target.closest('[data-go]');if(go){show(go.dataset.go);return}if(e.target.id==='saveBrief'){let d={title:title.value,idea:idea.value,format:format.value};if(!d.title||!d.idea)return msg('Add a title and idea first.');localStorage.setItem('hazeBrief',JSON.stringify(d));msg('Brief saved in this browser.')}if(e.target.id==='addScene'){if(!project.value||!scene.value)return msg('Add project name and scene description.');let a=JSON.parse(localStorage.getItem('hazeScenes')||'[]');a.push({name:project.value,desc:scene.value});localStorage.setItem('hazeScenes',JSON.stringify(a));drawScenes();msg('Scene added.')}if(e.target.id==='saveCampaign'){let d={brand:brand.value,audience:audience.value,outcome:outcome.value};if(!d.brand||!d.audience||!d.outcome)return msg('Complete all campaign fields.');localStorage.setItem('hazeCampaign',JSON.stringify(d));msg('Campaign brief saved in this browser.')}});
show('overview');
// HAZE AUTH STATUS
async function checkUserSession() {
  const { data, error } = await supabaseClient.auth.getSession();

  if (error) {
    console.error('Session error:', error.message);
    return;
  }

  console.log(
    data.session
      ? 'HAZE user is logged in'
      : 'HAZE user is not logged in'
  );
}
checkUserSession();
// HAZE LOGIN AND SIGNUP
const authScreen = document.getElementById('auth-screen');
const authEmail = document.getElementById('auth-email');
const authPassword = document.getElementById('auth-password');
const authSubmit = document.getElementById('auth-submit');
const authToggle = document.getElementById('auth-toggle');
const authTitle = document.getElementById('auth-title');
const authMessage = document.getElementById('auth-message');

let isSignup = false;

function showAuthScreen(show) {
  authScreen.style.display = show ? 'flex' : 'none';
}

authToggle.addEventListener('click', () => {
  isSignup = !isSignup;

  authTitle.textContent = isSignup ? 'Create Account' : 'Welcome Back';
  authSubmit.textContent = isSignup ? 'Sign Up' : 'Login';
  authToggle.textContent = isSignup ? 'Back to Login' : 'Create an account';
  authMessage.textContent = '';
});

authSubmit.addEventListener('click', async () => {
  const email = authEmail.value.trim();
  const password = authPassword.value;

  if (!email || !password) {
    authMessage.textContent = 'Please enter your email and password.';
    return;
  }

  authSubmit.disabled = true;
  authMessage.textContent = 'Please wait...';

  try {
    const result = isSignup
      ? await supabaseClient.auth.signUp({ email, password })
      : await supabaseClient.auth.signInWithPassword({ email, password });

    if (result.error) throw result.error;

    if (isSignup && !result.data.session) {
      authMessage.textContent = 'Account created. Please check your email to confirm.';
    } else {
      authMessage.textContent = 'Welcome to HAZE!';
    }
  } catch (error) {
    authMessage.textContent = error.message;
  } finally {
    authSubmit.disabled = false;
  }
});

supabaseClient.auth.onAuthStateChange((event, session) => {
  showAuthScreen(!session);
});

(async function initializeHAZEAuth() {
  const { data, error } = await supabaseClient.auth.getSession();

  if (error) {
    authMessage.textContent = error.message;
    showAuthScreen(true);
    return;
  }

  showAuthScreen(!data.session);
})();
