// storage.js —— 负责读写浏览器的 localStorage（用户数据保存在这里）
// 其他文件不直接碰 localStorage，都通过 Store 来读写。

const Store = {
  // 所有 key 的统一前缀，避免和别的网页数据混在一起
  PREFIX: "cet4_",

  // 读取一项数据；没有存过或数据损坏时，返回 defaultValue
  read(name, defaultValue) {
    try {
      const text = localStorage.getItem(this.PREFIX + name);
      return text === null ? defaultValue : JSON.parse(text);
    } catch (error) {
      console.warn("读取数据失败：" + name, error);
      return defaultValue;
    }
  },

  // 保存一项数据；成功返回 true，失败（例如空间已满）返回 false
  write(name, value) {
    try {
      localStorage.setItem(this.PREFIX + name, JSON.stringify(value));
      return true;
    } catch (error) {
      console.warn("保存数据失败：" + name, error);
      return false;
    }
  },

  // ---------- 标记 ----------
  // 格式：{ "abandon": true }

  // 读取所有标记
  getMarks() {
    return this.read("marks", {});
  },

  // 标记或取消标记一个单词；marked 为 true 是标记，false 是取消
  setMark(id, marked) {
    const marks = this.getMarks();
    if (marked) marks[id] = true;
    else delete marks[id];
    this.write("marks", marks);
  },

  // 清空全部标记
  clearMarks() {
    this.write("marks", {});
  },

  // ---------- 背诵进度 ----------
  // 格式：{ "normal": { "1": ["abandon"] }, "zh-en-normal": { "marked": ["ability"] } }
  // 第一层是进度的种类（见 Cards.getProgressKey），第二层是 List 号或 "marked"（标记词）

  // 读取本轮已背完的单词 id
  getProgress(key, range) {
    const progress = this.read("progress", {});
    return (progress[key] && progress[key][range]) || [];
  },

  // 保存进度；传空数组就是清零
  saveProgress(key, range, ids) {
    const progress = this.read("progress", {});
    if (!progress[key]) progress[key] = {};
    progress[key][range] = ids;
    this.write("progress", progress);
  },

  // ---------- 答错次数 ----------
  // 格式：{ "abandon": 2 }。这是累计次数，从错题集移出单词后也不会清掉

  // 读取所有单词的答错次数
  // 做 M2 之前只有错题集，没有单独记答错次数，所以没有记录时先用错题集里的次数
  getWrongCounts() {
    return this.read("wrong", null) || this.getMistakes();
  },

  // 答错一次：次数加 1
  addWrong(id) {
    const counts = this.getWrongCounts();
    counts[id] = (counts[id] || 0) + 1;
    this.write("wrong", counts);
  },

  // ---------- 错题集 ----------
  // 格式：{ "abandon": 2 }，数字是拼错的次数

  // 读取错题集
  getMistakes() {
    return this.read("mistakes", {});
  },

  // 拼错一次：放进错题集，次数加 1
  addMistake(id) {
    const mistakes = this.getMistakes();
    mistakes[id] = (mistakes[id] || 0) + 1;
    this.write("mistakes", mistakes);
  },

  // 从错题集移出一个单词
  removeMistake(id) {
    // 先把答错次数单独存好，免得跟着错题一起丢掉（原因见 getWrongCounts）
    this.write("wrong", this.getWrongCounts());

    const mistakes = this.getMistakes();
    delete mistakes[id];
    this.write("mistakes", mistakes);
  },

  // ---------- 设置 ----------
  // 格式：{ "rate": 1 }，rate 是发音语速，1 是正常速度

  // 读取设置；没有设置过的项目用默认值
  getSettings() {
    return { rate: 1, ...this.read("settings", {}) };
  },

  // 保存设置
  saveSettings(settings) {
    this.write("settings", settings);
  },

  // ---------- 备份 ----------
  // 备份的格式：{ "cet4_marks": {...}, "cet4_progress": {...}, ... }

  // 取出所有以 cet4_ 开头的数据
  exportAll() {
    const data = {};
    for (const key of Object.keys(localStorage)) {
      if (key.startsWith(this.PREFIX)) data[key] = this.read(key.slice(this.PREFIX.length), {});
    }
    return data;
  },

  // 检查一份备份能不能用，避免导入别的文件后网页出错
  isValidBackup(backup) {
    const isObject = value => value !== null && typeof value === "object" && !Array.isArray(value);
    if (!isObject(backup)) return false;

    const keys = Object.keys(backup);
    const progress = backup[this.PREFIX + "progress"] || {};
    const settings = backup[this.PREFIX + "settings"] || {};
    return keys.length > 0 &&
      keys.every(key => key.startsWith(this.PREFIX) && isObject(backup[key])) &&
      Object.values(progress).every(ranges => isObject(ranges) && Object.values(ranges).every(Array.isArray)) &&
      (settings.rate === undefined || typeof settings.rate === "number");
  },

  // 用备份替换现在的数据；中途失败就换回原来的数据，返回 false
  importAll(backup) {
    const old = this.exportAll();
    if (this.replaceAll(backup)) return true;
    this.replaceAll(old);
    return false;
  },

  // 清空现在的数据，再写入 data 里的全部数据；全部写成功才返回 true
  replaceAll(data) {
    this.clearAll();
    return Object.keys(data).every(key => this.write(key.slice(this.PREFIX.length), data[key]));
  },

  // 删除所有以 cet4_ 开头的数据
  clearAll() {
    for (const key of Object.keys(localStorage)) {
      if (key.startsWith(this.PREFIX)) localStorage.removeItem(key);
    }
  }
};
