# KUCE26 · Digital Workspace & Study Bank

고려대학교 차세대통신학과에서 배운 내용을 문제 은행 · 교재 · 영상으로 정리하고, AI와 협업한 작업 과정을 기록하는 개인 학습 기록의 첫 화면이에요.

주소: https://kuce26.github.io/

## 쪽

| 파일 | 내용 |
|---|---|
| `index.html` | 첫 화면. 위 큰 상자에 이름 카드와 작업 기록(WORK LOG), 아래에 눌러서 넘어가는 문 두 개(팀 프로젝트 · 개인 작업)가 있어요 |
| `personal.html` | 개인 작업. 네 갈래 문: 진리장학(추가 예정) · 교재 제작 → `study.html` · 개인 연구(추가 예정) · SW 테스트 준비 → `/SW-Test/` |
| `study.html` | 교재 제작(개인 작업의 한 갈래, 예전 이름은 학습 자료 · 공부 은행). 세 단계로 들어가요: 학기 문(주소 끝 없음) › 학기 화면의 과목 카드(`#1-2`) › 과목 화면의 받기 줄과 자료 판(`#bio`, 자료 id `#cm-video`도 됨). 단계는 주소 끝(#)으로 바뀌어서 뒤로 가기로 돌아올 수 있어요. 교재 표지를 누르면 책이 펼쳐져요 |
| `team.html` | 팀 프로젝트. 프로젝트 문 두 개(CRP Right Guard → `/Right-Guard/`, 북한산 Safe-Hike Hub → `/Safe-Hike-Hub/`). 옛 주소 `#bmi`는 Safe-Hike Hub 문으로 가요. 포스터와 발표 설명은 그 사이트의 목차 05에 있어요 |
| `workspace.html` | 작업공간 소개(머리띠 메뉴) |
| `department.html` | 차세대통신학과 소개 |
| `vision.html` | 차세대 통신의 비전 (IMT-2030 공개 자료 정리) |
| `about.html` | 내 소개 |

첫 화면에서 이어지는 사이트는 따로 있는 저장소예요: 기초프로그래밍 실습(`/Basic-Programming/`), 기초통신수학 II 문제 은행(`/Communications-Mathematics/`), SW 테스트 준비(`/SW-Test/`, 「개인 작업」의 문), 팀 프로젝트 Right Guard(`/Right-Guard/`) · Safe-Hike Hub(`/Safe-Hike-Hub/`, 둘 다 「팀 프로젝트」의 문).

## 파일

| 파일 | 내용 |
|---|---|
| `assets/dash.css` | 대시보드 공통 양식(정본 v4.2.0 — 차콜 · 딥 크림슨). 머리띠 · 큰 제목 · 세 기둥 · 판 · 목차 줄 · 세부 칸 같은 공통 부품이에요. 색은 맨 위 `:root` 토큰으로만 써요 |
| `assets/portal.css` | 첫 화면 · 개인 작업 · 교재 제작 쪽 부품(위 큰 상자 · 바로 가기 문 · 과목 카드 · 크림슨 단추). 이 사이트 전용 색은 `--p-` 토큰으로 둬요. 펼친 교재 창 안에서는 종이 색(밝은 cream 토큰)을 다시 정해요 |
| `assets/portal.js` | 첫 화면 · 팀 프로젝트 쪽 동작: 작업 기록의 최근 6건 가로선과 「전체 기록 보기」, Right Guard 문의 자동 시연 |
| `assets/site.css` | 자료 미리보기 · 펼친 교재 · 연락 칸 스타일. 이 사이트에만 쓰는 색도 맨 위 `:root` 토큰으로 둬요 |
| `assets/study.js` | 교재 제작 쪽의 자료와 동작. 과목 · 자료는 `COURSES`에 있어요 |
| `assets/books.js` | 교재 펼치기. 책마다 표지 · 속표지 글 · 차례가 `BOOKS`에 있어요. 미리보기의 표지를 누르면 `study.html` 끝의 `<dialog id="book-dialog">`에 채워 넣고 표지를 열어요 |
| `assets/img/` | 파비콘, 교표, 교재 표지, 그래프, Right Guard 시연 화면, 강의 영상 미리보기 그림(`poster-<영상 id>.jpg`) |
| `files/` | 받을 수 있는 교재 PDF 10권(공개판)과 생명과학의 세계 검토 · 보고 문서 5건(`bio-doc-*.md`). 목록 · 받을 때 이름 · 크기는 `assets/books.js`의 `FILES` |
| `media/` | 공학수학 II 강의 영상 10편(개념편 5 · 풀이편 5)과 생명과학의 세계 정리본 낭독 영상 1편(mp4 · 앞쪽 색인). 목록은 `assets/study.js`의 `VIDEOS` |
| `assets/shelf.css` · `assets/shelf.js` · `assets/home.js` | 예전 첫 화면(책장 · 세 기둥 대시보드)의 파일이에요. 지우지 않고 남겨 뒀고, 지금은 어느 쪽에서도 불러오지 않아요 |

## 내용 고치기

- **과목 · 자료를 더하거나 고칠 때**는 `assets/study.js`의 `COURSES`만 고쳐요.
  - 과목 하나는 `{ id, sem(학기), title, sub, card, mats: [...] }`, 자료 하나는 `{ id, label, view, feat, tags, head, rows, foot, ... }`예요.
  - `card`는 과목 카드: `media`(그림 칸 `code` `fourier` `calc` `bio` `soon`), `chips`([이름, 값] 수치), `href` · `go`(사이트 링크와 단추 글) 또는 `off`(링크가 없을 때 단추 자리 글)예요.
  - `view`는 미리보기 종류(`VIEWS`의 이름: `fourier` `green` `code` `video` `biovideo` `books` `quiz` `list` `soon`)예요. 새 종류가 필요하면 `VIEWS`에 함수를 하나 더하고 `assets/site.css`에 스타일을 더해요.
  - `rows`는 세부 칸의 줄 `[이름, 값, 막대 %]`예요. 막대 %를 빼면 가는 선만 그려요.
  - `href`가 있으면 「사이트 열기 →」 단추가, 없으면 `badge`(없으면 `meta`) 글자가 보여요. 아직 공개하지 않은 자료는 `badge`에 「준비 중」을 적어 둬요.
- **교재를 더할 때**는 표지 그림(368×520 JPG)을 `assets/img/`에 넣고 `assets/books.js`의 `BOOKS`에 책을 더한 뒤, `study.js`에서 그 자료의 `view: 'books'`와 `books: ['책 id', …]`를 적어요. 한두 권이면 표지 옆에 설명이, 세 권 이상이면 네 칸 책꽂이와 그 옆에 설명이 나와요. 차례(`toc`)는 `[번호, 제목, 쪽]` 줄이고 번호가 `null`이면 묶음 제목이에요. 차례와 쪽 번호는 교재 PDF의 차례 쪽에서 옮겨 적어요.
- **작업 기록(WORK LOG)** 은 `index.html`의 `<ol class="p-list" id="log-list">`에 줄을 더해요(새 것이 위, 날짜는 `<time datetime>`). 여섯 저장소(이 저장소 · Basic-Programming · Communications-Mathematics · Right-Guard · Safe-Hike-Hub · SW-Test)의 병합 기록과 교재 · 영상 완성일을 모은 전체 일정이에요. `portal.js`가 앞의 6건으로 가로선을 만들고, 전체 목록은 「전체 기록 보기」로 펼쳐요. 스크립트가 꺼져 있으면 전체 목록이 처음부터 보여요.
- **첫 화면의 문**은 `index.html`의 `<nav class="p-doors">` 안에 있어요. 링크가 있는 문은 `<a class="p-door">`, 아직 없는 문은 `<div class="p-door soon" aria-disabled="true">`예요.
- **소개 쪽**은 각 HTML을 직접 고쳐요. 머리띠(`<header class="dash-top">`)는 여덟 쪽이 같은 마크업이고, 지금 보는 쪽의 메뉴 링크에만 `aria-current="page"`가 붙어요(팀 프로젝트 · 개인 작업 · 교재 제작 쪽은 메뉴에 없어 붙지 않아요).
- CRP 문의 그림 칸은 Right Guard 사이트의 메타버스 쪽을 끼워 넣어요(주소에 `#` 없이 열면 자동 시연으로 시작해요). 무거운 3D 쪽이라 마우스가 있는 넓은 화면(1100px 이상)에서 문에 처음 마우스를 올리거나 초점을 줄 때만 불러오고, 좁은 화면 · 손가락 화면 · 「움직임 줄이기」 · 데이터 절약 모드에서는 정지 화면을 보여요.

## 교재 PDF · 영상 받기

- 교재 제작 쪽(`study.html`)의 과목 카드에 「교재 PDF n권」 · 「영상 n편」 목록이 있어요. 펼친 교재 창에도 「PDF 받기」가 있어요. 카드는 스크립트가 그리므로, 스크립트를 끄면 안내 문구와 사이트 링크만 보여요.
- **공개 범위(사용자 결정, 2026-12-21)**: 수업 원문이 들어 있는 책은 받기를 열지 않아요 — 기초미적분학 I 문제편 · 해설편(과제 영어 원문), 생명과학의 세계 문제편 · 해설편 · 기출편(기출 원문)과 개념편 · 개념편 자료집판(강의 자료집 원문), 생명과학의 세계 자막 교정본 48편(강의 원문 — 파일을 넣지 않고 「문서 · 자료」 판에 까닭만 적음). 팀 프로젝트의 BMI 그룹 포트폴리오(수업 워크북 양식 위에 쓴 답)도 파일을 넣지 않고 카드에 까닭만 적었어요(사용자 결정 2026-12-21). 이 책들은 `books.js`의 `withheld`에 까닭을 적어 두어, 표지 · 차례만 보이고 받기 대신 까닭이 보여요.
- 공학수학 II 「개념+유형」 본책과 답지는 **부록을 뺀 공개판**이에요. 부록(본책 369–457쪽, 답지 223–282쪽)은 수업 자료 원문이라 빼고 그 자리에 안내 쪽 한 장을 넣었어요. 인쇄된 쪽 번호 · 목차 · 쪽 안내는 원래 책 번호 그대로이고, 쪽 번호표(PageLabels)를 넣어 뷰어 쪽 번호도 같아요.
  - 쪽만 빼면 이름 목적지(/Dests) · 태그 구조(/StructTreeRoot)가 뺀 쪽을 붙잡아 **원문이 파일 안에 남아요.** 공개판을 다시 만들 때는 그 참조까지 끊고, 목록 밖 /Page 객체가 0인지 확인해요.
- **새 PDF를 더할 때**: `files/`에 영문 이름으로 넣고 `books.js`의 `FILES`에 `[경로, 받을 때 이름, 크기]`를 적은 뒤, `study.js`에서 그 과목 카드의 `files`에 id를 더해요.
- **새 영상을 더할 때**: `media/<id>.mp4`(`ffmpeg -c copy -movflags +faststart`로 앞쪽 색인을 붙인 것), `assets/img/poster-<id>.jpg`(960×540)를 넣고 `study.js`의 `VIDEOS`에 `[묶음, 장, 길이, 크기, (과목), (목차 [[초, 이름], …])]`를 적고, 그 과목 카드와 영상 판의 `videos`에 id를 더해요. 목차를 적으면 영상 아래에 누르면 그 자리로 가는 목차가 생겨요.
- GitHub에는 파일 하나가 100MB를 넘으면 올라가지 않고, Pages 사이트 전체는 1GB까지예요. 100MB가 넘는 영상은 화면은 그대로 두고 소리만 다시 담아(`ffmpeg -c:v copy -c:a aac -b:a 64k -ac 1 -map_chapters 0 -movflags +faststart`) 줄여요.
- 생명과학의 세계 영상은 **정리본 낭독 영상만** 올렸어요(사용자 결정 2026-12-21). 개념편 설명 영상 · 자료집판 개념 영상은 받기를 닫은 두 책의 쪽을 화면에 보여 주어 올리지 않고, 영상 판에 「받기 없음」과 까닭만 적었어요.

## 원칙

- 빌드 없는 정적 사이트예요(`.nojekyll`). `main`에 병합하면 GitHub Pages에 바로 반영돼요.
- **`assets/`의 CSS · JS를 바꾸면 그 파일을 불러오는 모든 HTML에서 주소 끝의 `?v=` 숫자를 하나 올려요.** GitHub Pages는 파일을 10분 동안 캐시해서, 숫자를 그대로 두면 최근에 방문한 브라우저가 새 HTML에 옛 CSS · JS를 섞어 써서 화면이 깨져요.
- 외부에서 불러오는 것은 글꼴 두 가지뿐이에요: Pretendard(jsDelivr), Noto Serif KR(Google Fonts).
- 기록이나 추적 코드가 없어요. localStorage도 쓰지 않아요. 같은 주소(kuce26.github.io)를 쓰는 다른 사이트의 풀이 기록과 섞이지 않게 하려는 거예요.
- `assets/dash.css`는 공통 양식의 정본 사본이에요. 다른 저장소의 주소로 불러오지 않고, 정본 버전이 오르면 사본을 함께 맞춰요.
