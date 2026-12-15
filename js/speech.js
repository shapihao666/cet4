// speech.js —— 负责发音：用浏览器自带的朗读功能（Web Speech API）读英文
// 声音是手机或电脑系统自带的，所以没有网络一般也能读。

const Speech = {
  // 这个浏览器能不能朗读
  isSupported() {
    return "speechSynthesis" in window;
  },

  // 朗读一段英文；如果正在读别的，先停下来
  speak(text) {
    if (!this.isSupported()) return;
    this.stop();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US"; // 只要求美式英语，具体用哪个声音交给系统选
    utterance.rate = Store.getSettings().rate;
    speechSynthesis.speak(utterance);
  },

  // 停止朗读。没有在读的时候不用停，免得影响紧接着的下一次朗读
  stop() {
    if (!this.isSupported()) return;
    if (speechSynthesis.speaking || speechSynthesis.pending) speechSynthesis.cancel();
  },

  // 生成一个 🔊 按钮，点了就朗读 text；label 是给读屏软件念的说明。图标由样式表画出来
  createButton(text, label) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn-speak keep-focus";
    button.setAttribute("aria-label", label);
    button.hidden = !this.isSupported();
    button.addEventListener("click", event => {
      event.stopPropagation(); // 只朗读，不算点击卡片
      this.speak(text);
    });
    return button;
  }
};
