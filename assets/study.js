/* KUCE26 교재 제작 쪽(개인 작업 › 교재 제작) — 학기 › 과목 카드 › 자료 미리보기.
   - 학기 단추로 과목 카드를 바꾸고, 카드를 누르면 아래 판(FEATURED)과 오른쪽 세부 칸이 그 과목의 자료로 바뀌어요.
   - 카드의 「… 열기」는 그 과목의 사이트로 바로 가요.
   - 주소 끝에 #1-1 · #1-2 · #2-1(학기), #bp · #cm · #calc · #bio(과목), #cm-video · #cm-book 같은 자료 id 를 붙이면 그 자리에서 열려요.
   - 기록을 남기지 않아요(localStorage 안 씀).
   - 자료를 더하거나 고칠 때는 아래 COURSES 만 고치면 돼요. card 는 과목 카드(그림 칸 · 수치 · 사이트 링크),
     mats 는 자료(view 는 미리보기 종류, rows 는 세부 칸 줄 [이름, 값, 막대 %(없으면 가는 선)])예요.
   - 교재 표지를 누르면 책이 펼쳐지는 일은 books.js 가 해요. 받을 수 있는 PDF 목록(FILES)도 books.js 에 있어요.
   - 카드의 「교재 PDF」 · 「영상」은 그 과목에서 받을 수 있는 파일 목록이에요(card.files 는 FILES 의 id, card.videos 는 VIDEOS 의 id).
   - 영상은 media/ 폴더에 있고, 「강의 영상」 자료에서 바로 볼 수 있어요(속도 0.75~2배). */
