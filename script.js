// TapTop Local: Never-Miss System selling page
// Menu toggle, footer year, and the visitor-supplied job-value math.

(function () {
  var toggle = document.getElementById('menuToggle');
  var nav = document.getElementById('mainNav');

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      var label = toggle.querySelector('.menu-label');
      if (label) { label.textContent = open ? 'Close' : 'Menu'; }
    });

    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open menu');
        var label = toggle.querySelector('.menu-label');
        if (label) { label.textContent = 'Menu'; }
      }
    });
  }

  var year = document.getElementById('year');
  if (year) { year.textContent = new Date().getFullYear(); }

  // The math runs on the visitor's own average booking value. Nothing is
  // pre-filled and no number is claimed; the input is theirs.
  var input = document.getElementById('jobValue');
  var result = document.getElementById('calcResult');

  function money(n) {
    return '$' + n.toLocaleString('en-US', { maximumFractionDigits: 0 });
  }

  if (input && result) {
    input.addEventListener('input', function () {
      var value = parseFloat(input.value);
      if (!value || value <= 0) {
        result.textContent = 'Type your number and see how fast the month pays for itself.';
        return;
      }
      var jobs = Math.ceil(300 / value);
      if (jobs === 1) {
        result.textContent = 'One booked job at ' + money(value) +
          ' covers the whole $300 month. Every booking after that is a job you would have lost.';
      } else {
        result.textContent = 'It takes ' + jobs + ' booked jobs at ' + money(value) +
          ' to cover the $300 month. Missed calls you never hear about do not get the chance.';
      }
    });
  }

  // Hero conversation: plays like a live text thread when it scrolls into
  // view. Typing dots before each business message, messages pop in from
  // their tail corner, Delivered and the Booked chip land last, then it
  // rests and plays again. Reduced motion shows the full thread at once.
  var thread = document.querySelector('.thread');
  if (thread) {
    var msgs = thread.querySelectorAll('.msg');
    var delivered = thread.querySelector('.iphone-delivered');
    var chip = thread.querySelector('.thread-chip');
    var typing = thread.querySelector('.typing');
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!reduced && 'IntersectionObserver' in window && msgs.length === 4) {
      thread.classList.add('thread-anim');
      var timers = [];
      function later(fn, ms) { timers.push(window.setTimeout(fn, ms)); }
      function reset() {
        for (var i = 0; i < msgs.length; i++) { msgs[i].classList.remove('show'); }
        if (delivered) { delivered.classList.remove('show'); }
        if (chip) { chip.classList.remove('show'); }
        if (typing) { typing.classList.remove('on'); }
      }
      function play() {
        reset();
        var T = 0;
        function at(delay, fn) { T += delay; later(fn, T); }
        function typingOn(el) {
          if (typing && el.parentNode) { el.parentNode.insertBefore(typing, el); typing.classList.add('on'); }
        }
        function typingOff() { if (typing) { typing.classList.remove('on'); } }
        at(500, function () { typingOn(msgs[0]); });
        at(1050, function () { typingOff(); msgs[0].classList.add('show'); });
        at(1250, function () { msgs[1].classList.add('show'); });
        at(1150, function () { typingOn(msgs[2]); });
        at(1050, function () { typingOff(); msgs[2].classList.add('show'); });
        at(1250, function () { msgs[3].classList.add('show'); });
        at(400, function () { if (delivered) { delivered.classList.add('show'); } });
        at(650, function () { if (chip) { chip.classList.add('show'); } });
        later(play, T + 5600);
      }
      var started = false;
      var observer = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting && !started) {
          started = true;
          play();
          observer.disconnect();
        }
      }, { threshold: 0.3 });
      observer.observe(thread);
    }
  }
})();
