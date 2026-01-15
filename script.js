/* ==========================================
 * 1. INITIAL CAROUSEL LOGIC
 * ==========================================
 */
const track = document.querySelector('.carousel-track');
const slides = Array.from(document.querySelectorAll('.carousel-slide'));
const dots = Array.from(document.querySelectorAll('.carousel-indicator'));

let index = 0;

function updateCarousel() {
  track.style.transform = `translateX(-${index * 100}%)`;
  dots.forEach(d => d.classList.remove('current-slide'));
  dots[index].classList.add('current-slide');
}

// auto-scroll every 5 sec
setInterval(() => {
  index = (index + 1) % slides.length;
  updateCarousel();
}, 5000);

// clicking dots
dots.forEach((dot, i) => {
  dot.addEventListener('click', () => {
    index = i;
    updateCarousel();
  });
});

/* ==========================================
 * 2. GOOGLE TRANSLATE INITIALIZATION
 * ==========================================
 */
function googleTranslateElementInit() {
  new google.translate.TranslateElement({
      pageLanguage: 'en',
      includedLanguages: 'hi,ta,te,ml,bn,gu,mr,pa,or,ur',
      layout: google.translate.TranslateElement.InlineLayout.SIMPLE
    },
    'google_translate_element'
  );
}
document.getElementById("langBtn").addEventListener("click", () => {
  document.getElementById("ddLang").classList.toggle("show");
});

/* ==========================================
 * 3. GENERAL UI SCRIPTS (Year, Scroll, Hover, Dropdowns)
 * ==========================================
 */

// set year
document.getElementById('year').textContent = new Date().getFullYear();

/* NAV SCROLL EFFECT */
(function() {
  const header = document.getElementById('siteHeader');
  window.addEventListener('scroll', () => header.classList.toggle('scrolled', window.scrollY > 8), {
    passive: true
  });
})();

/* LOGO HOVER: reveal label + push nav center */
(function() {
  const leftBtn = document.getElementById('leftLogo');
  const rightBtn = document.getElementById('rightLogo');
  const leftLabel = document.getElementById('leftLabel');
  const rightLabel = document.getElementById('rightLabel');
  const navCenter = document.getElementById('navCenter');

  function showLeft() {
    leftLabel.style.maxWidth = '260px';
    leftLabel.style.opacity = '1';
    leftLabel.style.transform = 'translateX(0)';
    navCenter.classList.add('push-right');
  }

  function hideLeft() {
    leftLabel.style.maxWidth = '0';
    leftLabel.style.opacity = '0';
    leftLabel.style.transform = 'translateX(-8px)';
    navCenter.classList.remove('push-right');
  }

  function showRight() {
    rightLabel.style.maxWidth = '260px';
    rightLabel.style.opacity = '1';
    rightLabel.style.transform = 'translateX(0)';
    navCenter.classList.add('push-left');
  }

  function hideRight() {
    rightLabel.style.maxWidth = '0';
    rightLabel.style.opacity = '0';
    rightLabel.style.transform = 'translateX(8px)';
    navCenter.classList.remove('push-left');
  }

  leftBtn.addEventListener('mouseenter', showLeft);
  leftBtn.addEventListener('mouseleave', hideLeft);
  leftBtn.addEventListener('focus', showLeft);
  leftBtn.addEventListener('blur', hideLeft);

  rightBtn.addEventListener('mouseenter', showRight);
  rightBtn.addEventListener('mouseleave', hideRight);
  rightBtn.addEventListener('focus', showRight);
  rightBtn.addEventListener('blur', hideRight);
})();

