/* Resource Availability case: prototype tour and version explorer. */
(function () {
  'use strict';

  /* ---------- Prototype tour: a public copy of the prototype's Stages drawer ---------- */
  var SHOTS = {
    'trip-planner': { img: 'trip-planner', url: 'prototype/?tab=phase-3&sub=trip-planner', cap: '<b>Trip Planner.</b> Unavailable vehicles show a hatched block with the reason: cleaning, maintenance, inactive.' },
    'trip-overview': { img: 'trip-overview', url: 'prototype/?tab=phase-3&sub=trip-planner', cap: '<b>Assign resources.</b> Opening a trip shows each stop and the vehicle, trailer and driver assigned to it.' },
    'trips': { img: 'trips', url: 'prototype/?tab=phase-3&sub=trip-actions', cap: '<b>Trips list.</b> Where planners start trip actions.' },
    'driver-info': { img: 'driver-info', url: 'prototype/?tab=phase-4&sub=driver-information', cap: '<b>Driver details.</b> Status, active period and working hours for every driver, in one table.' },
    'leave-requests': { img: 'leave-requests', url: 'prototype/?tab=phase-4&sub=manager', cap: '<b>Leave requests.</b> Pending requests sit beside the timeline. A warning icon marks the ones that clash with work.' },
    'leave-warning': { img: 'leave-warning', url: 'prototype/?tab=phase-4&sub=manager', cap: '<b>The warning (v10).</b> Before approving, the manager sees the driver’s planned trips, and how many others are already on leave.' },
    'add-event': { img: 'add-event', url: 'prototype/?tab=phase-4&sub=manager', cap: '<b>Add event.</b> Mark a driver unavailable for a period, once or repeating.' },
    'driving-hours': { img: 'driving-hours', url: 'prototype/?tab=phase-6&sub=trip-planner', cap: '<b>Driving hours.</b> My early design, now being improved by a team member.' },
    'select-driver': { img: 'select-driver', url: 'prototype/?tab=phase-7&sub=trip-details', cap: '<b>Select driver.</b> My early design for recommendations, now being improved by a team member.' },
    'team-availability': { img: 'team-availability', url: 'prototype/?tab=phase-8&sub=team-manager', cap: '<b>Team availability.</b> The same logic for office staff: planners, operators, managers.' }
  };
  var PHASES = [
    { n: 1, t: 'Fleet per subgroup', s: ['tech', 'Tech only'], flows: [['Fleet refactor', null]] },
    { n: 2, t: 'Fleet foundations', s: ['done', 'Design done'], flows: [['Carrier groups', null], ['New fleet menu', null]] },
    { n: 3, t: 'Basic availability', s: ['done', 'Design done'], flows: [['Trip Planner', 'trip-planner'], ['Assign resources', 'trip-overview'], ['Trip actions', 'trips']] },
    { n: 4, t: 'Richer driver availability', s: ['design', 'In design'], flows: [['Driver details', 'driver-info'], ['Leave requests', 'leave-requests'], ['Leave warning', 'leave-warning'], ['Add event', 'add-event']] },
    { n: 5, t: 'Driving hours integration', s: ['up', 'Upcoming'], flows: [['Not designed yet', null]] },
    { n: 6, t: 'Driving hours in planning', s: ['design', 'In design'], flows: [['Trip Planner', 'driving-hours']] },
    { n: 7, t: 'Resource recommendations', s: ['design', 'In design'], flows: [['Select driver', 'select-driver']] },
    { n: 8, t: 'Office staff availability', s: ['done', 'Design done'], flows: [['Team availability', 'team-availability']] }
  ];

  var tour = document.getElementById('tour');
  if (tour && tour.querySelector('.stages')) {
    var list = tour.querySelector('.stages');
    var img = tour.querySelector('.scr img');
    var url = tour.querySelector('.bar-top span');
    var cap = tour.querySelector('.tour-cap');
    var html = '<h5>Stages · 8 phases</h5>';
    PHASES.forEach(function (p) {
      html += '<div class="ph"><div class="ph-h"><em>' + p.n + '</em>' + p.t + '<span class="badge ' + p.s[0] + '">' + p.s[1] + '</span></div>';
      p.flows.forEach(function (f) {
        html += f[1]
          ? '<button type="button" class="flow" data-k="' + f[1] + '" aria-pressed="false">' + f[0] + '</button>'
          : '<span class="flow off">' + f[0] + '</span>';
      });
      html += '</div>';
    });
    list.innerHTML = html;
    var buttons = list.querySelectorAll('button.flow');
    function pick(k) {
      var s = SHOTS[k];
      img.src = '../assets/resource-availability/' + s.img + '.webp';
      img.alt = cap.textContent = '';
      cap.innerHTML = s.cap;
      img.alt = cap.textContent;
      url.textContent = 'resource-availability/' + s.url;
      buttons.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.k === k ? 'true' : 'false'); });
    }
    list.addEventListener('click', function (e) {
      var b = e.target.closest('button.flow');
      if (b) pick(b.dataset.k);
    });
    pick('trip-planner');
  }

  /* ---------- Version explorer: changes per version, from the release notes ---------- */
  var V = [
    { v: 1, d: '1 Oct', a: 8, c: 0, f: 1, b: 0, dec: [1], s: 'Two design directions built side by side: Alt 2 and Alt 3.' },
    { v: 2, d: '9 Oct', a: 0, c: 7, f: 0, b: 0, dec: [2], s: 'Alt 3 refined: availability set in one place, and “inactive” treated like any other absence.' },
    { v: 3, d: '16 Oct', a: 6, c: 4, f: 1, b: 3, dec: [3, 4, 5, 6, 7], s: 'Alt 2 frozen as the foundation developers build from. Alt 3 copied fresh to explore Phase 4.' },
    { v: 4, d: '23 Oct', a: 5, c: 6, f: 1, b: 1, dec: [8, 9, 10, 11, 12, 13, 14], s: 'Product owner and steering feedback: flexible tags, working hours, and the leave request panel.' },
    { v: 5, d: '27 Oct', a: 4, c: 5, f: 0, b: 0, dec: [15, 16], s: 'The product’s full navigation, and a release page that explains the change to users.' },
    { v: 6, d: '27 Oct', a: 0, c: 6, f: 0, b: 0, dec: [17, 18], s: 'One prototype link for every phase. Each flow shows only what its phase delivers.' },
    { v: 7, d: '27 Oct', a: 5, c: 1, f: 0, b: 0, dec: [19, 20, 21], s: 'My first designs for driving hours and recommendations, later improved by a team member.' },
    { v: 8, d: '28 Oct', a: 2, c: 0, f: 1, b: 0, dec: [22], s: 'Pending leave shows on the timeline as a dashed block that never blocks assignment.' },
    { v: 9, d: '29 Oct', a: 5, c: 8, f: 2, b: 2, dec: [23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33], s: 'Changes from the session with developers: requests open in a side panel, every absence is called “Unavailable”, and a warning shows before approving.' },
    { v: 10, d: '4 Nov', a: 3, c: 2, f: 2, b: 0, dec: [34, 35, 36, 37], s: 'Before approving leave, the manager sees one warning: the driver’s planned trips, and how many colleagues are already on leave.' }
  ];
  var OPEN = [5, 6, 10, 16]; /* the four decisions still “Not agreed yet” at v10 */
  var SER = [['b', 'Breaking', '#f2a600'], ['a', 'Added', '#257de0'], ['c', 'Changed', '#f47230'], ['f', 'Fixed', '#00b894']];

  var box = document.getElementById('vchart');
  if (box) {
    var W = 640, H = 230, L = 28, B = 26, T = 8, max = 20;
    var bw = (W - L) / V.length, barW = Math.min(34, bw * 0.56);
    var y = function (n) { return T + (H - T - B) * (1 - n / max); };
    var svg = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Changes per prototype version, v1 to v10, split into breaking, added, changed and fixed">';
    [0, 5, 10, 15, 20].forEach(function (g) {
      svg += '<line x1="' + L + '" x2="' + W + '" y1="' + y(g) + '" y2="' + y(g) + '" stroke="#e6e8ec"/>' +
        '<text x="' + (L - 6) + '" y="' + (y(g) + 4) + '" font-size="11" text-anchor="end" fill="#6b7280">' + g + '</text>';
    });
    V.forEach(function (r, i) {
      var x = L + bw * i + (bw - barW) / 2, acc = 0, segs = '';
      var parts = SER.filter(function (s) { return r[s[0]] > 0; });
      parts.forEach(function (s, j) {
        var v = r[s[0]], y1 = y(acc + v), y0 = y(acc), h = Math.max(0, y0 - y1 - (j ? 2 : 0));
        var top = j === parts.length - 1;
        segs += top
          ? '<path d="M' + x + ' ' + (y1 + h) + 'V' + (y1 + 4) + 'q0 -4 4 -4h' + (barW - 8) + 'q4 0 4 4V' + (y1 + h) + 'z" fill="' + s[2] + '"/>'
          : '<rect x="' + x + '" y="' + y1 + '" width="' + barW + '" height="' + h + '" fill="' + s[2] + '"/>';
        acc += v;
      });
      svg += '<g class="vbar" tabindex="0" data-i="' + i + '" role="button" aria-label="Version ' + r.v + ', ' + r.d + ': ' + acc + ' changes">' +
        '<rect class="hit" x="' + (L + bw * i) + '" y="' + T + '" width="' + bw + '" height="' + (H - T - B + 4) + '" fill="transparent" rx="6"/>' + segs +
        '<text x="' + (x + barW / 2) + '" y="' + (H - 8) + '" font-size="12" text-anchor="middle" fill="#3a3d45">v' + r.v + '</text></g>';
    });
    svg += '</svg>';
    box.insertAdjacentHTML('afterbegin', svg);
    var tip = box.querySelector('.vtip');
    var det = document.getElementById('vdetail');
    function detail(i) {
      var r = V[i];
      det.innerHTML = '<div><div class="vn">v' + r.v + '</div><div class="vd">' + r.d + ' 2026</div></div><div><p>' + r.s + '</p><div class="chips">' +
        r.dec.map(function (d) { var o = OPEN.indexOf(d) > -1; return '<span class="dchip' + (o ? ' open' : '') + '">D' + d + (o ? ' · not agreed yet' : '') + '</span>'; }).join('') + '</div></div>';
      box.querySelectorAll('.vbar').forEach(function (g) { g.classList.toggle('sel', +g.dataset.i === i); });
    }
    box.querySelectorAll('.vbar').forEach(function (g) {
      var i = +g.dataset.i, r = V[i];
      var t = 'v' + r.v + ' · ' + r.d + ' — ' + SER.map(function (s) { return r[s[0]] + ' ' + s[1].toLowerCase(); }).join(', ');
      g.addEventListener('mouseenter', function () { tip.textContent = t; tip.style.opacity = 1; });
      g.addEventListener('mousemove', function (e) { var b = box.getBoundingClientRect(); tip.style.left = Math.min(e.clientX - b.left + 12, b.width - 260) + 'px'; tip.style.top = (e.clientY - b.top - 34) + 'px'; });
      g.addEventListener('mouseleave', function () { tip.style.opacity = 0; });
      g.addEventListener('click', function () { detail(i); });
      g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); detail(i); } });
    });
    detail(9);
  }
})();
