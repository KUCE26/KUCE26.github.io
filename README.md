# KUCE26 · Digital Workspace & Study Bank

고려대학교 차세대통신학과에서 배운 내용을 문제 은행 · 교재 · 영상으로 정리하고, AI와 협업한 작업 과정을 기록하는 개인 학습 기록의 첫 화면이에요.

주소: https://kuce26.github.io/

## 쪽

| 파일 | 내용 |
|---|---|
| `index.html` | 첫 화면(대시보드). 프로젝트 카드나 목차 줄을 누르면 가운데 미리보기(FEATURED)와 오른쪽 아래 세부 칸이 그 항목으로 바뀌어요 |
| `workspace.html` | 작업공간 소개 |
| `department.html` | 차세대통신학과 소개 |
| `vision.html` | 차세대 통신의 비전 (IMT-2030 공개 자료 정리) |
| `about.html` | 내 소개 |

첫 화면에서 이어지는 사이트는 따로 있는 저장소예요: 기초프로그래밍 실습(`/Basic-Programming/`), 기초통신수학 II 문제 은행(`/Communications-Mathematics/`), 팀 프로젝트 Right Guard(`/Right-Guard/`).

## 파일

| 파일 | 내용 |
|---|---|
| `assets/dash.css` | 대시보드 공통 양식(정본 v3.1.0). 머리띠 · 큰 제목 · 세 기둥 · 판 · 목차 줄 · 세부 칸 같은 공통 부품이에요. 색은 맨 위 `:root` 토큰으로만 써요 |
| `assets/site.css` | 이 사이트에만 쓰는 스타일(첫 화면 미리보기, 연락 칸). 이 사이트에만 쓰는 색도 맨 위 `:root` 토큰으로 둬요 |
| `assets/home.js` | 첫 화면의 자료와 동작. 자료는 `COURSES`(공부 은행) · `PROJECTS`(프로젝트 및 작업)에 있어요 |
| `assets/books.js` | 교재 펼치기. 책마다 표지 · 속표지 글 · 차례가 `BOOKS`에 있어요. 미리보기의 표지를 누르면 `index.html` 끝의 `<dialog id="book-dialog">`에 채워 넣고 표지를 열어요 |
| `assets/img/` | 파비콘, 교표, 교재 표지, 그래프, Right Guard 시연 화면 |
| `assets/shelf.css` · `assets/shelf.js` | 예전 책장 첫 화면의 파일이에요. 지우지 않고 남겨 뒀고, 지금은 어느 쪽에서도 불러오지 않아요 |

## 내용 고치기

- **과목 · 자료 · 프로젝트를 더하거나 고칠 때**는 `assets/home.js`의 `COURSES` · `PROJECTS`만 고쳐요.
  - 과목 하나는 `{ id, sem(학기), title, sub, mats: [...] }`, 자료 하나는 `{ id, label, view, feat, tags, head, rows, foot, ... }`예요.
  - `view`는 미리보기 종류(`VIEWS`의 이름: `fourier` `green` `code` `video` `biovideo` `books` `quiz` `list` `pipe` `demo` `soon`)예요. 새 종류가 필요하면 `VIEWS`에 함수를 하나 더하고 `assets/site.css`에 스타일을 더해요.
  - `rows`는 세부 칸의 줄 `[이름, 값, 막대 %]`예요. 막대 %를 빼면 가는 선만 그려요.
  - `href`가 있으면 「사이트 열기 →」 단추가, 없으면 `badge`(없으면 `meta`) 글자가 보여요. 아직 공개하지 않은 자료는 `badge`에 「준비 중」을 적어 둬요.
- **교재를 더할 때**는 표지 그림(368×520 JPG)을 `assets/img/`에 넣고 `assets/books.js`의 `BOOKS`에 책을 더한 뒤, `home.js`에서 그 자료의 `view: 'books'`와 `books: ['책 id', …]`를 적어요. 한두 권이면 표지 옆에 설명이, 세 권 이상이면 네 칸 책꽂이와 그 옆에 설명이 나와요. 차례(`toc`)는 `[번호, 제목, 쪽]` 줄이고 번호가 `null`이면 묶음 제목이에요. 차례와 쪽 번호는 교재 PDF의 차례 쪽에서 옮겨 적어요.
- **작업 기록(WORK LOG)** 은 `index.html`의 `<ol class="timeline" id="log-list">`에 줄을 더해요(새 것이 위, 날짜는 `<time datetime>`). 네 저장소(이 저장소 · Basic-Programming · Communications-Mathematics · Right-Guard)의 병합 기록과 교재 · 영상 완성일을 모은 전체 일정이에요. 줄이 `data-fold`(지금 6)보다 많으면 최근 것만 보이고 「전체 기록 보기」 단추로 펼쳐요.
- **소개 쪽**은 각 HTML을 직접 고쳐요. 머리띠(`<header class="dash-top">`)는 다섯 쪽이 같은 마크업이고, 지금 보는 쪽의 메뉴 링크에만 `aria-current="page"`가 붙어요.
- Right Guard 미리보기는 Right Guard 사이트의 메타버스 쪽을 끼워 넣은 거예요(주소에 `#` 없이 열면 자동 시연으로 시작해요). 무거운 3D 쪽이라 마우스가 있는 넓은 화면에서 Right Guard 카드를 눌렀을 때만 불러오고, 좁은 화면 · 「움직임 줄이기」 · 데이터 절약 모드에서는 정지 화면을 보여요.

## 원칙

- 빌드 없는 정적 사이트예요(`.nojekyll`). `main`에 병합하면 GitHub Pages에 바로 반영돼요.
- **`assets/`의 CSS · JS를 바꾸면 그 파일을 불러오는 모든 HTML에서 주소 끝의 `?v=` 숫자를 하나 올려요.** GitHub Pages는 파일을 10분 동안 캐시해서, 숫자를 그대로 두면 최근에 방문한 브라우저가 새 HTML에 옛 CSS · JS를 섞어 써서 화면이 깨져요.
- 외부에서 불러오는 것은 글꼴 두 가지뿐이에요: Pretendard(jsDelivr), Noto Serif KR(Google Fonts).
- 기록이나 추적 코드가 없어요. localStorage도 쓰지 않아요. 같은 주소(kuce26.github.io)를 쓰는 다른 사이트의 풀이 기록과 섞이지 않게 하려는 거예요.
- `assets/dash.css`는 공통 양식의 정본 사본이에요. 다른 저장소의 주소로 불러오지 않고, 정본 버전이 오르면 사본을 함께 맞춰요.