/* DROPDOWN TOGGLING (manual) */
(function() {
  function closeAll() {
    document.querySelectorAll('.dropdown').forEach(d => {
      d.classList.remove('show');
      d.setAttribute('aria-hidden', 'true');
    });
    document.querySelectorAll('.nav-link[data-dd]').forEach(b => b.setAttribute('aria-expanded', 'false'));
    document.getElementById('langBtn').setAttribute('aria-expanded', 'false');
  }

  // open/close for nav-link buttons
  document.querySelectorAll('.nav-link[data-dd]').forEach(btn => {
    const ddId = btn.getAttribute('data-dd');
    const dd = document.getElementById(ddId);
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = dd.classList.toggle('show');
      dd.setAttribute('aria-hidden', !open);
      btn.setAttribute('aria-expanded', open);
      // close others
      document.querySelectorAll('.dropdown').forEach(other => {
        if (other !== dd) other.classList.remove('show');
      });
      document.querySelectorAll('.nav-link[data-dd]').forEach(otherBtn => {
        if (otherBtn !== btn) otherBtn.setAttribute('aria-expanded', 'false');
      });
    });
  });

  // Multi-lang button (separate, to ensure translate div visible)
  const langBtn = document.getElementById('langBtn');
  const langDD = document.getElementById('ddLang');
  langBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = langDD.classList.toggle('show');
    langDD.setAttribute('aria-hidden', !open);
    langBtn.setAttribute('aria-expanded', open);
    // close other dropdowns
    document.querySelectorAll('.dropdown').forEach(other => {
      if (other !== langDD) other.classList.remove('show');
    });
  });

  // close on outside click or escape
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.site-header')) closeAll();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAll();
  });
})();

/* READ MORE simple toggle (expand the muted paragraph) */
(function() {
  const btn = document.getElementById('readMoreBtn');
  let open = false;
  btn.addEventListener('click', () => {
    const p = document.querySelector('.hero-left .muted');
    open = !open;
    p.style.maxHeight = open ? '400px' : '64px';
    p.style.overflow = open ? 'visible' : 'hidden';
    btn.textContent = open ? 'Show less' : 'Read more...';
  });
  // initialize collapsed
  const pInit = document.querySelector('.hero-left .muted');
  pInit.style.maxHeight = '64px';
  pInit.style.overflow = 'hidden';
})();

/* ==========================================
 * 4. CANVAS ANIMATIONS (Helix & Particles)
 * ==========================================
 */

