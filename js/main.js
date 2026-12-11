/*
 * 이 파일의 기능은 모두 같은 길을 지난다.
 *   사용자 이벤트 → setState(상태 변경) → render○○(화면 업데이트)
 * React 의 useState → 다시 그리기와 같은 흐름을 손으로 짠 것이다.
 */

const GITHUB_USER = 'Frost0313z';
const NAV_SCROLL_Y = 60;         // 이만큼 내리면 머리말 배경이 바뀐다
const TOP_BUTTON_SCROLL_Y = 300; // 이만큼 내리면 「맨 위로」가 나온다
const REVEAL_THRESHOLD = 0.2;    // 요소가 20% 보이면 나타난다
const TYPING_MS = 70;
const ALL = '전체';
const NO_LANGUAGE = '문서';       // GitHub 이 언어를 못 찾은 저장소 (문서 · 스킬 모음)

const $ = (selector) => document.querySelector(selector);

// ---------- 상태 ----------
const state = {
  theme: document.documentElement.dataset.theme,
  scene: '',        // 지금 화면 가운데에 있는 장면
  skill: 'game',    // 기술 목록에서 고른 줄
  menuOpen: false,
  projects: { status: 'loading', repos: [], filter: ALL, rateLimited: false },
  form: { errors: {}, sentName: '' },
};

const setState = (changes, render) => {
  Object.assign(state, changes);
  render();
};

// ---------- 점 무대 ----------
// 움직임 줄이기를 켰거나 WebGL 이 없으면 stage 는 null 이고, HTML 의 <img> 가 그대로 보인다
const root = document.documentElement;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const stage = reducedMotion ? null : createStage($('#stage'));
root.classList.toggle('has-stage', Boolean(stage));

const syncInk = () => stage?.setInk(getComputedStyle(root).getPropertyValue('--ink-rgb'));

// ---------- 장면 ----------
const scenes = [...document.querySelectorAll('[data-scene]')];

const sceneAtCenter = () => {
  const middle = window.innerHeight / 2;
  const passed = scenes.filter((scene) => scene.getBoundingClientRect().top <= middle);
  return (passed.at(-1) ?? scenes[0]).dataset.scene;
};

const renderScene = () => {
  const { scene } = state;
  root.dataset.at = scene; // 연락하기에 닿으면 CSS 가 바탕색을 뒤집는다
  syncInk();
  if (scene === 'repos') stage?.dust();
  else if (scene === 'contact') stage?.blaze($('#hearth'));
  else stage?.show($(`[data-scene="${scene}"] .slot img.active`) ?? $(`[data-scene="${scene}"] .slot img`));
};

// ---------- 기술 목록 ----------
const skillList = $('#skill-list');

const renderSkill = () => {
  const { skill } = state;
  skillList.querySelectorAll('[data-skill]').forEach((row) => {
    row.querySelector('button').setAttribute('aria-pressed', row.dataset.skill === skill);
  });
  document.querySelectorAll('#skill-slot img').forEach((image) => {
    image.classList.toggle('active', image.dataset.skill === skill);
  });
  if (state.scene === 'skills') renderScene();
};

// 마우스를 올리거나, 누르거나, 키보드로 옮겨 가면 그 줄의 그림으로 바뀐다
['pointerover', 'click', 'focusin'].forEach((type) => {
  skillList.addEventListener(type, ({ target }) => {
    const { skill } = target.closest('[data-skill]')?.dataset ?? {};
    if (skill && skill !== state.skill) setState({ skill }, renderSkill);
  });
});

// ---------- 첫 화면: 타자 효과와 불 ----------
const typed = $('#typed');
const untyped = $('#untyped');
const dragon = $('#dragon');

const breatheFire = () => {
  if (state.scene === 'hero') stage?.breathe();
};

const typeLine = () => {
  if (reducedMotion) return;
  const line = typed.textContent;
  let count = 0;
  const timer = setInterval(() => {
    count += 1;
    typed.textContent = line.slice(0, count);
    untyped.textContent = line.slice(count); // 안 친 글자도 자리를 차지해 화면이 밀리지 않는다
    if (count < line.length) return;
    clearInterval(timer);
    breatheFire();
  }, TYPING_MS);
};

dragon.disabled = !stage;
dragon.addEventListener('click', breatheFire);

// ---------- 다크 모드 ----------
const themeToggle = $('#theme-toggle');

const renderTheme = () => {
  root.dataset.theme = state.theme;
  syncInk();
  themeToggle.textContent = state.theme === 'dark' ? '낮 모드' : '밤 모드';
};

themeToggle.addEventListener('click', () => {
  setState({ theme: state.theme === 'dark' ? 'light' : 'dark' }, renderTheme);
  localStorage.setItem('theme', state.theme);
  breatheFire();
});

