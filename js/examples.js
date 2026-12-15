// examples.js —— 负责显示例句，单词卡片和测验都用它
//
// 例句比单词大得多，网络慢时要下载很久，所以单独放在 data/examples.js 里，最后才下载。
// 单词一下载好就能开始背；例句下载好以后，再补到每个单词上。

const Examples = {
  loaded: false, // 例句下载好了没有
  waiting: [], // 例句还没下载好时就显示出来的义项，等着补上例句

  // 例句下载好了，由 data/examples.js 调用：分给每个单词的每个义项，再补上正在等例句的地方
  load(data) {
    for (const word of WordBank.all) {
      const groups = data[word.id] || [];
      word.senses.forEach((sense, i) => { sense.examples = sense.examples || groups[i]; });
    }

    this.loaded = true;
    for (const { box, sense } of this.waiting) this.fill(box, sense);
    this.waiting = [];
  },

  // 生成一条义项：词性 + 中文释义，下面是这个义项自己的例句
  createSense(sense) {
    const item = Cards.createSense(sense);
    item.classList.add("sense-with-examples");

    const box = document.createElement("div");
    this.fill(box, sense);

    item.append(box);
    return item;
  },

  // 往 box 里放一个义项的例句；没有例句时，说明是没有，还是还没下载好
  fill(box, sense) {
    const examples = sense.examples || [];
    box.className = examples.length > 0 ? "examples" : "examples none"; // none：放到释义右边，不单独占一行
    if (examples.length > 0) {
      box.replaceChildren(...examples.map(example => this.createExample(example)));
    } else {
      box.textContent = this.loaded ? "暂无例句" : "例句还没下载好";
      if (!this.loaded) this.waiting.push({ box, sense });
    }
  },

  // 生成一个例句：英文、🔊 朗读整句、“显示翻译”按钮；中文翻译默认藏起来
  createExample(example) {
    const en = document.createElement("p");
    en.lang = "en";
    en.append(...this.highlight(example.en, example.hl));

    const zh = document.createElement("p");
    zh.className = "example-zh";
    zh.textContent = example.zh;
    zh.hidden = true;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn-link keep-focus";
    button.textContent = "显示翻译";
    button.addEventListener("click", () => {
      zh.hidden = !zh.hidden;
      button.textContent = zh.hidden ? "显示翻译" : "隐藏翻译";
    });

    const tools = document.createElement("div");
    tools.className = "example-tools";
    tools.append(Speech.createButton(example.en, "朗读例句"), button);

    const box = document.createElement("div");
    box.className = "example";
    box.append(en, tools, zh);
    return box;
  },

  // 把例句拆成几段，其中和 hl 一样的词放进 <mark> 里加粗高亮
  highlight(sentence, hl) {
    if (!hl) return [sentence];
    const escaped = hl.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); // 让特殊符号只当普通文字
    // 按 hl 切开句子，切出来的第 2、4、6…… 段正好就是 hl 本身
    const parts = sentence.split(new RegExp("\\b(" + escaped + ")\\b"));
    return parts.map((part, i) => {
      if (i % 2 === 0) return part;
      const mark = document.createElement("mark");
      mark.textContent = part;
      return mark;
    });
  }
};
