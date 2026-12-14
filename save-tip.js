/* "Keep us handy!" pop-up (directory + form).
   Tells people to open in their browser (Nextdoor's app breaks Google sign-in),
   bookmark the page, and add it to their Home Screen.
   Shows on the first visit, then once more as a reminder on a later visit
   (at least 1 day later), then never again. Skipped when opened from the
   Home Screen app, and when the form's "Nextdoor says nope!" pop-up is showing.
   Computers get a short "Bookmark this page" version instead.
   Test: add ?savetip=1 to force it on, ?savetip=pc to force the computer version. */
(function () {
  var KEY = 'ccdir-savetip', GAP = 24 * 60 * 60 * 1000;
  var ua = navigator.userAgent || '', q = location.search;
  var force = /[?&]savetip=1/.test(q);
  var phone = /iPhone|iPad|iPod|Android/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var homeApp = window.navigator.standalone === true || (window.matchMedia && matchMedia('(display-mode: standalone)').matches);
  if (!force && homeApp) return;
  if (/[?&]savetip=pc/.test(q)) { force = true; phone = false; }

  var st = { n: 0, last: 0 };
  try { st = JSON.parse(localStorage.getItem(KEY)) || st; } catch (e) { }
  var seenThisVisit = false;
  try { seenThisVisit = sessionStorage.getItem(KEY) === '1'; } catch (e) { }
  var due = st.n === 0 || (st.n === 1 && !seenThisVisit && Date.now() - st.last >= GAP);
  if (!force && !due) return;

  var installEvt = null;
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); installEvt = e; showInstall(); });
  function showInstall() {
    var bt = document.getElementById('stInstall'), how = document.getElementById('stHow');
    if (!bt || !installEvt) return;
    bt.style.display = 'flex'; if (how) how.style.display = 'none';
    bt.onclick = function () { installEvt.prompt(); installEvt.userChoice.then(function () { installEvt = null; }); };
  }
  function start() {
    var ia = document.getElementById('inApp');
    if (!force && ia && ia.classList.contains('show')) return;
    // A confirm or removal link is being handled (the page shows its "Confirming" overlay): no pop-up now, it comes on a later visit
    var bz = document.getElementById('busy');
    if (!force && bz && bz.classList.contains('show')) return;

    var css = document.createElement('style');
    css.textContent =
      '#saveTip{position:fixed;inset:0;z-index:99997;background:rgba(26,16,51,.8);display:flex;align-items:center;justify-content:center;padding:20px;overflow:auto;text-transform:none}' +
      '#saveTip .st-bx{font-family:var(--fb,"Walter Turncoat",Arial,sans-serif);background:#fff6dc;border:3px solid #1a1033;border-radius:16px;box-shadow:5px 5px 0 #1a1033;padding:16px 16px 14px;max-width:300px;width:100%;text-align:center}' +
      '#saveTip .st-hd{display:inline-block;background:#ffd23f;border:3px solid #1a1033;border-radius:10px;padding:3px 12px;font-family:var(--fh,"Bangers",cursive);font-weight:400;font-size:22px;letter-spacing:1.2px;line-height:1.15;color:#1a1033;margin:0 0 10px;transform:rotate(-2deg)}' +
      '#saveTip p,#saveTip ol{font-family:inherit;font-weight:400;font-size:15px;line-height:1.4;color:#1a1033;text-align:left;margin:0 0 8px}' +
      '#saveTip ol{padding-left:20px}#saveTip li{margin:0 0 6px}#saveTip b{color:#5b2a86}' +
      '#saveTip .st-go{display:block;width:100%;margin:8px 0 0;padding:8px;border:3px solid #1a1033;border-radius:10px;background:#ff7a1a;color:#fff;font-family:var(--fh,"Bangers",cursive);font-weight:400;font-size:19px;letter-spacing:1px;cursor:pointer;box-shadow:3px 3px 0 #1a1033}' +
      '#saveTip .st-go.st-alt{background:#5b2a86}' +
      '#saveTip .row{display:flex;align-items:center;gap:12px;text-align:left;background:#fff;border:3px solid #1a1033;border-radius:12px;padding:8px 10px;margin:0 0 8px;font-size:15px;line-height:1.35;color:#1a1033}' +
      '#saveTip .st-num{flex:0 0 32px;height:32px;border-radius:50%;background:#ff7a1a;border:3px solid #1a1033;color:#fff;font-family:var(--fh,"Bangers",cursive);font-size:19px;line-height:26px;text-align:center}' +
      '#saveTip .st-ico{width:20px;height:20px;vertical-align:-4px;display:inline-block}#saveTip .st-dots{font-family:Arial,sans-serif;font-size:20px;line-height:1}' +
      '#saveTip .st-sec{background:#fff;border:3px solid #1a1033;border-radius:12px;padding:10px 12px 12px;margin:0 0 10px;text-align:left}' +
      '#saveTip .st-sh{font-family:var(--fh,"Bangers",cursive);font-size:19px;letter-spacing:.8px;color:#c2307a;margin:0 0 4px}' +
      '#saveTip .st-sec p{margin:0}#saveTip .st-sec .st-go{margin-top:10px}' +
      '#saveTip a.st-go{text-align:center;text-decoration:none;box-sizing:border-box}' +
      '#saveTip .st-lnk{display:block;margin:8px auto 0;background:none;border:0;padding:2px;font-family:inherit;font-size:13px;color:#5b2a86;text-decoration:underline;cursor:pointer}' +
      '#saveTip .st-sh{display:flex;align-items:center;gap:8px}#saveTip .st-sh .st-num{flex:0 0 26px;height:26px;line-height:20px;font-size:16px}' +
      '#saveTip .st-pic{display:flex;align-items:center;justify-content:center;gap:14px;margin-top:6px}' +
      '#saveTip .st-phn{flex:0 0 92px;width:92px;height:150px;background:#1a1033;border-radius:18px;padding:8px 6px;box-shadow:3px 3px 0 #c2307a}' +
      '#saveTip .st-scr{height:100%;border-radius:12px;background:linear-gradient(180deg,#5b2a86,#c2307a 60%,#ff7a1a);display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding:12px 7px;align-content:center}' +
      '#saveTip .st-scr .st-ap{display:block;aspect-ratio:1;border-radius:6px;background:rgba(255,246,220,.35)}' +
      '#saveTip .st-scr .st-cc{width:100%;aspect-ratio:1;border-radius:6px;transform:scale(1.35);box-shadow:0 0 0 2px #ffd23f,0 0 10px 3px #ffd23f;animation:stPop 1.6s ease-in-out infinite}' +
      '@keyframes stPop{0%,100%{transform:scale(1.25)}50%{transform:scale(1.45)}}' +
      '#saveTip .st-stp{display:flex;flex-direction:column;align-items:center;gap:2px}' +
      '#saveTip .st-chip{display:block;background:#ffd23f;border:3px solid #1a1033;border-radius:10px;padding:5px 9px;font-size:14px;line-height:1.2;color:#1a1033;text-align:center;box-shadow:2px 2px 0 #1a1033}' +
      '#saveTip .st-dn{font-size:20px;line-height:1;color:#c2307a;font-weight:700}' +
      '#saveTip .st-brw{border:3px solid #1a1033;border-radius:12px;overflow:hidden;background:#fff;box-shadow:3px 3px 0 #1a1033;margin:0 0 8px}' +
      '#saveTip .st-bar{background:#5b2a86;padding:6px 8px;display:flex;justify-content:flex-start;gap:5px;height:auto}#saveTip .st-bar span{display:block;flex:0 0 9px;width:9px;height:9px;border-radius:50%;background:#fff6dc}' +
      '#saveTip .st-url{display:flex;align-items:center;justify-content:space-between;margin:7px 8px;padding:4px 6px 4px 12px;border:2px solid #1a1033;border-radius:20px;font-size:12px;color:#6a5a85}' +
      '#saveTip .st-star{display:inline-block;font-family:Arial,sans-serif;font-size:22px;line-height:1;color:#ffd23f;-webkit-text-stroke:1.5px #1a1033;animation:stPop2 1.6s ease-in-out infinite}' +
      '@keyframes stPop2{0%,100%{transform:scale(1)}50%{transform:scale(1.35)}}' +
      '#saveTip .st-pg{display:flex;gap:8px;align-items:center;padding:2px 10px 10px}#saveTip .st-pg img{width:40px;height:40px;border-radius:8px}' +
      '#saveTip .st-ln{flex:1}#saveTip .st-ln span{display:block;height:6px;border-radius:3px;background:#e6dcf0;margin:4px 0}#saveTip .st-ln span:nth-child(2){width:70%}#saveTip .st-ln span:nth-child(3){width:45%}' +
      '#saveTip .st-cap{font-family:var(--fh,"Bangers",cursive);font-size:22px;letter-spacing:1px;color:#c2307a;margin:2px 0 4px}' +
      '#saveTip .st-url span{font-size:12px}#saveTip .st-bx img{max-width:none}' +
      '#saveTip .st-small{font-size:13px;color:#6a5a85;margin:0 0 2px}' +
      '#saveTip .st-hi{width:22px;height:22px;flex:0 0 22px;color:#5b2a86}#saveTip .st-hs{width:16px;height:16px;vertical-align:-3px;display:inline-block}' +
      '#saveTip .st-one{display:flex;align-items:center;gap:10px;padding:10px 12px}#saveTip .st-one .st-go{margin:0;flex:1;display:flex;align-items:center;justify-content:center;gap:8px}' +
      '#saveTip .st-hw{color:#fff;width:20px;height:20px;flex:0 0 20px}' +
      '#saveTip .st-how{font-size:15px;line-height:1.6;color:#1a1033;text-align:left}#saveTip .st-how .st-hs{width:18px;height:18px;vertical-align:-4px;color:#5b2a86}' +
      '#saveTip #stInstall{display:flex;align-items:center;gap:6px}' +
      '#saveTip .st-two{display:flex;gap:10px;margin-top:8px}#saveTip .st-two .st-go{margin:0;flex:1;text-align:center}' +
      '#saveTip .st-ok{display:none;margin:6px 0 0;font-size:13px;color:#1a1033}';
    document.head.appendChild(css);

    var d = document.createElement('div');
    d.id = 'saveTip'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-labelledby', 'stT');
    var link = location.href.replace(/([?&])savetip=(1|pc)&?/, '$1').replace(/[?&]$/, '');
    var bare = link.replace(/^https?:\/\//, '');
    var openHref = /Android/i.test(ua)
      ? 'intent://' + bare + '#Intent;scheme=https;S.browser_fallback_url=' + encodeURIComponent(link) + ';end'
      : 'x-safari-https://' + bare;
    var ios = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    var menuIcon = ios
      ? '<svg class="st-ico" viewBox="0 0 24 24" aria-label="Share"><path d="M12 3v12M7.5 7.5 12 3l4.5 4.5M8 10H6a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1h-2" fill="none" stroke="#5b2a86" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
      : '<b class="st-dots" aria-label="menu">&#8942;</b>';
    var grid = '';
    for (var g = 0; g < 9; g++) grid += g === 4 ? '<img class="st-cc" src="logos/app-icon-192.png" alt="CC Directory app">' : '<span class="st-ap"></span>';
    var svg = function (path) { return '<svg class="st-hi" viewBox="0 0 24 24" aria-hidden="true"><path d="' + path + '" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>'; };
    var icOpen = svg('M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5');
    var icStar = svg('M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.1 5.9-.9z');
    var icHome = svg('M4 11l8-7 8 7M6 9.5V20h12V9.5M12 12v5M9.5 14.5h5');
    /* Step 1 (open in a real browser) only where needed:
       - already in a browser we can recognize (Chrome/Firefox/Edge on iPhone, regular browser on Android): no step 1
       - Android app browser: one button, opens their default browser
       - iPhone Safari or an app's Safari viewer (they look the same): Open in Safari button + copy link for other browsers
         (iPhone websites can't open the default browser; only Safari or Chrome by name) */
    var realChromeIOS = /CriOS/.test(ua) && typeof window.__gCrWeb !== 'undefined';
    var otherIOS = /FxiOS|EdgiOS|OPiOS|DuckDuckGo/.test(ua);
    var androidApp = /Android/i.test(ua) && /; wv\)|FBAN|FBAV|Instagram|Nextdoor/i.test(ua);
    var step1 = '', n0 = 0;
    if (ios && !realChromeIOS && !otherIOS) {
      step1 = '<div class="st-sec"><div class="st-sh"><span class="st-num">1</span>' + icOpen + 'Open in your browser</div>' +
        '<a class="st-go" href="x-safari-https://' + bare + '">Open in Safari</a>' +
        '<button type="button" class="st-lnk" id="stCopy">Or copy link for another browser</button>' +
        '<div class="st-ok" id="stOk">&#10003; Copied! Paste it in your browser.</div></div>';
      n0 = 1;
    } else if (androidApp) {
      step1 = '<div class="st-sec st-one"><span class="st-num">1</span><a class="st-go" href="' + openHref + '">' + icOpen.replace('st-hi', 'st-hi st-hw') + ' Open in browser</a></div>';
      n0 = 1;
    }
    d.innerHTML = phone ?
      '<div class="st-bx"><div class="st-hd" id="stT">Keep the<br>Directory handy!</div>' +
      step1 +
      '<div class="st-sec"><div class="st-sh"><span class="st-num">' + (n0 + 1) + '</span>' + icStar + 'Bookmark it</div></div>' +
      '<div class="st-sec"><div class="st-sh"><span class="st-num">' + (n0 + 2) + '</span>' + icHome + 'Save as an app</div>' +
      '<div class="st-pic"><div class="st-phn"><div class="st-scr">' + grid + '</div></div>' +
      '<div class="st-how" id="stHow">Tap ' + menuIcon + '<br>then ' + icHome.replace('st-hi', 'st-hi st-hs') + ' <b>Add to Home Screen</b></div>' +
      '<button type="button" class="st-go" id="stInstall" style="display:none;width:auto;padding:8px 14px">' + icHome.replace('st-hi', 'st-hi st-hw') + ' Save app</button></div></div>' +
      '<button type="button" class="st-go st-alt" id="stDone">Got it</button></div>'
      :
      '<div class="st-bx"><div class="st-hd" id="stT">Keep the<br>Directory handy!</div>' +
      '<div class="st-brw"><div class="st-bar"><span></span><span></span><span></span></div>' +
      '<div class="st-url"><span>charlotte-directory</span><span class="st-star">&#9733;</span></div>' +
      '<div class="st-pg"><img src="logos/app-icon-192.png" alt=""><div class="st-ln"><span></span><span></span><span></span></div></div></div>' +
      '<div class="st-cap">&#9733; Bookmark it!</div>' +
      '<button type="button" class="st-go st-alt" id="stDone">Got it</button></div>';
    document.body.appendChild(d);

    if (!force) {
      try { localStorage.setItem(KEY, JSON.stringify({ n: st.n + 1, last: Date.now() })); } catch (e) { }
      try { sessionStorage.setItem(KEY, '1'); } catch (e) { }
    }

    function close() { d.remove(); }
    showInstall();
    document.getElementById('stDone').onclick = close;
    d.addEventListener('click', function (e) { if (e.target === d) close(); });
    var cp = document.getElementById('stCopy');
    if (cp) cp.onclick = function () {
      function done() { document.getElementById('stOk').style.display = 'block'; }
      function old() {
        var t = document.createElement('textarea'); t.value = link; t.setAttribute('readonly', '');
        t.style.position = 'fixed'; t.style.opacity = '0'; document.body.appendChild(t);
        t.select(); t.setSelectionRange(0, link.length);
        try { document.execCommand('copy'); } catch (e) { }
        document.body.removeChild(t); done();
      }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(link).then(done, old); else old();
    };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