// 직접 고른 적이 없으면 시스템 설정이 바뀔 때 따라간다
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', ({ matches }) => {
  if (localStorage.getItem('theme')) return;
  setState({ theme: matches ? 'dark' : 'light' }, renderTheme);
});

// ---------- 햄버거 메뉴 ----------
const header = $('#site-header');
const nav = $('#site-nav');
const menuToggle = $('#menu-toggle');

const renderMenu = () => {
  const { menuOpen } = state;
  nav.classList.toggle('active', menuOpen);
  menuToggle.classList.toggle('active', menuOpen);
  header.classList.toggle('is-open', menuOpen);
  menuToggle.setAttribute('aria-expanded', menuOpen);
  menuToggle.setAttribute('aria-label', menuOpen ? '메뉴 닫기' : '메뉴 열기');
};

menuToggle.addEventListener('click', () => {
  setState({ menuOpen: !state.menuOpen }, renderMenu);
  if (state.menuOpen) nav.querySelector('a').focus(); // 열면 초점이 첫 메뉴로 간다
});

// Tab 으로 머리말을 벗어나면 닫는다. 열린 메뉴가 본문의 초점을 가리지 않게 한다
header.addEventListener('focusout', ({ relatedTarget }) => {
  if (!state.menuOpen || !relatedTarget || header.contains(relatedTarget)) return;
  setState({ menuOpen: false }, renderMenu);
});

document.addEventListener('keydown', ({ key }) => {
  if (key !== 'Escape' || !state.menuOpen) return;
  setState({ menuOpen: false }, renderMenu);
  menuToggle.focus();
});

// 메뉴를 고르면 닫는다. 부드러운 이동은 CSS 의 scroll-behavior 가 한다
document.querySelectorAll('#site-nav a').forEach((link) => {
  link.addEventListener('click', () => setState({ menuOpen: false }, renderMenu));
});

// ---------- 스크롤 ----------
const scrollTopButton = $('#scroll-top');

const renderScroll = () => {
  header.classList.toggle('is-scrolled', window.scrollY >= NAV_SCROLL_Y);
  scrollTopButton.classList.toggle('is-visible', window.scrollY >= TOP_BUTTON_SCROLL_Y);
  const scene = sceneAtCenter();
  if (scene !== state.scene) setState({ scene }, renderScene);
};

window.addEventListener('scroll', renderScroll, { passive: true });
window.addEventListener('resize', renderScroll);
scrollTopButton.addEventListener('click', () => window.scrollTo({ top: 0 }));

// ---------- 스크롤 애니메이션 ----------
// 구역 전체가 아니라 작은 덩어리를 지켜본다. 구역이 화면보다 훨씬 길면 20% 가 영영 안 보일 수 있다
const revealObserver = new IntersectionObserver((entries) => {
  entries.filter(({ isIntersecting }) => isIntersecting).forEach(({ target }) => {
    target.classList.remove('is-waiting');
    revealObserver.unobserve(target);
  });
}, { threshold: REVEAL_THRESHOLD });

const observeReveal = (elements) => {
  elements.forEach((element) => {
    element.classList.add('is-waiting');
    revealObserver.observe(element);
  });
};

// ---------- 프로젝트 (GitHub API) ----------
const filterBox = $('#project-filters');
const statusBox = $('#project-status');
const projectList = $('#project-list');

