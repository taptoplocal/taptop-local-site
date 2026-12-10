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
