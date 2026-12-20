// Homepage scroll story. Scroll position through the story (0 to 1)
// drives the phone: a slight 3D tilt that settles, the missed call, the
// text thread, then a flip to the owner's lock screen. Native scroll, no
// libraries; scrolling up reverses everything.
(function () {
  var story = document.getElementById('story');
  if (!story) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var sticky = story.querySelector('.story-sticky');
  var device = document.getElementById('device');
  var call = story.querySelector('.scr-call');
  var msg = story.querySelector('.scr-msg');
  var bubbles = [].slice.call(story.querySelectorAll('.b'));
  var typing = story.querySelector('[data-typing]');
  var notifs = [].slice.call(story.querySelectorAll('.notif'));
  var who = story.querySelector('.who');
  var beats = [].slice.call(story.querySelectorAll('[data-beat]'));
  var ticking = false;
  function clamp(v) { return Math.max(0, Math.min(1, v)); }
  function ease(t) { return t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
  function progress() {
    var run = story.offsetHeight - sticky.offsetHeight;
    return run > 0 ? clamp((sticky.getBoundingClientRect().top - story.getBoundingClientRect().top) / run) : 0;
  }
  function render() {
    ticking = false;
    var p = progress();
    var settle = ease(clamp(p / 0.25));
    var flip = ease(clamp((p - 0.76) / 0.08)) * 180;
    var tiltY = -16 * (1 - settle), tiltX = 8 * (1 - settle);
    device.style.transform = 'rotateX(' + tiltX + 'deg) rotateY(' + (tiltY + flip) + 'deg) scale(' + (0.94 + 0.06 * settle) + ')';
    call.classList.toggle('ended', p > 0.13);
    var showMsg = p > 0.22;
    call.style.opacity = showMsg ? 0 : 1;
    msg.style.opacity = showMsg ? 1 : 0;
    var nextThem = null;
    bubbles.forEach(function (b) {
      var on = p >= parseFloat(b.getAttribute('data-at'));
      if (on !== b.classList.contains('on')) b.classList.toggle('on', on);
      if (!on && !nextThem && b.classList.contains('b-them')) nextThem = b;
    });
    var typingOn = showMsg && !!nextThem && p >= parseFloat(nextThem.getAttribute('data-at')) - 0.06;
    typing.classList.toggle('on', typingOn);
    if (typingOn && typing.nextSibling !== nextThem) nextThem.parentNode.insertBefore(typing, nextThem);
    notifs.forEach(function (n) { n.classList.toggle('on', p >= parseFloat(n.getAttribute('data-at'))); });
    who.classList.toggle('owner', flip > 90);
    var beat = p < 0.22 ? 0 : p < 0.8 ? 1 : 2;
    beats.forEach(function (li) { li.classList.toggle('on', +li.getAttribute('data-beat') === beat); });
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(render); } }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  render();
})();
