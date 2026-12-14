/* Tadaa Designs: cookie consent + Google Analytics 4.
   Analytics stays off until GA_ID is set AND the visitor accepts. Global Privacy Control counts as "decline". */
(function(){
  var GA_ID = 'G-SJM7D3BSPL'; // set to the GA4 measurement ID, e.g. 'G-XXXXXXXXXX'
  var KEY = 'tadaa-consent';
  function get(){ try { return localStorage.getItem(KEY); } catch(e){ return null; } }
  function set(v){ try { localStorage.setItem(KEY, v); } catch(e){} }
  window.tadaaTrack = function(name, params){ if (window.gtag) window.gtag('event', name, params || {}); };
  function load(){
    if (window.gtag || !GA_ID) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function(){ window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID);
    var s = document.createElement('script'); s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_ID);
    document.head.appendChild(s);
  }
  var box = document.getElementById('ck'), openBtn = document.querySelector('.ck-open');
  if (!GA_ID || !box) return;
  if (openBtn){ openBtn.hidden = false; openBtn.addEventListener('click', function(){ box.hidden = false; }); }
  var c = get();
  if (!c && navigator.globalPrivacyControl === true) c = 'no';
  if (c === 'yes') load(); else if (!c) box.hidden = false;
  box.querySelector('.ck-yes').addEventListener('click', function(){ set('yes'); box.hidden = true; load(); });
  box.querySelector('.ck-no').addEventListener('click', function(){ var had = !!window.gtag; set('no'); box.hidden = true; if (had) location.reload(); });
})();
