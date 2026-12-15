// words.js —— 负责查询词库（词库数据本身在 data/words.js）

const WordBank = {
  LIST_COUNT: 20, // 全部单词分成几个 List

  // 词库里的全部单词；如果词库文件没加载到，就当作空词库
  all: window.WORDS || [],

  // 词库总词数
  getTotal() {
    return this.all.length;
  },

  // 全部导入以后一共有多少个词。单词是分批导入的，没导入完时也按这个数来分 List，
  // 这样继续导入时，已有的单词不会换到别的 List，背诵进度也不会乱
  getPlannedTotal() {
    return Math.max(window.WORDS_TOTAL || 0, this.all.length);
  },

  // 取出第 number 个 List 的单词（从 1 开始数）；还没导入的 List 是空的
  // 按词库顺序平均分；除不尽时，前面的 List 各多 1 个词
  getList(number) {
    const total = this.getPlannedTotal();
    const base = Math.floor(total / this.LIST_COUNT);
    const extra = total % this.LIST_COUNT;
    const before = number - 1; // 前面有几个 List
    const start = before * base + Math.min(before, extra);
    const size = base + (number <= extra ? 1 : 0);
    return this.all.slice(start, start + size);
  },

  // 取出所有标记过的单词
  getMarked() {
    const marks = Store.getMarks();
    return this.all.filter(word => marks[word.id]);
  },

  // 按学习范围取单词：range 是 List 号，或者 "marked"（标记词）
  getRange(range) {
    return range === "marked" ? this.getMarked() : this.getList(Number(range));
  },

  // 取出某个范围里标记过的单词，测验用
  getMarkedIn(range) {
    const marks = Store.getMarks();
    return this.getRange(range).filter(word => marks[word.id]);
  },

  // ---------- 测验的干扰项 ----------

  // 从整个词库里随机抽 count 个单词当错误选项，优先抽有相同词性（pos）的
  // 意思相近或拼写相同的词不要，否则一道题会有两个正确答案
  getDistractors(word, pos, count) {
    const candidates = this.shuffle(this.all);
    const hasPos = other => other.senses.some(sense => sense.pos === pos);
    const ordered = candidates.filter(hasPos).concat(candidates.filter(other => !hasPos(other)));

    const picked = [];
    for (const other of ordered) {
      if (picked.length === count) break;
      if ([word, ...picked].every(used => !this.isSimilar(used, other))) picked.push(other);
    }
    return picked;
  },

  // 两个词是不是拼写相同，或者有一样的中文意思
  isSimilar(a, b) {
    if (a.word === b.word) return true;
    const meanings = new Set(this.getMeanings(a));
    return this.getMeanings(b).some(meaning => meanings.has(meaning));
  },

  // 把一个词的释义拆成一个个意思，例如“（使）适应；改编” → ["适应", "改编"]
  getMeanings(word) {
    return word.senses.flatMap(sense => {
      const parts = sense.zh
        .replace(/（[^）]*）|\([^)]*\)/g, "") // 去掉括号里的说明
        .split(/[；，、;,]/)
        .map(part => part.trim())
        .filter(part => part !== "");
      return parts.length > 0 ? parts : [sense.zh];
    });
  },

  // 打乱顺序，返回一个新数组，不改动原来的数组
  // 做法：从最后一个开始，每次和前面随机一个交换位置
  shuffle(list) {
    const result = list.slice();
    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }
};