/* DNA HELIX (permanent background) */
(function() {
  const canvas = document.getElementById('helixCanvas');
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize, {
    passive: true
  });
  resize();

  const cfg = {
    numPairs: 90,
    spacing: 12,
    amplitude: Math.min(160, window.innerWidth * 0.11),
    wavelength: 58,
    rotationSpeed: 0.0075,
    baseRadius: 5,
    baseColors: ['#048c7f', '#00c6d4', '#ff7a9a', '#025043']
  };
  let angle = 0;

  function drawHelix() {
    const W = canvas.width,
      H = canvas.height;
    ctx.clearRect(0, 0, W, H);
    const cx = W / 2,
      cy = H / 2;
    const gradient = ctx.createLinearGradient(0, 0, W, H);
    gradient.addColorStop(0, 'rgba(4,140,127,0.12)');
    gradient.addColorStop(0.5, 'rgba(255,255,255,0.06)');
    gradient.addColorStop(1, 'rgba(2,80,67,0.12)');

    const elements = [];
    for (let i = 0; i < cfg.numPairs; i++) {
      const y = cy - (cfg.numPairs * cfg.spacing) / 2 + i * cfg.spacing;
      const phase = angle + (i / cfg.wavelength) * 2 * Math.PI;
      const xLeft = cx - cfg.amplitude * Math.sin(phase);
      const xRight = cx + cfg.amplitude * Math.sin(phase);
      const depth = Math.cos(phase);
      const baseType = i % cfg.baseColors.length;
      elements.push({
        type: 'rung',
        x1: xLeft,
        x2: xRight,
        y,
        depth,
        baseType
      });
      elements.push({
        type: 'strand',
        x: xLeft,
        y,
        depth
      });
      elements.push({
        type: 'strand',
        x: xRight,
        y,
        depth
      });
    }

    elements.sort((a, b) => a.depth - b.depth);
    elements.forEach(el => {
      const alpha = 0.28 + 0.72 * ((el.depth + 1) / 2);
      ctx.globalAlpha = alpha;
      if (el.type === 'rung') {
        const c1 = cfg.baseColors[el.baseType];
        const c2 = cfg.baseColors[(el.baseType + 1) % cfg.baseColors.length];
        ctx.lineWidth = 1.4;
        ctx.strokeStyle = `rgba(2,50,44,${0.1 + alpha * 0.12})`;
        ctx.beginPath();
        ctx.moveTo(el.x1, el.y);
        ctx.lineTo(el.x2, el.y);
        ctx.stroke();

        ctx.save();
        ctx.shadowBlur = 12;
        ctx.shadowColor = c1;
        ctx.fillStyle = c1;
        ctx.beginPath();
        ctx.arc(el.x1, el.y, cfg.baseRadius, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowColor = c2;
        ctx.fillStyle = c2;
        ctx.beginPath();
        ctx.arc(el.x2, el.y, cfg.baseRadius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else {
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.moveTo(el.x, el.y - 2);
        ctx.lineTo(el.x, el.y + cfg.spacing + 2);
        ctx.stroke();
      }
    });

    ctx.globalAlpha = 1;
    angle += cfg.rotationSpeed;
    requestAnimationFrame(drawHelix);
  }
  drawHelix();
})();

/* PARTICLES & GRID LAYER */
(function() {
  const canvas = document.getElementById('particles');
  const ctx = canvas.getContext('2d');

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize, {
    passive: true
  });
  resize();
  let W = canvas.width,
    H = canvas.height;
  const opts = {
    count: Math.max(22, Math.round((W * H) / 78000)),
    speed: 0.18,
    maxDist: 140,
    pointSize: 1.5
  };
  let points = [];
  (function init() {
    W = canvas.width;
    H = canvas.height;
    points = [];
    opts.count = Math.max(22, Math.round((W * H) / 78000));
    for (let i = 0; i < opts.count; i++) {
      points.push({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * opts.speed,
        vy: (Math.random() - 0.5) * opts.speed,
        r: opts.pointSize + Math.random() * 1.6
      });
    }
  })();

  window.addEventListener('resize', init, {
    passive: true
  });

  function frame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // faint grid
    const grid = 80;
    ctx.save();
    ctx.globalAlpha = 0.03;
    ctx.strokeStyle = '#025043';
    for (let x = 0; x < canvas.width; x += grid) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    for (let y = 0; y < canvas.height; y += grid) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }
    ctx.restore();

    for (let p of points) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < -10) p.x = canvas.width + 10;
      if (p.x > canvas.width + 10) p.x = -10;
      if (p.y < -10) p.y = canvas.height + 10;
      if (p.y > canvas.height + 10) p.y = -10;

      ctx.beginPath();
      ctx.globalAlpha = 0.85;
      ctx.fillStyle = '#048c7f';
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }

    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        const a = points[i],
          b = points[j];
        const dx = a.x - b.x,
          dy = a.y - b.y;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < opts.maxDist) {
          ctx.globalAlpha = 0.12 * (1 - d / opts.maxDist);
          ctx.strokeStyle = 'rgba(4,140,127,0.14)';
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(frame);
  }
  frame();
})();

/* GOOGLE TRANSLATE: load script after the 'google_translate_element' div is present */
function googleTranslateElementInit() {
  new google.translate.TranslateElement({
    pageLanguage: 'en',
    layout: google.translate.TranslateElement.InlineLayout.SIMPLE
  }, 'google_translate_element');
}
(function loadTranslate() {
  const s = document.createElement('script');
  s.src = '//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
  s.async = true;
  document.head.appendChild(s);
})();


