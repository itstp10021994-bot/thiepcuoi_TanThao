/* Nhạc nền hộp nhạc tự phát bằng trình duyệt (giai điệu tự soạn, không cần file mp3) */
window.HopNhac = (function () {
  var ctx, master, timer, playing = false, nextTime = 0, step = 0;
  var BPM = 84, EIGHTH = 60 / BPM / 2;
  var N = function (n) { return 440 * Math.pow(2, (n - 69) / 12); };
  // Hợp âm theo ô nhịp: C G Am F C G F G
  var CH = [[48, 55, 60, 64], [43, 50, 55, 59], [45, 52, 57, 60], [41, 48, 53, 57], [48, 55, 60, 64], [43, 50, 55, 59], [41, 48, 53, 57], [43, 50, 55, 62]];
  // Giai điệu: [nốt MIDI, số móc đơn]
  var MEL = [
    [[76, 2], [79, 2], [81, 2], [79, 2]],
    [[77, 2], [76, 2], [74, 4]],
    [[72, 2], [76, 2], [81, 2], [79, 2]],
    [[77, 2], [81, 2], [79, 4]],
    [[76, 2], [79, 2], [84, 2], [83, 2]],
    [[81, 2], [79, 2], [74, 4]],
    [[77, 2], [76, 2], [74, 2], [72, 2]],
    [[74, 4], [72, 4]]
  ];
  var ARP = [0, 1, 2, 3, 2, 1, 2, 1];
  // Dàn nốt ra 64 móc đơn
  var melSteps = {};
  MEL.forEach(function (bar, b) { var s = b * 8; bar.forEach(function (n) { melSteps[s] = n; s += n[1]; }); });

  function note(freq, t, dur, vol) {
    var o = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sine'; o2.type = 'triangle';
    o.frequency.value = freq; o2.frequency.value = freq * 2;
    var g2 = ctx.createGain(); g2.gain.value = .18;
    o.connect(g); o2.connect(g2); g2.connect(g); g.connect(master);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + .01);
    g.gain.exponentialRampToValueAtTime(.0005, t + dur);
    o.start(t); o2.start(t); o.stop(t + dur + .05); o2.stop(t + dur + .05);
  }
  function schedule() {
    while (nextTime < ctx.currentTime + .25) {
      var bar = Math.floor(step / 8) % 8, s = step % 64;
      note(N(CH[bar][ARP[step % 8]]), nextTime, 1.2, .09);
      if (step % 8 === 0) note(N(CH[bar][0] - 12), nextTime, 2.2, .1);
      if (melSteps[s]) note(N(melSteps[s][0]), nextTime, 1.6 + melSteps[s][1] * .15, .16);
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
