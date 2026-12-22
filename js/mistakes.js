// mistakes.js —— 负责错题集页：列出拼错过的单词，可以手动移出

const Mistakes = {
  // 取出错题集里的单词和拼错次数；词库里已经没有的词不显示
  getAll() {
    const mistakes = Store.getMistakes();
    return WordBank.all
      .filter(word => mistakes[word.id])
      .map(word => ({ word, count: mistakes[word.id] }));
  },

  // 画出整个错题列表
  render() {
    const items = this.getAll();
    document.getElementById("mistakes-empty").hidden = items.length > 0;
    document.getElementById("mistakes-list").replaceChildren(
      ...items.map(({ word, count }) => this.createItem(word, "拼错 " + count + " 次", "移出", () => {
        Store.removeMistake(word.id);
        this.render();
      }))
    );
  },

  // 生成列表里的一条：单词、次数、释义、按钮。标记词列表和测验的结束页也用它
  // onClick 是点按钮时要做的事；不传 buttonText 就没有按钮
  createItem(word, countText, buttonText, onClick) {
    const title = document.createElement("strong");
    title.lang = "en";
    title.textContent = word.word;

    const times = document.createElement("span");
    times.className = "item-count";
    times.textContent = countText;
    times.classList.toggle("zero", countText.includes(" 0 ")); // 一次都没错过的用灰色，不用红色

    const senses = document.createElement("ul");
    senses.className = "senses";
    senses.append(...word.senses.map(Cards.createSense));

    const info = document.createElement("div");
    info.className = "item-info";
    info.append(title, times, senses);

    const item = document.createElement("li");
    item.className = "panel word-item";
    item.append(info);
    if (!buttonText) return item;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn";
    button.textContent = buttonText;
    button.setAttribute("aria-label", buttonText + " " + word.word);
    button.addEventListener("click", onClick);
    item.append(button);
    return item;
  }
};
