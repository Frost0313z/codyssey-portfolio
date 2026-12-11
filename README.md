# 🐲 Drako_Dev 포트폴리오

**점 7만 개로 된 드래곤이 불을 뿜으며 맞아 주는 자기소개 사이트.** 스크롤하면 점들이 흩어졌다가 다음 장면의 그림으로 다시 모입니다. 외부 라이브러리 없이 HTML · CSS · JavaScript만으로 만들었습니다.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6)
![JavaScript ES6+](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?logo=javascript&logoColor=black)
![외부 라이브러리 0개](https://img.shields.io/badge/%EC%99%B8%EB%B6%80%20%EB%9D%BC%EC%9D%B4%EB%B8%8C%EB%9F%AC%EB%A6%AC-0%EA%B0%9C-2F6136)
![GitHub REST API 인증 없이](https://img.shields.io/badge/GitHub%20REST%20API-%EC%9D%B8%EC%A6%9D%20%EC%97%86%EC%9D%B4-181717?logo=github)
![GitHub Pages 배포 중](https://img.shields.io/badge/GitHub%20Pages-%EB%B0%B0%ED%8F%AC%20%EC%A4%91-B8431C)

- **배포 주소:** https://frost0313z.github.io/codyssey-portfolio/
- **저장소:** https://github.com/Frost0313z/codyssey-portfolio

![데스크톱 첫 화면. 점으로 된 초록 드래곤이 인사말 아래로 불을 뿜는다](images/screenshots/desktop.png)

| | |
|---|---|
| 🔥 **점 무대** | 스크롤 · 커서 · 클릭에 점들이 반응하고, 장면마다 다른 그림으로 모입니다 |
| 🌙 **다크 모드** | 한 번 고르면 새로고침해도 남고, 고른 적이 없으면 시스템 설정을 따릅니다 |
| 📦 **GitHub 연동** | 내 저장소를 실시간으로 불러와 카드로 그리고, 언어별로 거릅니다 |
| 📱 **반응형** | 휴대폰 1열 · 태블릿 2열 · 데스크톱 3열로 카드가 알아서 놓입니다 |

코디세이 웹 기초 미션 「나를 소개하는 웹페이지 처음부터 만들기」의 결과물입니다.

---

## 목차

1. [화면](#화면)
2. [실행 방법](#실행-방법)
3. [과제 목표 6개에 답하기](#과제-목표-6개에-답하기) ← 설명할 때 여기부터
4. [모바일 퍼스트로 작성한 이유](#모바일-퍼스트로-작성한-이유)
5. [요구사항 점검표](#요구사항-점검표)
6. [더 깊이 보기](#더-깊이-보기)
7. [알아둘 것](#알아둘-것)

## 화면

### 다크 모드

![다크 모드 대표 작업 장면. 짙은 초록 바탕에 점으로 그린 260 허들이 보인다](images/screenshots/dark.png)

### 마지막 장면 — 바탕이 뒤집히고 점들이 불길이 된다

![연락하기 장면. 주황 바탕 아래에 점으로 된 불길이 깔려 있다](images/screenshots/contact.png)

### 태블릿 (768px) — GitHub API로 그린 프로젝트 카드

![태블릿 저장소 목록. 언어 필터와 두 줄로 놓인 카드](images/screenshots/tablet-projects.png)

### 모바일 (390px)

![모바일 첫 화면. 메뉴가 햄버거 버튼으로 접혀 있다](images/screenshots/mobile.png)

## 실행 방법

보기만 하려면 [배포 주소](https://frost0313z.github.io/codyssey-portfolio/)를 열면 됩니다. 내 컴퓨터에서 돌리려면 다음 순서로 합니다.

```
git clone https://github.com/Frost0313z/codyssey-portfolio.git
cd codyssey-portfolio
code .
```

1. VS Code가 열리면 추천 확장으로 뜨는 **Live Server**를 설치합니다.
2. `index.html`을 오른쪽 클릭하고 **Open with Live Server**를 누릅니다.
3. 파일을 저장할 때마다 브라우저가 알아서 새로고침됩니다.

### 폴더 구조

```
index.html              메인 페이지
css/style.css           스타일 (라이트 · 다크 색은 맨 위 변수에 모여 있다)
js/main.js              동작 (상태 → 렌더링). 과제 목표의 예시는 모두 여기 있다
js/stage.js             점 무대 (그림을 점으로 바꾸고 움직인다)
images/                 프로필, 드래곤, 장면 도트(scene-*.png), 파비콘
images/screenshots/     이 문서에 쓰는 화면
.vscode/extensions.json Live Server 추천
```

### 사용 기술

| 구분 | 사용한 것 |
|---|---|
| 구조 | HTML5 시맨틱 태그 (`header` `nav` `main` `section` `article` `footer`) |
| 모양 | CSS 변수, Flexbox(머리말), Grid(프로젝트 카드), 모바일 퍼스트 미디어 쿼리 |
| 동작 | JavaScript ES6+, `fetch` · `async/await`, Intersection Observer, localStorage |
| 연출 | WebGL 캔버스 (브라우저 기본 기능. 라이브러리 없음) |
| 데이터 | GitHub REST API `GET /users/Frost0313z/repos` (인증 없음) |
| 글꼴 | Google Fonts — Gasoek One, IBM Plex Sans KR |
| 배포 | GitHub Pages |

---

## 과제 목표 6개에 답하기

목표마다 **한 줄 답 → 이 사이트의 예 → 눈으로 보여 주기 → 예상 질문** 순서로 적었습니다. 코드 조각은 이 저장소에서 그대로 가져왔고, 설명 주석만 덧붙였습니다.

| 목표 | 한 줄 답 |
|---|---|
| [1. 시맨틱 태그](#1-시맨틱-태그를-고른-이유) | 태그 이름만으로 그 부분이 무엇인지 알 수 있게 하려고 쓴다 |
| [2. Flexbox와 Grid](#2-flexbox와-grid를-고른-이유) | 한 줄로 세우면 Flexbox, 칸을 정해 채우면 Grid |
| [3. DOM과 이벤트](#3-dom을-고르고-이벤트를-연결하는-흐름) | 고르고(`querySelector`) → 듣고(`addEventListener`) → 바꾼다 |
| [4. ES6+ 문법](#4-화살표-함수와-구조분해와-배열-메서드) | 데이터를 화면 조각으로 바꾸는 과정을 짧고 안전하게 쓰려고 쓴다 |
| [5. 비동기](#5-fetch와-asyncawait로-데이터를-가져오는-흐름) | 기다리는 동안 · 성공 · 실패 · 비었을 때를 모두 화면으로 보여 준다 |
| [6. 상태와 렌더링](#6-이벤트와-상태와-화면이-이어지는-흐름) | 화면을 직접 고치지 않고 상태를 바꾼 뒤, 상태를 보고 다시 그린다 |

### 1. 시맨틱 태그를 고른 이유

> **한 줄 답:** 시맨틱 태그는 "이 부분이 무엇인지"를 이름으로 말해 주는 태그입니다. `div`는 상자일 뿐이지만 `nav`는 "여기가 메뉴"라고 알려 줍니다.

그래서 사람은 코드를 빨리 읽고, 검색 엔진은 중요한 부분을 찾고, 스크린 리더(화면을 읽어 주는 프로그램) 사용자는 구역 단위로 건너뛸 수 있습니다.

**구조를 정한 기준:** 뜻이 있는 부분에는 그 뜻의 태그를, 배치만 하려는 묶음에는 `div`를 썼습니다.

```
body
├─ header            머리말
│  └─ nav            주요 메뉴
├─ main              이 페이지의 본문
│  ├─ section #hero       인사말
│  ├─ section #about      소개
│  ├─ section #skills     기술
│  ├─ section #projects   프로젝트
│  │  ├─ article × 3      대표 작업
│  │  └─ article × N      GitHub 저장소 카드 (JavaScript가 만든다)
│  └─ section #contact    연락하기 (form)
└─ footer            저작권 · 링크
```

| 태그 | 쓴 곳 | 고른 이유 |
|---|---|---|
| `header` | 로고 · 메뉴 · 테마 버튼 | 모든 구역에 공통인 머리말이라 본문(`main`) 밖에 둠 |
| `nav` | 머리말의 메뉴 | 사이트 안을 이동하는 주요 링크 묶음. 꼬리말 링크는 같은 메뉴의 반복이라 `nav`로 또 묶지 않고 `ul`만 씀 |
| `main` | Hero부터 Contact까지 | 이 페이지에만 있는 본문. 한 번만 쓰고, 「본문으로 건너뛰기」 링크의 도착점으로 삼음 |
| `section` | Hero · 소개 · 기술 · 프로젝트 · 연락하기 | 주제가 바뀌는 단위. 저마다 제목이 있고 `aria-labelledby`로 그 제목을 구역의 이름으로 연결함 |
| `article` | 대표 작업 3개, GitHub 저장소 카드 | 하나만 떼어 다른 곳에 옮겨도 뜻이 통하는 독립된 내용 |
| `footer` | 저작권 · 링크 | 본문이 끝난 뒤의 사이트 정보 |
| `ul` · `li` | 메뉴, 기술 목록, 기술 이름표, 연락처 | 같은 종류가 나란히 있는 목록이라는 뜻을 그대로 전함 |
| `button` · `a` | 테마 · 메뉴 · 필터 / 이동 링크 | 화면을 **바꾸면** `button`, 다른 곳으로 **가면** `a`. 둘 다 키보드로 바로 쓸 수 있음 |
| `div` | `container` · `split` · `slot` | 폭과 배치를 잡는 상자일 뿐 뜻이 없음 |

제목은 `h1`(이름) → `h2`(구역) → `h3`(작업 · 카드) 순서로 내려가고 단계를 건너뛰지 않습니다.

**눈으로 보여 주기:** 첫 화면에서 Tab을 한 번 누르면 「본문으로 건너뛰기」가 나타납니다. `main`이 있어서 만들 수 있는 링크입니다.

**예상 질문**

- **`section`과 `article`은 뭐가 다른가요?** `section`은 이 페이지 안에서 주제를 나눈 것이고, `article`은 떼어 내도 혼자 뜻이 통하는 것입니다. 저장소 카드는 한 장만 잘라 보내도 이해되므로 `article`입니다.
- **`div`를 쓰면 틀린 건가요?** 아닙니다. 가운데 정렬이나 폭 제한처럼 뜻이 없는 상자에는 `div`가 맞습니다.

### 2. Flexbox와 Grid를 고른 이유

> **한 줄 답:** 한 줄로 세우고 남는 공간을 나누면 **Flexbox**(1차원), 가로세로 칸을 먼저 정하고 채우면 **Grid**(2차원)입니다.

| | Flexbox | Grid |
|---|---|---|
| 생각하는 방향 | 가로 **또는** 세로 한 방향 | 가로와 세로 **함께** |
| 크기를 정하는 쪽 | 안에 든 내용 | 부모가 정한 칸 |
| 잘 맞는 곳 | 메뉴, 버튼 묶음, 이름표 | 카드 목록, 글 + 그림 배치 |

이 사이트에서는 이렇게 골랐습니다.

| 쓴 곳 | 선택 | 이유 |
|---|---|---|
| 머리말 | Flexbox | 로고 · 메뉴 · 버튼이 가로 한 줄. 로고에 `margin-right: auto`를 주면 나머지가 오른쪽 끝으로 밀리고, `align-items: center`로 글자 크기가 달라도 세로 가운데가 맞음 |
| 기술 이름표 · 언어 필터 · 꼬리말 | Flexbox + `flex-wrap` | 항목마다 너비가 다름. 글자 길이만큼만 차지하고, 자리가 모자라면 다음 줄로 넘어감 |
| 프로젝트 카드 **안쪽** | Flexbox (세로) | 설명 길이가 달라도 `margin-top: auto`로 언어 · 별 · 날짜 줄이 카드 맨 아래에 맞음 |
| 프로젝트 카드 **목록** | Grid + `auto-fit` · `minmax` | 가로와 세로 줄이 함께 맞아야 함. Flexbox로 줄바꿈하면 마지막 줄의 카드만 넓어지기 쉬움 |
| 글 + 그림 장면 | Grid | 글과 그림의 폭 비율(기본 1.15 : 1)을 부모 한 곳에서 정함. 좌우를 바꾼 장면도 비율과 순서만 바꾸면 됨 |
| 문의 폼 | Grid | 이름 · 이메일은 나란히, 메시지는 `grid-column: 1 / -1`로 두 칸을 모두 차지 |

카드 목록은 미디어 쿼리 없이 열 수가 정해집니다.

```css
grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr));
```

| 조각 | 뜻 |
|---|---|
| `repeat(auto-fit, …)` | 들어가는 만큼 열을 만든다 |
| `minmax(…, 1fr)` | 최소 폭은 지키고, 남는 자리는 똑같이 나눈다 |
| `min(100%, 18rem)` | 화면이 18rem보다 좁으면 화면 폭에 맞춘다(카드가 넘치지 않는다) |

**눈으로 보여 주기:** 프로젝트 구역에서 브라우저 폭을 천천히 줄이면 카드가 3열 → 2열 → 1열로 바뀝니다.

**예상 질문**

- **둘을 같이 써도 되나요?** 네. 카드 목록은 Grid, 카드 한 장의 안쪽은 Flexbox입니다. 바깥은 칸을 나누는 일이고 안쪽은 한 줄로 쌓는 일이라 그렇습니다.
- **`auto-fit`과 `auto-fill`은 뭐가 다른가요?** 카드가 적을 때 다릅니다. `auto-fit`은 빈 열을 접어 카드가 그 자리를 쓰고, `auto-fill`은 빈 열을 남겨 둡니다.

### 3. DOM을 고르고 이벤트를 연결하는 흐름

> **한 줄 답:** DOM은 브라우저가 HTML을 읽어 만든 요소 나무입니다. `querySelector`로 요소를 **고르고**, `addEventListener`로 사용자의 행동을 **듣고**, 그때 요소를 **바꿉니다**.

햄버거 메뉴가 열리는 과정입니다.

```js
// ① 고른다 ($ 는 document.querySelector 를 줄여 부르는 이름)
const nav = $('#site-nav');
const menuToggle = $('#menu-toggle');

// ② 듣는다: 누르면 상태를 반대로 뒤집는다
menuToggle.addEventListener('click', () => setState({ menuOpen: !state.menuOpen }, renderMenu));

// ③ 바꾼다: renderMenu 안에서 클래스를 붙이거나 뗀다
nav.classList.toggle('active', menuOpen);
```

CSS에는 `.site-nav.active { display: block; }`이 있어서, 클래스 하나로 메뉴가 나타나고 사라집니다.

| 하는 일 | 쓴 것 | 이 사이트의 예 |
|---|---|---|
| 하나 고르기 | `querySelector` | 테마 버튼, 폼 |
| 여러 개 고르기 | `querySelectorAll` + `forEach` | 메뉴 링크 전부, 나타나는 요소 전부 |
| 글자만 바꾸기 | `textContent` | 버튼 글자, 폼 에러 문장. 태그로 읽히지 않아 안전함 |
| HTML 조각 넣기 | `innerHTML` | 프로젝트 카드. 바깥에서 온 글자는 `escapeHtml`을 거침 |
| 클래스 붙이기 · 떼기 · 뒤집기 | `classList.add` · `remove` · `toggle` | 스크롤 애니메이션 준비 · 시작, 메뉴 열기 |

**다룬 이벤트:** `click`(버튼), `submit`(폼 보내기), `scroll`(머리말 · 장면), `input`(폼 고치기), `keydown`(Esc로 메뉴 닫기), `pointerover` · `focusin`(기술 목록).

**눈으로 보여 주기:** 창을 휴대폰 폭으로 줄이고 개발자 도구 Elements 탭에서 `site-nav`를 펼쳐 둔 채 햄버거를 누르면, `active` 클래스가 붙었다 떨어지는 것이 보입니다.

**예상 질문**

- **왜 `onclick`을 안 쓰나요?** HTML에 동작이 섞이지 않게 하려는 것입니다. `addEventListener`는 한 요소에 여러 동작을 붙일 수도 있습니다.
- **왜 `defer`를 붙였나요?** HTML을 다 읽은 뒤에 실행되게 하려는 것입니다. 먼저 실행되면 아직 없는 요소를 찾다가 `null`을 받습니다.
- **`event.preventDefault()`는 왜 썼나요?** 폼은 원래 보내기를 누르면 페이지를 새로 엽니다. 그 기본 동작을 막아야 검사 결과를 같은 화면에 보여 줄 수 있습니다.
- **새로 생긴 버튼의 이벤트는 어떻게 하나요?** 부모에 걸어 둡니다. 아래 [이벤트 위임](#이벤트-위임)에 적었습니다.

### 4. 화살표 함수와 구조분해와 배열 메서드

> **한 줄 답:** GitHub이 준 **데이터 배열**을 화면에 보일 **HTML 조각**으로 바꾸는 과정을 짧고 실수 없이 쓰기 위해서입니다.

카드 목록을 그리는 두 줄에 거의 다 들어 있습니다.

```js
const visible = repos.filter((repo) => filter === ALL || languageOf(repo) === filter);
projectList.innerHTML = visible.map(projectCard).join('');
```

저장소 22개 → `filter`로 고른 언어만 남김 → `map`으로 하나씩 카드 HTML로 바꿈 → `join`으로 한 덩어리로 이어 붙임.

| 배열 메서드 | 하는 일 | 돌려주는 것 | 이 사이트의 예 |
|---|---|---|---|
| `map` | 하나씩 **바꾼다** | 길이가 같은 새 배열 | 저장소 → 카드, 언어 → 필터 버튼 |
| `filter` | 조건에 맞는 것만 **남긴다** | 짧아질 수 있는 새 배열 | 고른 언어만, fork 빼기 |
| `forEach` | 하나씩 **실행만 한다** | 없음 | 폼 칸마다 에러 쓰기, 요소마다 이벤트 걸기 |

| 문법 | 왜 쓰나 | 이 사이트의 예 |
|---|---|---|
| 화살표 함수 | 배열 메서드에 넘기는 작은 함수를 한 줄로 쓰고, `return`을 줄임 | `(repo) => languageOf(repo) === filter` |
| 구조분해 할당 | 객체에서 쓸 값만 꺼내고 이름도 바꿈. `repo.`를 반복하지 않음 | `const { name, html_url: url, description } = repo` 모양 (`projectCard`) |
| 템플릿 리터럴 | 여러 줄 HTML 사이에 값을 `${}`로 끼움. 따옴표와 `+`가 사라짐 | `projectCard`, `filterButton` |
| `const` · `let` | 다시 넣지 않을 값은 `const`, 나중에 바뀌는 값만 `let`. `var`는 0개 | 타자 효과의 `let count = 0` |
| 전개 `...` | 원래 객체를 고치지 않고 일부만 바꾼 새 객체를 만듦 | `{ ...state.projects, ...changes }` |
| `??` | 값이 `null`일 때만 대신할 값을 씀 | `language ?? NO_LANGUAGE` |

**눈으로 보여 주기:** 프로젝트 구역에서 「Python」 같은 언어 버튼을 누르면 `filter`가, 카드가 다시 나타나면 `map`이 일한 것입니다.

**예상 질문**

- **`map`과 `forEach`는 언제 나누나요?** 결과 배열이 필요하면 `map`, 일만 시키면 `forEach`입니다.
- **`for` 문으로도 되지 않나요?** 됩니다. 다만 빈 배열을 만들고 하나씩 넣는 코드가 사라져, "무엇을 하는지"가 이름으로 바로 보입니다.

### 5. fetch와 async/await로 데이터를 가져오는 흐름

> **한 줄 답:** `fetch`는 서버에 요청을 보내고, `await`는 응답이 올 때까지 **이 함수만** 기다리게 합니다. 기다리는 동안에도 페이지는 멈추지 않습니다. 결과는 네 가지 상태 중 하나로 정리해 화면에 보여 줍니다.

```js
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
```

| 상태 | 언제 | 화면 | 직접 보는 방법 |
|---|---|---|---|
| `loading` | 요청을 보낸 직후 | 도는 스피너와 「로딩 중...」 | 개발자 도구 Network 탭에서 속도를 Slow 3G로 바꾸고 새로고침 |
| `success` | 응답에 저장소가 있음 | 언어 필터와 카드 | 그냥 열기 |
| `empty` | 응답은 왔는데 0개 | 「표시할 프로젝트가 없습니다.」 | `js/main.js`의 `GITHUB_USER`를 저장소가 없는 아이디로 잠깐 바꾸기 |
| `error` | 403 같은 거절, 또는 인터넷 끊김 | 「프로젝트를 불러올 수 없습니다.」와 이유, 「다시 시도」 버튼 | Network 탭에서 `repos?sort=…` 요청을 오른쪽 클릭 → Block request URL → 새로고침 |

GitHub API는 인증 없이 **한 시간에 60번**까지만 부를 수 있습니다. 넘으면 403이 오고, 화면에는 요청 수를 넘었다는 안내가 나옵니다. 인터넷이 끊긴 때에는 연결을 확인하라는 다른 문구가 나옵니다.

**예상 질문**

- **`try/catch`가 있는데 왜 `response.ok`를 또 보나요?** `fetch`는 인터넷이 끊긴 때처럼 **요청 자체가 실패했을 때만** 에러를 던집니다. 403이나 404는 "응답이 온 것"이라 `catch`로 가지 않으므로 직접 확인해야 합니다.
- **`await`가 두 번인 이유는요?** 응답의 앞부분(성공 여부)이 먼저 오고, 본문을 다 받아 객체로 바꾸는 데 한 번 더 기다려야 하기 때문입니다.
- **빈 상태는 왜 따로 두나요?** 아무것도 안 보이면 고장인지 원래 없는 것인지 알 수 없습니다.

### 6. 이벤트와 상태와 화면이 이어지는 흐름

> **한 줄 답:** 이벤트가 화면을 직접 고치지 않습니다. 이벤트는 **상태(기억해 둔 값)**만 바꾸고, `render` 함수가 **상태를 보고** 화면을 그립니다.

```mermaid
flowchart LR
  A["이벤트: 클릭 · 입력 · 스크롤"] --> B["setState: 상태를 바꾼다"]
  B --> C[("state: 기억해 둔 값")]
  C --> D["render: 상태를 읽어 그린다"]
  D --> E["바뀐 화면"]
  E -.->|다시 조작| A
```

이 길을 만드는 코드는 네 줄입니다.

```js
const setState = (changes, render) => {
  Object.assign(state, changes);
  render();
};
```

다크 모드로 따라가 보면 이렇습니다.

| 순서 | 일어나는 일 | 코드 |
|---|---|---|
| ① 이벤트 | 「밤 모드」를 누름 | `themeToggle.addEventListener('click', …)` |
| ② 상태 | `theme`이 `light`에서 `dark`로 바뀜 | `setState({ theme: … }, renderTheme)` |
| ③ 렌더링 | `html` 태그의 `data-theme`과 버튼 글자를 바꿈 | `root.dataset.theme = state.theme` |
| ④ 화면 | CSS 변수의 값이 바뀌어 전체 색이 바뀜 | `[data-theme="dark"]` |
| ⑤ 저장 | 다음에 열 때를 위해 남김 | `localStorage.setItem('theme', state.theme)` |

과제는 이런 흐름을 3개 이상 요구했고, 이 사이트에는 7개가 있습니다.

| 이벤트 | 바뀌는 상태 | 그리는 함수 | 화면 변화 |
|---|---|---|---|
| 밤 / 낮 모드 클릭 | `theme` | `renderTheme` | 색 전체, 버튼 글자 |
| 스크롤 | `scene` | `renderScene` | 점들이 그 장면의 그림으로 모임, 마지막 장면의 바탕색 |
| 기술 목록에 마우스 · 클릭 · 키보드 | `skill` | `renderSkill` | 고른 줄의 색, 점 그림 |
| 햄버거 버튼 · 메뉴 클릭 · Esc | `menuOpen` | `renderMenu` | 모바일 메뉴 열림 · 닫힘 |
| API 호출 · 다시 시도 | `projects.status` | `renderProjects` | 로딩 · 성공 · 에러 · 빈 화면 |
| 언어 버튼 클릭 | `projects.filter` | `renderProjects` | 카드 목록 |
| 폼 입력 · 제출 | `form.errors` · `form.sentName` | `renderForm` | 칸 아래 에러, 성공 메시지 |

머리말 배경과 「맨 위로」 버튼은 브라우저가 이미 `window.scrollY`로 값을 들고 있어서 `state`에 따로 복사하지 않고 `renderScroll`이 바로 읽습니다.

**React로 가면 이렇게 이어집니다.**

| 이 사이트 | React |
|---|---|
| `state` 객체 | `useState`로 만든 값 |
| `setState(바뀐 값, 그릴 함수)` | `setTheme(새 값)`. 그릴 함수는 React가 알아서 부름 |
| `renderProjects`, `projectCard` | 컴포넌트 |
| `addEventListener('click', …)` | `onClick={…}` |
| 카드 목록을 `innerHTML`로 통째로 다시 씀 | 앞뒤를 비교해 바뀐 부분만 고침 |

**눈으로 보여 주기:** 개발자 도구 Console 탭에 `state`를 치고, 「밤 모드」를 누른 뒤 다시 치면 `theme`이 바뀌어 있습니다.

**예상 질문**

- **왜 클릭했을 때 화면을 바로 안 고치나요?** 같은 값을 여러 곳에서 바꾸기 때문입니다. 메뉴는 햄버거 · 메뉴 링크 · Esc 세 군데에서 닫히는데, 모두 `menuOpen`만 바꾸면 그리는 코드는 `renderMenu` 하나로 끝납니다.
- **새로고침해도 다크 모드가 남는 이유는요?** 상태는 새로고침하면 사라지지만 `localStorage`는 브라우저에 남습니다. 다시 열 때 그 값을 먼저 읽습니다.

---

## 모바일 퍼스트로 작성한 이유

> **한 줄 답:** 가장 단순한 휴대폰 화면을 기본으로 두고 넓어질 때 더하기만 하면, 되돌리는 코드가 줄고 느린 기기가 할 일도 적어집니다.

`css/style.css`의 기본 규칙은 모두 **휴대폰 화면용**이고, 화면이 넓어질 때만 `@media (min-width: …)`로 배치를 더합니다. 화면 폭에 `max-width` 조건은 쓰지 않았습니다.

- **단순한 것에서 시작합니다(점진적 확장).** 휴대폰의 기본은 위에서 아래로 쌓는 한 줄입니다. 넓은 화면의 다단 배치를 먼저 짜면 휴대폰에서 그것을 하나씩 되돌리는 규칙이 필요하지만, 반대로 하면 더하기만 하면 됩니다.
- **느린 기기가 할 일이 적습니다(성능).** 휴대폰에는 다단 배치와 화면 고정(sticky) 규칙이 적용되지 않습니다. 점 무대도 같은 생각으로, 폭이 768px보다 좁으면 그림을 이루는 점을 7만 개 대신 3만 개만 씁니다. CSS 파일은 하나라서 내려받는 크기는 어느 화면이든 같습니다.
- **읽는 순서가 먼저 정해집니다.** 한 열에서는 HTML에 적은 순서가 곧 읽는 순서입니다. 그 순서가 자연스러우면 넓은 화면에서는 옆으로 펼치기만 하면 됩니다.

### 브레이크포인트마다 바뀌는 것

768px과 1024px은 과제가 정한 값입니다. 그 폭에서 무엇을 바꿀지는 **늘어난 자리로 무엇이 좋아지는가**를 보고 정했습니다.

| 폭 | 바뀌는 배치 | 이유 |
|---|---|---|
| 기본 (768px 미만) | 햄버거 메뉴, 모든 장면이 한 열, 그림이 글 위 | 메뉴를 펼치면 머리말에 497px이 필요한데 390px 화면의 자리는 350px뿐임(잰 값). 그림을 먼저 보여 주고 글을 읽게 함 |
| 768px 이상 | 메뉴를 펼침, 글과 그림을 두 열로, 연락처와 폼을 나란히 | 글 옆에 그림을 놓아도 글 한 줄이 너무 짧아지지 않음 |
| 1024px 이상 | 드래곤을 인사말 옆에 배치, 기술 이름과 설명을 두 열로, 대표 작업이 화면에 잠깐 고정 | 한 장면이 한 화면을 채울 만큼 넓어 스크롤 연출이 어울림 |
| 1024px 이상 + 높이 860px 이상 | 드래곤을 1.5배로 키움 | 세로가 넉넉할 때만 키움. 높이 700px인 화면에서 키우면 드래곤 혼자 화면 높이의 60%(420px)를 차지함 |

아래는 크롬에서 화면 폭을 바꿔 가며 잰 열 수입니다(2026-12-11, 저장소 22개). 네 폭 모두 가로 스크롤은 생기지 않았습니다.

| 화면 폭 | 메뉴 | 글 + 그림 | 프로젝트 카드 |
|---|---|---|---|
| 390px | 햄버거 | 1열 | 1열 |
| 768px | 펼침 | 2열 | 2열 |
| 1024px | 펼침 | 2열 | 3열 |
| 1440px | 펼침 | 2열 | 3열 |

---

## 요구사항 점검표

과제의 기능 요구사항이 코드 어디에 있는지 적었습니다.

### HTML · CSS

| 요구사항 | 있는 곳 |
|---|---|
| 시맨틱 태그, 섹션 6개, 앵커 메뉴 | `index.html` — Hero · About · Skills · Projects · Contact · Footer |
| 이미지 `alt` | 모든 그림에 설명이 있음. 드래곤 버튼의 그림만 비워 둠(버튼의 `aria-label`이 대신 읽힘) |
| `label`과 입력 칸 연결 | `for="name"` ↔ `id="name"`처럼 세 칸 모두 |
| CSS 변수, 다크 모드 변수 | `:root`, `[data-theme="dark"]` |
| 머리말 Flexbox, 카드 Grid | `.header-inner`, `.project-grid` |
| 모바일 퍼스트, 768px · 1024px | `@media (min-width: 768px)`, `@media (min-width: 1024px)` |
| hover + transition, box-shadow | `.button`, `.project-card` |

### 인터랙션과 기준값

| 요구사항 | 기준값 | 있는 곳 |
|---|---|---|
| 햄버거 메뉴 | 768px 미만 | `renderMenu` |
| 부드러운 스크롤 | — | CSS `scroll-behavior: smooth` |
| 「맨 위로」 버튼 | 스크롤 **300px** 이상 | `TOP_BUTTON_SCROLL_Y` |
| 머리말 배경 변경 | 스크롤 **60px** 이상 | `NAV_SCROLL_Y` |
| 다크 모드 저장 | — | `renderTheme`, `localStorage` |
| 스크롤 애니메이션 | 임계값 **0.2** | `REVEAL_THRESHOLD`, `revealObserver` |

임계값 0.2는 구역 전체가 아니라 카드 · 문단 같은 작은 덩어리에 겁니다. 모바일의 프로젝트 구역처럼 화면보다 훨씬 긴 요소는 20%가 한 번에 보일 수 없어 영영 나타나지 않기 때문입니다.

### 폼 · API · 배포

| 요구사항 | 있는 곳 |
|---|---|
| 빈칸 · 이메일 형식 검사 | `validators` |
| 에러를 칸 가까이에, 고치면 바로 사라짐 | `renderForm`, `input` 이벤트 |
| `preventDefault`와 성공 메시지 | `submit` 이벤트 |
| 로딩 · 성공 · 에러(재시도) · 빈 상태 | `statusView`, `loadProjects` |
| 403(요청 수 초과) 처리 | `rateLimited` |
| GitHub Pages 배포 | 맨 위의 배포 주소 |

### 보너스 과제

| 과제 | 상태 |
|---|---|
| 언어별 필터링 | 완료 — `array.filter()` |
| 타이핑 효과 | 완료 — 다 치면 드래곤이 불을 뿜고, 드래곤을 눌러도 뿜음 |
| 시스템 다크 모드 감지 | 완료 — `prefers-color-scheme`. 직접 고른 설정이 있으면 그쪽이 먼저 |
| 폼 실제 전송 | **안 함** — 입력 검사와 성공 메시지까지만 동작 |

과제에 없던 것도 둘 있습니다. 점 무대 연출과, 움직임 줄이기 설정(`prefers-reduced-motion`)을 켠 사람에게 애니메이션을 끄는 처리입니다.

---

## 더 깊이 보기

### 상태를 바꾸는 규칙

- `state`의 값은 `setState`로만 바꿉니다. 바꾸는 길이 하나라서 화면이 이상할 때 볼 곳도 하나입니다.
- `projects`와 `form`처럼 안에 값이 여럿인 상태는 속을 고치지 않고 **새 객체로 갈아 끼웁니다**(불변성). 필터를 바꿔도 받아 온 저장소 목록은 그대로 남습니다. 맨 바깥의 `state`만 `Object.assign`으로 제자리에서 바꿉니다.
- 지난 상태를 쌓아 두는 기능은 없습니다. 지금 상태는 Console 탭에 `state`를 치면 보입니다.

### 자주 일어나는 이벤트: 스크롤

디바운스(멈춘 뒤 한 번만 실행)는 쓰지 않았습니다. 스크롤을 멈춰야 장면이 바뀌면 점들이 늦게 따라와 어색하기 때문입니다. 대신 **장면 이름이 달라졌을 때만** 상태를 바꾸고 다시 그립니다.

맨 위에서 맨 아래까지 8초 동안 내려 보니 스크롤 이벤트는 473번, 장면 렌더링은 7번이었습니다(크롬 1440 × 900, 2026-12-11). 장면이 8개이므로 바뀐 횟수와 같습니다.

이벤트에는 `{ passive: true }`를 붙여 브라우저가 이 코드를 기다리지 않고 스크롤하게 했고, 카드가 나타나는 효과는 스크롤 이벤트 대신 Intersection Observer에 맡겼습니다.

### 이벤트 위임

필터 버튼과 「다시 시도」 버튼은 그릴 때마다 새로 만들어집니다. 버튼에 직접 이벤트를 걸면 다시 그릴 때 함께 사라지므로, 사라지지 않는 부모에 한 번만 겁니다.

| 이벤트를 건 부모 | 실제로 누르는 것 | 구분하는 값 |
|---|---|---|
| `#project-filters` | 언어 버튼 | `data-language` |
| `#project-status` | 「다시 시도」 버튼 | `data-action="retry"` |
| `#skill-list` | 기술 줄 | `data-skill` |
| `#contact-form` | 입력 칸 세 개 | `name` |

필터 버튼을 누르면 버튼이 새로 만들어지며 키보드 초점을 잃습니다. 그래서 다시 그린 뒤 고른 버튼으로 초점을 돌려놓습니다.

### 비어 있는 값과 위험한 글자 처리

저장소 정보는 주인이 적지 않은 칸이 `null`로 옵니다. 카드가 깨지지 않도록 칸마다 대신할 말을 정했습니다. 괄호 안은 2026-12-11에 받은 22개 가운데 비어 있던 개수입니다.

| 값 | 비어 있을 때 |
|---|---|
| `description` (4개) | 「아직 설명을 적지 않은 저장소입니다.」 |
| `language` (6개) | 「문서」로 표시하고, 필터에서도 「문서」로 묶음 |
| `homepage` (19개) | 「사이트 열기」 링크를 만들지 않음 |

API가 준 글자는 `innerHTML`에 들어가기 전에 `escapeHtml`을 거칩니다. 저장소 설명에 HTML 태그가 적혀 있어도 태그로 실행되지 않고 글자로 보입니다(XSS, 남이 심은 코드가 실행되는 공격을 막음). `homepage`는 `http://`나 `https://`로 시작할 때만 링크로 만듭니다.

### 인라인 스크립트가 하나 있는 이유

HTML · CSS · JavaScript는 파일로 나눴고, 예외는 `index.html`의 `head`에 있는 **테마를 정하는 짧은 스크립트** 하나입니다. `defer` 파일은 HTML을 다 읽은 뒤에 실행되므로, 거기서 테마를 정하면 다크 모드 사용자에게 밝은 화면이 먼저 번쩍일 수 있습니다. 그래서 이 일만 화면을 그리기 전에 합니다.

### CSS 변수

색과 간격은 `css/style.css` 맨 위 `:root`에 이름을 붙여 모았습니다. 다크 모드는 **같은 이름의 값만 바꾸므로** 버튼이나 카드의 규칙은 다시 쓰지 않습니다.

| 묶음 | 변수 | 역할 |
|---|---|---|
| 바탕과 글자 | `--color-bg` `--color-surface` `--color-text` `--color-muted` | 페이지 바탕, 카드 바탕, 본문, 덜 중요한 글자 |
| 강조 | `--color-primary` `--color-accent` `--color-link` `--color-error` | 주 버튼, 고른 항목, 카드 링크, 폼 에러 |
| 선과 그림자 | `--color-line` `--color-shade` `--color-tag` | 구분선, 카드 그림자, 기술 이름표 바탕 |
| 글꼴 | `--font-display` `--font-body` | 큰 제목, 본문 |
| 간격 | `--space-1` ~ `--space-5` `--space-section` | 8px부터 커지는 간격 단계, 구역 사이 |
| 크기와 시간 | `--header-height` `--cell` `--transition` `--tone` | 머리말 높이, 드래곤 도트 한 칸, 버튼 반응, 바탕색 전환 |
| 점 무대 | `--ink-rgb` | `stage.js`가 읽는 점의 색 |

### 접근성

| 곳 | 한 일 |
|---|---|
| 테마 버튼 | 글자가 「밤 모드」 ↔ 「낮 모드」로 바뀌어 누르면 무엇이 되는지 알려 줌. 이름이 바뀌는 버튼에 `aria-pressed`까지 붙이면 뜻이 겹쳐 헷갈리므로 붙이지 않음 |
| 햄버거 버튼 | `aria-expanded`와 「메뉴 열기 / 닫기」 이름이 함께 바뀜. Esc로 닫으면 초점이 버튼으로 돌아옴 |
| 기술 목록 · 필터 | 고른 버튼에 `aria-pressed="true"` |
| 문의 폼 | 틀린 칸에 `aria-invalid`, 에러 문장은 `aria-describedby`로 칸에 연결. 제출하면 첫 번째 틀린 칸으로 초점을 옮겨 그 칸과 에러가 함께 읽히게 함 |
| 로딩 · 에러 · 성공 메시지 | `role="status"`로 화면이 바뀐 것을 스크린 리더에 알림 |

### 점 무대는 어떻게 움직이나

1. 장면마다 HTML에 그림(`img`)이 하나 있습니다. `stage.js`가 그 그림을 읽어 점마다 **가야 할 자리와 색**을 정합니다.
2. 점은 매 순간 용수철처럼 자기 자리로 끌려갑니다. 끌리는 힘이 저마다 조금씩 달라 물결처럼 모입니다.
3. 스크롤로 화면 가운데의 장면이 바뀌면 자리만 새로 정해 줍니다. 그러면 점들이 알아서 다음 그림으로 옮겨 갑니다.
4. 커서가 지나가면 밀려나고, 누르면 터졌다가 다시 모입니다.

점이 모두 멈추면 그리기도 멈춰 배터리를 아낍니다. WebGL이 없거나 움직임 줄이기를 켠 환경에서는 점 대신 원래 그림이 그대로 보입니다.

## 알아둘 것

- 문의 폼은 입력 검사와 성공 메시지까지만 동작하고, **실제 메일은 보내지 않습니다.** 화면의 성공 메시지에도 그렇게 적어 두었습니다.
- 다른 사람의 저장소를 복사한 것(fork)은 프로젝트 목록에서 뺍니다.
- API 요청에는 시간 제한이나 취소 기능이 없습니다. 응답이 아주 늦으면 브라우저가 포기할 때까지 「로딩 중...」이 보입니다.
- 모바일 메뉴를 열어도 키보드 초점을 메뉴 안으로 옮기거나 가두지 않습니다. 메뉴가 HTML에서 햄버거 버튼보다 앞에 있어, 키보드로는 Shift + Tab으로 들어갑니다.
- 크롬에서만 확인했습니다. 실제 휴대폰과 다른 브라우저, 실제 스크린 리더로는 확인하지 못했습니다.
