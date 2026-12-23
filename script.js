(function () {
  /* ====== আপনার তথ্য: শুধু এখানে বদলালেই সব পেজে বদলাবে ====== */
  var SITE = {
    resume:    'assets/resume.pdf',
    phoneShow: '(+880)-1352-156-456',
    phoneTel:  '+8801352156456',
    email:     'abdulsmailctg@gmail.com',
    linkedin:  'https://www.linkedin.com/in/engrabdulkadertalukder/',
    whatsapp:  'https://wa.me/8801352156456'   // পরে আপনার WhatsApp লিংক এখানে বসাবেন
  };

  /* ====== ট্যাবের তালিকা: নতুন ট্যাব যোগ করতে এখানে একটা লাইন বাড়ান ====== */
  var PAGES = [
    { id: 'portfolio',  label: 'Portfolio',             href: 'index.html' },
    { id: 'what-i-do',  label: 'What I Do',             href: 'what-i-do.html' },
    { id: 'skills',     label: 'Core Technical Skills', href: 'core-technical-skills.html' },
    { id: 'training',   label: 'Professional Training', href: 'professional-training.html' },
    { id: 'education',  label: 'Education',             href: 'education.html' },
    { id: 'software',   label: 'Software Skills',       href: 'software-skills.html' },
    { id: 'languages',  label: 'Language Skills',       href: 'language-skills.html' },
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
        '<a class="flink" href="mailto:' + SITE.email + '">' + SITE.email + '</a></div>' +
      '<div class="fcol"><h4>Social</h4><div class="social">' +
        '<a href="' + SITE.linkedin + '" target="_blank" rel="noopener" aria-label="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a>' +
        '<a href="index.html#about" aria-label="About Me"><i class="fa-brands fa-github"></i></a>' +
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
