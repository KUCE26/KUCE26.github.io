/* KUCE26 첫 화면 — 위 큰 상자의 작업 기록과 CRP 문.
   - 작업 기록은 index.html 의 #log-list 한 곳에만 적어요(새 기록은 맨 위에 한 줄).
     스크립트가 앞의 6건으로 가로선을 만들고, 전체 목록은 「전체 기록 보기」로 펼쳐요.
     스크립트가 꺼져 있으면 전체 목록이 처음부터 보여요.
   - CRP 문: 마우스가 있는 넓은 화면에서 문에 처음 올리거나 초점을 주면
     Right Guard 메타버스(주소에 # 없이 열면 자동 시연)를 그림 칸에 끼워 넣어요.
     좁은 화면 · 손가락 화면 · 움직임 줄이기 · 데이터 절약에서는 정지 화면 그대로예요.
   - 기록을 남기지 않아요(localStorage 안 씀). */
(function () {
  'use strict';

  document.documentElement.classList.add('js');

  var KEEP = 6;

  function setupLog() {
    var list = document.getElementById('log-list');
    var all = document.getElementById('log-all');
    var btn = document.getElementById('log-toggle');
    if (!list || !all || !btn) return;
    var items = Array.prototype.slice.call(list.children);
    var recent = items.slice(0, KEEP).reverse();
    var track = document.createElement('ol');
    track.className = 'p-track';
    track.setAttribute('aria-label', '최근 작업 ' + recent.length + '건');
    recent.forEach(function (li, i) {
      var d = li.querySelector('.d');
      var e = li.querySelector('.e');
      var row = document.createElement('li');
      if (i === recent.length - 1) row.className = 'now';
      var time = document.createElement('time');
      time.className = 'd';
      if (d && d.getAttribute('datetime')) time.setAttribute('datetime', d.getAttribute('datetime'));
      time.textContent = d ? d.textContent : '';
      var dot = document.createElement('span');
      dot.className = 'n';
      dot.setAttribute('aria-hidden', 'true');
      var text = document.createElement('span');
      text.className = 'e';
      text.textContent = e ? e.textContent : '';
      row.appendChild(time);
      row.appendChild(dot);
      row.appendChild(text);
      track.appendChild(row);
    });
    all.parentNode.insertBefore(track, all);
    all.tabIndex = -1;
    if (items.length <= KEEP) { all.hidden = true; return; }
    var open = false;
    function apply() {
      all.hidden = !open;
      btn.setAttribute('aria-expanded', String(open));
      btn.textContent = open ? '전체 기록 접기' : '전체 기록 보기 (' + items.length + '건)';
    }
    btn.hidden = false;
    apply();
    btn.addEventListener('click', function () {
      open = !open;
      apply();
      if (open) all.focus({ preventScroll: true });
    });
  }

  /* 시연 문(data-demo)마다: 넓은 화면 · 마우스에서 처음 올리거나 초점이 가면 그 시연을 끼워 넣어요 */
  function setupDemo() {
    var doors = document.querySelectorAll('.p-door[data-demo]');
    for (var i = 0; i < doors.length; i++) setupDemoDoor(doors[i]);
  }
  function setupDemoDoor(door) {
    var media = door.querySelector('.p-media');
    var pill = door.querySelector('.p-live span');
    var mq = window.matchMedia('(min-width: 1100px) and (hover: hover) and (pointer: fine)');
    var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    var done = false;
    function ok() {
      var saver = navigator.connection && navigator.connection.saveData;
      return mq.matches && !calm.matches && !saver;
    }
    function play() {
      if (done || !media || !ok()) return;
      done = true;
      var f = document.createElement('iframe');
      f.src = door.getAttribute('data-demo');
      f.title = door.getAttribute('data-demo-title') || 'Right Guard 메타버스 자동 시연';
      f.loading = 'lazy';
      f.tabIndex = -1;
      f.setAttribute('aria-hidden', 'true');
      media.appendChild(f);
      media.classList.add('live');
      if (pill) pill.textContent = '자동 시연 재생 중';
    }
    door.addEventListener('pointerenter', play);
    door.addEventListener('focus', play);
  }

  function start() {
    setupLog();
    setupDemo();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
