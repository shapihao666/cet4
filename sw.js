// sw.js —— 离线功能（浏览器把这种文件叫 Service Worker）
// 第一次联网打开网站时，把整个网站存进手机；以后每次都直接用存好的这一份。
// 所以没有网络，或者所在的地方连不上这个网站，都照样能用。
// 它由 js/offline.js 启动，只在网上（https）起作用。

// 版本号。每次发布到网上时会自动换成新的，不用手动改。
// 手机发现版本号变了，就会在后台重新下载整个网站，下次打开就是新版。
const VERSION = "dev";
const CACHE_NAME = "cet4-" + VERSION;

// 安装：下载整个网站。有一个文件没下载成功就算失败，手机继续用旧版本
self.addEventListener("install", event => {
  event.waitUntil(saveSite().then(() => self.skipWaiting()));
});

// 启用新版本：删掉旧版本的文件。背诵进度存在别的地方，不受影响
self.addEventListener("activate", event => {
  event.waitUntil(deleteOldVersions().then(() => self.clients.claim()));
});

// 网页需要某个文件时：先用存好的，没有存过才上网下载
self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  event.respondWith(findSaved(event.request).then(saved => saved || fetch(event.request)));
});

// 下载首页，再从首页里找出用到的所有文件，全部存起来
// 这样以后增加新的 js 文件时，只要写进 index.html 就会自动存，不用改这里
async function saveSite() {
  const page = await download("./");
  const html = await page.clone().text();
  const matches = html.matchAll(/(?:src|href)="([^"#:]+)"/g);
  const files = Array.from(new Set(Array.from(matches, match => match[1])));

  // 有文件没下载成功时，也先把其他的都存完再算失败，这样下次只需要下载剩下的
  const cache = await caches.open(CACHE_NAME);
  const results = await Promise.allSettled(files.map(file => saveFile(cache, file)));
  const failed = results.find(result => result.status === "rejected");
  if (failed) throw failed.reason;
  await cache.put("./", page);
}

// 下载一个文件，马上存好。网络不好、存到一半断了也没关系：下次已经存好的就跳过，接着存剩下的
async function saveFile(cache, file) {
  if (await cache.match(file)) return;
  await cache.put(file, await download(file));
}

// 下载一个文件。网址后面加上版本号，避免拿到网络中途缓存的旧文件
async function download(file) {
  const response = await fetch(file + "?v=" + VERSION, { cache: "no-cache" });
  if (!response.ok) throw new Error("下载失败：" + file);
  return response;
}

// 在存好的文件里找。打开网页本身时，不管网址后面带了什么，都用存好的首页
async function findSaved(request) {
  const cache = await caches.open(CACHE_NAME);
  return cache.match(request.mode === "navigate" ? "./" : request);
}

// 删掉除当前版本以外的所有旧版本
async function deleteOldVersions() {
  const names = await caches.keys();
  await Promise.all(names.filter(name => name !== CACHE_NAME).map(name => caches.delete(name)));
}
