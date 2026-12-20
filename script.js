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

  // The math runs only on the visitor's own numbers: their average job
  // value and their missed calls a week. Nothing is pre-filled, no number
  // is claimed, and nothing leaves the page. Price is shown only in the
  // Pricing section, so it is not used here.
  var input = document.getElementById('jobValue');
  var missed = document.getElementById('missedWeek');
  var result = document.getElementById('calcResult');

  function money(n) {
    return '$' + n.toLocaleString('en-US', { maximumFractionDigits: 0 });
  }

  function update() {
    var value = parseFloat(input.value);
    var perWeek = parseFloat(missed.value);
    if (!value || value <= 0 || !perWeek || perWeek <= 0) {
      result.textContent = 'Type your two numbers to see what is at stake each month.';
      return;
    }
    // About 4.33 weeks in a month.
    var calls = Math.round(perWeek * 52 / 12);
    result.textContent = 'About ' + calls + ' missed calls a month. If just one in four of them was a job, that is ' +
      money(Math.round(calls / 4) * value) + ' a month going to whoever called them back first.';
  }

  if (input && missed && result) {
    input.addEventListener('input', update);
    missed.addEventListener('input', update);
  }

  // Free missed-call report form. Sends to the Never-Miss app, which
  // saves it for TapTop Local to call back. No password, no card.
  var form = document.getElementById('leadForm');
  var done = document.getElementById('leadDone');
  var errorBox = document.getElementById('leadError');
  var submit = document.getElementById('leadSubmit');
  var LEAD_URL = 'https://app.taptoplocal.com/api/lead';

  function showError(message) {
    errorBox.textContent = message;
    errorBox.hidden = false;
  }

  // Where the visitor came from (e.g. ?utm_source=google on the Google
  // Business Profile link), so the owner sees it next to the request.
  function source() {
    try {
      return new URLSearchParams(window.location.search).get('utm_source') || '';
    } catch (e) {
      return '';
    }
  }

  if (form && done && errorBox && submit) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      errorBox.hidden = true;

      var data = {
        business_name: form.business_name.value.trim(),
        contact_name: form.contact_name.value.trim(),
        phone: form.phone.value.trim(),
        email: form.email.value.trim(),
        company_site: form.company_site.value,
        source: source()
      };
      if (!data.business_name || !data.contact_name || !data.phone || !data.email) {
        showError('Please fill in all four boxes so we can reach you.');
        return;
      }

      submit.disabled = true;
      submit.textContent = 'Sending...';
      fetch(LEAD_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      })
        .then(function (res) {
          return res.json().catch(function () { return {}; }).then(function (body) {
            if (!res.ok || !body.ok) {
              throw new Error(body.error || 'Your request did not go through. Please try again.');
            }
          });
        })
        .then(function () {
          form.hidden = true;
          done.hidden = false;
          done.focus();
        })
        .catch(function (err) {
          var message = err && err.message && err.message !== 'Failed to fetch'
            ? err.message
            : 'Your request did not go through. Please try again, or email hello@taptoplocal.com.';
          showError(message);
          submit.disabled = false;
          submit.textContent = 'Get my free report';
        });
    });
  }
})();
