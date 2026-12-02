/* Atelier électricité : service worker (fichier généré à chaque mise à jour).
   - la page : réseau d'abord (les mises à jour arrivent tout de suite), copie gardée pour le hors-ligne ;
   - les images : gardées sur l'appareil (leur nom change quand elles changent) ;
   - le serveur de notes (script Google) n'est jamais mis en cache. */
const VERSION = '8aed9baa81';
const CACHE = 'atelier-' + VERSION;
const CORE = ['./', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png', 'icons/favicon-32.png', 'icons/favicon-64.png'];
const IMGS = ["img/01814914f241.jpg","img/02c7322cadee.jpg","img/06dcb0fb8d7b.jpg","img/07765894aacb.jpg","img/0c89607b19c1.jpg","img/0d76d93bc7f6.jpg","img/0d9383c5cdbe.jpg","img/0e34d3df3332.jpg","img/126ce72a43ba.jpg","img/128293cf1bd2.jpg","img/14753a7df591.jpg","img/14c01f3eed79.jpg","img/154c3535059a.jpg","img/157992b9589e.jpg","img/17bf2fea6987.jpg","img/1a5c8610464b.jpg","img/1b7765f702a1.jpg","img/1c34c68a019e.jpg","img/1dfac51e593b.jpg","img/252daa166026.jpg","img/260fb65215c0.jpg","img/2b8587a04a19.jpg","img/2cad2cc6dc13.jpg","img/2e4c8ef402e7.jpg","img/2fa8b576d631.jpg","img/3044b0bfa104.jpg","img/315caa9b407e.jpg","img/324efdf29913.jpg","img/33eaf98b8e72.jpg","img/3551d011bc8a.jpg","img/35caf2b23b1d.jpg","img/35dd0a383ff4.jpg","img/398f5966a052.jpg","img/3994dc27d375.jpg","img/3a5829ccfee0.jpg","img/3bde4de240f7.jpg","img/3c060de163d2.jpg","img/3e53d4353f24.jpg","img/4055dc07ad8b.jpg","img/40ae10dd03ab.jpg","img/412348cba159.jpg","img/430eca72e182.jpg","img/46d780863bb7.jpg","img/46df4cf03004.jpg","img/511ded7fadb6.jpg","img/5149c1111691.jpg","img/51c7b3c341b9.jpg","img/5279ff1e4e27.jpg","img/536d4553c5a7.jpg","img/538900a49465.jpg","img/546dd4f68ac6.jpg","img/56a1de965aed.jpg","img/57e799cc8d28.jpg","img/5a3c1aa54da6.jpg","img/5cd5c6b2700b.jpg","img/5e6c97099361.jpg","img/603fe8de4796.jpg","img/60e3b198ac45.jpg","img/630e46d8b976.jpg","img/638c3896d5a3.jpg","img/648b82e07a3b.jpg","img/6681b0ff4b21.jpg","img/681d7c1c1772.jpg","img/68474341c36a.jpg","img/69913a87b7e0.jpg","img/6c6238232e3b.jpg","img/6ce20eb4a868.jpg","img/6d29f8a06582.jpg","img/6fa8e2d2363e.jpg","img/71719f06a4d4.jpg","img/71bb34908618.jpg","img/72f98f910b22.jpg","img/733066f93638.jpg","img/764f38dc6567.jpg","img/77a77462ebb4.jpg","img/788cc88a080c.jpg","img/79c07f4fba54.jpg","img/7b3d307d283b.jpg","img/7bfad0df1294.jpg","img/7cb4d278a558.jpg","img/7f2e9480eae2.jpg","img/8161e5903d44.jpg","img/82314d8988e7.jpg","img/82722eb71280.jpg","img/8330db0dc4b5.jpg","img/8543fd318171.jpg","img/869dfe6ca916.jpg","img/8ba5c2cc5cb4.jpg","img/8c02031255a0.jpg","img/8cfeed9e8844.jpg","img/8da9915f7924.jpg","img/8e031cdf44b9.jpg","img/8eb57b9d195a.jpg","img/8f190900fdab.jpg","img/91645d632b09.jpg","img/92740249b93f.jpg","img/9489de4b4445.jpg","img/965ede9c344e.jpg","img/966156946123.jpg","img/982c0099ac83.jpg","img/9cf17161262f.jpg","img/9d423b0b187e.jpg","img/a0241614a60d.jpg","img/a2fdfbdce8e0.jpg","img/a5351bf8a7ea.jpg","img/a644672cfccd.jpg","img/a8799e861a6b.jpg","img/aad1dce40aee.jpg","img/ac2cca35bac7.jpg","img/acd54712f24e.jpg","img/b0ebf6f2ed7e.jpg","img/b1765508c55a.jpg","img/b62191381ba2.jpg","img/bd187a4827b6.jpg","img/bf29ec5ed792.jpg","img/bf3ecdb18bca.jpg","img/c09eaba5db5c.jpg","img/c51841273d6a.jpg","img/c6d87c5e9c00.jpg","img/c7d53016b922.jpg","img/c8eda2306208.jpg","img/cc170cae2d19.jpg","img/ce46422dfc11.jpg","img/cf23d220206d.jpg","img/d1e8e8ba1538.jpg","img/d4d01eba3e0f.jpg","img/d729899fce47.jpg","img/dcf49ffa6f7f.jpg","img/dd06f938cde7.jpg","img/ddbe09b48d94.jpg","img/de25962e23bb.jpg","img/df2e378ef8e3.jpg","img/e0b9f1b53dcd.jpg","img/e671760ddca2.jpg","img/e6b71834a217.jpg","img/e817957ba31c.jpg","img/e9de85990716.jpg","img/ead0afc16c66.jpg","img/ec853ccedac0.jpg","img/ed0a04830403.jpg","img/edfca93058bf.jpg","img/ef1d68982659.jpg","img/f15df15b8893.jpg","img/f194d92099b3.jpg","img/f387d6e2db8a.jpg","img/f3cfd54ad538.jpg","img/f5b82360fde2.jpg","img/f7b541051340.jpg","img/f96069297c14.jpg","img/fa3d861c6678.jpg","img/fc5bcff2435a.jpg","img/fc746d0ac956.jpg","img/fe94862273a7.jpg","img/fef94a2999c6.jpg"];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await c.addAll(CORE.map(u => new Request(u, { cache: 'reload' })));
    // images : reprises de l'ancienne version si elles n'ont pas changé, sinon téléchargées
    for (const u of IMGS) {
      try {
        if (await c.match(u)) continue;
        const old = await caches.match(u);
        if (old) { await c.put(u, old); continue; }
        const r = await fetch(u);
        if (r.ok) await c.put(u, r);
      } catch (x) { /* réessayé à la prochaine visite */ }
    }
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('atelier-') && k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  const isPage = req.mode === 'navigate' || url.pathname.endsWith('/index.html');
  if (isPage) {
    e.respondWith((async () => {
      try {
        const r = await fetch(req);
        if (r.ok) { const c = await caches.open(CACHE); await c.put('./', r.clone()); }
        return r;
      } catch (x) {
        return (await caches.match('./')) || Response.error();
      }
    })());
    return;
  }
  if (url.pathname.includes('/img/') || url.pathname.includes('/icons/')) {
    e.respondWith((async () => {
      const hit = await caches.match(req);
      if (hit) return hit;
      const r = await fetch(req);
      if (r.ok) { const c = await caches.open(CACHE); c.put(req, r.clone()); }
      return r;
    })());
  }
});
