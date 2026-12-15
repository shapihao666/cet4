// settings.js —— 负责设置页：发音语速、导出/导入备份、重置数据

const Settings = {
  // 绑定设置页的按钮，网页打开时只执行一次
  init() {
    document.getElementById("rate").addEventListener("input", event => {
      this.changeRate(Number(event.target.value));
    });
    document.getElementById("btn-try-rate").addEventListener("click", () => {
      Speech.speak("Practice makes perfect.");
    });

    const fileInput = document.getElementById("import-file");
    document.getElementById("btn-export").addEventListener("click", () => this.exportBackup());
    document.getElementById("btn-import").addEventListener("click", () => fileInput.click());
    fileInput.addEventListener("change", async () => {
      if (fileInput.files.length > 0) await this.importBackup(fileInput.files[0]);
      fileInput.value = ""; // 清空选择，这样下次还能选同一个文件
    });
    document.getElementById("btn-reset").addEventListener("click", () => this.resetAll());
  },

  // 打开设置页时，显示现在的语速，清掉上次的提示
  render() {
    this.renderRate();
    this.showMessage("");
  },

  // ---------- 语速 ----------

  // 让滑块和文字显示保存的语速
  renderRate() {
    const rate = Store.getSettings().rate;
    document.getElementById("rate").value = rate;
    document.getElementById("rate-text").textContent = rate.toFixed(1) + " 倍";
  },

  // 拖动滑块：立即保存新的语速
  changeRate(rate) {
    Store.saveSettings({ ...Store.getSettings(), rate: rate });
    this.renderRate();
  },

  // ---------- 备份 ----------

  // 导出备份：把所有数据存成一个 JSON 文件
  exportBackup() {
    const data = Store.exportAll();
    if (Object.keys(data).length === 0) {
      this.showMessage("还没有可以备份的数据。");
      return;
    }

    const name = "四级单词卡备份-" + this.getToday() + ".json";
    const file = new File([JSON.stringify(data, null, 2)], name, { type: "application/json" });
    if (this.canShare(file)) this.shareFile(file);
    else this.downloadFile(file);
  },

  // 今天的日期，例如 "2026-12-12"
  getToday() {
    const now = new Date();
    const twoDigits = number => String(number).padStart(2, "0");
    return now.getFullYear() + "-" + twoDigits(now.getMonth() + 1) + "-" + twoDigits(now.getDate());
  },

  // 要不要用系统的共享菜单导出：只在 iPhone / iPad 上用
  // 因为从主屏幕打开网站时，iPhone 不一定能直接下载文件
  canShare(file) {
    const isApplePhone = navigator.standalone !== undefined;
    return Boolean(isApplePhone && navigator.canShare && navigator.canShare({ files: [file] }));
  },

  // 打开共享菜单，可以存到“文件”，也可以发到电脑
  async shareFile(file) {
    try {
      await navigator.share({ files: [file] });
      this.showMessage("备份已导出。");
    } catch (error) {
      // 用户自己关掉了共享菜单，或者连点了两下、菜单已经开着：什么都不用做
      if (error.name === "AbortError" || error.name === "InvalidStateError") return;
      this.downloadFile(file);
    }
  },

  // 直接下载文件
  downloadFile(file) {
    const link = document.createElement("a");
    link.href = URL.createObjectURL(file);
    link.download = file.name;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 60000); // 等下载完再释放内存
    this.showMessage("备份已导出：" + file.name);
  },

  // 导入备份：先检查文件、再确认，最后用备份替换现在的数据
  async importBackup(file) {
    let backup = null;
    try {
      backup = JSON.parse(await file.text());
    } catch (error) {
      // 读不懂这个文件，下面会提示
    }
    if (!Store.isValidBackup(backup)) {
      this.showMessage("这个文件不是四级单词卡的备份，没有导入。");
      return;
    }
    if (!confirm("导入后，这台设备上现在的背诵进度、标记、错题集和设置，都会换成备份里的。确定导入吗？")) return;

    const success = Store.importAll(backup);
    this.renderRate();
    this.showMessage(success ? "导入成功。" : "导入失败，原来的数据没有变。");
  },

  // ---------- 重置 ----------

  // 清空全部数据，清空前先确认
  resetAll() {
    if (!confirm("确定要清空这台设备上的背诵进度、标记、错题集和设置吗？清空后不能恢复。")) return;
    Store.clearAll();
    this.renderRate();
    this.showMessage("全部数据已清空。");
  },

  // 显示备份和重置的结果；传空字符串就是隐藏
  showMessage(text) {
    const message = document.getElementById("settings-message");
    message.textContent = text;
    message.hidden = text === "";
  }
};
