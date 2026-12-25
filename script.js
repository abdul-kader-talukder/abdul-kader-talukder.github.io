(function () {
  /* ====== আপনার তথ্য: শুধু এখানে বদলালেই সব পেজে বদলাবে ====== */
  var SITE = {
    resume:    'assets/resume.pdf',
    phoneShow: '(+880)-1352-156-456',
    phoneTel:  '+8801352156456',
    email:     'abdulsmailctg@gmail.com',
    linkedin:  'https://www.linkedin.com/in/engrabdulkadertalukder/',
    whatsapp:  'https://wa.me/8801677208967'   // পরে আপনার WhatsApp লিংক এখানে বসাবেন
  };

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

  /* PDF ভিউয়ার (ডাউনলোড বোতাম লুকানো) */
  var pv = document.createElement('div');
  pv.className = 'pdf-view';
  pv.innerHTML =
    '<button type="button" class="lb-btn lb-close" aria-label="Close">&times;</button>' +
    '<div class="pdf-frame"></div>';
  document.body.appendChild(pv);
  var pvFrame = pv.querySelector('.pdf-frame');

  function pvOpen(url) {
    var em = document.createElement('embed');
    em.type = 'application/pdf';
    em.src = url + '#toolbar=0&navpanes=0';
    pvFrame.innerHTML = '';
    pvFrame.appendChild(em);
    pv.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function pvClose() {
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