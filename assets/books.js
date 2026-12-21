/* KUCE26 첫 화면 — 교재 펼치기.
   - 미리보기(FEATURED)의 교재 표지를 누르면 표지가 열리며 속표지(왼쪽)와 차례(오른쪽)가 펼쳐져요.
   - 책을 더하거나 고칠 때는 아래 BOOKS만 고치면 돼요. 표지 그림은 assets/img/ 에 368×520 으로 넣어요.
     toc 는 차례 줄 [번호, 제목, 오른쪽 글(쪽 번호 등)]이고, 번호가 null 이면 묶음 제목이에요.
   - 차례와 쪽 번호는 각 교재 PDF의 차례 쪽에서 옮겼어요. 기록을 남기지 않아요(localStorage 안 씀).
   - 받을 수 있는 PDF는 FILES 에 있어요(파일은 files/ 폴더). 책 id 와 같은 이름이면 펼친 책의 「PDF 받기」가 그 파일을 받아요.
     수업 원문이 들어 있어 공개하지 않는 책은 BOOKS 에 withheld(까닭)를 적어 두면 받기 대신 그 까닭이 보여요. */
(function () {
  'use strict';

  var IMG = 'assets/img/';

  /* 번호 · 제목 · 쪽을 한 줄씩 묶어요 */
  function rows(nos, titles, pages) {
    return titles.map(function (t, i) { return [nos[i], t, pages ? String(pages[i]) : '']; });
  }
  function seq(from, to) {
    var out = [];
    for (var n = from; n <= to; n++) out.push((n < 10 ? '0' : '') + n);
    return out;
  }

  /* 생명과학의 세계 — 개정판 네 권의 단원(01~18) */
  var BIO_UNITS = ['세포와 물질 이동', '유전과 유전변이', '암', '면역과 알레르기', '항상성·감정·기억과 자아', '바이러스와 인플루엔자',
    '노화와 노화 치료', '뇌와 신경계 질환', '심혈관과 콜레스테롤', '팬데믹 면역학: COVID-19', '줄기세포·재생의학·유전자 편집',
    '세포막과 나노바이오 기술', '식물 생명공학과 이차대사산물', '휴먼 마이크로바이옴', '유전체 정보의 후천적 변화',
    'mRNA 치료제와 전달 시스템', '나노 약물전달과 생체재료', '인공장기'];
  /* 생명과학의 세계 — 2026 강의 주차 순서(핵심정리본 · 기출편 · 용어집) */
  var BIO_WEEK_NO = ['2', '3', '4', '5', '6', '7', '9', '10', '11', '11', '12', '14', '15'];
  var BIO_WEEKS = ['세포의 기본 개념과 세포 소통', '유전과 유전질환', '암', '면역과 알레르기', '항상성·감정·기억과 자아',
    '유전체 정보의 후천적 변화', 'mRNA 치료제와 전달 시스템', '나노 약물전달과 생체재료', '인공장기',
    '팬데믹 면역학과 첨단 바이오 기술', '줄기세포와 재생의학', '식물 생명공학과 식물 이차대사산물', '휴먼 마이크로바이옴'];
  var BIO_APP_NO = ['A1', 'A2', 'A3', 'A4', 'A5'];
  var BIO_APP = ['바이러스와 인플루엔자', '노화와 노화 치료', '뇌와 신경계 질환', '심혈관과 콜레스테롤', '세포막과 나노바이오 기술'];

  var CALC_WEEKS = ['공간좌표 · 벡터 · 외적', '연립일차방정식 · 직선과 평면', '행렬 · 역행렬 · 행렬식', '이차곡선',
    '수열 · 급수 · 수학적 귀납법', '이항정리 · 극한', '미분계수 · 무한대에서의 극한 · 넓이'];
  function calcWeeks(word, pages) {
    return rows(seq(9, 15), CALC_WEEKS.map(function (t, i) { return (i + 9) + '주차' + word + ' · ' + t; }), pages);
  }

  /* 받을 수 있는 PDF: id → [파일, 받을 때 이름, 크기]. 책 id 와 같으면 펼친 책에서도 받을 수 있어요 */
  var FILES = {
    'em2-main': ['files/em2-concept-types-public.pdf', '공학수학 II 개념+유형 (공개판).pdf', '2.8MB'],
    'em2-answers': ['files/em2-answers-public.pdf', '공학수학 II 정답과 풀이 (공개판).pdf', '3.0MB'],
    'em2-hard': ['files/em2-hard-104.pdf', '공학수학 II 고난도 104제.pdf', '1.0MB'],
    'em2-hard-answers': ['files/em2-hard-104-answers.pdf', '공학수학 II 고난도 104제 정답과 풀이.pdf', '1.8MB'],
    'calc-concept': ['files/calc1-concept.pdf', '기초미적분학 I 개념편.pdf', '2.9MB'],
    'calc-concept-sup': ['files/calc1-concept-supplement.pdf', '기초미적분학 I 개념편 보충.pdf', '1.6MB', '개념편 보충', 19],
    'calc-gloss': ['files/calc1-glossary.pdf', '기초미적분학 I 영어 용어집.pdf', '666KB'],
    'bio-terms': ['files/bio-2-terms.pdf', '생명과학의 세계 용어편.pdf', '5.9MB'],
    'bio-summary': ['files/bio-summary-extended.pdf', '생명과학의 세계 핵심정리본 확장판.pdf', '2.9MB'],
    'bio-gloss': ['files/bio-glossary.pdf', '생명과학의 세계 용어집.pdf', '1.3MB'],
    /* 생명과학의 세계 검토 · 보고 문서(md, 교재를 만들며 남긴 기록). 자막 교정본 48편은 강의 원문이라 넣지 않음 */
    'bio-doc-revision': ['files/bio-doc-revision-report.md', '생명과학의 세계 2026 개정 보고서.md', '3.0KB', '2026 개정 보고서'],
    'bio-doc-extended': ['files/bio-doc-extended-report.md', '생명과학의 세계 2026 확장판 보고.md', '15KB', '2026 확장판 보고'],
    'bio-doc-source-cov': ['files/bio-doc-source-coverage.md', '생명과학의 세계 자료집 수업자료 커버리지.md', '7.1KB', '자료집 수업자료 커버리지'],
    'bio-doc-concept-cov': ['files/bio-doc-concept-coverage.md', '생명과학의 세계 개념편 수업자료 커버리지.md', '3.7KB', '개념편 수업자료 커버리지'],
    'bio-doc-captions': ['files/bio-doc-caption-corrections.md', '생명과학의 세계 자막 교정 목록.md', '56KB', '자막 정리본 자막 교정 목록']
  };

  var BOOKS = {
    /* ── 공학수학 II ── */
    'em2-main': {
      series: '공학수학 II', vol: '개념+유형', kicker: 'ENGINEERING MATHEMATICS II', cover: 'cover-em2-main.jpg', pages: 403,
      desc: '기말 범위 다섯 장을 절마다 개념 · 예제 → 그 절의 문제 순서로 엮은 본책입니다. 공개판은 수업 자료 원문을 옮긴 부록을 뺐습니다.',
      facts: ['절 23개', '문제 480개', '모의고사 5세트 · 풀이 행동강령'],
      toc: [[null, 'Zill 12 · 15 · 17 · 18 · 19장'],
        ['12', '직교함수와 푸리에 급수', '96문제'], ['15', '푸리에 적분과 변환', '80문제'], ['17', '복소함수', '96문제'],
        ['18', '복소 적분', '96문제'], ['19', '급수와 유수', '112문제'],
        [null, '책 끝'], ['A', '부록 · 수업 자료 원문', '공개판에서 뺌'], ['A–E', '모의고사', '5세트'], ['P', '풀이 행동강령', '카드 6장']]
    },
    'em2-answers': {
      series: '공학수학 II', vol: '정답과 풀이', kicker: 'ANSWERS & SOLUTIONS', cover: 'cover-em2-answers.jpg', pages: 244,
      desc: '본책과 같은 순서로, 절마다 정답과 풀이를 한 묶음으로 실은 답지입니다. 공개판은 부록 풀이를 뺐습니다.',
      facts: ['문제 480개 풀이', '19장 경로 그림 54곳'],
      toc: [[null, '절마다 실은 것'], ['01', '빠른 정답', ''], ['02', '힌트', ''], ['03', '자세한 풀이', ''], ['04', '실수 점검', ''],
        [null, '책 끝'], ['A', '부록 풀이', '공개판에서 뺌'], ['A–E', '모의고사 풀이', '5세트']]
    },
    'em2-hard': {
      series: '공학수학 II', vol: '고난도 104제', kicker: 'ENGINEERING MATHEMATICS II · CHALLENGE', cover: 'cover-em2-hard.jpg', pages: 68,
      desc: '「개념+유형」 책과 문제 은행을 마친 뒤에 보는 심화 문제집입니다. 문제마다 두 절 이상의 개념을 엮어야 풀리도록 골랐습니다.',
      facts: ['본문제 60 + 유사 문항 44', '대학 기출 바탕 54문항 · 우리말로 다시 씀', '한 쪽에 두 문제 · 풀이 공간'],
      toc: [[null, '다섯 단원 · 104문항'],
        ['12', '직교함수와 푸리에 급수 · 문제 12 · 유사 7', '5'], ['15', '적분변환 · 문제 10 · 유사 11', '16'], ['17', '복소함수 · 문제 12 · 유사 8', '28'],
        ['18', '복소 적분 · 문제 12 · 유사 7', '39'], ['19', '급수와 유수 · 문제 14 · 유사 11', '50']]
    },
    'em2-hard-answers': {
      series: '공학수학 II', vol: '고난도 104제 · 정답과 풀이', kicker: 'ANSWERS & SOLUTIONS', cover: 'cover-em2-hard-answers.jpg', pages: 64,
      desc: '고난도 104제의 답지입니다. 장마다 빠른 정답 → 풀이(힌트 · 경로 그림 · 단계 · 정답) 순서입니다.',
      facts: ['증명을 뺀 모든 정답은 sympy · mpmath로 다시 확인', '복소적분 풀이에 경로 그림'],
      toc: [[null, '단원마다 빠른 정답 → 풀이'],
        ['12', '직교함수와 푸리에 급수', '4'], ['15', '적분변환', '14'], ['17', '복소함수', '27'], ['18', '복소 적분', '36'], ['19', '급수와 유수', '45']]
    },

    /* ── 기초미적분학 I ── */
    'calc-concept': {
      series: '기초미적분학 I', vol: '개념편', kicker: 'PRECALCULUS I · CONCEPTS', cover: 'cover-calc-concept.jpg', pages: 42,
      desc: '9–15주차 과제 풀이에 필요한 개념과 유형을 장별로 정리한 개념서입니다.',
      facts: ['9–15주차 과제 105문항 기준', '장별 개념 · 유형 안내 · 예제', '보충 19쪽은 따로'],
      toc: rows(seq(1, 14), ['공간좌표와 구', '벡터와 내적', '외적과 넓이·부피', '연립일차방정식과 가우스 소거법', '공간의 직선과 평면',
        '행렬의 연산', '역행렬과 행렬식', '이차곡선', '수열·급수·수학적 귀납법', '이항정리', '극한의 계산', '미분계수와 접선',
        '무한대에서의 극한과 수열의 극한', '곡선 아래의 넓이'], [3, 6, 8, 11, 15, 17, 19, 22, 26, 29, 32, 35, 37, 39]).concat([['+', '시험 직전 한 장 요약', '41']])
    },
    'calc-prob': {
      withheld: '과제 문제의 영어 원문이 들어 있어 내려받기는 열지 않았습니다.',
      series: '기초미적분학 I', vol: '문제편', kicker: 'PRECALCULUS I · PROBLEMS', cover: 'cover-calc-problems.jpg', pages: 62,
      desc: '9–15주차 과제 105문항을 영어 원문 그대로 실은 문제집입니다.',
      facts: ['과제 105문항', '영어 원문', '한 쪽에 두 문제 · 풀이 공간'],
      toc: calcWeeks(' 과제', [3, 11, 19, 27, 35, 43, 51]).concat([['+', '답안 기록표', '59']])
    },
    'calc-sol': {
      withheld: '과제 문제의 영어 원문이 들어 있어 내려받기는 열지 않았습니다.',
      series: '기초미적분학 I', vol: '해설편', kicker: 'ANSWERS & SOLUTIONS', cover: 'cover-calc-solutions.jpg', pages: 58,
      desc: '문항마다 영어 원문, 단어 · 풀이법 상자, 줄글 풀이, 정답 순으로 정리한 해설서입니다.',
      facts: ['문제편과 같은 순서', '주차마다 빠른 정답 표', '줄글 풀이 · 정답'],
      toc: calcWeeks('', [6, 13, 21, 29, 37, 44, 51])
    },
    'calc-gloss': {
      series: '기초미적분학 I', vol: '영어 용어집', kicker: 'PRECALCULUS I · GLOSSARY', cover: 'cover-calc-glossary.jpg', pages: 8,
      desc: '과제 원문에 나온 영어 수학 용어를 정리한 용어집입니다.',
      facts: ['뜻 · 주의점', '나온 문항 번호', '헷갈리는 짝'],
      toc: rows(seq(1, 5), ['공간좌표 · 벡터', '연립방정식 · 행렬', '이차곡선', '수열 · 급수 · 이항정리', '극한 · 미분 · 넓이'], [3, 3, 4, 5, 6]).concat([['+', '헷갈리는 짝', '7']])
    },

    /* ── 생명과학의 세계 ── */
    'bio-concept': {
      withheld: '강의 자료집 원문이 들어 있어 내려받기는 열지 않았습니다.',
      series: '생명과학의 세계', vol: '개념편', kicker: 'CONCEPTS FROM THE LECTURES', cover: 'cover-bio-concept.jpg', pages: 86,
      desc: '2026 학습자료 52강을 모두 담은 개념서입니다.',
      facts: ['개정판 네 권 가운데 1권', '18단원', '단원마다 문제편 · 해설편 쪽 안내'],
      toc: [['00', '출제 경향과 공부 전략', '4']].concat(rows(seq(1, 18), BIO_UNITS, [7, 12, 18, 23, 29, 35, 39, 42, 45, 48, 54, 59, 61, 66, 71, 74, 78, 82]))
    },
    'bio-terms': {
      series: '생명과학의 세계', vol: '용어편', kicker: 'GLOSSARY OF TERMS', cover: 'cover-bio-terms.jpg', pages: 69,
      desc: '전 단원의 용어를 정리한 책입니다. 기존 용어집에 없던 06–18단원 용어 약 200개를 더했습니다.',
      facts: ['개정판 네 권 가운데 2권', '18단원'],
      toc: [['00', '용어집만으로 충분한가', '4']].concat(rows(seq(1, 18), BIO_UNITS, [5, 11, 17, 24, 30, 33, 35, 37, 39, 41, 43, 45, 47, 49, 51, 52, 53, 55]), [['+', '용어 빠른 점검표', '56']])
    },
    'bio-prob': {
      withheld: '기출 문항 원문이 들어 있어 내려받기는 열지 않았습니다.',
      series: '생명과학의 세계', vol: '문제편', kicker: 'PAST EXAMS & EXPECTED PROBLEMS', cover: 'cover-bio-problems.jpg', pages: 48,
      desc: 'PART A 기출 104문항과 PART B 예상문제 120문항을 실은 문제집입니다.',
      facts: ['개정판 네 권 가운데 3권', '224문항'],
      toc: [[null, 'PART A · 기출 104문항']].concat(rows(seq(1, 14), BIO_UNITS.slice(0, 14), [4, 6, 8, 9, 11, 13, 14, 15, 17, 18, 20, 22, 23, 24]),
        [[null, 'PART B · 예상문제 120문항']], rows(seq(1, 18), BIO_UNITS, [25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 41, 43, 45]), [['+', '답안 기록표', '47']])
    },
    'bio-sol': {
      withheld: '기출 문항 원문이 들어 있어 내려받기는 열지 않았습니다.',
      series: '생명과학의 세계', vol: '해설편', kicker: 'ANSWERS & EXPLANATIONS', cover: 'cover-bio-solutions.jpg', pages: 64,
      desc: '문제편 224문항의 정답과 서술형 해설을 문제편과 같은 순서로 실은 해설서입니다.',
      facts: ['개정판 네 권 가운데 4권', '문항 글 → 정답 → 해설'],
      toc: [[null, '책 앞'], ['', '전체 빠른 정답', ''], ['', '유형 찾아보기', ''],
        [null, '단원별 해설'], ['A', '기출 104문항 해설', ''], ['B', '예상문제 120문항 해설', '']]
    },
    'bio-source': {
      withheld: '강의 자료집 원문이 들어 있어 내려받기는 열지 않았습니다.',
      series: '생명과학의 세계', vol: '개념편 자료집판', kicker: 'LECTURE NOTES EDITION', cover: 'cover-bio-source.jpg', pages: 152,
      desc: '자료집 필기 방식으로 다시 쓴 개념편입니다. 7 · 9 · 10 · 11주차는 새로 썼고, 24-1 범위 단원은 부록에 실었습니다.',
      facts: ['2026 강의 주차 순서', '부록 5단원'],
      toc: rows(BIO_WEEK_NO, ['세포와 물질 이동', '유전과 유전변이', '암', '면역과 알레르기', '항상성·감정·기억과 자아',
        '유전체 정보의 후천적 변화', 'mRNA 치료제와 전달 시스템', '나노입자 약물전달과 생체재료', '인공장기는 어떻게 만들까?',
        '팬데믹 면역학: COVID-19', '줄기세포·재생의학·유전자 편집', '식물 생명공학과 이차대사산물', '휴먼 마이크로바이옴'],
        [4, 11, 18, 25, 32, 43, 49, 56, 64, 71, 86, 97, 105]).concat([[null, '부록 · 24-1 기출 범위']], rows(BIO_APP_NO, BIO_APP, [112, 123, 136, 142, 151]))
    },
    'bio-summary': {
      series: '생명과학의 세계', vol: '핵심정리본 확장판', kicker: 'LECTURE SUMMARY · EXTENDED EDITION', cover: 'cover-bio-summary.jpg', pages: 164,
      desc: '강의 자막과 교안을 대조해 만든 핵심 정리본입니다. 범위 밖 단원은 부록에 실었습니다.',
      facts: ['2026 강의 주차 순서', '부록 5단원'],
      toc: [[null, '본문 · 2026 강의']].concat(rows(BIO_WEEK_NO, BIO_WEEKS, [4, 15, 25, 36, 49, 60, 70, 82, 96, 106, 116, 126, 139]),
        [[null, '부록 · 시험 범위 밖']], rows(BIO_APP_NO, BIO_APP, [150, 154, 158, 161, 164]))
    },
    'bio-past': {
      withheld: '기출 문항 원문이 들어 있어 내려받기는 열지 않았습니다.',
      series: '생명과학의 세계', vol: '기출편', kicker: 'PAST EXAMS & NEW PROBLEMS', cover: 'cover-bio-past.jpg', pages: 81,
      desc: '범위 안 기출 83문항과 신규 문항 201개를 실었습니다. 범위 밖 기출 21문항은 부록에 있습니다.',
      facts: ['2026 강의 주차 순서', '정답과 해설은 본문 · 부록 끝'],
      toc: [[null, '본문 · 시험 범위 문항']].concat(rows(BIO_WEEK_NO, BIO_WEEKS, [4, 8, 11, 14, 17, 20, 23, 26, 29, 32, 36, 40, 44]),
        [['', '빠른 정답 · 해설 (본문)', '48'], [null, '부록 · 시험 범위 밖 기출']],
        rows(BIO_APP_NO.concat(['A6']), BIO_APP.concat(['기타 (2026 강의에 없는 개념)']), [73, 74, 75, 77, 78, 79]),
        [['', '빠른 정답 · 해설 (부록)', '80']])
    },
    'bio-gloss': {
      series: '생명과학의 세계', vol: '용어집', kicker: 'GLOSSARY · 2026 EDITION', cover: 'cover-bio-glossary.jpg', pages: 73,
      desc: '범위 안 용어 약 1,035개와 부록 용어 79개를 정리한 용어집입니다.',
      facts: ['2026 강의 주차 순서', '부록 5단원'],
      toc: [[null, '본문 · 시험 범위 용어']].concat(rows(BIO_WEEK_NO, BIO_WEEKS, [4, 9, 14, 18, 23, 27, 32, 38, 43, 47, 52, 57, 62]),
        [[null, '부록 · 시험 범위 밖 용어']], rows(BIO_APP_NO, BIO_APP, [67, 68, 70, 72, 73]))
    }
  };

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function $(id) { return document.getElementById(id); }

  var dialog = null;
  var lastBtn = null;
  var busy = false;
  /* 펼치기 · 덮기 차례 번호. 움직이는 도중에 닫히면 남은 단계를 버려요 */
  var run = 0;
  var STALE = {};
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* 단계별 시간(ms). site.css 의 transition 과 맞춰요 */
  function times() {
    return calm.matches ? { enter: 0, open: 0, close: 0, leave: 0 } : { enter: 450, open: 820, close: 820, leave: 420 };
  }
  function wait(ms) { return new Promise(function (done) { setTimeout(done, ms); }); }
  function alive(my) { if (my !== run) throw STALE; }
  function ignoreStale(e) { if (e !== STALE) throw e; }
  function reflow(el) { return el.offsetWidth; }

  function fill(b, id) {
    $('book-cover').src = IMG + b.cover;
    $('book-kicker').textContent = b.kicker;
    $('book-title').textContent = b.series;
    $('book-vol').textContent = b.vol;
    $('book-mobile').textContent = b.series + ' · ' + b.vol;
    $('book-desc').textContent = b.desc;
    $('book-facts').innerHTML = (b.facts || []).map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('');
    var f = FILES[id];
    var dl = $('book-dl');
    $('book-status').textContent = 'PDF · ' + b.pages + '쪽' + (f ? ' · ' + f[2] : '');
    if (dl) {
      dl.hidden = !f;
      if (f) { dl.href = f[0]; dl.setAttribute('download', f[1]); dl.textContent = 'PDF 받기'; }
    }
    $('book-note').hidden = !b.withheld;
    $('book-note').textContent = b.withheld || '';
    var toc = $('book-toc');
    toc.innerHTML = b.toc.map(function (r) {
      if (r[0] === null) return '<li class="grp">' + esc(r[1]) + '</li>';
      return '<li><span class="no">' + esc(r[0]) + '</span><span class="tt">' + esc(r[1]) + '</span>' +
        (r[2] ? '<span class="pg">' + esc(r[2]) + '</span>' : '') + '</li>';
    }).join('');
    toc.scrollTop = 0;
  }

  /* 펼치기: 덮인 책이 앞으로 → 표지가 열림 → 평면으로 바꿔 둠(누르기가 정확하도록) */
  function openBook(id, btn) {
    var b = BOOKS[id];
    if (!b || !dialog || busy || dialog.open) return;
    busy = true;
    var my = ++run;
    var T = times();
    lastBtn = btn || null;
    fill(b, id);
    dialog.classList.remove('is-settled');
    dialog.setAttribute('data-phase', 'enter');
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
    reflow(dialog);
    dialog.setAttribute('data-phase', 'closed');
    wait(T.enter).then(function () {
      alive(my);
      dialog.setAttribute('data-phase', 'open');
      return wait(T.open);
    }).then(function () {
      alive(my);
      dialog.classList.add('no-anim');
      dialog.classList.add('is-settled');
      reflow(dialog);
      dialog.classList.remove('no-anim');
      busy = false;
    }).catch(ignoreStale);
  }

  /* 덮기: 표지가 닫힘 → 책이 멀어짐 */
  function closeBook() {
    if (!dialog || busy || !dialog.open) return;
    busy = true;
    var my = ++run;
    var T = times();
    dialog.classList.add('no-anim');
    dialog.classList.remove('is-settled');
    reflow(dialog);
    dialog.classList.remove('no-anim');
    reflow(dialog);
    dialog.setAttribute('data-phase', 'closed');
    wait(T.close).then(function () {
      alive(my);
      dialog.setAttribute('data-phase', 'enter');
      return wait(T.leave);
    }).then(function () {
      alive(my);
      busy = false;
      if (typeof dialog.close === 'function') dialog.close();
      else { dialog.removeAttribute('open'); finish(); }
    }).catch(ignoreStale);
  }

  function finish() {
    run++;
    busy = false;
    dialog.classList.remove('is-settled', 'no-anim');
    dialog.removeAttribute('data-phase');
    if (lastBtn && document.contains(lastBtn)) lastBtn.focus();
    lastBtn = null;
  }

  function start() {
    dialog = $('book-dialog');
    if (!dialog) return;
    document.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('[data-book]') : null;
      if (btn) openBook(btn.getAttribute('data-book'), btn);
    });
    /* 책 바깥(어두운 부분)을 누르면 덮어요 */
    dialog.addEventListener('click', function (e) {
      if (e.target === dialog || e.target.classList.contains('bo-pos')) closeBook();
    });
    dialog.querySelector('.bo-close').addEventListener('click', closeBook);
    /* Esc 도 덮는 움직임을 거쳐요 */
    dialog.addEventListener('cancel', function (e) { e.preventDefault(); closeBook(); });
    dialog.addEventListener('close', finish);
    /* 책이 펼쳐져 있는 동안 뒤의 화면이 따라 움직이지 않게: 차례 안에서만 스크롤 */
    ['wheel', 'touchmove'].forEach(function (type) {
      dialog.addEventListener(type, function (e) {
        /* 화면 확대(Ctrl+휠, 두 손가락)는 막지 않아요 */
        if (e.ctrlKey || (e.touches && e.touches.length > 1)) return;
        var toc = e.target.closest ? e.target.closest('.bo-toc') : null;
        if (!toc || toc.scrollHeight <= toc.clientHeight) e.preventDefault();
      }, { passive: false });
    });
    /* 방향키 · PageDown 같은 스크롤 키도 차례 밖에서는 뒤 화면을 움직이지 않게 */
    dialog.addEventListener('keydown', function (e) {
      if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End'].indexOf(e.key) < 0) return;
      if (!(e.target.closest && e.target.closest('.bo-toc'))) e.preventDefault();
    });
  }

  window.KUCE_BOOKS = {
    get: function (id) { return BOOKS[id] || null; },
    /* 받을 수 있는 파일 하나: { href, name, size, label, pages } (없으면 null) */
    file: function (id) {
      var f = FILES[id], b = BOOKS[id];
      if (!f) return null;
      return { href: f[0], name: f[1], size: f[2], label: f[3] || (b ? b.vol : id), pages: f[4] || (b ? b.pages : 0) };
    }
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
