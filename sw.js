'use strict';
// Giữ các file của trang web ngay trong trình duyệt: từ lần mở thứ hai trang
// hiện ngay, không phải chờ GitHub Pages. Có bản mới thì tải ngầm, lần mở sau
// mới dùng. Chỉ giữ file tĩnh của trang; dữ liệu học (Supabase) không đi qua đây.
//
// Tệp này là mẫu: tool/build_sw.dart điền danh sách file rồi ghi ra build/web/sw.js.

const VERSION = '3f43dae90f030aef';
// Tên riêng cho từng app: hai app nằm chung tên miền nên chung kho lưu.
const PREFIX = 'han-no-';
const CACHE = PREFIX + VERSION;
// Đường dẫn -> SHA-256 của mọi file được phép giữ.
const FILES = {"assets/AssetManifest.bin":"93ff4316569ea94e9d386d57d3b0a1c471d89ed14efaacdd5533c1b3e4d76140","assets/AssetManifest.bin.json":"0f3a7641ded6e3570eb7c818619b30bcaa4dfe339af204743c1e7bc022f9e47f","assets/FontManifest.json":"c39e2f17eba426c7977f41260ce13f9855690f15155a8931adfe1748c4a9c8bd","assets/assets/dict/zh_dict.txt.gz":"75502fcfa157bc6d05943e6d50dcdb6f6959f5f0b4ce14520dd64349ac8343e1","assets/assets/fonts/Baloo2.ttf":"d47a6852548059b1db49a1319d06d499d546c3fa2237cf9eee9c43c8abb025c2","assets/assets/fonts/BeVietnamPro-Bold.ttf":"7f738fe5c43c8872807b20e2d30d42163618de8a4daf7f48a939adac32c16847","assets/assets/fonts/BeVietnamPro-ExtraBold.ttf":"44dbfa01553d227bec76ba6446c5618870a76a4a3297f41630dde859d0650d02","assets/assets/fonts/BeVietnamPro-Medium.ttf":"b60832bfa0fcd015158112c64d7e3fdad3b0c6287d1823f85a3103636e845268","assets/assets/fonts/BeVietnamPro-Regular.ttf":"cd1ef6e9d7db28ad5cdb88a65ccbe693870e60d340b791f349d248342b4fe4c3","assets/assets/fonts/BeVietnamPro-SemiBold.ttf":"bd8e27eb02720b9d91e59e4f10a90878643219f25ce6a8d9a4f06a8a88d3bb71","assets/assets/images/logo.webp":"ee965b164377b2a0a6164ca9eb1ac1b9adbf592b66a9c35c7b829a45b1ad8334","assets/assets/ranks/awakening.png":"dedae2e0203fd9d85e3074d48ffb4bdcb069162e4eee1c54b46ce6cdf8267fa5","assets/assets/ranks/blossom.png":"5b51d232f196d721c8ac94c7a48e2b6dddc652e20b535780340611ee20440aee","assets/assets/ranks/grandmaster.png":"0ca14648ad0b62631c16258bdc852c21aeaf4d6135e9eb4e1ec3e91c4f64136b","assets/assets/ranks/initiate.png":"6ce04fff7781a5f39ae4e2456899bc2ee47a9d7a51f475abf7e0ba32a7b7fe0e","assets/assets/ranks/kanaScholar.png":"48ad959dc413a7712f659003eba1d194c6e43ecb3207ddb643baee90c7a17cf9","assets/assets/ranks/legend.png":"57cf1c17cdf08c55d15210353b57bad659b9162b4e59fa929df960a47559ffcd","assets/assets/ranks/linguist.png":"e67e27627beb72f7d0fddf1c23d619fae233c3783d382d28c67a953517cabd6a","assets/assets/ranks/spirit.png":"cdc0c176e0a12688e4cbe58f6565680eba81f04bee1d290368af894d8b569c06","assets/assets/ranks/summit.png":"94d2c9d6edf3a0db7f8e621bc1166d15bf196410c48aef090ec3a45b38e9a346","assets/assets/vocab/cloze_guess.json.gz":"5f960e2cbc31bce0906374f2f34f1f52d7da0a328d1bd890f6c7d00d0042d4bc","assets/assets/vocab/vocab_bank.json.gz":"3069bb6d59b90f358c5135fac089073c07add0ffb72d5cd2da1066f4fb567845","assets/fonts/MaterialIcons-Regular.otf":"a2bf8fd8e22090af8bd5a0c516390cc17879c8d4f0aeace6a4acebb94fb87154","assets/shaders/ink_sparkle.frag":"2dca5ab93d4ec29e963f996f3916320ba60825e9537dfb149a68008c7a16b026","assets/shaders/stretch_effect.frag":"ab412f07a5b9b50b67a885b24dbe16929738ae28630407d6490c924caf0a3220","favicon.png":"d859686a5328becf2009adcd2fb8cbb42893574b5117aae9528bb765f33e9542","flutter_bootstrap.js":"5c370e6072dba0ec709bd275a88f9025ce0580f07520ef0fae4cd098980d2d53","icons/Icon-192.png":"e5f611b627a55c6442afebf981d53300032bea8780dec47d124006a311c76bb1","icons/Icon-512.png":"f030fc40775fa2324939db5a69596abcfa74055d7a706cbd713b1c436981665c","icons/Icon-maskable-192.png":"dfc7b652c8438f2b6084d10e3c081482428b1e3e641bb1c420c397a048c1ebb1","icons/Icon-maskable-512.png":"edbeb4e1310a734e27d2dedf52d47a9e3fc64ecc8501e22c61be6937d8caac87","icons/apple-touch-icon.png":"aaff9684a6b16282f723017b22dd1f19ee284aca5a1e17f4275eabfb4a8a8d5c","index.html":"a0ee899bb922859401fe2d4d2fbd9a0b5921d4539d576fbd33b05f142672598f","main.dart.js":"bd1edb1fe8e3af6a2c527dd5262be968a0fec2829dc6491a1430c59846b50779","manifest.json":"6c5368d60083e88eb7587f19963a9b179bba3f1feb07740430a55cfadfd70fb4"};
// Các file cần để mở trang: tải đủ và đúng hết thì bản mới mới được dùng.
const CORE = ["assets/AssetManifest.bin","assets/AssetManifest.bin.json","assets/FontManifest.json","assets/assets/fonts/Baloo2.ttf","assets/assets/fonts/BeVietnamPro-Bold.ttf","assets/assets/fonts/BeVietnamPro-ExtraBold.ttf","assets/assets/fonts/BeVietnamPro-Medium.ttf","assets/assets/fonts/BeVietnamPro-Regular.ttf","assets/assets/fonts/BeVietnamPro-SemiBold.ttf","assets/assets/images/logo.webp","assets/assets/vocab/cloze_guess.json.gz","assets/assets/vocab/vocab_bank.json.gz","assets/fonts/MaterialIcons-Regular.otf","assets/shaders/ink_sparkle.frag","assets/shaders/stretch_effect.frag","flutter_bootstrap.js","index.html","main.dart.js"];

