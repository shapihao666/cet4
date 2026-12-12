// 词库数据（示例：30 个四级单词，分 2 个单元）
// 每个单词的格式说明见 SPEC.md 第四节。
window.WORDS = [
  // ==================== 第 1 单元 ====================
  {
    "id": "abandon", "word": "abandon", "phonetic": "/əˈbændən/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "放弃；抛弃", "examples": [
        { "en": "They had to abandon the car in the heavy snow.", "zh": "他们不得不把车丢弃在大雪里。", "hl": "abandon" },
        { "en": "She abandoned her plan to study abroad last year.", "zh": "她去年放弃了出国留学的计划。", "hl": "abandoned" }
      ] }
    ]
  },
  {
    "id": "ability", "word": "ability", "phonetic": "/əˈbɪləti/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "能力；才能", "examples": [
        { "en": "Reading every day will improve your ability to write well.", "zh": "每天阅读会提高你的写作能力。", "hl": "ability" }
      ] }
    ]
  },
  {
    "id": "absorb", "word": "absorb", "phonetic": "/əbˈzɔːrb/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "吸收（液体、热量等）", "examples": [
        { "en": "Dark clothes absorb more heat from the sun than light ones.", "zh": "深色衣服比浅色衣服吸收更多太阳的热量。", "hl": "absorb" }
      ] },
      { "pos": "v.", "zh": "使全神贯注", "examples": [
        { "en": "He was so absorbed in his book that he missed the bus.", "zh": "他看书太入迷，结果错过了公交车。", "hl": "absorbed" }
      ] }
    ]
  },
  {
    "id": "abstract", "word": "abstract", "phonetic": "/ˈæbstrækt/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "抽象的", "examples": [
        { "en": "The teacher used simple stories to explain abstract ideas.", "zh": "老师用简单的故事来解释抽象的概念。", "hl": "abstract" }
      ] },
      { "pos": "n.", "zh": "（论文等的）摘要", "examples": [
        { "en": "Please write a short abstract at the beginning of your paper.", "zh": "请在论文开头写一段简短的摘要。", "hl": "abstract" }
      ] }
    ]
  },
  {
    "id": "access", "word": "access", "phonetic": "/ˈækses/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "（使用某物的）机会，权利；通道", "examples": [
        { "en": "All students have free access to the library on weekends.", "zh": "所有学生周末都可以免费使用图书馆。", "hl": "access" }
      ] },
      { "pos": "v.", "zh": "访问，存取（计算机文件等）", "examples": [
        { "en": "You can access your course materials online at any time.", "zh": "你可以随时在网上查看课程资料。", "hl": "access" }
      ] }
    ]
  },
  {
    "id": "account", "word": "account", "phonetic": "/əˈkaʊnt/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "账户", "examples": [
        { "en": "I opened a bank account during my first week at college.", "zh": "我在上大学的第一周开了一个银行账户。", "hl": "account" }
      ] },
      { "pos": "n.", "zh": "描述；叙述", "examples": [
        { "en": "She gave a clear account of what happened that night.", "zh": "她清楚地讲述了那天晚上发生的事。", "hl": "account" }
      ] },
      { "pos": "v.", "zh": "（与 for 连用）占（比例）；解释", "examples": [
        { "en": "Women account for more than half of the students here.", "zh": "这里的学生有一半以上是女生。", "hl": "account" }
      ] }
    ]
  },
  {
    "id": "accurate", "word": "accurate", "phonetic": "/ˈækjərət/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "准确的；精确的", "examples": [
        { "en": "The weather report was not very accurate this morning.", "zh": "今天早上的天气预报不太准确。", "hl": "accurate" }
      ] }
    ]
  },
  {
    "id": "achieve", "word": "achieve", "phonetic": "/əˈtʃiːv/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "实现；取得", "examples": [
        { "en": "He finally achieved his goal of running a full marathon.", "zh": "他终于实现了跑完全程马拉松的目标。", "hl": "achieved" }
      ] }
    ]
  },
  {
    "id": "acquire", "word": "acquire", "phonetic": "/əˈkwaɪər/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "获得；学到", "examples": [
        { "en": "Children usually acquire a new language faster than adults do.", "zh": "孩子学会一门新语言通常比成年人快。", "hl": "acquire" }
      ] }
    ]
  },
  {
    "id": "adapt", "word": "adapt", "phonetic": "/əˈdæpt/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "（使）适应", "examples": [
        { "en": "It took me a month to adapt to life in the new city.", "zh": "我花了一个月才适应新城市的生活。", "hl": "adapt" }
      ] },
      { "pos": "v.", "zh": "改编；改写", "examples": [
        { "en": "The popular novel was adapted into a film last summer.", "zh": "这部畅销小说去年夏天被改编成了电影。", "hl": "adapted" }
      ] }
    ]
  },
  {
    "id": "address", "word": "address", "phonetic": "/əˈdres/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "地址", "examples": [
        { "en": "Please write your name and address on this form.", "zh": "请在这张表格上写下你的姓名和地址。", "hl": "address" }
      ] },
      { "pos": "v.", "zh": "处理，设法解决（问题）", "examples": [
        { "en": "The school must address the problem of noise in the dormitories.", "zh": "学校必须解决宿舍噪音的问题。", "hl": "address" }
      ] }
    ]
  },
  {
    "id": "adopt", "word": "adopt", "phonetic": "/əˈdɑːpt/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "采用；采纳", "examples": [
        { "en": "Our university has adopted a new method of teaching English.", "zh": "我们大学采用了一种新的英语教学方法。", "hl": "adopted" }
      ] },
      { "pos": "v.", "zh": "收养；领养", "examples": [
        { "en": "The couple decided to adopt a little girl from the village.", "zh": "这对夫妇决定收养村里的一个小女孩。", "hl": "adopt" }
      ] }
    ]
  },
  {
    "id": "advantage", "word": "advantage", "phonetic": "/ədˈvæntɪdʒ/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "优势；有利条件", "examples": [
        { "en": "Speaking two languages is a great advantage when you look for a job.", "zh": "找工作时，会说两种语言是很大的优势。", "hl": "advantage" }
      ] }
    ]
  },
  {
    "id": "affect", "word": "affect", "phonetic": "/əˈfekt/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "影响", "examples": [
        { "en": "Lack of sleep can seriously affect your health and your grades.", "zh": "睡眠不足会严重影响你的健康和成绩。", "hl": "affect" }
      ] }
    ]
  },
  {
    "id": "afford", "word": "afford", "phonetic": "/əˈfɔːrd/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "买得起；负担得起", "examples": [
        { "en": "Many students cannot afford to rent a flat near the campus.", "zh": "很多学生租不起学校附近的公寓。", "hl": "afford" }
      ] }
    ]
  },

  // ==================== 第 2 单元 ====================
  {
    "id": "bank", "word": "bank", "phonetic": "/bæŋk/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "银行", "examples": [
        { "en": "I need to go to the bank to take out some money.", "zh": "我得去银行取点钱。", "hl": "bank" }
      ] },
      { "pos": "n.", "zh": "河岸；堤", "examples": [
        { "en": "We sat on the bank of the river and watched the boats.", "zh": "我们坐在河岸上看来往的船只。", "hl": "bank" }
      ] }
    ]
  },
  {
    "id": "benefit", "word": "benefit", "phonetic": "/ˈbenɪfɪt/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "好处；益处", "examples": [
        { "en": "One benefit of living on campus is being close to classes.", "zh": "住校的一个好处是离教室很近。", "hl": "benefit" }
      ] },
      { "pos": "v.", "zh": "使受益；得益于", "examples": [
        { "en": "Everyone in the town will benefit from the new hospital.", "zh": "镇上的每个人都将从这家新医院受益。", "hl": "benefit" }
      ] }
    ]
  },
  {
    "id": "budget", "word": "budget", "phonetic": "/ˈbʌdʒɪt/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "预算", "examples": [
        { "en": "Making a monthly budget helps students save money for travel.", "zh": "制定每月预算有助于学生攒钱旅行。", "hl": "budget" }
      ] }
    ]
  },
  {
    "id": "campaign", "word": "campaign", "phonetic": "/kæmˈpeɪn/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "（有组织的）运动，活动", "examples": [
        { "en": "The students started a campaign to reduce food waste at school.", "zh": "学生们发起了一项减少校园食物浪费的活动。", "hl": "campaign" }
      ] }
    ]
  },
  {
    "id": "challenge", "word": "challenge", "phonetic": "/ˈtʃælɪndʒ/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "挑战；难题", "examples": [
        { "en": "Learning to live alone was a real challenge for him.", "zh": "学会独自生活对他来说是个真正的挑战。", "hl": "challenge" }
      ] }
    ]
  },
  {
    "id": "charge", "word": "charge", "phonetic": "/tʃɑːrdʒ/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "收费；要价", "examples": [
        { "en": "The museum does not charge students for entry on Mondays.", "zh": "这家博物馆周一不向学生收门票。", "hl": "charge" }
      ] },
      { "pos": "v.", "zh": "给……充电", "examples": [
        { "en": "Remember to charge your phone before you leave the house.", "zh": "出门前记得给手机充电。", "hl": "charge" }
      ] },
      { "pos": "n.", "zh": "负责；掌管", "examples": [
        { "en": "She is in charge of the school music club this year.", "zh": "她今年负责学校的音乐社团。", "hl": "charge" }
      ] }
    ]
  },
  {
    "id": "community", "word": "community", "phonetic": "/kəˈmjuːnəti/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "社区；群体", "examples": [
        { "en": "Many young people do volunteer work in their local community.", "zh": "许多年轻人在当地社区做志愿工作。", "hl": "community" }
      ] }
    ]
  },
  {
    "id": "concentrate", "word": "concentrate", "phonetic": "/ˈkɑːnsntreɪt/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "集中（注意力）；专心", "examples": [
        { "en": "I cannot concentrate on my homework when the TV is on.", "zh": "电视开着的时候，我没法专心写作业。", "hl": "concentrate" }
      ] }
    ]
  },
  {
    "id": "consume", "word": "consume", "phonetic": "/kənˈsuːm/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "消耗；消费", "examples": [
        { "en": "This new machine consumes much less power than the old one.", "zh": "这台新机器比旧的耗电少得多。", "hl": "consumes" }
      ] }
    ]
  },
  {
    "id": "convince", "word": "convince", "phonetic": "/kənˈvɪns/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "使相信；说服", "examples": [
        { "en": "He tried to convince his parents that the trip was safe.", "zh": "他努力让父母相信这次旅行是安全的。", "hl": "convince" }
      ] }
    ]
  },
  {
    "id": "current", "word": "current", "phonetic": "/ˈkɜːrənt/", "unit": 2,
    "senses": [
      { "pos": "adj.", "zh": "当前的；现在的", "examples": [
        { "en": "She is not happy with her current job and wants to change it.", "zh": "她对现在的工作不满意，想换一份。", "hl": "current" }
      ] },
      { "pos": "n.", "zh": "水流；气流；电流", "examples": [
        { "en": "The current was so strong that nobody dared to swim there.", "zh": "水流太急，没人敢在那里游泳。", "hl": "current" }
      ] }
    ]
  },
  {
    "id": "decline", "word": "decline", "phonetic": "/dɪˈklaɪn/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "下降；减少", "examples": [
        { "en": "The number of visitors declined sharply during the cold winter.", "zh": "寒冷的冬天里，游客人数急剧下降。", "hl": "declined" }
      ] },
      { "pos": "v.", "zh": "谢绝；婉拒", "examples": [
        { "en": "He politely declined their invitation because he had an exam.", "zh": "因为有考试，他礼貌地谢绝了他们的邀请。", "hl": "declined" }
      ] }
    ]
  },
  {
    "id": "degree", "word": "degree", "phonetic": "/dɪˈɡriː/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "学位", "examples": [
        { "en": "She received a degree in history from a famous university.", "zh": "她获得了一所著名大学的历史学学位。", "hl": "degree" }
      ] },
      { "pos": "n.", "zh": "程度", "examples": [
        { "en": "To some degree, I agree with what you said in class.", "zh": "在某种程度上，我同意你在课上说的话。", "hl": "degree" }
      ] },
      { "pos": "n.", "zh": "度，度数（温度、角度单位）", "examples": [
        { "en": "The temperature dropped by ten degrees in only one night.", "zh": "仅仅一夜之间，气温就下降了十度。", "hl": "degrees" }
      ] }
    ]
  },
  {
    "id": "determine", "word": "determine", "phonetic": "/dɪˈtɜːrmɪn/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "决定；确定", "examples": [
        { "en": "Your final exam result will determine whether you pass the course.", "zh": "期末考试成绩将决定你能否通过这门课。", "hl": "determine" }
      ] }
    ]
  },
  {
    "id": "efficient", "word": "efficient", "phonetic": "/ɪˈfɪʃnt/", "unit": 2,
    "senses": [
      { "pos": "adj.", "zh": "效率高的；有效率的", "examples": [
        { "en": "Taking notes by hand is an efficient way to remember things.", "zh": "手写笔记是一种高效的记忆方法。", "hl": "efficient" }
      ] }
    ]
  }
];
