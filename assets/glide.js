/* 링크로 가는 이동 — 회사소개(/company/) · 홈페이지 예약 방법(/2027/booking/)이 같이 쓴다(2026-12-14 · Min 「회사소개랑 예약 방법 페이지도 같은 방식으로 맞춰줘」).
   /2027/ 은 같은 장치를 사진 스크립트 안에 갖고 있다(사진 줄을 여는 일과 얽혀 있어 따로 둔다) — 고칠 때는 두 곳을 같이 본다.

   ① 문서를 여는 동안에는 부드러운 이동을 켜지 않는다 — CSS 는 html.smooth{scroll-behavior:smooth}, 클래스는 load 뒤에 여기서 붙인다.
      링크로 열면(…/company/#fc-yamanami · …/2027/booking/#check) 맨 위에서 미끄러져 내려오지 않고 그 자리에서 바로 열린다.
      <head> 의 한 줄 스크립트가 붙인 html.to-hash(본문 가림)는 자리를 잡은 뒤 여기서 뗀다(못 떼도 CSS 가 1.5초 뒤에 연다).
   ② 손대지 않은 동안 본문 높이가 바뀌면(글꼴이 늦게 옴 · 언어 바꾸기) 목적지를 제자리에 붙든다(pin · 그리기 전에 바로 옮긴다).
      휠 · 터치 · 키 · 누르기가 오면 놓고, 그런 신호 없이 다른 데로 간 경우(브라우저의 찾기 · iOS 상태 표시줄 · 스크롤바)도 끌어오지 않는다.
   ③ 페이지 안 링크는 브라우저 기본 이동 그대로(막지 않는다 — 주소 · 뒤로 가기 · 초점). 다만 멀면 목적지 근처까지 바로 옮기고 마지막만 미끄러진다(lead).
   ④ 뒤로 · 앞으로 · 새로고침에는 끼어들지 않는다(브라우저가 보던 자리를 되돌린다).

   페이지가 정할 수 있는 것:
     window.MT_GLIDE_FIND = function (id) { return 요소 | null }   // 주소의 #이름이 그대로는 없을 때(예약 방법의 #check → 보는 쪽 절)
   페이지가 쓸 수 있는 것:
     window.MT_GLIDE_TOP()                                        // 「맨 위로」 — 멀면 맨 위 근처까지 바로 옮기고 마지막만 미끄러진다 */
