// app loader
(async function(){
  const a = await fetch('/app1.js').then(r=>r.text());
  const b = await fetch('/app2.js').then(r=>r.text());
  (0, eval)(a+b);
})();
