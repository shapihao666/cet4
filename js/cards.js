// cards.js —— 负责卡片学习页
// 每张卡片分几步（step）走：
//   "word"    只看英文单词
//   "meaning" 看单词和释义
//   "recall"  只看中文释义，回想英文
//   "spell"   藏起英文，看着释义拼写
//   "result"  显示英文单词；如果刚拼写过，还显示对错
//   "finish"  这个范围的单词全部背完了
// 英→中：            word → meaning → spell → result
// 中→英：            recall → result
// 中→英（拼写模式）：spell → result
// 例句和发音在 M4 加。

const Cards = {
  // 这次学习的选择，由首页传进来：
  //   range    学习范围：List 号，或者 "marked"（标记词）
  //   mode     卡片类型：en-zh 英→中，zh-en 中→英
  //   spelling 要不要拼写（英→中一定要拼写）
  //   level    背诵模式：normal 普通，strict 严格
  //   random   是否乱序
  options: null,
  words: [],            // 这个范围的全部单词
  doneIds: new Set(),   // 本轮已背完的单词 id
  queue: [],            // 这次要过的卡片，按出现顺序排
  index: 0,             // 现在是 queue 里的第几张（从 0 开始数）
  furthest: 0,          // 最远到过第几张，用来判断回看时能不能往后翻
  step: "finish",       // 当前卡片进行到哪一步

  // 绑定卡片页的按钮，网页打开时只执行一次
  init() {
    document.getElementById("card").addEventListener("click", () => {
      // 拼写时点卡片不揭晓答案，只让光标回到输入框
      if (this.step === "spell") document.getElementById("spell-input").focus();
      else this.reveal();
    });

    const markButton = document.getElementById("btn-mark");
    markButton.addEventListener("click", event => {
      event.stopPropagation(); // 只标记，不算点击卡片
      this.toggleMark();
    });
    // 用鼠标点 ★ 时不抢走焦点，这样拼写到一半也能接着打字
    markButton.addEventListener("mousedown", event => event.preventDefault());

    document.getElementById("btn-spell").addEventListener("click", () => this.startSpelling());
    document.getElementById("spell-form").addEventListener("submit", event => {
      event.preventDefault(); // 阻止表单刷新网页
      this.checkSpelling();
    });
    document.getElementById("btn-prev").addEventListener("click", () => this.prev());
    document.getElementById("btn-next").addEventListener("click", () => this.next());
  },

  // 开始学习：读出上次的进度，只背本轮还没背完的词
  start(options) {
    this.options = options;
    this.words = WordBank.getRange(options.range);
    this.doneIds = new Set(this.getSavedDone(options));
    this.queue = this.getRemaining();
    this.index = 0;
    this.furthest = 0;
    this.renderDone();
    this.render();
  },

  // 进度按“卡片类型 + 背诵模式”分开存，这里算出用哪一份
  getProgressKey(options) {
    return options.mode === "zh-en" ? "zh-en-" + options.level : options.level;
  },

  // 读取这个范围本轮已背完的单词 id
  // 换过词库或改过标记后，旧进度可能对不上：不在范围里的词不算；如果正好全背完了，就当作新的一轮
  getSavedDone(options) {
    const words = WordBank.getRange(options.range);
    const saved = new Set(Store.getProgress(this.getProgressKey(options), options.range));
    const ids = words.map(word => word.id).filter(id => saved.has(id));
    return ids.length === words.length ? [] : ids;
  },

  // 本轮还没背完的单词
  getRemaining() {
    const remaining = this.words.filter(word => !this.doneIds.has(word.id));
    return this.options.random ? WordBank.shuffle(remaining) : remaining;
  },

  // ---------- 显示 ----------

  // 换一张新卡片，从第一步开始。每次只画一张，所以词库再大也不会卡
  render() {
    const word = this.queue[this.index];
    document.getElementById("card-word").textContent = word.word;
    document.getElementById("card-phonetic").textContent = word.phonetic;
    document.getElementById("card-senses").replaceChildren(...word.senses.map(this.createSense));
    document.getElementById("spell-input").value = "";
    this.renderMark();
    this.setStep(this.getFirstStep());
  },

  // 每种卡片的第一步不一样
  getFirstStep() {
    if (this.options.mode === "en-zh") return "word";
    return this.options.spelling ? "spell" : "recall";
  },

  // 切换步骤：决定这一步哪些内容显示、哪些藏起来
  setStep(step) {
    this.step = step;
    const show = (id, visible) => { document.getElementById(id).hidden = !visible; };

    show("card", step !== "finish");
    show("card-nav", step !== "finish");
    show("round-done", step === "finish");

    const hideEnglish = step === "recall" || step === "spell";
    show("card-word", !hideEnglish);
    show("card-phonetic", !hideEnglish);
    show("card-hint", step === "word" || step === "recall");
    document.getElementById("card-hint-target").textContent = step === "recall" ? "英文" : "释义";
    show("card-senses", step !== "word");
    show("btn-spell", step === "meaning");
    show("spell-form", step === "spell");
    show("spell-result", step === "spell" || step === "result");

    // 英文藏起来时，“已背完”里如果有这个词也要藏，避免看到答案
    const current = this.queue[this.index].word;
    for (const item of document.getElementById("done-list").children) {
      item.hidden = hideEnglish && item.textContent === current;
    }

    this.showResult("", "");
    document.getElementById("btn-prev").disabled = this.index === 0;
    document.getElementById("btn-next").disabled = !this.canNext();

    // 让刚点过的按钮失去焦点，这样接着按空格或回车就是操作卡片
    if (document.activeElement) document.activeElement.blur();
    if (step === "spell") document.getElementById("spell-input").focus();
  },

  // 生成一条义项：词性 + 中文释义
  createSense(sense) {
    const item = document.createElement("li");

    const pos = document.createElement("span");
    pos.className = "sense-pos";
    pos.textContent = sense.pos;

    const zh = document.createElement("span");
    zh.textContent = sense.zh;

    item.append(pos, zh);
    return item;
  },

  // 学习范围的名字，例如 "List 3"
  getRangeName() {
    return this.options.range === "marked" ? "标记词" : "List " + this.options.range;
  },

  // 显示本轮进度和已背完的单词
  renderDone() {
    const doneWords = this.words.filter(word => this.doneIds.has(word.id));
    document.getElementById("card-progress").textContent =
      this.getRangeName() + " · 已背 " + doneWords.length + " / " + this.words.length;
    document.getElementById("done-count").textContent = doneWords.length;
    document.getElementById("done-list").replaceChildren(...doneWords.map(word => {
      const item = document.createElement("li");
      item.textContent = word.word;
      return item;
    }));
  },

  // 显示拼写结果；type 是 "right"、"wrong" 或空字符串，用来决定颜色
  showResult(text, type) {
    const result = document.getElementById("spell-result");
    result.textContent = text;
    result.className = "spell-result " + type;
  },

  // ---------- 标记 ----------

  // 让 ★ 的颜色和当前单词的标记状态一致
  renderMark() {
    const marked = Boolean(Store.getMarks()[this.queue[this.index].id]);
    document.getElementById("btn-mark").setAttribute("aria-pressed", marked);
  },

  // 标记当前单词；已经标记过就取消。立即保存
  toggleMark() {
    if (this.step === "finish") return;
    const id = this.queue[this.index].id;
    Store.setMark(id, !Store.getMarks()[id]);
    this.renderMark();
  },

  // ---------- 背单词的步骤 ----------

  // 空格或回车：进行下一步
  advance() {
    if (this.step === "word" || this.step === "recall") this.reveal();
    else if (this.step === "meaning") this.startSpelling();
    else if (this.step === "result") this.next();
  },

  // 揭晓：英→中显示释义；中→英显示英文，不拼写时看过答案就算背完
  reveal() {
    if (this.step === "word") {
      this.setStep("meaning");
    } else if (this.step === "recall") {
      this.markDone(this.queue[this.index].id);
      this.setStep("result");
    }
  },

  // 藏起英文，开始拼写
  startSpelling() {
    this.setStep("spell");
  },

  // 判断拼写对错
  checkSpelling() {
    const word = this.queue[this.index];
    const answer = document.getElementById("spell-input").value;
    if (answer.trim() === "") {
      this.showResult("请先输入单词。", "");
      return;
    }

    const right = this.normalize(answer) === this.normalize(word.word);
    if (!right) {
      Store.addWrong(word.id);
      Store.addMistake(word.id);
    }
    // 普通模式对错都算背完，严格模式拼对才算
    if (right || this.options.level === "normal") this.markDone(word.id);

    this.setStep("result");
    if (right) this.showResult("✓ 拼写正确", "right");
    else this.showResult("✗ 你写的是 " + answer.trim() + "，正确拼写是 " + word.word + "。已放进错题集", "wrong");
  },

  // 统一格式后再比较：忽略大小写、首尾和多余的空格
  normalize(text) {
    return text.trim().toLowerCase().replace(/\s+/g, " ").replace(/’/g, "'");
  },

  // 记下这个词已背完并立即保存；如果全部背完了，就把保存的进度清零
  markDone(id) {
    if (this.isRoundDone()) return; // 本轮已结束，只是在回看
    this.doneIds.add(id);
    Store.saveProgress(
      this.getProgressKey(this.options),
      this.options.range,
      this.isRoundDone() ? [] : Array.from(this.doneIds)
    );
    this.renderDone();
  },

  // 这个范围的单词是不是都背完了
  isRoundDone() {
    return this.doneIds.size === this.words.length;
  },

  // ---------- 翻卡片 ----------

  // 能不能去下一张：揭晓或拼写过、已背完，或者正在回看前面的卡片
  canNext() {
    return this.step === "result" || this.index < this.furthest ||
      this.doneIds.has(this.queue[this.index].id);
  },

  // 上一张
  prev() {
    if (this.step === "finish" || this.index === 0) return;
    this.index--;
    this.render();
  },

  // 下一张
  next() {
    if (this.step === "finish" || !this.canNext()) return;

    if (this.index === this.queue.length - 1) {
      if (this.isRoundDone()) {
        document.getElementById("round-title").textContent = this.getRangeName() + " 背完一遍了！";
        this.setStep("finish");
        return;
      }
      // 严格模式下还有拼错的词：接在后面再过一遍
      this.queue = this.queue.concat(this.getRemaining());
    }
    this.index++;
    this.furthest = Math.max(this.furthest, this.index);
    this.render();
  }
};
