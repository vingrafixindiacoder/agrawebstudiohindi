
    // Scroll progress bar, full-width header expand & scroll-reactive hero headline
    const navWrap = document.querySelector('.nav-wrap');
    const progressBar = document.getElementById('scroll-progress');

    function handleScroll() {
      const scrollTop = window.scrollY;
      navWrap.classList.toggle('scrolled', scrollTop > 36);

      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        progressBar.style.width = ((scrollTop / docHeight) * 100).toFixed(2) + '%';
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // Privacy Policy Popover
    const popover = document.getElementById('privacy-popover');
    document.getElementById('open-privacy').addEventListener('click', function () {
      popover.classList.add('open');
      setTimeout(function () { document.getElementById('close-privacy').focus(); }, 50);
    });
    document.getElementById('close-privacy').addEventListener('click', function () {
      popover.classList.remove('open');
    });
    popover.addEventListener('click', function (e) {
      if (e.target === popover) popover.classList.remove('open');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') popover.classList.remove('open');
    });
  
    const drawer = document.getElementById('drawer');
    document.getElementById('open-menu').addEventListener('click', function () { drawer.showModal(); });
    document.getElementById('close-menu').addEventListener('click', function () { drawer.close(); });
    drawer.addEventListener('click', function (e) { if (e.target === drawer || e.target.closest('a')) drawer.close(); });
    window.matchMedia('(min-width: 780px)').addEventListener('change', function (e) { if (e.matches) drawer.close(); });
