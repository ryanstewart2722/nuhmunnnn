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

  // Bring older content up to date (safe to run any number of times):
  // • a Heading directly above an Image strip becomes the strip's own heading,
  //   so "Behind the Scenes" always travels with its strip
  // • a Next-project card's image/title/text color move onto the project it
  //   links to, so pointing a card at a project fills everything in by itself
  window.cmsNormalize = function (site) {
    var projects = (site && site.projects) || {};
    Object.keys(projects).forEach(function (slug) {
      var blocks = projects[slug].blocks || [];
      for (var i = 0; i < blocks.length - 1; i++) {
        var a = blocks[i], b = blocks[i + 1];
        if (a.type === 'label' && b.type === 'strip' && b.heading == null) {
          b.heading = a.text || '';
          b.headGap = b.space == null ? 21 : b.space;
          b.space = a.space == null ? 60 : a.space;
          blocks.splice(i, 1);
        }
      }
    });
    Object.keys(projects).forEach(function (slug) {
      (projects[slug].blocks || []).forEach(function (b) {
        if (b.type !== 'next') return;
        var t = projects[b.project];
        if (t && !t.card && ((b.img && b.img.src) || b.title || b.year || b.client)) {
          t.card = { img: b.img && b.img.src ? b.img : { src: '' }, dark: !!b.dark };
          if (b.title && b.title !== t.title) t.card.title = b.title;
          if (b.year && b.year !== t.year) t.card.year = b.year;
          if (b.client && b.client !== t.client) t.card.client = b.client;
        }
        if (t && t.card) { delete b.img; delete b.dark; delete b.title; delete b.year; delete b.client; }
      });
    });
    // About sections: each has a layout (set from its title the first time).
    //   two     name | name | detail      (Awards, Press, Credits)
    //   contact label | address-or-link   (Contact)
    //   grid3   names in three columns    (Clients)
    //   three   name | city | years       (Work Experience)
    // Contact rows that only had the address get a label in front of it.
    var A = site && site.about;
    if (A && A.sections) A.sections.forEach(function (sec) {
      if (!sec.layout) {
        var t = (sec.title || '').toLowerCase();
        sec.layout = /contact/.test(t) ? 'contact' : /client/.test(t) ? 'grid3' : /experience|work/.test(t) ? 'three' : 'two';
      }
      // Clients starts open unless someone has unticked "Open by default" in the editor
      if (sec.open == null && /client/i.test(sec.title || '')) sec.open = true;
      if (sec.layout === 'contact') (sec.rows || []).forEach(function (r) {
        if (r.a && !r.b) {
          var v = r.a, h = (r.href || v).toLowerCase();
          r.b = v;
          r.a = /@/.test(v) || /^mailto:/.test(h) ? 'Email' : /linkedin/.test(h) ? 'LinkedIn' : /are\.na/.test(h) ? 'Are.na'
              : /instagram/.test(h) ? 'Instagram' : /twitter|x\.com/.test(h) ? 'X' : 'Website';
        }
      });
    });
    return site;
  };
  window.cmsNormalize(window.SITE);

  // Hidden projects: left out of the live site (the editor's draft preview still shows them)
  if (!isDraft) (function (site) {
    var projects = site.projects || {};
    var hidden = Object.keys(projects).filter(function (k) { return projects[k] && projects[k].hidden; });
    if (!hidden.length) return;
    var gone = function (slug) { return hidden.indexOf(slug) >= 0; };
    hidden.forEach(function (k) { delete projects[k]; });
    if (site.projectOrder) site.projectOrder = site.projectOrder.filter(function (k) { return !gone(k); });
    if (site.featured) site.featured = site.featured.filter(function (f) { return !gone(f.project); });
    (site.products || []).forEach(function (p) { if (gone(p.project)) p.project = ''; });
    Object.keys(projects).forEach(function (k) {
      var q = projects[k];
      if (q.alsoLike && gone(q.alsoLike.project)) q.alsoLike.project = '';
      q.blocks = (q.blocks || []).filter(function (b) { return !(b.type === 'next' && gone(b.project)); });
    });
  })(window.SITE);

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
