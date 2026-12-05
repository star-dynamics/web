/* Cookie consent for Google Analytics 4 (Consent Mode v2).
   The visitor's choice is kept in localStorage under "sd_consent" (not a cookie) for about six months.
   Defaults (all denied) are set inline in each page's <head> before the GA tag loads. */
(function () {
  var KEY = 'sd_consent';
  var MAX_AGE = 15768e6; /* about 182 days, in milliseconds */
  var banner;

  function readChoice() {
    try {
      var c = JSON.parse(window.localStorage.getItem(KEY) || 'null');
      if (c && (c.v === 'granted' || c.v === 'denied') && Date.now() - c.t < MAX_AGE) return c.v;
    } catch (e) {}
    return null;
  }

  function saveChoice(v) {
    try { window.localStorage.setItem(KEY, JSON.stringify({ v: v, t: Date.now() })); } catch (e) {}
  }

  function gtagSafe() {
    if (typeof window.gtag === 'function') window.gtag.apply(window, arguments);
  }

  function removeAnalyticsCookies() {
    var host = window.location.hostname;
    var parts = host.split('.');
    var domains = ['', host, '.' + host];
    if (parts.length > 2) domains.push('.' + parts.slice(-2).join('.'));
    document.cookie.split(';').forEach(function (pair) {
      var name = pair.split('=')[0].trim();
      if (name === '_ga' || name.indexOf('_ga_') === 0) {
        domains.forEach(function (d) {
          document.cookie = name + '=; Max-Age=0; path=/' + (d ? '; domain=' + d : '');
        });
      }
    });
  }

  function choose(v) {
    saveChoice(v);
    gtagSafe('consent', 'update', { analytics_storage: v });
    if (v === 'denied') removeAnalyticsCookies();
    hide();
  }

  function build() {
    banner = document.createElement('div');
    banner.className = 'cookie-banner';
    banner.setAttribute('role', 'region');
    banner.setAttribute('aria-label', 'Cookie choice');
    banner.hidden = true;
    banner.innerHTML =
      '<p class="cookie-banner-text">We’d like to use Google Analytics cookies to see how people use this site. They are set only if you accept. ' +
      '<a href="/privacy/">Privacy and cookies</a></p>' +
      '<div class="cookie-banner-actions">' +
      '<button type="button" class="cookie-btn" data-choice="granted">Accept</button>' +
      '<button type="button" class="cookie-btn" data-choice="denied">Reject</button>' +
      '</div>';
    banner.addEventListener('click', function (e) {
      var b = e.target.closest('[data-choice]');
      if (b) choose(b.getAttribute('data-choice'));
    });
    document.body.appendChild(banner);
  }

  function show(focus) {
    if (!banner) build();
    banner.hidden = false;
    if (focus) { var b = banner.querySelector('.cookie-btn'); if (b) b.focus(); }
  }

  function hide() { if (banner) banner.hidden = true; }

  function init() {
    if (!readChoice()) show(false);
    document.addEventListener('click', function (e) {
      var link = e.target.closest('.cookie-settings-link');
      if (link) { e.preventDefault(); show(true); }
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
