// quiz.js —— 负责标记词测验
// 三种题型（type）：
//   "choose-zh" 看英文选中文（4 选 1）
//   "choose-en" 看中文选英文（4 选 1）
//   "spell"     看中文拼写英文

const Quiz = {
  OPTION_COUNT: 4,  // 选择题有几个选项

  questions: [],    // 这次测验的题目，每题是 { word, type }
  index: 0,         // 现在是第几题（从 0 开始数）
  answered: false,  // 当前这题答了没有
  rightWords: [],   // 答对的单词
  wrongWords: [],   // 答错的单词

  // 绑定测验页的按钮，网页打开时只执行一次
  init() {
    document.getElementById("quiz-form").addEventListener("submit", event => {
      event.preventDefault(); // 阻止表单刷新网页
      this.checkSpelling();
    });
    document.getElementById("btn-quiz-next").addEventListener("click", () => this.next());
    document.getElementById("btn-unmark-right").addEventListener("click", () => this.unmarkRight());
  },

  // 开始测验：words 是可以考的标记词，types 是选中的题型，count 是题数
  start(words, types, count) {
    const chosen = WordBank.shuffle(words).slice(0, count);
    // 题型轮流分给每道题，再打乱，这样混合时每种题型的数量差不多
    const order = WordBank.shuffle(types);
    const questionTypes = WordBank.shuffle(chosen.map((word, i) => order[i % order.length]));

    this.questions = chosen.map((word, i) => ({ word: word, type: questionTypes[i] }));
    this.index = 0;
    this.rightWords = [];
    this.wrongWords = [];
    this.showEnd(false);
    this.render();
  },

  // ---------- 出题 ----------

  // 显示当前这道题
  render() {
    const { word, type } = this.questions[this.index];
    const show = (id, visible) => { document.getElementById(id).hidden = !visible; };
    this.answered = false;

    document.getElementById("quiz-progress").textContent =
      "第 " + (this.index + 1) + " / " + this.questions.length + " 题";
    document.getElementById("quiz-tip").textContent = {
      "choose-zh": "选出正确的中文意思",
      "choose-en": "选出正确的英文单词",
      "spell": "拼写出对应的英文单词"
    }[type];

    // 只把题目该有的内容放进页面，另外两种题型里不能出现英文答案
    const showEnglish = type === "choose-zh";
    Cards.showWord(document.getElementById("quiz-word"), showEnglish ? word.word : "");
    Cards.showPhonetic(document.getElementById("quiz-phonetic"), showEnglish ? word.phonetic : "");
    document.getElementById("quiz-senses").replaceChildren(
      ...(showEnglish ? [] : word.senses.map(Cards.createSense))
    );
    show("quiz-word", showEnglish);
    show("quiz-phonetic", showEnglish);
    show("quiz-senses", !showEnglish);

    document.getElementById("quiz-options").replaceChildren(
      ...(type === "spell" ? [] : this.createOptions(word, type))
    );
    show("quiz-options", type !== "spell");
    show("quiz-form", type === "spell");
    document.getElementById("quiz-input").value = "";

    this.showResult("", "");
    document.getElementById("quiz-answer").replaceChildren();
    show("quiz-answer", false);
    show("btn-quiz-next", false);

    window.scrollTo(0, 0);
    if (document.activeElement) document.activeElement.blur();
    if (type === "spell") document.getElementById("quiz-input").focus();
  },

  // 生成选择题的 4 个选项按钮，位置随机
  createOptions(word, type) {
    // 一个词可能有好几个义项，随机考其中一个
    const sense = WordBank.shuffle(word.senses)[0];
    const others = WordBank.getDistractors(word, sense.pos, this.OPTION_COUNT - 1);

    const options = [{ text: this.getOptionText(word, sense, type), right: true }];
    for (const other of others) {
      // 优先用相同词性的义项，让错误选项不那么容易看出来
      const otherSense = other.senses.find(item => item.pos === sense.pos) || other.senses[0];
      options.push({ text: this.getOptionText(other, otherSense, type), right: false });
    }
    return WordBank.shuffle(options).map(option => this.createOptionButton(option, type));
  },

  // 选项上的文字：选中文时是“词性 + 释义”，选英文时是单词
  getOptionText(word, sense, type) {
    return type === "choose-zh" ? sense.pos + " " + sense.zh : word.word;
  },

  // 生成一个选项按钮
  createOptionButton(option, type) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn quiz-option";
    button.textContent = option.text;
    if (type === "choose-en") button.lang = "en"; // 英文选项用衬线字体
    button.addEventListener("click", () => this.choose(button, option));
    // 记在按钮上，答完后用来找出正确选项
    button.isRight = option.right;
    return button;
  },

  // ---------- 判断对错 ----------

  // 选择题：点了一个选项
  choose(button, option) {
    if (this.answered) return;

    let rightText = "";
    for (const item of document.getElementById("quiz-options").children) {
      item.disabled = true;
      if (item.isRight) {
        rightText = item.textContent;
        item.classList.add("right");
      }
    }
    if (!option.right) button.classList.add("wrong");

    this.finishQuestion(option.right, option.right
      ? "✓ 回答正确"
      : ["✗ 回答错误，", "正确答案是 " + rightText]);
  },

  // 拼写题：按了回车或“确定”
  checkSpelling() {
    if (this.answered) return;
    const { word } = this.questions[this.index];
    const answer = document.getElementById("quiz-input").value.trim();
    if (answer === "") {
      this.showResult("请先输入单词。", "");
      return;
    }

    const right = Cards.normalize(answer) === Cards.normalize(word.word);
    document.getElementById("quiz-form").hidden = true;
    this.finishQuestion(right, right
      ? "✓ 拼写正确"
      : Cards.createCorrection(answer, word.word));
    if (!right) Store.addMistake(word.id); // 拼写错误还要放进错题集
  },

  // 一道题答完：记录对错，显示结果、正确答案和例句
  finishQuestion(right, message) {
    const { word } = this.questions[this.index];
    this.answered = true;
    if (right) {
      this.rightWords.push(word);
    } else {
      this.wrongWords.push(word);
      Store.addWrong(word.id); // 答错次数加 1，标记保持不变
    }

    this.showResult(message, right ? "right" : "wrong");
    this.renderAnswer(word);

    const isLast = this.index === this.questions.length - 1;
    document.getElementById("quiz-next-text").textContent = isLast ? "查看结果" : "下一题";
    const nextButton = document.getElementById("btn-quiz-next");
    nextButton.hidden = false;

    if (document.activeElement) document.activeElement.blur();
    nextButton.scrollIntoView({ block: "nearest" });
  },

  // 显示这个词的完整答案：单词、音标，每个义项和它自己的例句
  renderAnswer(word) {
    const title = document.createElement("strong");
    title.lang = "en";
    title.textContent = word.word;

    const phonetic = document.createElement("span");
    phonetic.className = "phonetic";
    Cards.showPhonetic(phonetic, word.phonetic);

    const senses = document.createElement("ul");
    senses.className = "senses";
    senses.append(...word.senses.map(sense => Examples.createSense(sense)));

    const answer = document.getElementById("quiz-answer");
    answer.replaceChildren(title, phonetic, Speech.createButton(word.word, "朗读这个单词"), senses);
    answer.hidden = false;
  },

  // 显示对错；content 是一句话，或者分成的几小段（见 Cards.createPhrases）
  // type 是 "right"、"wrong" 或空字符串，用来决定颜色
  showResult(content, type) {
    const result = document.getElementById("quiz-result");
    result.replaceChildren(...Cards.createPhrases(content));
    result.className = "spell-result " + type;
  },

  // ---------- 下一题和结束页 ----------

  // 下一题；没答完不能跳过，最后一题答完就显示结束页
  next() {
    if (!this.answered) return;
    Speech.stop(); // 这一题还没读完的话，不再读
    if (this.index === this.questions.length - 1) {
      this.answered = false; // 测验已结束，再按空格不会有反应
      this.renderEnd();
      return;
    }
    this.index++;
    this.render();
  },

  // 切换“答题”和“结束页”，只显示其中一个
  showEnd(ended) {
    document.getElementById("quiz-card").hidden = ended;
    document.getElementById("quiz-end").hidden = !ended;
  },

  // 显示结束页：正确率、答对的词、错题列表
  renderEnd() {
    const total = this.questions.length;
    const right = this.rightWords.length;
    document.getElementById("quiz-progress").textContent = "测验结束";
    document.getElementById("quiz-rate").textContent = "正确率 " + Math.round(right / total * 100) + "%";
    document.getElementById("quiz-summary").textContent = "共 " + total + " 题，答对 " + right + " 题";

    document.getElementById("quiz-right").hidden = right === 0;
    document.getElementById("quiz-right-words").textContent =
      this.rightWords.map(word => word.word).join(", ");
    const unmarkButton = document.getElementById("btn-unmark-right");
    unmarkButton.textContent = "一键取消标记（" + right + " 个）";
    unmarkButton.disabled = false;

    const wrongCounts = Store.getWrongCounts();
    document.getElementById("quiz-no-wrong").hidden = this.wrongWords.length > 0;
    document.getElementById("quiz-wrong-list").replaceChildren(
      ...this.wrongWords.map(word => Mistakes.createItem(word, "答错 " + wrongCounts[word.id] + " 次"))
    );

    this.showEnd(true);
    window.scrollTo(0, 0);
  },

  // 一键取消标记：只取消这次答对的词，答错的词保持标记
  unmarkRight() {
    for (const word of this.rightWords) Store.setMark(word.id, false);
    const button = document.getElementById("btn-unmark-right");
    button.textContent = "已取消 " + this.rightWords.length + " 个标记";
    button.disabled = true;
  }
};
