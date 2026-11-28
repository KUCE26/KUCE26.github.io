/* KUCE26 서가 — 책 꺼내기, 책장 기울이기, 책 펼치기·덮기
   기록을 남기지 않는다(localStorage 안 씀). 같은 주소를 쓰는 다른 사이트의 기록과 섞이지 않게 하려는 것. */
(function () {
  'use strict';

  var books = Array.prototype.slice.call(document.querySelectorAll('.book'));
  var caption = document.getElementById('caption');
  var stage = document.getElementById('stage');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  /* 터치 기기에는 커서가 없으므로 안내 문구를 바꾼다 */
  if (caption && !finePointer) caption.textContent = '책을 누르면 목차가 펼쳐져요.';
  var restText = caption ? caption.textContent : '';

  /* 펼치고 덮는 단계별 시간(ms). shelf.css의 transition과 맞춘다 */
  var T = reduce ? { enter: 0, open: 0, close: 0, leave: 0 } : { enter: 450, open: 820, close: 820, leave: 420 };
  var busy = false;
  /* 펼치기·덮기 차례 번호. 움직이는 도중에 dialog가 닫히면(Esc를 빠르게 두 번 등)
     남은 단계를 버리고 곧바로 다른 책을 펼칠 수 있게 한다 */
  var run = 0;
  var STALE = {};
  function alive(my) { if (my !== run) throw STALE; }
  function ignoreStale(e) { if (e !== STALE) throw e; }

  function wait(ms) { return new Promise(function (done) { setTimeout(done, ms); }); }
  function reflow(el) { return el.offsetWidth; }
  function bookFor(dialog) { return document.querySelector('.book[aria-controls="' + dialog.id + '"]'); }

  /* 꺼내기: 올린 책은 0, 이웃은 -2~2 */
  function lift(index) {
    books.forEach(function (book, j) {
      var d = index === null ? null : j - index;
      if (d === null || Math.abs(d) > 2) book.removeAttribute('data-near');
      else book.setAttribute('data-near', String(d));
    });
    if (!caption) return;
    if (index === null) { caption.textContent = restText; return; }
    var book = books[index];
    var title = document.createElement('b');
    title.textContent = book.querySelector('.spine-num').textContent + ' ' + book.querySelector('.spine-title').textContent;
    caption.textContent = '';
    caption.appendChild(title);
    caption.appendChild(document.createTextNode(' — 누르면 목차가 펼쳐져요'));
  }

  function drop(index) {
    if (books[index].getAttribute('data-near') === '0') lift(null);
  }

  /* 펼치기: 책장에서 빠짐 → 덮인 책이 앞으로 → 표지가 열림 */
  function openBook(book) {
    var dialog = document.getElementById(book.getAttribute('aria-controls'));
    if (!dialog || busy || dialog.open) return;
    busy = true;
    var my = ++run;
    lift(null);
    book.classList.add('is-out');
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
      /* 같은 모양의 평면으로 바꿀 때 transition이 돌면 표지가 한 번 뒤집히며
         왼쪽 면이 잠깐 사라진다. 움직임 없이 한 번에 바꾼다 */
      dialog.classList.add('no-anim');
      dialog.classList.add('is-settled');
      reflow(dialog);
      dialog.classList.remove('no-anim');
      busy = false;
    }).catch(ignoreStale);
  }

  /* 덮기: 표지가 닫힘 → 책이 멀어짐 → 책장에 다시 꽂힘 */
  function closeBook(dialog) {
    if (busy || !dialog.open) return;
    busy = true;
    var my = ++run;
    var book = bookFor(dialog);
    /* 평면으로 바꿔 둔 것을 같은 모양의 3D로 되돌린다(움직임 없이) */
    dialog.classList.add('no-anim');
    dialog.classList.remove('is-settled');
    reflow(dialog);
    dialog.classList.remove('no-anim');
    reflow(dialog);
    dialog.setAttribute('data-phase', 'closed');
    wait(T.close).then(function () {
      alive(my);
      dialog.setAttribute('data-phase', 'enter');
      if (book) book.classList.remove('is-out');
      return wait(T.leave);
    }).then(function () {
      alive(my);
      busy = false;
      if (typeof dialog.close === 'function') dialog.close();
      else { dialog.removeAttribute('open'); finish(dialog); }
    }).catch(ignoreStale);
  }

  function finish(dialog) {
    run++;
    busy = false;
    var book = bookFor(dialog);
    if (book) book.classList.remove('is-out');
    dialog.classList.remove('is-settled', 'no-anim');
    dialog.removeAttribute('data-phase');
    lift(null);
  }

  books.forEach(function (book, i) {
    /* 마우스가 있는 기기에서만 올리기 효과를 건다.
       (터치 기기에서 첫 탭이 올리기로만 처리되고 펼쳐지지 않는 일을 막는다) */
    if (finePointer) {
      book.addEventListener('mouseenter', function () { lift(i); });
      book.addEventListener('mouseleave', function () { drop(i); });
    }
    book.addEventListener('focus', function () { lift(i); });
    book.addEventListener('blur', function () { drop(i); });
    book.addEventListener('click', function () { openBook(book); });
  });

  Array.prototype.forEach.call(document.querySelectorAll('.open-book'), function (dialog) {
    /* 책 바깥(어두운 부분)을 누르면 덮는다 */
    dialog.addEventListener('click', function (e) {
      if (e.target === dialog || e.target.classList.contains('book-pos')) closeBook(dialog);
    });
    var closeButton = dialog.querySelector('.close');
    if (closeButton) closeButton.addEventListener('click', function () { closeBook(dialog); });
    /* Esc도 덮는 움직임을 거친다 */
    dialog.addEventListener('cancel', function (e) {
      e.preventDefault();
      closeBook(dialog);
    });
    /* 어떤 방법으로 닫혔든 책을 책장에 다시 꽂는다 */
    dialog.addEventListener('close', function () { finish(dialog); });
  });

  /* 책장 기울이기: 마우스가 있는 기기에서만 */
  if (stage && finePointer && !reduce) {
    var frame = 0;
    var next = null;
    stage.addEventListener('mousemove', function (e) {
      var r = stage.getBoundingClientRect();
      next = {
        tx: Math.round(-((e.clientY - r.top) / r.height - 0.5) * 50) / 10,
        ty: Math.round(((e.clientX - r.left) / r.width - 0.5) * 80) / 10
      };
      if (frame) return;
      frame = window.requestAnimationFrame(function () {
        frame = 0;
        stage.style.setProperty('--tx', next.tx);
        stage.style.setProperty('--ty', next.ty);
      });
    });
    stage.addEventListener('mouseleave', function () {
      stage.style.setProperty('--tx', 0);
      stage.style.setProperty('--ty', 0);
    });
  }
})();
