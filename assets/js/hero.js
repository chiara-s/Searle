/* The hero: a bridge built out of bricks that comes apart and goes back together.
   One source — index.html and the preview page both call Hero.mount().

   The layout is baked in below rather than computed at runtime, so the bridge is
   identical every time and there is no layout maths in the browser. Regenerate with
   tools/make-hero-bricks.py if the shape needs to change. */

(function (global) {
  'use strict';

  var BRICKS = [{"x":264,"y":72,"w":48,"h":24,"t":2,"dx":-41.0,"dy":-22.5,"r":5.5,"d":288},{"x":648,"y":72,"w":48,"h":24,"t":2,"dx":49.8,"dy":-32.5,"r":-0.4,"d":54},{"x":240,"y":96,"w":48,"h":24,"t":2,"dx":-40.1,"dy":-31.7,"r":3.8,"d":171},{"x":288,"y":96,"w":48,"h":24,"t":2,"dx":-42.8,"dy":-13.9,"r":-8.7,"d":41},{"x":624,"y":96,"w":48,"h":24,"t":2,"dx":36.2,"dy":-30.8,"r":5.9,"d":71},{"x":672,"y":96,"w":48,"h":24,"t":2,"dx":40.5,"dy":-31.5,"r":2.3,"d":134},{"x":216,"y":120,"w":48,"h":24,"t":1,"dx":-67.5,"dy":-19.1,"r":-5.2,"d":81},{"x":264,"y":120,"w":48,"h":24,"t":0,"dx":-29.9,"dy":-9.5,"r":-3.5,"d":265},{"x":312,"y":120,"w":48,"h":24,"t":0,"dx":-38.8,"dy":-17.5,"r":6.4,"d":193},{"x":600,"y":120,"w":48,"h":24,"t":1,"dx":30.2,"dy":-10.1,"r":-3.3,"d":300},{"x":648,"y":120,"w":48,"h":24,"t":0,"dx":31.2,"dy":-15.2,"r":4.3,"d":270},{"x":696,"y":120,"w":48,"h":24,"t":0,"dx":63.4,"dy":-12.8,"r":5.3,"d":275},{"x":216,"y":144,"w":48,"h":24,"t":0,"dx":-67.3,"dy":-1.8,"r":-5.2,"d":77},{"x":264,"y":144,"w":48,"h":24,"t":0,"dx":-34.8,"dy":-15.4,"r":-3.7,"d":22},{"x":312,"y":144,"w":48,"h":24,"t":1,"dx":-41.6,"dy":-8.9,"r":-4.6,"d":180},{"x":360,"y":144,"w":48,"h":24,"t":2,"dx":-32.7,"dy":-10.5,"r":3.9,"d":54},{"x":408,"y":144,"w":48,"h":24,"t":2,"dx":-15.5,"dy":-12.7,"r":3.6,"d":156},{"x":456,"y":144,"w":48,"h":24,"t":2,"dx":3.2,"dy":-3.4,"r":-1.9,"d":238},{"x":504,"y":144,"w":48,"h":24,"t":2,"dx":20.5,"dy":-18.4,"r":7.8,"d":217},{"x":552,"y":144,"w":48,"h":24,"t":2,"dx":8.7,"dy":-10.9,"r":2.3,"d":273},{"x":600,"y":144,"w":48,"h":24,"t":0,"dx":26.0,"dy":-6.7,"r":7.2,"d":261},{"x":648,"y":144,"w":48,"h":24,"t":0,"dx":40.1,"dy":-5.2,"r":6.5,"d":172},{"x":696,"y":144,"w":48,"h":24,"t":1,"dx":59.6,"dy":-15.2,"r":1.5,"d":183},{"x":216,"y":168,"w":48,"h":24,"t":0,"dx":-59.1,"dy":-9.0,"r":8.3,"d":145},{"x":264,"y":168,"w":48,"h":24,"t":0,"dx":-39.8,"dy":0.8,"r":-5.7,"d":46},{"x":312,"y":168,"w":48,"h":24,"t":0,"dx":-18.2,"dy":0.5,"r":-4.5,"d":57},{"x":600,"y":168,"w":48,"h":24,"t":0,"dx":17.9,"dy":-3.5,"r":8.9,"d":264},{"x":648,"y":168,"w":48,"h":24,"t":0,"dx":48.3,"dy":-9.7,"r":4.2,"d":174},{"x":696,"y":168,"w":48,"h":24,"t":0,"dx":53.9,"dy":-0.5,"r":-7.5,"d":225},{"x":216,"y":192,"w":48,"h":24,"t":0,"dx":-48.5,"dy":6.2,"r":-5.5,"d":285},{"x":264,"y":192,"w":48,"h":24,"t":1,"dx":-30.8,"dy":-0.7,"r":-1.4,"d":31},{"x":312,"y":192,"w":48,"h":24,"t":0,"dx":-42.2,"dy":7.7,"r":-4.7,"d":211},{"x":600,"y":192,"w":48,"h":24,"t":0,"dx":16.1,"dy":-0.2,"r":-0.3,"d":69},{"x":648,"y":192,"w":48,"h":24,"t":1,"dx":47.1,"dy":-3.0,"r":2.1,"d":276},{"x":696,"y":192,"w":48,"h":24,"t":0,"dx":48.3,"dy":-14.2,"r":-3.6,"d":203},{"x":216,"y":216,"w":48,"h":24,"t":0,"dx":-61.7,"dy":8.1,"r":1.7,"d":88},{"x":264,"y":216,"w":48,"h":24,"t":0,"dx":-50.4,"dy":6.1,"r":-7.8,"d":69},{"x":312,"y":216,"w":48,"h":24,"t":0,"dx":-27.4,"dy":9.2,"r":2.1,"d":84},{"x":600,"y":216,"w":48,"h":24,"t":0,"dx":20.7,"dy":-5.8,"r":7.3,"d":198},{"x":648,"y":216,"w":48,"h":24,"t":0,"dx":39.7,"dy":9.8,"r":-3.1,"d":200},{"x":696,"y":216,"w":48,"h":24,"t":0,"dx":46.5,"dy":-0.5,"r":5.5,"d":274},{"x":216,"y":240,"w":48,"h":24,"t":1,"dx":-43.2,"dy":-1.1,"r":-8.7,"d":81},{"x":264,"y":240,"w":48,"h":24,"t":0,"dx":-42.8,"dy":-4.3,"r":-5.8,"d":111},{"x":312,"y":240,"w":48,"h":24,"t":0,"dx":-26.9,"dy":-2.8,"r":-2.5,"d":267},{"x":600,"y":240,"w":48,"h":24,"t":1,"dx":39.6,"dy":2.8,"r":1.5,"d":95},{"x":648,"y":240,"w":48,"h":24,"t":0,"dx":31.1,"dy":5.3,"r":6.1,"d":255},{"x":696,"y":240,"w":48,"h":24,"t":0,"dx":60.8,"dy":15.3,"r":-4.0,"d":51},{"x":216,"y":264,"w":48,"h":24,"t":0,"dx":-41.5,"dy":13.2,"r":3.4,"d":175},{"x":264,"y":264,"w":48,"h":24,"t":0,"dx":-51.4,"dy":-0.7,"r":-8.7,"d":273},{"x":312,"y":264,"w":48,"h":24,"t":1,"dx":-23.4,"dy":19.4,"r":-8.6,"d":191},{"x":600,"y":264,"w":48,"h":24,"t":0,"dx":27.7,"dy":4.3,"r":-5.1,"d":124},{"x":648,"y":264,"w":48,"h":24,"t":0,"dx":44.9,"dy":9.3,"r":-3.3,"d":252},{"x":696,"y":264,"w":48,"h":24,"t":1,"dx":68.5,"dy":8.7,"r":-7.7,"d":9},{"x":24,"y":288,"w":48,"h":24,"t":1,"dx":-18,"dy":17.7,"r":7.6,"d":140},{"x":72,"y":288,"w":48,"h":24,"t":1,"dx":-66,"dy":17.7,"r":-5.7,"d":154},{"x":120,"y":288,"w":48,"h":24,"t":1,"dx":-82.7,"dy":21.7,"r":-7.3,"d":91},{"x":168,"y":288,"w":48,"h":24,"t":1,"dx":-81.6,"dy":21.6,"r":3.5,"d":13},{"x":216,"y":288,"w":48,"h":24,"t":1,"dx":-41.7,"dy":24.4,"r":2.8,"d":185},{"x":264,"y":288,"w":48,"h":24,"t":1,"dx":-51.2,"dy":3.0,"r":0.5,"d":18},{"x":312,"y":288,"w":48,"h":24,"t":1,"dx":-38.0,"dy":7.5,"r":-8.5,"d":139},{"x":360,"y":288,"w":48,"h":24,"t":1,"dx":-20.0,"dy":20.2,"r":0.3,"d":192},{"x":408,"y":288,"w":48,"h":24,"t":1,"dx":-8.6,"dy":15.8,"r":-0.8,"d":83},{"x":456,"y":288,"w":48,"h":24,"t":1,"dx":13.9,"dy":22.9,"r":6.1,"d":212},{"x":504,"y":288,"w":48,"h":24,"t":1,"dx":3.5,"dy":6.2,"r":-3.8,"d":21},{"x":552,"y":288,"w":48,"h":24,"t":1,"dx":25.8,"dy":10.4,"r":6.2,"d":116},{"x":600,"y":288,"w":48,"h":24,"t":1,"dx":42.1,"dy":20.8,"r":-9.0,"d":63},{"x":648,"y":288,"w":48,"h":24,"t":1,"dx":53.1,"dy":13.0,"r":8.6,"d":119},{"x":696,"y":288,"w":48,"h":24,"t":1,"dx":43.3,"dy":17.0,"r":5.0,"d":81},{"x":744,"y":288,"w":48,"h":24,"t":1,"dx":58.6,"dy":11.1,"r":8.4,"d":227},{"x":792,"y":288,"w":48,"h":24,"t":1,"dx":75.7,"dy":9.7,"r":-7.2,"d":18},{"x":840,"y":288,"w":48,"h":24,"t":1,"dx":66,"dy":8.7,"r":1.1,"d":134},{"x":888,"y":288,"w":48,"h":24,"t":1,"dx":18,"dy":21.5,"r":-6.6,"d":193},{"x":216,"y":312,"w":48,"h":24,"t":0,"dx":-59.1,"dy":20.2,"r":6.8,"d":239},{"x":264,"y":312,"w":48,"h":24,"t":0,"dx":-29.6,"dy":17.2,"r":2.7,"d":61},{"x":312,"y":312,"w":48,"h":24,"t":0,"dx":-23.5,"dy":24.2,"r":2.5,"d":215},{"x":600,"y":312,"w":48,"h":24,"t":0,"dx":31.1,"dy":23.1,"r":-0.2,"d":9},{"x":648,"y":312,"w":48,"h":24,"t":0,"dx":50.7,"dy":8.4,"r":5.4,"d":52},{"x":696,"y":312,"w":48,"h":24,"t":0,"dx":51.0,"dy":25.1,"r":-6.5,"d":45},{"x":216,"y":336,"w":48,"h":24,"t":0,"dx":-64.2,"dy":32.2,"r":8.6,"d":293},{"x":264,"y":336,"w":48,"h":24,"t":0,"dx":-41.5,"dy":28.8,"r":-3.2,"d":273},{"x":312,"y":336,"w":48,"h":24,"t":0,"dx":-20.2,"dy":18.1,"r":-7.5,"d":132},{"x":600,"y":336,"w":48,"h":24,"t":0,"dx":30.7,"dy":26.4,"r":6.1,"d":207},{"x":648,"y":336,"w":48,"h":24,"t":0,"dx":55.0,"dy":22.2,"r":8.1,"d":26},{"x":696,"y":336,"w":48,"h":24,"t":0,"dx":48.4,"dy":23.9,"r":-3.8,"d":219}];
  var NS = 'http://www.w3.org/2000/svg';

  function el(name, attrs) {
    var n = document.createElementNS(NS, name);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    return n;
  }

  function brick(b) {
    var g = el('g', { class: 'brick tone-' + b.t });
    g.style.setProperty('--dx', b.dx + 'px');
    g.style.setProperty('--dy', b.dy + 'px');
    g.style.setProperty('--r', b.r + 'deg');
    g.style.setProperty('--d', b.d + 'ms');
    g.style.setProperty('--ox', (b.x + b.w / 2) + 'px');
    g.style.setProperty('--oy', (b.y + b.h / 2) + 'px');

    // the stud on top, then the body
    var studs = Math.max(1, Math.round(b.w / 24));
    for (var i = 0; i < studs; i++) {
      g.appendChild(el('rect', {
        class: 'stud',
        x: b.x + (i + 0.5) * (b.w / studs) - 5, y: b.y - 4,
        width: 10, height: 6, rx: 2
      }));
    }
    g.appendChild(el('rect', {
      class: 'body', x: b.x + 0.5, y: b.y, width: b.w - 1, height: b.h, rx: 2.5
    }));
    return g;
  }

  function mount(host) {
    if (!host || host.dataset.built) return;
    host.dataset.built = '1';

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'brickwork';
    btn.setAttribute('aria-pressed', 'false');
    btn.setAttribute('aria-label',
      'A bridge built from bricks. Activate to take it apart and put it back together.');

    var svg = el('svg', { viewBox: '0 0 960 430', 'aria-hidden': 'true', focusable: 'false' });

    BRICKS.forEach(function (b) { svg.appendChild(brick(b)); });
    btn.appendChild(svg);
    host.appendChild(btn);

    /* Four independent reasons the bridge might be apart, rather than one toggle.
       A tap both focuses the button and fires click, so a naive toggle opened it and
       then immediately shut it again. */
    var pinned = false, hovering = false, keyed = false, auto = false, timer = null;

    function render() {
      var on = pinned || hovering || keyed || auto;
      btn.classList.toggle('is-apart', on);
      btn.setAttribute('aria-pressed', String(on));
    }

    function keyboardFocus() {
      try { return btn.matches(':focus-visible'); }
      catch (e) { return true; }                 // older Safari: assume keyboard
    }

    btn.addEventListener('pointerenter', function (e) {
      if (e.pointerType === 'touch') return;     // touch gets the click handler instead
      hovering = true; render();
    });
    btn.addEventListener('pointerleave', function () { hovering = false; render(); });

    btn.addEventListener('focus', function () {
      if (!keyboardFocus()) return;              // focus from a tap or click is not a request
      keyed = true; render();
    });
    btn.addEventListener('blur', function () {
      keyed = false; pinned = false; clearTimeout(timer); render();
    });

    btn.addEventListener('click', function () {
      clearTimeout(timer);
      pinned = !pinned;
      render();
      if (pinned) timer = setTimeout(function () { pinned = false; render(); }, 2600);
    });

    // Show it once, unprompted, the first time it comes into view — otherwise nobody
    // discovers that it does anything at all.
    var calm = global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!calm && 'IntersectionObserver' in global) {
      var seen = false;
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting || seen) return;
          seen = true; io.disconnect();
          setTimeout(function () {
            auto = true; render();
            setTimeout(function () { auto = false; render(); }, 1900);
          }, 650);
        });
      }, { threshold: 0.45 });
      io.observe(btn);
    }
  }

  global.Hero = { mount: mount };

  document.addEventListener('DOMContentLoaded', function () {
    mount(document.getElementById('brick-hero'));
  });
})(window);
