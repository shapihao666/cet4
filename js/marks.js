// marks.js —— 负责标记词列表页：列出所有标记过的单词，可以单个取消或全部清空

const Marks = {
  // 绑定“清空全部标记”按钮，网页打开时只执行一次
  init() {
    document.getElementById("btn-clear-marks").addEventListener("click", () => this.clearAll());
  },

  // 画出整个标记词列表
  render() {
    const words = WordBank.getMarked();
    const wrongCounts = Store.getWrongCounts();

    document.getElementById("marks-empty").hidden = words.length > 0;
    document.getElementById("btn-clear-marks").hidden = words.length === 0;
    document.getElementById("marks-list").replaceChildren(...words.map(word =>
      Mistakes.createItem(word, "答错 " + (wrongCounts[word.id] || 0) + " 次", "取消标记", () => {
        Store.setMark(word.id, false);
        this.render();
      })
    ));
  },

  // 清空全部标记，清空前先确认
  clearAll() {
    const count = WordBank.getMarked().length;
    if (!confirm("确定要清空全部 " + count + " 个标记吗？清空后不能恢复。")) return;
    Store.clearMarks();
    this.render();
  }
};
