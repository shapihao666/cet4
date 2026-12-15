// examples.js —— 负责显示例句，单词卡片和测验都用它

const Examples = {
  // 生成一条义项：词性 + 中文释义，下面是这个义项自己的例句
  createSense(sense) {
    const item = Cards.createSense(sense);
    item.classList.add("sense-with-examples");

    const box = document.createElement("div");
    box.className = "examples";
    const examples = sense.examples || [];
    if (examples.length === 0) {
      box.textContent = "暂无例句";
      box.classList.add("none"); // 样式表把它放到释义右边，不单独占一行
    } else {
      box.append(...examples.map(example => this.createExample(example)));
    }

    item.append(box);
    return item;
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
