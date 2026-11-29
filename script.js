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
})();
