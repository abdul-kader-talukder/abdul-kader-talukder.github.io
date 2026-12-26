(function () {
  /* ====== আপনার তথ্য: শুধু এখানে বদলালেই সব পেজে বদলাবে ====== */
  var SITE = {
    resume:    'assets/Abdul_Kader_Talukder_E&I_Automation_Engineer_CV.pdf',
    phoneShow: '(+880)-1352-156-456',
    phoneTel:  '+8801352156456',
    email:     'abdulsmailctg@gmail.com',
    linkedin:  'https://www.linkedin.com/in/engrabdulkadertalukder/',
    whatsapp:  'https://wa.me/8801677208967'   // পরে আপনার WhatsApp লিংক এখানে বসাবেন
  };


  /* ====== data.js থেকে তালিকা আঁকা (Career Episodes, Training, Education, Credentials, Software, Languages, Notes) ====== */
  var DATA = window.SITE_DATA || {};
  function mk(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  /* Career Episodes */
  var epRoot = document.querySelector('.episodes');
  if (epRoot && DATA.episodes && DATA.episodes.length) {
    epRoot.innerHTML = '';
    DATA.episodes.forEach(function (e, i) {
      var sec = mk('section', 'episode');
      sec.appendChild(mk('h3', '', 'Career Episode ' + (i + 1) + ': ' + e.title));
      var slider = mk('div', 'slider');
      (e.images || []).forEach(function (im) {
        var slide = mk('div', 'slide'), img = document.createElement('img');
        img.src = im.src; img.alt = im.caption || '';
        slide.appendChild(img); slider.appendChild(slide);
      });
      sec.appendChild(slider);
      var p = mk('p'); p.appendChild(mk('b', '', 'Summary:')); p.appendChild(document.createTextNode(' ' + e.summary));
      sec.appendChild(p);
      if (e.pdf) {
        var btn = mk('button', 'episode-btn', 'The full episode can be viewed here');
        btn.type = 'button'; btn.setAttribute('data-pdf', e.pdf);
        sec.appendChild(btn);
      }
      epRoot.appendChild(sec);
    });
  }

  /* Professional Training */
  var trRoot = document.getElementById('training-list');
  if (trRoot && DATA.training) {
    DATA.training.forEach(function (t) {
      var li = mk('li');
      if (t.logo) { var im = mk('img', 'logo'); im.src = t.logo; im.alt = t.place + ' logo'; li.appendChild(im); }
      var info = mk('div', 'info'), b = mk('b', '', t.title);
      if (t.status) { b.appendChild(document.createTextNode(' ')); b.appendChild(mk('span', 'badge-ongoing', t.status)); }
      info.appendChild(b); info.appendChild(mk('span', '', t.place));
      li.appendChild(info); trRoot.appendChild(li);
    });
  }

  /* Education ও Credentials: logo + নাম + সার্টিফিকেটের ছবি (Bootstrap-এর .row সংঘর্ষ এড়াতে inline style) */
  function renderCertList(root, list, logoH) {
    if (!root || !list) return;
    list.forEach(function (t) {
      var li = mk('li'); li.style.display = 'block';
      var row = mk('div', 'edu-row'); row.style.cssText = 'display:flex;align-items:center;gap:1.2rem;';
      if (t.logo) {
        var im = mk('img', 'logo'); im.src = t.logo; im.alt = t.place + ' logo';
        im.style.cssText = 'flex:0 0 auto;width:110px;height:' + logoH + 'px;object-fit:contain;background:#fff;border:1px solid #e6e8ea;border-radius:6px;padding:6px;';
        row.appendChild(im);
      }
      var info = mk('div', 'info'); info.style.cssText = 'flex:1 1 auto;min-width:0;';
      info.appendChild(mk('b', '', t.title)); info.appendChild(mk('span', '', t.place));
      row.appendChild(info); li.appendChild(row);
      if (t.certificate) {
        var a = mk('a', 'cert'); a.href = t.certificate; a.target = '_blank'; a.rel = 'noopener';
        a.style.cssText = 'display:block;width:fit-content;max-width:100%;margin:1.2rem auto .2rem;border:1px solid #dcdfe1;background:#fff;padding:6px;box-shadow:0 2px 8px rgba(0,0,0,.08);';
        var ci = document.createElement('img'); ci.src = t.certificate; ci.alt = t.title;
        ci.style.cssText = 'display:block;width:100%;max-width:520px;height:auto;';
        ci.onerror = function () { a.style.display = 'none'; };
        a.appendChild(ci); li.appendChild(a);
      }
      root.appendChild(li);
    });
  }
  renderCertList(document.getElementById('education-list'), DATA.education, 64);
  renderCertList(document.getElementById('credentials-list'), DATA.credentials, 72);

  /* Software Skills */
  var swRoot = document.getElementById('software-list');
  if (swRoot && DATA.software) {
    DATA.software.forEach(function (g) {
      var card = mk('div', 'card'); card.appendChild(mk('h3', '', g.title));
      var ul = mk('ul');
      (g.items || []).forEach(function (x) { ul.appendChild(mk('li', '', x)); });
      card.appendChild(ul); swRoot.appendChild(card);
    });
  }

  /* Language Skills */
  var lgRoot = document.getElementById('language-list');
  if (lgRoot && DATA.languages) {
    DATA.languages.forEach(function (l) {
      var card = mk('div', 'card'); card.appendChild(mk('h3', '', l.title)); card.appendChild(mk('p', '', l.text));
      lgRoot.appendChild(card);
    });
  }

  /* My Notes */
  var ntRoot = document.getElementById('notes-list');
  if (ntRoot && DATA.notes) {
    if (!DATA.notes.length) {
      ntRoot.className = '';
      ntRoot.appendChild(mk('p', 'lead', 'Notes will be added soon.'));
    }
    DATA.notes.forEach(function (n) {
      var card = mk('div', 'card'); card.appendChild(mk('h3', '', n.title));
      if (n.text) card.appendChild(mk('p', '', n.text));
      if (n.pdf) {
        var p = mk('p'), a = mk('a', '', 'Open note \u2192');
        a.href = n.pdf; a.target = '_blank'; a.rel = 'noopener';
        p.appendChild(a); card.appendChild(p);
      }
      ntRoot.appendChild(card);
    });
  }

  /* ====== ট্যাবের তালিকা: নতুন ট্যাব যোগ করতে এখানে একটা লাইন বাড়ান ====== */
  var PAGES = [
    { id: 'portfolio',  label: 'Portfolio',             href: './' },
    { id: 'what-i-do',  label: 'What I Do',             href: 'what-i-do.html' },
    { id: 'skills',     label: 'Core Technical Skills', href: 'core-technical-skills.html' },
    { id: 'training',   label: 'Professional Training', href: 'professional-training.html' },
    { id: 'education',  label: 'Education',             href: 'education.html' },
    { id: 'software',   label: 'Software Skills',       href: 'software-skills.html' },
    { id: 'languages',  label: 'Language Skills',       href: 'language-skills.html' },
    { id: 'credentials', label: 'Credentials &amp; Assessments', href: 'credentials.html' },
    { id: 'notes',      label: 'My Notes',              href: 'my-notes.html' }
  ];

  /* ====== ট্যাব বার তৈরি ====== */
  var nav = document.getElementById('site-nav');
  if (nav) {
    var current = document.body.getAttribute('data-page');
    var tabs = '';
    PAGES.forEach(function (p) {
      tabs += '<a class="tab' + (p.id === current ? ' active' : '') + '" href="' + p.href + '">' + p.label + '</a>';
    });
    nav.innerHTML =
      '<div class="tools">' +
        '<a class="resume" href="' + SITE.resume + '" target="_blank" rel="noopener"><i class="fa-regular fa-id-card"></i> Resume</a>' +
        '<a href="' + SITE.linkedin + '" target="_blank" rel="noopener" aria-label="LinkedIn"><i class="fa-brands fa-linkedin"></i></a>' +
        '<a href="#site-footer" aria-label="Contact"><i class="fa-brands fa-github"></i></a>' +
      '</div>' +
      '<div class="tab-grid">' + tabs + '</div>';
  }


  /* ====== ৯টি ট্যাবের জন্য ৩ কলাম লেআউট ====== */
  var tabStyle = document.createElement('style');
  tabStyle.textContent =
    '.tab-grid{grid-template-columns:repeat(3,1fr)}' +
    '@media (max-width:768px){.tab-grid{grid-template-columns:repeat(2,1fr)}.tab-grid .tab:last-child{grid-column:1/-1}}';
  document.head.appendChild(tabStyle);

  /* ====== ফুটার তৈরি ====== */
  var holder = document.getElementById('site-footer');
  if (holder) {
    holder.className = 'site-footer';
    holder.innerHTML =
      '<div class="fcol"><h4>Resume</h4>' +
        '<a class="flink res" href="' + SITE.resume + '" target="_blank" rel="noopener"><i class="fa-regular fa-id-card"></i> Resume</a></div>' +
      '<div class="fcol"><h4>Phone</h4>' +
        '<a class="flink" href="tel:' + SITE.phoneTel + '">' + SITE.phoneShow + '</a></div>' +
      '<div class="fcol"><h4>Email</h4>' +
        '<a class="flink" id="mail-btn" href="mailto:' + SITE.email + '">' + SITE.email + '</a></div>' +
      '<div class="fcol"><h4>Social</h4><div class="social">' +
        '<a href="' + SITE.linkedin + '" target="_blank" rel="noopener" aria-label="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a>' +
        '<a href="./#about" aria-label="About Me"><i class="fa-brands fa-github"></i></a>' +
        '<a href="#" id="wa-btn" aria-label="WhatsApp"><i class="fa-brands fa-whatsapp"></i></a>' +
      '</div></div>';
  }

  /* ====== WhatsApp QR পপআপ ====== */
  var modal = document.createElement('div');
  modal.className = 'modal';
  modal.innerHTML =
    '<div class="modal-box">' +
      '<button class="modal-close" aria-label="Close">&times;</button>' +
      '<h3>Chat on WhatsApp</h3>' +
      '<div id="wa-qr"></div>' +
      '<p>Scan this QR code with your phone</p>' +
      '<a class="wa-open" href="' + SITE.whatsapp + '" target="_blank" rel="noopener">Open WhatsApp</a>' +
    '</div>';
  document.body.appendChild(modal);

  var qrMade = false;
  function openModal() {
    modal.classList.add('open');
    if (!qrMade && window.QRCode) {
      new QRCode(document.getElementById('wa-qr'), {
        text: SITE.whatsapp, width: 220, height: 220,
        colorDark: '#1b1f23', colorLight: '#ffffff',
        correctLevel: QRCode.CorrectLevel.M
      });
      qrMade = true;
    }
  }
  function closeModal() { modal.classList.remove('open'); }

  document.addEventListener('click', function (e) {
    if (e.target.closest('#wa-btn')) { e.preventDefault(); openModal(); }
    else if (e.target === modal || e.target.closest('.modal-close')) { closeModal(); }
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });

  /* ====== ইমেইল মেনু: Gmail / Outlook / ডিফল্ট মেইল অ্যাপ / ঠিকানা কপি ====== */
  var mailStyle = document.createElement('style');
  mailStyle.textContent =
    '.mail-addr{margin:0 0 1.2rem;font-weight:700;word-break:break-all;color:#2b2f33}' +
    '.mail-opts{display:flex;flex-direction:column;gap:.6rem}' +
    '.mail-opts a,.mail-opts button{display:flex;align-items:center;justify-content:center;gap:.6rem;' +
      'padding:.7rem 1rem;border:2px solid #dcdfe1;border-radius:30px;background:#fff;color:#2b2f33;' +
      'font:inherit;font-weight:700;text-decoration:none;cursor:pointer;transition:color .2s,border-color .2s}' +
    '.mail-opts a:hover,.mail-opts button:hover{color:#2ecc71;border-color:#2ecc71}';
  document.head.appendChild(mailStyle);

  var mailModal = document.createElement('div');
  mailModal.className = 'modal';
  var mTo = encodeURIComponent(SITE.email);
  var mSub = encodeURIComponent('Inquiry from your portfolio');
  mailModal.innerHTML =
    '<div class="modal-box">' +
      '<button class="modal-close" aria-label="Close">&times;</button>' +
      '<h3>Send an Email</h3>' +
      '<p class="mail-addr">' + SITE.email + '</p>' +
      '<div class="mail-opts">' +
        '<a href="https://mail.google.com/mail/?view=cm&fs=1&to=' + mTo + '&su=' + mSub + '" target="_blank" rel="noopener"><i class="fa-brands fa-google"></i> Gmail</a>' +
        '<a href="https://outlook.live.com/mail/0/deeplink/compose?to=' + mTo + '&subject=' + mSub + '" target="_blank" rel="noopener"><i class="fa-brands fa-microsoft"></i> Outlook</a>' +
        '<a href="mailto:' + SITE.email + '?subject=' + mSub + '"><i class="fa-regular fa-envelope"></i> Default mail app</a>' +
        '<button type="button" id="mail-copy"><i class="fa-regular fa-copy"></i> <span>Copy address</span></button>' +
      '</div>' +
    '</div>';
  document.body.appendChild(mailModal);

  function openMail() { mailModal.classList.add('open'); }
  function closeMail() { mailModal.classList.remove('open'); }
  function copyMail(btn) {
    var label = btn.querySelector('span');
    function done() {
      label.textContent = 'Copied!';
      setTimeout(function () { label.textContent = 'Copy address'; }, 1800);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(SITE.email).then(done, function () { fallbackCopy(); });
    } else { fallbackCopy(); }
    function fallbackCopy() {
      var t = document.createElement('textarea');
      t.value = SITE.email; t.style.position = 'fixed'; t.style.opacity = '0';
      document.body.appendChild(t); t.select();
      try { document.execCommand('copy'); done(); } catch (err) {}
      document.body.removeChild(t);
    }
  }

  document.addEventListener('click', function (e) {
    if (e.target.closest('#mail-btn')) { e.preventDefault(); openMail(); }
  });
  mailModal.addEventListener('click', function (e) {
    var copy = e.target.closest('#mail-copy');
    if (copy) { copyMail(copy); return; }
    if (e.target === mailModal || e.target.closest('.modal-close') || e.target.closest('.mail-opts a')) closeMail();
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMail(); });

  /* ====== Career Episode: ছবির স্লাইডার, বড় ছবি, PDF ভিউয়ার ====== */
  var ICON_L = '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>';
  var ICON_R = '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>';
  var AUTOPLAY_MS = 4500;   // কত মিলিসেকেন্ড পরপর ছবি বদলাবে
  var reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  /* বড় ছবি (লাইটবক্স) */
  var lb = document.createElement('div');
  lb.className = 'lightbox';
  lb.innerHTML =
    '<button type="button" class="lb-btn lb-close" aria-label="Close">&times;</button>' +
    '<button type="button" class="lb-btn lb-prev" aria-label="Previous image">' + ICON_L + '</button>' +
    '<img class="lb-img" alt="">' +
    '<div class="lb-caption"></div>' +
    '<button type="button" class="lb-btn lb-next" aria-label="Next image">' + ICON_R + '</button>';
  document.body.appendChild(lb);
  var lbImg = lb.querySelector('.lb-img');
  var lbCap = lb.querySelector('.lb-caption');
  var lbSlider = null, lbIndex = 0;

  function lbShow(i) {
    var n = lbSlider.slides.length;
    lbIndex = (i + n) % n;
    var img = lbSlider.slides[lbIndex].querySelector('img');
    lbImg.src = img.currentSrc || img.src;
    lbImg.alt = img.alt;
    lbCap.textContent = img.alt;
  }
  function lbOpen(s, i) {
    lbSlider = s;
    var many = s.slides.length > 1;
    lb.querySelector('.lb-prev').style.display = many ? '' : 'none';
    lb.querySelector('.lb-next').style.display = many ? '' : 'none';
    lbShow(i);
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function lbClose() {
    lb.classList.remove('open');
    document.body.style.overflow = '';
    lbSlider = null;
  }
  lb.addEventListener('click', function (e) {
    if (e.target === lb || e.target.closest('.lb-close')) lbClose();
    else if (e.target.closest('.lb-prev')) lbShow(lbIndex - 1);
    else if (e.target.closest('.lb-next')) lbShow(lbIndex + 1);
  });

  /* PDF ভিউয়ার: PDF.js দিয়ে প্রতিটি পাতা ছবির (canvas) মতো আঁকে — Adobe/ডাউনলোড বোতাম আসে না, শুধু স্ক্রল করে পড়া যায় */
  var PDFJS_URL    = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
  var PDFJS_WORKER = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

  var pvStyle = document.createElement('style');
  pvStyle.textContent =
    '.pdf-frame{overflow-y:auto;overflow-x:hidden;background:#3b4045;-webkit-user-select:none;user-select:none;-webkit-overflow-scrolling:touch}' +
    '.pdf-frame canvas{display:block;margin:0 auto 14px;background:#fff;box-shadow:0 2px 10px rgba(0,0,0,.45)}' +
    '.pdf-msg{color:#fff;text-align:center;padding:3rem 1rem;font-weight:700;letter-spacing:.08em}';
  document.head.appendChild(pvStyle);

  var pv = document.createElement('div');
  pv.className = 'pdf-view';
  pv.innerHTML =
    '<button type="button" class="lb-btn lb-close" aria-label="Close">&times;</button>' +
    '<div class="pdf-frame"></div>';
  document.body.appendChild(pv);
  var pvFrame = pv.querySelector('.pdf-frame');
  pvFrame.addEventListener('contextmenu', function (e) { e.preventDefault(); });   // ডান-ক্লিক মেনু বন্ধ

  var pvToken = 0, pvDoc = null;

  function loadPdfJs(ok, fail) {
    function ready() { window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS_WORKER; ok(); }
    if (window.pdfjsLib) { ready(); return; }
    var sc = document.createElement('script');
    sc.src = PDFJS_URL; sc.onload = ready; sc.onerror = fail;
    document.head.appendChild(sc);
  }

  function pvMessage(text) {
    pvFrame.innerHTML = '';
    var m = document.createElement('div');
    m.className = 'pdf-msg'; m.textContent = text;
    pvFrame.appendChild(m);
    return m;
  }

  function pvOpen(url) {
    var token = ++pvToken;
    var msg = pvMessage('Loading document\u2026');
    pv.classList.add('open');
    document.body.style.overflow = 'hidden';

    loadPdfJs(function () {
      window.pdfjsLib.getDocument(url).promise.then(function (doc) {
        if (token !== pvToken) { doc.destroy(); return; }
        pvDoc = doc;
        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        var cssW = Math.min(pvFrame.clientWidth - 16, 980);
        function renderPage(n) {
          if (n > doc.numPages || token !== pvToken) return;
          doc.getPage(n).then(function (page) {
            if (token !== pvToken) return;
            var base = page.getViewport({ scale: 1 });
            var vp = page.getViewport({ scale: (cssW / base.width) * dpr });
            var cv = document.createElement('canvas');
            cv.width = vp.width; cv.height = vp.height;
            cv.style.width = cssW + 'px';
            cv.style.height = (vp.height / dpr) + 'px';
            if (msg && msg.parentNode) { msg.parentNode.removeChild(msg); msg = null; }
            pvFrame.appendChild(cv);
            page.render({ canvasContext: cv.getContext('2d'), viewport: vp }).promise.then(function () { renderPage(n + 1); });
          });
        }
        renderPage(1);
      }, function () { if (token === pvToken) pvMessage('Could not load the document.'); });
    }, function () { if (token === pvToken) pvMessage('Could not load the document viewer. Please check your connection.'); });
  }

  function pvClose() {
    pvToken++;
    if (pvDoc) { try { pvDoc.destroy(); } catch (err) {} pvDoc = null; }
    pv.classList.remove('open');
    pvFrame.innerHTML = '';
    document.body.style.overflow = '';
  }
  pv.addEventListener('click', function (e) {
    if (e.target === pv || e.target.closest('.lb-close')) pvClose();
  });
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-pdf]');
    if (b) pvOpen(b.getAttribute('data-pdf'));
  });

  document.addEventListener('keydown', function (e) {
    if (lb.classList.contains('open')) {
      if (e.key === 'Escape') lbClose();
      else if (e.key === 'ArrowLeft') lbShow(lbIndex - 1);
      else if (e.key === 'ArrowRight') lbShow(lbIndex + 1);
    }
    if (pv.classList.contains('open') && e.key === 'Escape') pvClose();
  });

  /* স্লাইডার: .slider-এর ভেতরের .slide গুলো থেকে নিজেই গঠন তৈরি করে */
  Array.prototype.forEach.call(document.querySelectorAll('.slider'), function (el) {
    var slides = Array.prototype.slice.call(el.querySelectorAll('.slide'));
    if (!slides.length) return;

    var viewport = document.createElement('div');
    viewport.className = 'slider-viewport';
    var track = document.createElement('div');
    track.className = 'slider-track';
    slides.forEach(function (sl) { track.appendChild(sl); });
    viewport.appendChild(track);

    var bar = document.createElement('div');
    bar.className = 'slider-bar';
    bar.innerHTML =
      '<button type="button" class="slider-btn prev" aria-label="Previous image">' + ICON_L + '</button>' +
      '<span class="slider-caption"></span>' +
      '<button type="button" class="slider-btn next" aria-label="Next image">' + ICON_R + '</button>';
    el.appendChild(viewport);
    el.appendChild(bar);

    var s = { slides: slides, track: track, caption: bar.querySelector('.slider-caption'), index: 0, hover: false, timer: null };

    function show(i) {
      var n = s.slides.length;
      s.index = (i + n) % n;
      s.track.style.transform = 'translateX(' + (-100 * s.index) + '%)';
      s.caption.textContent = s.slides[s.index].querySelector('img').alt;
    }
    function start() {
      if (s.timer) clearInterval(s.timer);
      if (s.slides.length < 2 || reduceMotion) return;
      s.timer = setInterval(function () {
        if (s.hover || document.hidden || lb.classList.contains('open') || pv.classList.contains('open')) return;
        show(s.index + 1);
      }, AUTOPLAY_MS);
    }

    bar.querySelector('.prev').addEventListener('click', function () { show(s.index - 1); start(); });
    bar.querySelector('.next').addEventListener('click', function () { show(s.index + 1); start(); });
    viewport.addEventListener('mouseenter', function () { s.hover = true; });
    viewport.addEventListener('mouseleave', function () { s.hover = false; });
    track.addEventListener('click', function (e) {
      var sl = e.target.closest('.slide');
      if (sl) lbOpen(s, s.slides.indexOf(sl));
    });

    el._slider = s;   // পরীক্ষার সুবিধার জন্য
    show(0);
    start();
  });

  /* ====== হিরো ফেড ও তীর বোতাম (শুধু হোম পেজে) ====== */
  var heroText = document.getElementById('hero-text');
  var boxTitle = document.getElementById('box-title');
  var go = document.getElementById('go');

  if (heroText && boxTitle) {
    var update = function () {
      var p = Math.min(window.scrollY / (window.innerHeight * 0.55), 1);
      heroText.style.opacity = 1 - p;
      boxTitle.style.opacity = p;
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
  }
  if (go) {
    go.addEventListener('click', function (e) {
      e.preventDefault();
      document.getElementById('main').scrollIntoView({ behavior: 'smooth' });
    });
  }
})();
