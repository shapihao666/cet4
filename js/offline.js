// offline.js —— 负责离线功能的启动，以及 iPhone 上的提示
// 真正存文件的是根目录的 sw.js，这里只启动它，并在首页显示有没有存好。
// 双击 index.html 打开时，文件本来就在电脑里，所以不用启动。

const Offline = {
  // 网站打开时执行一次
  init() {
    this.showInstallHint();
    this.protectData();
    if (location.protocol !== "https:" || !("serviceWorker" in navigator)) return;

    this.showStatus("正在把网站存到这台设备……");
    // 等网页自己用的文件（包括例句）都下载完，再开始存，免得两边抢网速
    new Promise(resolve => window.addEventListener("load", resolve))
      .then(() => navigator.serviceWorker.register("sw.js"))
      .then(registration => this.waitUntilSaved(registration))
      .catch(() => false)
      .then(saved => this.showStatus(saved
        ? "✓ 网站已存到这台设备，没有网络也能用"
        : "网站还没有存好，请在网络好的时候重新打开一次"));
  },

  // 等网站存好。成功返回 true；中途断网等原因没存完，返回 false
  waitUntilSaved(registration) {
    if (registration.active) return Promise.resolve(true); // 以前已经存好了

    const worker = registration.installing || registration.waiting;
    return new Promise(resolve => {
      worker.addEventListener("statechange", () => {
        if (worker.state === "activated") resolve(true);
        if (worker.state === "redundant") resolve(false);
      });
    });
  },

  // 在首页底部显示离线功能的状态
  showStatus(text) {
    const status = document.getElementById("offline-status");
    status.textContent = text;
    status.hidden = false;
  },

  // 在 iPhone 的 Safari 里打开时，提示先添加到主屏幕
  // navigator.standalone 是苹果手机才有的：false 表示在 Safari 里，true 表示从主屏幕打开
  showInstallHint() {
    document.getElementById("install-hint").hidden = navigator.standalone !== false;
  },

  // 从主屏幕打开时，请系统不要自动清理背诵进度
  protectData() {
    if (navigator.standalone !== true || !navigator.storage || !navigator.storage.persist) return;
    navigator.storage.persist().catch(() => {}); // 系统不答应也不影响使用
  }
};
