/* Project AEGIS landing page behavior.
   Progressive enhancement only: with JavaScript off, all content stays visible. */
(function () {
  'use strict';

  var root = document.documentElement;
  root.classList.add('js');

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Scroll reveal. Content is never hidden unless this setup runs. */
  var revealItems = Array.prototype.slice.call(document.querySelectorAll('.reveal'));

  function revealAll() {
    revealItems.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  if (revealItems.length && 'IntersectionObserver' in window && !reduceMotion) {
    root.classList.add('reveal-on');
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });

    revealItems.forEach(function (el) {
      revealObserver.observe(el);
    });

    /* Safety net: show everything if the observer never fires. */
    window.setTimeout(function () {
      var hidden = revealItems.filter(function (el) {
        return !el.classList.contains('is-visible');
      });
      if (hidden.length) {
        var fold = window.innerHeight * 1.5;
        hidden.forEach(function (el) {
          if (el.getBoundingClientRect().top < fold) {
            el.classList.add('is-visible');
          }
        });
      }
    }, 1500);
  } else {
    revealAll();
  }

  /* Keyboard focus reveals its section and scrolls it into view without
     waiting for the observer or a smooth-scroll animation. */
  document.addEventListener('focusin', function (e) {
    var target = e.target;
    if (!target || !target.closest) {
      return;
    }
    var item = target.closest('.reveal');
    if (item) {
      item.classList.add('is-visible');
    }
    var r = target.getBoundingClientRect();
    if (r.top < 0 || r.bottom > window.innerHeight) {
      try {
        target.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' });
      } catch (err) {
        target.scrollIntoView(false);
      }
    }
  });

  /* Highlight the current section in the header nav. */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav a[href^="#"]'));
  var sections = navLinks
    .map(function (link) {
      return document.getElementById(link.getAttribute('href').slice(1));
    })
    .filter(Boolean);

  function setCurrent(id) {
    navLinks.forEach(function (link) {
      if (id && link.getAttribute('href') === '#' + id) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  if (sections.length && 'IntersectionObserver' in window) {
    /* Pick the section under a point about 42% down the screen.
       Hero and the final section have no nav links, so the highlight clears there. */
    function updateCurrent() {
      var center = window.innerHeight * 0.425;
      var current = null;
      sections.forEach(function (section) {
        var rect = section.getBoundingClientRect();
        if (rect.top <= center && rect.bottom > center) {
          current = section.id;
        }
      });
      setCurrent(current);
    }

    var navObserver = new IntersectionObserver(updateCurrent, {
      rootMargin: '-40% 0px -55% 0px',
      threshold: 0,
    });

    sections.forEach(function (section) {
      navObserver.observe(section);
    });

    window.addEventListener('resize', updateCurrent);
    updateCurrent();
  }

  /* Copy SHA256 values. */
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.top = '-1000px';
      document.body.appendChild(area);
      area.select();
      var ok = false;
      try {
        ok = document.execCommand('copy');
      } catch (err) {
        ok = false;
      }
      document.body.removeChild(area);
      if (ok) {
        resolve();
      } else {
        reject(new Error('copy failed'));
      }
    });
  }

  function flashButton(button, label, ok) {
    var text = button.querySelector('.copy-btn-text');
    if (!text) {
      return;
    }
    var original = button.getAttribute('data-label') || text.textContent;
    button.setAttribute('data-label', original);
    text.textContent = label;
    button.classList.toggle('is-copied', ok);
    window.clearTimeout(button._copyTimer);
    button._copyTimer = window.setTimeout(function () {
      text.textContent = original;
      button.classList.remove('is-copied');
    }, 2000);
  }

  Array.prototype.forEach.call(document.querySelectorAll('.copy-btn'), function (button) {
    button.addEventListener('click', function () {
      var box = button.closest ? button.closest('.hash-box') : null;
      var code = box ? box.querySelector('.hash-code') : null;
      var value = code ? code.textContent.trim() : '';
      copyText(value).then(
        function () {
          flashButton(button, 'Copied', true);
        },
        function () {
          flashButton(button, 'Select text', false);
        }
      );
    });
  });
})();
