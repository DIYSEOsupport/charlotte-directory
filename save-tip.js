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

  function start() {
    var ia = document.getElementById('inApp');
    if (!force && ia && ia.classList.contains('show')) return;

    var css = document.createElement('style');
    css.textContent =
      '#saveTip{position:fixed;inset:0;z-index:99997;background:rgba(26,16,51,.8);display:flex;align-items:center;justify-content:center;padding:20px;overflow:auto;text-transform:none}' +
      '#saveTip .bx{font-family:var(--fb,"Walter Turncoat",Arial,sans-serif);background:#fff6dc;border:3px solid #1a1033;border-radius:16px;box-shadow:5px 5px 0 #1a1033;padding:16px 16px 14px;max-width:300px;width:100%;text-align:center}' +
      '#saveTip .hd{display:inline-block;background:#ffd23f;border:3px solid #1a1033;border-radius:10px;padding:3px 12px;font-family:var(--fh,"Bangers",cursive);font-weight:400;font-size:22px;letter-spacing:1.2px;line-height:1.15;color:#1a1033;margin:0 0 10px;transform:rotate(-2deg)}' +
      '#saveTip p,#saveTip ol{font-family:inherit;font-weight:400;font-size:15px;line-height:1.4;color:#1a1033;text-align:left;margin:0 0 8px}' +
      '#saveTip ol{padding-left:20px}#saveTip li{margin:0 0 6px}#saveTip b{color:#5b2a86}' +
      '#saveTip .go{display:block;width:100%;margin:8px 0 0;padding:8px;border:3px solid #1a1033;border-radius:10px;background:#ff7a1a;color:#fff;font-family:var(--fh,"Bangers",cursive);font-weight:400;font-size:19px;letter-spacing:1px;cursor:pointer;box-shadow:3px 3px 0 #1a1033}' +
      '#saveTip .go.alt{background:#5b2a86}' +
      '#saveTip .row{display:flex;align-items:center;gap:12px;text-align:left;background:#fff;border:3px solid #1a1033;border-radius:12px;padding:8px 10px;margin:0 0 8px;font-size:15px;line-height:1.35;color:#1a1033}' +
      '#saveTip .num{flex:0 0 32px;height:32px;border-radius:50%;background:#ff7a1a;border:3px solid #1a1033;color:#fff;font-family:var(--fh,"Bangers",cursive);font-size:19px;line-height:26px;text-align:center}' +
      '#saveTip .ico{width:20px;height:20px;vertical-align:-4px;display:inline-block}#saveTip .dots{font-family:Arial,sans-serif;font-size:20px;line-height:1}' +
      '#saveTip .sec{background:#fff;border:3px solid #1a1033;border-radius:12px;padding:10px 12px 12px;margin:0 0 10px;text-align:left}' +
      '#saveTip .sh{font-family:var(--fh,"Bangers",cursive);font-size:19px;letter-spacing:.8px;color:#c2307a;margin:0 0 4px}' +
      '#saveTip .sec p{margin:0}#saveTip .sec .go{margin-top:10px}' +
      '#saveTip a.go{text-align:center;text-decoration:none;box-sizing:border-box}' +
      '#saveTip .lnk{display:block;margin:8px auto 0;background:none;border:0;padding:2px;font-family:inherit;font-size:13px;color:#5b2a86;text-decoration:underline;cursor:pointer}' +
      '#saveTip .ok{display:none;margin:6px 0 0;font-size:13px;color:#1a1033}';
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
      ? '<svg class="ico" viewBox="0 0 24 24" aria-label="Share"><path d="M12 3v12M7.5 7.5 12 3l4.5 4.5M8 10H6a1 1 0 0 0-1 1v9a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-9a1 1 0 0 0-1-1h-2" fill="none" stroke="#5b2a86" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
      : '<b class="dots" aria-label="menu">&#8942;</b>';
    d.innerHTML = phone ?
      '<div class="bx"><div class="hd" id="stT">Keep the<br>Directory handy!</div>' +
      '<div class="sec"><div class="sh">Open in your browser</div>' +
      '<p>Nextdoor\'s app blocks sign-in. Open the Directory in your browser, then <b>bookmark</b> it.</p>' +
      '<a class="go" id="stOpen" href="' + openHref + '">Open in browser</a>' +
      '<button type="button" class="lnk" id="stCopy">Didn\'t open? Copy the link instead</button>' +
      '<div class="ok" id="stOk">&#10003; Copied! Now paste it in your browser.</div></div>' +
      '<div class="sec"><div class="sh">Make it an app!</div>' +
      '<p>Tap ' + menuIcon + ', then <b>Add to Home Screen</b>. The Directory sits on your phone like an app.</p></div>' +
      '<button type="button" class="go alt" id="stDone">Got it</button></div>'
      :
      '<div class="bx"><div class="hd" id="stT">Keep the<br>Directory handy!</div>' +
      '<p style="text-align:center;font-size:17px;margin:2px 0 6px">&#9733; <b>Bookmark</b> this page so it\'s always one click away.</p>' +
      '<button type="button" class="go alt" id="stDone">Got it</button></div>';
    document.body.appendChild(d);

    if (!force) {
      try { localStorage.setItem(KEY, JSON.stringify({ n: st.n + 1, last: Date.now() })); } catch (e) { }
      try { sessionStorage.setItem(KEY, '1'); } catch (e) { }
    }

    function close() { d.remove(); }
    document.getElementById('stDone').onclick = close;
    d.addEventListener('click', function (e) { if (e.target === d) close(); });
    if (phone) document.getElementById('stCopy').onclick = function () {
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
