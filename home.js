// TapTop Local homepage: menu, footer year, the visitor's own job-value math,
// the phone bar, and the free missed-call report form.
(function () {
  var toggle = document.getElementById('menuToggle');
  var nav = document.getElementById('mainNav');
  function setOpen(open) {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    toggle.querySelector('.menu-label').textContent = open ? 'Close' : 'Menu';
  }
  if (toggle && nav) {
    toggle.addEventListener('click', function () { setOpen(!nav.classList.contains('open')); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
  }

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Only the visitor's own numbers. Nothing pre-filled, nothing sent.
  var input = document.getElementById('jobValue');
  var missed = document.getElementById('missedWeek');
  var num = document.getElementById('calcNum');
  var note = document.getElementById('calcResult');
  function money(n) { return '$' + n.toLocaleString('en-US', { maximumFractionDigits: 0 }); }
  function update() {
    var value = parseFloat(input.value), perWeek = parseFloat(missed.value);
    if (!value || value <= 0 || !perWeek || perWeek <= 0) {
      num.textContent = '$—';
      note.textContent = 'a month at stake. Type your two numbers to see it.';
      return;
    }
    var calls = Math.round(perWeek * 52 / 12); // about 4.33 weeks a month
    num.textContent = money(Math.round(calls / 4) * value);
    note.textContent = 'a month, if just 1 in 4 of your ' + calls + ' missed calls a month was a job. That money goes to whoever calls back first.';
  }
  if (input && missed && num && note) {
    input.addEventListener('input', update);
    missed.addEventListener('input', update);
  }

  // The phone bar stays hidden while the hero's own buttons are on screen.
  var bar = document.querySelector('.mobile-bar');
  var heroActions = document.querySelector('.hero-actions');
  // It also hides at the free report form, so it never covers the form's button.
  var finalForm = document.getElementById('free-report');
  if (bar && heroActions && finalForm && 'IntersectionObserver' in window) {
    var pastHero = false, atForm = false;
    var sync = function () { bar.classList.toggle('show', pastHero && !atForm); };
    new IntersectionObserver(function (e) {
      pastHero = !e[0].isIntersecting && e[0].boundingClientRect.top < 0; sync();
    }).observe(heroActions);
    new IntersectionObserver(function (e) { atForm = e[0].isIntersecting; sync(); }).observe(finalForm);
  } else if (bar) { bar.classList.add('show'); }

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