(function () {
  'use strict';
  var root = document.documentElement;
  var LEAD = 0.7;                                    // 멀리 갈 때 마지막에 미끄러질 거리 = 화면 높이의 이만큼(최대 640px). 0 이면 끈다
  var rolling = false, rollTimer = 0, touching = false, booting = true, clickedAt = 0;
  var want = null;                                   // 가려는 곳 {el, tries, since, arrived}

  function find(hash) {
    try {
      var id = hash && hash.length > 1 ? decodeURIComponent(hash.slice(1)) : '';
      if (!id) return null;
      var el = document.getElementById(id);
      if (!el && typeof window.MT_GLIDE_FIND === 'function') el = window.MT_GLIDE_FIND(id);
      return el && el.getClientRects().length ? el : null;      // 숨겨진 것(다른 화면용 절)은 목적지가 아니다
    } catch (e) { return null; }
  }
  function go(el) { want = el ? { el: el, tries: 0, since: Date.now(), arrived: false } : null; }
  function smoothOn() { return getComputedStyle(root).scrollBehavior === 'smooth'; }
  function jump(y) {                                 // 부드러운 이동 설정과 상관없이 바로 옮긴다
    var was = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    window.scrollTo(0, y);
    root.style.scrollBehavior = was;
  }
  function pageTop(el) {                             // 문서 맨 위에서의 자리 — offsetTop 으로 잰다(나타나는 움직임(transform)에 흔들리지 않는다)
    var y = 0;
    for (var n = el; n; n = n.offsetParent) { y += n.offsetTop; if (n !== el) y += n.clientTop; }
    return y;
  }
  function offBy(el) {                               // 목적지가 제자리(scroll-margin 만큼 아래)에 오려면 얼마나 더 내려가야 하나
    var max = Math.max(0, root.scrollHeight - window.innerHeight);
    var y = Math.max(0, Math.min(pageTop(el) - (parseFloat(getComputedStyle(el).scrollMarginTop) || 0), max));
    return y - window.pageYOffset;
  }
  function pin() {
    if (!want || touching || (rolling && !booting)) return;
    if (!want.el.getClientRects().length) { want = null; return; }      // 목적지가 숨었다(화면 전환)
    var d = offBy(want.el);
    if (Math.abs(d) > 1) jump(window.pageYOffset + d);
    else if (!rolling) want.arrived = true;
  }
  function leadRun() { return Math.min(window.innerHeight * LEAD, 640); }
  function lead(el) {                                // 브라우저가 기본 이동을 시작한 뒤에 부른다(방문 기록에는 떠나기 전 자리가 남는다)
    if (!LEAD || booting || !smoothOn()) return;
    var d = offBy(el), run = leadRun();
    if (Math.abs(d) <= run * 2) return;              // 가까우면 그대로 미끄러진다
    jump(window.pageYOffset + d - (d > 0 ? run : -run));
    el.scrollIntoView();
  }
  window.MT_GLIDE_TOP = function () {
    want = null;
    var sm = smoothOn();
    if (LEAD && sm && window.pageYOffset > leadRun() * 2) jump(leadRun());
    window.scrollTo({ top: 0, behavior: sm ? 'smooth' : 'auto' });   // 숫자 둘로 부르면(scrollTo(0, 0)) 미끄러지지 않고 바로 간다 — 애니메이션 줄이기면 바로
  };

  function settled() {                               // 멈췄다 — 목적지에 와 있나
    rolling = false;
    if (touching || !want) return;
    if (!want.el.getClientRects().length) { want = null; return; }
    var d = offBy(want.el);
    if (Math.abs(d) <= 3) { want.arrived = true; return; }
    /* 도착한 뒤에(또는 떠난 지 한참 뒤에) 다른 자리에서 멈췄다 — 우리가 보낸 이동이 아니다. 끌어오지 않고 놓는다 */
    if (!booting && (want.arrived || Date.now() - want.since > 4000)) { want = null; return; }
    if (booting || want.tries >= 2 || !smoothOn()) { jump(window.pageYOffset + d); return; }
    want.tries++;
    want.el.scrollIntoView();
  }
  function stopped() {                               // 정말 멈췄나 — 두 프레임 사이에 자리가 그대로일 때만
    var y0 = window.pageYOffset;
    requestAnimationFrame(function () { requestAnimationFrame(function () {
      if (Math.abs(window.pageYOffset - y0) > 0.5) { clearTimeout(rollTimer); rollTimer = setTimeout(stopped, 140); return; }
      settled();
    }); });
  }
  window.addEventListener('scroll', function () {
    rolling = true;
    clearTimeout(rollTimer);
    rollTimer = setTimeout(stopped, 140);
  }, { passive: true });
  window.addEventListener('scrollend', function () { clearTimeout(rollTimer); stopped(); });
  ['wheel', 'keydown', 'pointerdown'].forEach(function (t) {
    window.addEventListener(t, function () { want = null; }, { passive: true, capture: true });
  });
  window.addEventListener('touchstart', function () { want = null; touching = true; }, { passive: true, capture: true });
  ['touchend', 'touchcancel'].forEach(function (t) {
    window.addEventListener(t, function () { touching = false; }, { passive: true, capture: true });
  });
  /* 페이지 안 링크(#…)를 눌렀다 — 가려는 곳을 적어 둔다. 주소가 바뀌면 hashchange 가 lead 를 부르고,
     같은 링크를 다시 누른 경우(주소가 그대로라 hashchange 가 없다)만 여기서 기본 동작 바로 뒤에 부른다 */
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target && e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (!a || a.target === '_blank') return;
    var href = a.getAttribute('href'), el = find(href);
    if (!el) return;
    go(el);
    clickedAt = Date.now();
    if (location.hash === href) setTimeout(function () { if (want && want.el === el) lead(el); }, 0);
  });
  /* 방금 누른 링크면 멀 때 근처까지 건너뛴다. 그 밖(뒤로 · 앞으로 · 주소창)에는 끼어들지 않는다(popstate 는 링크를 눌러도 오므로 못 쓴다) */
  window.addEventListener('hashchange', function () {
    var el = find(location.hash);
    if (want && want.el === el && Date.now() - clickedAt < 1500) lead(el);
    else want = null;
  });
  if (typeof ResizeObserver === 'function' && document.body) new ResizeObserver(pin).observe(document.body);
  window.addEventListener('pageshow', function (e) { if (e.persisted) want = null; });

  /* 문서를 여는 동안 — 링크로 열었으면 지금 바로 그 자리로. 새로고침 · 뒤로/앞으로 왔을 때는 끼어들지 않는다 */
  var nav = (window.performance && performance.getEntriesByType) ? performance.getEntriesByType('navigation')[0] : null;
  if (!nav || nav.type === 'navigate') { go(find(location.hash)); pin(); }
  root.classList.remove('to-hash');
  function endBoot() {
    if (!booting) return;
    pin();
    booting = false;
    root.classList.add('smooth');
  }
  if (document.readyState === 'complete') requestAnimationFrame(endBoot);
  else window.addEventListener('load', function () { requestAnimationFrame(function () { requestAnimationFrame(endBoot); }); });
  setTimeout(endBoot, 8000);
})();
