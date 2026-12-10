// ═══════════════════════════════════════════════════════════════════
//  CMS content loader — load right after content/site.js
//  window.SITE = published content (from content/site.js)
//  ?draft=1 swaps in the editor's draft so the admin preview shows
//  unpublished changes. Loaded synchronously so page scripts can read
//  window.SITE immediately, exactly like the old hard-coded arrays.
// ═══════════════════════════════════════════════════════════════════
// Supabase (Naman's project). The publishable key is meant to be public:
// row-level security only lets visitors read the *published* content.
window.SUPABASE = {
  url: 'https://qrozfukhnengfowaujvb.supabase.co',
  key: 'sb_publishable_n1R7COcIRKTqGD05uV4SyQ_fOUX20HE',
  storageKey: 'sb-qrozfukhnengfowaujvb-auth-token',
};
(function () {
  var SB = window.SUPABASE;
  var isDraft = /[?&]draft=1\b/.test(location.search);
  window.CMS_DRAFT = isDraft;
  if (window.CMS_SKIP_CONTENT) return; // the editor loads content itself

  function sync(url, headers) {
    try {
      var x = new XMLHttpRequest();
      x.open('GET', url, false);
      for (var h in headers || {}) x.setRequestHeader(h, headers[h]);
      x.send();
      return x.status === 200 ? JSON.parse(x.responseText) : null;
    } catch (e) { return null; }
  }
  function fromSupabase(id, token) {
    var headers = { apikey: SB.key };
    if (token) headers.Authorization = 'Bearer ' + token;
    var rows = sync(SB.url + '/rest/v1/site_content?select=data&id=eq.' + id, headers);
    return rows && rows[0] && rows[0].data ? rows[0].data : null;
  }
  function editorToken() {
    try { var s = JSON.parse(localStorage.getItem(SB.storageKey) || 'null'); return s && s.access_token; } catch (e) { return null; }
  }

  var data = null;
  if (isDraft) {
    // Editor preview: the signed-in editor's draft, else the local dev server's draft
    var t = editorToken();
    if (t) data = fromSupabase('draft', t);
    if (!data) data = sync('/api/draft');
  }
  // Live content from Supabase; if it can't be reached, the copy bundled
  // with the site (content/site.js) is used, so the site never breaks.
  if (!data) data = fromSupabase('published');
  if (data) window.SITE = data;
  })();
(function () {
  var isDraft = window.CMS_DRAFT;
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
