// ═══════════════════════════════════════════════════════════════════
//  CMS content loader — load right after content/site.js
//  window.SITE = published content (from content/site.js)
//  ?draft=1 swaps in the editor's draft so the admin preview shows
//  unpublished changes. Loaded synchronously so page scripts can read
//  window.SITE immediately, exactly like the old hard-coded arrays.
// ═══════════════════════════════════════════════════════════════════
(function () {
  var isDraft = /[?&]draft=1\b/.test(location.search);
  window.CMS_DRAFT = isDraft;
  if (isDraft) {
    try {
      var x = new XMLHttpRequest();
      x.open('GET', '/api/draft', false);
      x.send();
      if (x.status === 200) window.SITE = JSON.parse(x.responseText);
    } catch (e) { /* fall back to published */ }
  }
  window.SITE = window.SITE || {};

  // Keep drafts in preview: internal links carry ?draft=1 along
  if (isDraft) {
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href]');
      if (!a || a.origin !== location.origin || /[?&]draft=1/.test(a.href)) return;
      a.href += (a.href.indexOf('?') < 0 ? '?' : '&') + 'draft=1';
    }, true);
  }

  window.cmsProjectUrl = function (slug) {
    return '/p/' + encodeURIComponent(slug) + (isDraft ? '?draft=1' : '');
  };
  window.cmsEsc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
})();
