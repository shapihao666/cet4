// app.js —— 负责首页、页面切换和键盘快捷键，也是整个网页的启动入口
// 设置页在 settings.js。

const App = {
  currentPage: "loading",

  // 启动网页
  init() {
    // 单词没下载成功时，停在“正在下载”这一页，说明怎么办
    if (WordBank.getTotal() === 0) {
      document.getElementById("loading-note").textContent = "单词没有下载成功，请在网络好的时候重新打开。";
      return;
    }

    this.createListOptions();
    this.showPage("home");
    Cards.init();
    Marks.init();
    Quiz.init();
    Settings.init();
    Offline.init();

    // 首页的任何选择变了，都重新显示一次
    document.getElementById("page-home").addEventListener("input", () => this.renderHome());
    document.getElementById("btn-start").addEventListener("click", () => this.startStudy());
    document.getElementById("btn-again").addEventListener("click", () => this.startStudy());

    document.getElementById("btn-marks").addEventListener("click", () => this.showPage("marks"));
    document.getElementById("btn-mistakes").addEventListener("click", () => this.showPage("mistakes"));
    document.getElementById("btn-settings").addEventListener("click", () => this.showPage("settings"));
    for (const id of ["btn-home", "btn-quiz-home", "btn-marks-home", "btn-mistakes-home", "btn-settings-home"]) {
      document.getElementById(id).addEventListener("click", () => this.showPage("home"));
    }
    document.addEventListener("keydown", event => this.handleKey(event));

    // 点 ★、🔊、“显示翻译”这些小按钮（带 keep-focus）时，不让它们抢走焦点
    // 这样接着按空格还是操作卡片，拼写到一半也能接着打字
    document.addEventListener("mousedown", event => {
      if (event.target.closest(".keep-focus")) event.preventDefault();
    });

    // iPhone 的 Safari 要监听了触摸，按钮“按下去”的样式（:active）才会出现
    document.addEventListener("touchstart", () => {}, { passive: true });
  },

  // 切换页面：只显示 id 为 "page-名字" 的那一个，其余的藏起来
  showPage(name) {
    if (name === "home") this.renderHome();
    if (name === "marks") Marks.render();
    if (name === "mistakes") Mistakes.render();
    if (name === "settings") Settings.render();
    Speech.stop();

    for (const page of document.querySelectorAll(".page")) {
      page.hidden = page.id !== "page-" + name;
    }
    this.currentPage = name;
    window.scrollTo(0, 0);
  },

  // ---------- 首页 ----------

  // 生成 20 个 List 的选项，默认选第 1 个；没有单词的 List 不能选
  createListOptions() {
    const container = document.getElementById("list-options");
    for (let number = 1; number <= WordBank.LIST_COUNT; number++) {
      const radio = document.createElement("input");
      radio.type = "radio";
      radio.name = "range";
      radio.value = number;
      radio.checked = number === 1;
      radio.disabled = WordBank.getList(number).length === 0;
      radio.autocomplete = "off";

      const progress = document.createElement("small");
      progress.id = "range-progress-" + number;

      // 格子里只显示数字，“List ”藏起来，留给读屏软件读
      const prefix = document.createElement("span");
      prefix.className = "list-prefix";
      prefix.textContent = "List ";
      const name = document.createElement("span");
      name.className = "list-name";
      name.append(prefix, String(number));

      const text = document.createElement("span");
      text.append(name, progress);

      const label = document.createElement("label");
      label.className = "choice";
      label.append(radio, text);
      container.appendChild(label);
    }
  },

  // 更新首页：词数统计、错题数、每个范围的进度，以及哪些选项要显示
  renderHome() {
    const markedCount = WordBank.getMarked().length;
    document.getElementById("total-count").textContent = WordBank.getTotal();
    document.getElementById("marked-count").textContent = markedCount;
    document.getElementById("mistake-count").textContent = Mistakes.getAll().length;

    const options = this.getOptions();
    const isQuiz = options.mode === "quiz";
    document.getElementById("quiz-panel").hidden = !isQuiz;
    document.getElementById("level-panel").hidden = options.mode !== "spell"; // 只有拼写才分对错
    document.getElementById("order-panel").hidden = isQuiz; // 测验总是随机出题
    document.getElementById("marked-label").textContent = isQuiz ? "全部标记词" : "只学标记词";
    document.getElementById("btn-start").textContent = isQuiz ? "开始测验" : "开始学习";

    for (let number = 1; number <= WordBank.LIST_COUNT; number++) {
      this.renderProgress(options, String(number));
    }
    this.renderProgress(options, "marked");
    if (markedCount === 0) this.showProgress("marked", "还没有标记的单词");
    this.renderCover(options.range);
    this.showMessage("");
  },

  // 更新封面：选中的是哪一叠（List 几，或者标记词）、卡片类型、背了多少
  renderCover(range) {
    const isMarked = range === "marked";
    document.getElementById("cover").classList.toggle("is-marked", isMarked); // 标记词的封面显示 ★
    document.getElementById("cover-kind").textContent = isMarked ? "标记词" : "List";
    document.getElementById("cover-number").textContent = isMarked ? "" : range;
    document.getElementById("cover-mode").textContent = document.querySelector('input[name="mode"]:checked + span b').textContent;

    // 进度的文字和进度条，跟选中的那一格一样
    const from = document.getElementById("range-progress-" + range);
    const progress = document.getElementById("cover-progress");
    progress.textContent = from.textContent;
    progress.classList.toggle("progress-bar", from.classList.contains("progress-bar"));
    progress.style.setProperty("--done", from.style.getPropertyValue("--done"));
  },

  // 显示一个范围的情况：背单词时是“已背 3/15”和进度条，测验时是“标记 2 个”
  renderProgress(options, range) {
    const total = WordBank.getRange(range).length;
    if (total === 0 && range !== "marked") {
      this.showProgress(range, "还没导入");
      return;
    }
    if (options.mode === "quiz") {
      this.showProgress(range, "标记 " + WordBank.getMarkedIn(range).length + " 个");
      return;
    }
    const done = Cards.getSavedDone({ ...options, range }).length;
    this.showProgress(range, "已背 " + done + "/" + total, done / Math.max(total, 1));
  },

  // 写上一个范围的说明文字；传了 ratio（0 到 1，背完的比例）就再画一条进度条
  showProgress(range, text, ratio) {
    const label = document.getElementById("range-progress-" + range);
    label.textContent = text;
    const hasBar = ratio !== undefined;
    label.classList.toggle("progress-bar", hasBar);
    if (hasBar) label.style.setProperty("--done", ratio); // 样式表用 --done 算出进度条的长度
  },

  // 读取一组单选框当前选中的值，name 是这组单选框的名字
  getChoice(name) {
    return document.querySelector('input[name="' + name + '"]:checked').value;
  },

  // 把首页的所有选择整理成一个对象，各项含义见 cards.js 的 options
  getOptions() {
    return {
      range: this.getChoice("range"),
      mode: this.getChoice("mode"),
      level: this.getChoice("level"),
      random: this.getChoice("order") === "random"
    };
  },

  // 在首页显示提示文字；传空字符串就是隐藏。空格换成不能换行的空格，要换行时就只在标点后面换
  showMessage(text) {
    const message = document.getElementById("home-message");
    message.textContent = text.replace(/ /g, "\u00a0");
    message.hidden = text === "";
  },

  // 点“开始学习”或“再背一轮”：按首页的选择进入卡片页或测验页
  startStudy() {
    const options = this.getOptions();
    if (options.mode === "quiz") {
      this.startQuiz(options.range);
      return;
    }
    if (WordBank.getRange(options.range).length === 0) {
      this.showPage("home");
      this.showMessage(options.range === "marked"
        ? "还没有标记的单词。请先选一个 List 背单词，点卡片右上角的 ★ 标记。"
        : "词库是空的，请检查 data/words.js 文件。");
      return;
    }
    this.showPage("cards");
    Cards.start(options);
  },

  // 检查测验设置，没问题就进入测验页
  startQuiz(range) {
    const words = WordBank.getMarkedIn(range);
    const types = Array.from(document.querySelectorAll('input[name="quiz-type"]:checked'), box => box.value);
    const count = Number(document.getElementById("quiz-count").value);

    if (WordBank.getMarked().length === 0) {
      this.showMessage("还没有标记的单词。请先选一种卡片背单词，点卡片右上角的 ★ 标记。");
    } else if (words.length === 0) {
      this.showMessage("List " + range + " 里没有标记的单词，请换一个 List，或选“全部标记词”。");
    } else if (types.length === 0) {
      this.showMessage("请至少选择一种题型。");
    } else if (!Number.isInteger(count) || count < 1) {
      this.showMessage("题数请填 1 或更大的整数。");
    } else {
      this.showPage("quiz");
      Quiz.start(words, types, count);
    }
  },

  // ---------- 键盘快捷键 ----------

  // 卡片页：空格或回车 = 下一步，← = 上一张，→ = 下一张，M = 标记
  // 测验页：答完以后，空格或回车 = 下一题
  handleKey(event) {
    if (this.currentPage !== "cards" && this.currentPage !== "quiz") return;
    // 同时按着 Ctrl / Alt 等键时不处理，以免影响浏览器自己的快捷键
    if (event.ctrlKey || event.altKey || event.metaKey) return;
    // 正在输入框里打字时，按键留给输入框用
    if (event.target.closest("input")) return;

    if (event.key === " " || event.key === "Enter") {
      // 焦点在按钮上时，由按钮自己响应
      if (event.target.closest("button, summary")) return;
      event.preventDefault(); // 阻止空格键滚动页面
      if (event.repeat) return; // 按住不放只算一次
      if (this.currentPage === "quiz") Quiz.next();
      else Cards.advance();
      return;
    }

    if (this.currentPage !== "cards") return;
    if (event.key === "ArrowLeft") Cards.prev();
    else if (event.key === "ArrowRight") Cards.next();
    else if (event.key.toLowerCase() === "m" && !event.repeat) Cards.toggleMark();
  }
};

App.init();
