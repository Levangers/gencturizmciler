(function () {
  const header = document.getElementById('site-header');
  if (!header) return;

  let lastY = window.pageYOffset;
  let framePending = false;

  function updateHeader() {
    const currentY = window.pageYOffset;

    if (currentY > lastY && currentY > 20) {
      header.classList.add('nav-hidden');
    } else if (currentY < lastY || currentY <= 20) {
      header.classList.remove('nav-hidden');
    }

    lastY = currentY;
    framePending = false;
  }

  window.addEventListener('scroll', function () {
    if (!framePending) {
      framePending = true;
      window.requestAnimationFrame(updateHeader);
    }
  }, { passive: true });
})();
