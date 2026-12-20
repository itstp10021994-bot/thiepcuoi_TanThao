(function () {
  // Chọn thiệp: trang /bao-hy/ (hoặc link có #bao-hy) là thiệp báo hỷ, còn lại là thiệp nhà trai
  var BASE = window.THIEP || {};
  // Trang /vuquy/ (hoặc #vuquy) là thiệp nhà gái
  var LOAI = window.LOAI_THIEP || ({ '#bao-hy': 'baoHy', '#nha-gai': 'nhaGai', '#vuquy': 'nhaGai' })[location.hash] || 'nhaTrai';
  var T = Object.assign({}, BASE, ({ baoHy: BASE.thiepBaoHy, nhaGai: BASE.thiepNhaGai })[LOAI] || BASE.thiepNhaTrai);
  T.tieuDeSuKien = ({ baoHy: 'Thông tin tiệc báo hỷ', nhaGai: 'Thông tin lễ vu quy' })[LOAI] || 'Thông tin lễ cưới';
  var NHA_GAI = LOAI === 'nhaGai';
  if (LOAI === 'baoHy') document.body.classList.add('theme-baohy');
  if (NHA_GAI) {
    document.body.classList.add('theme-nhagai');
    // Nhà gái bên trái, cô dâu bên trái, tên cô dâu đứng trước
    var swap = function (a, b) { if (a && b) { var t = document.createElement('i'); a.before(t); b.before(a); t.replaceWith(b); } };
    var fams = document.querySelectorAll('.families .fam'); swap(fams[0], fams[1]);
    var figs = document.querySelectorAll('.couple figure'); swap(figs[0], figs[1]);
    document.querySelectorAll('.families .fam, .couple figure').forEach(function (el) {
      var a = el.getAttribute('data-anim'); el.setAttribute('data-anim', a === 'left' ? 'right' : 'left');
    });
    document.querySelectorAll('[data-k="chuRe"]').forEach(function (r) { swap(r, r.parentNode.querySelector('[data-k="coDau"]')); });
    document.querySelectorAll('.song-hy').forEach(function (el) { el.textContent = (T.coDau || '').charAt(0) + ' ♡ ' + (T.chuRe || '').charAt(0); el.classList.add('mono'); });
    document.querySelectorAll('.medal span').forEach(function (el) { el.textContent = (T.coDau || '').charAt(0) + '&' + (T.chuRe || '').charAt(0); });
  }
  var $ = function (s) { return document.querySelector(s); };
  var get = function (path) { return path.split('.').reduce(function (o, k) { return o ? o[k] : ''; }, T) || ''; };
  // Chống rớt chữ vô nghĩa: dính các cụm Viết Hoa (tên riêng, địa danh), chữ + số, và 2 từ cuối câu
  var UP = /^[A-ZĐÀ-ỸÂĂÊÔƠƯÁÉÍÓÚÝ0-9(]/;
  // Các cụm từ luôn đi liền nhau
  var CUM = ['Trân trọng', 'báo tin', 'kính mời', 'đến dự', 'chung vui', 'cùng gia đình', 'chúng tôi', 'chúng mình', 'ngày chung đôi', 'tin vui',
    'Nhằm ngày', 'năm Bính Ngọ', 'lễ thành hôn', 'lễ vu quy', 'tiệc báo hỷ', 'tư gia', 'nhà trai', 'nhà gái', 'Nhà hàng', 'hân hạnh', 'đón tiếp', 'Quý khách'];
  var CUM_RE = new RegExp('(' + CUM.map(function (c) { return c.replace(/ /g, '\\s'); }).join('|') + ')', 'gi');
  function tidy(str) {
    str = String(str == null ? '' : str).replace(CUM_RE, function (m) { return m.replace(/\s/g, '\u00a0'); });
    var w = str.split(' '), out = [];
    for (var i = 0; i < w.length; i++) {
      var prev = out.length ? out[out.length - 1] : null, cur = w[i];
      var glue = prev !== null && (
        (UP.test(cur) && UP.test(prev.split('\u00a0').pop()) && !/[,;.:)]$/.test(prev)) ||  // cụm Viết Hoa
        /^\d/.test(cur) && !/[,;.:]$/.test(prev) ||                                           // "ngày 03", "tháng 12"
        /^[-–·&]$/.test(cur) || /^[-–·&]$/.test(prev.split('\u00a0').pop()));
      if (glue) out[out.length - 1] = prev + '\u00a0' + cur; else out.push(cur);
    }
    if (out.length > 2 && out[out.length - 1].length < 12) { var l = out.pop(); out[out.length - 1] += '\u00a0' + l; }
    return out.join(' ');
  }
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]; }); };
  var et = function (x) { return esc(tidy(x)); };
  // Địa chỉ: mỗi đoạn giữa dấu phẩy giữ trên một dòng
  var addr = function (x) {
    return String(x || '').split(/(,\s*|\s(?=\()|\s[-–]\s)/).map(function (p, i) {
      return i % 2 ? esc(p) : '<span class="nw">' + esc(p) + '</span>';
    }).join('');
  };

  // Ảnh giữ chỗ khi chưa tải ảnh lên
  var PH = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="600" height="800"><rect width="100%" height="100%" fill="#eadad3"/><text x="50%" y="50%" fill="#a58c84" font-family="sans-serif" font-size="30" text-anchor="middle">Chưa có ảnh</text></svg>');
  function setImg(img, src) { img.onerror = function () { img.onerror = null; img.src = PH; }; img.src = src || PH; }

  // Hình vẽ trang trí
  var ART = window.HINH_VE || {};
  if (NHA_GAI && ART.nhaGai) ART = Object.assign({}, ART, ART.nhaGai);
  if (LOAI === 'baoHy' && ART.baoHy) ART = Object.assign({}, ART, ART.baoHy);
  document.querySelectorAll('[data-art]').forEach(function (el) { el.innerHTML = ART[el.getAttribute('data-art')] || ''; });
  document.querySelectorAll('.title-box').forEach(function (h) {
    var d = document.createElement('div'); d.className = 'divider'; d.innerHTML = ART.divider || ''; h.insertAdjacentElement('afterend', d);
  });
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (ART.pattern) document.documentElement.style.setProperty('--pattern', 'url("' + ART.pattern + '")');

  // Máy tính: hoa văn hai bên chuyển động theo cuộn trang + vệt lấp lánh theo chuột
  if (!reduce && window.matchMedia('(min-width: 1150px)').matches) {
    var medals = document.querySelectorAll('.medal'), raf = 0;
    window.addEventListener('scroll', function () {
      if (raf) return;
      raf = requestAnimationFrame(function () { raf = 0; var y = Math.sin(scrollY / 400) * 40; medals.forEach(function (m) { m.style.setProperty('--py', y + 'px'); }); });
    }, { passive: true });
  }
  if (!reduce && window.matchMedia('(pointer: fine)').matches) {
    var last = 0;
    document.addEventListener('mousemove', function (e) {
      var now = Date.now(); if (now - last < 45) return; last = now;
      var sp = document.createElement('span'); sp.className = 'sparkle';
      sp.textContent = Math.random() > .5 ? '✦' : '❤';
      sp.style.left = e.clientX + 'px'; sp.style.top = e.clientY + 'px';
      document.body.appendChild(sp); setTimeout(function () { sp.remove(); }, 900);
    });
  }

  // Lời gọi khách chung cho tất cả mọi người
  var guest = T.khachMacDinh || 'Quý khách';
  $('#guestName').textContent = guest;
  $('#guestName2').textContent = guest;

  // Điền chữ
  document.querySelectorAll('[data-k]').forEach(function (el) {
    var v = get(el.getAttribute('data-k'));
    if (v && /diaChi$/.test(el.getAttribute('data-k'))) el.innerHTML = addr(v); else if (v) el.textContent = tidy(v); else if (el.tagName === 'P') el.style.display = 'none';
  });
  document.querySelectorAll('[data-img]').forEach(function (el) { setImg(el, get(el.getAttribute('data-img'))); });
  document.title = (T.tenThiep || 'Thiệp cưới') + ' ' + (NHA_GAI ? T.coDau + ' & ' + T.chuRe : T.chuRe + ' & ' + T.coDau);

  // Ảnh bìa
  var bg = new Image();
  bg.onload = function () { $('#heroBg').style.backgroundImage = 'url("' + T.anhBia + '")'; };
  if (T.anhBia) bg.src = T.anhBia;

  // Sao lấp lánh quanh khung vòm ảnh bìa
  (function () {
    var arch = $('#arch'); if (!arch) return;
    var pts = [[-6, 18], [106, 14], [-8, 52], [108, 48], [4, 84], [96, 88], [50, -5], [22, -1], [78, 0], [-4, 34], [104, 70]];
    pts.forEach(function (p, i) {
      var s = document.createElement('span'); s.className = 'twinkle'; s.textContent = i % 3 ? '✦' : (NHA_GAI ? '✧' : '❤');
      s.style.setProperty('--x', p[0] + '%'); s.style.setProperty('--y', p[1] + '%');
      s.style.setProperty('--s', (10 + (i * 7) % 12) + 'px'); s.style.setProperty('--d', (1.8 + (i % 4) * .5) + 's'); s.style.setProperty('--dl', (i * .37) + 's');
      arch.appendChild(s);
    });
  })();

  // Ngày
  var wedding = new Date(T.ngayCuoi);
  function fmt(d) { return ('0' + d.getDate()).slice(-2) + ' . ' + ('0' + (d.getMonth() + 1)).slice(-2) + ' . ' + d.getFullYear(); }
  if (!isNaN(wedding)) $('#heroDate').textContent = fmt(wedding);

  // Đếm ngược
  function set(id, v) {
    var el = $(id); if (el.textContent === String(v)) return;
    el.textContent = v; el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop');
  }
  function tick() {
    var diff = Math.max(0, wedding - new Date());
    set('#cd-d', Math.floor(diff / 864e5));
    set('#cd-h', Math.floor(diff / 36e5) % 24);
    set('#cd-m', Math.floor(diff / 6e4) % 60);
    set('#cd-s', Math.floor(diff / 1e3) % 60);
  }
  if (!isNaN(wedding)) { tick(); setInterval(tick, 1000); }

  // Sự kiện
  var thu = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
  $('#events').innerHTML = (T.suKien || []).map(function (e, i) {
    var d = new Date(e.ngay + 'T00:00');
    var day = isNaN(d) ? esc(e.ngay) : thu[d.getDay()] + ', ' + fmt(d).replace(/ /g, '');
    return '<div class="event" data-anim="up" style="transition-delay:' + (i * .15) + 's"><h3>' + esc(e.ten) + '</h3>' +
      '<div class="time">' + esc(e.gio) + '</div><div>' + day + '</div>' +
      (e.amLich ? '<p class="muted"><i>(' + et(e.amLich) + ')</i></p>' : '') +
      '<p class="place">' + et(e.diaDiem) + '</p><p class="muted">' + addr(e.diaChi) + '</p>' +
      (e.banDo ? '<a class="btn outline" target="_blank" rel="noopener" href="' + esc(e.banDo) + '">Xem bản đồ</a>' : '') + '</div>';
  }).join('');

  // Mừng cưới
  var gifts = (T.mungCuoi || []).filter(function (g) { return g && g.soTK; });
  if (!gifts.length) $('#giftSec').style.display = 'none';
  $('#gifts').innerHTML = gifts.map(function (g, i) {
    return '<div class="gift" data-anim="up" style="transition-delay:' + (i * .15) + 's"><h3>' + esc(g.ten) + '</h3>' +
      (g.qr ? '<img data-qr="' + i + '" alt="Mã QR">' : '') +
      '<p>' + esc(g.nganHang) + '</p><p class="acc">' + esc(g.soTK) + '</p><p class="muted">' + esc(g.chuTK) + '</p>' +
      '<button class="btn outline copy" data-copy="' + esc(g.soTK) + '">Sao chép số TK</button></div>';
  }).join('');
  document.querySelectorAll('[data-qr]').forEach(function (img) { setImg(img, gifts[img.getAttribute('data-qr')].qr); });
  $('#gifts').addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-copy]'); if (!b) return;
    var done = function () { b.textContent = 'Đã sao chép ✓'; setTimeout(function () { b.textContent = 'Sao chép số TK'; }, 2000); };
    if (navigator.clipboard) navigator.clipboard.writeText(b.getAttribute('data-copy')).then(done, done); else done();
  });


  // Album: tự đọc ảnh trong thư mục anh/album trên GitHub
  var photos = [], idx = 0, timer;
  function layout() {
    var n = photos.length;
    document.querySelectorAll('#gallery .slide').forEach(function (el, i) {
      var d = i - idx;
      if (d > n / 2) d -= n; if (d < -n / 2) d += n;   // vòng tròn
      var a = Math.abs(d);
      el.style.transform = 'translateX(' + (d * 62) + '%) scale(' + (a ? .78 : 1) + ')';
      el.style.zIndex = 10 - a;
      el.style.opacity = a > 2 ? 0 : 1;
      el.classList.toggle('dim', a > 0);
      el.style.pointerEvents = a > 1 ? 'none' : 'auto';
    });
    $('#carCount').textContent = n ? (idx + 1) + ' / ' + n : '';
  }
  function go(i) { if (!photos.length) return; idx = (i + photos.length) % photos.length; layout(); restart(); }
  function restart() { clearInterval(timer); if (photos.length > 1) timer = setInterval(function () { if (!$('#albumSec').classList.contains('paused')) go(idx + 1); }, 4000); }
  function renderGallery(list) {
    photos = list; idx = 0;
    $('#gallery').innerHTML = list.length
      ? list.map(function (src, i) { return '<div class="slide" data-i="' + i + '"><img loading="lazy" decoding="async" src="' + esc(src) + '" alt="Ảnh cưới ' + (i + 1) + '"></div>'; }).join('')
      : '<p class="empty">Album đang được cập nhật…</p>';
    if (!list.length) { $('#gallery').style.height = 'auto'; document.querySelector('.car-nav').style.display = 'none'; }
    layout(); restart();
  }
  $('#carPrev').addEventListener('click', function () { go(idx - 1); });
  $('#carNext').addEventListener('click', function () { go(idx + 1); });
  var gx = 0;
  $('#gallery').addEventListener('touchstart', function (e) { gx = e.touches[0].clientX; }, { passive: true });
  $('#gallery').addEventListener('touchend', function (e) { var dx = e.changedTouches[0].clientX - gx; if (Math.abs(dx) > 40) go(idx + (dx < 0 ? 1 : -1)); });
  function loadAlbum() {
    var g = T.github || {};
    var key = 'album-cache';
    try {
      var c = JSON.parse(sessionStorage.getItem(key) || 'null');
      if (c && Date.now() - c.t < 5 * 60e3) return renderGallery(c.list);
    } catch (e) {}
    if (!g.chuKho || !g.tenKho) return renderGallery(T.album || []);
    fetch('https://api.github.com/repos/' + g.chuKho + '/' + g.tenKho + '/contents/anh/album?ref=' + (g.nhanh || 'main'))
      .then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (files) {
        var list = files.filter(function (f) { return f.type === 'file' && /\.(jpe?g|png|webp|gif)$/i.test(f.name); })
          .sort(function (a, b) { return a.name.localeCompare(b.name, undefined, { numeric: true }); })
          .map(function (f) { return 'anh/album/' + encodeURIComponent(f.name); });
        try { sessionStorage.setItem(key, JSON.stringify({ t: Date.now(), list: list })); } catch (e) {}
        renderGallery(list);
      })
      .catch(function () { renderGallery(T.album || []); });
  }
  loadAlbum();

  // Xem ảnh lớn
  var lb = $('#lightbox'), cur = 0;
  function show(i) { clearInterval(timer); cur = (i + photos.length) % photos.length; $('#lbImg').src = photos[cur]; lb.hidden = false; }
  $('#gallery').addEventListener('click', function (e) {
    var sl = e.target.closest('.slide'); if (!sl) return;
    var i = +sl.dataset.i; if (i === idx) show(i); else go(i);
  });
  lb.addEventListener('click', function (e) {
    if (e.target.classList.contains('lb-prev')) show(cur - 1);
    else if (e.target.classList.contains('lb-next')) show(cur + 1);
    else if (e.target !== $('#lbImg')) { lb.hidden = true; restart(); }
  });
  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') { lb.hidden = true; restart(); }
    if (e.key === 'ArrowLeft') show(cur - 1);
    if (e.key === 'ArrowRight') show(cur + 1);
  });
  var sx = 0;
  lb.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) { var dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1)); });

  // Nhạc: phát file mp3 (mặc định anh/nhac.mp3); chưa có file thì phát Canon in D có sẵn; "tat" để tắt
  var audio = $('#bgm'), mbtn = $('#musicBtn'), box = window.HopNhac;
  var src = T.nhacNen === undefined || T.nhacNen === '' ? 'anh/nhac.mp3' : T.nhacNen;
  var off = src === 'tat', useFile = !off;
  function toBox() { useFile = false; if (!box) mbtn.hidden = true; }
  if (!off) {
    mbtn.hidden = false;
    audio.preload = 'none';   // chỉ tải nhạc khi mở thiệp, không giành mạng với ảnh
    audio.addEventListener('error', toBox);
    audio.src = src;
  }
  function isOn() { return useFile ? !audio.paused : box && box.isPlaying(); }
  function play() {
    if (off) return;
    var p = useFile ? audio.play() : box && box.play();
    if (p && p.then) p.then(function () { mbtn.classList.add('playing'); }, function () {
      if (useFile && audio.error) { toBox(); play(); }
    });
  }
  function stop() { if (useFile) audio.pause(); else if (box) box.pause(); mbtn.classList.remove('playing'); }
  // Video cưới: bấm xem thì tạm dừng nhạc nền, xem xong bật lại
  var vid = $('#weddingVideo'), vplay = $('#videoPlay'), musicWasOn = false;
  if (!T.video) $('#videoSec').style.display = 'none';
  else {
    vid.src = T.video;
    if (T.anhVideo) vid.poster = T.anhVideo;
    vplay.addEventListener('click', function () { vid.play(); });
    vid.addEventListener('play', function () {
      vplay.hidden = true;
      musicWasOn = mbtn.classList.contains('playing');
      if (musicWasOn) stop();
    });
    function after() { if (musicWasOn) { musicWasOn = false; play(); } }
    vid.addEventListener('pause', after);
    vid.addEventListener('ended', function () { vplay.hidden = false; after(); });
  }
  mbtn.addEventListener('click', function () { if (isOn()) stop(); else play(); });
  document.addEventListener('visibilitychange', function () { if (document.hidden && mbtn.classList.contains('playing')) { stop(); mbtn.dataset.resume = 1; } else if (!document.hidden && mbtn.dataset.resume) { delete mbtn.dataset.resume; play(); } });

  // Mở thiệp
  document.body.classList.add('locked');
  document.documentElement.classList.add('locked');
  $('#openBtn').addEventListener('click', function () {
    var c = $('#cover');
    // Nhả màn che ngay lập tức để khách vuốt được liền, cửa mở chỉ còn là hình ảnh
    c.style.pointerEvents = 'none';
    c.classList.add('opening', 'hide');
    document.body.classList.remove('locked');
    document.documentElement.classList.remove('locked');
    play();
    setTimeout(function () { c.style.display = 'none'; }, 1200);   // gỡ hẳn màn che khi cửa mở xong
    setTimeout(petals, 1300);
  });

  // Hiệu ứng hiện dần
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('show'); io.unobserve(en.target); } });
  }, { threshold: .15 }) : null;
  document.querySelectorAll('.sec').forEach(function (el) { el.classList.add('reveal'); });
  document.querySelectorAll('.reveal, [data-anim]').forEach(function (el) { io ? io.observe(el) : el.classList.add('show'); });

  // Tạm dừng hiệu ứng của phần đang khuất màn hình: máy chỉ vẽ phần khách đang xem, lướt mượt hơn
  if ('IntersectionObserver' in window) {
    var po = new IntersectionObserver(function (es) {
      es.forEach(function (en) { en.target.classList.toggle('paused', !en.isIntersecting); });
    }, { rootMargin: '150px 0px' });
    document.querySelectorAll('.hero, .sec').forEach(function (el) { po.observe(el); });
  }

  // Cánh hoa rơi nhẹ liên tục
  function petals() {
    if (reduce) return;
    var box = $('#petals'), sym = NHA_GAI ? ['❀', '✿', '❁', '•'] : ['❀', '❤', '✿'];
    function drop() {
      if (document.hidden || box.childElementCount > 18) return;
      var p = document.createElement('span');
      p.className = 'petal'; p.textContent = sym[Math.floor(Math.random() * sym.length)];
      p.style.left = Math.random() * 100 + 'vw';
      p.style.fontSize = 10 + Math.random() * 14 + 'px';
      p.style.setProperty('--dx', (Math.random() * 200 - 100) + 'px');
      var dur = 7 + Math.random() * 6;
      p.style.animationDuration = dur + 's';
      box.appendChild(p);
      setTimeout(function () { p.remove(); }, dur * 1000 + 200);
    }
    for (var i = 0; i < 10; i++) setTimeout(drop, i * 180);
    setInterval(drop, 700);
  }
})();
