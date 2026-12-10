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

  // ── Homepage flash: dominant "ink" colour of an image (used by the homepage and
  //    the editor's Auto swatch, so both always agree). Returns [r,g,b] 0–1.
  window.cmsSampleInk = (function () {
    // ── Dominant "ink" color sampling ─────────────────────────────
    // Downscale the image, bin the colorful pixels by hue (weighted by how
    // saturated they are), take the winning bin's average, then normalize it
    // to a print-friendly ink: boosted saturation, mid-dark lightness.
    function hslToRgb(h, s, l) {
      const c = (1 - Math.abs(2 * l - 1)) * s;
      const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
      const m = l - c / 2;
      let r, g, b;
      if      (h <  60) { r = c; g = x; b = 0; }
      else if (h < 120) { r = x; g = c; b = 0; }
      else if (h < 180) { r = 0; g = c; b = x; }
      else if (h < 240) { r = 0; g = x; b = c; }
      else if (h < 300) { r = x; g = 0; b = c; }
      else              { r = c; g = 0; b = x; }
      return [r + m, g + m, b + m];
    }

    function rgbToHsl(r, g, b) {
      const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
      const l = (mx + mn) / 2;
      if (mx === mn) return [0, 0, l];
      const d = mx - mn;
      const s = d / (1 - Math.abs(2 * l - 1));
      let h;
      if      (mx === r) h = ((g - b) / d) % 6;
      else if (mx === g) h = (b - r) / d + 2;
      else               h = (r - g) / d + 4;
      return [(h * 60 + 360) % 360, s, l];
    }

    function sampleInk(img) {
      const SZ = 32;
      const c = document.createElement('canvas');
      c.width = SZ; c.height = SZ;
      const ctx = c.getContext('2d', { willReadFrequently: true });
      ctx.drawImage(img, 0, 0, SZ, SZ);
      const data = ctx.getImageData(0, 0, SZ, SZ).data;

      const bins = [];
      for (let i = 0; i < 12; i++) bins.push({ w: 0, r: 0, g: 0, b: 0 });
      const avg = { r: 0, g: 0, b: 0, n: 0 };

      for (let i = 0; i < data.length; i += 4) {
        const r = data[i] / 255, g = data[i + 1] / 255, b = data[i + 2] / 255;
        avg.r += r; avg.g += g; avg.b += b; avg.n++;
        const [h, s, l] = rgbToHsl(r, g, b);
        if (l > 0.92 || l < 0.08 || s < 0.15) continue; // skip whites/blacks/greys
        const bin = bins[Math.floor(h / 30) % 12];
        bin.w += s; bin.r += r * s; bin.g += g * s; bin.b += b * s;
      }

      let best = bins[0];
      bins.forEach(bn => { if (bn.w > best.w) best = bn; });

      let r, g, b;
      if (best.w > 0.5) {
        r = best.r / best.w; g = best.g / best.w; b = best.b / best.w;
      } else {
        // Image is essentially neutral (e.g. steel/black products) — use its
        // average tone, darkened, so the flash prints in a deep neutral ink.
        r = avg.r / avg.n; g = avg.g / avg.n; b = avg.b / avg.n;
      }

      let [h, s, l] = rgbToHsl(r, g, b);
      if (s > 0.05) s = Math.min(Math.max(s * 1.4, 0.35), 0.9); // boost colorful inks
      l = Math.min(Math.max(l, 0.32), 0.52);                    // keep ink mid-dark
      return hslToRgb(h, s, l);
    }

    window.cmsRgbToHsl = rgbToHsl; window.cmsHslToRgb = hslToRgb;
    return sampleInk;
  })();
  window.cmsInkHex = function (img) {
    var c = window.cmsSampleInk(img);
    return '#' + c.map(function (v) { var h = Math.round(Math.max(0, Math.min(1, v)) * 255).toString(16); return h.length < 2 ? '0' + h : h; }).join('');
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
