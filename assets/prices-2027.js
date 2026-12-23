/* 2027 요금 · 혜택 · 조건 + 체류 일정 · 이동 시간의 단일 출처(2026-12-09 · Min 「요금 상자부터 한 곳으로 묶는 거 진행해줘」 → 「체류 일정이랑 이동 시간도 한 곳으로 묶어줘」)
   ─────────────────────────────────────────────────────────────────────────────
   이 파일의 ITEMS 를 고치면 네 페이지의 요금 상자가 같이 바뀐다:
     /2027/          숙소 카드의 .lg-price[data-price]
     /about/         운영 일정 상자의 .tour-price[data-price]
     /reserve/       상품 상세 요금 상자 · 목록 카드 한 줄 · 금액 계산(RES 의 t · tWe · s · pkg 를 여기서 받는다)
     /2027/booking/  인원 수 단계의 「숙소별 요금 · 인원 조건」 목록([data-price-list])
   체류 일정 · 이동 시간은 아래 TRIP 을 고친다:
     /2027/    숙소 카드 요금 상자의 첫 줄 「체류 일정」(자동 · 덧붙일 말은 data-price-stay-note) · 「도착 공항」 [data-move]
     /2027/booking/  「숙소별 요금 · 인원 조건」 목록의 숙소마다 「체류 일정」 줄(자동)
     /about/   운영 일정 줄 [data-stay-rows] · 🚌 이동 시간 줄 [data-move-line]
     /reserve/ 기간 선택(durs · 출발 요일) · 이동 시간(moveOf)
   각 페이지에는 금액 · 혜택 · 조건 · 요일 · 시간 글이 없다(자리만 있다). 개발 문서 /reserve/spec/ §2 만 손으로 맞춘다.
   ※ 손님이 다시 읽어야 하는 변경이면 assets/fresh.json 의 그 페이지 값도 올린다(띠).

   항목 = 예약 상품 키(/reserve/ 의 키와 같다 · kuzu 만 /reserve/ 에 없다)
     name     숙소 이름(여러 숙소를 한 상자에 묶을 때 「이름 — 조건」으로 붙는다)
     stay     1박 체재비(엔) · stayWe 주말 단가(아키바) · rooms 룸타입별 추가 체재비(add · 시즈노야도 별채)
     transfer 왕복 송영비(엔 · 1인)
     pkg      {박수: 1인 투어 요금(원 · 「부터」)} · incl 포함 내역 · late 항공료 확정 시점에 최종 금액 확정
     brief    회사소개(/company/)처럼 짧게 적는 자리([data-price-brief="1"])에서 perk · cond 대신 쓰는 한 줄(2026-12-11 · Min 「정원(8인) 기준 프리미엄 별장으로만 표기」)
     perk     혜택 한 줄(홍보) · cond 조건 · 추가요금(※ 줄) — 글은 HTML 조각(<b> · &nbsp; · <b class="must"> 는 /2027/ 에서 빨강)
*/
window.MT_PRICES = (function () {
  'use strict';
  var ODD_ROOM = '싱글룸이 없어 <b>2인&nbsp;1실 기준</b> · 부득이하게 1인이 단독 사용하면 <b>1박&nbsp;4,400엔</b> 추가';
  var ODD_DONG = '싱글룸이 없어 <b>2인&nbsp;1동 기준</b> · 부득이하게 1인이 단독 사용하면 <b>1박&nbsp;4,400엔</b> 추가';
  function shrink(n, amt) {
    return '<b>정원(' + n + '인) 기준</b>으로 예약 · 부득이하게 인원이 줄면 빈자리 <b>1인당 1박&nbsp;' + amt + '엔</b> 추가';
  }
  var INCL3 = '왕복 항공 · 송영 · 숙박(2인&nbsp;1실) · 골프 · 조식 · 중식 · 석식';
  var INCL2 = '왕복 항공 · 송영 · 숙박(2인&nbsp;1실) · 골프 · 조식 · 중식';
  var HOLE = '<b>9홀 추가</b> · <b>2인&nbsp;플레이(2백&nbsp;차지)</b> 시 현지에서 추가 요금이 발생합니다';
  var ONSEN = '투숙객 전용 <b>온천탕 무료</b> 이용';
  var TEAM4 = '4명&nbsp;1팀 단위 예약은 <b>추가 요금 없음</b>';
  var F2 = '<b>2명</b> — 다른 2인 팀과 한 조로 라운딩하는 <b>조인 플레이가 원칙</b> · 카트는 2팀&nbsp;4명 혼합 카트가 원칙이며 2인 단독 카트를 원하시면 <b>1인당 1일&nbsp;2,200엔</b>(부가세 포함) 추가(운영 상황에 따라 단독 카트 배정이 어려울 수 있습니다)';
  var F3 = '<b>3명</b> — 카트 3명 탑승 시 2027년부터 부족한 1명분 카트 요금 <b>1일&nbsp;1,320엔</b>(부가세 포함) 추가';
  var FFAM = '<b>패밀리룸(4인실)</b> — <b class="must">2명은 패밀리룸(4인실)을 예약하실 수 없습니다.</b> 트윈룸으로 예약하여 주시기 바랍니다 · 3명이 이용하시면 부족한 1명분 객실 요금 <b>1박&nbsp;2,200엔</b> 추가';
  var SOLO_MZ = '단독 사용 시 <b>1박당&nbsp;25,000원</b> 추가';

  var ITEMS = {
    /* ── 구마모토 · 아소 야마나미 리조트 ── */
    yamanami:    { name: '야마나미 호텔',      stay: 15000, transfer: 6000, cond: ['싱글룸 요청 시 <b>1박 · 1인당 2,200엔</b> 추가'] },
    aso_villa:   { name: '아소 프레스티지',    stay: 18000, transfer: 6000,
                   perk: '일본 쇼츄 <b>시로(쌀) · 쿠로키리시마(고구마)</b> 중 <b>1병 서비스</b> · 체재일 동안 <b>라운딩 전기카트 무료</b>',
                   cond: ['주류는 현지 사정에 따라 다른 종류로 제공될 수 있습니다', shrink(8, '5,500')],
                   brief: '정원(8인) 기준 별장' },
    sobo_villa:  { name: '히노키 스테이',      stay: 15000, transfer: 6000, cond: [ODD_DONG] },
    sobo5:       { name: '소보 테라스',        stay: 15000, transfer: 6000, cond: [shrink(4, '4,400')], brief: '정원(4인) 기준 별장' },
    dome_house:  { name: '돔스테이',           stay: 15000, transfer: 6000, cond: [ODD_DONG] },
    kuzu:        { name: '쿠쥬 프라이빗 타운', stay: 15000, transfer: 6000, cond: [ODD_DONG] },
    kanji:       { name: '간지호텔',           stay: 17000, transfer: 6000, cond: [ODD_ROOM] },
    shizunoyado: { name: '시즈노야도 료칸',    stay: 17000, transfer: 6000,
                   rooms: [{ n: '본관' }, { n: '별채', d: '개인온천', add: 2000 }],
                   cond: ['본관과 별채는 <b>예약을 따로</b> 받습니다', ODD_ROOM] },
    /* ── 구마모토 · 1인 투어 요금 상품 ── */
    /* 트라이얼 — 2027년 3월 이후 현지 지상비 인상(3박 67,050 → 103,000엔 · 4박 86,400 → 119,000엔 · 미확정가)으로 최소 판매가를 올렸다(2026-12-14 · Min). 2월 출발까지는 종전 금액 */
    trial:         { name: '아소 트라이얼 리조트', pkg: { 3: 1510000, 4: 1610000 }, incl: INCL3, late: true,
                     cond: ['2027년 3월 출발부터의 금액입니다 · 2027년 2월 출발까지는 3박&nbsp;1,350,000원부터 · 4박&nbsp;1,430,000원부터'] },
    kumamoto_city: { name: '구마모토 시내 호텔',   pkg: { 3: 1250000, 4: 1290000 }, incl: INCL2, late: true,
                     cond: ['<b>석식은 투어 요금에 포함되지 않아</b>, 시내에서 자유롭게 식사하실 수 있습니다'] },
    /* ── 나고야 ── */
    fourteen_hotel:   { name: '포틴힐즈CC 호텔',   stay: 15000, transfer: 12000, perk: TEAM4, cond: [F2, F3, FFAM] },
    fourteen_caravan: { name: '포틴힐즈CC 카라반', stay: 15000, transfer: 12000, perk: TEAM4, cond: [F2, F3] },
    /* ── 나가노 ── */
    sugadaira_onsen:   { name: '스가다이라 고원 온천호텔', pkg: { 7: 1900000, 14: 3100000 }, incl: INCL3 },
    sugadaira_mansion: { name: '스가다이라 맨션',          pkg: { 7: 1900000, 14: 3100000 }, incl: INCL3 },
    /* ── 벳푸 ── */
    akiba:   { name: '아키바 리조트', stay: 15000, stayWe: 18000, transfer: 12000, perk: ONSEN,
               cond: ['체재일 <b>석식은 투어 요금에 포함되지 않아</b>, 벳푸 시내에서 자유롭게 식사하실 수 있습니다'] },
    mutsuki: { name: '무츠키 료칸', pkg: { 3: 1590000, 4: 1790000 }, incl: INCL3, late: true, perk: ONSEN },
    /* ── 이바라키 ── */
    shirosato: { name: '시로사토CC 호텔',       stay: 16000, transfer: 12000,
                 cond: ['싱글룸이 없어 <b>2인&nbsp;1실 기준</b> · 부득이하게 단독 사용 시 <b>1박당&nbsp;2,200엔</b> 추가', HOLE] },
    fukuroda:  { name: '후쿠로다노타키CC 호텔', stay: 16000, transfer: 12000, cond: [HOLE] },
    /* ── 미야자키(① 국제공항CC 호텔 5박 · ② 국제공항CC 호텔 2박 + 시내 호텔 3박) ── */
    miyazaki_kuko5: { name: '미야자키 국제공항CC 호텔', stay: 17000, transfer: 5000,
                      cond: [SOLO_MZ, '2인&nbsp;플레이 시 주말·일본 공휴일에 한해 <b>2백&nbsp;차지</b>(국제공항CC 1인&nbsp;20,000원)'] },
    miyazaki_kuko:  { name: '미야자키 국제공항CC 호텔 · 시내 호텔', stay: 17000, transfer: 5000,
                      cond: [SOLO_MZ, '2인&nbsp;플레이 시 주말·일본 공휴일에 한해 <b>2백&nbsp;차지</b>(국제공항CC 1인&nbsp;20,000원 · 레인보우CC 1인&nbsp;10,000원)'] }
  };

  /* ── 체류 일정 · 이동 시간 ──
     stays = [출발 요일, 박수] 목록(귀국 요일은 계산한다) · move = 도착 공항 → 어디까지 얼마나(then = 거기서 한 번 더 이동) */
  var KMJ = { airport: '구마모토 공항', code: 'KMJ' }, FUK = { airport: '후쿠오카 공항', code: 'FUK' }, NRT = { airport: '나리타 공항', code: 'NRT' };
  function mv(base, to, time, then) { return { airport: base.airport, code: base.code, to: to, time: time, then: then || null }; }
  var S_CABIN = [['목', 3], ['일', 4], ['목', 7]];                 /* 독채 숙소 · 간지호텔 · 시즈노야도 료칸 */
  var S_FRI_MON = [['금', 3], ['월', 4]];
  var S_SUGA = [['화', 7], ['목', 7], ['화', 14], ['목', 14]];
  var M_YAMA = mv(KMJ, '리조트', '약&nbsp;1시간');
  var M_NGO = mv({ airport: '나고야 중부국제공항', code: 'NGO' }, '골프장', '약&nbsp;1시간&nbsp;40분');
  var M_KIJ = mv({ airport: '니가타 공항', code: 'KIJ' }, '숙소', '약&nbsp;3시간&nbsp;30분&nbsp;~&nbsp;4시간');
  var M_BEPPU = mv(FUK, '숙소', '약&nbsp;2시간');
  var M_MZ = mv({ airport: '미야자키 공항', code: 'KMI' }, '국제공항CC', '약&nbsp;30분');
  var TRIP = {
    yamanami:    { stays: [['목', 3], ['일', 4], ['수', 7]], move: M_YAMA },
    aso_villa:   { stays: S_CABIN, move: M_YAMA },
    sobo_villa:  { stays: S_CABIN, move: M_YAMA },
    sobo5:       { stays: S_CABIN, move: M_YAMA },
    dome_house:  { stays: S_CABIN, move: M_YAMA },
    kuzu:        { stays: S_CABIN, move: M_YAMA },
    kanji:       { stays: S_CABIN, move: mv(KMJ, '아소 야마나미 리조트', '약&nbsp;1시간', { to: '간지호텔', time: '차로 약&nbsp;30분' }) },
    shizunoyado: { stays: S_CABIN, move: mv(KMJ, '아소 야마나미 리조트', '약&nbsp;1시간', { to: '시즈노야도 료칸', time: '차로 약&nbsp;30분' }) },
    trial:         { stays: S_FRI_MON, move: mv(KMJ, '리조트', '약&nbsp;30분') },
    kumamoto_city: { stays: S_FRI_MON, move: mv(KMJ, '호텔', '약&nbsp;40분') },
    fourteen_hotel:   { stays: [['일', 7]], move: M_NGO },
    fourteen_caravan: { stays: [['일', 7]], move: M_NGO },
    sugadaira_onsen:   { stays: S_SUGA, move: M_KIJ },
    sugadaira_mansion: { stays: S_SUGA, move: M_KIJ },
    akiba:   { stays: S_FRI_MON, move: M_BEPPU },
    mutsuki: { stays: S_FRI_MON, move: M_BEPPU },
    shirosato: { stays: [['일', 6]], move: mv(NRT, '골프장', '약&nbsp;1시간&nbsp;30분') },
    fukuroda:  { stays: [['월', 7]], move: mv(NRT, '골프장', '약&nbsp;2시간&nbsp;30분') },
    miyazaki_kuko5: { stays: [['일', 5]], move: M_MZ },
    miyazaki_kuko:  { stays: [['일', 5]], move: M_MZ }
  };
  Object.keys(TRIP).forEach(function (k) { if (ITEMS[k]) { ITEMS[k].stays = TRIP[k].stays; ITEMS[k].move = TRIP[k].move; } });

  /* 예약 방법 안내(/2027/booking/)의 목록 순서 — 「표시 이름=키,키」 · 이름을 안 적으면 숙소 이름 */
  var LISTS = {
    booking: [
      { g: '구마모토', rows: ['아소 야마나미 호텔=yamanami', 'aso_villa', 'sobo5', 'sobo_villa,dome_house', 'kanji', 'shizunoyado', 'trial', 'kumamoto_city'] },
      { g: '나고야', rows: ['포틴힐즈CC 호텔 · 카라반=fourteen_hotel,fourteen_caravan'] },
      { g: '나가노 · 벳푸 · 이바라키 · 미야자키', rows: ['스가다이라 고원 온천호텔 · 맨션=sugadaira_onsen,sugadaira_mansion', 'akiba', 'mutsuki', 'shirosato', 'fukuroda', 'miyazaki_kuko'] }
    ]
  };
  var STAY_SUB = '체재비는 숙박 · 식사 · 라운딩이 포함된 1인 1박 금액입니다';

  /* ───────── 아래는 그리는 코드(내용을 바꿀 때는 건드릴 일이 없다) ───────── */
  function num(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function yen(n) { return num(n) + '엔'; }
  function won(n) { return num(n) + '원'; }
  function nw(h) { return '<span class="nw">' + h + '</span>'; }
  function nights(it) { return Object.keys(it.pkg).map(Number).sort(function (a, b) { return a - b; }); }

  function priceHtml(it) {          /* 한 숙소의 금액 글 */
    if (it.pkg) return nights(it).map(function (n) { return nw(n + '박&nbsp;' + (n + 1) + '일 <b>' + won(it.pkg[n]) + '부터</b>'); }).join(' · ');
    if (it.stayWe) return nw('주중(월&nbsp;→&nbsp;금) <b>' + yen(it.stay) + '</b>') + ' · ' + nw('주말(금&nbsp;→&nbsp;월) <b>' + yen(it.stayWe) + '</b>');
    if (it.rooms && it.rooms.some(function (r) { return r.add; }))
      return it.rooms.map(function (r) { return nw(r.n + (r.add && r.d ? '(<b>' + r.d + '</b>)' : '') + ' <b>' + yen(it.stay + (r.add || 0)) + '</b>'); }).join(' · ');
    return '<b>' + yen(it.stay) + '</b>';
  }
  function subHtml(it) {
    if (!it.incl) return '';
    return it.incl + '이 포함된 1인 금액입니다.' + (it.late ? ' 「부터」 금액이며, <b>항공료가 확정되는 시점에 최종 금액이 확정</b>됩니다.' : '');
  }
  /* 「a|b|표시 이름=c,d」 → 묶음 목록. | 는 금액 줄을 나누는 묶음, 쉼표는 한 묶음 안의 숙소들 */
  function parse(spec) {
    return String(spec || '').split('|').map(function (g) {
      var m = g.split('='), keys = (m[1] || m[0]).split(',').map(function (k) { return k.trim(); }).filter(function (k) { return ITEMS[k]; });
      var items = keys.map(function (k) { return ITEMS[k]; });
      return { label: m[1] ? m[0].trim() : items.map(function (i) { return i.name; }).join(' · '), keys: keys, items: items };
    }).filter(function (g) { return g.items.length; });
  }
  /* 여러 숙소의 글을 모은다 — 전부에 해당하면 그대로, 일부에만 해당하면 「숙소 이름 — 글」 */
  function gather(items, pick) {
    var order = [], who = {};
    items.forEach(function (it) {
      [].concat(pick(it) || []).forEach(function (t) {
        if (!who[t]) { who[t] = []; order.push(t); }
        if (who[t].indexOf(it.name) < 0) who[t].push(it.name);
      });
    });
    var names = items.map(function (i) { return i.name; }).filter(function (n, i, a) { return a.indexOf(n) === i; });
    return order.map(function (t) { return who[t].length >= names.length ? t : who[t].join(' · ') + ' — ' + t; });
  }
  function merge(spec, brief) {
    var groups = parse(spec); if (!groups.length) return null;
    var items = []; groups.forEach(function (g) { items = items.concat(g.items); });
    var first = items[0], prices = groups.map(function (g) { return priceHtml(g.items[0]); });
    var same = prices.every(function (p) { return p === prices[0]; });
    var tr = items.map(function (i) { return i.transfer; }).filter(function (v, i, a) { return v && a.indexOf(v) === i; });
    return {
      label: groups.map(function (g) { return g.label; }).join(' · '),
      pkg: !!first.pkg,
      price: same ? prices[0] : groups.map(function (g, i) { return nw(g.label + ' ' + prices[i]); }).join(' · '),
      transfer: tr.length ? tr.map(function (v) { return nw('1인 <b>' + yen(v) + '</b>'); }).join(' · ') : '',
      sub: gather(items, subHtml).join(' '),
      perks: gather(items, function (i) { return brief && i.brief ? [] : i.perk; }),
      conds: gather(items, function (i) {          /* brief 자리(회사소개)에서는 1인 단독 사용 추가요금 줄도 뺀다(2026-12-11 · Min) */
        if (!brief) return i.cond;
        return i.brief ? [i.brief] : (i.cond || []).filter(function (c) { return !/단독 사용|싱글룸 요청/.test(c); });
      })
    };
  }
  /* 요금 상자 — o.p = 클래스 앞머리(lp · tp · pb) · o.row = 줄 클래스 · o.transfer=false 면 송영비 줄 생략 · o.staySub 체재비 설명 줄 · o.stay 맨 위 「체류 일정」 줄(o.stayNote 덧붙일 말) · o.extra 덧붙일 ※ 줄 */
  function box(spec, o) {
    o = o || {}; var m = merge(spec, o.brief); if (!m) return '';
    var p = o.p || 'lp', row = o.row || p;
    function r(k, v) { return '<div class="' + row + '"><span class="' + p + '-k">' + k + '</span><span class="' + p + '-v">' + v + '</span></div>'; }
    var st = o.stay ? stayLine(spec) : '';
    var h = (st ? r('체류 일정', st + (o.stayNote ? ' <span class="soft">· ' + o.stayNote + '</span>' : '')) : '') + r(m.pkg ? '투어 요금' : '1박 체재비', m.price);
    if (m.transfer && o.transfer !== false) h += r('왕복 송영비', m.transfer);
    var sub = m.sub || (!m.pkg && o.staySub ? STAY_SUB : '');
    if (sub) h += '<div class="' + p + '-sub">' + sub + '</div>';
    m.perks.forEach(function (t) { h += '<div class="' + p + '-perk"><span class="pk">혜택</span><span>' + t + '</span></div>'; });
    var conds = m.conds.concat(o.extra || []);
    if (conds.length) h += '<div class="' + p + '-cond">' + conds.map(function (c) { return '<div>※ ' + c + '</div>'; }).join('') + '</div>';
    return h;
  }
  /* 목록(예약 방법 안내) */
  function list(name) {
    return (LISTS[name] || []).map(function (sec) {
      return '<p class="pl-g">' + sec.g + '</p><ul class="pl">' + sec.rows.map(function (spec) {
        var m = merge(spec); if (!m) return '';
        var st = stayLine(parse(spec)[0].keys[0]);   /* 한 줄에 묶은 숙소는 체류 일정이 같다 */
        var conds = (m.sub ? [m.sub] : []).concat(m.conds);
        return '<li><div class="pl-h"><b>' + m.label + '</b> <span class="pl-v">' + (m.pkg ? '' : '1박 체재비 ') + m.price + '</span></div>'
          + (st ? '<div class="pl-v">체류 일정 ' + st + '</div>' : '')
          + m.perks.map(function (t) { return '<div class="pl-perk"><span class="pk">혜택</span>' + t + '</div>'; }).join('')
          + conds.map(function (c) { return '<div class="pl-c">※ ' + c + '</div>'; }).join('') + '</li>';
      }).join('') + '</ul>';
    }).join('');
  }
  /* 체류 일정 · 이동 시간 */
  var DOW = ['일', '월', '화', '수', '목', '금', '토'];
  function backDow(dep, n) { return DOW[(DOW.indexOf(dep) + n) % 7]; }
  function staysOf(k) { return (ITEMS[k] && ITEMS[k].stays) || []; }
  function stayLine(k) {            /* /2027/ 숙소 카드 · 예약 방법 안내 목록의 「체류 일정」 줄 */
    return staysOf(k).map(function (s) { return nw('<b>' + s[0] + '&nbsp;→&nbsp;' + backDow(s[0], s[1]) + '</b> ' + s[1] + '박'); }).join(' · ');
  }
  function stayRows(k) {            /* /about/ 운영 일정 줄 */
    return staysOf(k).map(function (s) { return '<div class="tour-row"><span class="tr-period">' + s[1] + '박 ' + (s[1] + 1) + '일 (' + s[0] + '→' + backDow(s[0], s[1]) + ')</span></div>'; }).join('');
  }
  function durs(k) {                /* /reserve/ 기간 선택 글 — 출발 요일은 이 글에서 읽는다 */
    return staysOf(k).map(function (s) { return s[1] + '박 ' + (s[1] + 1) + '일 (' + s[0] + ' 출발)'; });
  }
  function moveText(k) { var m = ITEMS[k] && ITEMS[k].move; return m ? m.time.replace(/&nbsp;/g, ' ') : ''; }
  function moveDd(k, tail) {        /* /2027/ 「도착 공항」 */
    var m = ITEMS[k] && ITEMS[k].move; if (!m) return '';
    return m.airport + '(' + m.code + ') <span class="soft">· ' + m.to + '까지 ' + m.time + (tail || '') + '</span>';
  }
  function moveLine(k) {            /* /about/ 🚌 이동 시간 줄 */
    var m = ITEMS[k] && ITEMS[k].move; if (!m) return '';
    return '<span class="ta-icon">🚌</span><strong>이동 시간</strong> · ' + m.airport + ' → ' + m.to + ' ' + nw(m.time)
      + (m.then ? ' → ' + m.then.to + ' ' + nw(m.then.time) : '');
  }
  /* 페이지의 자리를 채운다 — [data-price="키…"] 상자 · [data-price-list="booking"] 목록 · [data-price-amt="키:transfer"] 금액 한 조각 */
  function fill(root) {
    root = root || document;
    [].forEach.call(root.querySelectorAll('[data-price]'), function (el) {
      var tp = el.classList.contains('tour-price');
      var h = box(el.getAttribute('data-price'), { p: tp ? 'tp' : 'lp', transfer: el.getAttribute('data-price-transfer') !== '0', staySub: el.getAttribute('data-price-sub') === '1', stay: !tp, stayNote: el.getAttribute('data-price-stay-note'), brief: el.getAttribute('data-price-brief') === '1' });
      el.innerHTML = h; el.hidden = !h;
    });
    [].forEach.call(root.querySelectorAll('[data-price-list]'), function (el) { el.innerHTML = list(el.getAttribute('data-price-list')); });
    [].forEach.call(root.querySelectorAll('[data-price-amt]'), function (el) {
      var a = el.getAttribute('data-price-amt').split(':'), it = ITEMS[a[0]];
      if (it && it[a[1]]) el.innerHTML = (a[1] === 'transfer' ? '1인&nbsp;' : '') + yen(it[a[1]]);
    });
    function each(attr, fn) { [].forEach.call(root.querySelectorAll('[' + attr + ']'), function (el) { var h = fn(el.getAttribute(attr), el); el.innerHTML = h; el.hidden = !h; }); }
    each('data-stay-rows', stayRows);
    each('data-move', function (k, el) { return moveDd(k, el.getAttribute('data-move-tail')); });
    each('data-move-line', moveLine);
  }
  return { items: ITEMS, box: box, list: list, fill: fill, priceHtml: priceHtml, durs: durs, moveText: moveText };
})();