const BASE = new URL('./', self.location.href);
const LIST = new URL('__files.json', BASE).href;
const keyOf = (path) => new URL(path, BASE).href;

async function sha256(buffer) {
  const d = new Uint8Array(await crypto.subtle.digest('SHA-256', buffer));
  return Array.from(d, (b) => b.toString(16).padStart(2, '0')).join('');
}

/// Chỉ cất khi nội dung đúng bản này. GitHub có thể trả file cũ thêm vài phút
/// sau khi đưa bản mới lên; cất nhầm thì trang sẽ lẫn hai bản.
async function store(cache, path, response) {
  if (!response.ok) return false;
  const body = await response.arrayBuffer();
  if ((await sha256(body)) !== FILES[path]) return false;
  const type = response.headers.get('Content-Type') || 'application/octet-stream';
  await cache.put(keyOf(path), new Response(body, { headers: { 'Content-Type': type } }));
  return true;
}

async function download(cache, path) {
  if (await cache.match(keyOf(path))) return;
  const url = path === 'index.html' ? BASE.href : keyOf(path);
  // Trang vừa tải xong file này: dùng lại, khỏi tải lần nữa.
  if (await store(cache, path, await fetch(url, { cache: 'force-cache' }))) return;
  if (await store(cache, path, await fetch(url + '?v=' + FILES[path], { cache: 'no-store' }))) return;
  throw new Error('Chưa có bản mới của ' + path);
}

/// File không đổi so với bản trước thì chép sang, không tải lại.
async function copyUnchanged(cache) {
  for (const name of await caches.keys()) {
    if (!name.startsWith(PREFIX) || name === CACHE) continue;
    const old = await caches.open(name);
    const list = await old.match(LIST);
    if (!list) continue;
    const files = await list.json();
    for (const path of Object.keys(FILES)) {
      if (files[path] !== FILES[path] || (await cache.match(keyOf(path)))) continue;
      const hit = await old.match(keyOf(path));
      if (hit) await cache.put(keyOf(path), hit);
    }
  }
}

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.put(LIST, new Response(JSON.stringify(FILES)));
    await copyUnchanged(cache);
    // File nào tải được thì giữ lại; còn thiếu thì lần mở sau tải tiếp.
    const results = await Promise.allSettled(CORE.map((path) => download(cache, path)));
    const failed = results.find((r) => r.status === 'rejected');
    if (failed) throw failed.reason;
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) {
      if (name.startsWith(PREFIX) && name !== CACHE) await caches.delete(name);
    }
    await self.clients.claim();
  })());
});

// Trang báo đã mở xong: lúc này đổi sang bản mới không làm lẫn file.
self.addEventListener('message', (event) => {
  if (event.data === 'activate') self.skipWaiting();
});

async function serve(event, path) {
  let cache = null;
  try {
    cache = await caches.open(CACHE);
    const hit = await cache.match(keyOf(path));
    if (hit) return hit;
  } catch (_) {
    // Kho lưu hỏng hoặc bị xóa: lấy từ mạng như bình thường.
  }
  const response = await fetch(event.request);
  if (cache && response.ok) {
    event.waitUntil(store(cache, path, response.clone()).catch(() => {}));
  }
  return response;
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET' || request.headers.has('range')) return;
  const url = new URL(request.url);
  if (url.origin !== BASE.origin || !url.pathname.startsWith(BASE.pathname)) return;
  const path = url.pathname.slice(BASE.pathname.length) || 'index.html';
  if (!Object.prototype.hasOwnProperty.call(FILES, path)) return;
  event.respondWith(serve(event, path));
});
