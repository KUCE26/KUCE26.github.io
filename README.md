# KUCE26 서가

고려대학교 차세대통신학과 수업과 프로젝트에서 만든 사이트를 한 책장에 모은 첫 화면이에요.
책에 커서를 올리면 꺼내지고, 누르면 펼쳐져서 목차에서 바로 원하는 페이지로 이동해요.

주소: https://kuce26.github.io/

| 책 | 목차 |
|---|---|
| 01 기초프로그래밍 | Python · C · Coding Test 트랙 |
| 02 기초통신수학 II | 개념 정리 · 문제 은행 · 모의고사 · 풀이 행동강령 |
| 03 Right Guard | 프로젝트 소개 · 3D 메타버스 시연 · 효과 비교 · 부록(팀 문서) |
| 04 고려대학교 차세대통신학과 | 공식 사이트 |

## 파일

| 파일 | 내용 |
|---|---|
| `index.html` | 책장과 펼친 책(`<dialog>`)의 마크업, 목차 링크 |
| `assets/shelf.css` | 디자인. 색은 맨 위 `:root` 토큰으로만 써요 |
| `assets/shelf.js` | 책 꺼내기, 책장 기울이기, 책 펼치기 |
| `assets/img/` | 파비콘 (Basic-Programming과 같은 파일) |

## 책 추가·수정

- 책 하나는 `index.html`의 `.book` 버튼과 펼친 책 `<dialog>` 한 쌍이에요. 버튼의 `aria-controls`가 dialog의 `id`를 가리키고, 둘 다 같은 `data-book` 값을 써요.
- 책 크기는 버튼의 `style`에 있는 `--w`(폭), `--h`(높이), `--fs`(책등 제목 크기)로 정해요.
- 새 책의 색은 `assets/shelf.css`의 `:root`에 `--<id>`, `--<id>-ink` 두 줄을 더하고, 같은 파일의 책 색 규칙에 한 줄을 추가해요.

## 원칙

- 빌드 없는 정적 사이트예요(`.nojekyll`). `main`에 병합하면 GitHub Pages에 바로 반영돼요.
- 외부에서 불러오는 것은 글꼴 두 가지뿐이에요: Pretendard(jsDelivr), Noto Serif KR(Google Fonts).
- 기록이나 추적 코드가 없어요. localStorage도 쓰지 않아요. 같은 주소(kuce26.github.io)를 쓰는 다른 사이트의 풀이 기록과 섞이지 않게 하려는 거예요.
- 디자인은 Interactive Developer(김종민)의 Form Follows Function 소개 영상에서 배운 원리(같은 틀에 다른 색, 원근으로 만드는 부피감, 작은 반동)를 바탕으로 새로 만들었어요.
