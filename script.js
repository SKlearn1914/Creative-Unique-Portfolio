 // small helpers
    document.getElementById('year').textContent = new Date().getFullYear();

    // Typing effect
    (function () {
      const el = document.querySelector('.typing');
      const phrases = ['Web Designer', 'Graphic Designer', 'Ethical Hacker', 'MS Office Specialist', 'Web Developer', 'C++ Developer', 'Python Developer'];
      let pi = 0, li = 0, typing = true;
      function run() {
        const cur = phrases[pi];
        if (typing) {
          if (li < cur.length) { el.textContent += cur[li++]; setTimeout(run, 80); }
          else { typing = false; setTimeout(run, 900); }
        } else {
          if (li > 0) { el.textContent = cur.substring(0, --li); setTimeout(run, 40); }
          else { typing = true; pi = (pi + 1) % phrases.length; setTimeout(run, 200); }
        }
      }
      run();
    })();

    // ScrollReveal - Prestige pacing
    (function () {
      const sr = ScrollReveal({
        distance: '60px',
        duration: 1600,
        delay: 180,
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
        opacity: 0,
        scale: 1,
        viewFactor: 0.15
      });

      sr.reveal('header .hero-left', { origin: 'left', delay: 220 });
      sr.reveal('header .hero-right', { origin: 'right', delay: 300 });
      sr.reveal('#about p', { origin: 'bottom', delay: 240 });
      sr.reveal('.skill-card', { origin: 'bottom', interval: 120, delay: 200 });
      sr.reveal('.project-wrap', { origin: 'bottom', interval: 130, delay: 260 });
      sr.reveal('.service', { origin: 'bottom', interval: 130, delay: 280 });
      sr.reveal('#contact-card', { origin: 'bottom', delay: 320 });
      // remove sr-hidden class after reveal so focusable elements become interactive
      document.querySelectorAll('.sr-hidden').forEach(n => { n.classList.remove('sr-hidden') });
    })();

    // Portrait subtle parallax on cursor
    (function () {
      const p = document.getElementById('portrait');
      if (!p) return;
      const w = p.offsetWidth;
      const h = p.offsetHeight;
      p.addEventListener('mousemove', e => {
        const rect = p.getBoundingClientRect();
        const x = (e.clientX - rect.left) - rect.width / 2;
        const y = (e.clientY - rect.top) - rect.height / 2;
        const rx = (y / rect.height) * -6; // rotateX
        const ry = (x / rect.width) * 6;   // rotateY
        p.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(6px)`;
      });
      p.addEventListener('mouseleave', () => { p.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)'; });
    })();

    // Project tilt & cursor glow
    (function () {
      const wraps = document.querySelectorAll('.project-wrap');
      wraps.forEach(wrap => {
        const card = wrap.querySelector('.project-card');
        wrap.addEventListener('mousemove', e => {
          const rect = wrap.getBoundingClientRect();
          const x = (e.clientX - rect.left) / rect.width;
          const y = (e.clientY - rect.top) / rect.height;
          const rx = (y - 0.5) * 9; // rotateX
          const ry = (x - 0.5) * -9; // rotateY
          card.style.transform = `translateY(-8px) rotateX(${rx}deg) rotateY(${ry}deg)`;
          // glow via pseudo-element opacity by toggling style
          card.style.boxShadow = '0 30px 60px rgba(0,0,0,0.6), 0 10px 40px rgba(255,75,75,0.07)';
        });
        wrap.addEventListener('mouseleave', () => {
          card.style.transform = '';
          card.style.boxShadow = '';
        });
        // accessible click — small tilt on focus
        card.addEventListener('focus', () => card.style.transform = 'translateY(-8px) rotateX(2deg) rotateY(-2deg)');
        card.addEventListener('blur', () => card.style.transform = '');
      });
    })();

    // Smooth nav active on click + highlight on scroll
    (function () {
      const links = document.querySelectorAll('nav ul li a');
      const sections = [...document.querySelectorAll('main section'), document.querySelector('header')];
      function onScroll() {
        const pos = window.scrollY + (window.innerHeight / 3);
        let current = 'home';
        sections.forEach(s => { if (s.offsetTop <= pos) current = s.id || 'home'; });
        links.forEach(a => { a.classList.toggle('active', a.getAttribute('href') === '#' + current); });
      }
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
      // smooth scroll for nav clicks (native behavior handles most, but ensure focus)
      links.forEach(a => {
        a.addEventListener('click', e => {
          // small offset for fixed nav
          e.preventDefault();
          const id = a.getAttribute('href').slice(1);
          const el = document.getElementById(id);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          // manage history
          history.replaceState(null, '', '#' + id);
        });
      });
    })();

    // Contact form (EmailJS optional)
    (function () {
      const form = document.getElementById('contact-form');
      form.addEventListener('submit', e => {
        e.preventDefault();
        // Example: you can connect EmailJS here. For privacy, public keys were removed.
        // If you want EmailJS: include their SDK and init with your public key,
        // then call emailjs.sendForm(serviceID, templateID, form)
        alert('Message queued locally (demo). Implement EmailJS or your backend to send actually.');
        form.reset();
      });
    })();
 