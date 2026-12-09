// 築匠 AI 空港城｜作品網頁人次（2026-12-09）
// 用法：在作品網頁的 </body> 前加
//   <script src="https://balli425.github.io/cta-ai-airport-city/site-counter.js" data-site="作品代號" async></script>
// 記兩件事，都送到空港城同一個人次服務：
//   1. site_<代號>：這個作品網頁被開啟（同一分頁只記一次）
//   2. visit：算進空港城總瀏覽；30 分鐘內已在空港城或其他作品網頁記過，就不重複記
(function () {
  var API = 'https://script.google.com/macros/s/AKfycbwU0s_RKlMyfK7WSxKfom27IClw8LRreRStRKMJrcN6u6nPNcV9TVWjR6K_P1fEcOBvHw/exec';
  var WINDOW = 30 * 60 * 1000;
  var me = document.currentScript;
  var site = me && me.getAttribute('data-site');
  if (location.origin !== 'https://balli425.github.io') return;
  if (!site || !/^[a-z0-9_-]{1,27}$/.test(site)) return;

  function post(kind) {
    return fetch(API, {
      method: 'POST', body: JSON.stringify({ kind: kind }),
      keepalive: true, cache: 'no-store', credentials: 'omit'
    }).then(function (r) { return r.json(); });
  }
  function once(key, kind) {
    try { if (sessionStorage.getItem(key)) return; sessionStorage.setItem(key, '1'); } catch (e) {}
    post(kind).then(function (d) {
      // 服務忙碌、確定沒寫入時，下次開啟再記
      if (d && d.error === 'busy') { try { sessionStorage.removeItem(key); } catch (e) {} }
    }).catch(function () {});
  }

  once('cta_site_open_' + site, 'site_' + site);

  var now = Date.now(), last = 0;
  try { last = Number(localStorage.getItem('cta_site_visit_at')) || 0; } catch (e) {}
  try { localStorage.setItem('cta_site_visit_at', String(now)); } catch (e) {}
  if (now - last >= WINDOW) once('cta_site_visit_' + site, 'visit');
})();