// API 가 준 글자를 innerHTML 에 넣기 전에, 태그로 읽히지 않게 바꾼다
const escapeHtml = (text) => {
  const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  return String(text).replace(/[&<>"']/g, (char) => entities[char]);
};

const languageOf = ({ language }) => language ?? NO_LANGUAGE;

const projectCard = (repo) => {
  const { name, html_url: url, description, homepage, stargazers_count: stars, pushed_at: pushedAt } = repo;
  const date = new Date(pushedAt).toLocaleDateString('ko-KR', { year: 'numeric', month: 'long' });
  const site = /^https?:\/\//.test(homepage ?? '')
    ? `<a href="${escapeHtml(homepage)}" target="_blank" rel="noopener" aria-label="${escapeHtml(name)} 사이트 열기">사이트 열기</a>`
    : '';
  return `
    <article class="project-card reveal">
      <h3><a href="${escapeHtml(url)}" target="_blank" rel="noopener">${escapeHtml(name)}</a></h3>
      <p class="project-desc">${escapeHtml(description ?? '아직 설명을 적지 않은 저장소입니다.')}</p>
      <p class="project-meta">
        <span>${escapeHtml(languageOf(repo))}</span>
        <span>별 ${stars}개</span>
        <span>${date}</span>
        ${site}
      </p>
    </article>`;
};

const filterButton = (language) => `
  <button class="filter" type="button" data-language="${escapeHtml(language)}"
    aria-pressed="${language === state.projects.filter}">${escapeHtml(language)}</button>`;

const statusView = {
  loading: () => '<p class="loading"><span class="spinner"></span>로딩 중...</p>',
  error: ({ rateLimited }) => `
    <p><strong>프로젝트를 불러올 수 없습니다.</strong></p>
    <p>${rateLimited
      ? 'GitHub이 한 시간에 받아 주는 요청 수를 넘었습니다. 잠시 뒤에 다시 시도해 주세요.'
      : '인터넷 연결을 확인하고 다시 시도해 주세요.'}</p>
    <button class="button" type="button" data-action="retry">다시 시도</button>`,
  empty: () => '<p>표시할 프로젝트가 없습니다.</p>',
  success: () => '',
};

const renderProjects = () => {
  const { status, repos, filter } = state.projects;
  const languages = [ALL, ...new Set(repos.map(languageOf))];
  const visible = repos.filter((repo) => filter === ALL || languageOf(repo) === filter);

  statusBox.innerHTML = statusView[status](state.projects);
  filterBox.innerHTML = status === 'success' ? languages.map(filterButton).join('') : '';
  projectList.innerHTML = visible.map(projectCard).join('');
  observeReveal(projectList.querySelectorAll('.reveal'));
};

const setProjects = (changes) =>
  setState({ projects: { ...state.projects, ...changes } }, renderProjects);

const loadProjects = async () => {
  setProjects({ status: 'loading', repos: [], filter: ALL });
  try {
    const response = await fetch(`https://api.github.com/users/${GITHUB_USER}/repos?sort=pushed&per_page=100`);
    if (!response.ok) {
      setProjects({ status: 'error', rateLimited: [403, 429].includes(response.status) });
      return;
    }
    const repos = (await response.json()).filter(({ fork }) => !fork); // 남의 저장소를 복사한 것은 뺀다
    setProjects({ status: repos.length ? 'success' : 'empty', repos });
  } catch (error) {
    console.error('GitHub API 호출 실패:', error);
    setProjects({ status: 'error', repos: [], rateLimited: false });
  }
};

// 단추는 그릴 때마다 새로 생기므로, 사라지지 않는 부모에 이벤트를 건다
statusBox.addEventListener('click', ({ target }) => {
  if (target.dataset.action === 'retry') loadProjects();
});

filterBox.addEventListener('click', ({ target }) => {
  const { language } = target.dataset;
  if (!language) return;
  setProjects({ filter: language });
  filterBox.querySelector('[aria-pressed="true"]').focus(); // 다시 그리며 잃은 초점을 돌려놓는다
});

// ---------- 연락 폼 ----------
const form = $('#contact-form');
const formSuccess = $('#form-success');

const validators = {
  name: (value) => (value ? '' : '이름을 입력해 주세요.'),
  email: (value) => {
    if (!value) return '이메일을 입력해 주세요.';
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? '' : 'name@example.com 형식으로 입력해 주세요.';
  },
  message: (value) => (value ? '' : '메시지를 입력해 주세요.'),
};
const fields = Object.keys(validators);

const validate = (field) => validators[field](form.elements[field].value.trim());

const renderForm = () => {
  const { errors, sentName } = state.form;
  fields.forEach((field) => {
    const error = errors[field] ?? '';
    $(`#${field}-error`).textContent = error;
    form.elements[field].setAttribute('aria-invalid', Boolean(error));
  });
  // ponytail: 아직 실제로 보내지 않는다. Formspree 주소가 생기면 submit 에서 fetch 로 보낸다
  formSuccess.textContent = sentName
    ? `${sentName}님, 빠짐없이 잘 적으셨습니다. 다만 이 폼은 아직 메일로 이어지지 않으니, 실제 연락은 LinkedIn으로 부탁드립니다.`
    : '';
};

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const errors = Object.fromEntries(fields.map((field) => [field, validate(field)]));
  const firstInvalid = fields.find((field) => errors[field]);
  const sentName = firstInvalid ? '' : form.elements.name.value.trim();

  setState({ form: { errors, sentName } }, renderForm);
  if (firstInvalid) form.elements[firstInvalid].focus();
  else form.reset();
});

// 한 번 지적한 칸은 고치는 동안 바로바로 다시 검사한다
form.addEventListener('input', ({ target: { name } }) => {
  const { errors } = state.form;
  const nextErrors = errors[name] ? { ...errors, [name]: validate(name) } : errors;
  setState({ form: { errors: nextErrors, sentName: '' } }, renderForm);
});

// ---------- 시작 ----------
renderTheme();
renderScroll();
observeReveal(document.querySelectorAll('.reveal'));
typeLine();
loadProjects();
stage?.prepare(document.querySelectorAll('.slot img'));
