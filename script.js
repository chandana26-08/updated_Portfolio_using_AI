/* =============================================
   PORTFOLIO — INTERACTIONS & ANIMATIONS
   Typing Effect · Scroll Reveal · Navigation
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileMenu();
  initTypingEffect();
  initScrollReveal();
  initActiveNavLink();
});

/* =============================================
   NAVBAR SCROLL EFFECT
   ============================================= */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  let lastScroll = 0;

  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;

    if (currentScroll > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
  }, { passive: true });
}

/* =============================================
   MOBILE HAMBURGER MENU
   ============================================= */
function initMobileMenu() {
  const toggle = document.getElementById('nav-toggle');
  const navLinks = document.getElementById('nav-links');
  if (!toggle || !navLinks) return;

  toggle.addEventListener('click', () => {
    toggle.classList.toggle('open');
    navLinks.classList.toggle('open');
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
  });

  // Close menu when a link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      toggle.classList.remove('open');
      navLinks.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

/* =============================================
   TYPING EFFECT — CODE EDITOR
   ============================================= */
function initTypingEffect() {
  const editorBody = document.getElementById('editor-body');
  if (!editorBody) return;

  const codeLines = [
    { type: 'comment', text: '// About Me' },
    { type: 'blank', text: '' },
    { type: 'declaration', keyword: 'const', variable: 'developer', equals: true },
    { type: 'object-start', text: '{' },
    { type: 'property', key: 'name', value: '"Chandana R Subramanya"', indent: 2 },
    { type: 'property', key: 'role', value: '"Java Full Stack Developer"', indent: 2 },
    { type: 'property', key: 'location', value: '"Mysore, Karnataka"', indent: 2 },
    { type: 'property', key: 'passion', value: '"Building elegant web apps"', indent: 2 },
    { type: 'property', key: 'learning', value: '"Spring Boot & React"', indent: 2 },
    { type: 'property', key: 'available', value: 'true', indent: 2, isBoolean: true },
    { type: 'object-end', text: '};' },
  ];

  let lineIndex = 0;
  let charIndex = 0;
  let currentLineEl = null;
  const typingSpeed = 32;
  const lineDelay = 200;

  function getLineHTML(line) {
    switch (line.type) {
      case 'comment':
        return `<span class="syntax-comment">${line.text}</span>`;
      case 'blank':
        return '';
      case 'declaration':
        return `<span class="syntax-keyword">${line.keyword}</span> <span class="syntax-variable">${line.variable}</span> <span class="syntax-punctuation">=</span>`;
      case 'object-start':
        return `<span class="syntax-punctuation">${line.text}</span>`;
      case 'property': {
        const indent = '  '.repeat(line.indent || 0);
        const valClass = line.isBoolean ? 'syntax-keyword' : 'syntax-string';
        return `${indent}<span class="syntax-property">${line.key}</span><span class="syntax-punctuation">:</span> <span class="${valClass}">${line.value}</span><span class="syntax-punctuation">,</span>`;
      }
      case 'object-end':
        return `<span class="syntax-punctuation">${line.text}</span>`;
      default:
        return line.text || '';
    }
  }

  function typeLine() {
    if (lineIndex >= codeLines.length) {
      // Done typing — add final cursor
      const cursor = document.createElement('span');
      cursor.className = 'typing-cursor';
      if (currentLineEl) currentLineEl.appendChild(cursor);
      return;
    }

    const line = codeLines[lineIndex];
    const fullHTML = getLineHTML(line);
    const plainText = fullHTML.replace(/<[^>]*>/g, '');

    if (charIndex === 0) {
      // Create new line element
      currentLineEl = document.createElement('div');
      currentLineEl.className = 'line';

      // Add line number
      const lineNum = document.createElement('span');
      lineNum.className = 'line-number';
      lineNum.textContent = (lineIndex + 1).toString().padStart(2, ' ');
      currentLineEl.appendChild(lineNum);

      editorBody.appendChild(currentLineEl);

      // Remove cursor from previous line
      const oldCursor = editorBody.querySelector('.typing-cursor');
      if (oldCursor) oldCursor.remove();
    }

    if (charIndex <= plainText.length) {
      // Build partial HTML up to charIndex
      const partialText = plainText.substring(0, charIndex);
      const contentSpan = currentLineEl.querySelector('.line-content');
      if (contentSpan) contentSpan.remove();

      const span = document.createElement('span');
      span.className = 'line-content';

      // For proper syntax colors, once the line is fully typed, render with HTML
      if (charIndex === plainText.length) {
        span.innerHTML = fullHTML;
      } else {
        span.textContent = partialText;
      }

      // Add cursor
      const cursor = document.createElement('span');
      cursor.className = 'typing-cursor';

      currentLineEl.appendChild(span);
      currentLineEl.appendChild(cursor);

      charIndex++;
      setTimeout(typeLine, typingSpeed);
    } else {
      // Move to next line
      lineIndex++;
      charIndex = 0;
      setTimeout(typeLine, lineDelay);
    }
  }

  // Start typing after a short delay
  setTimeout(typeLine, 800);
}

/* =============================================
   SCROLL REVEAL — IntersectionObserver
   ============================================= */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  if (!revealElements.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Don't unobserve — keeps animation state
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => observer.observe(el));
}

/* =============================================
   ACTIVE NAV LINK — Based on Scroll Position
   ============================================= */
function initActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link[data-section]');
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const sectionId = entry.target.id;

        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('data-section') === sectionId) {
            link.classList.add('active');
          }
        });
      }
    });
  }, {
    threshold: 0.3,
    rootMargin: `-${parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height')) || 72}px 0px -40% 0px`
  });

  sections.forEach(section => observer.observe(section));
}
