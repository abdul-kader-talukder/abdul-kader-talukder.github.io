(function () {
  var heroText = document.getElementById('hero-text');
  var boxTitle = document.getElementById('box-title');

  function update() {
    var p = Math.min(window.scrollY / (window.innerHeight * 0.55), 1);
    heroText.style.opacity = 1 - p;   // বড় টাইটেল মিলিয়ে যায়
    boxTitle.style.opacity = p;       // বক্সের টাইটেল ফুটে ওঠে
  }
  window.addEventListener('scroll', update, { passive: true });
  update();

  document.getElementById('go').addEventListener('click', function (e) {
    e.preventDefault();
    document.getElementById('main').scrollIntoView({ behavior: 'smooth' });
  });
})();
