/* Nhạc nền: "Canon in D" (Pachelbel, nhạc cổ điển đã hết bản quyền)
   phát bằng tiếng hộp nhạc ngay trong trình duyệt, không cần file mp3 */
window.HopNhac = (function () {
  var ctx, master, timer, playing = false, nextTime = 0, step = 0;
  var BPM = 66, EIGHTH = 60 / BPM / 2;
  var N = function (n) { return 440 * Math.pow(2, (n - 69) / 12); };

  // Vòng hợp âm Canon: D A Bm F#m G D G A (mỗi hợp âm 4 móc đơn, cả vòng 32 móc đơn)
  var BASS = [50, 45, 47, 42, 43, 38, 43, 45];
  var CH = [[62, 66, 69], [57, 61, 64], [59, 62, 66], [54, 57, 61], [55, 59, 62], [62, 66, 69], [55, 59, 62], [57, 61, 64]];
  var ARP = [0, 1, 2, 1];

  // Giai điệu: [nốt MIDI, số móc đơn]
  var V1 = [[78, 4], [76, 4], [74, 4], [73, 4], [71, 4], [69, 4], [71, 4], [73, 4]];
  var V2 = [74, 78, 81, 79, 78, 74, 78, 76, 74, 71, 74, 69, 67, 71, 69, 67].map(function (n) { return [n, 2]; });
  var V3 = V2.map(function (x) { return [x[0] + 12, 2]; });

  // Các vòng nối tiếp nhau rồi lặp lại: [giai điệu chính, bè phụ]
  var CYCLES = [[V1, null], [V2, null], [V3, V1], [V2, V1], [V1, null]];
  function toMap(list) { var m = {}, t = 0; (list || []).forEach(function (n) { m[t] = n; t += n[1]; }); return m; }
  var MAPS = CYCLES.map(function (c) { return [toMap(c[0]), toMap(c[1])]; });

  function note(freq, t, dur, vol) {
    var o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain(), g2 = ctx.createGain();
    o.type = 'sine'; o2.type = 'triangle';
    o.frequency.value = freq; o2.frequency.value = freq * 2;
    g2.gain.value = .18;
    o.connect(g); o2.connect(g2); g2.connect(g); g.connect(master);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + .01);
    g.gain.exponentialRampToValueAtTime(.0005, t + dur);
    o.start(t); o2.start(t); o.stop(t + dur + .05); o2.stop(t + dur + .05);
  }

  function schedule() {
    while (nextTime < ctx.currentTime + .25) {
      var c = Math.floor(step / 32) % CYCLES.length, s = step % 32, chord = Math.floor(s / 4);
      note(N(CH[chord][ARP[s % 4]]), nextTime, 1.1, .07);
      if (s % 4 === 0) note(N(BASS[chord]), nextTime, 2.4, .13);
      var m = MAPS[c][0][s]; if (m) note(N(m[0]), nextTime, 1.4 + m[1] * .25, .17);
      var h = MAPS[c][1][s]; if (h) note(N(h[0]), nextTime, 1.4 + h[1] * .25, .08);
      nextTime += EIGHTH; step++;
    }
  }

  function play() {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return Promise.reject();
    if (!ctx) {
      ctx = new AC(); master = ctx.createGain(); master.gain.value = .7;
      var lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 3200;
      master.connect(lp); lp.connect(ctx.destination);
    }
    return ctx.resume().then(function () {
      if (playing) return;
      playing = true; nextTime = ctx.currentTime + .1;
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setValueAtTime(.7, ctx.currentTime);
      timer = setInterval(schedule, 60); schedule();
    });
  }
  function pause() {
    if (!playing) return;
    playing = false; clearInterval(timer);
    master.gain.setTargetAtTime(0, ctx.currentTime, .15);
  }
  return { play: play, pause: pause, isPlaying: function () { return playing; } };
})();
