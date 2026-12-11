# Drako_Dev 포트폴리오

**점 7만 개로 된 드래곤이 불을 뿜으며 맞아 주는 자기소개 사이트.** 스크롤하면 점들이 흩어졌다가 다음 장면의 그림으로 다시 모입니다. 외부 라이브러리 없이 HTML · CSS · JavaScript만으로 만들었습니다.

- 배포 주소: https://frost0313z.github.io/codyssey-portfolio/
- 저장소: https://github.com/Frost0313z/codyssey-portfolio

![데스크톱 첫 화면. 점으로 된 초록 드래곤이 인사말 아래로 불을 뿜는다](images/screenshots/desktop.png)

## 화면

### 다크 모드

![다크 모드 대표 작업 장면. 짙은 초록 바탕에 점으로 그린 260 허들이 보인다](images/screenshots/dark.png)

### 마지막 장면 — 바탕이 뒤집히고 점들이 불길이 된다

![연락하기 장면. 주황 바탕 아래에 점으로 된 불길이 깔려 있다](images/screenshots/contact.png)

### 모바일 (390px)

![모바일 첫 화면. 메뉴가 햄버거 버튼으로 접혀 있다](images/screenshots/mobile.png)

### 태블릿 (768px) — GitHub API로 그린 프로젝트 카드

![태블릿 저장소 목록. 언어 필터와 두 줄로 놓인 카드](images/screenshots/tablet-projects.png)

## 사용 기술

| 구분 | 사용한 것 |
|---|---|
| 구조 | HTML5 시맨틱 태그 (`header` `nav` `main` `section` `article` `footer`) |
| 모양 | CSS 변수, Flexbox(머리말), Grid(프로젝트 카드), 모바일 퍼스트 미디어 쿼리 |
| 동작 | JavaScript ES6+, `fetch` · `async/await`, Intersection Observer, localStorage |
| 연출 | WebGL 캔버스 (브라우저 기본 기능. 라이브러리 없음) |
| 데이터 | GitHub REST API `GET /users/Frost0313z/repos` (인증 없음) |
| 글꼴 | Google Fonts — Gasoek One, IBM Plex Sans KR |
| 배포 | GitHub Pages |

## 실행 방법

1. 이 폴더를 VS Code로 엽니다.
2. 추천 확장으로 뜨는 **Live Server**를 설치합니다.
3. `index.html`을 오른쪽 클릭하고 **Open with Live Server**를 누릅니다.

## 폴더 구조

```
index.html              메인 페이지
css/style.css           스타일 (라이트 · 다크 색은 맨 위 변수에 모여 있다)
js/main.js              동작 (상태 → 렌더링)
js/stage.js             점 무대 (그림을 점으로 바꾸고 움직인다)
images/                 프로필, 드래곤, 장면 도트(scene-*.png), 파비콘
images/screenshots/     이 문서에 쓰는 화면
```

## 이벤트 → 상태 → 화면

상태는 `js/main.js`의 `state` 객체 하나에 모여 있습니다. 이벤트는 `setState`로 상태를 바꾸고, `render` 함수가 그 상태를 보고 화면을 그립니다.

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

## 점 무대는 어떻게 움직이나

1. 장면마다 HTML에 `<img>`가 하나 있습니다. `stage.js`가 그 그림을 읽어 점마다 **가야 할 자리와 색**을 정합니다.
2. 점은 매 순간 용수철처럼 자기 자리로 끌려갑니다. 끌리는 힘이 저마다 조금씩 달라 물결처럼 모입니다.
3. 스크롤로 화면 가운데의 장면이 바뀌면 자리만 새로 정해 줍니다. 그러면 점들이 알아서 다음 그림으로 옮겨 갑니다.
4. 커서가 지나가면 밀려나고, 누르면 터졌다가 다시 모입니다.

점이 모두 멈추면 그리기도 멈춰 배터리를 쓰지 않습니다. WebGL이 없거나 움직임 줄이기를 켠 환경에서는 점 대신 원래 그림이 그대로 보입니다.

## 기준값

| 기능 | 값 | 상수 이름 |
|---|---|---|
| 머리말 배경이 바뀌는 스크롤 위치 | 60px | `NAV_SCROLL_Y` |
| 「맨 위로」 버튼이 나오는 스크롤 위치 | 300px | `TOP_BUTTON_SCROLL_Y` |
| 스크롤 애니메이션 임계값 | 0.2 | `REVEAL_THRESHOLD` |
| 브레이크포인트 | 768px · 1024px | `css/style.css` |

임계값 0.2는 구역 전체가 아니라 카드 · 문단 같은 작은 덩어리에 겁니다. 모바일의 프로젝트 구역처럼 화면보다 훨씬 긴 요소는 20%가 한 번에 보일 수 없어 영영 나타나지 않기 때문입니다.

## API 상태 직접 확인하기

| 상태 | 확인 방법 |
|---|---|
| 로딩 | 개발자 도구 Network 탭에서 속도를 Slow 3G로 바꾸고 새로고침 |
| 에러 | Network 탭에서 `repos?sort=…` 요청을 오른쪽 클릭 → Block request URL → 새로고침 |
| 빈 화면 | `js/main.js`의 `GITHUB_USER`를 저장소가 없는 아이디로 잠깐 바꾸기 |

GitHub API는 인증 없이 한 시간에 60번까지만 부를 수 있습니다. 넘으면 403이 오고, 화면에는 이유와 「다시 시도」 버튼이 나옵니다.

## 추가로 구현한 것

- 언어별 프로젝트 필터 (`array.filter()`)
- 첫 화면 타자 효과. 다 치면 드래곤이 불을 뿜고, 드래곤을 눌러도 뿜습니다
- 스크롤 · 커서 · 클릭에 반응하는 점 연출
- 시스템 다크 모드 감지 (`prefers-color-scheme`). 직접 고른 설정이 있으면 그쪽이 먼저입니다
- 움직임 줄이기 설정(`prefers-reduced-motion`)을 켠 사람에게는 애니메이션을 끕니다

## 알아둘 것

- 문의 폼은 입력 검사와 성공 메시지까지만 동작하고, **실제 메일은 보내지 않습니다.** 화면의 성공 메시지에도 그렇게 적어 두었습니다.
- 다른 사람의 저장소를 복사한 것(fork)은 프로젝트 목록에서 뺍니다.