(function () {
  'use strict';

  document.documentElement.classList.add('js');

  var IMG = 'assets/img/';

  /* 강의 영상: id → [묶음, 장, 길이, 크기, (과목 — 없으면 공학수학 II), (목차 [[초, 이름], …])].
     파일은 media/<id>.mp4, 미리보기 그림은 assets/img/poster-<id>.jpg */
  var VIDEOS = {
    'em2-concept-12': ['개념편', '12장', '12:38', '37.9MB'], 'em2-concept-15': ['개념편', '15장', '9:25', '29.0MB'],
    'em2-concept-17': ['개념편', '17장', '15:57', '49.5MB'], 'em2-concept-18': ['개념편', '18장', '8:52', '27.6MB'],
    'em2-concept-19': ['개념편', '19장', '12:43', '39.0MB'],
    'em2-solution-12': ['풀이편', '12장', '5:50', '16.0MB'], 'em2-solution-15': ['풀이편', '15장', '4:08', '10.7MB'],
    'em2-solution-17': ['풀이편', '17장', '6:03', '16.7MB'], 'em2-solution-18': ['풀이편', '18장', '5:13', '13.4MB'],
    'em2-solution-19': ['풀이편', '19장', '6:26', '16.6MB'],
    /* 생명과학의 세계: 정리본 낭독 영상만 올림(개념편 설명 · 자료집판 개념 영상은 받기를 닫은 책의 쪽을 보여 줘서 올리지 않음).
       원본 125MB → 소리만 64kbps 모노로 다시 담아 100MB 아래로(화면은 그대로) */
    'bio-summary-reading': ['정리본 낭독 영상', '', '51:25', '88.6MB', '생명과학의 세계', [[0, '2주차 세포의 기본 개념과 세포 소통'], [400.6, '3주차 유전과 유전질환'], [780.2, '4주차 암'], [1236.4, '5주차 면역과 알레르기'], [1660.8, '6주차 항상성·감정·기억과 자아'], [2055.1, '7주차 유전체 정보의 후천적 변화'], [2314.2, '10주차 생체재료와 재생의학'], [2446.7, '11주차① 인공장기는 어떻게 만들까'], [2797.7, '11주차② 팬데믹 면역학과 첨단 바이오 기술']]]
  };
  var VIDEO_IDS = Object.keys(VIDEOS).filter(function (id) { return id.indexOf('em2-') === 0; });   /* 공학수학 II 10편 */
  var RATES = [0.75, 1, 1.25, 1.5, 2];
  var vid = { id: 'em2-concept-12', rate: 1 };
  function vidLabel(id) { var v = VIDEOS[id]; return v[0] + (v[1] ? ' ' + v[1] : ''); }
  function vidTitle(id) { return (VIDEOS[id][4] || '공학수학 II') + ' ' + vidLabel(id); }
  function vidIds(m) {   /* 이 판의 영상 목록. 지금 고른 영상이 없으면 첫 영상으로 */
    var ids = (m && m.videos) || VIDEO_IDS;
    if (ids.indexOf(vid.id) < 0) vid.id = ids[0];
    return ids;
  }
  function clock(t) { t = Math.floor(t); var m = Math.floor(t / 60), h = Math.floor(m / 60); return (h ? h + ':' + ('0' + m % 60).slice(-2) : m) + ':' + ('0' + t % 60).slice(-2); }
  function vidName(id) { return vidTitle(id) + '.mp4'; }   /* 받을 때 파일 이름 */

  /* 공부 은행: 학기(sem) › 과목 › 자료(mats) */
  var COURSES = [
    {
      id: 'm1',
      sem: '1-1',
      title: '기초통신수학 I',
      sub: '기말 연습 문제 · 정리 예정',
      card: { media: 'soon', chips: [['상태', '정리 예정']], off: '정리 예정' },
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
      card: { media: 'code', chips: [['언어', 'Python · C · C++'], ['채점', '자동']], href: '/Basic-Programming/', go: '실습 열기' },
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
      card: { media: 'fourier', chips: [['문제', '972'], ['교재', '4권'], ['영상', '10편']], href: '/Communications-Mathematics/', go: '문제 은행 열기',
        files: ['em2-main', 'em2-answers', 'em2-hard', 'em2-hard-answers'], videos: VIDEO_IDS },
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
          meta: 'PDF · 4권',
          view: 'books',
          books: ['em2-main', 'em2-answers', 'em2-hard', 'em2-hard-answers'],
          desc: '「개념+유형」 본책과 답지(공개판은 수업 자료 원문인 부록을 뺌), 심화 문제집 고난도 104제와 그 답지입니다.',
          feat: '공학수학 II 「개념+유형」 교재',
          tags: '절별 개념 • 예제 • 유형 문제 • 풀이',
          head: 'TEXTBOOK (교재 구성)',
          rows: [['「개념+유형」 본책 · 공개판', '403쪽'], ['정답과 풀이 · 공개판', '244쪽'], ['고난도 104제', '68쪽'], ['고난도 104제 정답과 풀이', '64쪽']],
          foot: 'Zill 12 · 15 · 17 · 18 · 19장 기준 · 표지를 누르면 펼쳐지고 PDF를 받을 수 있어요'
        },
        {
          id: 'cm-video',
          label: '강의 영상',
          meta: '영상 10편',
          view: 'player',
          videos: VIDEO_IDS,
          feat: '공학수학 II 강의 영상',
          tags: '개념편 5편 • 풀이편 5편 • 자막 • 합성 음성',
          head: 'VIDEOS (영상 10편)',
          rows: [['개념편 · 장마다 한 편', '59:35'], ['풀이편 · 대표 문제 19개', '27:40'], ['화면', '1920×1080 · 자막'], ['음성', '합성 음성 (Supertonic 3)']],
          foot: '속도는 0.75~2배로 바꿔 볼 수 있어요'
        }
      ]
    },
    {
      id: 'calc',
      sem: '1-2',
      title: '기초미적분학 I',
      sub: '개념편 · 문제편 · 해설편 · 용어집',
      card: { media: 'calc', chips: [['교재', '5권'], ['쪽', '189']], files: ['calc-concept', 'calc-concept-sup', 'calc-gloss'] },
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
      sub: '교재 8권 · 영상 1편 · 퀴즈',
      card: { media: 'bio', chips: [['교재', '8권'], ['영상', '1편'], ['퀴즈', '웹 앱']], files: ['bio-terms', 'bio-summary', 'bio-gloss'], docs: ['bio-doc-revision', 'bio-doc-extended', 'bio-doc-source-cov', 'bio-doc-concept-cov', 'bio-doc-captions'], videos: ['bio-summary-reading'] },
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
          meta: '영상 1편',
          view: 'player',
          videos: ['bio-summary-reading'],
          feat: '생명과학의 세계 · 설명 영상',
          tags: '정리본 낭독 • 자막 • 목차 9개',
          head: 'VIDEOS (만든 영상 3편)',
          rows: [['정리본 낭독 영상 · 목차 9개', '51:25'], ['개념편 설명 영상 · 95.7분', '받기 없음'], ['자료집판 개념 영상 · 78분', '받기 없음']],
          foot: '개념편 설명 영상과 자료집판 개념 영상은 받기를 닫은 두 책의 쪽을 화면에 보여 주어 올리지 않았습니다. 목차를 누르면 그 자리로 가고, 속도는 0.75~2배로 바꿀 수 있습니다'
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
          docs: ['bio-doc-revision', 'bio-doc-extended', 'bio-doc-source-cov', 'bio-doc-concept-cov', 'bio-doc-captions'],
          list: [['2026 개정 보고서', 'MD · 3.0KB'], ['2026 확장판 보고', 'MD · 15KB'], ['자료집 수업자료 커버리지', 'MD · 7.1KB'], ['개념편 수업자료 커버리지', 'MD · 3.7KB'], ['자막 정리본 자막 교정 목록', 'MD · 56KB'], ['강의 자막 교정본', '48편 · 받기 없음']],
          head: 'DOCUMENTS (문서)',
          rows: [['검토 · 보고 문서', '5건 · 받기'], ['자막 교정본', '48편 · 받기 없음']],
          foot: '교재를 만들며 남긴 검토 기록입니다. 자막 교정본은 강의 원문이라 내려받기는 열지 않았습니다'
        }
      ]
    },
    {
      id: 'next',
      sem: '2-1',
      title: '2학년 1학기 과목',
      sub: '2027년 1학기 · 추가 예정',
      card: { media: 'soon', chips: [['상태', '추가 예정']], off: '추가 예정' },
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

  var SEMS = ['1-1', '1-2', '2-1'];
  /* 학기 이름: 1단계 문 · 2단계 큰 제목에 써요 */
  var SEM_INFO = {
    '1-1': { name: '1학년 1학기', when: '2026 봄', en: 'SPRING 2026', note: '기초통신수학 I 기말 연습 문제를 정리하고 있습니다.' },
    '1-2': { name: '1학년 2학기', when: '2026 가을', en: 'FALL 2026', note: '실습 사이트 · 문제 은행과 교재 PDF · 강의 영상 · 문서를 모았습니다.' },
    '2-1': { name: '2학년 1학기', when: '2027 봄', en: 'SPRING 2027', note: '학기가 시작되면 과목을 추가합니다.' }
  };
  var ARROW = '<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8h10M9 4l4 4-4 4"></path></svg>';
  var SOON_ICON = '<svg aria-hidden="true" width="30" height="30" viewBox="0 0 26 26" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M13 3.5a6 6 0 1 1 0 12 6 6 0 0 1 0-12z M9.6 14.4L8 22.5l5-2.5 5 2.5-1.6-8.1"></path></svg>';

  /* 화면은 세 단계예요: home(학기 고르기) › sem(학기의 과목 카드) › course(과목 자료 판).
     주소 끝 #1-2 는 학기, #bio · #cm 는 과목, #cm-video 같은 자료 id 는 그 자료를 연 과목 화면이에요(예전 주소 그대로). */
  var state = { level: 'home', sem: '1-2', course: 'cm', mat: 'cm-final' };
  var mqCalm = window.matchMedia('(prefers-reduced-motion: reduce)');
  var shownView = '';
  var ready = false;   /* 처음 열 때는 초점을 옮기지 않아요 */

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function byId(list, id) {
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }
  function inSem(s) { return COURSES.filter(function (c) { return c.sem === s; }); }
  function tab(act, id, label, on) {
    return '<button class="tab" type="button" data-act="' + act + '" data-id="' + esc(id) + '" aria-pressed="' + on + '">' + esc(label) + '</button>';
  }
  function pills(items) {
    return '<div class="pills">' + items.map(function (t) { return '<span class="pill">' + esc(t) + '</span>'; }).join('') + '</div>';
  }
  /* 과목 카드의 그림 칸 */
  var CARD_MEDIA = {
    code: function () {
      return '<div class="p-media p-code" aria-hidden="true"><pre><span class="k">#include</span> &lt;stdio.h&gt;\n\n<span class="k">int</span> main(<span class="k">void</span>) {\n' +
        '    int a, b;\n    scanf(<span class="s">"%d %d"</span>, &amp;a, &amp;b);\n    printf(<span class="s">"%d\\n"</span>, a + b);\n    <span class="k">return</span> 0;\n}</pre><span class="p-pass">자동 채점</span></div>';
    },
    fourier: function () {
      return '<div class="p-media" aria-hidden="true"><img class="contain" src="' + IMG + 'fourier.svg" width="760" height="250" alt=""></div>';
    },
    calc: function () { return fan(['cover-calc-problems.jpg', 'cover-calc-concept.jpg', 'cover-calc-solutions.jpg']); },
    bio: function () { return fan(['cover-bio-problems.jpg', 'cover-bio-concept.jpg', 'cover-bio-summary.jpg']); },
    soon: function () { return '<div class="p-media p-soon" aria-hidden="true">' + SOON_ICON + '<span>준비 중</span></div>'; }
  };
  function fan(files) {
    return '<div class="p-media p-fan" aria-hidden="true">' + files.map(function (f) { return '<img src="' + IMG + f + '" width="368" height="520" alt="">'; }).join('') + '</div>';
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
    /* 강의 영상: 묶음 · 장을 고르고, 속도를 0.75~2배로 바꿔 봐요(소리 높이는 그대로) */
    player: function (cur) {
      var ids = vidIds(cur), groups = [], chap = VIDEOS[vid.id][5];
      ids.forEach(function (id) { if (groups.indexOf(VIDEOS[id][0]) < 0) groups.push(VIDEOS[id][0]); });
      if (ids.length < 2) groups = [];   /* 한 편이면 고르기 단추 없음 */
      return '<div class="view vid"><video id="vid-el" controls preload="metadata" playsinline poster="' + IMG + 'poster-' + vid.id + '.jpg" src="media/' + vid.id + '.mp4" aria-label="' + esc(vidTitle(vid.id)) + '"></video>' +
        '<div class="vid-ctl">' + groups.map(function (g) {
          return '<div class="tabs" role="group" aria-label="' + g + '"><span class="lbl">' + g + '</span>' + ids.filter(function (id) { return VIDEOS[id][0] === g; }).map(function (id) {
            return '<button class="tab" type="button" data-vid="' + id + '" aria-pressed="' + (id === vid.id) + '" aria-label="' + g + ' ' + VIDEOS[id][1] + ' · ' + VIDEOS[id][2] + '">' + VIDEOS[id][1].replace('장', '') + '</button>';
          }).join('') + '</div>';
        }).join('') +
        '<div class="tabs" role="group" aria-label="재생 속도"><span class="lbl">속도</span>' + RATES.map(function (r) {
          return '<button class="tab" type="button" data-rate="' + r + '" aria-pressed="' + (r === vid.rate) + '">' + r + '×</button>';
        }).join('') + '</div></div>' +
        '<span class="cap" id="vid-cap">' + esc(vidLabel(vid.id) + ' · ' + VIDEOS[vid.id][2]) + '</span>' +
        (chap ? '<ol class="vid-chap" aria-label="목차">' + chap.map(function (c) {
          return '<li><button type="button" data-seek="' + c[0] + '"><span class="t">' + esc(c[1]) + '</span><span class="m">' + clock(c[0]) + '</span></button></li>';
        }).join('') + '</ol>' : '') + '</div>';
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
    soon: function () {
      return '<div class="view soon"><b>준비 중</b><span>자료가 추가되면 여기에 미리보기가 표시됩니다.</span></div>';
    }
  };

  /* 받기 목록: <details> 라서 스크립트 없이도 열리고, 링크마다 받을 때 이름(download)이 붙어요 */
  var DL_ICON = '<svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2.5v8M4.5 7.5L8 11l3.5-3.5M3 13.5h10"></path></svg>';
  function dlMenu(label, items) {
    if (!items.length) return '';
    return '<details class="p-dl"><summary class="p-btn small">' + DL_ICON + ' ' + esc(label) + '</summary><ul class="p-dl-list">' +
      items.map(function (x) {
        return '<li><a href="' + esc(x.href) + '" download="' + esc(x.name) + '"><span class="t">' + esc(x.label) + '</span><span class="m">' + esc(x.meta) + '</span></a></li>';
      }).join('') + '</ul></details>';
  }
  function fileMenu(label, ids) {
    var lib = window.KUCE_BOOKS;
    return dlMenu(label, ids.map(function (id) {
      var f = lib && lib.file(id);
      return f ? { href: f.href, name: f.name, label: f.label, meta: (f.pages ? f.pages + '쪽 · ' : '') + f.size } : null;
    }).filter(Boolean));
  }
  function videoMenu(label, ids) {
    return dlMenu(label, ids.map(function (id) {
      var v = VIDEOS[id];
      return { href: 'media/' + id + '.mp4', name: vidName(id), label: vidLabel(id), meta: v[2] + ' · ' + v[3] };
    }));
  }

  function chipsOf(c) {
    return ((c.card || {}).chips || []).map(function (x) { return '<span class="p-stat">' + esc(x[0]) + ' <b>' + esc(x[1]) + '</b></span>'; }).join('');
  }
  function actsOf(c) {
    var k = c.card || {};
    var acts = [];
    if (k.href) acts.push('<a class="p-btn" href="' + esc(k.href) + '">' + esc(k.go || '사이트 열기') + ' ' + ARROW + '</a>');
    var row = [];
    if (k.files) row.push(fileMenu('교재 PDF ' + k.files.length + '권', k.files));
    if (k.docs) row.push(fileMenu('문서 ' + k.docs.length + '건', k.docs));
    if (k.videos) row.push(videoMenu('영상 ' + k.videos.length + '편', k.videos));
    if (row.length) acts.push('<div class="p-dl-row">' + row.join('') + '</div>');
    if (!acts.length) acts.push('<span class="p-btn off">' + esc(k.off || '준비 중') + '</span>');
    return acts.join('');
  }
  function card(c, i) {
    var k = c.card || {};
    var on = c.id === state.course;
    var chips = chipsOf(c), act = actsOf(c);
    return '<div class="p-door p-course' + (on ? ' on' : '') + '">' +
      '<button class="p-pick" type="button" data-act="course" data-id="' + esc(c.id) + '" aria-pressed="' + on + '" aria-label="' + esc(c.title) + ' 과목으로 들어가기"></button>' +
      (CARD_MEDIA[k.media] || CARD_MEDIA.soon)() +
      '<div class="p-db"><div class="p-dh"><span class="p-ds">' + esc(c.sem) + ' · 과목</span><span class="p-no">0' + (i + 1) + '</span></div>' +
      '<h3 class="p-dt">' + esc(c.title) + '</h3><p class="p-ds">' + esc(c.sub) + '</p><div class="p-stats">' + chips + '</div>' +
      '<span class="p-gap"></span><div class="p-acts">' + act + '</div></div></div>';
  }

  /* 자료 판 아래쪽 동작: 사이트 링크, 받을 PDF(한 권이면 단추, 여러 권이면 목록), 영상이면 지금 영상 받기 */
  function matAction(m) {
    if (m.href) return '<a class="btn-link" href="' + esc(m.href) + '"' + (/^https?:/.test(m.href) ? ' rel="noopener"' : '') + '>' + esc(m.link || '사이트 열기 →') + '</a>';
    if (m.view === 'player') vidIds(m);
    if (m.view === 'player') return '<a class="btn-link" id="vid-dl" href="media/' + vid.id + '.mp4" download="' + esc(vidName(vid.id)) + '">' + DL_ICON + ' 이 영상 받기 · ' + esc(VIDEOS[vid.id][3]) + '</a>';
    if (m.docs) return fileMenu('문서 ' + m.docs.length + '건 받기', m.docs);
    var lib = window.KUCE_BOOKS, books = m.books || [];
    if (books.length === 1 && lib) {
      var f = lib.file(books[0]);
      if (f) return '<a class="btn-link" href="' + esc(f.href) + '" download="' + esc(f.name) + '">' + DL_ICON + ' PDF 받기 · ' + esc(f.size) + '</a>';
      var b = lib.get(books[0]);
      return '<span class="badge">' + esc(b && b.withheld ? 'PDF · 내려받기 없음(수업 원문 포함)' : (m.badge || m.meta || '')) + '</span>';
    }
    if (books.length > 1) {
      var have = books.filter(function (id) { return lib && lib.file(id); });
      if (have.length) return fileMenu('PDF ' + have.length + '권 받기', have);
    }
    return '<span class="badge">' + esc(m.badge || m.meta || '') + '</span>';
  }

  /* 1단계: 학기 문. 과목 수와 받을 수 있는 교재 · 영상 · 문서 수를 자료에서 세어요 */
  function semDoor(s, i) {
    var info = SEM_INFO[s], list = inSem(s).filter(function (c) { return c.id !== 'next'; });
    var nFiles = 0, nVids = 0, nDocs = 0;
    list.forEach(function (c) { var k = c.card || {}; nFiles += (k.files || []).length; nVids += (k.videos || []).length; nDocs += (k.docs || []).length; });
    var stats = [];
    if (list.length) stats.push(['과목', list.length + '개']);
    if (nFiles) stats.push(['교재 PDF', nFiles + '권']);
    if (nVids) stats.push(['영상', nVids + '편']);
    if (nDocs) stats.push(['문서', nDocs + '건']);
    if (!nFiles && !nVids) stats.push(['상태', list.length ? '정리 예정' : '추가 예정']);
    var media = s === '1-2' ? '<div class="p-media p-fan" aria-hidden="true"><img src="' + IMG + 'cover-calc-concept.jpg" width="368" height="520" alt=""><img src="' + IMG + 'cover-em2-main.jpg" width="368" height="520" alt=""><img src="' + IMG + 'cover-bio-concept.jpg" width="368" height="520" alt=""></div>'
      : '<div class="p-media p-semno" aria-hidden="true"><b>' + s + '</b><span>' + esc(info.en) + '</span></div>';
    var body = '<div class="p-db"><div class="p-dh"><span class="p-ds">' + esc(info.when) + '</span><span class="p-no">0' + (i + 1) + '</span></div>' +
      '<h3 class="p-dt">' + esc(info.name) + '</h3><p class="p-ds">' + esc(list.map(function (c) { return c.title; }).join(' · ') || '과목 추가 예정') + '</p>' +
      '<p class="p-dd">' + esc(info.note) + '</p><div class="p-stats">' + stats.map(function (x) { return '<span class="p-stat">' + esc(x[0]) + ' <b>' + esc(x[1]) + '</b></span>'; }).join('') + '</div>' +
      '<span class="p-gap"></span>';
    if (!list.length) return '<div class="p-door soon">' + media + body + '<span class="p-btn off">추가 예정</span></div></div>';
    return '<a class="p-door" href="#' + s + '">' + media + body + '<span class="p-btn">들어가기 ' + ARROW + '</span></div></a>';
  }
  /* 큰 제목 · 위치 줄: 단계마다 바꿔요 */
  function hero(c) {
    var crumbs = '<a href="index.html">KUCE26</a> &nbsp;›&nbsp; <a href="personal.html">개인 작업</a> &nbsp;›&nbsp; ', title, lead;
    if (state.level === 'home') {
      crumbs += '교재 제작';
      title = '교재 제작&ensp;STUDY BANK';
      lead = '학기별로 만든 과목 교재와 자료를 모았습니다. 학기를 고르면 그 학기 과목으로, 과목을 고르면 그 과목 자료로 들어갑니다.';
    } else {
      var info = SEM_INFO[state.sem];
      crumbs += '<a href="#">교재 제작</a> &nbsp;›&nbsp; ';
      if (state.level === 'sem') {
        crumbs += esc(info.name);
        title = esc(info.name) + '&ensp;' + esc(info.en);
        lead = '과목을 고르면 그 과목 자료로 들어갑니다. 사이트가 있는 과목은 카드에서 바로 넘어갈 수 있습니다.';
      } else {
        crumbs += '<a href="#' + state.sem + '">' + esc(info.name) + '</a> &nbsp;›&nbsp; ' + esc(c.title);
        title = esc(c.title);
        lead = esc(info.name) + ' · ' + esc(c.sub);
      }
    }
    $('crumbs').innerHTML = crumbs;
    $('hero-title').innerHTML = title;
    $('hero-lead').innerHTML = lead;
    document.title = (state.level === 'home' ? '교재 제작' : state.level === 'sem' ? SEM_INFO[state.sem].name + ' · 교재 제작' : c.title + ' · 교재 제작') + ' · KUCE26';
  }

  function render() {
    var curCourse = byId(COURSES, state.course) || COURSES[0];
    var curMat = byId(curCourse.mats, state.mat) || curCourse.mats[0];
    hero(curCourse);
    $('lv-home').hidden = state.level !== 'home';
    $('lv-sem').hidden = state.level !== 'sem';
    $('lv-course').hidden = state.level !== 'course';
    if (state.level === 'home') { $('sem-doors').innerHTML = SEMS.map(semDoor).join(''); return; }
    if (state.level === 'course') {
      $('course-bar').innerHTML = '<div class="p-stats">' + chipsOf(curCourse) + '</div><div class="p-cacts">' + actsOf(curCourse) + '</div>';
    }

    $('sem-tabs').innerHTML = SEMS.map(function (s) {
      return '<button type="button" data-act="sem" data-id="' + s + '" aria-pressed="' + (s === state.sem) + '">' + s + '</button>';
    }).join('');
    var list = inSem(state.sem);
    var n = list.filter(function (c) { return c.id !== 'next'; }).length;
    $('sem-count').innerHTML = state.sem + '학기 <b>' + (n ? n + '과목' : '추가 예정') + '</b>';
    $('course-cards').innerHTML = list.map(card).join('');

    $('feat-title').textContent = curMat.feat;
    var matTabs = $('mat-tabs');
    if (curCourse.mats.length > 1) {
      matTabs.hidden = false;
      matTabs.innerHTML = '<span class="lbl">자료</span>' + curCourse.mats.map(function (m) { return tab('mat', m.id, m.label, m.id === curMat.id); }).join('');
    } else {
      matTabs.hidden = true;
      matTabs.innerHTML = '';
    }
    if (curMat.id !== shownView) {
      shownView = curMat.id;
      $('feat-view').innerHTML = (VIEWS[curMat.view] || VIEWS.soon)(curMat);
      var ve = $('vid-el');
      if (ve) { applyRate(ve); ve.addEventListener('loadedmetadata', function () { applyRate(ve); }); }
    }
    $('feat-tags').textContent = curMat.tags || '';
    $('feat-action').innerHTML = matAction(curMat);

    $('detail-head').textContent = curMat.head;
    $('detail-rows').innerHTML = curMat.rows.map(function (r) {
      return '<div class="kv"><div class="kv-line"><span class="k">' + esc(r[0]) + '</span><b class="v">' + esc(r[1]) + '</b></div>' +
        (r.length > 2 ? '<div class="kv-bar"><i style="width: ' + r[2] + '%"></i></div>' : '<div class="kv-hair"></div>') + '</div>';
    }).join('');
    $('detail-foot').textContent = curMat.foot || '';
  }

  function go(h) {
    if (location.hash.slice(1) === h) fromHash();
    else location.hash = h;
  }
  function pick(act, id, from) {
    if ((act === 'sem' || act === 'course') && from) { go(id); return; }
    if (act === 'sem') {
      var first = inSem(id)[0];
      if (!first) return;
      state.level = 'sem'; state.sem = id;
    } else if (act === 'course') {
      var c = byId(COURSES, id);
      if (!c) return;
      state.level = 'course'; state.sem = c.sem; state.course = c.id; state.mat = c.mats[0].id;
    } else if (act === 'mat') {
      state.mat = id;
    } else {
      return;
    }
    render();
    /* 다시 그리면 누른 단추가 새로 만들어지니, 키보드 위치를 같은 단추로 돌려놓아요 */
    if (from) {
      var again = document.querySelector('[data-act="' + act + '"][data-id="' + id + '"]');
      if (again) again.focus({ preventScroll: true });
    }
  }

  /* 주소 끝의 #학기 · #과목 */
  function fromHash() {
    var h;
    try { h = decodeURIComponent((location.hash || '').slice(1)); } catch (e) { h = ''; }
    var before = state.level + state.sem + state.course;
    if (SEMS.indexOf(h) >= 0) pick('sem', h);
    else if (byId(COURSES, h)) pick('course', h);
    else {   /* 자료 id(#cm-video 등) */
      for (var i = 0; i < COURSES.length; i++) {
        if (byId(COURSES[i].mats, h)) { pick('course', COURSES[i].id); pick('mat', h); break; }
      }
      if (i === COURSES.length) { state.level = 'home'; render(); }   /* 빈 주소 · 모르는 주소는 학기 고르기 */
    }
    /* 단계나 과목이 바뀌었으면 맨 위에서 보여 줘요 */
    if (before !== state.level + state.sem + state.course) {
      window.scrollTo(0, 0);
      /* 키보드로 들어온 사람도 새 화면의 제목에서 시작하게 초점을 옮겨요 */
      if (ready) $('hero-title').focus({ preventScroll: true });
    }
  }

  function applyRate(v) { if (v) { v.defaultPlaybackRate = vid.rate; v.playbackRate = vid.rate; } }
  function pickVideo(id) {
    if (!VIDEOS[id] || id === vid.id) return;
    vid.id = id;
    var v = $('vid-el');
    if (v) {
      v.poster = IMG + 'poster-' + id + '.jpg';
      v.src = 'media/' + id + '.mp4';
      v.setAttribute('aria-label', vidTitle(id));
      applyRate(v);
    }
    document.querySelectorAll('[data-vid]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-vid') === id)); });
    var cap = $('vid-cap'); if (cap) cap.textContent = vidLabel(id) + ' · ' + VIDEOS[id][2];
    var dl = $('vid-dl');
    if (dl) { dl.href = 'media/' + id + '.mp4'; dl.setAttribute('download', vidName(id)); dl.lastChild.textContent = ' 이 영상 받기 · ' + VIDEOS[id][3]; }
  }
  function pickRate(r) {
    if (RATES.indexOf(r) < 0) return;
    vid.rate = r;
    applyRate($('vid-el'));
    document.querySelectorAll('[data-rate]').forEach(function (b) { b.setAttribute('aria-pressed', String(+b.getAttribute('data-rate') === r)); });
  }

  function start() {
    var page = $('study');
    if (!page || !$('feat-view')) return;
    page.addEventListener('click', function (e) {
      var vb = e.target.closest ? e.target.closest('[data-vid],[data-rate],[data-seek]') : null;
      if (vb) {
        if (vb.hasAttribute('data-seek')) {   /* 목차: 그 자리로 가서 재생 */
          var ve = $('vid-el');
          if (ve) { ve.currentTime = +vb.getAttribute('data-seek'); var pr = ve.play(); if (pr && pr.catch) pr.catch(function () {}); }
        } else if (vb.hasAttribute('data-vid')) pickVideo(vb.getAttribute('data-vid'));
        else pickRate(+vb.getAttribute('data-rate'));
        return;
      }
      var b = e.target.closest ? e.target.closest('[data-act]') : null;
      if (b && page.contains(b)) pick(b.getAttribute('data-act'), b.getAttribute('data-id'), b);
    });
    render();
    window.addEventListener('hashchange', fromHash);
    fromHash();
    ready = true;
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
