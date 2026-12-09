/* ============================================================================
   Mokoko! Community Wiki — shared behaviour
   ============================================================================

   THEMES
   ----------------------------------------------------------------------------
   The warm holiday-night and frosty ice themes share the same site behavior.
   ========================================================================== */
(function(){
  // Let each page start at its own top instead of briefly restoring the
  // previous document's scroll position. Hash links still resolve normally.
  if('scrollRestoration' in history){
    try{ history.scrollRestoration = 'manual'; }catch(e){}
  }
  if(!location.hash){
    try{ window.scrollTo(0, 0); }catch(e){}
  }

  function setupVisibilityPause(){
    function syncVisibility(){
      document.documentElement.classList.toggle('page-hidden', document.hidden);
    }
    document.addEventListener('visibilitychange', syncVisibility);
    syncVisibility();
  }

  function setupSharedSnow(){
    var toggle = document.getElementById('globalSnowToggle');
    var pageCanvas = document.getElementById('snow-canvas');
    if(pageCanvas){
      pageCanvas.classList.add('site-snow-canvas');
      var shell = document.querySelector('.shell');
      if(shell) shell.insertBefore(pageCanvas, shell.firstChild);
      else document.body.appendChild(pageCanvas);

      var pageToggle = document.getElementById('snow-toggle');
      if(pageToggle){
        if(toggle && document.body.classList.contains('home')){
          pageToggle.hidden = true;
          function syncSnowToggle(){
            var enabled = pageToggle.getAttribute('aria-pressed') === 'true';
            toggle.setAttribute('aria-pressed', String(enabled));
            toggle.setAttribute('aria-label', enabled ? 'Turn snowfall off' : 'Turn snowfall on');
            toggle.title = enabled ? 'Snowfall: on' : 'Snowfall: off';
            toggle.querySelector('.global-snow-label').textContent = enabled ? 'Snow: On' : 'Snow: Off';
          }
          toggle.addEventListener('click', function(){ pageToggle.click(); });
          pageToggle.addEventListener('click', syncSnowToggle);
          syncSnowToggle();
        }
        function startPageSnow(){
          if(prefersReducedMotion() || prefersReducedData() || prefersLowEndTouch() ||
              document.documentElement.classList.contains('calm')) return;
          if(pageToggle.getAttribute('aria-pressed') === 'true') pageToggle.click();
          pageToggle.click();
        }
        if(document.readyState === 'complete') startPageSnow();
        else window.addEventListener('load', startPageSnow, {once: true});
      }
      return;
    }
    if(!toggle) return;

    var canvas = document.createElement('canvas');
    canvas.className = 'site-snow-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    var context = canvas.getContext('2d');
    if(!context){
      toggle.disabled = true;
      toggle.title = 'Snowfall is unavailable in this browser';
      return;
    }
    var shell = document.querySelector('.shell');
    if(shell) shell.insertBefore(canvas, shell.firstChild);
    else document.body.appendChild(canvas);

    var width = 0;
    var height = 0;
    var pixelRatio = 1;
    var flakes = [];
    var animationFrame = 0;
    var snowEnabled = false;
    var isTouch = false;
    try{ isTouch = window.matchMedia('(hover: none)').matches; }catch(e){}

    function resize(){
      width = window.innerWidth;
      height = window.innerHeight;
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      var count = Math.min(isTouch ? 20 : 48, Math.max(12, Math.floor(width / (isTouch ? 24 : 28))));
      flakes = Array.from({length: count}, function(){
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          radius: Math.random() * 1.5 + .7,
          speed: Math.random() * .45 + .2,
          drift: Math.random() * .3 - .15,
          opacity: Math.random() * .4 + .25
        };
      });
    }

    function animate(){
      animationFrame = 0;
      if(!snowEnabled || document.hidden) return;
      context.clearRect(0, 0, width, height);
      flakes.forEach(function(flake){
        context.beginPath();
        context.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        context.fillStyle = 'rgba(255, 244, 226, ' + flake.opacity + ')';
        context.fill();
        flake.y += flake.speed;
        flake.x += flake.drift + Math.sin(flake.y * .01) * .15;
        if(flake.y > height){ flake.y = -4; flake.x = Math.random() * width; }
        if(flake.x > width) flake.x = 0;
        if(flake.x < 0) flake.x = width;
      });
      animationFrame = window.requestAnimationFrame(animate);
    }

    function setSnowEnabled(enabled){
      snowEnabled = enabled;
      toggle.setAttribute('aria-pressed', String(enabled));
      toggle.setAttribute('aria-label', enabled ? 'Turn snowfall off' : 'Turn snowfall on');
      toggle.title = enabled ? 'Snowfall: on' : 'Snowfall: off';
      toggle.querySelector('.global-snow-label').textContent = enabled ? 'Snow: On' : 'Snow: Off';
      canvas.style.display = enabled ? 'block' : 'none';
      if(enabled && !document.hidden){
        if(!animationFrame) animate();
      }else{
        window.cancelAnimationFrame(animationFrame);
        animationFrame = 0;
        context.clearRect(0, 0, width, height);
      }
    }

    toggle.addEventListener('click', function(){ setSnowEnabled(!snowEnabled); });
    window.addEventListener('resize', resize, {passive: true});
    document.addEventListener('visibilitychange', function(){
      if(document.hidden){
        window.cancelAnimationFrame(animationFrame);
        animationFrame = 0;
      }else if(snowEnabled){
        animate();
      }
    });

    resize();
    setSnowEnabled(!(prefersReducedMotion() || prefersReducedData() || prefersLowEndTouch()));
  }

  function setupWinterEasterEgg(){
    if(!document.body.classList.contains('home')) return;
    var typed = '';
    var friendTimer = 0;
    var toastTimer = 0;
    var secrets = {
      mokoko: { message: 'A little more magic for the Mokoko community.' },
      santa: {
        message: 'A very festive cat says meow-rry Christmas.',
        art: '<svg class="winter-friend__art" viewBox="0 0 120 120" aria-hidden="true"><ellipse cx="60" cy="106" rx="36" ry="7" fill="#061421" opacity=".28"/><path d="M28 52 24 21l25 16c8-3 16-3 24 0l24-16-3 34c9 12 11 28 5 41-7 16-21 22-40 22s-34-6-41-22c-6-14-4-31 10-44Z" fill="#71879a" stroke="#d8efff" stroke-width="3" stroke-linejoin="round"/><path d="m33 31 12 13-14 3ZM88 31 76 44l14 3Z" fill="#efb6c7"/><path d="M38 77c0-7 5-12 11-12s10 5 10 12M62 77c0-7 5-12 11-12s10 5 10 12" fill="none" stroke="#182d42" stroke-width="4" stroke-linecap="round"/><path d="m55 84 5 4 5-4Z" fill="#f3a5bb"/><path d="M60 88c-1 6-6 7-10 5M60 88c1 6 6 7 10 5" fill="none" stroke="#182d42" stroke-width="2" stroke-linecap="round"/><path d="M31 83 11 79M31 91 12 94M89 83l20-4M89 91l19 3" fill="none" stroke="#d8efff" stroke-width="2" stroke-linecap="round"/><path d="M36 42 46 12 84 20 96 48c-18-9-42-11-60-6Z" fill="#e84b5b" stroke="#a72d45" stroke-width="2" stroke-linejoin="round"/><path d="m46 12 8-10 15 15Z" fill="#e84b5b" stroke="#a72d45" stroke-width="2" stroke-linejoin="round"/><path d="m46 12 8-10 15 15-12-3Z" fill="#fff6ec"/><path d="M35 41c16-6 39-3 59 5l-4 10c-20-8-41-10-59-5Z" fill="#fff6ec" stroke="#d9e8f0" stroke-width="2"/><circle cx="53" cy="7" r="7" fill="#fff6ec" stroke="#d9e8f0" stroke-width="2"/><path d="M45 115c-5-7-5-17-1-24M76 115c5-7 5-17 1-24" fill="none" stroke="#d8efff" stroke-width="3" stroke-linecap="round"/></svg>',
        label: 'Dismiss the Santa-hat cat'
      }
    };

    document.addEventListener('keydown', function(e){
      if(e.key.length !== 1 || e.ctrlKey || e.metaKey || e.altKey) return;
      if(e.target && (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable)) return;

      typed = (typed + e.key.toLowerCase()).slice(-7);
      var secret = Object.keys(secrets).find(function(word){ return typed.slice(-word.length) === word; });
      if(!secret) return;
      var surprise = secrets[secret];

      var toast = document.getElementById('winterSecretToast');
      if(!toast){
        toast = document.createElement('div');
        toast.id = 'winterSecretToast';
        toast.className = 'easter-toast';
        toast.setAttribute('role', 'status');
        toast.setAttribute('aria-live', 'polite');
        document.body.appendChild(toast);
      }
      toast.textContent = surprise.message;
      toast.classList.add('is-visible');
      window.clearTimeout(toastTimer);
      toastTimer = window.setTimeout(function(){ toast.classList.remove('is-visible'); }, 2800);

      if(surprise.art){
        var oldFriend = document.querySelector('.winter-friend');
        if(oldFriend) oldFriend.remove();
        window.clearTimeout(friendTimer);
        var friend = document.createElement('button');
        friend.type = 'button';
        friend.className = 'winter-friend winter-friend--' + secret;
        friend.setAttribute('aria-label', surprise.label);
        friend.innerHTML = surprise.art + '<span class="winter-friend__sparkle" aria-hidden="true">✦</span>';
        friend.addEventListener('click', function(){ friend.remove(); });
        document.body.appendChild(friend);
        friendTimer = window.setTimeout(function(){ friend.remove(); }, 9000);
      }
    });
  }

  function prefersReducedMotion(){
    try{ return window.matchMedia('(prefers-reduced-motion: reduce)').matches; }
    catch(e){ return false; }
  }

  function prefersReducedData(){
    try{ return window.matchMedia('(prefers-reduced-data: reduce)').matches; }
    catch(e){ return false; }
  }

  function prefersLowEndTouch(){
    try{
      return window.matchMedia('(hover: none)').matches &&
        typeof navigator.hardwareConcurrency === 'number' &&
        navigator.hardwareConcurrency <= 4;
    }catch(e){ return false; }
  }

  setupVisibilityPause();
  setupSharedSnow();
  setupWinterEasterEgg();

  // Solidify the topbar once the page moves so the home hero stays cinematic.
  function syncScrolled(){
    document.body.classList.toggle('scrolled', window.scrollY > 14);
  }
  window.addEventListener('scroll', syncScrolled, { passive: true });
  syncScrolled();

  if('serviceWorker' in navigator){
    window.addEventListener('load', function(){
      navigator.serviceWorker.register('/sw.js').catch(function(){});
    });
  }

  // ---- Header links dropdown ------------------------------------------------
  var linksBtn = document.getElementById('linksBtn');
  var dropdown = document.getElementById('linksDropdown');
  if(linksBtn && dropdown){
    linksBtn.addEventListener('click', function(e){
      e.stopPropagation();
      var isOpen = dropdown.classList.toggle('open');
      linksBtn.classList.toggle('active', isOpen);
      linksBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
    document.addEventListener('click', function(e){
      if(!dropdown.contains(e.target) && e.target !== linksBtn){
        dropdown.classList.remove('open');
        linksBtn.classList.remove('active');
        linksBtn.setAttribute('aria-expanded', 'false');
      }
    });
    document.addEventListener('keydown', function(e){
      if(e.key === 'Escape'){
        dropdown.classList.remove('open');
        linksBtn.classList.remove('active');
        linksBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // ---- Sidebar --------------------------------------------------------------
  var menuBtn = document.getElementById('menuBtn');
  var sidebar = document.getElementById('sidebar');
  var sidebarClose = document.getElementById('sidebarClose');
  var backdrop = document.getElementById('sidebarBackdrop');
  var main = document.querySelector('main');

  function isMobile(){
    try { return window.matchMedia('(max-width:960px)').matches; }
    catch(e){ return window.innerWidth <= 960; }
  }

  function setMenuState(open, returnFocus){
    if(!sidebar) return;

    sidebar.classList.toggle('open', open);
    if(backdrop) backdrop.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);

    if(menuBtn){
      menuBtn.classList.toggle('active', open);
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      menuBtn.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    }

    if(main) main.inert = open;
    if(isMobile()) sidebar.inert = !open;
    else sidebar.inert = false;
    if(sidebarClose) sidebarClose.tabIndex = open ? 0 : -1;

    if(open){
      // Move focus into the drawer so keyboard users are not left behind it.
      window.setTimeout(function(){
        if(sidebarClose) sidebarClose.focus({preventScroll:true});
      }, 30);
    }else if(returnFocus && menuBtn){
      menuBtn.focus({preventScroll:true});
    }
  }

  function syncSidebarMode(){
    if(!sidebar) return;
    if(isMobile()){
      sidebar.inert = !sidebar.classList.contains('open');
      if(menuBtn) menuBtn.setAttribute('aria-expanded', sidebar.classList.contains('open') ? 'true' : 'false');
    }else{
      setMenuState(false, false);
      sidebar.inert = false;
      if(menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
      if(main) main.inert = false;
    }
  }

  if(menuBtn && sidebar){
    menuBtn.addEventListener('click', function(){
      if(isMobile()){
        setMenuState(!sidebar.classList.contains('open'), false);
      }else{
        document.body.classList.toggle('sidebar-collapsed');
      }
    });

    sidebar.addEventListener('click', function(e){
      if(e.target.closest('a')) setMenuState(false, false);
    });
  }

  if(sidebarClose){
    sidebarClose.addEventListener('click', function(){ setMenuState(false, true); });
  }

  if(backdrop){
    backdrop.addEventListener('click', function(){ setMenuState(false, true); });
  }

  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape' && sidebar && sidebar.classList.contains('open')){
      setMenuState(false, true);
    }
  });

  syncSidebarMode();
  window.addEventListener('resize', syncSidebarMode);

  // Mark active nav link by current path (folder+filename, so index.html in
  // different folders doesn't collide). Works with or without .html / trailing slash.
  function normalize(pathStr){
    pathStr = pathStr || '/';
    if(pathStr.charAt(pathStr.length - 1) === '/') pathStr += 'index.html';
    var parts = pathStr.split('/').filter(Boolean).map(function(s){
      return s.toLowerCase().replace(/\.html$/, '');
    });
    if(parts.length > 1 && parts[parts.length - 1] === 'index') parts.pop();
    return parts.slice(-2).join('/');
  }
  var here = normalize(location.pathname);
  document.querySelectorAll('.navlink').forEach(function(l){
    var href = normalize(new URL(l.getAttribute('href'), location.href).pathname);
    if(href === here){
      l.classList.add('active');
      l.setAttribute('aria-current', 'page');
    }
  });

  // ---- Scroll-in motion -----------------------------------------------------
  // Reveals are intentionally reversible: scrolling back up puts off-screen
  // sections back into their hidden state, so scrolling down fades them in
  // again. Elements above the viewport stay visible.
  var revealAll = null;

  function setupReveals(){
    if(prefersReducedMotion() || !('IntersectionObserver' in window)) return null;
    var pageMain = document.querySelector('main');
    if(!pageMain) return null;

    var targets = [];
    var cardSelector = '.card, .pagenav-card, [class*="mk-"][class*="card"]:not(.fixed):not([hidden]), '
      + '.mk-faq-item, .mk-masthead, .mk-div-head, .mk-guide-section';
    if(document.body.classList.contains('home')){
      targets = Array.prototype.slice.call(pageMain.querySelectorAll(
        '.home-section .section-head, .home-grid > .home-card, '
        + '.home-about > .prose, .home-about > .server-panel, '
        + '.popular-grid > .home-pop, .discord-cta, .vote-strip, .home-pagenav'
      ));
    }else{
      Array.prototype.forEach.call(pageMain.children, function(el){
        if(el.matches('.cards')){
          Array.prototype.forEach.call(el.children, function(card){
            if(card.classList.contains('card')) targets.push(card);
          });
          return;
        }
        if(el.classList.contains('lede')) return;
        if(/^(H2|H3|P|UL|OL|PRE|FIGURE)$/.test(el.tagName)
          || el.matches('.table-wrap, .callout, .pagenav, .coming-soon, .card')){
          targets.push(el);
        }
      });
    }
    Array.prototype.forEach.call(pageMain.querySelectorAll(cardSelector), function(card){
      if(targets.indexOf(card) === -1) targets.push(card);
    });

    if(!targets.length) return null;

    function reveal(el, delay){
      if(!el || !el.classList.contains('reveal-pending') || el.classList.contains('reveal-in')) return;
      el.style.transitionDelay = (delay || 0) + 'ms';
      el.classList.add('reveal-in');
    }

    var observer = new IntersectionObserver(function(entries){
      var visible = entries.filter(function(entry){ return entry.isIntersecting; });
      visible.sort(function(a, b){ return a.boundingClientRect.top - b.boundingClientRect.top; });
      visible.forEach(function(entry, index){
        reveal(entry.target, Math.min(index * 45, 240));
      });
    }, { rootMargin: '0px 0px -4% 0px', threshold: 0.08 });

    function observeTarget(el){
      if(!el || targets.indexOf(el) !== -1 || el.closest('.fixed, [hidden]')) return;
      targets.push(el);
      el.classList.add('reveal-pending');
      try{ observer.observe(el); }
      catch(e){ el.classList.remove('reveal-pending'); }
    }

    function revealVisibleTargets(){
      var viewport = window.innerHeight || document.documentElement.clientHeight || 0;
      var visible = targets.filter(function(el){
        var rect = el.getBoundingClientRect();
        return el.classList.contains('reveal-pending') && rect.bottom > 0 && rect.top < viewport * .96;
      });
      visible.sort(function(a, b){ return a.getBoundingClientRect().top - b.getBoundingClientRect().top; });
      visible.forEach(function(el, index){
        reveal(el, Math.min(index * 45, 240));
      });
    }

    var revealScheduled = false;
    function scheduleVisibleReveal(){
      if(revealScheduled) return;
      revealScheduled = true;
      window.setTimeout(function(){
        revealScheduled = false;
        revealVisibleTargets();
      }, 16);
    }

    var initialTargets = targets;
    targets = [];
    initialTargets.forEach(observeTarget);
    scheduleVisibleReveal();

    if(!document.body.classList.contains('home') && 'MutationObserver' in window){
      function findCards(node){
        if(!node || node.nodeType !== 1) return [];
        var cards = [];
        if(node.matches(cardSelector)) cards.push(node);
        Array.prototype.forEach.call(node.querySelectorAll(cardSelector), function(card){
          cards.push(card);
        });
        return cards;
      }

      var mutationObserver = new MutationObserver(function(records){
        records.forEach(function(record){
          Array.prototype.forEach.call(record.removedNodes, function(node){
            findCards(node).forEach(function(card){
              var index = targets.indexOf(card);
              if(index === -1) return;
              observer.unobserve(card);
              targets.splice(index, 1);
            });
          });
          Array.prototype.forEach.call(record.addedNodes, function(node){
            findCards(node).forEach(observeTarget);
          });
        });
        scheduleVisibleReveal();
      });
      mutationObserver.observe(pageMain, { childList: true, subtree: true });
    }

    // Reset only fully off-screen content, and only while moving upwards.
    // That is what makes the same section fade in again on the next pass.
    var lastY = window.scrollY || window.pageYOffset || 0;
    var scrollTicking = false;
    function resetBelowViewport(){
      var viewport = window.innerHeight || document.documentElement.clientHeight || 0;
      targets.forEach(function(el){
        if(!el.classList.contains('reveal-in')) return;
        if(el.getBoundingClientRect().top >= viewport){
          el.style.transitionDelay = '0ms';
          el.classList.remove('reveal-in');
        }
      });
    }

    window.addEventListener('scroll', function(){
      if(scrollTicking) return;
      scrollTicking = true;
      window.setTimeout(function(){
        scrollTicking = false;
        var y = window.scrollY || window.pageYOffset || 0;
        if(y < lastY - 2) resetBelowViewport();
        revealVisibleTargets();
        lastY = y;
      }, 16);
    }, { passive: true });

    document.addEventListener('focusin', function(e){
      var el = e.target && e.target.closest ? e.target.closest('.reveal-pending') : null;
      if(el) reveal(el, 0);
    });

    return function(){
      targets.forEach(function(el){ reveal(el, 0); });
    };
  }

  // ---- Page hero + shared document footer -----------------------------------
  function setupPageHero(){
    if(document.body.classList.contains('home')) return;
    var pageMain = document.getElementById('mainContent');
    if(!pageMain) return;

    var eyebrow = pageMain.querySelector(':scope > .eyebrow');
    var title = pageMain.querySelector(':scope > h1');
    var lede = pageMain.querySelector(':scope > .lede');
    if(!eyebrow || !title || !lede) return;

    var hero = document.createElement('section');
    hero.className = 'doc-hero';
    hero.setAttribute('aria-label', title.textContent.trim());

    var copy = document.createElement('div');
    copy.className = 'doc-hero-copy';
    copy.appendChild(eyebrow);
    copy.appendChild(title);
    copy.appendChild(lede);

    var art = document.createElement('div');
    art.className = 'doc-hero-art';
    art.setAttribute('aria-hidden', 'true');
    var tree = document.createElement('img');
    tree.src = '../assets/christmas-tree.svg';
    tree.alt = '';
    art.appendChild(tree);

    hero.appendChild(copy);
    hero.appendChild(art);
    pageMain.insertBefore(hero, pageMain.firstChild);
  }

  function setupServerStatus(){
    var statusTargets = document.querySelectorAll('[data-server-status]');
    var playerTargets = document.querySelectorAll('[data-player-count]');
    if(!statusTargets.length && !playerTargets.length) return;

    function setResult(state, status, players, ratio){
      statusTargets.forEach(function(el){
        el.textContent = status;
        el.dataset.state = state;
      });
      playerTargets.forEach(function(el){
        el.textContent = el.dataset.playerCount === 'ratio' ? ratio : players;
      });
    }

    function refresh(){
      setResult('loading', 'Checking…', 'Checking…', '…/…');
      fetch('https://api.mcstatus.io/v2/status/java/play.mokoko.org', {
        headers: { Accept: 'application/json' }
      }).then(function(response){
        if(!response.ok) throw new Error('Status service returned HTTP ' + response.status);
        return response.json();
      }).then(function(data){
        if(typeof data.online !== 'boolean') throw new Error('Status response did not include online state');
        var max = data.players && Number.isFinite(data.players.max) ? data.players.max : null;
        if(!data.online){
          setResult('offline', 'Offline', '0 online', max === null ? '0/—' : '0/' + max);
          return;
        }
        var online = data.players && Number.isFinite(data.players.online) ? data.players.online : null;
        var count = online === null ? 'Unavailable' : online + ' online';
        var ratio = online === null ? '—/—' : online + '/' + (max === null ? '—' : max);
        setResult('online', 'Online', count, ratio);
      }).catch(function(error){
        setResult('error', 'Status unavailable', 'Unavailable', '—/—');
        console.warn('Unable to load Mokoko Java server status.', error);
      });
    }

    refresh();
    window.setInterval(function(){
      if(document.visibilityState === 'visible') refresh();
    }, 60000);
  }

  function setupCopyButtons(){
    document.querySelectorAll('[data-copy-value]').forEach(function(button){
      button.addEventListener('click', function(){
        var value = button.getAttribute('data-copy-value');
        var copyLabel = button.querySelector('.copy-label');
        var originalLabel = copyLabel ? copyLabel.textContent : button.textContent;
        var panel = button.closest('.server-panel');
        var feedback = panel && panel.querySelector('[data-copy-feedback]');

        function report(success){
          if(feedback) feedback.textContent = success ? 'Copied to clipboard.' : 'Copy failed. Please copy the value manually.';
          if(copyLabel) copyLabel.textContent = success ? 'Copied' : 'Failed';
          else button.textContent = success ? 'Copied' : 'Failed';
          window.setTimeout(function(){
            if(copyLabel) copyLabel.textContent = originalLabel;
            else button.textContent = originalLabel;
          }, 1800);
        }

        function fallbackCopy(){
          var field = document.createElement('textarea');
          field.value = value;
          field.setAttribute('readonly', '');
          field.style.position = 'fixed';
          field.style.opacity = '0';
          document.body.appendChild(field);
          field.select();
          var copied = false;
          try{ copied = document.execCommand('copy'); }
          catch(error){ console.warn('Clipboard fallback failed.', error); }
          finally{ field.remove(); }
          report(copied);
        }

        if(navigator.clipboard && window.isSecureContext){
          navigator.clipboard.writeText(value).then(function(){ report(true); }, fallbackCopy);
        }else{
          fallbackCopy();
        }
      });
    });
  }

  function addDocFooter(){
    if(document.body.classList.contains('home')) return;
    var pageMain = document.querySelector('main');
    if(!pageMain || pageMain.querySelector('.doc-footer')) return;

    var footer = document.createElement('div');
    footer.className = 'doc-footer';
    footer.innerHTML = '<span>Mokoko! Community Wiki &middot; made by the community</span>'
      + '<span>Spotted a mistake? <a href="https://discord.gg/2gbfRfr4DE" target="_blank" rel="noopener">Tell us on Discord</a>.</span>';
    pageMain.appendChild(footer);
  }

  function syncScrollableTables(){
    var wraps = document.querySelectorAll('.table-wrap');
    Array.prototype.forEach.call(wraps, function(wrap){
      var scrollable = wrap.scrollWidth > wrap.clientWidth + 1;
      if(scrollable && wrap.dataset.scrollable !== 'true'){
        var heading = wrap.previousElementSibling;
        while(heading && !/^H[1-6]$/.test(heading.tagName)) heading = heading.previousElementSibling;
        var label = heading ? heading.textContent.replace(/\s+/g, ' ').trim() : 'Table';
        wrap.setAttribute('tabindex', '0');
        wrap.setAttribute('role', 'region');
        wrap.setAttribute('aria-label', label + ' (scrollable)');
        wrap.dataset.scrollable = 'true';
      }else if(!scrollable && wrap.dataset.scrollable === 'true'){
        wrap.removeAttribute('tabindex');
        wrap.removeAttribute('role');
        wrap.removeAttribute('aria-label');
        delete wrap.dataset.scrollable;
      }
    });
  }

  setupPageHero();
  setupServerStatus();
  setupCopyButtons();
  addDocFooter();
  syncScrollableTables();
  revealAll = setupReveals();

  var tableSyncT;
  window.addEventListener('resize', function(){
    clearTimeout(tableSyncT);
    tableSyncT = setTimeout(syncScrollableTables, 100);
  });
  window.addEventListener('load', syncScrollableTables);
  if(document.fonts && document.fonts.ready){
    document.fonts.ready.then(syncScrollableTables);
  }

  // ---- Enchantment table filter --------------------------------------------
  // Large data tables can opt in with [data-filter-table]. The shared topbar
  // search then filters rows instead of only highlighting text.
  function setupTableFilter(){
    var table = document.querySelector('table[data-filter-table]');
    if(!table) return null;

    var rows = Array.prototype.slice.call(table.querySelectorAll('tr')).filter(function(row){
      return row.querySelector('td');
    });
    var total = rows.length;
    var headerRow = table.querySelector('tr');
    var colCount = headerRow ? headerRow.cells.length : 4;
    var count = document.querySelector('[data-filter-count]');
    var body = table.tBodies[0] || table;

    var empty = document.createElement('tr');
    empty.className = 'filter-empty';
    var emptyCell = document.createElement('td');
    emptyCell.colSpan = colCount;
    empty.appendChild(emptyCell);
    empty.hidden = true;
    body.appendChild(empty);

    var timer;
    function run(value){
      var q = (value || '').trim().toLowerCase();
      var shown = 0;
      rows.forEach(function(row){
        var match = !q || row.textContent.toLowerCase().indexOf(q) !== -1;
        row.hidden = !match;
        if(match) shown++;
      });
      empty.hidden = shown !== 0;
      if(q) emptyCell.textContent = 'No enchantments match \u201c' + value.trim() + '\u201d.';
      if(count) count.textContent = q
        ? shown + ' of ' + total + ' enchantments'
        : total + ' enchantments';
    }

    run('');
    return function(value){
      clearTimeout(timer);
      timer = setTimeout(function(){ run(value); }, 70);
    };
  }

  // ---- In-page table search ------------------------------------------------
  var tableFilter = setupTableFilter();
  var enchantSearch = document.querySelector('[data-enchant-search]');
  if(enchantSearch && tableFilter){
    enchantSearch.addEventListener('input', function(){
      tableFilter(enchantSearch.value);
    });
    enchantSearch.addEventListener('keydown', function(e){
      if(e.key === 'Escape' && enchantSearch.value){
        enchantSearch.value = '';
        tableFilter('');
        enchantSearch.blur();
      }
    });
  }

  // Small helper used by the content reveal system and page scripts.
  window.MOKOKO_WIKI = {
    revealAll: function(){ if(revealAll) revealAll(); }
  };
})();
