# KUCE26 서가

고려대학교 차세대통신학과 수업을 공부하며 만든 사이트를 한 책장에 모은 첫 화면이에요.
책에 커서를 올리면 책장에서 들리고, 누르면 꺼내져 표지가 열리면서 펼쳐져요. 목차에서 바로 원하는 페이지로 이동하고, 덮으면 다시 책장에 꽂혀요.

주소: https://kuce26.github.io/

팀 프로젝트 사이트(Right Guard, https://kuce26.github.io/Right-Guard/)는 이 책장에 넣지 않고 따로 두어요.

| 책 | 목차 |
|---|---|
| 01 기초프로그래밍 | Python · C · Coding Test 트랙 |
| 02 기초통신수학 II | 중간고사 · 기말고사 (고르면 그 시험의 개념 정리 · 문제 은행 · 모의고사 · 풀이 행동강령 목차로 가요) |
| 03 고려대학교 차세대통신학과 | 공식 사이트 |

## 파일

| 파일 | 내용 |
|---|---|
| `index.html` | 책장과 펼친 책(`<dialog>`)의 마크업, 목차 링크 |
| `assets/shelf.css` | 디자인. 색은 맨 위 `:root` 토큰으로만 써요 |
| `assets/shelf.js` | 책 꺼내기, 책장 기울이기, 책 펼치기·덮기 |
| `assets/img/` | 파비콘 (Basic-Programming과 같은 파일) |

## 책 추가·수정

- 책 하나는 `index.html`의 `.book` 버튼과 펼친 책 `<dialog>` 한 쌍이에요. 버튼의 `aria-controls`가 dialog의 `id`를 가리키고, 둘 다 같은 `data-book` 값을 써요.
- 펼친 책은 `.board`(뒤표지), `.page-right`(오른쪽 면: 목차), `.cover`(앞표지)로 되어 있어요. `.cover` 안의 `.cover-front`가 덮였을 때 보이는 앞표지이고, `.cover-inside`의 `.page-left`가 펼쳤을 때 왼쪽 면(속표지)이에요.
- 펼치기·덮기는 dialog의 `data-phase`(enter → closed → open) 단계로 움직여요. 단계별 시간은 `assets/shelf.js`의 `T`와 `assets/shelf.css`의 transition을 함께 맞춰요.
- 다 펼친 뒤에는 `is-settled`를 붙여 같은 모양의 평면으로 바꿔요(글자가 또렷해지고 누르는 위치가 정확해져요). 이 전환과 되돌리기는 반드시 `no-anim`으로 transition을 끈 채로 해요. 켜 두면 표지가 한 번 뒤집혀서 왼쪽 면이 잠깐 사라져요.
- `.gutter`는 가운데 접힌 자국 그늘이에요.
- 책 크기는 버튼의 `style`에 있는 `--w`(폭), `--h`(높이), `--fs`(책등 제목 크기)로 정해요.
- 새 책의 색은 `assets/shelf.css`의 `:root`에 `--<id>`, `--<id>-ink` 두 줄을 더하고, 같은 파일의 색 규칙 두 곳에 한 줄씩 추가해요: 책등(`.book[data-book="<id>"] .spine`)과 펼친 책(`.open-book[data-book="<id>"] …` — 뒤표지 판·앞표지·표지 안쪽).
- 책 색 규칙: 무광 천 장정에 어울리는 **짙고 차분한 색**을 골라요. 지금은 01 짙은 페트롤 `#1d3948`, 02 크림슨 천 `#6b1525`, 03 짙은 회색 `#24282d`(글자는 금박색)예요. 글자색 `--<id>-ink`는 책 색 위에서 대비 4.5:1 이상인 밝은 색으로 해요. 책등은 A 「고서 양장본」 모양이에요(2026-12-08 사용자 결정 — 펼친 책의 종이는 B 그대로): 둥근 가죽 등 음영(`--spine-light` `--spine-dark`), 머리·꼬리 금박 두 줄, 번호 아래·분류 위 돋은 띠(`--band-hi` `--band-lo`, 금박 선 `--gilt-line`), 어두운 가죽 제목 딱지(`--leather-label`, 금박 테 두 겹), 금박 글자(`--accent`), 로마 숫자 I · II · III.

## 디자인 (책 양식 v2.0.0 「모던 클래식」)

- 책등은 가죽 · 금박의 고서 양장본(위 「책 색 규칙」), 표지는 광택 없는 천, 종이는 흰 면과 가는 선, 제목은 큰 명조예요. 강조색은 크림슨(`--paper-mark`) 하나이고 포커스 표시에만 써요. 버튼·종이 모서리 반경은 `--r`(3px) 하나예요.
- 펼친 책의 속표지(큰 책 번호 + 가는 선 + 분류 이름, 가운데 제목)와 목차(가는 실선, 명조 번호, 줄 전체가 링크)는 Basic-Programming · Communications-Mathematics의 `assets/book.css`와 같은 양식이에요.
- 01 · 02의 앞표지(`.cover-front.cv`, 책을 펼치고 덮을 때 보여요)는 공학수학 II 교재 표지와 같은 「천 장정」 짜임이에요: 금박 이중 테 → 영문 머리 → 도장 → 큰 명조 제목 → 금박 선 사이 표지 글자(II · Python · C) → 영문 제목 → 띠 → 지은이 · KUCE26. 도장은 SVG이고 금박색(`--accent`)을 `currentColor`로 받아요. 크기는 `--u`(앞표지 높이의 1%, 폭이 좁으면 폭 기준)의 배수예요(작은 글자는 9~11px 아래로 내려가지 않고, 선은 1px). 로마 숫자 · 영문 제목 글꼴은 `--latin` 토큰 하나로 바꿔요(지금은 명조). 03 학과 책은 예전 앞표지 그대로예요.
- `assets/shelf.css`의 `:root` 토큰 가운데 book.css와 이름이 같은 것(`--wall` `--paper*` `--bp` `--cm` `--r` `--board-y` …)은 **값도 같아야** 해요. 정본 버전이 오르면 함께 맞춰요.

## 원칙

- 빌드 없는 정적 사이트예요(`.nojekyll`). `main`에 병합하면 GitHub Pages에 바로 반영돼요.
- **`assets/shelf.css`나 `assets/shelf.js`를 바꾸면 `index.html`에서 두 파일 주소 끝의 `?v=` 숫자를 하나 올려요.** GitHub Pages는 파일을 10분 동안 캐시해서, 숫자를 그대로 두면 최근에 방문한 브라우저가 새 HTML에 옛 CSS·JS를 섞어 써서 화면이 깨져요.
- 외부에서 불러오는 것은 글꼴 두 가지뿐이에요: Pretendard(jsDelivr), Noto Serif KR(Google Fonts).
- 기록이나 추적 코드가 없어요. localStorage도 쓰지 않아요. 같은 주소(kuce26.github.io)를 쓰는 다른 사이트의 풀이 기록과 섞이지 않게 하려는 거예요.
- 디자인은 Interactive Developer(김종민)의 Form Follows Function 소개 영상에서 배운 원리(같은 틀에 다른 색, 원근으로 만드는 부피감, 작은 반동)를 바탕으로 새로 만들었어요.
