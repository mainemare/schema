/* Atelier électricité : service worker (fichier généré à chaque mise à jour).
   - la page : réseau d'abord (les mises à jour arrivent tout de suite), copie gardée pour le hors-ligne ;
   - les images : gardées sur l'appareil (leur nom change quand elles changent) ;
   - le serveur de notes (script Google) n'est jamais mis en cache. */
const VERSION = 'e2266b9d91';
const CACHE = 'atelier-' + VERSION;
const CORE = ['./', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png', 'icons/favicon-32.png', 'icons/favicon-64.png'];
const IMGS = ["img/00029a95105c.jpg","img/01814914f241.jpg","img/02c7322cadee.jpg","img/031c39c6aa00.jpg","img/0324eccc14f8.jpg","img/0669a6de3df7.jpg","img/06dcb0fb8d7b.jpg","img/0715359e587d.jpg","img/07765894aacb.jpg","img/09277463507c.jpg","img/096411518e90.jpg","img/0a8f8a2aa01c.jpg","img/0c89607b19c1.jpg","img/0d76d93bc7f6.jpg","img/0d9383c5cdbe.jpg","img/0e34d3df3332.jpg","img/0f44f19d5fbf.jpg","img/103444c6ca8c.jpg","img/103fc0356716.jpg","img/110bf9ce821f.jpg","img/1172e96f8dfb.jpg","img/126ce72a43ba.jpg","img/1277b02e66bc.jpg","img/128293cf1bd2.jpg","img/1301875dc403.jpg","img/130fad2cfbc1.jpg","img/14753a7df591.jpg","img/14c01f3eed79.jpg","img/154c3535059a.jpg","img/157992b9589e.jpg","img/159fe8d53f19.jpg","img/15bb6eb9e423.jpg","img/15d4addbf32a.jpg","img/16c290096dc7.jpg","img/17bf2fea6987.jpg","img/17c9ce32908f.jpg","img/1967230f4aac.jpg","img/1a1a1cce9486.jpg","img/1a5c8610464b.jpg","img/1b3ceb77f58a.jpg","img/1b5dd2f61bfa.jpg","img/1b7765f702a1.jpg","img/1c34c68a019e.jpg","img/1dfac51e593b.jpg","img/1e000f0df5c9.jpg","img/1e6e318db21c.jpg","img/1ef855141b8e.jpg","img/2023ff9d9641.jpg","img/208609b10277.jpg","img/20f6264d90d0.jpg","img/21e4eb46e270.jpg","img/235fcd42fab1.jpg","img/252daa166026.jpg","img/2555e665f8a9.jpg","img/260fb65215c0.jpg","img/2659c2c27764.jpg","img/270073fb896e.jpg","img/272c3d70642d.jpg","img/284cfb0a946b.jpg","img/29ce1e2a3ccf.jpg","img/2a56e56a7ea8.jpg","img/2b4268ee0bd1.jpg","img/2b8587a04a19.jpg","img/2ba39c7cdcc1.jpg","img/2cad2cc6dc13.jpg","img/2d0acaf69730.jpg","img/2d4745c7559a.jpg","img/2e4c8ef402e7.jpg","img/2fa8b576d631.jpg","img/3040f54dd4fd.jpg","img/3044b0bfa104.jpg","img/315caa9b407e.jpg","img/324efdf29913.jpg","img/32c021a83ed1.jpg","img/33eaf98b8e72.jpg","img/3551d011bc8a.jpg","img/35caf2b23b1d.jpg","img/35dd0a383ff4.jpg","img/35e7da3b4973.jpg","img/3616075d876f.jpg","img/36f8b6752695.jpg","img/38652e8fe496.jpg","img/398f5966a052.jpg","img/3994dc27d375.jpg","img/39cd33373e63.jpg","img/39d225bc10ed.jpg","img/3a1313f569a3.jpg","img/3a5829ccfee0.jpg","img/3ac1b872de1f.jpg","img/3bde4de240f7.jpg","img/3c060de163d2.jpg","img/3cafcfdfd34f.jpg","img/3dba4794bdc9.jpg","img/3de34e43bb97.jpg","img/3e53d4353f24.jpg","img/3ebd4a4790e3.jpg","img/4055dc07ad8b.jpg","img/407196847e61.jpg","img/40ae10dd03ab.jpg","img/412348cba159.jpg","img/41c39f05e01b.jpg","img/42832f57de63.jpg","img/430eca72e182.jpg","img/43425dde4eb1.jpg","img/437c1920a442.jpg","img/43f6c1a951f7.jpg","img/458f0be91766.jpg","img/45af269efe60.jpg","img/46d780863bb7.jpg","img/46df4cf03004.jpg","img/471778c88f9d.jpg","img/479dc310573b.jpg","img/48b37310bc5a.jpg","img/490bac284582.jpg","img/49333be0d98f.jpg","img/4a5d15448a2a.jpg","img/4bee12a341aa.jpg","img/4db1d299ec76.jpg","img/4e1d6911f21e.jpg","img/4f1ae6c5c97a.jpg","img/50814024cfe8.jpg","img/511ded7fadb6.jpg","img/5149c1111691.jpg","img/51c7b3c341b9.jpg","img/5279ff1e4e27.jpg","img/5297bf0bde95.jpg","img/536d4553c5a7.jpg","img/538900a49465.jpg","img/5447c9c18448.jpg","img/546dd4f68ac6.jpg","img/5488e09115df.jpg","img/569f810c9507.jpg","img/56a1de965aed.jpg","img/57e799cc8d28.jpg","img/59f01587f510.jpg","img/5a3c1aa54da6.jpg","img/5b7d4f2d2754.jpg","img/5beeeb6add02.jpg","img/5c025119b777.jpg","img/5c3dcc479203.jpg","img/5c720b436aa0.jpg","img/5cd5c6b2700b.jpg","img/5cd7c8b3476d.jpg","img/5ce1a6df188b.jpg","img/5d292df77f06.jpg","img/5df9cd7b1a58.jpg","img/5e3ea012fdc4.jpg","img/5e6c97099361.jpg","img/603fe8de4796.jpg","img/60ab04f91b85.jpg","img/60e3b198ac45.jpg","img/6112f01b5333.jpg","img/627d99a09180.jpg","img/630e46d8b976.jpg","img/638c3896d5a3.jpg","img/638d33156975.jpg","img/648b82e07a3b.jpg","img/659b3399f381.jpg","img/65c7a3108be4.jpg","img/65f30a57087d.jpg","img/6681b0ff4b21.jpg","img/67fe63d2cfd6.jpg","img/681d7c1c1772.jpg","img/68474341c36a.jpg","img/685ff779af0f.jpg","img/688583dcaab9.jpg","img/69913a87b7e0.jpg","img/6999e1b9ba86.jpg","img/6a91be636f38.jpg","img/6b78e19b5b6e.jpg","img/6ba66b8fa17e.jpg","img/6c6238232e3b.jpg","img/6c99d9efb8b5.jpg","img/6ce20eb4a868.jpg","img/6d29f8a06582.jpg","img/6d64de1a5760.jpg","img/6f65812d5b64.jpg","img/6fa8e2d2363e.jpg","img/715f22f3a083.jpg","img/71719f06a4d4.jpg","img/71bb34908618.jpg","img/72f98f910b22.jpg","img/733066f93638.jpg","img/7551ea94999c.jpg","img/75a70ba09b64.jpg","img/764f38dc6567.jpg","img/766b17b336f6.jpg","img/76e9ac8ef694.jpg","img/7792e7260e47.jpg","img/77a77462ebb4.jpg","img/77d1d23b3b88.jpg","img/78413b69b33a.jpg","img/788cc88a080c.jpg","img/79718376a50c.jpg","img/79c07f4fba54.jpg","img/7aa4bac7923e.jpg","img/7b3d307d283b.jpg","img/7b79a5b90302.jpg","img/7bfad0df1294.jpg","img/7c8ebdaea28d.jpg","img/7cb4d278a558.jpg","img/7d7c72a86b36.jpg","img/7dde7e4b6fba.jpg","img/7eca11d53fe4.jpg","img/7f2e9480eae2.jpg","img/7f63e83cbf79.jpg","img/80234794d93a.jpg","img/8161e5903d44.jpg","img/817fa3018ac9.jpg","img/820ba233d77f.jpg","img/82314d8988e7.jpg","img/82722eb71280.jpg","img/8330db0dc4b5.jpg","img/83efe8127ce9.jpg","img/8543fd318171.jpg","img/85de5d8e3d6c.jpg","img/869dfe6ca916.jpg","img/8818649f13df.jpg","img/896eb5bfc9ba.jpg","img/8ba5c2cc5cb4.jpg","img/8c02031255a0.jpg","img/8c43257c1be9.jpg","img/8cfeed9e8844.jpg","img/8d54e84e5557.jpg","img/8da9915f7924.jpg","img/8e031cdf44b9.jpg","img/8eb57b9d195a.jpg","img/8eb60914f8ea.jpg","img/8f190900fdab.jpg","img/8fa7c4dc16e9.jpg","img/91645d632b09.jpg","img/918bb0d67f61.jpg","img/91fa04c877bb.jpg","img/92740249b93f.jpg","img/9365adb41b73.jpg","img/9489de4b4445.jpg","img/95801011b391.jpg","img/95cabca94eda.jpg","img/965ede9c344e.jpg","img/966156946123.jpg","img/96a90bfc4374.jpg","img/96ca2dd9e09d.jpg","img/97bbb5135513.jpg","img/982c0099ac83.jpg","img/9856b2a687fb.jpg","img/99ede77119de.jpg","img/9a6915df2c71.jpg","img/9aca9de96655.jpg","img/9c53019da4e6.jpg","img/9cf17161262f.jpg","img/9d39e81a153b.jpg","img/9d423b0b187e.jpg","img/a0241614a60d.jpg","img/a03150a75bb7.jpg","img/a239695ac7d7.jpg","img/a2fdfbdce8e0.jpg","img/a3c51056fc02.jpg","img/a5351bf8a7ea.jpg","img/a5bb8eb8dc4d.jpg","img/a644672cfccd.jpg","img/a7d35aaf3b03.jpg","img/a835bd222e34.jpg","img/a8799e861a6b.jpg","img/a8ea331c90ed.jpg","img/aa04cbda0924.jpg","img/aad1dce40aee.jpg","img/abba5977d5fa.jpg","img/ac2cca35bac7.jpg","img/ac7a28a09a76.jpg","img/acd54712f24e.jpg","img/ad0d28a3df89.jpg","img/aef759bc94d9.jpg","img/af18d3c9dd99.jpg","img/af51095ec08c.jpg","img/b0ebf6f2ed7e.jpg","img/b1765508c55a.jpg","img/b18831191d61.jpg","img/b1f223d4d73f.jpg","img/b22675160ebe.jpg","img/b239428e76df.jpg","img/b39e58d8da60.jpg","img/b3a79897840e.jpg","img/b55b68b29fc2.jpg","img/b5916f2d131b.jpg","img/b5ced9ec3dc5.jpg","img/b62191381ba2.jpg","img/b631d84ac6e4.jpg","img/b64cd4ace8f0.jpg","img/b6edb9fb95b8.jpg","img/b790eda0ede9.jpg","img/b7c365bad843.jpg","img/b95ce2435587.jpg","img/b9627d130347.jpg","img/bbdccede1c82.jpg","img/bcdcd6038f07.jpg","img/bd12528db749.jpg","img/bd187a4827b6.jpg","img/bd2594572b84.jpg","img/be1f168966f2.jpg","img/bf29ec5ed792.jpg","img/bf3ecdb18bca.jpg","img/bf5f82d63f5f.jpg","img/c09eaba5db5c.jpg","img/c3c3cc8b2570.jpg","img/c420a223b0ca.jpg","img/c51841273d6a.jpg","img/c6bf1c578424.jpg","img/c6c327506c6f.jpg","img/c6d87c5e9c00.jpg","img/c70c9071c0e2.jpg","img/c7d53016b922.jpg","img/c8eda2306208.jpg","img/c9b652a13d99.jpg","img/cac6410eba1a.jpg","img/cbae33ad480f.jpg","img/cbfdbbfc197b.jpg","img/cc170cae2d19.jpg","img/cd2f498397c3.jpg","img/cd5fa5c005fb.jpg","img/ce46422dfc11.jpg","img/cec53bd78c89.jpg","img/cf067a581597.jpg","img/cf23d220206d.jpg","img/cff83379ccf3.jpg","img/d1e8e8ba1538.jpg","img/d20c7aa0ace6.jpg","img/d2312ebd5df6.jpg","img/d2336e6707c8.jpg","img/d2ba2c4bbf9f.jpg","img/d4d01eba3e0f.jpg","img/d5180947715a.jpg","img/d617c06463c6.jpg","img/d626f82cac4e.jpg","img/d676bade57ec.jpg","img/d729899fce47.jpg","img/d7e1d6f9f8f5.jpg","img/d81e17162fbc.jpg","img/dba3dfd5b209.jpg","img/dc6e2f50b3b9.jpg","img/dcf49ffa6f7f.jpg","img/dd06f938cde7.jpg","img/ddbe09b48d94.jpg","img/ddffe2092b99.jpg","img/de25962e23bb.jpg","img/de44a7601d72.jpg","img/deba877fdb48.jpg","img/def1a07a8c6f.jpg","img/df2e378ef8e3.jpg","img/df56b4a1df5e.jpg","img/df756a9fa4d4.jpg","img/e0b9f1b53dcd.jpg","img/e15f69785063.jpg","img/e330eb25febe.jpg","img/e401f9a1c86a.jpg","img/e63bff7abed3.jpg","img/e671760ddca2.jpg","img/e6b71834a217.jpg","img/e817957ba31c.jpg","img/e8fecf2093d7.jpg","img/e9de85990716.jpg","img/ead0afc16c66.jpg","img/ec853ccedac0.jpg","img/eca0c203297e.jpg","img/ed0a04830403.jpg","img/eda61bef8d6e.jpg","img/edfca93058bf.jpg","img/ee85853234e3.jpg","img/ef1d68982659.jpg","img/ef98709a60de.jpg","img/f09bbeef8987.jpg","img/f15df15b8893.jpg","img/f194d92099b3.jpg","img/f28581d97eab.jpg","img/f2f4e72e9a2a.jpg","img/f31f6b83bac1.jpg","img/f329e0a581af.jpg","img/f387d6e2db8a.jpg","img/f3a3a0b8bb19.jpg","img/f3ce57060516.jpg","img/f3cfd54ad538.jpg","img/f400bf71f6a0.jpg","img/f477f498e6ce.jpg","img/f4f47616cd81.jpg","img/f5654f460403.jpg","img/f58a964b1e3b.jpg","img/f5b82360fde2.jpg","img/f5e824cc1023.jpg","img/f651a525e4f2.jpg","img/f6a4907b227e.jpg","img/f6e9b7dbdc36.jpg","img/f75167d62e53.jpg","img/f7b541051340.jpg","img/f8323afea90f.jpg","img/f96069297c14.jpg","img/fa00103fe7da.jpg","img/fa3d861c6678.jpg","img/fc5bcff2435a.jpg","img/fc5d4f9a68b7.jpg","img/fc746d0ac956.jpg","img/fe94862273a7.jpg","img/fef94a2999c6.jpg"];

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
