// cards.js —— 负责卡片学习页
// 每张卡片分几步（step）走：
//   "word"    只看英文单词
//   "recall"  只看中文释义，回想英文
//   "spell"   只看中文释义，拼写英文
//   "result"  显示单词、释义和例句；如果刚拼写过，还显示对错
//   "finish"  这个范围的单词全部背完了
// 英→中：  word → result（认识的词可以不看释义，直接去下一张）
// 中→英：  recall → result
// 拼写模式：spell → result
// 例句里有英文答案，所以只在 result 这一步显示。

const Cards = {
  // 这次学习的选择，由首页传进来：
  //   range    学习范围：List 号，或者 "marked"（标记词）
  //   mode     卡片类型：en-zh 英→中，zh-en 中→英，spell 拼写模式
  //   level    拼写要求：normal 普通，strict 严格（只有拼写模式用到）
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

  // 每种卡片的进度分开存，拼写模式再按普通、严格分开。这里算出用哪一份
  // "normal" 和 "zh-en-normal" 是以前就有的名字，改了会丢掉已有的进度
  getProgressKey(options) {
    if (options.mode === "spell") return "spell-" + options.level;
    return options.mode === "zh-en" ? "zh-en-normal" : "normal";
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
    this.showWord(document.getElementById("card-word"), word.word);
    this.showPhonetic(document.getElementById("card-phonetic"), word.phonetic);
    document.getElementById("card-speak").replaceChildren(
      Speech.createButton(word.word, "朗读这个单词")
    );
    document.getElementById("spell-input").value = "";
    // 后面还有几张：最多记到 2。样式表用它画下面露出来的卡片，快背完时越来越薄
    document.getElementById("card").dataset.left = Math.min(2, this.queue.length - 1 - this.index);
    this.renderMark();
    this.setStep(this.getFirstStep());
  },

  // 每种卡片的第一步不一样
  getFirstStep() {
    return { "en-zh": "word", "zh-en": "recall", "spell": "spell" }[this.options.mode];
  },

  // 切换步骤：决定这一步哪些内容显示、哪些藏起来
  setStep(step) {
    this.step = step;
    document.getElementById("card").dataset.step = step; // 样式表按步骤调整卡片的排版
    const show = (id, visible) => { document.getElementById(id).hidden = !visible; };

    show("card", step !== "finish");
    show("card-nav", step !== "finish");
    show("round-done", step === "finish");

    const hideEnglish = step === "recall" || step === "spell";
    show("card-word", !hideEnglish);
    show("card-sound", !hideEnglish);
    show("card-hint", step === "word" || step === "recall");
    document.getElementById("card-hint-target").textContent = step === "recall" ? "英文" : "释义";
    show("card-senses", step !== "word");
    this.renderSenses(step === "result");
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

    // 例句很长时页面可能滑到了下面，每一步都从卡片最上面开始看
    window.scrollTo(0, 0);

    // 让刚点过的按钮失去焦点，这样接着按空格或回车就是操作卡片
    if (document.activeElement) document.activeElement.blur();
    if (step === "spell") document.getElementById("spell-input").focus();
  },

  // 显示当前单词的所有义项；withExamples 决定要不要带例句
  renderSenses(withExamples) {
    const createSense = withExamples ? sense => Examples.createSense(sense) : this.createSense;
    document.getElementById("card-senses").replaceChildren(
      ...this.queue[this.index].senses.map(sense => createSense(sense))
    );
  },

  // 显示单词。先量出单词的宽度是字号的几倍，写进 --width，
  // 样式表用它算出字的大小，让长单词也能在一行里放下
  showWord(element, word) {
    element.textContent = word;
    const pen = document.createElement("canvas").getContext("2d");
    pen.font = "700 30px " + getComputedStyle(element).fontFamily; // 长单词显示出来大约就是 30px
    element.style.setProperty("--width", pen.measureText(word).width / 30);
  },

  // 显示音标。有两种读音时，每种放进一个不换行的 <span>，
  // 这样屏幕窄的时候只在“；”后面换行，不会把一个音标从中间断开
  showPhonetic(element, phonetic) {
    const parts = phonetic.split("；");
    element.replaceChildren(...parts.map((part, i) => {
      const span = document.createElement("span");
      span.textContent = i < parts.length - 1 ? part + "；" : part;
      return span;
    }));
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
    const progress = document.getElementById("card-progress");
    progress.textContent = this.getRangeName() + " · 已背 " + doneWords.length + " / " + this.words.length;
    progress.style.setProperty("--done", doneWords.length / this.words.length); // 进度条的长度
    document.getElementById("done-count").textContent = doneWords.length;
    document.getElementById("done-list").replaceChildren(...doneWords.map(word => {
      const item = document.createElement("li");
      item.textContent = word.word;
      return item;
    }));
  },

  // 显示拼写结果；content 是一句话，或者分成的几小段（见 createPhrases）
  // type 是 "right"、"wrong" 或空字符串，用来决定颜色
  showResult(content, type) {
    const result = document.getElementById("spell-result");
    result.replaceChildren(...this.createPhrases(content));
    result.className = "spell-result " + type;
  },

  // 把一句话的每一小段放进一个 span。屏幕窄时只在两段之间换行，不会把“拼写”拆成两行
  // 一小段可以只是文字，也可以是一个数组，里面有文字和别的元素
  createPhrases(content) {
    return [content].flat().filter(phrase => phrase !== "").map(phrase => {
      const span = document.createElement("span");
      span.append(...[phrase].flat());
      return span;
    });
  },

  // 拼错时的批改：写错的划掉，后面写上正确的。测验里的拼写题也用它
  createCorrection(answer, word) {
    const wrong = document.createElement("del");
    wrong.lang = "en";
    wrong.textContent = answer;

    const right = document.createElement("ins");
    right.lang = "en";
    right.textContent = word;

    return [["✗ 你写的是 ", wrong, "，"], ["正确拼写是 ", right, "。"], "已放进错题集"];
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
    if (this.step === "result") this.next();
    else this.reveal();
  },

  // 揭晓：英→中显示释义，中→英显示英文。看过就算背完
  reveal() {
    if (this.step !== "word" && this.step !== "recall") return;
    this.markDone(this.queue[this.index].id);
    this.setStep("result");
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
    else this.showResult(this.createCorrection(answer.trim(), word.word), "wrong");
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

  // 能不能去下一张：英→中随时可以；中→英要先看答案，拼写模式要先拼写
  // 已经背完的词，或者正在回看前面的卡片时，也都可以
  canNext() {
    return this.step === "word" || this.step === "result" || this.index < this.furthest ||
      this.doneIds.has(this.queue[this.index].id);
  },

  // 上一张
  prev() {
    if (this.step === "finish" || this.index === 0) return;
    Speech.stop(); // 这张还没读完的话，不再读
    this.index--;
    this.render();
  },

  // 下一张
  next() {
    if (this.step === "finish" || !this.canNext()) return;
    Speech.stop();
    if (this.step === "word") this.markDone(this.queue[this.index].id); // 不看释义直接过，也算背完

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
