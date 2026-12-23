/* Live Google review count.
   Reads the same feed as the homepage (GHL's review widget, which GHL syncs
   from Google) and writes the number into every [data-rv="count"] on the page.
   The number in the markup is only the fallback, shown if the feed fails.
   Never type a review count into a page: wrap it in
   <span data-rv="count">...</span> and load this file. */
(function(){
  if (!window.fetch) return;
  var FEED = 'https://reputationhub.site/reputation/widgets/review_widget/rG91PG0PfPxspxHXNgmW';
  function spots(){ return document.querySelectorAll('[data-rv="count"]'); }
  function go(){
    var first = spots()[0];
    if (!first) return;
    var fallback = parseInt(first.textContent, 10) || 0;
    fetch(FEED, {credentials: 'omit', referrerPolicy: 'no-referrer'})
      .then(function(r){ return r.ok ? r.text() : ''; })
      .then(function(h){
        var c = /itemprop="reviewCount"[^>]*>\s*(\d+)\s*</.exec(h);
        if (!c) return;
        var n = +c[1];
        if (n < 50 || n > 5000 || n < fallback - 10) return;
        spots().forEach(function(el){ el.textContent = n; });
      })
      .catch(function(){});
  }
  if ('requestIdleCallback' in window) requestIdleCallback(go, {timeout: 4000}); else setTimeout(go, 1500);
})();
