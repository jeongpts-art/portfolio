(function () {
  'use strict';

  const header = document.querySelector('.header');
  const navToggle = document.querySelector('.nav-toggle');
  const navMobile = document.querySelector('.nav-mobile');
  const navOverlay = document.querySelector('.nav-overlay');
  const navMobileLinks = document.querySelectorAll('.nav-mobile-link');
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');

  // ----- 스크롤 시 헤더 배경 -----
  function onScroll() {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ----- 모바일 메뉴 열기/닫기 -----
  function openMobileNav() {
    navMobile.classList.add('open');
    navOverlay.classList.add('visible');
    navToggle.classList.add('active');
    navToggle.setAttribute('aria-label', '메뉴 닫기');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileNav() {
    navMobile.classList.remove('open');
    navOverlay.classList.remove('visible');
    navToggle.classList.remove('active');
    navToggle.setAttribute('aria-label', '메뉴 열기');
    document.body.style.overflow = '';
  }

  navToggle.addEventListener('click', function () {
    if (navMobile.classList.contains('open')) {
      closeMobileNav();
    } else {
      openMobileNav();
    }
  });

  navOverlay.addEventListener('click', closeMobileNav);

  navMobileLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      closeMobileNav();
    });
  });

  // ----- Contact 폼 제출 -----
  if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();

      formFeedback.classList.remove('success', 'error');
      formFeedback.textContent = '';

      if (!name || !email || !message) {
        formFeedback.textContent = '모든 항목을 입력해 주세요.';
        formFeedback.classList.add('error');
        return;
      }

      // 실제 백엔드가 없으므로 성공 메시지만 표시
      formFeedback.textContent = '메시지가 전송되었습니다. 감사합니다!';
      formFeedback.classList.add('success');
      contactForm.reset();
    });
  }
})();
