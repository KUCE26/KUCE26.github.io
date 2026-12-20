/* KUCE26 첫 화면 — 눌러서 바꾸는 대시보드.
   - 프로젝트 카드나 목차 줄을 누르면 가운데 미리보기(FEATURED)와 오른쪽 아래 세부 칸이 그 항목으로 바뀌어요.
   - 기록을 남기지 않아요(localStorage 안 씀). 같은 주소(kuce26.github.io)를 쓰는 다른 사이트의 풀이 기록과 섞이지 않게 하려는 거예요.
   - 자료를 더하거나 고칠 때는 아래 COURSES(공부 은행) · PROJECTS(프로젝트 및 작업)만 고치면 돼요.
     view 는 미리보기 종류(VIEWS 의 이름), rows 는 세부 칸 줄 [이름, 값, 막대 %(없으면 가는 선)]이에요. */
(function () {
  'use strict';

  /* 스크립트가 돌고 있음을 CSS에 알려요(꺼져 있을 때의 대비 규칙이 site.css에 있어요) */
  document.documentElement.classList.add('js');

  var IMG = 'assets/img/';

  /* 공부 은행: 학기(sem) › 과목 › 자료(mats) */
  var COURSES = [
    {
      id: 'm1',
      sem: '1-1',
      title: '기초통신수학 I',
      sub: '기말 연습 문제 · 정리 예정',
      mats: [
        {
          id: 'm1-a',
          label: '기말 연습 문제',
          meta: '정리 예정',
          view: 'soon',
          feat: '기초통신수학 I',
          tags: '1학년 1학기',
          head: 'ARCHIVE (보관 자료)',
          rows: [['상태', '정리 예정'], ['자료', '기말 연습 문제']],
          foot: '정리가 끝나면 공개합니다'
        }
      ]
    },
    {
      id: 'bp',
      sem: '1-2',
      title: '기초프로그래밍',
      sub: 'Python · C · C++ 실습 · 자동 채점',
      mats: [
        {
          id: 'bp-site',
          label: '실습 사이트',
          meta: '웹 실습',
          view: 'code',
          feat: '기초프로그래밍 실습',
          tags: 'Python • C • C++ • 브라우저 자동 채점',
          href: '/Basic-Programming/',
          head: 'TRACKS (실습 트랙)',
          rows: [['Python 중간고사', '모의테스트'], ['C 기말고사', '기본 · 응용 · 심화'], ['Coding Test', 'C++ 워밍업 · SWEA']],
          foot: '브라우저에서 실행하고 바로 채점합니다'
        }
      ]
    },
    {
      id: 'cm',
      sem: '1-2',
      title: '기초통신수학 II',
      sub: '문제 은행 · 교재 · 강의 영상',
      mats: [
        {
          id: 'cm-mid',
          label: '중간 문제 은행',
          meta: '웹 · 492문제',
          view: 'green',
          feat: '기초통신수학 II · 중간 문제 은행',
          tags: '벡터 미적분 • 그린 정리 • 1–4단계',
          href: '/Communications-Mathematics/',
          head: 'MIDTERM BANK (중간 문제 은행)',
          rows: [['문제 은행', '492문제'], ['모의고사', '5세트'], ['개념 유형', '57개'], ['행동강령 카드', '44장']],
          foot: '1–4단계로 나눈 문제 은행입니다'
        },
        {
          id: 'cm-final',
          label: '기말 문제 은행',
          meta: '웹 · 480문제',
          view: 'fourier',
          feat: '기초통신수학 II · 기말 문제 은행',
          tags: '푸리에 급수 • 적분변환 • 복소해석 • 유수 정리',
          href: '/Communications-Mathematics/#final',
          head: 'FINAL EXAM BANK (기말 문제 은행)',
          rows: [['12장 · 직교함수와 푸리에 급수', '96', 85.7], ['15장 · 푸리에 적분과 변환', '80', 71.4], ['17장 · 복소함수', '96', 85.7], ['18장 · 복소 적분', '96', 85.7], ['19장 · 급수와 유수', '112', 100]],
          foot: '합계 480문제 · 단원별 문제 수'
        },
        {
          id: 'cm-book',
          label: '공학수학 II 교재',
          meta: 'PDF · 644쪽',
          view: 'books',
          books: ['em2-main', 'em2-answers'],
          kicker: 'TEXTBOOK · 본책과 답지',
          desc: '기말 범위를 절마다 개념 · 예제 → 그 절의 문제 순서로 엮은 본책과, 같은 순서로 풀이를 실은 답지입니다.',
          facts: ['본책 401쪽', '정답과 풀이 243쪽'],
          feat: '공학수학 II 「개념+유형」 교재',
          tags: '절별 개념 • 예제 • 유형 문제 • 풀이',
          head: 'TEXTBOOK (교재 구성)',
          rows: [['본책', '401쪽'], ['정답과 풀이', '243쪽'], ['예제', '70개'], ['경로 그림', '54곳']],
          foot: 'Zill 12 · 15 · 17 · 18 · 19장 기준',
          badge: 'PDF · 644쪽 · 준비 중'
        },
        {
          id: 'cm-video',
          label: '강의 영상',
          meta: '영상 10편',
          view: 'video',
          feat: '공학수학 II 강의 영상',
          tags: '개념편 5편 • 풀이편 5편 • 자막 • 합성 음성',
          badge: '영상 10편 · 공개 준비 중',
          head: 'VIDEOS (풀이편 길이)',
          rows: [['12장', '5:50', 90.7], ['15장', '4:08', 64.2], ['17장', '6:03', 94], ['18장', '5:13', 81.1], ['19장', '6:26', 100]],
          foot: '풀이편 5편 · 대표 문제 19개'
        }
      ]
    },
    {
      id: 'calc',
      sem: '1-2',
      title: '기초미적분학 I',
      sub: '개념편 · 문제편 · 해설편 · 용어집',
      mats: [
        {
          id: 'calc-concept',
          label: '개념편',
          meta: 'PDF · 42쪽',
          feat: '기초미적분학 I · 개념편',
          kicker: 'CONCEPTS · 개념편',
          desc: '9–15주차 과제 풀이에 필요한 개념과 유형을 장별로 정리한 개념서입니다.',
          facts: ['9–15주차', '장별 개념 · 유형', '보충 19쪽'],
          view: 'books',
          books: ['calc-concept'],
          tags: 'Precalculus • 9–15주차 과제 • 영어 원문',
          head: 'BOOK SET (교재 구성)',
          rows: [['개념편', '42쪽', 67.7], ['개념편 보충', '19쪽', 30.6], ['문제편 · 105문항', '62쪽', 100], ['해설편', '58쪽', 93.5], ['영어 용어집', '8쪽', 12.9]],
          foot: '합계 189쪽 · 17장 통합본은 참고용',
          badge: 'PDF · 42쪽 · 준비 중'
        },
        {
          id: 'calc-prob',
          label: '문제편',
          meta: 'PDF · 62쪽',
          feat: '기초미적분학 I · 문제편',
          kicker: 'PROBLEMS · 문제편',
          desc: '9–15주차 과제 105문항을 영어 원문 그대로 실은 문제집입니다.',
          facts: ['과제 105문항', '영어 원문', '한 쪽 두 문제'],
          view: 'books',
          books: ['calc-prob'],
          tags: 'Precalculus • 9–15주차 과제 • 영어 원문',
          head: 'BOOK SET (교재 구성)',
          rows: [['개념편', '42쪽', 67.7], ['개념편 보충', '19쪽', 30.6], ['문제편 · 105문항', '62쪽', 100], ['해설편', '58쪽', 93.5], ['영어 용어집', '8쪽', 12.9]],
          foot: '합계 189쪽 · 17장 통합본은 참고용',
          badge: 'PDF · 62쪽 · 준비 중'
        },
        {
          id: 'calc-sol',
          label: '해설편',
          meta: 'PDF · 58쪽',
          feat: '기초미적분학 I · 해설편',
          kicker: 'SOLUTIONS · 해설편',
          desc: '문항마다 영어 원문, 단어 · 풀이법 상자, 줄글 풀이, 정답 순으로 정리한 해설서입니다.',
          facts: ['단어 · 풀이법 상자', '줄글 풀이', '정답'],
          view: 'books',
          books: ['calc-sol'],
          tags: 'Precalculus • 9–15주차 과제 • 영어 원문',
          head: 'BOOK SET (교재 구성)',
          rows: [['개념편', '42쪽', 67.7], ['개념편 보충', '19쪽', 30.6], ['문제편 · 105문항', '62쪽', 100], ['해설편', '58쪽', 93.5], ['영어 용어집', '8쪽', 12.9]],
          foot: '합계 189쪽 · 17장 통합본은 참고용',
          badge: 'PDF · 58쪽 · 준비 중'
        },
        {
          id: 'calc-gloss',
          label: '영어 용어집',
          meta: 'PDF · 8쪽',
          feat: '기초미적분학 I · 영어 용어집',
          kicker: 'GLOSSARY · 용어집',
          desc: '과제 원문에 나온 영어 수학 용어를 정리한 용어집입니다.',
          facts: ['뜻 · 주의점', '나온 문항 번호', '헷갈리는 짝'],
          view: 'books',
          books: ['calc-gloss'],
          tags: 'Precalculus • 9–15주차 과제 • 영어 원문',
          head: 'BOOK SET (교재 구성)',
          rows: [['개념편', '42쪽', 67.7], ['개념편 보충', '19쪽', 30.6], ['문제편 · 105문항', '62쪽', 100], ['해설편', '58쪽', 93.5], ['영어 용어집', '8쪽', 12.9]],
          foot: '합계 189쪽 · 17장 통합본은 참고용',
          badge: 'PDF · 8쪽 · 준비 중'
        }
      ]
    },
    {
      id: 'bio',
      sem: '1-2',
      title: '생명과학의 세계',
      sub: '교재 8권 · 영상 3편 · 퀴즈',
      mats: [
        {
          id: 'bio-books',
          label: '교재 8권',
          meta: 'PDF · 737쪽',
          view: 'books',
          books: ['bio-concept', 'bio-terms', 'bio-prob', 'bio-sol', 'bio-source', 'bio-summary', 'bio-past', 'bio-gloss'],
          feat: '생명과학의 세계 · 교재',
          tags: '개념 • 용어 • 문제 • 해설 • 기출',
          desc: '2026 학습자료 52강을 담은 개념편부터 용어편 · 문제편 · 해설편, 자료집판, 핵심정리본, 기출편, 용어집까지 8권입니다.',
          head: 'BOOKS (교재 8권)',
          rows: [['개정판 4권 · 개념 · 용어 · 문제 · 해설', '267쪽', 100], ['개념편 자료집판', '152쪽', 56.9], ['핵심정리본 확장판', '164쪽', 61.4], ['기출편', '81쪽', 30.3], ['용어집', '73쪽', 27.3]],
          foot: '합계 8권 · 737쪽',
          badge: 'PDF · 737쪽 · 준비 중'
        },
        {
          id: 'bio-videos',
          label: '설명 영상',
          meta: '영상 3편 · 약 225분',
          view: 'biovideo',
          feat: '생명과학의 세계 · 설명 영상',
          tags: '교재 설명 • 자막 • 목차',
          desc: '교재를 풀어 설명하는 영상입니다. 자막과 목차 파일이 함께 있습니다.',
          head: 'VIDEOS (영상 3편)',
          rows: [['개념편 설명 영상 · 19챕터', '95.7분', 100], ['자료집판 개념 영상 · 18편', '78분', 81.5], ['정리본 낭독 영상 · 9챕터', '51.4분', 53.7]],
          foot: '합계 약 225분',
          badge: '영상 3편 · 약 225분 · 준비 중'
        },
        {
          id: 'bio-quiz',
          label: '기출 암기 퀴즈',
          meta: '웹 앱',
          view: 'quiz',
          feat: '생명과학의 세계 · 기출 암기 퀴즈',
          tags: '카드 • 모의고사 • 오답 노트',
          href: 'https://claude.ai/artifact/7jyy1TeDarfo5S12RXKFSb',
          link: '퀴즈 열기 →',
          facts: ['기출', '예상 문제', '원인 · 기전', 'OX', '용어'],
          head: 'QUIZ (퀴즈 구성)',
          rows: [['카드', '5종'], ['모의고사', '35문항'], ['오답 노트', '있음']],
          foot: '카드를 골라 푸는 퀴즈 앱입니다'
        },
        {
          id: 'bio-docs',
          label: '문서 · 자료',
          meta: '6건',
          view: 'list',
          feat: '생명과학의 세계 · 문서와 자료',
          tags: '자막 교정 • 범위 검토',
          list: [['강의 자막 교정본', '48편'], ['2026 개정 보고서', '문서'], ['자료집 수업자료 커버리지', '문서'], ['개념편 수업자료 커버리지', '문서'], ['자막 정리본 자막 교정 목록', '문서'], ['2026 확장판 보고', '문서']],
          head: 'DOCUMENTS (문서)',
          rows: [['자막 교정본', '48편'], ['검토 · 보고 문서', '5건']],
          foot: '교재를 만들며 남긴 검토 기록입니다'
        }
      ]
    },
    {
      id: 'next',
      sem: '2-1',
      title: '2학년 1학기 과목',
      sub: '2027년 1학기 · 추가 예정',
      mats: [
        {
          id: 'next-a',
          label: '추가 예정',
          meta: '추가 예정',
          view: 'soon',
          feat: '2학년 1학기',
          tags: '2027년 1학기',
          head: 'COMING SOON (추가 예정)',
          rows: [['상태', '추가 예정']],
          foot: '새 학기 과목이 여기에 쌓입니다'
        }
      ]
    }
  ];

  /* 프로젝트 및 작업: 카드. grp 는 분류 탭, row 는 오른쪽 목록의 한 줄 */
  var PROJECTS = [
    { id: 'study', grp: 'own', title: '공부 은행', sub: '학기별 과목 자료 · 문제 은행 · 교재 · 영상', icon: 'bank', listHead: 'STUDY BANK (공부 은행)' },
    {
      id: 'rg',
      grp: 'crp',
      listHead: 'RIGHT GUARD (CRP 팀 프로젝트)',
      note: '분류 · CRP',
      row: ['프로젝트 개요', 'CRP 팀 프로젝트 · 별도 사이트'],
      title: 'Right Guard',
      sub: 'CRP 팀 프로젝트 · 메타버스와 장치 연동',
      icon: 'shield',
      view: 'demo',
      feat: 'Right Guard · 메타버스 자동 시연',
      tags: 'CRP • 3D 메타버스 • 실제 장치 연동',
      href: '/Right-Guard/',
      head: 'PROJECT (프로젝트 개요)',
      rows: [['구분', 'CRP 팀 프로젝트'], ['장치', '레이더 + LED'], ['시연', '3D 메타버스 · 자동 시연'], ['시범 설치 후보', '보문역 사거리']],
      foot: '사이트를 처음 열면 자동 시연이 재생됩니다',
      demo: '/Right-Guard/RightGuard_Metaverse.html'
    },
    {
      id: 'ai',
      grp: 'own',
      listHead: 'AI WORKFLOW (AI 협업 작업 체계)',
      note: '분류 · 개인 작업',
      row: ['작업 규칙', '역할 분담 · PR 승인 · 검산'],
      title: 'AI 협업 작업 체계',
      sub: '에이전트 역할 분담 · PR 승인 · 주간 예약 작업',
      icon: 'nodes',
      view: 'pipe',
      feat: 'AI 협업 작업 체계',
      tags: '역할 분담 • PR 승인 • 검산 • 예약 작업',
      badge: '운영 중',
      head: 'WORKFLOW (작업 규칙)',
      rows: [['반영', 'PR 승인 후 병합'], ['검수', '작성자와 다른 검수관'], ['정답', 'sympy 검산'], ['예약 작업', '매주 문제 추가 PR'], ['백업', '병합 전 백업']],
      foot: '무엇을 올릴지는 직접 결정합니다'
    },
    {
      id: 'jinri',
      grp: 'jinri',
      listHead: 'JINRI PROJECT (진리장학)',
      note: '분류 · 진리장학',
      row: ['추가 예정', '내용이 정해지면 추가합니다'],
      title: '진리장학 프로젝트',
      sub: '추가 예정',
      icon: 'medal',
      view: 'soon',
      feat: '진리장학 프로젝트',
      tags: '진리장학',
      badge: '추가 예정',
      head: 'COMING SOON (추가 예정)',
      rows: [['상태', '추가 예정']],
      foot: '내용이 정해지면 추가합니다'
    }
  ];

  var SEMS = ['1-1', '1-2', '2-1'];
  var GROUPS = [['all', '전체'], ['crp', 'CRP'], ['jinri', '진리장학'], ['own', '개인 작업']];
  var ICONS = {
    bank: 'M4 10.5L13 4.5l9 6z M7 11v8 M11 11v8 M15 11v8 M19 11v8 M4.5 21.5h17',
    shield: 'M13 3.5l8 3v6.2c0 4.6-3.2 8-8 9.8-4.8-1.8-8-5.2-8-9.8V6.5z M9.5 13l2.5 2.5 4.5-5',
    nodes: 'M8.5 13a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z M22 6a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z M22 20a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z M8.3 11.9l8.9-4.7 M8.3 14.1l8.9 4.7 M19.5 8.5v9',
    medal: 'M13 3.5a6 6 0 1 1 0 12 6 6 0 0 1 0-12z M9.6 14.4L8 22.5l5-2.5 5 2.5-1.6-8.1'
  };

  /* 처음 보이는 상태: 공부 은행 › 1-2 › 기초통신수학 II › 기말 문제 은행 */
  var state = { sem: '1-2', course: 'cm', mat: 'cm-final', proj: 'study', grp: 'all' };

  var mqWide = window.matchMedia('(min-width: 900px)');
  var mqCalm = window.matchMedia('(prefers-reduced-motion: reduce)');
  var mqStack = window.matchMedia('(max-width: 820px)');
  var mqFine = window.matchMedia('(hover: hover) and (pointer: fine)');
  var shownView = '';

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function byId(list, id) {
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  function inSem(s) { return COURSES.filter(function (c) { return c.sem === s; }); }
  function inGroup(g) {
    return g === 'all' ? PROJECTS.slice(0, 3) : PROJECTS.filter(function (p) { return p.grp === g; });
  }
  function tab(act, id, label, on) {
    return '<button class="tab" type="button" data-act="' + act + '" data-id="' + esc(id) + '" aria-pressed="' + on + '">' + esc(label) + '</button>';
  }
  function pills(items) {
    return '<div class="pills">' + items.map(function (t) { return '<span class="pill">' + esc(t) + '</span>'; }).join('') + '</div>';
  }
  function lengths(head, total, parts, note) {
    /* parts: [이름, 길이 글자, 비율] */
    return '<div class="view"><div class="len-head"><span>' + head + '</span><b>' + total + '</b></div>' +
      '<div class="len-bar" aria-hidden="true">' + parts.map(function (p) { return '<span style="flex: ' + p[2] + ' 1 0"></span>'; }).join('') + '</div>' +
      '<div class="len-keys">' + parts.map(function (p) { return '<span style="flex: ' + p[2] + ' 1 0">' + p[0] + '<br><b>' + p[1] + '</b></span>'; }).join('') + '</div>' +
      '<span class="cap">' + esc(note) + '</span></div>';
  }
  function liveDemo() {
    var saver = navigator.connection && navigator.connection.saveData;
    return mqWide.matches && mqFine.matches && !mqCalm.matches && !saver;
  }
  /* 목차가 있는 오른쪽 기둥이 미리보기(가운데 기둥) 아래로 내려가 있는지. 화면 폭이 아니라 실제 놓인 자리로 판단해요 */
  function listBelowFeatured() {
    var c = document.querySelector('.col-c');
    var r = document.querySelector('.col-r');
    if (!c || !r) return mqStack.matches;
    return r.getBoundingClientRect().top >= c.getBoundingClientRect().bottom - 1;
  }

  /* ── 미리보기 종류 ── */
  var VIEWS = {
    fourier: function () {
      return '<div class="view fourier"><div class="fourier-head"><span>시간 영역 · 구형파의 푸리에 급수 부분합</span><span>주파수 영역 · 고조파 크기</span></div>' +
        '<img src="' + IMG + 'fourier.svg" width="760" height="250" alt="구형파를 푸리에 급수 1항, 3항, 8항으로 근사한 곡선과 홀수 고조파의 크기 그래프">' +
        '<div class="plot-legend"><span><i></i>1항</span><span><i class="k3"></i>3항</span><span><i class="k8"></i>8항</span><span><i class="ref"></i>구형파</span></div></div>';
    },
    green: function () {
      return '<div class="view split"><svg class="diagram" role="img" aria-label="닫힌 곡선 C와 그 안쪽 영역 D" viewBox="0 0 220 170" fill="none">' +
        '<path class="region" d="M40 95 C 35 50, 85 25, 125 35 S 195 60, 180 105 S 110 150, 75 140 S 45 125, 40 95 Z" stroke-width="2"></path>' +
        '<path class="gold-fill" d="M168 52L178.6 55.6 171.6 62.6zM141 141.7L132.2 148.7 130.1 138.9z"></path>' +
        '<text x="186" y="46" font-size="15">C</text><text class="dim" x="104" y="98" font-size="15">D</text></svg>' +
        '<div class="side-text"><span class="cap">그린 정리 · 선적분을 이중적분으로</span>' +
        '<span class="formula">∮<sub>C</sub> P dx + Q dy<br>= ∬<sub>D</sub> (∂Q/∂x − ∂P/∂y) dA</span>' +
        '<span class="cap">범위 · 벡터 미적분부터 그린 정리까지</span></div></div>';
    },
    code: function () {
      return '<div class="view code"><div class="code-task"><span class="k">문제 (예시)</span><span class="q">두 정수를 입력받아 합을 출력합니다.</span>' +
        '<span class="io">입력&nbsp; 3 5<br>출력&nbsp; 8</span><span class="ok">제출 → 자동 채점</span></div>' +
        '<pre class="code-box">#include &lt;stdio.h&gt;\n\nint main(void) {\n    int a, b;\n    scanf("%d %d", &amp;a, &amp;b);\n    printf("%d\\n", a + b);\n    return 0;\n}</pre></div>';
    },
    video: function () {
      return lengths('개념편 · 장별 길이', '합계 59분 34초',
        [['12장', '12:38', 758], ['15장', '9:25', 565], ['17장', '15:57', 957], ['18장', '8:52', 532], ['19장', '12:43', 763]],
        '교재를 화면에 띄우고 자막과 합성 음성으로 설명합니다.');
    },
    biovideo: function (cur) {
      return lengths('영상 3편 · 길이', '합계 약 225분',
        [['개념편 설명', '95.7분', 957], ['자료집판 개념', '78분', 780], ['정리본 낭독', '51.4분', 514]], cur.desc || '');
    },
    /* 교재: 표지를 누르면 책이 펼쳐져요(펼치는 일은 books.js). 한두 권이면 표지 옆에 설명, 여러 권이면 네 칸 책꽂이 옆에 설명 */
    books: function (cur) {
      var lib = window.KUCE_BOOKS;
      var list = (cur.books || []).map(function (id) { var b = lib ? lib.get(id) : null; return b ? { id: id, b: b } : null; }).filter(Boolean);
      if (!list.length) return VIEWS.soon();
      var few = list.length <= 2;
      var covers = list.map(function (x) {
        return '<button class="book-btn" type="button" data-book="' + esc(x.id) + '" aria-haspopup="dialog" aria-label="' + esc(x.b.series + ' ' + x.b.vol) + ' 펼치기">' +
          '<img src="' + IMG + esc(x.b.cover) + '" width="368" height="520" alt="">' +
          (list.length > 1 ? '<span class="book-cap"><b>' + esc(x.b.vol) + '</b>' + x.b.pages + '쪽</span>' : '') + '</button>';
      }).join('');
      var hint = '<span class="cap book-hint">표지를 누르면 책이 펼쳐집니다.</span>';
      if (few) {
        return '<div class="view book"><div class="book-row">' + covers + '</div><div class="side-text">' +
          (cur.kicker ? '<span class="kicker">' + esc(cur.kicker) + '</span>' : '') + '<span class="desc">' + esc(cur.desc || '') + '</span>' +
          pills(cur.facts || []) + hint + '</div></div>';
      }
      return '<div class="view book many"><div class="shelf">' + covers + '</div><div class="side-text"><span class="desc">' + esc(cur.desc || '') + '</span>' + hint + '</div></div>';
    },
    quiz: function (cur) {
      return '<div class="view"><span class="cap">카드 5종</span>' + pills(cur.facts || []) +
        '<div class="quiz-stats"><span><b>35문항</b>모의고사</span><span><b>오답 노트</b>틀린 문제 모음</span></div></div>';
    },
    list: function (cur) {
      return '<div class="view doc-list">' + (cur.list || []).map(function (x) {
        return '<div><span class="t">' + esc(x[0]) + '</span><span class="m">' + esc(x[1]) + '</span></div>';
      }).join('') + '</div>';
    },
    pipe: function () {
      var steps = [['AI', '조사'], ['AI', '설계'], ['AI', '적용'], ['AI', '검수'], ['직접', '승인']];
      return '<div class="view flow-wrap"><div class="flow">' + steps.map(function (s, i) {
        return '<span class="step' + (i === steps.length - 1 ? ' gold' : '') + '"><span>' + s[0] + '</span><b>' + s[1] + '</b></span>' +
          (i < steps.length - 1 ? '<span class="arrow" aria-hidden="true">›</span>' : '');
      }).join('') + '</div><span class="flow-note">단계마다 다른 에이전트가 맡고, 사이트에 반영할지는 직접 승인합니다.</span></div>';
    },
    /* Right Guard 메타버스는 주소에 # 없이 열면 자동 시연으로 시작해요. 무거운 3D 쪽이라
       마우스가 있는 넓은 화면에서 이 카드를 눌렀을 때만 끼워 넣고, 좁은 화면 · 손가락 화면 · 움직임 줄이기 · 데이터 절약에서는 정지 화면을 보여요. */
    demo: function (cur) {
      var live = liveDemo();
      return '<div class="demo' + (live ? ' live' : '') + '"><img src="' + IMG + 'rg-metaverse.jpg" width="960" height="600" alt="보문역 사거리 3D 메타버스 화면">' +
        (live ? '<iframe src="' + esc(cur.demo) + '" title="Right Guard 메타버스 자동 시연" loading="lazy" tabindex="-1" aria-hidden="true"></iframe>' : '') +
        '<span class="demo-pill"><i aria-hidden="true"></i>' + (live ? '자동 시연 재생 중' : '시연 화면') + '</span></div>';
    },
    soon: function () {
      return '<div class="view soon"><b>준비 중</b><span>자료가 추가되면 여기에 미리보기가 표시됩니다.</span></div>';
    }
  };

  function render() {
    var curProj = byId(PROJECTS, state.proj) || PROJECTS[0];
    var isStudy = curProj.id === 'study';
    var curCourse = byId(COURSES, state.course) || COURSES[0];
    var curMat = byId(curCourse.mats, state.mat) || curCourse.mats[0];
    var cur = isStudy ? curMat : curProj;

    /* 가운데: 미리보기 */
    $('feat-title').textContent = cur.feat;
    var matTabs = $('mat-tabs');
    if (isStudy && curCourse.mats.length > 1) {
      matTabs.hidden = false;
      matTabs.innerHTML = '<span class="lbl">자료</span>' + curCourse.mats.map(function (m) { return tab('mat', m.id, m.label, m.id === curMat.id); }).join('');
    } else {
      matTabs.hidden = true;
      matTabs.innerHTML = '';
    }
    var key = cur.id + '|' + (cur.view === 'demo' ? liveDemo() : '');
    if (key !== shownView) {
      shownView = key;
      $('feat-view').innerHTML = (VIEWS[cur.view] || VIEWS.soon)(cur);
    }
    $('feat-tags').textContent = cur.tags || '';
    $('feat-action').innerHTML = cur.href
      ? '<a class="btn-link" href="' + esc(cur.href) + '"' + (/^https?:/.test(cur.href) ? ' rel="noopener"' : '') + '>' + esc(cur.link || '사이트 열기 →') + '</a>'
      : '<span class="badge">' + esc(cur.badge || cur.meta || '') + '</span>';

    /* 가운데 아래: 프로젝트 및 작업 */
    $('proj-tabs').innerHTML = GROUPS.map(function (g) { return tab('grp', g[0], g[1], g[0] === state.grp); }).join('');
    $('proj-cards').innerHTML = '<i class="wire pl b" aria-hidden="true"></i><i class="wire pr b" aria-hidden="true"></i>' +
      inGroup(state.grp).map(function (p) {
        return '<button class="pcard" type="button" data-act="proj" data-id="' + p.id + '" aria-pressed="' + (p.id === curProj.id) + '">' +
          '<svg aria-hidden="true" width="26" height="26" viewBox="0 0 26 26" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="' + ICONS[p.icon] + '"></path></svg>' +
          '<span class="tt">' + esc(p.title) + '</span><span class="st">' + esc(p.sub) + '</span></button>';
      }).join('');

    /* 오른쪽: 누른 카드의 목록 */
    $('list-head').textContent = curProj.listHead;
    var semTabs = $('sem-tabs'), listNote = $('list-note');
    semTabs.hidden = !isStudy;
    listNote.hidden = isStudy;
    semTabs.innerHTML = isStudy ? '<span class="lbl">학기</span>' + SEMS.map(function (s) { return tab('sem', s, s, s === state.sem); }).join('') : '';
    listNote.textContent = isStudy ? '' : (curProj.note || '');
    var rows = isStudy
      ? inSem(state.sem).map(function (c, i) { return { act: 'course', id: c.id, title: c.title, sub: c.sub, no: '0' + (i + 1), on: c.id === curCourse.id }; })
      : [{ act: 'proj', id: curProj.id, title: curProj.row[0], sub: curProj.row[1], no: '01', on: true }];
    $('bank-rows').innerHTML = '<i class="wire pl" aria-hidden="true"></i>' + rows.map(function (r) {
      return '<button class="row" type="button" data-act="' + r.act + '" data-id="' + r.id + '" aria-pressed="' + r.on + '">' +
        '<span class="tx"><span class="tt">' + esc(r.title) + '</span><span class="st">' + esc(r.sub) + '</span></span><span class="no">' + r.no + '</span></button>';
    }).join('');

    /* 오른쪽 아래: 세부 칸 */
    $('detail-head').textContent = cur.head;
    $('detail-rows').innerHTML = cur.rows.map(function (r) {
      return '<div class="kv"><div class="kv-line"><span class="k">' + esc(r[0]) + '</span><b class="v">' + esc(r[1]) + '</b></div>' +
        (r.length > 2 ? '<div class="kv-bar"><i style="width: ' + r[2] + '%"></i></div>' : '<div class="kv-hair"></div>') + '</div>';
    }).join('');
    $('detail-foot').textContent = cur.foot || '';
    refitLog();
  }

  /* ── 작업 기록 접기 ──
     줄이 data-fold 개수보다 많으면 최근 것만 보이고, 단추로 전체를 펼쳐요.
     넓은 화면에서는 판 크기를 그대로 두고 그 안에서 스크롤하고, 기둥이 쌓인 좁은 화면에서는 아래로 펼쳐요. */
  var refitLog = function () {};
  function setupLog() {
    var box = $('log-box'), list = $('log-list'), btn = $('log-toggle');
    if (!box || !list || !btn) return;
    var keep = parseInt(list.getAttribute('data-fold'), 10) || 6;
    var items = list.children;
    if (items.length <= keep) return;
    var open = false;
    function show(all) { for (var i = keep; i < items.length; i++) items[i].hidden = !all; }
    function room() { /* 접힌 상태에서 판 안에 목록이 쓸 수 있는 높이 */
      show(false);
      box.style.maxHeight = '';
      var panel = box.parentElement, cs = getComputedStyle(panel);
      return panel.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom) - (parseFloat(cs.rowGap) || 0) - btn.offsetHeight;
    }
    function apply() {
      var inside = open && !mqStack.matches;
      var top = box.scrollTop;
      var h = inside ? room() : 0;
      show(open);
      box.classList.toggle('scrolls', inside);
      box.style.maxHeight = inside ? Math.max(h, 120) + 'px' : '';
      if (inside) {
        box.tabIndex = 0; box.setAttribute('role', 'group'); box.setAttribute('aria-label', '작업 기록 전체');
        box.scrollTop = top;
      } else {
        box.removeAttribute('tabindex'); box.removeAttribute('role'); box.removeAttribute('aria-label');
      }
      btn.setAttribute('aria-expanded', String(open));
      btn.textContent = open ? '최근 ' + keep + '건만 보기' : '전체 기록 보기 (' + items.length + '건)';
    }
    btn.hidden = false;
    apply();
    btn.addEventListener('click', function () {
      open = !open;
      apply();
      /* 아래로 펼쳤던 목록을 접으면 문서가 짧아져 판이 화면 밖으로 밀려요. 판이 다시 보이게 맞춰 줘요 */
      if (!open) box.parentElement.scrollIntoView({ block: 'nearest' });
    });
    refitLog = function () { if (open) apply(); };
    window.addEventListener('resize', refitLog);
  }

  function pick(act, id, from) {
    if (act === 'sem') {
      var first = inSem(id)[0];
      if (!first) return;
      state.sem = id; state.course = first.id; state.mat = first.mats[0].id; state.proj = 'study';
    } else if (act === 'course') {
      var c = byId(COURSES, id);
      if (!c) return;
      state.course = c.id; state.mat = c.mats[0].id; state.proj = 'study';
    } else if (act === 'mat') {
      state.mat = id; state.proj = 'study';
    } else if (act === 'grp') {
      var g = inGroup(id);
      if (!g.length) return;
      state.grp = id; state.proj = g[0].id;
    } else if (act === 'proj') {
      if (!byId(PROJECTS, id)) return;
      state.proj = id;
    } else {
      return;
    }
    render();
    /* 다시 그리면 누른 단추가 새로 만들어지니, 키보드 위치를 같은 단추로 돌려놓아요 */
    /* 같은 항목을 가리키는 단추가 카드와 목차 줄 두 곳에 있을 수 있으니, 누른 것과 같은 종류를 먼저 찾아요 */
    var sel = '[data-act="' + act + '"][data-id="' + id + '"]';
    var kind = from && from.classList.contains('row') ? '.row' : from && from.classList.contains('pcard') ? '.pcard' : '';
    var again = (kind && document.querySelector(kind + sel)) || document.querySelector(sel);
    if (again) again.focus({ preventScroll: true });
    /* 목차가 미리보기 아래에 놓인 화면에서 목차 줄을 누르면, 바뀐 미리보기가 보이게 올려 줘요 */
    if (act === 'course' && listBelowFeatured()) {
      var box = $('featured').getBoundingClientRect();
      if (box.top < 0 || box.top > window.innerHeight * 0.5) {
        $('featured').scrollIntoView({ behavior: mqCalm.matches ? 'auto' : 'smooth', block: 'start' });
      }
    }
  }

  function start() {
    var home = $('home');
    if (!home || !$('feat-view')) return;
    home.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('[data-act]') : null;
      if (b && home.contains(b)) pick(b.getAttribute('data-act'), b.getAttribute('data-id'), b);
    });
    var redraw = function () { render(); };
    if (mqWide.addEventListener) { mqWide.addEventListener('change', redraw); mqCalm.addEventListener('change', redraw); mqFine.addEventListener('change', redraw); }
    render();
    setupLog();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
