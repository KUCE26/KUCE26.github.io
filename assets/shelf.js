/* KUCE26 서가 — 책 꺼내기, 책장 기울이기, 책 펼치기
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

  /* 펼치기 */
  function openBook(book) {
    var dialog = document.getElementById(book.getAttribute('aria-controls'));
    if (!dialog) return;
    lift(null);
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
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

  /* 책 바깥(어두운 부분)을 누르면 덮는다. 덮은 뒤에는 책을 책장에 다시 꽂는다 */
  Array.prototype.forEach.call(document.querySelectorAll('.open-book'), function (dialog) {
    dialog.addEventListener('click', function (e) {
      if (e.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', function () { lift(null); });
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
