/* 역사랑 놀자 서비스워커
   - 같은 주소(아이디.github.io)에 다른 놀자 앱이 함께 있어도 서로 건드리지 않게
     저장소 이름은 'history-'로 시작하고, 옛 저장소를 지울 때도 'history-'로 시작하는 것만 지워요.
   - 화면(index.html)은 인터넷이 되면 새로 받아 오고(최대 4초 기다림), 안 되면 저장해 둔 것을 써요.
   - 새 버전은 기다렸다가 화면의 [바꾸기]를 누르면 바꿔요. */
const CACHE = 'history-v27.01.01.14.38';
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png', 'icons/favicon-48.png', 'splash/0e0802.webp', 'splash/176919.webp', 'splash/1cf10b.webp', 'splash/3a54d9.webp', 'splash/a17b00.webp', 'splash/bcb9a0.webp', 'splash/dongle.woff2', 'splash/e1f165.webp', 'splash/e230ec.webp'];
// 그림과 소리. 파일을 더하거나 빼면 이 목록도 고쳐요. 같은 이름으로 바꾸기만 하면 고치지 않아도 돼요
const MEDIA = ["licenses/ofl-dongle.txt", "friends/bear-1.webp", "friends/bear-2.webp", "friends/bear-3.webp", "friends/bear-4.webp", "friends/bear-5.webp", "friends/bear-5n.webp", "friends/cat-1.webp", "friends/cat-2.webp", "friends/cat-3.webp", "friends/cat-4.webp", "friends/cat-5.webp", "friends/cat-5n.webp", "friends/chicken-1.webp", "friends/chicken-2.webp", "friends/chicken-3.webp", "friends/chicken-4.webp", "friends/chicken-5.webp", "friends/chicken-5n.webp", "friends/dino-1.webp", "friends/dino-2.webp", "friends/dino-3.webp", "friends/dino-4.webp", "friends/dino-5.webp", "friends/dino-5n.webp", "friends/dog-1.webp", "friends/dog-2.webp", "friends/dog-3.webp", "friends/dog-4.webp", "friends/dog-5.webp", "friends/dog-5n.webp", "friends/dragon-1.webp", "friends/dragon-2.webp", "friends/dragon-3.webp", "friends/dragon-4.webp", "friends/dragon-5.webp", "friends/dragon-5n.webp", "friends/frog-1.webp", "friends/frog-2.webp", "friends/frog-3.webp", "friends/frog-4.webp", "friends/frog-5.webp", "friends/frog-5n.webp", "friends/horse-1.webp", "friends/horse-2.webp", "friends/horse-3.webp", "friends/horse-4.webp", "friends/horse-5.webp", "friends/horse-5n.webp", "friends/monkey-1.webp", "friends/monkey-2.webp", "friends/monkey-3.webp", "friends/monkey-4.webp", "friends/monkey-5.webp", "friends/monkey-5n.webp", "friends/mouse-1.webp", "friends/mouse-2.webp", "friends/mouse-3.webp", "friends/mouse-4.webp", "friends/mouse-5.webp", "friends/mouse-5n.webp", "friends/ox-1.webp", "friends/ox-2.webp", "friends/ox-3.webp", "friends/ox-4.webp", "friends/ox-5.webp", "friends/ox-5n.webp", "friends/penguin-1.webp", "friends/penguin-2.webp", "friends/penguin-3.webp", "friends/penguin-4.webp", "friends/penguin-5.webp", "friends/penguin-5n.webp", "friends/pig-1.webp", "friends/pig-2.webp", "friends/pig-3.webp", "friends/pig-4.webp", "friends/pig-5.webp", "friends/pig-5n.webp", "friends/rabbit-1.webp", "friends/rabbit-2.webp", "friends/rabbit-3.webp", "friends/rabbit-4.webp", "friends/rabbit-5.webp", "friends/rabbit-5n.webp", "friends/sheep-1.webp", "friends/sheep-2.webp", "friends/sheep-3.webp", "friends/sheep-4.webp", "friends/sheep-5.webp", "friends/sheep-5n.webp", "friends/snake-1.webp", "friends/snake-2.webp", "friends/snake-3.webp", "friends/snake-4.webp", "friends/snake-5.webp", "friends/snake-5n.webp", "friends/tiger-1.webp", "friends/tiger-2.webp", "friends/tiger-3.webp", "friends/tiger-4.webp", "friends/tiger-5.webp", "friends/tiger-5n.webp", "friends/turtle-1.webp", "friends/turtle-2.webp", "friends/turtle-3.webp", "friends/turtle-4.webp", "friends/turtle-5.webp", "friends/turtle-5n.webp", "img/airplane.webp", "img/alarm-clock.webp", "img/balloon.webp", "img/bathtub.webp", "img/bed.webp", "img/bicycle.webp", "img/books.webp", "img/bow-and-arrow.webp", "img/broom.webp", "img/building-construction.webp", "img/canoe.webp", "img/cooked-rice.webp", "img/cooking.webp", "img/delivery-truck.webp", "img/drum.webp", "img/fire-engine.webp", "img/guitar.webp", "img/hospital.webp", "img/ice.webp", "img/kite.webp", "img/laptop.webp", "img/light-bulb.webp", "img/locomotive.webp", "img/mirror.webp", "img/mobile-phone.webp", "img/musical-notes.webp", "img/potable-water.webp", "img/printer.webp", "img/puzzle-piece.webp", "img/running-shoe.webp", "img/satellite.webp", "img/school.webp", "img/scissors.webp", "img/ship.webp", "img/shopping-cart.webp", "img/skateboard.webp", "img/t-shirt.webp", "img/teddy-bear.webp", "img/telephone.webp", "img/television.webp", "img/tractor.webp", "img/umbrella.webp", "img/window.webp", "licenses/apache-2.0.txt", "licenses/cc-by-2.0.txt", "licenses/cc-by-2.5.txt", "licenses/cc-by-3.0.txt", "licenses/cc-by-4.0.txt", "licenses/cc-by-sa-3.0.txt", "licenses/cc-by-sa-4.0.txt", "licenses/cc0-1.0.txt", "licenses/kogl-1.txt", "photo/가마솥.webp", "photo/갑골문.webp", "photo/갓.webp", "photo/강화_고인돌.webp", "photo/경복궁_광화문.webp", "photo/경복궁_앙부일구.webp", "photo/경주_불국사.webp", "photo/고려청자.webp", "photo/공주_공산성.webp", "photo/구들_자리.webp", "photo/그레이트_짐바브웨.webp", "photo/그리스_항아리.webp", "photo/기린_그림.webp", "photo/김장.webp", "photo/김해_대성동_고분군.webp", "photo/김홍도_무동.webp", "photo/김홍도_서당.webp", "photo/김홍도_씨름.webp", "photo/김홍도_자리_짜기.webp", "photo/도동서원.webp", "photo/동의보감.webp", "photo/랄리벨라_바위_교회.webp", "photo/마추픽추.webp", "photo/막고굴.webp", "photo/만리장성.webp", "photo/메로에_피라미드.webp", "photo/메주.webp", "photo/모헨조다로.webp", "photo/반구천의_암각화.webp", "photo/방패연.webp", "photo/병마용.webp", "photo/보신각.webp", "photo/사마르칸트.webp", "photo/살곶이_다리.webp", "photo/색동저고리.webp", "photo/석빙고.webp", "photo/수원_화성.webp", "photo/스핑크스.webp", "photo/쐐기문자.webp", "photo/씨름.webp", "photo/아스트롤라베.webp", "photo/안동_하회마을.webp", "photo/양피지.webp", "photo/에피다우로스_극장.webp", "photo/온돌_굴뚝.webp", "photo/우르의_지구라트.webp", "photo/움집.webp", "photo/원통_도장.webp", "photo/월인천강지곡_활자판.webp", "photo/윷과_윷판.webp", "photo/이드리시의_지도.webp", "photo/익산_미륵사지_석탑.webp", "photo/자격루_물통.webp", "photo/장경판전.webp", "photo/장독대.webp", "photo/장영실과학동산_측우기.webp", "photo/조각보.webp", "photo/조몬_토기.webp", "photo/조선의_나전_옷상자.webp", "photo/종묘.webp", "photo/죽간.webp", "photo/지게.webp", "photo/직지_활자판.webp", "photo/창덕궁.webp", "photo/천상열차분야지도.webp", "photo/치첸이트사.webp", "photo/코끼리_시계.webp", "photo/코페르니쿠스의_그림.webp", "photo/콜로세움.webp", "photo/키푸.webp", "photo/파르테논_신전.webp", "photo/파피루스.webp", "photo/판테온.webp", "photo/페르세폴리스.webp", "photo/페르시아_정원.webp", "photo/퐁뒤가르.webp", "photo/피라미드.webp", "photo/피렌체_대성당.webp", "photo/하니와.webp", "photo/한지.webp", "photo/호류지.webp", "photo/호족반.webp", "photo/호쿨레아.webp", "photo/화성성역의궤_거중기.webp", "photo/활옷.webp", "photo/히메지성.webp", "snd/fx-0.wav", "snd/fx-1.wav", "snd/fx-2.wav", "snd/fx-5.wav", "snd/fx-7.wav", "snd/fx-start.wav"];
const checked = new Set();

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(async c => {
    await c.addAll(CORE.map(f => new Request(f, { cache: 'reload' })));
    // 그림과 소리는 옛 저장소에 있으면 옮겨 쓰고, 없는 것만 여섯 개씩 받아요. 몇 개가 빠져도 앱은 설치돼요
    const left = [...MEDIA], old = (await caches.keys()).filter(k => k.startsWith('history-') && k !== CACHE);
    await Promise.all(Array.from({ length: 6 }, async () => {
      for (let f; (f = left.pop());) try {
        let hit; for (const k of old) hit = hit || await caches.match(new URL(f, self.registration.scope).href, { cacheName: k });
        if (hit) await c.put(f, hit); else await c.add(new Request(f, { cache: 'reload' }));
      } catch (err) {}
    }));
  }));
});
self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('history-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin || !url.pathname.startsWith(new URL(self.registration.scope).pathname)) return;
  const isPage = req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('/index.html');
  if (isPage) {
    e.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const net = await Promise.race([fetch(req.url, { cache: 'no-store' }), new Promise((_, no) => setTimeout(() => no(new Error('느림')), 4000))]);
        if (net && net.ok) { cache.put('index.html', net.clone()); return net; }
        throw new Error('실패');
      } catch (err) {
        return (await cache.match('index.html')) || (await cache.match('./')) || Response.error();
      }
    })());
    return;
  }
  // 그림과 소리: 저장본을 바로 쓰고 뒤에서 새 파일을 받아 둬요. 파일만 바꿔 올려도 다음에 켤 때 바뀌어요
  if (/\/(friends|img|snd|photo)\//.test(url.pathname) && !checked.has(url.pathname)) {
    checked.add(url.pathname);
    e.waitUntil(fetch(req.url, { cache: 'no-cache' }).then(async res => { if (res.ok) await (await caches.open(CACHE)).put(req.url, res); }).catch(() => checked.delete(url.pathname)));
  }
  e.respondWith(caches.match(req, { cacheName: CACHE }).then(hit => hit || fetch(req).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  })));
});