/* ==========================================
 * 6. NEW SCRIPT FOR AUTO-MOVING CAROUSEL
 * ==========================================
 */
(function() {
  const carousel = document.querySelector('.carousel-box');
  if (!carousel) return; // Don't run if carousel isn't on the page

  const track = carousel.querySelector('.carousel-track');
  const slides = Array.from(track.children);
  const dotsNav = carousel.querySelector('.carousel-nav');
  const dots = Array.from(dotsNav.children);
  const slideWidth = slides[0].getBoundingClientRect().width;
  let slideInterval;
  const AUTO_MOVE_DELAY = 5000; // 5 seconds

  // 1. Arrange slides next to one another
  const setSlidePosition = (slide, index) => {
    slide.style.left = slideWidth * index + 'px';
    // This is a fix for the `flex` method, we'll use transform
  };
  // We'll use CSS transform for performance
  track.style.width = `${slideWidth * slides.length}px`;

  // 2. Helper Functions
  const moveToSlide = (currentSlide, targetSlide) => {
    if (!targetSlide) return;

    const targetIndex = slides.indexOf(targetSlide);
    const amountToMove = -slideWidth * targetIndex;
    track.style.transform = `translateX(${amountToMove}px)`;

    currentSlide.classList.remove('current-slide');
    targetSlide.classList.add('current-slide');
  }

  const updateDots = (currentDot, targetDot) => {
    currentDot.classList.remove('current-slide');
    targetDot.classList.add('current-slide');
  }

  const autoMoveSlide = () => {
    const currentSlide = track.querySelector('.current-slide');
    let nextSlide = currentSlide.nextElementSibling;
    if (!nextSlide) {
      nextSlide = slides[0]; // Loop back to start
    }

    const currentDot = dotsNav.querySelector('.current-slide');
    let nextDot = currentDot.nextElementSibling;
    if (!nextDot) {
      nextDot = dots[0]; // Loop back to start
    }

    moveToSlide(currentSlide, nextSlide);
    updateDots(currentDot, nextDot);
  }

  // 3. Click listeners for dots
  dotsNav.addEventListener('click', e => {
    const targetDot = e.target.closest('button.carousel-indicator');
    if (!targetDot) return;

    const currentSlide = track.querySelector('.current-slide');
    const currentDot = dotsNav.querySelector('.current-slide');
    const targetIndex = dots.indexOf(targetDot);
    const targetSlide = slides[targetIndex];

    moveToSlide(currentSlide, targetSlide);
    updateDots(currentDot, targetDot);

    // Reset the auto-move timer when user clicks
    clearInterval(slideInterval);
    slideInterval = setInterval(autoMoveSlide, AUTO_MOVE_DELAY);
  });

  // 4. Auto-move setup
  slideInterval = setInterval(autoMoveSlide, AUTO_MOVE_DELAY);

  // 5. Bonus: Pause on hover
  carousel.addEventListener('mouseenter', () => {
    clearInterval(slideInterval);
  });

  carousel.addEventListener('mouseleave', () => {
    slideInterval = setInterval(autoMoveSlide, AUTO_MOVE_DELAY);
  });

  // 6. Responsive Resize: Recalculate width on window resize
  window.addEventListener('resize', () => {
    const newSlideWidth = slides[0].getBoundingClientRect().width;
    track.style.width = `${newSlideWidth * slides.length}px`;

    // Snap to the correct slide
    const currentSlide = track.querySelector('.current-slide');
    const targetIndex = slides.indexOf(currentSlide);
    const amountToMove = -newSlideWidth * targetIndex;
    track.style.transition = 'none'; // Disable transition for instant snap
    track.style.transform = `translateX(${amountToMove}px)`;
    // Re-enable transition after a tick
    setTimeout(() => {
      track.style.transition = 'transform 600ms ease-in-out';
    }, 10);
  }, {
    passive: true
  });

})();