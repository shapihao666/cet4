// 词库数据：官方 2016 年大纲的四级词，去掉了能从原词推出来的派生词，顺序已经打乱
// 每个单词的格式说明见 SPEC.md 第四节；unit 就是 List 号
window.WORDS_TOTAL = 4800; // 全部导入后的总词数。单词分批导入，分 List 按这个数来算（见 js/words.js）
window.WORDS = [
  // ==================== List 1 ====================
  {
    "id": "vision", "word": "vision", "phonetic": "/ˈvɪʒn/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "视力；视野", "examples": [
        { "en": "Reading in poor light for a long time may harm your vision.", "zh": "长时间在昏暗的光线下看书可能会损害视力。", "hl": "vision" }
      ] },
      { "pos": "n.", "zh": "设想；远见", "examples": [
        { "en": "The new president has a clear vision for the future of the company.", "zh": "新总裁对公司的未来有清晰的设想。", "hl": "vision" }
      ] }
    ]
  },
  {
    "id": "congratulation", "word": "congratulation", "phonetic": "/kənˌɡrætʃuˈleɪʃn/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "祝贺；恭喜（常用复数）", "examples": [
        { "en": "Congratulations on passing your driving test on the first try!", "zh": "恭喜你第一次就通过了驾照考试！", "hl": "Congratulations" }
      ] }
    ]
  },
  {
    "id": "deny", "word": "deny", "phonetic": "/dɪˈnaɪ/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "否认", "examples": [
        { "en": "The student denied that he had copied his friend's homework.", "zh": "那个学生否认自己抄了朋友的作业。", "hl": "denied" }
      ] },
      { "pos": "v.", "zh": "拒绝给予；剥夺", "examples": [
        { "en": "Nobody should be denied the chance to receive a good education.", "zh": "任何人都不应该被剥夺接受良好教育的机会。", "hl": "denied" }
      ] }
    ]
  },
  {
    "id": "brave", "word": "brave", "phonetic": "/breɪv/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "勇敢的", "examples": [
        { "en": "It was brave of her to speak in front of the whole school.", "zh": "她敢在全校师生面前讲话，真勇敢。", "hl": "brave" }
      ] }
    ]
  },
  {
    "id": "advocate", "word": "advocate", "phonetic": "v. /ˈædvəkeɪt/；n. /ˈædvəkət/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "提倡；主张", "examples": [
        { "en": "Many doctors advocate eating less salt and taking more exercise.", "zh": "许多医生提倡少吃盐、多运动。", "hl": "advocate" }
      ] },
      { "pos": "n.", "zh": "提倡者；拥护者", "examples": [
        { "en": "She is a strong advocate of equal pay for men and women.", "zh": "她坚决拥护男女同工同酬。", "hl": "advocate" }
      ] }
    ]
  },
  {
    "id": "graduate", "word": "graduate", "phonetic": "v. /ˈɡrædʒueɪt/；n. /ˈɡrædʒuət/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "毕业", "examples": [
        { "en": "He graduated from a small college and became a teacher.", "zh": "他从一所小学院毕业后当了老师。", "hl": "graduated" }
      ] },
      { "pos": "n.", "zh": "毕业生", "examples": [
        { "en": "More and more college graduates are starting their own businesses.", "zh": "越来越多的大学毕业生开始自己创业。", "hl": "graduates" }
      ] }
    ]
  },
  {
    "id": "degree", "word": "degree", "phonetic": "/dɪˈɡriː/", "unit": 1,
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
    "id": "ferry", "word": "ferry", "phonetic": "/ˈferi/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "渡船", "examples": [
        { "en": "We took a ferry across the river because there was no bridge.", "zh": "因为没有桥，我们坐渡船过了河。", "hl": "ferry" }
      ] }
    ]
  },
  {
    "id": "exact", "word": "exact", "phonetic": "/ɪɡˈzækt/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "准确的；确切的", "examples": [
        { "en": "I can't remember the exact date of our first meeting.", "zh": "我记不清我们第一次见面的确切日期了。", "hl": "exact" }
      ] }
    ]
  },
  {
    "id": "mad", "word": "mad", "phonetic": "/mæd/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "很生气的；恼火的", "examples": [
        { "en": "My boss was mad at me because I was late again.", "zh": "老板很生我的气，因为我又迟到了。", "hl": "mad" }
      ] },
      { "pos": "adj.", "zh": "发疯的；疯狂的", "examples": [
        { "en": "People thought he was mad to sail across the ocean alone.", "zh": "人们觉得他独自驾船横渡大洋简直是疯了。", "hl": "mad" }
      ] }
    ]
  },
  {
    "id": "weekend", "word": "weekend", "phonetic": "/ˈwiːkend/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "周末", "examples": [
        { "en": "We usually go swimming or visit our grandparents on weekends.", "zh": "我们周末通常去游泳，或者去看望爷爷奶奶。", "hl": "weekends" }
      ] }
    ]
  },
  {
    "id": "replace", "word": "replace", "phonetic": "/rɪˈpleɪs/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "代替；取代", "examples": [
        { "en": "Some people worry that robots will replace workers in many factories.", "zh": "有些人担心机器人会取代许多工厂里的工人。", "hl": "replace" }
      ] },
      { "pos": "v.", "zh": "更换", "examples": [
        { "en": "You should replace the battery in your phone every few years.", "zh": "你应该每隔几年就更换一次手机电池。", "hl": "replace" }
      ] }
    ]
  },
  {
    "id": "cream", "word": "cream", "phonetic": "/kriːm/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "奶油", "examples": [
        { "en": "My father likes his coffee with a little cream and sugar.", "zh": "我父亲喝咖啡喜欢加一点奶油和糖。", "hl": "cream" }
      ] },
      { "pos": "n.", "zh": "护肤霜；药膏", "examples": [
        { "en": "She puts some cream on her hands every night in winter.", "zh": "冬天她每晚都往手上擦点护手霜。", "hl": "cream" }
      ] }
    ]
  },
  {
    "id": "correspond", "word": "correspond", "phonetic": "/ˌkɔːrəˈspɑːnd/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "相符合；一致", "examples": [
        { "en": "What he told the police did not correspond with the facts.", "zh": "他告诉警察的话和事实不符。", "hl": "correspond" }
      ] },
      { "pos": "v.", "zh": "通信", "examples": [
        { "en": "They have corresponded with each other for more than ten years.", "zh": "他们互相通信已经十多年了。", "hl": "corresponded" }
      ] }
    ]
  },
  {
    "id": "harm", "word": "harm", "phonetic": "/hɑːrm/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "伤害；损害", "examples": [
        { "en": "Too much screen time can do harm to children's eyes.", "zh": "看屏幕的时间太长会对孩子的眼睛造成伤害。", "hl": "harm" }
      ] },
      { "pos": "v.", "zh": "伤害；损害", "examples": [
        { "en": "Plastic bags thrown into the sea harm fish and birds.", "zh": "扔进海里的塑料袋会伤害鱼类和鸟类。", "hl": "harm" }
      ] }
    ]
  },
  {
    "id": "campaign", "word": "campaign", "phonetic": "/kæmˈpeɪn/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "（有组织的）运动，活动", "examples": [
        { "en": "The students started a campaign to reduce food waste at school.", "zh": "学生们发起了一项减少校园食物浪费的活动。", "hl": "campaign" }
      ] }
    ]
  },
  {
    "id": "frost", "word": "frost", "phonetic": "/frɔːst/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "霜；霜冻", "examples": [
        { "en": "The grass was covered with frost when I went out this morning.", "zh": "今天早上我出门时，草地上结了一层霜。", "hl": "frost" }
      ] }
    ]
  },
  {
    "id": "cotton", "word": "cotton", "phonetic": "/ˈkɑːtn/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "棉花；棉布", "examples": [
        { "en": "This shirt is made of cotton, so it is cool in summer.", "zh": "这件衬衫是棉的，所以夏天穿着很凉快。", "hl": "cotton" }
      ] }
    ]
  },
  {
    "id": "budget", "word": "budget", "phonetic": "/ˈbʌdʒɪt/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "预算", "examples": [
        { "en": "Making a monthly budget helps students save money for travel.", "zh": "制定每月预算有助于学生攒钱旅行。", "hl": "budget" }
      ] }
    ]
  },
  {
    "id": "charge", "word": "charge", "phonetic": "/tʃɑːrdʒ/", "unit": 1,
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
    "id": "serve", "word": "serve", "phonetic": "/sɜːrv/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "接待；为……服务", "examples": [
        { "en": "The waiter was busy serving a large group of tourists.", "zh": "服务员正忙着接待一大群游客。", "hl": "serving" }
      ] },
      { "pos": "v.", "zh": "供应，端上（饭菜）", "examples": [
        { "en": "Breakfast is served from seven to nine in the hotel restaurant.", "zh": "酒店餐厅七点到九点供应早餐。", "hl": "served" }
      ] },
      { "pos": "v.", "zh": "（与 as 连用）用作；充当", "examples": [
        { "en": "The old church now serves as a small local museum.", "zh": "这座老教堂现在用作当地的一个小博物馆。", "hl": "serves" }
      ] }
    ]
  },
  {
    "id": "independent", "word": "independent", "phonetic": "/ˌɪndɪˈpendənt/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "独立的；自立的", "examples": [
        { "en": "Living away from home helped her become more independent.", "zh": "离家生活让她变得更加独立。", "hl": "independent" }
      ] }
    ]
  },
  {
    "id": "reality", "word": "reality", "phonetic": "/riˈæləti/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "现实；真实", "examples": [
        { "en": "He worked hard for years and finally turned his dream into reality.", "zh": "他努力了很多年，终于把梦想变成了现实。", "hl": "reality" }
      ] }
    ]
  },
  {
    "id": "construction", "word": "construction", "phonetic": "/kənˈstrʌkʃn/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "建造；建设", "examples": [
        { "en": "The construction of the new library will take about two years.", "zh": "新图书馆的建设大约需要两年时间。", "hl": "construction" }
      ] }
    ]
  },
  {
    "id": "affluent", "word": "affluent", "phonetic": "/ˈæfluənt/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "富裕的", "examples": [
        { "en": "Children from affluent families usually have more chances to travel abroad.", "zh": "富裕家庭的孩子通常有更多出国旅行的机会。", "hl": "affluent" }
      ] }
    ]
  },
  {
    "id": "negative", "word": "negative", "phonetic": "/ˈneɡətɪv/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "消极的；负面的", "examples": [
        { "en": "Try not to let negative comments on the Internet affect you.", "zh": "尽量不要让网上的负面评论影响你。", "hl": "negative" }
      ] },
      { "pos": "adj.", "zh": "否定的", "examples": [
        { "en": "I asked him for help but got a negative answer.", "zh": "我请他帮忙，但得到了否定的答复。", "hl": "negative" }
      ] },
      { "pos": "adj.", "zh": "（检查结果）阴性的", "examples": [
        { "en": "The doctor was glad that her test results were negative.", "zh": "医生很高兴她的检查结果是阴性。", "hl": "negative" }
      ] }
    ]
  },
  {
    "id": "teen", "word": "teen", "phonetic": "/tiːn/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "（十几岁的）青少年（4 个字母）", "examples": [
        { "en": "Many teens today spend hours chatting with friends on their phones.", "zh": "如今许多青少年花好几个小时用手机和朋友聊天。", "hl": "teens" }
      ] }
    ]
  },
  {
    "id": "aviation", "word": "aviation", "phonetic": "/ˌeɪviˈeɪʃn/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "航空；航空业", "examples": [
        { "en": "He became interested in aviation after visiting an airport as a child.", "zh": "小时候参观过一次机场后，他就对航空产生了兴趣。", "hl": "aviation" }
      ] }
    ]
  },
  {
    "id": "alarm", "word": "alarm", "phonetic": "/əˈlɑːrm/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "警报；闹钟", "examples": [
        { "en": "My alarm didn't go off, so I was late for class.", "zh": "我的闹钟没响，所以我上课迟到了。", "hl": "alarm" }
      ] },
      { "pos": "v.", "zh": "使担心；使惊恐", "examples": [
        { "en": "The sudden rise in food prices alarmed many ordinary families.", "zh": "食品价格突然上涨，让许多普通家庭感到担忧。", "hl": "alarmed" }
      ] }
    ]
  },
  {
    "id": "erase", "word": "erase", "phonetic": "/ɪˈreɪs/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "擦掉；删除", "examples": [
        { "en": "The teacher erased the words on the blackboard after class.", "zh": "下课后，老师擦掉了黑板上的字。", "hl": "erased" }
      ] }
    ]
  },
  {
    "id": "upgrade", "word": "upgrade", "phonetic": "v. /ˌʌpˈɡreɪd/；n. /ˈʌpɡreɪd/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "升级；改善", "examples": [
        { "en": "The school plans to upgrade all its computers this summer.", "zh": "学校计划今年夏天升级所有的电脑。", "hl": "upgrade" }
      ] },
      { "pos": "n.", "zh": "升级", "examples": [
        { "en": "The software upgrade is free for anyone who bought it last year.", "zh": "去年买了这款软件的人都可以免费升级。", "hl": "upgrade" }
      ] }
    ]
  },
  {
    "id": "breed", "word": "breed", "phonetic": "/briːd/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "繁殖；饲养", "examples": [
        { "en": "These birds breed in the north and fly south in winter.", "zh": "这些鸟在北方繁殖，冬天飞往南方。", "hl": "breed" }
      ] },
      { "pos": "n.", "zh": "品种", "examples": [
        { "en": "This breed of dog is friendly and easy to train.", "zh": "这个品种的狗很友善，也容易训练。", "hl": "breed" }
      ] }
    ]
  },
  {
    "id": "realize", "word": "realize", "phonetic": "/ˈriːəlaɪz/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "意识到", "examples": [
        { "en": "I didn't realize how late it was until the library closed.", "zh": "直到图书馆关门，我才意识到时间已经那么晚了。", "hl": "realize" }
      ] },
      { "pos": "v.", "zh": "实现", "examples": [
        { "en": "She worked hard for years to realize her dream of becoming a doctor.", "zh": "为了实现当医生的梦想，她努力了很多年。", "hl": "realize" }
      ] }
    ]
  },
  {
    "id": "ladder", "word": "ladder", "phonetic": "/ˈlædər/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "梯子", "examples": [
        { "en": "He climbed up the ladder to change the light bulb.", "zh": "他爬上梯子去换灯泡。", "hl": "ladder" }
      ] }
    ]
  },
  {
    "id": "outskirts", "word": "outskirts", "phonetic": "/ˈaʊtskɜːrts/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "郊区；市郊", "examples": [
        { "en": "They live on the outskirts of the city, where rents are lower.", "zh": "他们住在市郊，那里的房租比较便宜。", "hl": "outskirts" }
      ] }
    ]
  },
  {
    "id": "efficient", "word": "efficient", "phonetic": "/ɪˈfɪʃnt/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "效率高的；有效率的", "examples": [
        { "en": "Taking notes by hand is an efficient way to remember things.", "zh": "手写笔记是一种高效的记忆方法。", "hl": "efficient" }
      ] }
    ]
  },
  {
    "id": "inhabitant", "word": "inhabitant", "phonetic": "/ɪnˈhæbɪtənt/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "居民", "examples": [
        { "en": "The small island has fewer than two hundred inhabitants.", "zh": "这座小岛上的居民不到两百人。", "hl": "inhabitants" }
      ] }
    ]
  },
  {
    "id": "basic", "word": "basic", "phonetic": "/ˈbeɪsɪk/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "基本的；基础的", "examples": [
        { "en": "You need a basic knowledge of computers to do this job.", "zh": "做这份工作需要具备基本的电脑知识。", "hl": "basic" }
      ] }
    ]
  },
  {
    "id": "assure", "word": "assure", "phonetic": "/əˈʃʊr/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "向……保证；使确信", "examples": [
        { "en": "The doctor assured us that the operation was perfectly safe.", "zh": "医生向我们保证，手术非常安全。", "hl": "assured" }
      ] }
    ]
  },
  {
    "id": "determine", "word": "determine", "phonetic": "/dɪˈtɜːrmɪn/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "决定；确定", "examples": [
        { "en": "Your final exam result will determine whether you pass the course.", "zh": "期末考试成绩将决定你能否通过这门课。", "hl": "determine" }
      ] }
    ]
  },
  {
    "id": "current", "word": "current", "phonetic": "/ˈkɜːrənt/", "unit": 1,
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
    "id": "choke", "word": "choke", "phonetic": "/tʃoʊk/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "噎住；（使）窒息", "examples": [
        { "en": "Don't talk while you are eating, or you may choke.", "zh": "吃东西时别说话，不然可能会噎着。", "hl": "choke" }
      ] }
    ]
  },
  {
    "id": "select", "word": "select", "phonetic": "/sɪˈlekt/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "选择；挑选", "examples": [
        { "en": "Only ten students were selected to take part in the English contest.", "zh": "只有十名学生被选中参加英语竞赛。", "hl": "selected" }
      ] }
    ]
  },
  {
    "id": "community", "word": "community", "phonetic": "/kəˈmjuːnəti/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "社区；群体", "examples": [
        { "en": "Many young people do volunteer work in their local community.", "zh": "许多年轻人在当地社区做志愿工作。", "hl": "community" }
      ] }
    ]
  },
  {
    "id": "extraordinary", "word": "extraordinary", "phonetic": "/ɪkˈstrɔːrdəneri/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "非凡的；不寻常的", "examples": [
        { "en": "She has an extraordinary memory and never forgets a face.", "zh": "她记忆力非凡，见过的人从来不会忘记。", "hl": "extraordinary" }
      ] }
    ]
  },
  {
    "id": "another", "word": "another", "phonetic": "/əˈnʌðər/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "另一个的；再一个的", "examples": [
        { "en": "Would you like another cup of tea before you leave?", "zh": "走之前要不要再喝一杯茶？", "hl": "another" }
      ] },
      { "pos": "pron.", "zh": "另一个", "examples": [
        { "en": "I don't like this coat; please show me another.", "zh": "我不喜欢这件外套，请给我看看另一件。", "hl": "another" }
      ] }
    ]
  },
  {
    "id": "lonely", "word": "lonely", "phonetic": "/ˈloʊnli/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "孤独的；寂寞的", "examples": [
        { "en": "He felt lonely during his first few weeks at college.", "zh": "上大学的头几个星期，他感到很孤独。", "hl": "lonely" }
      ] }
    ]
  },
  {
    "id": "concentrate", "word": "concentrate", "phonetic": "/ˈkɑːnsntreɪt/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "集中（注意力）；专心", "examples": [
        { "en": "I cannot concentrate on my homework when the TV is on.", "zh": "电视开着的时候，我没法专心写作业。", "hl": "concentrate" }
      ] }
    ]
  },
  {
    "id": "rent", "word": "rent", "phonetic": "/rent/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "租金", "examples": [
        { "en": "The rent for this apartment is too high for most students.", "zh": "这套公寓的租金对大多数学生来说太高了。", "hl": "rent" }
      ] },
      { "pos": "v.", "zh": "租用；出租", "examples": [
        { "en": "We rented a car and drove along the coast for a week.", "zh": "我们租了一辆车，沿着海岸开了一个星期。", "hl": "rented" }
      ] }
    ]
  },
  {
    "id": "inner", "word": "inner", "phonetic": "/ˈɪnər/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "内部的；里面的", "examples": [
        { "en": "The inner walls of the old house were painted white.", "zh": "那座老房子的内墙刷成了白色。", "hl": "inner" }
      ] },
      { "pos": "adj.", "zh": "内心的", "examples": [
        { "en": "Music helps her find inner peace after a busy day at work.", "zh": "忙碌工作了一天后，音乐帮她找回内心的平静。", "hl": "inner" }
      ] }
    ]
  },
  {
    "id": "briefcase", "word": "briefcase", "phonetic": "/ˈbriːfkeɪs/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "公文包", "examples": [
        { "en": "He left his briefcase on the train and lost some important papers.", "zh": "他把公文包落在了火车上，丢了一些重要文件。", "hl": "briefcase" }
      ] }
    ]
  },
  {
    "id": "from", "word": "from", "phonetic": "/frʌm/", "unit": 1,
    "senses": [
      { "pos": "prep.", "zh": "从；来自", "examples": [
        { "en": "It takes twenty minutes to walk from my dorm to the library.", "zh": "从我的宿舍走到图书馆要二十分钟。", "hl": "from" }
      ] }
    ]
  },
  {
    "id": "trade", "word": "trade", "phonetic": "/treɪd/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "贸易；买卖", "examples": [
        { "en": "Trade between the two countries has grown quickly in recent years.", "zh": "近年来，两国之间的贸易增长很快。", "hl": "Trade" }
      ] },
      { "pos": "v.", "zh": "交换；做买卖", "examples": [
        { "en": "The children traded stamps with each other at school.", "zh": "孩子们在学校里互相交换邮票。", "hl": "traded" }
      ] }
    ]
  },
  {
    "id": "mutual", "word": "mutual", "phonetic": "/ˈmjuːtʃuəl/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "相互的；共同的", "examples": [
        { "en": "A good friendship is built on mutual trust and respect.", "zh": "良好的友谊建立在相互信任和尊重的基础上。", "hl": "mutual" }
      ] }
    ]
  },
  {
    "id": "madam", "word": "madam", "phonetic": "/ˈmædəm/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "女士；夫人", "examples": [
        { "en": "\"Can I help you, madam?\" asked the young man in the shop.", "zh": "“女士，您需要帮忙吗？”商店里的年轻人问道。", "hl": "madam" }
      ] }
    ]
  },
  {
    "id": "undertake", "word": "undertake", "phonetic": "/ˌʌndərˈteɪk/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "承担；着手做", "examples": [
        { "en": "The company has undertaken a large project to clean up the river.", "zh": "这家公司承担了一个清理河流的大项目。", "hl": "undertaken" }
      ] }
    ]
  },
  {
    "id": "outdoor", "word": "outdoor", "phonetic": "/ˈaʊtdɔːr/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "户外的", "examples": [
        { "en": "We enjoy outdoor activities such as climbing and camping on weekends.", "zh": "我们周末喜欢爬山、露营之类的户外活动。", "hl": "outdoor" }
      ] }
    ]
  },
  {
    "id": "joke", "word": "joke", "phonetic": "/dʒoʊk/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "笑话；玩笑", "examples": [
        { "en": "He told a funny joke and everyone in the room laughed.", "zh": "他讲了一个好笑的笑话，屋里的人都笑了。", "hl": "joke" }
      ] },
      { "pos": "v.", "zh": "开玩笑", "examples": [
        { "en": "Don't be angry with him; he was only joking.", "zh": "别生他的气，他只是在开玩笑。", "hl": "joking" }
      ] }
    ]
  },
  {
    "id": "inform", "word": "inform", "phonetic": "/ɪnˈfɔːrm/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "通知；告知", "examples": [
        { "en": "Please inform us of any change in your travel plans.", "zh": "你的旅行计划如果有变动，请通知我们。", "hl": "inform" }
      ] }
    ]
  },
  {
    "id": "that", "word": "that", "phonetic": "/ðæt/", "unit": 1,
    "senses": [
      { "pos": "pron.", "zh": "那；那个", "examples": [
        { "en": "That is the best movie I have seen this year.", "zh": "那是我今年看过的最好的电影。", "hl": "That" }
      ] },
      { "pos": "conj.", "zh": "（引导从句，本身没有意思）", "examples": [
        { "en": "I believe that hard work will bring success in the end.", "zh": "我相信努力最终会带来成功。", "hl": "that" }
      ] }
    ]
  },
  {
    "id": "challenge", "word": "challenge", "phonetic": "/ˈtʃælɪndʒ/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "挑战；难题", "examples": [
        { "en": "Learning to live alone was a real challenge for him.", "zh": "学会独自生活对他来说是个真正的挑战。", "hl": "challenge" }
      ] }
    ]
  },
  {
    "id": "link", "word": "link", "phonetic": "/lɪŋk/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "联系；关联", "examples": [
        { "en": "Scientists have found a link between sleep and memory.", "zh": "科学家发现了睡眠和记忆之间的联系。", "hl": "link" }
      ] },
      { "pos": "v.", "zh": "连接；把……联系起来", "examples": [
        { "en": "A new bridge links the island with the mainland.", "zh": "一座新桥把这座岛和大陆连接起来。", "hl": "links" }
      ] },
      { "pos": "n.", "zh": "（网页的）链接", "examples": [
        { "en": "Click on the link at the bottom of the page for more information.", "zh": "点击页面底部的链接，可以了解更多信息。", "hl": "link" }
      ] }
    ]
  },
  {
    "id": "decline", "word": "decline", "phonetic": "/dɪˈklaɪn/", "unit": 1,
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
    "id": "housework", "word": "housework", "phonetic": "/ˈhaʊswɜːrk/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "家务；家务劳动", "examples": [
        { "en": "My father and I share the housework when my mother is busy.", "zh": "妈妈忙的时候，我和爸爸一起分担家务。", "hl": "housework" }
      ] }
    ]
  },
  {
    "id": "factory", "word": "factory", "phonetic": "/ˈfæktəri/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "工厂", "examples": [
        { "en": "The factory produces more than a thousand bicycles a day.", "zh": "这家工厂每天生产一千多辆自行车。", "hl": "factory" }
      ] }
    ]
  },
  {
    "id": "distinction", "word": "distinction", "phonetic": "/dɪˈstɪŋkʃn/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "区别；差别", "examples": [
        { "en": "We should make a clear distinction between facts and opinions.", "zh": "我们应该明确区分事实和观点。", "hl": "distinction" }
      ] },
      { "pos": "n.", "zh": "优秀；荣誉", "examples": [
        { "en": "She passed the exam with distinction and won a scholarship.", "zh": "她以优异的成绩通过考试，并获得了奖学金。", "hl": "distinction" }
      ] }
    ]
  },
  {
    "id": "boat", "word": "boat", "phonetic": "/boʊt/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "小船；船", "examples": [
        { "en": "We rented a small boat and went fishing on the lake.", "zh": "我们租了一条小船去湖上钓鱼。", "hl": "boat" }
      ] }
    ]
  },
  {
    "id": "rapid", "word": "rapid", "phonetic": "/ˈræpɪd/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "快速的；迅速的", "examples": [
        { "en": "The rapid growth of online shopping has changed our daily lives.", "zh": "网上购物的迅速发展改变了我们的日常生活。", "hl": "rapid" }
      ] }
    ]
  },
  {
    "id": "convince", "word": "convince", "phonetic": "/kənˈvɪns/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "使相信；说服", "examples": [
        { "en": "He tried to convince his parents that the trip was safe.", "zh": "他努力让父母相信这次旅行是安全的。", "hl": "convince" }
      ] }
    ]
  },
  {
    "id": "Christ", "word": "Christ", "phonetic": "/kraɪst/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "基督；耶稣", "examples": [
        { "en": "Christmas is a festival to celebrate the birth of Christ.", "zh": "圣诞节是庆祝基督诞生的节日。", "hl": "Christ" }
      ] }
    ]
  },
  {
    "id": "route", "word": "route", "phonetic": "/ruːt/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "路线；路程", "examples": [
        { "en": "We took the shortest route home because it was getting dark.", "zh": "因为天快黑了，我们走了最近的路线回家。", "hl": "route" }
      ] }
    ]
  },
  {
    "id": "arrest", "word": "arrest", "phonetic": "/əˈrest/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "逮捕", "examples": [
        { "en": "The police arrested two men for stealing cars last night.", "zh": "警方昨晚逮捕了两名偷车的男子。", "hl": "arrested" }
      ] },
      { "pos": "n.", "zh": "逮捕", "examples": [
        { "en": "The police made three arrests after the fight in the bar.", "zh": "酒吧打架事件发生后，警方逮捕了三个人。", "hl": "arrests" }
      ] }
    ]
  },
  {
    "id": "fireworks", "word": "fireworks", "phonetic": "/ˈfaɪərwɜːrks/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "烟花；焰火", "examples": [
        { "en": "People set off fireworks to celebrate the Spring Festival.", "zh": "人们放烟花庆祝春节。", "hl": "fireworks" }
      ] }
    ]
  },
  {
    "id": "dean", "word": "dean", "phonetic": "/diːn/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "（大学的）院长；系主任", "examples": [
        { "en": "The dean gave a short speech to welcome the new students.", "zh": "院长作了简短的讲话，欢迎新生。", "hl": "dean" }
      ] }
    ]
  },
  {
    "id": "bullet", "word": "bullet", "phonetic": "/ˈbʊlɪt/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "子弹", "examples": [
        { "en": "The bullet missed his heart by only a few inches.", "zh": "子弹离他的心脏只差几英寸。", "hl": "bullet" }
      ] }
    ]
  },
  {
    "id": "inflation", "word": "inflation", "phonetic": "/ɪnˈfleɪʃn/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "通货膨胀", "examples": [
        { "en": "High inflation makes it hard for families to save money.", "zh": "严重的通货膨胀让家庭很难存下钱。", "hl": "inflation" }
      ] }
    ]
  },
  {
    "id": "consider", "word": "consider", "phonetic": "/kənˈsɪdər/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "考虑", "examples": [
        { "en": "She is considering studying abroad after she finishes college.", "zh": "她正在考虑大学毕业后出国留学。", "hl": "considering" }
      ] },
      { "pos": "v.", "zh": "认为；看作", "examples": [
        { "en": "Most people consider him the best player on the team.", "zh": "大多数人认为他是队里最好的球员。", "hl": "consider" }
      ] }
    ]
  },
  {
    "id": "well-known", "word": "well-known", "phonetic": "/ˌwel ˈnoʊn/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "著名的；众所周知的", "examples": [
        { "en": "The city is well-known for its beautiful beaches and friendly people.", "zh": "这座城市以美丽的海滩和友好的居民而闻名。", "hl": "well-known" }
      ] }
    ]
  },
  {
    "id": "finding", "word": "finding", "phonetic": "/ˈfaɪndɪŋ/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "研究结果；发现（常用复数）", "examples": [
        { "en": "The findings of the study surprised many scientists around the world.", "zh": "这项研究的结果让世界各地的许多科学家感到惊讶。", "hl": "findings" }
      ] }
    ]
  },
  {
    "id": "your", "word": "your", "phonetic": "/jʊr/", "unit": 1,
    "senses": [
      { "pos": "pron.", "zh": "你的；你们的（后面接名词）", "examples": [
        { "en": "Don't forget to write your name at the top of the paper.", "zh": "别忘了在试卷最上面写上你的名字。", "hl": "your" }
      ] }
    ]
  },
  {
    "id": "benefit", "word": "benefit", "phonetic": "/ˈbenɪfɪt/", "unit": 1,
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
    "id": "bank", "word": "bank", "phonetic": "/bæŋk/", "unit": 1,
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
    "id": "goose", "word": "goose", "phonetic": "/ɡuːs/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "鹅", "examples": [
        { "en": "A group of geese swam slowly across the quiet lake.", "zh": "一群鹅慢慢地游过平静的湖面。", "hl": "geese" }
      ] }
    ]
  },
  {
    "id": "month", "word": "month", "phonetic": "/mʌnθ/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "月；月份", "examples": [
        { "en": "My brother will get married at the end of next month.", "zh": "我哥哥下个月底要结婚了。", "hl": "month" }
      ] }
    ]
  },
  {
    "id": "consequently", "word": "consequently", "phonetic": "/ˈkɑːnsɪkwentli/", "unit": 1,
    "senses": [
      { "pos": "adv.", "zh": "因此，结果是", "examples": [
        { "en": "He missed the last bus and consequently had to walk home.", "zh": "他错过了末班车，因此只好走路回家。", "hl": "consequently" }
      ] }
    ]
  },
  {
    "id": "passage", "word": "passage", "phonetic": "/ˈpæsɪdʒ/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "（文章的）一段；段落", "examples": [
        { "en": "Read the passage carefully and then answer the questions below.", "zh": "仔细阅读这段文章，然后回答下面的问题。", "hl": "passage" }
      ] },
      { "pos": "n.", "zh": "通道；走廊", "examples": [
        { "en": "A narrow passage leads from the kitchen to the back garden.", "zh": "一条狭窄的通道从厨房通向后花园。", "hl": "passage" }
      ] }
    ]
  },
  {
    "id": "noun", "word": "noun", "phonetic": "/naʊn/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "名词", "examples": [
        { "en": "The word \"information\" is a noun that has no plural form.", "zh": "“information”这个词是名词，没有复数形式。", "hl": "noun" }
      ] }
    ]
  },
  {
    "id": "jeep", "word": "jeep", "phonetic": "/dʒiːp/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "吉普车", "examples": [
        { "en": "They drove a jeep through the desert to reach the village.", "zh": "他们开着吉普车穿过沙漠，到了那个村庄。", "hl": "jeep" }
      ] }
    ]
  },
  {
    "id": "banquet", "word": "banquet", "phonetic": "/ˈbæŋkwɪt/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "宴会", "examples": [
        { "en": "More than two hundred guests attended the banquet at the hotel.", "zh": "两百多位客人参加了在酒店举行的宴会。", "hl": "banquet" }
      ] }
    ]
  },
  {
    "id": "apartment", "word": "apartment", "phonetic": "/əˈpɑːrtmənt/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "公寓；（公寓里的）一套房间", "examples": [
        { "en": "She shares a small apartment near the campus with two friends.", "zh": "她和两个朋友在校园附近合租了一套小公寓。", "hl": "apartment" }
      ] }
    ]
  },
  {
    "id": "terrific", "word": "terrific", "phonetic": "/təˈrɪfɪk/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "极好的；了不起的", "examples": [
        { "en": "You did a terrific job on your first presentation.", "zh": "你的第一次演讲做得棒极了。", "hl": "terrific" }
      ] }
    ]
  },
  {
    "id": "moral", "word": "moral", "phonetic": "/ˈmɔːrəl/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "道德的", "examples": [
        { "en": "Parents should teach their children moral values from an early age.", "zh": "父母应该从小就培养孩子的道德观念。", "hl": "moral" }
      ] },
      { "pos": "n.", "zh": "寓意；教训", "examples": [
        { "en": "The moral of the story is that honesty always pays.", "zh": "这个故事的寓意是：诚实总会有回报。", "hl": "moral" }
      ] }
    ]
  },
  {
    "id": "muddy", "word": "muddy", "phonetic": "/ˈmʌdi/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "泥泞的；沾满泥的", "examples": [
        { "en": "Please take off your muddy shoes before you come in.", "zh": "进来之前请把沾满泥的鞋脱掉。", "hl": "muddy" }
      ] }
    ]
  },
  {
    "id": "disastrous", "word": "disastrous", "phonetic": "/dɪˈzæstrəs/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "灾难性的；极糟的", "examples": [
        { "en": "The heavy rain had a disastrous effect on this year's harvest.", "zh": "这场大雨给今年的收成造成了灾难性的影响。", "hl": "disastrous" }
      ] }
    ]
  },
  {
    "id": "familiar", "word": "familiar", "phonetic": "/fəˈmɪljər/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "熟悉的；通晓的", "examples": [
        { "en": "The old man's face looked familiar, but I couldn't remember his name.", "zh": "那位老人看起来很面熟，但我想不起他的名字。", "hl": "familiar" },
        { "en": "Are you familiar with the rules of this game?", "zh": "你熟悉这个游戏的规则吗？", "hl": "familiar" }
      ] }
    ]
  },
  {
    "id": "consume", "word": "consume", "phonetic": "/kənˈsuːm/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "消耗；消费", "examples": [
        { "en": "This new machine consumes much less power than the old one.", "zh": "这台新机器比旧的耗电少得多。", "hl": "consumes" }
      ] }
    ]
  },
  {
    "id": "station", "word": "station", "phonetic": "/ˈsteɪʃn/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "车站", "examples": [
        { "en": "I will meet you at the train station at six o'clock.", "zh": "六点钟我在火车站接你。", "hl": "station" }
      ] },
      { "pos": "n.", "zh": "（广播、电视）台；（警察等的）局，所", "examples": [
        { "en": "The radio station plays classical music in the evening.", "zh": "这家广播电台晚上播放古典音乐。", "hl": "station" }
      ] }
    ]
  },
  {
    "id": "heroine", "word": "heroine", "phonetic": "/ˈheroʊɪn/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "女主角；女英雄", "examples": [
        { "en": "The heroine of the novel is a poor but brave girl.", "zh": "这部小说的女主角是一个贫穷但勇敢的女孩。", "hl": "heroine" }
      ] }
    ]
  },
  {
    "id": "clean", "word": "clean", "phonetic": "/kliːn/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "干净的；清洁的", "examples": [
        { "en": "Keep your room clean and put your books in order.", "zh": "保持房间干净，把书摆放整齐。", "hl": "clean" }
      ] },
      { "pos": "v.", "zh": "打扫；弄干净", "examples": [
        { "en": "We take turns cleaning the kitchen after dinner every day.", "zh": "我们每天晚饭后轮流打扫厨房。", "hl": "cleaning" }
      ] }
    ]
  },
  {
    "id": "battalion", "word": "battalion", "phonetic": "/bəˈtæliən/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "（军队的）营", "examples": [
        { "en": "The battalion of about six hundred soldiers reached the town before dark.", "zh": "这个约六百人的营在天黑前到达了小镇。", "hl": "battalion" }
      ] }
    ]
  },
  {
    "id": "attribute", "word": "attribute", "phonetic": "v. /əˈtrɪbjuːt/；n. /ˈætrɪbjuːt/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "把…归因于", "examples": [] },
      { "pos": "n.", "zh": "属性", "examples": [] }
    ]
  },
  {
    "id": "inquire", "word": "inquire", "phonetic": "/ɪnˈkwaɪə/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "打听，询问；调查", "examples": [] }
    ]
  },
  {
    "id": "aside", "word": "aside", "phonetic": "/əˈsaɪd/", "unit": 1,
    "senses": [
      { "pos": "adv.", "zh": "在旁边，到旁边", "examples": [] }
    ]
  },
  {
    "id": "permanent", "word": "permanent", "phonetic": "/ˈpɜːmənənt/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "永久的，持久的", "examples": [] }
    ]
  },
  {
    "id": "spin", "word": "spin", "phonetic": "/spɪn/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "（使）旋转；纺（线）", "examples": [] },
      { "pos": "n.", "zh": "旋转", "examples": [] }
    ]
  },
  {
    "id": "complaint", "word": "complaint", "phonetic": "/kəmˈpleɪnt/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "抱怨；怨言；控告", "examples": [] }
    ]
  },
  {
    "id": "disk", "word": "disk", "phonetic": "/dɪsk/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "圆盘，唱片；磁盘", "examples": [] }
    ]
  },
  {
    "id": "display", "word": "display", "phonetic": "/dɪˈspleɪ/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "陈列，展览；显示", "examples": [] },
      { "pos": "n.", "zh": "展览，陈列", "examples": [] }
    ]
  },
  {
    "id": "bury", "word": "bury", "phonetic": "/ˈberi/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "埋葬，葬；埋藏", "examples": [] }
    ]
  },
  {
    "id": "clockwise", "word": "clockwise", "phonetic": "/ˈklɑːkwaɪz/", "unit": 1,
    "senses": [
      { "pos": "adv.", "zh": "顺时针方向地", "examples": [] },
      { "pos": "adj.", "zh": "顺时针的", "examples": [] }
    ]
  },
  {
    "id": "protect", "word": "protect", "phonetic": "/prəˈtekt/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "保护，保卫", "examples": [] }
    ]
  },
  {
    "id": "childish", "word": "childish", "phonetic": "/ˈtʃaɪldɪʃ/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "孩子的；幼稚的", "examples": [] }
    ]
  },
  {
    "id": "guy", "word": "guy", "phonetic": "/ɡaɪ/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "家伙，小伙子；（复数）大伙儿", "examples": [] }
    ]
  },
  {
    "id": "forge", "word": "forge", "phonetic": "/fɔːrdʒ/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "锻造；伪造；建立（关系）", "examples": [] },
      { "pos": "n.", "zh": "铁匠铺", "examples": [] }
    ]
  },
  {
    "id": "brilliant", "word": "brilliant", "phonetic": "/ˈbrɪljənt/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "才华横溢的，杰出的；明亮的", "examples": [] }
    ]
  },
  {
    "id": "grandfather", "word": "grandfather", "phonetic": "/ˈɡrændˌfɑːðə/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "祖父；外祖父", "examples": [] }
    ]
  },
  {
    "id": "manual", "word": "manual", "phonetic": "/ˈmænjuəl/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "体力的；手动的", "examples": [] },
      { "pos": "n.", "zh": "手册", "examples": [] }
    ]
  },
  {
    "id": "campus", "word": "campus", "phonetic": "/ˈkæmpəs/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "校园，学校场地", "examples": [] }
    ]
  },
  {
    "id": "whole", "word": "whole", "phonetic": "/həʊl/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "完整的", "examples": [] },
      { "pos": "n.", "zh": "全部", "examples": [] }
    ]
  },
  {
    "id": "cup", "word": "cup", "phonetic": "/kʌp/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "杯子；（一）杯；奖杯", "examples": [] }
    ]
  },
  {
    "id": "wrinkle", "word": "wrinkle", "phonetic": "/ˈrɪŋkl/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "皱纹", "examples": [] },
      { "pos": "v.", "zh": "起皱纹", "examples": [] }
    ]
  },
  {
    "id": "vocation", "word": "vocation", "phonetic": "/voʊˈkeɪʃn/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "职业；使命感", "examples": [] }
    ]
  },
  {
    "id": "emit", "word": "emit", "phonetic": "/ɪˈmɪt/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "散发；发射；发表", "examples": [] }
    ]
  },
  {
    "id": "tablet", "word": "tablet", "phonetic": "/ˈtæblɪt/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "药片；平板电脑；碑，匾", "examples": [] }
    ]
  },
  {
    "id": "browse", "word": "browse", "phonetic": "/braʊz/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "浏览；随便看看", "examples": [] }
    ]
  },
  {
    "id": "library", "word": "library", "phonetic": "/ˈlaɪbrəri/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "图书馆；藏书", "examples": [] }
    ]
  },
  {
    "id": "rural", "word": "rural", "phonetic": "/ˈrʊərəl/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "农村的，田园的", "examples": [] }
    ]
  },
  {
    "id": "therefore", "word": "therefore", "phonetic": "/ˈðeəfɔː/", "unit": 1,
    "senses": [
      { "pos": "adv.", "zh": "因此，所以", "examples": [] }
    ]
  },
  {
    "id": "wax", "word": "wax", "phonetic": "/wæks/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "蜡，蜂蜡", "examples": [] }
    ]
  },
  {
    "id": "pants", "word": "pants", "phonetic": "/pænts/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "（美）裤子；（英）内裤", "examples": [] }
    ]
  },
  {
    "id": "whistle", "word": "whistle", "phonetic": "/ˈwɪsl/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "口哨", "examples": [] },
      { "pos": "v.", "zh": "吹口哨", "examples": [] }
    ]
  },
  {
    "id": "vacancy", "word": "vacancy", "phonetic": "/ˈveɪkənsi/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "（职位）空缺；（旅馆的）空房", "examples": [] }
    ]
  },
  {
    "id": "outline", "word": "outline", "phonetic": "/ˈaʊtlaɪn/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "大纲，概要；轮廓", "examples": [] },
      { "pos": "v.", "zh": "概述", "examples": [] }
    ]
  },
  {
    "id": "pack", "word": "pack", "phonetic": "/pæk/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "打包，收拾（行李）；挤满", "examples": [] },
      { "pos": "n.", "zh": "包；（一）包", "examples": [] }
    ]
  },
  {
    "id": "private", "word": "private", "phonetic": "/ˈpraɪvɪt/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "私人的；私下的", "examples": [] }
    ]
  },
  {
    "id": "conservative", "word": "conservative", "phonetic": "/kənˈsɜːvətɪv/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "保守的", "examples": [] },
      { "pos": "n.", "zh": "保守的人", "examples": [] }
    ]
  },
  {
    "id": "spiritual", "word": "spiritual", "phonetic": "/ˈspɪrɪtjuəl/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "精神的，心灵的", "examples": [] }
    ]
  },
  {
    "id": "involve", "word": "involve", "phonetic": "/ɪnˈvɒlv/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "包含，需要；使参与；牵涉", "examples": [] }
    ]
  },
  {
    "id": "again", "word": "again", "phonetic": "/əˈɡen/", "unit": 1,
    "senses": [
      { "pos": "adv.", "zh": "又一次；而且", "examples": [] }
    ]
  },
  {
    "id": "breadth", "word": "breadth", "phonetic": "/bredθ/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "宽度，幅度；幅面", "examples": [] }
    ]
  },
  {
    "id": "sightseeing", "word": "sightseeing", "phonetic": "/ˈsaɪtsiːɪŋ/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "观光，游览", "examples": [] }
    ]
  },
  {
    "id": "gather", "word": "gather", "phonetic": "/ˈɡæðə/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "聚集；集合；收集", "examples": [] }
    ]
  },
  {
    "id": "spare", "word": "spare", "phonetic": "/speə/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "空闲的；备用的；多余的", "examples": [] },
      { "pos": "v.", "zh": "抽出（时间、钱）；节约", "examples": [] }
    ]
  },
  {
    "id": "sweep", "word": "sweep", "phonetic": "/swiːp/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "扫；刮起；扫过", "examples": [] }
    ]
  },
  {
    "id": "circus", "word": "circus", "phonetic": "/ˈsɜːrkəs/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "马戏团，马戏表演", "examples": [] }
    ]
  },
  {
    "id": "grief", "word": "grief", "phonetic": "/ɡriːf/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "悲伤，悲痛", "examples": [] }
    ]
  },
  {
    "id": "servant", "word": "servant", "phonetic": "/ˈsɜːvənt/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "仆人，佣人，雇工", "examples": [] }
    ]
  },
  {
    "id": "function", "word": "function", "phonetic": "/ˈfʌŋkʃən/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "功能；职务；函数", "examples": [] },
      { "pos": "v.", "zh": "运转，起作用", "examples": [] }
    ]
  },
  {
    "id": "foundation", "word": "foundation", "phonetic": "/faʊnˈdeɪʃən/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "基础；地基；基金", "examples": [] }
    ]
  },
  {
    "id": "requirement", "word": "requirement", "phonetic": "/rɪˈkwaɪəmənt/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "需要；要求", "examples": [] }
    ]
  },
  {
    "id": "concern", "word": "concern", "phonetic": "/kənˈsɜːn/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "涉及，关系到；使担心", "examples": [] },
      { "pos": "n.", "zh": "担忧；关心（的事）", "examples": [] }
    ]
  },
  {
    "id": "profit", "word": "profit", "phonetic": "/ˈprɒfɪt/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "益处；利润", "examples": [] },
      { "pos": "v.", "zh": "得益", "examples": [] }
    ]
  },
  {
    "id": "cage", "word": "cage", "phonetic": "/keɪdʒ/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "笼；鸟笼，囚笼", "examples": [] }
    ]
  },
  {
    "id": "wheel", "word": "wheel", "phonetic": "/wiːl/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "轮子，车轮；方向盘", "examples": [] }
    ]
  },
  {
    "id": "treasure", "word": "treasure", "phonetic": "/ˈtreʒə/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "财富；珍宝", "examples": [] },
      { "pos": "v.", "zh": "珍视", "examples": [] }
    ]
  },
  {
    "id": "ward", "word": "ward", "phonetic": "/wɔːrd/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "病房；行政区", "examples": [] },
      { "pos": "v.", "zh": "（与 off 连用）避开，挡住", "examples": [] }
    ]
  },
  {
    "id": "afternoon", "word": "afternoon", "phonetic": "/ˌɑːftəˈnuːn/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "下午，午后", "examples": [] }
    ]
  },
  {
    "id": "seize", "word": "seize", "phonetic": "/siːz/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "抓住，逮捕；夺取", "examples": [] }
    ]
  },
  {
    "id": "download", "word": "download", "phonetic": "/ˈdaʊnloʊd/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "下载", "examples": [] },
      { "pos": "n.", "zh": "下载（的文件）", "examples": [] }
    ]
  },
  {
    "id": "photograph", "word": "photograph", "phonetic": "/ˈfəʊtəɡrɑːf/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "照片，相片", "examples": [] }
    ]
  },
  {
    "id": "odd", "word": "odd", "phonetic": "/ɒd/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "奇怪的；奇数的；单只的", "examples": [] }
    ]
  },
  {
    "id": "release", "word": "release", "phonetic": "/rɪˈliːs/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "释放；发布，发行；放松", "examples": [] },
      { "pos": "n.", "zh": "释放；发布", "examples": [] }
    ]
  },
  {
    "id": "brochure", "word": "brochure", "phonetic": "/broʊˈʃʊr/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "小册子", "examples": [] }
    ]
  },
  {
    "id": "oversee", "word": "oversee", "phonetic": "/ˌoʊvərˈsiː/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "监督，监管", "examples": [] }
    ]
  },
  {
    "id": "destruction", "word": "destruction", "phonetic": "/dɪsˈtrʌkʃən/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "破坏，毁灭，消灭", "examples": [] }
    ]
  },
  {
    "id": "foreign", "word": "foreign", "phonetic": "/ˈfɒrɪn/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "外国的；外来的", "examples": [] }
    ]
  },
  {
    "id": "failure", "word": "failure", "phonetic": "/ˈfeɪljə/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "失败；失败的人", "examples": [] }
    ]
  },
  {
    "id": "software", "word": "software", "phonetic": "/ˈsɔːftwer/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "软件", "examples": [] }
    ]
  },
  {
    "id": "feature", "word": "feature", "phonetic": "/ˈfiːtʃə/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "特征，特色；（报刊的）特写", "examples": [] },
      { "pos": "v.", "zh": "以…为特色", "examples": [] }
    ]
  },
  {
    "id": "ware", "word": "ware", "phonetic": "/wer/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "（某种材料的）制品，器皿；（复数）商品", "examples": [] }
    ]
  },
  {
    "id": "ride", "word": "ride", "phonetic": "/raɪd/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "骑马，乘车", "examples": [] },
      { "pos": "n.", "zh": "骑马，乘车", "examples": [] }
    ]
  },
  {
    "id": "jealous", "word": "jealous", "phonetic": "/ˈdʒeləs/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "妒忌的；猜疑的", "examples": [] }
    ]
  },
  {
    "id": "move", "word": "move", "phonetic": "/muːv/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "移动；搬家；感动", "examples": [] },
      { "pos": "n.", "zh": "行动，步骤；移动", "examples": [] }
    ]
  },
  {
    "id": "fashionable", "word": "fashionable", "phonetic": "/ˈfæʃənəbl/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "流行的，时髦的", "examples": [] }
    ]
  },
  {
    "id": "taste", "word": "taste", "phonetic": "/teɪst/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "尝；尝起来", "examples": [] },
      { "pos": "n.", "zh": "味道；味觉；品味，爱好", "examples": [] }
    ]
  },
  {
    "id": "association", "word": "association", "phonetic": "/əˌsəʊsɪˈeɪʃən/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "协会，团体；联想；关联", "examples": [] }
    ]
  },
  {
    "id": "thirty", "word": "thirty", "phonetic": "/ˈθɜːti/", "unit": 1,
    "senses": [
      { "pos": "num.", "zh": "三十，三十个", "examples": [] }
    ]
  },
  {
    "id": "sky", "word": "sky", "phonetic": "/skaɪ/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "天，天空", "examples": [] }
    ]
  },
  {
    "id": "farewell", "word": "farewell", "phonetic": "/ˌfeəˈwel/", "unit": 1,
    "senses": [
      { "pos": "int.", "zh": "再会", "examples": [] },
      { "pos": "n.", "zh": "告别", "examples": [] }
    ]
  },
  {
    "id": "pet", "word": "pet", "phonetic": "/pet/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "宠物；受宠的人", "examples": [] },
      { "pos": "adj.", "zh": "宠爱的", "examples": [] }
    ]
  },
  {
    "id": "automate", "word": "automate", "phonetic": "/ˈɔːtəmeɪt/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "使自动化", "examples": [] }
    ]
  },
  {
    "id": "evening", "word": "evening", "phonetic": "/ˈiːvnɪŋ/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "傍晚，黄昏，晚上", "examples": [] }
    ]
  },
  {
    "id": "descent", "word": "descent", "phonetic": "/dɪˈsent/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "下降；血统，出身", "examples": [] }
    ]
  },
  {
    "id": "inn", "word": "inn", "phonetic": "/ɪn/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "小旅店；小酒店", "examples": [] }
    ]
  },
  {
    "id": "frog", "word": "frog", "phonetic": "/frɒɡ/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "青蛙", "examples": [] }
    ]
  },
  {
    "id": "topic", "word": "topic", "phonetic": "/ˈtɒpɪk/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "题目，论题，话题", "examples": [] }
    ]
  },
  {
    "id": "land", "word": "land", "phonetic": "/lænd/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "陆地；土地", "examples": [] },
      { "pos": "v.", "zh": "上岸；降落", "examples": [] }
    ]
  },
  {
    "id": "reward", "word": "reward", "phonetic": "/rɪˈwɔːd/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "报酬，奖赏", "examples": [] },
      { "pos": "v.", "zh": "奖励，报答", "examples": [] }
    ]
  },
  {
    "id": "conceal", "word": "conceal", "phonetic": "/kənˈsiːl/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "把…隐藏起来", "examples": [] }
    ]
  },
  {
    "id": "format", "word": "format", "phonetic": "/ˈfɔːrmæt/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "格式；形式，版式", "examples": [] },
      { "pos": "v.", "zh": "使格式化", "examples": [] }
    ]
  },
  {
    "id": "brand-new", "word": "brand-new", "phonetic": "/ˌbræn ˈnuː/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "全新的", "examples": [] }
    ]
  },
  {
    "id": "curriculum", "word": "curriculum", "phonetic": "/kəˈrɪkjələm/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "（全部）课程", "examples": [] }
    ]
  },
  {
    "id": "allowance", "word": "allowance", "phonetic": "/əˈlaʊəns/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "津贴，补助；零花钱", "examples": [] }
    ]
  },
  {
    "id": "piece", "word": "piece", "phonetic": "/piːs/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "碎片，块；（一）件，（一）篇", "examples": [] },
      { "pos": "v.", "zh": "拼合", "examples": [] }
    ]
  },
  {
    "id": "romantic", "word": "romantic", "phonetic": "/rəˈmæntɪk/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "浪漫的；传奇的", "examples": [] }
    ]
  },
  {
    "id": "comb", "word": "comb", "phonetic": "/kəʊm/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "梳子", "examples": [] },
      { "pos": "v.", "zh": "梳理", "examples": [] }
    ]
  },
  {
    "id": "aspect", "word": "aspect", "phonetic": "/ˈæspekt/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "方面；样子，外表", "examples": [] }
    ]
  },
  {
    "id": "bankrupt", "word": "bankrupt", "phonetic": "/ˈbæŋkrʌpt/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "破产的", "examples": [] },
      { "pos": "v.", "zh": "使破产", "examples": [] }
    ]
  },
  {
    "id": "holy", "word": "holy", "phonetic": "/ˈhəʊli/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "神圣的；圣洁的", "examples": [] }
    ]
  },
  {
    "id": "resolute", "word": "resolute", "phonetic": "/ˈrezəluːt/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "坚决的，果断的", "examples": [] }
    ]
  },
  {
    "id": "grocery", "word": "grocery", "phonetic": "/ˈɡrəʊsəri/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "食品杂货店", "examples": [] }
    ]
  },
  {
    "id": "centigrade", "word": "centigrade", "phonetic": "/ˈsentɪɡreɪd/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "摄氏的", "examples": [] }
    ]
  },
  {
    "id": "refusal", "word": "refusal", "phonetic": "/rɪˈfjuːzəl/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "拒绝", "examples": [] }
    ]
  },
  {
    "id": "bed", "word": "bed", "phonetic": "/bed/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "床，床位；花坛；河床", "examples": [] }
    ]
  },
  {
    "id": "integrate", "word": "integrate", "phonetic": "/ˈɪntɪɡreɪt/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "使结合，使成为一体；融入", "examples": [] }
    ]
  },
  {
    "id": "reliable", "word": "reliable", "phonetic": "/rɪˈlaɪəbl/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "可靠的，可信赖的", "examples": [] }
    ]
  },
  {
    "id": "cheat", "word": "cheat", "phonetic": "/tʃiːt/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "欺骗；（考试）作弊", "examples": [] },
      { "pos": "n.", "zh": "骗子；欺骗行为", "examples": [] }
    ]
  },
  {
    "id": "metro", "word": "metro", "phonetic": "/ˈmetroʊ/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "地铁", "examples": [] }
    ]
  },
  {
    "id": "persuade", "word": "persuade", "phonetic": "/pəˈsweɪd/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "说服，劝服", "examples": [] }
    ]
  },
  {
    "id": "universe", "word": "universe", "phonetic": "/ˈjuːnɪvɜːs/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "宇宙，世界", "examples": [] }
    ]
  },
  {
    "id": "widen", "word": "widen", "phonetic": "/ˈwaɪdn/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "加宽；变宽", "examples": [] }
    ]
  },
  {
    "id": "striking", "word": "striking", "phonetic": "/ˈstraɪkɪŋ/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "显著的，惊人的；引人注目的", "examples": [] }
    ]
  },
  {
    "id": "suburb", "word": "suburb", "phonetic": "/ˈsʌbɜːb/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "郊区，郊外，近郊", "examples": [] }
    ]
  },
  {
    "id": "plate", "word": "plate", "phonetic": "/pleɪt/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "盘子；板，金属片", "examples": [] },
      { "pos": "v.", "zh": "电镀", "examples": [] }
    ]
  },
  {
    "id": "wireless", "word": "wireless", "phonetic": "/ˈwaɪəlɪs/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "不用电线的，无线的", "examples": [] }
    ]
  },
  {
    "id": "air", "word": "air", "phonetic": "/eə/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "空气；空中；外观", "examples": [] }
    ]
  },
  {
    "id": "diverse", "word": "diverse", "phonetic": "/daɪˈvɜːs/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "不一样的，相异的", "examples": [] }
    ]
  },
  {
    "id": "cautious", "word": "cautious", "phonetic": "/ˈkɔːʃəs/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "谨慎的，小心的", "examples": [] }
    ]
  },
  {
    "id": "deposit", "word": "deposit", "phonetic": "/dɪˈpɒzɪt/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "存（钱）；存放；使沉淀", "examples": [] },
      { "pos": "n.", "zh": "存款；押金，定金", "examples": [] }
    ]
  },
  {
    "id": "essence", "word": "essence", "phonetic": "/ˈesns/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "本质，精髓；香精", "examples": [] }
    ]
  },
  {
    "id": "demonstrate", "word": "demonstrate", "phonetic": "/ˈdemənstreɪt/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "证明，说明；示范，演示；示威游行", "examples": [] }
    ]
  },
  {
    "id": "valuable", "word": "valuable", "phonetic": "/ˈvæljuəbl/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "值钱的；有价值的；宝贵的", "examples": [] }
    ]
  },
  {
    "id": "journalist", "word": "journalist", "phonetic": "/ˈdʒɜːnəlɪst/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "记者，新闻工作者", "examples": [] }
    ]
  },
  {
    "id": "bride", "word": "bride", "phonetic": "/braɪd/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "新娘", "examples": [] }
    ]
  },
  {
    "id": "toward", "word": "toward", "phonetic": "/tɔːrd/", "unit": 1,
    "senses": [
      { "pos": "prep.", "zh": "向，朝；对于；将近", "examples": [] }
    ]
  },
  {
    "id": "guilt", "word": "guilt", "phonetic": "/ɡɪlt/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "内疚；有罪", "examples": [] }
    ]
  },
  {
    "id": "smartphone", "word": "smartphone", "phonetic": "/ˈsmɑːrtfoʊn/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "智能手机", "examples": [] }
    ]
  },
  {
    "id": "April", "word": "April", "phonetic": "/ˈeɪprəl/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "四月", "examples": [] }
    ]
  },
  {
    "id": "support", "word": "support", "phonetic": "/səˈpɔːt/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "支持；支撑；供养", "examples": [] },
      { "pos": "n.", "zh": "支持；支撑物", "examples": [] }
    ]
  },
  {
    "id": "percentage", "word": "percentage", "phonetic": "/pəˈsentɪdʒ/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "百分比，百分率", "examples": [] }
    ]
  },
  {
    "id": "complicate", "word": "complicate", "phonetic": "/ˈkɒmplɪkeɪt/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "使复杂", "examples": [] }
    ]
  },
  {
    "id": "cool", "word": "cool", "phonetic": "/kuːl/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "凉的，凉爽的；冷静的；酷的", "examples": [] },
      { "pos": "v.", "zh": "（使）变凉", "examples": [] }
    ]
  },
  {
    "id": "profession", "word": "profession", "phonetic": "/prəˈfeʃən/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "职业", "examples": [] }
    ]
  },
  {
    "id": "sum", "word": "sum", "phonetic": "/sʌm/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "总数；金额", "examples": [] },
      { "pos": "v.", "zh": "共计", "examples": [] }
    ]
  },
  {
    "id": "thick", "word": "thick", "phonetic": "/θɪk/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "厚的；粗的；浓的，密的", "examples": [] }
    ]
  },
  {
    "id": "bad", "word": "bad", "phonetic": "/bæd/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "坏的，恶的；严重的", "examples": [] }
    ]
  },
  {
    "id": "draw", "word": "draw", "phonetic": "/drɔː/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "画；拉，拖；吸引；得出（结论）", "examples": [] }
    ]
  },
  {
    "id": "divorce", "word": "divorce", "phonetic": "/dɪˈvɔːs/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "离婚，离异", "examples": [] },
      { "pos": "v.", "zh": "离婚", "examples": [] }
    ]
  },
  {
    "id": "patience", "word": "patience", "phonetic": "/ˈpeɪʃəns/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "耐心，忍耐", "examples": [] }
    ]
  },
  {
    "id": "expel", "word": "expel", "phonetic": "/ɪkˈspel/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "开除，驱逐；排出", "examples": [] }
    ]
  },
  // ==================== List 2 ====================
  {
    "id": "algebra", "word": "algebra", "phonetic": "/ˈældʒɪbrə/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "代数", "examples": [] }
    ]
  },
  {
    "id": "rely", "word": "rely", "phonetic": "/rɪˈlaɪ/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "依赖，依靠；信赖", "examples": [] }
    ]
  },
  {
    "id": "statue", "word": "statue", "phonetic": "/ˈstætʃuː/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "塑像，雕像，铸像", "examples": [] }
    ]
  },
  {
    "id": "competitive", "word": "competitive", "phonetic": "/kəmˈpetətɪv/", "unit": 2,
    "senses": [
      { "pos": "adj.", "zh": "竞争的；有竞争力的", "examples": [] }
    ]
  },
  {
    "id": "jacket", "word": "jacket", "phonetic": "/ˈdʒækɪt/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "短上衣，夹克衫", "examples": [] }
    ]
  },
  {
    "id": "development", "word": "development", "phonetic": "/dɪˈveləpmənt/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "发展；开发；生长", "examples": [] }
    ]
  },
  {
    "id": "lip", "word": "lip", "phonetic": "/lɪp/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "嘴唇", "examples": [] }
    ]
  },
  {
    "id": "peanut", "word": "peanut", "phonetic": "/ˈpiːnʌt/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "花生", "examples": [] }
    ]
  },
  {
    "id": "achievement", "word": "achievement", "phonetic": "/əˈtʃiːvmənt/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "完成；成就，成绩", "examples": [] }
    ]
  },
  {
    "id": "qualification", "word": "qualification", "phonetic": "/ˌkwɑːlɪfɪˈkeɪʃn/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "资格，学历；限定条件", "examples": [] }
    ]
  },
  {
    "id": "ultimate", "word": "ultimate", "phonetic": "/ˈʌltɪmɪt/", "unit": 2,
    "senses": [
      { "pos": "adj.", "zh": "最后的，最终的；根本的", "examples": [] }
    ]
  },
  {
    "id": "distinguish", "word": "distinguish", "phonetic": "/dɪsˈtɪŋɡwɪʃ/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "区别，辨别，识别", "examples": [] }
    ]
  },
  {
    "id": "junior", "word": "junior", "phonetic": "/ˈdʒuːnjə/", "unit": 2,
    "senses": [
      { "pos": "adj.", "zh": "年少的；地位较低的", "examples": [] },
      { "pos": "n.", "zh": "晚辈", "examples": [] }
    ]
  },
  {
    "id": "kite", "word": "kite", "phonetic": "/kaɪt/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "风筝", "examples": [] }
    ]
  },
  {
    "id": "culture", "word": "culture", "phonetic": "/ˈkʌltʃə/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "文化，文明；教养", "examples": [] }
    ]
  },
  {
    "id": "formation", "word": "formation", "phonetic": "/fɔːˈmeɪʃən/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "形成；构成；形成物", "examples": [] }
    ]
  },
  {
    "id": "explanation", "word": "explanation", "phonetic": "/ˌekspləˈneɪʃən/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "解释，说明；辩解", "examples": [] }
    ]
  },
  {
    "id": "artist", "word": "artist", "phonetic": "/ˈɑːtɪst/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "艺术家，美术家", "examples": [] }
    ]
  },
  {
    "id": "succeed", "word": "succeed", "phonetic": "/səkˈsiːd/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "继…之后；成功", "examples": [] }
    ]
  },
  {
    "id": "rabbit", "word": "rabbit", "phonetic": "/ˈræbɪt/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "兔子，野兔", "examples": [] }
    ]
  },
  {
    "id": "output", "word": "output", "phonetic": "/ˈaʊtpʊt/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "产量；输出量；输出", "examples": [] }
    ]
  },
  {
    "id": "picnic", "word": "picnic", "phonetic": "/ˈpɪknɪk/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "郊游，野餐", "examples": [] },
      { "pos": "v.", "zh": "野餐", "examples": [] }
    ]
  },
  {
    "id": "application", "word": "application", "phonetic": "/ˌæplɪˈkeɪʃən/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "请求，申请；施用", "examples": [] }
    ]
  },
  {
    "id": "recipient", "word": "recipient", "phonetic": "/rɪˈsɪpiənt/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "接受者，收件人", "examples": [] }
    ]
  },
  {
    "id": "eyebrow", "word": "eyebrow", "phonetic": "/ˈaɪbraʊ/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "眉毛", "examples": [] }
    ]
  },
  {
    "id": "lamp", "word": "lamp", "phonetic": "/læmp/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "灯", "examples": [] }
    ]
  },
  {
    "id": "vocabulary", "word": "vocabulary", "phonetic": "/vəˈkæbjʊləri/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "词汇表；词汇，语汇", "examples": [] }
    ]
  },
  {
    "id": "analyze", "word": "analyze", "phonetic": "/ˈænəlaɪz/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "分析，分解，解析", "examples": [] }
    ]
  },
  {
    "id": "caution", "word": "caution", "phonetic": "/ˈkɔːʃn/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "谨慎，小心；警告", "examples": [] },
      { "pos": "v.", "zh": "警告", "examples": [] }
    ]
  },
  {
    "id": "violate", "word": "violate", "phonetic": "/ˈvaɪəleɪt/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "违反，违背；侵犯", "examples": [] }
    ]
  },
  {
    "id": "physicist", "word": "physicist", "phonetic": "/ˈfɪzɪsɪst/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "物理学家", "examples": [] }
    ]
  },
  {
    "id": "interference", "word": "interference", "phonetic": "/ˌɪntəˈfɪərəns/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "干涉，干预；阻碍", "examples": [] }
    ]
  },
  {
    "id": "cock", "word": "cock", "phonetic": "/kɒk/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "公鸡；雄禽；旋塞", "examples": [] }
    ]
  },
  {
    "id": "global", "word": "global", "phonetic": "/ˈɡloʊbl/", "unit": 2,
    "senses": [
      { "pos": "adj.", "zh": "全球的；全面的", "examples": [] }
    ]
  },
  {
    "id": "oval", "word": "oval", "phonetic": "/ˈoʊvl/", "unit": 2,
    "senses": [
      { "pos": "adj.", "zh": "椭圆形的", "examples": [] },
      { "pos": "n.", "zh": "椭圆形", "examples": [] }
    ]
  },
  {
    "id": "pear", "word": "pear", "phonetic": "/peə/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "梨子，梨树", "examples": [] }
    ]
  },
  {
    "id": "studio", "word": "studio", "phonetic": "/ˈstuːdioʊ/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "工作室，画室；演播室，录音室", "examples": [] }
    ]
  },
  {
    "id": "investigate", "word": "investigate", "phonetic": "/ɪnˈvestɪɡeɪt/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "调查", "examples": [] }
    ]
  },
  {
    "id": "regard", "word": "regard", "phonetic": "/rɪˈɡɑːd/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "把…看作；尊敬", "examples": [] }
    ]
  },
  {
    "id": "blank", "word": "blank", "phonetic": "/blæŋk/", "unit": 2,
    "senses": [
      { "pos": "adj.", "zh": "空白的", "examples": [] },
      { "pos": "n.", "zh": "空白", "examples": [] }
    ]
  },
  {
    "id": "offense", "word": "offense", "phonetic": "/əˈfens/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "犯法（行为）；冒犯，得罪", "examples": [] }
    ]
  },
  {
    "id": "abundance", "word": "abundance", "phonetic": "/əˈbʌndəns/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "大量，丰富", "examples": [] }
    ]
  },
  {
    "id": "bus", "word": "bus", "phonetic": "/bʌs/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "公共汽车", "examples": [] }
    ]
  },
  {
    "id": "popular", "word": "popular", "phonetic": "/ˈpɒpjʊlə/", "unit": 2,
    "senses": [
      { "pos": "adj.", "zh": "受欢迎的；民众的；流行的", "examples": [] }
    ]
  },
  {
    "id": "pride", "word": "pride", "phonetic": "/praɪd/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "骄傲；自豪", "examples": [] },
      { "pos": "v.", "zh": "自夸", "examples": [] }
    ]
  },
  {
    "id": "marvel", "word": "marvel", "phonetic": "/ˈmɑːrvl/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "奇迹，令人惊奇的事", "examples": [] },
      { "pos": "v.", "zh": "感到惊奇", "examples": [] }
    ]
  },
  {
    "id": "everybody", "word": "everybody", "phonetic": "/ˈevribɒdi/", "unit": 2,
    "senses": [
      { "pos": "pron.", "zh": "每人，人人（同 everyone）", "examples": [] }
    ]
  },
  {
    "id": "interaction", "word": "interaction", "phonetic": "/ˌɪntərˈækʃən/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "相互作用；干扰", "examples": [] }
    ]
  },
  {
    "id": "such", "word": "such", "phonetic": "/sʌtʃ/", "unit": 2,
    "senses": [
      { "pos": "adj.", "zh": "这样的；如此的…", "examples": [] }
    ]
  },
  {
    "id": "orphan", "word": "orphan", "phonetic": "/ˈɔːfən/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "孤儿", "examples": [] }
    ]
  },
  {
    "id": "editorial", "word": "editorial", "phonetic": "/ˌedɪˈtɔːriəl/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "社论", "examples": [] },
      { "pos": "adj.", "zh": "编辑的", "examples": [] }
    ]
  },
  {
    "id": "conclude", "word": "conclude", "phonetic": "/kənˈkluːd/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "推断出；结束", "examples": [] }
    ]
  },
  {
    "id": "diligent", "word": "diligent", "phonetic": "/ˈdɪlɪdʒənt/", "unit": 2,
    "senses": [
      { "pos": "adj.", "zh": "勤勉的，勤奋的", "examples": [] }
    ]
  },
  {
    "id": "temple", "word": "temple", "phonetic": "/ˈtempl/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "圣堂，神殿，庙宇", "examples": [] }
    ]
  },
  {
    "id": "pollute", "word": "pollute", "phonetic": "/pəˈluːt/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "弄脏，污染，沾污", "examples": [] }
    ]
  },
  {
    "id": "listen", "word": "listen", "phonetic": "/ˈlɪsn/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "听，留神听；听从", "examples": [] }
    ]
  },
  {
    "id": "pork", "word": "pork", "phonetic": "/pɔːk/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "猪肉", "examples": [] }
    ]
  },
  {
    "id": "dialogue", "word": "dialogue", "phonetic": "/ˈdaɪəlɒɡ/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "对话，对白", "examples": [] }
    ]
  },
  {
    "id": "silent", "word": "silent", "phonetic": "/ˈsaɪlənt/", "unit": 2,
    "senses": [
      { "pos": "adj.", "zh": "沉默的；寂静无声的", "examples": [] }
    ]
  },
  {
    "id": "formal", "word": "formal", "phonetic": "/ˈfɔːməl/", "unit": 2,
    "senses": [
      { "pos": "adj.", "zh": "正式的；礼仪上的", "examples": [] }
    ]
  },
  {
    "id": "credit", "word": "credit", "phonetic": "/ˈkredɪt/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "信用贷款；信用；赞扬；学分", "examples": [] }
    ]
  },
  {
    "id": "shake", "word": "shake", "phonetic": "/ʃeɪk/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "摇，使震动", "examples": [] },
      { "pos": "n.", "zh": "摇动", "examples": [] }
    ]
  },
  {
    "id": "correct", "word": "correct", "phonetic": "/kəˈrekt/", "unit": 2,
    "senses": [
      { "pos": "adj.", "zh": "正确的", "examples": [] },
      { "pos": "v.", "zh": "纠正", "examples": [] }
    ]
  },
  {
    "id": "pursuit", "word": "pursuit", "phonetic": "/pəˈsjuːt/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "追赶；追求；事务", "examples": [] }
    ]
  },
  {
    "id": "recover", "word": "recover", "phonetic": "/rɪˈkʌvə/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "重新获得；挽回；恢复，康复", "examples": [] }
    ]
  },
  {
    "id": "horizon", "word": "horizon", "phonetic": "/həˈraɪzn/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "地平线；眼界，见识", "examples": [] }
    ]
  },
  {
    "id": "inspection", "word": "inspection", "phonetic": "/ɪnˈspekʃən/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "检查，审查；检阅", "examples": [] }
    ]
  },
  {
    "id": "technology", "word": "technology", "phonetic": "/tekˈnɒlədʒi/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "工艺学，工艺，技术", "examples": [] }
    ]
  },
  {
    "id": "atmospheric", "word": "atmospheric", "phonetic": "/ˌætməsˈferɪk/", "unit": 2,
    "senses": [
      { "pos": "adj.", "zh": "大气的；大气层的", "examples": [] }
    ]
  },
  {
    "id": "vague", "word": "vague", "phonetic": "/veɪɡ/", "unit": 2,
    "senses": [
      { "pos": "adj.", "zh": "模糊的，含糊的", "examples": [] }
    ]
  },
  {
    "id": "decade", "word": "decade", "phonetic": "/ˈdekeɪd/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "十年，十年期", "examples": [] }
    ]
  },
  {
    "id": "uncover", "word": "uncover", "phonetic": "/ʌnˈkʌvə/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "揭开…的盖子", "examples": [] }
    ]
  },
  {
    "id": "education", "word": "education", "phonetic": "/ˌedjuˈkeɪʃən/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "教育；训导；教育学", "examples": [] }
    ]
  },
  {
    "id": "regulation", "word": "regulation", "phonetic": "/reɡjʊˈleɪʃən/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "规则，规章；管理", "examples": [] }
    ]
  },
  {
    "id": "destination", "word": "destination", "phonetic": "/ˌdestɪˈneɪʃən/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "目的地，终点；目标", "examples": [] }
    ]
  },
  {
    "id": "geometry", "word": "geometry", "phonetic": "/dʒɪˈɒmɪtri/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "几何，几何学", "examples": [] }
    ]
  },
  {
    "id": "aluminum", "word": "aluminum", "phonetic": "/ˌæljuːˈmɪnjəm/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "铝", "examples": [] }
    ]
  },
  {
    "id": "scope", "word": "scope", "phonetic": "/skəʊp/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "范围；余地，机会", "examples": [] }
    ]
  },
  {
    "id": "thumb", "word": "thumb", "phonetic": "/θʌm/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "（大）拇指", "examples": [] }
    ]
  },
  {
    "id": "all", "word": "all", "phonetic": "/ɔːl/", "unit": 2,
    "senses": [
      { "pos": "adj.", "zh": "全部的，所有的", "examples": [] },
      { "pos": "pron.", "zh": "全部，一切", "examples": [] },
      { "pos": "adv.", "zh": "完全，都", "examples": [] }
    ]
  },
  {
    "id": "bush", "word": "bush", "phonetic": "/bʊʃ/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "灌木，灌木丛，矮树", "examples": [] }
    ]
  },
  {
    "id": "fresh", "word": "fresh", "phonetic": "/freʃ/", "unit": 2,
    "senses": [
      { "pos": "adj.", "zh": "新的；新鲜的", "examples": [] }
    ]
  },
  {
    "id": "bulb", "word": "bulb", "phonetic": "/bʌlb/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "电灯泡；球状物", "examples": [] }
    ]
  },
  {
    "id": "possible", "word": "possible", "phonetic": "/ˈpɒsəbl/", "unit": 2,
    "senses": [
      { "pos": "adj.", "zh": "可能的；可能存在的", "examples": [] }
    ]
  },
  {
    "id": "nor", "word": "nor", "phonetic": "/nɔː/", "unit": 2,
    "senses": [
      { "pos": "conj.", "zh": "也不；不", "examples": [] }
    ]
  },
  {
    "id": "site", "word": "site", "phonetic": "/saɪt/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "地点，地基；场所", "examples": [] }
    ]
  },
  {
    "id": "brief", "word": "brief", "phonetic": "/briːf/", "unit": 2,
    "senses": [
      { "pos": "adj.", "zh": "简短的；短暂的", "examples": [] }
    ]
  },
  {
    "id": "tune", "word": "tune", "phonetic": "/tjuːn/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "调子；和谐", "examples": [] },
      { "pos": "v.", "zh": "调谐", "examples": [] }
    ]
  },
  {
    "id": "ghost", "word": "ghost", "phonetic": "/ɡəʊst/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "鬼，灵魂；鬼魂", "examples": [] }
    ]
  },
  {
    "id": "expert", "word": "expert", "phonetic": "/ˈekspɜːt/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "专家", "examples": [] },
      { "pos": "adj.", "zh": "熟练的", "examples": [] }
    ]
  },
  {
    "id": "stomach", "word": "stomach", "phonetic": "/ˈstʌmək/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "胃；肚子；食欲", "examples": [] }
    ]
  },
  {
    "id": "side", "word": "side", "phonetic": "/saɪd/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "边，旁边；一方", "examples": [] }
    ]
  },
  {
    "id": "fool", "word": "fool", "phonetic": "/fuːl/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "蠢人，傻子", "examples": [] },
      { "pos": "v.", "zh": "欺骗", "examples": [] }
    ]
  },
  {
    "id": "seminar", "word": "seminar", "phonetic": "/ˈsemɪnɑːr/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "研讨会；（大学的）研讨课", "examples": [] }
    ]
  },
  {
    "id": "evil", "word": "evil", "phonetic": "/ˈiːvl/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "邪恶；祸害", "examples": [] },
      { "pos": "adj.", "zh": "坏的", "examples": [] }
    ]
  },
  {
    "id": "report", "word": "report", "phonetic": "/rɪˈpɔːt/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "报告；汇报", "examples": [] }
    ]
  },
  {
    "id": "job", "word": "job", "phonetic": "/dʒɒb/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "职业；工作；零活", "examples": [] }
    ]
  },
  {
    "id": "laboratory", "word": "laboratory", "phonetic": "/ˈlæbərətəri/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "实验室，研究室", "examples": [] }
    ]
  },
  {
    "id": "deck", "word": "deck", "phonetic": "/dek/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "甲板；舱面；层面", "examples": [] }
    ]
  },
  {
    "id": "mayor", "word": "mayor", "phonetic": "/meə/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "市长", "examples": [] }
    ]
  },
  {
    "id": "wander", "word": "wander", "phonetic": "/ˈwɒndə/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "漫游；迷路；离题", "examples": [] }
    ]
  },
  {
    "id": "spill", "word": "spill", "phonetic": "/spɪl/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "使溢出；溢出", "examples": [] }
    ]
  },
  {
    "id": "access", "word": "access", "phonetic": "/ˈækses/", "unit": 2,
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
    "id": "seldom", "word": "seldom", "phonetic": "/ˈseldəm/", "unit": 2,
    "senses": [
      { "pos": "adv.", "zh": "很少，不常，难得", "examples": [] }
    ]
  },
  {
    "id": "attorney", "word": "attorney", "phonetic": "/əˈtɜːrni/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "律师", "examples": [] }
    ]
  },
  {
    "id": "torch", "word": "torch", "phonetic": "/tɔːtʃ/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "火炬，火把；手电筒", "examples": [] }
    ]
  },
  {
    "id": "compute", "word": "compute", "phonetic": "/kəmˈpjuːt/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "计算，估计，估算", "examples": [] }
    ]
  },
  {
    "id": "dump", "word": "dump", "phonetic": "/dʌmp/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "倾卸，倾倒；倾销", "examples": [] }
    ]
  },
  {
    "id": "love", "word": "love", "phonetic": "/lʌv/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "爱，喜欢", "examples": [] },
      { "pos": "n.", "zh": "爱", "examples": [] }
    ]
  },
  {
    "id": "title", "word": "title", "phonetic": "/ˈtaɪtl/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "标题，题目；称号", "examples": [] }
    ]
  },
  {
    "id": "commerce", "word": "commerce", "phonetic": "/ˈkɒmɜːs/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "商业，贸易；社交", "examples": [] }
    ]
  },
  {
    "id": "disturb", "word": "disturb", "phonetic": "/dɪsˈtɜːb/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "打扰，扰乱；弄乱", "examples": [] }
    ]
  },
  {
    "id": "outset", "word": "outset", "phonetic": "/ˈaʊtset/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "开始，开端", "examples": [] }
    ]
  },
  {
    "id": "annoy", "word": "annoy", "phonetic": "/əˈnɔɪ/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "使恼怒；打搅", "examples": [] }
    ]
  },
  {
    "id": "damn", "word": "damn", "phonetic": "/dæm/", "unit": 2,
    "senses": [
      { "pos": "int.", "zh": "（粗话）该死，见鬼", "examples": [] },
      { "pos": "v.", "zh": "谴责，咒骂", "examples": [] }
    ]
  },
  {
    "id": "upload", "word": "upload", "phonetic": "/ˌʌpˈloʊd/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "上传", "examples": [] }
    ]
  },
  {
    "id": "collection", "word": "collection", "phonetic": "/kəˈlekʃən/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "搜集，收集；收藏品", "examples": [] }
    ]
  },
  {
    "id": "axis", "word": "axis", "phonetic": "/ˈæksɪs/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "轴，轴线；中心线", "examples": [] }
    ]
  },
  {
    "id": "cafe", "word": "cafe", "phonetic": "/ˈkæfeɪ/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "咖啡馆；小餐厅", "examples": [] }
    ]
  },
  {
    "id": "off", "word": "off", "phonetic": "/ɔːf/", "unit": 2,
    "senses": [
      { "pos": "adv.", "zh": "（离）开；（停）止", "examples": [] }
    ]
  },
  {
    "id": "margin", "word": "margin", "phonetic": "/ˈmɑːdʒɪn/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "页边的空白；边缘", "examples": [] }
    ]
  },
  {
    "id": "else", "word": "else", "phonetic": "/els/", "unit": 2,
    "senses": [
      { "pos": "adv.", "zh": "其它，另外", "examples": [] },
      { "pos": "adj.", "zh": "别的", "examples": [] }
    ]
  },
  {
    "id": "then", "word": "then", "phonetic": "/ðen/", "unit": 2,
    "senses": [
      { "pos": "adv.", "zh": "当时；然后；那么", "examples": [] }
    ]
  },
  {
    "id": "neighborhood", "word": "neighborhood", "phonetic": "/ˈneɪbəhʊd/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "邻居关系；邻近；街区，街坊", "examples": [] }
    ]
  },
  {
    "id": "stack", "word": "stack", "phonetic": "/stæk/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "堆，垛", "examples": [] },
      { "pos": "v.", "zh": "堆积", "examples": [] }
    ]
  },
  {
    "id": "politics", "word": "politics", "phonetic": "/ˈpɒlɪtɪks/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "政治，政治学；政纲", "examples": [] }
    ]
  },
  {
    "id": "cat", "word": "cat", "phonetic": "/kæt/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "猫，猫科，猫皮", "examples": [] }
    ]
  },
  {
    "id": "carpet", "word": "carpet", "phonetic": "/ˈkɑːpɪt/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "地毯，毡毯，毛毯", "examples": [] }
    ]
  },
  {
    "id": "coherence", "word": "coherence", "phonetic": "/koʊˈhɪrəns/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "连贯性，条理性", "examples": [] }
    ]
  },
  {
    "id": "colony", "word": "colony", "phonetic": "/ˈkɒləni/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "殖民地；侨居地", "examples": [] }
    ]
  },
  {
    "id": "peak", "word": "peak", "phonetic": "/piːk/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "山顶，巅", "examples": [] },
      { "pos": "adj.", "zh": "最高的", "examples": [] }
    ]
  },
  {
    "id": "defy", "word": "defy", "phonetic": "/dɪˈfaɪ/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "违抗，反抗；使不可能", "examples": [] }
    ]
  },
  {
    "id": "doll", "word": "doll", "phonetic": "/dɑːl/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "玩偶，洋娃娃", "examples": [] }
    ]
  },
  {
    "id": "window", "word": "window", "phonetic": "/ˈwɪndəʊ/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "窗子，窗户，窗口", "examples": [] }
    ]
  },
  {
    "id": "thrust", "word": "thrust", "phonetic": "/θrʌst/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "插，刺", "examples": [] },
      { "pos": "n.", "zh": "插；讽刺", "examples": [] }
    ]
  },
  {
    "id": "spy", "word": "spy", "phonetic": "/spaɪ/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "间谍，特务", "examples": [] },
      { "pos": "v.", "zh": "侦察", "examples": [] }
    ]
  },
  {
    "id": "day", "word": "day", "phonetic": "/deɪ/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "（一）天，白昼，白天", "examples": [] }
    ]
  },
  {
    "id": "poor", "word": "poor", "phonetic": "/pʊə/", "unit": 2,
    "senses": [
      { "pos": "adj.", "zh": "贫穷的；贫乏的", "examples": [] }
    ]
  },
  {
    "id": "diamond", "word": "diamond", "phonetic": "/ˈdaɪəmənd/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "金钢石，钻石；菱形", "examples": [] }
    ]
  },
  {
    "id": "bean", "word": "bean", "phonetic": "/biːn/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "豆，蚕豆", "examples": [] }
    ]
  },
  {
    "id": "not", "word": "not", "phonetic": "/nɒt/", "unit": 2,
    "senses": [
      { "pos": "adv.", "zh": "不，没有", "examples": [] }
    ]
  },
  {
    "id": "strike", "word": "strike", "phonetic": "/straɪk/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "打，击", "examples": [] },
      { "pos": "n.", "zh": "罢工", "examples": [] }
    ]
  },
  {
    "id": "license", "word": "license", "phonetic": "/ˈlaɪsəns/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "许可；执照", "examples": [] },
      { "pos": "v.", "zh": "准许", "examples": [] }
    ]
  },
  {
    "id": "dictation", "word": "dictation", "phonetic": "/dɪkˈteɪʃən/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "口授笔录，听写", "examples": [] }
    ]
  },
  {
    "id": "guard", "word": "guard", "phonetic": "/ɡɑːd/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "守卫；看守", "examples": [] },
      { "pos": "n.", "zh": "卫兵", "examples": [] }
    ]
  },
  {
    "id": "bar", "word": "bar", "phonetic": "/bɑː/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "酒吧间；条，杆；栅", "examples": [] }
    ]
  },
  {
    "id": "forest", "word": "forest", "phonetic": "/ˈfɒrɪst/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "森林；森林地带", "examples": [] }
    ]
  },
  {
    "id": "outing", "word": "outing", "phonetic": "/ˈaʊtɪŋ/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "短途旅游，外出", "examples": [] }
    ]
  },
  {
    "id": "planet", "word": "planet", "phonetic": "/ˈplænɪt/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "行星", "examples": [] }
    ]
  },
  {
    "id": "employment", "word": "employment", "phonetic": "/ɪmˈplɔɪmənt/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "雇用，使用；工作", "examples": [] }
    ]
  },
  {
    "id": "activist", "word": "activist", "phonetic": "/ˈæktɪvɪst/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "积极分子，活动家", "examples": [] }
    ]
  },
  {
    "id": "hobby", "word": "hobby", "phonetic": "/ˈhɒbi/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "业余爱好，癖好", "examples": [] }
    ]
  },
  {
    "id": "fee", "word": "fee", "phonetic": "/fiː/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "费，酬金；赏金", "examples": [] }
    ]
  },
  {
    "id": "pattern", "word": "pattern", "phonetic": "/ˈpætən/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "型，式样，模，模型", "examples": [] }
    ]
  },
  {
    "id": "sell", "word": "sell", "phonetic": "/sel/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "卖，销售", "examples": [] }
    ]
  },
  {
    "id": "luggage", "word": "luggage", "phonetic": "/ˈlʌɡɪdʒ/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "行李；皮箱，皮包", "examples": [] }
    ]
  },
  {
    "id": "myth", "word": "myth", "phonetic": "/mɪθ/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "神话；荒诞的说法，错误的观念", "examples": [] }
    ]
  },
  {
    "id": "candy", "word": "candy", "phonetic": "/ˈkændi/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "糖果；砂糖结晶", "examples": [] }
    ]
  },
  {
    "id": "mankind", "word": "mankind", "phonetic": "/mænˈkaɪnd/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "人类", "examples": [] }
    ]
  },
  {
    "id": "fare", "word": "fare", "phonetic": "/feə/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "车费，船费，票价", "examples": [] }
    ]
  },
  {
    "id": "highlight", "word": "highlight", "phonetic": "/ˈhaɪlaɪt/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "突出，强调", "examples": [] },
      { "pos": "n.", "zh": "最精彩的部分", "examples": [] }
    ]
  },
  {
    "id": "judgment", "word": "judgment", "phonetic": "/ˈdʒʌdʒmənt/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "意见；审判；判断", "examples": [] }
    ]
  },
  {
    "id": "edition", "word": "edition", "phonetic": "/ɪˈdɪʃən/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "版，版本，版次", "examples": [] }
    ]
  },
  {
    "id": "soup", "word": "soup", "phonetic": "/suːp/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "汤", "examples": [] }
    ]
  },
  {
    "id": "dominant", "word": "dominant", "phonetic": "/ˈdɑːmɪnənt/", "unit": 2,
    "senses": [
      { "pos": "adj.", "zh": "占支配地位的，主要的", "examples": [] }
    ]
  },
  {
    "id": "delay", "word": "delay", "phonetic": "/dɪˈleɪ/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "推迟；耽搁；延误", "examples": [] }
    ]
  },
  {
    "id": "log", "word": "log", "phonetic": "/lɒɡ/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "原木，木料", "examples": [] }
    ]
  },
  {
    "id": "segment", "word": "segment", "phonetic": "/ˈseɡmənt/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "部分，片段；（水果的）瓣", "examples": [] }
    ]
  },
  {
    "id": "invade", "word": "invade", "phonetic": "/ɪnˈveɪd/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "入侵，侵略；侵袭", "examples": [] }
    ]
  },
  {
    "id": "insure", "word": "insure", "phonetic": "/ɪnˈʃʊə/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "给…保险，投保", "examples": [] }
    ]
  },
  {
    "id": "submit", "word": "submit", "phonetic": "/səbˈmɪt/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "提交，呈交；使服从；服从", "examples": [] }
    ]
  },
  {
    "id": "database", "word": "database", "phonetic": "/ˈdeɪtəbeɪs/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "数据库", "examples": [] }
    ]
  },
  {
    "id": "intentional", "word": "intentional", "phonetic": "/ɪnˈtenʃənəl/", "unit": 2,
    "senses": [
      { "pos": "adj.", "zh": "故意的，有意识的", "examples": [] }
    ]
  },
  {
    "id": "ant", "word": "ant", "phonetic": "/ænt/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "蚂蚁", "examples": [] }
    ]
  },
  {
    "id": "homosexual", "word": "homosexual", "phonetic": "/ˌhoʊməˈsekʃuəl/", "unit": 2,
    "senses": [
      { "pos": "adj.", "zh": "同性恋的", "examples": [] },
      { "pos": "n.", "zh": "同性恋者", "examples": [] }
    ]
  },
  {
    "id": "construct", "word": "construct", "phonetic": "/kənˈstrʌkt/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "建造；建设；构筑", "examples": [] }
    ]
  },
  {
    "id": "aim", "word": "aim", "phonetic": "/eɪm/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "瞄准，针对；致力", "examples": [] },
      { "pos": "n.", "zh": "目标，目的", "examples": [] }
    ]
  },
  {
    "id": "composition", "word": "composition", "phonetic": "/kɒmpəˈzɪʃən/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "构成；作品；写作", "examples": [] }
    ]
  },
  {
    "id": "intermediate", "word": "intermediate", "phonetic": "/ˌɪntəˈmiːdjət/", "unit": 2,
    "senses": [
      { "pos": "adj.", "zh": "中间的，中级的", "examples": [] }
    ]
  },
  {
    "id": "ministry", "word": "ministry", "phonetic": "/ˈmɪnɪstri/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "（政府的）部", "examples": [] }
    ]
  },
  {
    "id": "discover", "word": "discover", "phonetic": "/dɪsˈkʌvə/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "发现；暴露，显示", "examples": [] }
    ]
  },
  {
    "id": "setting", "word": "setting", "phonetic": "/ˈsetɪŋ/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "安装，调整；环境", "examples": [] }
    ]
  },
  {
    "id": "mechanic", "word": "mechanic", "phonetic": "/mɪˈkænɪk/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "技工，机械，机修工", "examples": [] }
    ]
  },
  {
    "id": "fate", "word": "fate", "phonetic": "/feɪt/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "命运，天数", "examples": [] }
    ]
  },
  {
    "id": "flight", "word": "flight", "phonetic": "/flaɪt/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "航班；飞行；逃跑", "examples": [] }
    ]
  },
  {
    "id": "geology", "word": "geology", "phonetic": "/dʒiˈɑːlədʒi/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "地质学", "examples": [] }
    ]
  },
  {
    "id": "meal", "word": "meal", "phonetic": "/miːl/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "膳食，一餐", "examples": [] }
    ]
  },
  {
    "id": "utilize", "word": "utilize", "phonetic": "/ˈjuːtəlaɪz/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "利用", "examples": [] }
    ]
  },
  {
    "id": "cultivate", "word": "cultivate", "phonetic": "/ˈkʌltɪveɪt/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "耕；种植；培养", "examples": [] }
    ]
  },
  {
    "id": "wing", "word": "wing", "phonetic": "/wɪŋ/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "翼，翅膀，翅", "examples": [] }
    ]
  },
  {
    "id": "scandal", "word": "scandal", "phonetic": "/ˈskændl/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "丑闻，丑事", "examples": [] }
    ]
  },
  {
    "id": "lord", "word": "lord", "phonetic": "/lɔːd/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "贵族；上帝，基督", "examples": [] }
    ]
  },
  {
    "id": "on", "word": "on", "phonetic": "/ɒn/", "unit": 2,
    "senses": [
      { "pos": "prep.", "zh": "在…上；在…旁", "examples": [] },
      { "pos": "adv.", "zh": "进行中，开着", "examples": [] }
    ]
  },
  {
    "id": "bracket", "word": "bracket", "phonetic": "/ˈbrækɪt/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "括号；等级；支架", "examples": [] }
    ]
  },
  {
    "id": "energetic", "word": "energetic", "phonetic": "/ˌenərˈdʒetɪk/", "unit": 2,
    "senses": [
      { "pos": "adj.", "zh": "精力充沛的，积极的", "examples": [] }
    ]
  },
  {
    "id": "plane", "word": "plane", "phonetic": "/pleɪn/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "平面；飞机", "examples": [] }
    ]
  },
  {
    "id": "datum", "word": "datum", "phonetic": "/ˈdeɪtəm/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "数据，资料（复数是 data）", "examples": [] }
    ]
  },
  {
    "id": "settlement", "word": "settlement", "phonetic": "/ˈsetlmənt/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "解决；殖民（地）；定居地", "examples": [] }
    ]
  },
  {
    "id": "toe", "word": "toe", "phonetic": "/təʊ/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "脚趾，足尖", "examples": [] }
    ]
  },
  {
    "id": "undergraduate", "word": "undergraduate", "phonetic": "/ˌʌndəˈɡrædjuɪt/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "大学本科生", "examples": [] }
    ]
  },
  {
    "id": "disappoint", "word": "disappoint", "phonetic": "/ˌdɪsəˈpɔɪnt/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "使失望，使受挫折", "examples": [] }
    ]
  },
  {
    "id": "value", "word": "value", "phonetic": "/ˈvæljuː/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "价值；价格", "examples": [] },
      { "pos": "v.", "zh": "评价；重视，珍视", "examples": [] }
    ]
  },
  {
    "id": "criticism", "word": "criticism", "phonetic": "/ˈkrɪtɪsɪzəm/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "批评；批判；评论", "examples": [] }
    ]
  },
  {
    "id": "valley", "word": "valley", "phonetic": "/ˈvæli/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "（山）谷，溪谷；流域", "examples": [] }
    ]
  },
  {
    "id": "chef", "word": "chef", "phonetic": "/ʃef/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "厨师，主厨", "examples": [] }
    ]
  },
  {
    "id": "remainder", "word": "remainder", "phonetic": "/rɪˈmeɪndər/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "剩余部分，其余的人或物", "examples": [] }
    ]
  },
  {
    "id": "omit", "word": "omit", "phonetic": "/əˈmɪt/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "省略，省去；遗漏", "examples": [] }
    ]
  },
  {
    "id": "companion", "word": "companion", "phonetic": "/kəmˈpænjən/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "同伴；共事者；伴侣", "examples": [] }
    ]
  },
  {
    "id": "scout", "word": "scout", "phonetic": "/skaʊt/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "侦察员，侦察机", "examples": [] }
    ]
  },
  {
    "id": "source", "word": "source", "phonetic": "/sɔːs/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "河的源头；根源", "examples": [] }
    ]
  },
  {
    "id": "pavement", "word": "pavement", "phonetic": "/ˈpeɪvmənt/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "（英）人行道", "examples": [] }
    ]
  },
  {
    "id": "vehicle", "word": "vehicle", "phonetic": "/ˈviːɪkl/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "车辆，机动车", "examples": [] }
    ]
  },
  {
    "id": "capable", "word": "capable", "phonetic": "/ˈkeɪpəbl/", "unit": 2,
    "senses": [
      { "pos": "adj.", "zh": "有能力的，有才能的", "examples": [] }
    ]
  },
  {
    "id": "chat", "word": "chat", "phonetic": "/tʃæt/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "聊天，闲谈", "examples": [] },
      { "pos": "n.", "zh": "聊天，闲谈", "examples": [] }
    ]
  },
  {
    "id": "import", "word": "import", "phonetic": "v. /ɪmˈpɔːt/；n. /ˈɪmpɔːt/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "输入，进口", "examples": [] },
      { "pos": "n.", "zh": "输入，进口", "examples": [] }
    ]
  },
  {
    "id": "wealth", "word": "wealth", "phonetic": "/welθ/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "财富，财产；丰富", "examples": [] }
    ]
  },
  {
    "id": "salt", "word": "salt", "phonetic": "/sɔːlt/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "盐；盐类", "examples": [] },
      { "pos": "v.", "zh": "加盐于", "examples": [] }
    ]
  },
  {
    "id": "situation", "word": "situation", "phonetic": "/ˌsɪtjʊˈeɪʃən/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "位置；处境；形势", "examples": [] }
    ]
  },
  {
    "id": "filter", "word": "filter", "phonetic": "/ˈfɪltə/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "过滤", "examples": [] },
      { "pos": "n.", "zh": "滤纸", "examples": [] }
    ]
  },
  {
    "id": "daylight", "word": "daylight", "phonetic": "/ˈdeɪlaɪt/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "白昼，日光；黎明", "examples": [] }
    ]
  },
  {
    "id": "teach", "word": "teach", "phonetic": "/tiːtʃ/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "讲；教育；教书", "examples": [] }
    ]
  },
  {
    "id": "coffee", "word": "coffee", "phonetic": "/ˈkɒfi/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "咖啡，咖啡茶", "examples": [] }
    ]
  },
  {
    "id": "flu", "word": "flu", "phonetic": "/fluː/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "流行性感冒", "examples": [] }
    ]
  },
  {
    "id": "reluctant", "word": "reluctant", "phonetic": "/rɪˈlʌktənt/", "unit": 2,
    "senses": [
      { "pos": "adj.", "zh": "不愿的，勉强的", "examples": [] }
    ]
  },
  {
    "id": "trousers", "word": "trousers", "phonetic": "/ˈtraʊzəz/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "裤子，长裤", "examples": [] }
    ]
  },
  {
    "id": "coarse", "word": "coarse", "phonetic": "/kɔːs/", "unit": 2,
    "senses": [
      { "pos": "adj.", "zh": "粗的，粗糙的", "examples": [] }
    ]
  },
  {
    "id": "preface", "word": "preface", "phonetic": "/ˈprefɪs/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "序言，前言，引语", "examples": [] }
    ]
  },
  {
    "id": "dress", "word": "dress", "phonetic": "/dres/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "女服，童装；服装", "examples": [] }
    ]
  },
  {
    "id": "yard", "word": "yard", "phonetic": "/jɑːd/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "院子，庭院；场地", "examples": [] },
      { "pos": "n.", "zh": "码（长度单位）", "examples": [] }
    ]
  },
  {
    "id": "river", "word": "river", "phonetic": "/ˈrɪvə/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "江，河，水道", "examples": [] }
    ]
  },
  {
    "id": "per", "word": "per", "phonetic": "/pɜː/", "unit": 2,
    "senses": [
      { "pos": "prep.", "zh": "每", "examples": [] }
    ]
  },
  {
    "id": "sticky", "word": "sticky", "phonetic": "/ˈstɪki/", "unit": 2,
    "senses": [
      { "pos": "adj.", "zh": "粘性的；胶粘的", "examples": [] }
    ]
  },
  {
    "id": "blend", "word": "blend", "phonetic": "/blend/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "混和", "examples": [] },
      { "pos": "n.", "zh": "混和", "examples": [] }
    ]
  },
  {
    "id": "employee", "word": "employee", "phonetic": "/ˌemplɔɪˈiː/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "受雇者，雇员，雇工", "examples": [] }
    ]
  },
  {
    "id": "wooden", "word": "wooden", "phonetic": "/ˈwʊdn/", "unit": 2,
    "senses": [
      { "pos": "adj.", "zh": "木制的；呆板的", "examples": [] }
    ]
  },
  {
    "id": "stocking", "word": "stocking", "phonetic": "/ˈstɒkɪŋ/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "长（统）袜", "examples": [] }
    ]
  },
  {
    "id": "its", "word": "its", "phonetic": "/ɪts/", "unit": 2,
    "senses": [
      { "pos": "pron.", "zh": "它的", "examples": [] }
    ]
  },
  {
    "id": "marshal", "word": "marshal", "phonetic": "/ˈmɑːrʃl/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "元帅；（美国的）执法官；典礼官", "examples": [] }
    ]
  },
  {
    "id": "golf", "word": "golf", "phonetic": "/ɡɒlf/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "高尔夫球", "examples": [] }
    ]
  },
  {
    "id": "hill", "word": "hill", "phonetic": "/hɪl/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "小山，山岗；丘陵", "examples": [] }
    ]
  },
  // ==================== List 3 ====================
  {
    "id": "office", "word": "office", "phonetic": "/ˈɒfɪs/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "办公室；处，局，社", "examples": [] }
    ]
  },
  {
    "id": "recognize", "word": "recognize", "phonetic": "/ˈrekəɡnaɪz/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "认识，认出；承认", "examples": [] }
    ]
  },
  {
    "id": "relative", "word": "relative", "phonetic": "/ˈrelətɪv/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "有关系的；相对的", "examples": [] },
      { "pos": "n.", "zh": "亲属，亲戚", "examples": [] }
    ]
  },
  {
    "id": "immense", "word": "immense", "phonetic": "/ɪˈmens/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "巨大的；极好的", "examples": [] }
    ]
  },
  {
    "id": "much", "word": "much", "phonetic": "/mʌtʃ/", "unit": 3,
    "senses": [
      { "pos": "adv.", "zh": "非常，很", "examples": [] },
      { "pos": "adj.", "zh": "许多的", "examples": [] }
    ]
  },
  {
    "id": "insert", "word": "insert", "phonetic": "/ɪnˈsɜːt/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "插入；嵌入；登载", "examples": [] }
    ]
  },
  {
    "id": "swallow", "word": "swallow", "phonetic": "/ˈswɒləʊ/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "吞下，咽下", "examples": [] },
      { "pos": "n.", "zh": "燕子", "examples": [] }
    ]
  },
  {
    "id": "hardware", "word": "hardware", "phonetic": "/ˈhɑːdweə/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "五金器具；硬件", "examples": [] }
    ]
  },
  {
    "id": "considerate", "word": "considerate", "phonetic": "/kənˈsɪdərɪt/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "考虑周到的；体谅的", "examples": [] }
    ]
  },
  {
    "id": "wholly", "word": "wholly", "phonetic": "/ˈhəʊli/", "unit": 3,
    "senses": [
      { "pos": "adv.", "zh": "完全地，全部", "examples": [] }
    ]
  },
  {
    "id": "nickel", "word": "nickel", "phonetic": "/ˈnɪkl/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "镍；（美国、加拿大的）五分硬币", "examples": [] }
    ]
  },
  {
    "id": "peace", "word": "peace", "phonetic": "/piːs/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "和平；和睦；平静", "examples": [] }
    ]
  },
  {
    "id": "audio", "word": "audio", "phonetic": "/ˈɔːdioʊ/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "声音的，录音的", "examples": [] },
      { "pos": "n.", "zh": "音频", "examples": [] }
    ]
  },
  {
    "id": "highway", "word": "highway", "phonetic": "/ˈhaɪweɪ/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "公路；大路", "examples": [] }
    ]
  },
  {
    "id": "spread", "word": "spread", "phonetic": "/spred/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "伸开；传播", "examples": [] },
      { "pos": "n.", "zh": "传播", "examples": [] }
    ]
  },
  {
    "id": "deteriorate", "word": "deteriorate", "phonetic": "/dɪˈtɪriəreɪt/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "恶化，变坏", "examples": [] }
    ]
  },
  {
    "id": "mere", "word": "mere", "phonetic": "/mɪə/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "仅仅的；纯粹的", "examples": [] }
    ]
  },
  {
    "id": "pint", "word": "pint", "phonetic": "/paɪnt/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "品脱", "examples": [] }
    ]
  },
  {
    "id": "plug", "word": "plug", "phonetic": "/plʌɡ/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "塞子；插头", "examples": [] },
      { "pos": "v.", "zh": "塞", "examples": [] }
    ]
  },
  {
    "id": "comprehensive", "word": "comprehensive", "phonetic": "/ˌkɒmprɪˈhensɪv/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "广泛的；理解的", "examples": [] }
    ]
  },
  {
    "id": "technical", "word": "technical", "phonetic": "/ˈteknɪkəl/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "技术的，工艺的", "examples": [] }
    ]
  },
  {
    "id": "reduce", "word": "reduce", "phonetic": "/rɪˈdjuːs/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "减少，减小；简化", "examples": [] }
    ]
  },
  {
    "id": "loophole", "word": "loophole", "phonetic": "/ˈluːphoʊl/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "（法律等的）漏洞，空子", "examples": [] }
    ]
  },
  {
    "id": "dental", "word": "dental", "phonetic": "/ˈdentl/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "牙齿的，牙科的", "examples": [] }
    ]
  },
  {
    "id": "cube", "word": "cube", "phonetic": "/kjuːb/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "立方形；立方", "examples": [] }
    ]
  },
  {
    "id": "phase", "word": "phase", "phonetic": "/feɪz/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "阶段；方面；相位", "examples": [] }
    ]
  },
  {
    "id": "innocence", "word": "innocence", "phonetic": "/ˈɪnəsns/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "清白，无罪；天真", "examples": [] }
    ]
  },
  {
    "id": "odor", "word": "odor", "phonetic": "/ˈəʊdə/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "气味，香气；味道", "examples": [] }
    ]
  },
  {
    "id": "yourself", "word": "yourself", "phonetic": "/jɔːˈself/", "unit": 3,
    "senses": [
      { "pos": "pron.", "zh": "你自己；你亲自", "examples": [] }
    ]
  },
  {
    "id": "automation", "word": "automation", "phonetic": "/ɔːtəˈmeɪʃən/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "自动，自动化", "examples": [] }
    ]
  },
  {
    "id": "initiative", "word": "initiative", "phonetic": "/ɪˈnɪʃətɪv/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "主动性；倡议，新方案", "examples": [] }
    ]
  },
  {
    "id": "panic", "word": "panic", "phonetic": "/ˈpænɪk/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "恐慌，惊慌", "examples": [] },
      { "pos": "v.", "zh": "惊慌失措", "examples": [] }
    ]
  },
  {
    "id": "nuclear", "word": "nuclear", "phonetic": "/ˈnjuːkliə/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "原子核的；核心的", "examples": [] }
    ]
  },
  {
    "id": "walk", "word": "walk", "phonetic": "/wɔːk/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "走，步行", "examples": [] },
      { "pos": "n.", "zh": "走，步行", "examples": [] }
    ]
  },
  {
    "id": "album", "word": "album", "phonetic": "/ˈælbəm/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "相册；（音乐）专辑", "examples": [] }
    ]
  },
  {
    "id": "apart", "word": "apart", "phonetic": "/əˈpɑːt/", "unit": 3,
    "senses": [
      { "pos": "adv.", "zh": "相隔；分开；除去", "examples": [] }
    ]
  },
  {
    "id": "baseball", "word": "baseball", "phonetic": "/ˈbeɪsbɔːl/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "棒球（运动）", "examples": [] }
    ]
  },
  {
    "id": "opinion", "word": "opinion", "phonetic": "/əˈpɪnjən/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "意见，看法，主张", "examples": [] }
    ]
  },
  {
    "id": "forget", "word": "forget", "phonetic": "/fəˈɡet/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "忘记，遗忘", "examples": [] }
    ]
  },
  {
    "id": "dying", "word": "dying", "phonetic": "/ˈdaɪɪŋ/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "垂死的；临终的", "examples": [] }
    ]
  },
  {
    "id": "superior", "word": "superior", "phonetic": "/sjuːˈpɪəriə/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "较高的；优越的", "examples": [] }
    ]
  },
  {
    "id": "twelfth", "word": "twelfth", "phonetic": "/twelfθ/", "unit": 3,
    "senses": [
      { "pos": "num.", "zh": "第十二", "examples": [] }
    ]
  },
  {
    "id": "camel", "word": "camel", "phonetic": "/ˈkæməl/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "骆驼", "examples": [] }
    ]
  },
  {
    "id": "purchase", "word": "purchase", "phonetic": "/ˈpɜːtʃəs/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "买，购买", "examples": [] },
      { "pos": "v.", "zh": "买", "examples": [] }
    ]
  },
  {
    "id": "thin", "word": "thin", "phonetic": "/θɪn/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "薄的；淡的；瘦的", "examples": [] },
      { "pos": "v.", "zh": "变薄", "examples": [] }
    ]
  },
  {
    "id": "literary", "word": "literary", "phonetic": "/ˈlɪtərəri/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "文学（上）的", "examples": [] }
    ]
  },
  {
    "id": "ancestor", "word": "ancestor", "phonetic": "/ˈænsestə/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "祖宗，祖先", "examples": [] }
    ]
  },
  {
    "id": "tonight", "word": "tonight", "phonetic": "/təˈnaɪt/", "unit": 3,
    "senses": [
      { "pos": "adv.", "zh": "在今夜", "examples": [] },
      { "pos": "n.", "zh": "今夜", "examples": [] }
    ]
  },
  {
    "id": "aisle", "word": "aisle", "phonetic": "/aɪl/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "过道，走廊", "examples": [] }
    ]
  },
  {
    "id": "forty", "word": "forty", "phonetic": "/ˈfɔːti/", "unit": 3,
    "senses": [
      { "pos": "num.", "zh": "四十，第四十", "examples": [] }
    ]
  },
  {
    "id": "anywhere", "word": "anywhere", "phonetic": "/ˈeniweə/", "unit": 3,
    "senses": [
      { "pos": "adv.", "zh": "在什么地方", "examples": [] }
    ]
  },
  {
    "id": "shoot", "word": "shoot", "phonetic": "/ʃuːt/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "发射；射中", "examples": [] },
      { "pos": "n.", "zh": "发芽", "examples": [] }
    ]
  },
  {
    "id": "mouth", "word": "mouth", "phonetic": "/maʊθ/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "嘴，口，口腔", "examples": [] }
    ]
  },
  {
    "id": "addition", "word": "addition", "phonetic": "/əˈdɪʃən/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "加，加法；附加物", "examples": [] }
    ]
  },
  {
    "id": "anticipate", "word": "anticipate", "phonetic": "/ænˈtɪsɪpeɪt/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "预料，预期，期望", "examples": [] }
    ]
  },
  {
    "id": "absence", "word": "absence", "phonetic": "/ˈæbsəns/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "缺席，不在场；缺乏", "examples": [] }
    ]
  },
  {
    "id": "gulf", "word": "gulf", "phonetic": "/ɡʌlf/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "海湾", "examples": [] }
    ]
  },
  {
    "id": "steep", "word": "steep", "phonetic": "/stiːp/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "险峻的，陡峭的", "examples": [] }
    ]
  },
  {
    "id": "ambulance", "word": "ambulance", "phonetic": "/ˈæmbjʊləns/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "救护车；野战医院", "examples": [] }
    ]
  },
  {
    "id": "stimulate", "word": "stimulate", "phonetic": "/ˈstɪmjʊleɪt/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "刺激，激励，激发", "examples": [] }
    ]
  },
  {
    "id": "breeze", "word": "breeze", "phonetic": "/briːz/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "微风，和风", "examples": [] }
    ]
  },
  {
    "id": "cheek", "word": "cheek", "phonetic": "/tʃiːk/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "面颊，脸蛋", "examples": [] }
    ]
  },
  {
    "id": "crush", "word": "crush", "phonetic": "/krʌʃ/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "压碎，碾碎；镇压", "examples": [] }
    ]
  },
  {
    "id": "whether", "word": "whether", "phonetic": "/ˈweðə/", "unit": 3,
    "senses": [
      { "pos": "conj.", "zh": "是否", "examples": [] }
    ]
  },
  {
    "id": "trail", "word": "trail", "phonetic": "/treɪl/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "痕迹；小径", "examples": [] },
      { "pos": "v.", "zh": "跟踪", "examples": [] }
    ]
  },
  {
    "id": "instead", "word": "instead", "phonetic": "/ɪnˈsted/", "unit": 3,
    "senses": [
      { "pos": "adv.", "zh": "代替，顶替；反而", "examples": [] }
    ]
  },
  {
    "id": "vendor", "word": "vendor", "phonetic": "/ˈvendər/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "小贩，摊贩；（房屋等的）卖主", "examples": [] }
    ]
  },
  {
    "id": "hope", "word": "hope", "phonetic": "/həʊp/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "希望", "examples": [] },
      { "pos": "v.", "zh": "希望", "examples": [] }
    ]
  },
  {
    "id": "mature", "word": "mature", "phonetic": "/məˈtjʊə/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "成熟的", "examples": [] },
      { "pos": "v.", "zh": "使成熟", "examples": [] }
    ]
  },
  {
    "id": "win", "word": "win", "phonetic": "/wɪn/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "获胜，赢；赢得", "examples": [] }
    ]
  },
  {
    "id": "explain", "word": "explain", "phonetic": "/ɪksˈpleɪn/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "解释；为…辩解", "examples": [] }
    ]
  },
  {
    "id": "clerk", "word": "clerk", "phonetic": "/klɑːk/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "店员；办事员，职员", "examples": [] }
    ]
  },
  {
    "id": "vote", "word": "vote", "phonetic": "/vəʊt/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "选举，投票，表决", "examples": [] }
    ]
  },
  {
    "id": "airline", "word": "airline", "phonetic": "/ˈeəlaɪn/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "航空公司；航线", "examples": [] }
    ]
  },
  {
    "id": "let", "word": "let", "phonetic": "/let/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "允许，让；使", "examples": [] }
    ]
  },
  {
    "id": "beside", "word": "beside", "phonetic": "/bɪˈsaɪd/", "unit": 3,
    "senses": [
      { "pos": "prep.", "zh": "在…旁边", "examples": [] }
    ]
  },
  {
    "id": "imagination", "word": "imagination", "phonetic": "/ɪˌmædʒɪˈneɪʃən/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "想象（力）；空想", "examples": [] }
    ]
  },
  {
    "id": "marvelous", "word": "marvelous", "phonetic": "/ˈmɑːvələs/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "奇迹般的；了不起的", "examples": [] }
    ]
  },
  {
    "id": "peril", "word": "peril", "phonetic": "/ˈperəl/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "（严重的）危险", "examples": [] }
    ]
  },
  {
    "id": "continuous", "word": "continuous", "phonetic": "/kənˈtɪnjuəs/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "连续不断的，持续的", "examples": [] }
    ]
  },
  {
    "id": "separation", "word": "separation", "phonetic": "/sepəˈreɪʃən/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "分离，分开；分居", "examples": [] }
    ]
  },
  {
    "id": "baggage", "word": "baggage", "phonetic": "/ˈbæɡɪdʒ/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "行李", "examples": [] }
    ]
  },
  {
    "id": "honest", "word": "honest", "phonetic": "/ˈɒnɪst/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "诚实的；可敬的", "examples": [] }
    ]
  },
  {
    "id": "lag", "word": "lag", "phonetic": "/læɡ/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "走得慢", "examples": [] },
      { "pos": "n.", "zh": "落后", "examples": [] }
    ]
  },
  {
    "id": "suit", "word": "suit", "phonetic": "/sjuːt/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "一套衣服；诉讼", "examples": [] },
      { "pos": "v.", "zh": "适合", "examples": [] }
    ]
  },
  {
    "id": "write", "word": "write", "phonetic": "/raɪt/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "书写；写", "examples": [] }
    ]
  },
  {
    "id": "ambition", "word": "ambition", "phonetic": "/æmˈbɪʃən/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "雄心，抱负，野心", "examples": [] }
    ]
  },
  {
    "id": "installment", "word": "installment", "phonetic": "/ɪnˈstɔːlmənt/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "分期付款（的一期）；（连载的）一集", "examples": [] }
    ]
  },
  {
    "id": "growth", "word": "growth", "phonetic": "/ɡrəʊθ/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "增长；增长量；生长", "examples": [] }
    ]
  },
  {
    "id": "hip", "word": "hip", "phonetic": "/hɪp/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "臀部，髋部", "examples": [] },
      { "pos": "adj.", "zh": "时髦的", "examples": [] }
    ]
  },
  {
    "id": "singer", "word": "singer", "phonetic": "/ˈsɪŋə/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "歌唱家，歌手", "examples": [] }
    ]
  },
  {
    "id": "deer", "word": "deer", "phonetic": "/dɪə/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "鹿", "examples": [] }
    ]
  },
  {
    "id": "fifteen", "word": "fifteen", "phonetic": "/ˌfɪfˈtiːn/", "unit": 3,
    "senses": [
      { "pos": "num.", "zh": "十五；十五个", "examples": [] }
    ]
  },
  {
    "id": "whoever", "word": "whoever", "phonetic": "/huːˈevə/", "unit": 3,
    "senses": [
      { "pos": "pron.", "zh": "谁；无论谁", "examples": [] }
    ]
  },
  {
    "id": "idiom", "word": "idiom", "phonetic": "/ˈɪdiəm/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "习语，成语", "examples": [] }
    ]
  },
  {
    "id": "prime", "word": "prime", "phonetic": "/praɪm/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "首要的", "examples": [] },
      { "pos": "n.", "zh": "春，青春", "examples": [] }
    ]
  },
  {
    "id": "gold", "word": "gold", "phonetic": "/ɡəʊld/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "金；钱财", "examples": [] },
      { "pos": "adj.", "zh": "金制的", "examples": [] }
    ]
  },
  {
    "id": "person", "word": "person", "phonetic": "/ˈpɜːsn/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "人；人身；本人", "examples": [] }
    ]
  },
  {
    "id": "surrender", "word": "surrender", "phonetic": "/səˈrendə/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "交出；投降", "examples": [] }
    ]
  },
  {
    "id": "solvent", "word": "solvent", "phonetic": "/ˈsɑːlvənt/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "溶剂", "examples": [] },
      { "pos": "adj.", "zh": "有偿付能力的", "examples": [] }
    ]
  },
  {
    "id": "president", "word": "president", "phonetic": "/ˈprezɪdənt/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "总统；校长；会长", "examples": [] }
    ]
  },
  {
    "id": "triangular", "word": "triangular", "phonetic": "/traɪˈæŋɡjələr/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "三角形的；三方的", "examples": [] }
    ]
  },
  {
    "id": "means", "word": "means", "phonetic": "/miːnz/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "方法，手段，工具", "examples": [] }
    ]
  },
  {
    "id": "garden", "word": "garden", "phonetic": "/ˈɡɑːdn/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "花园，菜园；公园", "examples": [] }
    ]
  },
  {
    "id": "spark", "word": "spark", "phonetic": "/spɑːk/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "火花，火星", "examples": [] }
    ]
  },
  {
    "id": "darling", "word": "darling", "phonetic": "/ˈdɑːlɪŋ/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "亲爱的人；宠儿", "examples": [] }
    ]
  },
  {
    "id": "fox", "word": "fox", "phonetic": "/fɔːks/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "狐狸；狡猾的人", "examples": [] }
    ]
  },
  {
    "id": "doom", "word": "doom", "phonetic": "/duːm/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "厄运，毁灭", "examples": [] },
      { "pos": "v.", "zh": "注定（失败、死亡等）", "examples": [] }
    ]
  },
  {
    "id": "town", "word": "town", "phonetic": "/taʊn/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "镇，市镇，城镇", "examples": [] }
    ]
  },
  {
    "id": "waist", "word": "waist", "phonetic": "/weɪst/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "腰，腰部", "examples": [] }
    ]
  },
  {
    "id": "silver", "word": "silver", "phonetic": "/ˈsɪlvə/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "银；银子；银器", "examples": [] }
    ]
  },
  {
    "id": "bay", "word": "bay", "phonetic": "/beɪ/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "湾；山脉中的凹处", "examples": [] }
    ]
  },
  {
    "id": "hate", "word": "hate", "phonetic": "/heɪt/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "恨，憎恨；不喜欢", "examples": [] }
    ]
  },
  {
    "id": "trace", "word": "trace", "phonetic": "/treɪs/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "痕迹；丝毫", "examples": [] },
      { "pos": "v.", "zh": "跟踪", "examples": [] }
    ]
  },
  {
    "id": "beautiful", "word": "beautiful", "phonetic": "/ˈbjuːtəfʊl/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "美的，美丽的", "examples": [] }
    ]
  },
  {
    "id": "award", "word": "award", "phonetic": "/əˈwɔːd/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "奖，奖品；判定", "examples": [] }
    ]
  },
  {
    "id": "minute", "word": "minute", "phonetic": "n. /ˈmɪnɪt/；adj. /maɪˈnjuːt/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "分，分钟；一会儿", "examples": [] },
      { "pos": "adj.", "zh": "微细的；详细的", "examples": [] }
    ]
  },
  {
    "id": "magnetic", "word": "magnetic", "phonetic": "/mæɡˈnetɪk/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "磁的，有吸引力的", "examples": [] }
    ]
  },
  {
    "id": "fountain", "word": "fountain", "phonetic": "/ˈfaʊntɪn/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "泉水，喷泉；源泉", "examples": [] }
    ]
  },
  {
    "id": "interest", "word": "interest", "phonetic": "/ˈɪntrɪst/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "兴趣；利益；利息", "examples": [] }
    ]
  },
  {
    "id": "purity", "word": "purity", "phonetic": "/ˈpjʊərɪti/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "纯净；纯洁；纯度", "examples": [] }
    ]
  },
  {
    "id": "enormous", "word": "enormous", "phonetic": "/ɪˈnɔːməs/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "巨大的，庞大的（同 huge）", "examples": [] }
    ]
  },
  {
    "id": "trademark", "word": "trademark", "phonetic": "/ˈtreɪdmɑːrk/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "商标；（人的）特征，标志", "examples": [] }
    ]
  },
  {
    "id": "gracious", "word": "gracious", "phonetic": "/ˈɡreɪʃəs/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "有礼貌的；仁慈的", "examples": [] }
    ]
  },
  {
    "id": "fond", "word": "fond", "phonetic": "/fɒnd/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "喜爱的；溺爱的", "examples": [] }
    ]
  },
  {
    "id": "academic", "word": "academic", "phonetic": "/ˌækəˈdemɪk/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "学院的；学术的", "examples": [] }
    ]
  },
  {
    "id": "width", "word": "width", "phonetic": "/wɪdθ/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "宽阔，广阔；宽度", "examples": [] }
    ]
  },
  {
    "id": "arrange", "word": "arrange", "phonetic": "/əˈreɪndʒ/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "筹备；整理；调解", "examples": [] }
    ]
  },
  {
    "id": "fat", "word": "fat", "phonetic": "/fæt/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "胖的，肥的", "examples": [] },
      { "pos": "n.", "zh": "脂肪，肥肉", "examples": [] }
    ]
  },
  {
    "id": "circuit", "word": "circuit", "phonetic": "/ˈsɜːkɪt/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "电路；环行；巡行", "examples": [] }
    ]
  },
  {
    "id": "puzzle", "word": "puzzle", "phonetic": "/ˈpʌzl/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "难题；谜", "examples": [] },
      { "pos": "v.", "zh": "使迷惑", "examples": [] }
    ]
  },
  {
    "id": "vain", "word": "vain", "phonetic": "/veɪn/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "徒劳的；自负的", "examples": [] }
    ]
  },
  {
    "id": "jump", "word": "jump", "phonetic": "/dʒʌmp/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "跳；暴涨；跳过", "examples": [] }
    ]
  },
  {
    "id": "distinct", "word": "distinct", "phonetic": "/dɪsˈtɪŋkt/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "与其他不同的", "examples": [] }
    ]
  },
  {
    "id": "seizure", "word": "seizure", "phonetic": "/ˈsiːʒər/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "没收，夺取；（疾病的）突然发作", "examples": [] }
    ]
  },
  {
    "id": "cycle", "word": "cycle", "phonetic": "/ˈsaɪkl/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "循环，周期；自行车", "examples": [] }
    ]
  },
  {
    "id": "rest", "word": "rest", "phonetic": "/rest/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "休息；安静；静止", "examples": [] },
      { "pos": "v.", "zh": "休息", "examples": [] },
      { "pos": "n.", "zh": "剩余部分；其余的人", "examples": [] }
    ]
  },
  {
    "id": "associate", "word": "associate", "phonetic": "v. /əˈsəʊʃieɪt/；n. /əˈsəʊʃiət/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "把…联系起来；交往", "examples": [] },
      { "pos": "n.", "zh": "伙伴，同事", "examples": [] }
    ]
  },
  {
    "id": "straw", "word": "straw", "phonetic": "/strɔː/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "稻草，麦秆；吸管", "examples": [] }
    ]
  },
  {
    "id": "sponsor", "word": "sponsor", "phonetic": "/ˈspɒnsə/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "发起者；赞助人", "examples": [] },
      { "pos": "v.", "zh": "发起；赞助", "examples": [] }
    ]
  },
  {
    "id": "wise", "word": "wise", "phonetic": "/waɪz/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "有智慧的，聪明的", "examples": [] }
    ]
  },
  {
    "id": "crisis", "word": "crisis", "phonetic": "/ˈkraɪsɪs/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "危机；存亡之际", "examples": [] }
    ]
  },
  {
    "id": "glorious", "word": "glorious", "phonetic": "/ˈɡlɔːriəs/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "光荣的；壮丽的", "examples": [] }
    ]
  },
  {
    "id": "casual", "word": "casual", "phonetic": "/ˈkæʒuəl/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "偶然的；随便的", "examples": [] }
    ]
  },
  {
    "id": "glue", "word": "glue", "phonetic": "/ɡluː/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "胶，胶水", "examples": [] },
      { "pos": "v.", "zh": "胶合", "examples": [] }
    ]
  },
  {
    "id": "free", "word": "free", "phonetic": "/friː/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "自由的；空闲的；免费的", "examples": [] }
    ]
  },
  {
    "id": "direction", "word": "direction", "phonetic": "/dɪˈrekʃən/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "方向，方位；指导", "examples": [] }
    ]
  },
  {
    "id": "intention", "word": "intention", "phonetic": "/ɪnˈtenʃən/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "意图，意向，目的", "examples": [] }
    ]
  },
  {
    "id": "eighty", "word": "eighty", "phonetic": "/ˈeɪti/", "unit": 3,
    "senses": [
      { "pos": "num.", "zh": "八十，八十个", "examples": [] }
    ]
  },
  {
    "id": "prevalent", "word": "prevalent", "phonetic": "/ˈprevələnt/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "流行的，普遍的", "examples": [] }
    ]
  },
  {
    "id": "skeleton", "word": "skeleton", "phonetic": "/ˈskelɪtn/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "骨骼，骨架；梗概", "examples": [] }
    ]
  },
  {
    "id": "cherish", "word": "cherish", "phonetic": "/ˈtʃerɪʃ/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "珍爱，珍惜；怀有", "examples": [] }
    ]
  },
  {
    "id": "yell", "word": "yell", "phonetic": "/jel/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "叫喊", "examples": [] }
    ]
  },
  {
    "id": "sale", "word": "sale", "phonetic": "/seɪl/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "卖；拍卖；销售额", "examples": [] }
    ]
  },
  {
    "id": "irrigate", "word": "irrigate", "phonetic": "/ˈɪrɪɡeɪt/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "灌溉", "examples": [] }
    ]
  },
  {
    "id": "why", "word": "why", "phonetic": "/waɪ/", "unit": 3,
    "senses": [
      { "pos": "adv.", "zh": "为什么", "examples": [] }
    ]
  },
  {
    "id": "butter", "word": "butter", "phonetic": "/ˈbʌtə/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "黄油；奶油", "examples": [] }
    ]
  },
  {
    "id": "hint", "word": "hint", "phonetic": "/hɪnt/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "暗示，示意；建议", "examples": [] }
    ]
  },
  {
    "id": "ice", "word": "ice", "phonetic": "/aɪs/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "冰，冰块", "examples": [] },
      { "pos": "v.", "zh": "冰镇", "examples": [] }
    ]
  },
  {
    "id": "vacuum", "word": "vacuum", "phonetic": "/ˈvækjuəm/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "真空；真空吸尘器", "examples": [] }
    ]
  },
  {
    "id": "fall", "word": "fall", "phonetic": "/fɔːl/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "落下；跌倒；陷落", "examples": [] },
      { "pos": "n.", "zh": "秋天", "examples": [] }
    ]
  },
  {
    "id": "overwhelm", "word": "overwhelm", "phonetic": "/ˌoʊvərˈwelm/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "使不知所措；压倒，击败", "examples": [] }
    ]
  },
  {
    "id": "expensive", "word": "expensive", "phonetic": "/ɪksˈpensɪv/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "昂贵的，花钱多的", "examples": [] }
    ]
  },
  {
    "id": "behalf", "word": "behalf", "phonetic": "/bɪˈhɑːf/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "利益，维护，支持；代表", "examples": [] }
    ]
  },
  {
    "id": "ethics", "word": "ethics", "phonetic": "/ˈeθɪks/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "道德规范；伦理学", "examples": [] }
    ]
  },
  {
    "id": "celebrate", "word": "celebrate", "phonetic": "/ˈselɪbreɪt/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "庆祝；歌颂，赞美", "examples": [] }
    ]
  },
  {
    "id": "employer", "word": "employer", "phonetic": "/ɪmˈplɔɪə/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "雇佣者，雇主", "examples": [] }
    ]
  },
  {
    "id": "festival", "word": "festival", "phonetic": "/ˈfestəvəl/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "节日；音乐节", "examples": [] }
    ]
  },
  {
    "id": "happen", "word": "happen", "phonetic": "/ˈhæpən/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "发生；碰巧，恰好", "examples": [] }
    ]
  },
  {
    "id": "plus", "word": "plus", "phonetic": "/plʌs/", "unit": 3,
    "senses": [
      { "pos": "prep.", "zh": "加，加上", "examples": [] },
      { "pos": "adj.", "zh": "正的", "examples": [] }
    ]
  },
  {
    "id": "item", "word": "item", "phonetic": "/ˈaɪtəm/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "条，条款；一条", "examples": [] }
    ]
  },
  {
    "id": "whenever", "word": "whenever", "phonetic": "/wenˈevə/", "unit": 3,
    "senses": [
      { "pos": "conj.", "zh": "无论何时，每当", "examples": [] }
    ]
  },
  {
    "id": "leave", "word": "leave", "phonetic": "/liːv/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "离去；离开；留下，丢下", "examples": [] },
      { "pos": "n.", "zh": "休假", "examples": [] }
    ]
  },
  {
    "id": "attack", "word": "attack", "phonetic": "/əˈtæk/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "攻击，进攻", "examples": [] },
      { "pos": "n.", "zh": "攻击，进攻", "examples": [] }
    ]
  },
  {
    "id": "stake", "word": "stake", "phonetic": "/steɪk/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "桩；赌金；奖品", "examples": [] }
    ]
  },
  {
    "id": "resignation", "word": "resignation", "phonetic": "/ˌrezɪɡˈneɪʃən/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "辞职；放弃；听任，顺从", "examples": [] }
    ]
  },
  {
    "id": "word", "word": "word", "phonetic": "/wɜːd/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "词；话；消息；语言", "examples": [] }
    ]
  },
  {
    "id": "index", "word": "index", "phonetic": "/ˈɪndeks/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "索引；指数；指标", "examples": [] }
    ]
  },
  {
    "id": "deception", "word": "deception", "phonetic": "/dɪˈsepʃn/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "欺骗，骗局", "examples": [] }
    ]
  },
  {
    "id": "yogurt", "word": "yogurt", "phonetic": "/ˈjoʊɡərt/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "酸奶", "examples": [] }
    ]
  },
  {
    "id": "right", "word": "right", "phonetic": "/raɪt/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "正确的；右边的", "examples": [] },
      { "pos": "adv.", "zh": "对，正好", "examples": [] },
      { "pos": "n.", "zh": "权利；右边", "examples": [] }
    ]
  },
  {
    "id": "weed", "word": "weed", "phonetic": "/wiːd/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "杂草，野草", "examples": [] },
      { "pos": "v.", "zh": "除草", "examples": [] }
    ]
  },
  {
    "id": "thus", "word": "thus", "phonetic": "/ðʌs/", "unit": 3,
    "senses": [
      { "pos": "adv.", "zh": "如此，这样；因而", "examples": [] }
    ]
  },
  {
    "id": "pick", "word": "pick", "phonetic": "/pɪk/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "挑选；拾，摘，采", "examples": [] },
      { "pos": "n.", "zh": "镐，鹤嘴锄", "examples": [] }
    ]
  },
  {
    "id": "appreciate", "word": "appreciate", "phonetic": "/əˈpriːʃieɪt/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "欣赏；领会；感谢", "examples": [] }
    ]
  },
  {
    "id": "talk", "word": "talk", "phonetic": "/tɔːk/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "讲话；谈论", "examples": [] }
    ]
  },
  {
    "id": "lower", "word": "lower", "phonetic": "/ˈləʊə/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "较低的", "examples": [] },
      { "pos": "v.", "zh": "放下", "examples": [] }
    ]
  },
  {
    "id": "frequency", "word": "frequency", "phonetic": "/ˈfriːkwənsi/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "屡次；次数；频率", "examples": [] }
    ]
  },
  {
    "id": "alert", "word": "alert", "phonetic": "/əˈlɜːrt/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "警觉的，机敏的", "examples": [] },
      { "pos": "v.", "zh": "使警觉，提醒", "examples": [] },
      { "pos": "n.", "zh": "警报", "examples": [] }
    ]
  },
  {
    "id": "preferential", "word": "preferential", "phonetic": "/ˌprefəˈrenʃl/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "优先的，优惠的", "examples": [] }
    ]
  },
  {
    "id": "nothing", "word": "nothing", "phonetic": "/ˈnʌθɪŋ/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "没有东西", "examples": [] },
      { "pos": "adv.", "zh": "毫不", "examples": [] }
    ]
  },
  {
    "id": "hazard", "word": "hazard", "phonetic": "/ˈhæzəd/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "危险；公害", "examples": [] }
    ]
  },
  {
    "id": "with", "word": "with", "phonetic": "/wɪð/", "unit": 3,
    "senses": [
      { "pos": "prep.", "zh": "和…一起；具有；用", "examples": [] }
    ]
  },
  {
    "id": "revolution", "word": "revolution", "phonetic": "/ˌrevəˈluːʃən/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "革命；旋转，绕转", "examples": [] }
    ]
  },
  {
    "id": "follow", "word": "follow", "phonetic": "/ˈfɒləʊ/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "跟随；结果是", "examples": [] }
    ]
  },
  {
    "id": "scar", "word": "scar", "phonetic": "/skɑː/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "伤疤，伤痕；创伤", "examples": [] }
    ]
  },
  {
    "id": "belt", "word": "belt", "phonetic": "/belt/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "带，腰带；皮带；区", "examples": [] }
    ]
  },
  {
    "id": "promise", "word": "promise", "phonetic": "/ˈprɒmɪs/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "诺言；指望", "examples": [] },
      { "pos": "v.", "zh": "允诺", "examples": [] }
    ]
  },
  {
    "id": "devise", "word": "devise", "phonetic": "/dɪˈvaɪz/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "设计，发明", "examples": [] }
    ]
  },
  {
    "id": "state", "word": "state", "phonetic": "/steɪt/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "状态；国家；州", "examples": [] },
      { "pos": "v.", "zh": "陈述，说明，阐明", "examples": [] }
    ]
  },
  {
    "id": "join", "word": "join", "phonetic": "/dʒɔɪn/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "参加；连接", "examples": [] }
    ]
  },
  {
    "id": "colon", "word": "colon", "phonetic": "/ˈkoʊlən/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "冒号；结肠", "examples": [] }
    ]
  },
  {
    "id": "slippery", "word": "slippery", "phonetic": "/ˈslɪpəri/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "滑的，使人滑跤的", "examples": [] }
    ]
  },
  {
    "id": "remark", "word": "remark", "phonetic": "/rɪˈmɑːk/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "评论，谈论", "examples": [] },
      { "pos": "n.", "zh": "评论，谈论", "examples": [] }
    ]
  },
  {
    "id": "lump", "word": "lump", "phonetic": "/lʌmp/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "团，块；肿块", "examples": [] }
    ]
  },
  {
    "id": "flexible", "word": "flexible", "phonetic": "/ˈfleksəbl/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "易弯曲的；灵活的", "examples": [] }
    ]
  },
  {
    "id": "namely", "word": "namely", "phonetic": "/ˈneɪmli/", "unit": 3,
    "senses": [
      { "pos": "adv.", "zh": "即，也就是", "examples": [] }
    ]
  },
  {
    "id": "enemy", "word": "enemy", "phonetic": "/ˈenɪmi/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "敌人；仇敌；敌兵", "examples": [] }
    ]
  },
  {
    "id": "disrupt", "word": "disrupt", "phonetic": "/dɪsˈrʌpt/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "扰乱，使中断", "examples": [] }
    ]
  },
  {
    "id": "beg", "word": "beg", "phonetic": "/beɡ/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "乞求；请求", "examples": [] }
    ]
  },
  {
    "id": "unite", "word": "unite", "phonetic": "/juˈnaɪt/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "联合；使联合", "examples": [] }
    ]
  },
  {
    "id": "secretary", "word": "secretary", "phonetic": "/ˈsekrəteri/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "秘书；书记；大臣", "examples": [] }
    ]
  },
  {
    "id": "pronounce", "word": "pronounce", "phonetic": "/prəˈnaʊns/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "发…的音；宣布", "examples": [] }
    ]
  },
  {
    "id": "prohibit", "word": "prohibit", "phonetic": "/prəˈhɪbɪt/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "禁止，阻止", "examples": [] }
    ]
  },
  {
    "id": "artificial", "word": "artificial", "phonetic": "/ˌɑːtɪˈfɪʃəl/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "人工的；矫揉造作的", "examples": [] }
    ]
  },
  {
    "id": "cartoon", "word": "cartoon", "phonetic": "/kɑːrˈtuːn/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "漫画；动画片", "examples": [] }
    ]
  },
  {
    "id": "appliance", "word": "appliance", "phonetic": "/əˈplaɪəns/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "用具，器具，器械", "examples": [] }
    ]
  },
  {
    "id": "restraint", "word": "restraint", "phonetic": "/rɪsˈtreɪnt/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "抑制；遏制；克制", "examples": [] }
    ]
  },
  {
    "id": "ability", "word": "ability", "phonetic": "/əˈbɪləti/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "能力；才能", "examples": [
        { "en": "Reading every day will improve your ability to write well.", "zh": "每天阅读会提高你的写作能力。", "hl": "ability" }
      ] }
    ]
  },
  {
    "id": "climax", "word": "climax", "phonetic": "/ˈklaɪmæks/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "高潮，顶点", "examples": [] }
    ]
  },
  {
    "id": "mister", "word": "mister", "phonetic": "/ˈmɪstə/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "先生", "examples": [] }
    ]
  },
  {
    "id": "device", "word": "device", "phonetic": "/dɪˈvaɪs/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "器械，装置；设计", "examples": [] }
    ]
  },
  {
    "id": "scarce", "word": "scarce", "phonetic": "/skeəs/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "缺乏的；稀有的", "examples": [] }
    ]
  },
  {
    "id": "steer", "word": "steer", "phonetic": "/stɪə/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "驾驶", "examples": [] }
    ]
  },
  {
    "id": "clay", "word": "clay", "phonetic": "/kleɪ/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "粘土，泥土；肉体", "examples": [] }
    ]
  },
  {
    "id": "fake", "word": "fake", "phonetic": "/feɪk/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "假的，伪造的", "examples": [] },
      { "pos": "n.", "zh": "假货，赝品", "examples": [] },
      { "pos": "v.", "zh": "伪造；假装", "examples": [] }
    ]
  },
  {
    "id": "injure", "word": "injure", "phonetic": "/ˈɪndʒə/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "伤害，损害，损伤", "examples": [] }
    ]
  },
  {
    "id": "wire", "word": "wire", "phonetic": "/ˈwaɪə/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "金属线；电缆；电信", "examples": [] }
    ]
  },
  {
    "id": "memorize", "word": "memorize", "phonetic": "/ˈmeməraɪz/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "记住，背熟", "examples": [] }
    ]
  },
  {
    "id": "conclusion", "word": "conclusion", "phonetic": "/kənˈkluːʒən/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "结论，推论；结尾", "examples": [] }
    ]
  },
  {
    "id": "must", "word": "must", "phonetic": "/mʌst/", "unit": 3,
    "senses": [
      { "pos": "aux.", "zh": "必须；必然要；一定，肯定", "examples": [] }
    ]
  },
  {
    "id": "eighteen", "word": "eighteen", "phonetic": "/ˌeɪˈtiːn/", "unit": 3,
    "senses": [
      { "pos": "num.", "zh": "十八，十八个", "examples": [] }
    ]
  },
  {
    "id": "wolf", "word": "wolf", "phonetic": "/wʊlf/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "狼", "examples": [] }
    ]
  },
  {
    "id": "prefer", "word": "prefer", "phonetic": "/prɪˈfɜː/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "更喜欢；宁可，宁愿", "examples": [] }
    ]
  },
  {
    "id": "exhaustive", "word": "exhaustive", "phonetic": "/ɪɡˈzɔːstɪv/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "（调查、研究等）详尽无遗的", "examples": [] }
    ]
  },
  {
    "id": "vigorous", "word": "vigorous", "phonetic": "/ˈvɪɡərəs/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "朝气蓬勃的", "examples": [] }
    ]
  },
  {
    "id": "harmony", "word": "harmony", "phonetic": "/ˈhɑːməni/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "调合，协调，和谐", "examples": [] }
    ]
  },
  {
    "id": "basket", "word": "basket", "phonetic": "/ˈbɑːskɪt/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "篮，篓，筐", "examples": [] }
    ]
  },
  {
    "id": "personal", "word": "personal", "phonetic": "/ˈpɜːsənl/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "个人的；本人的", "examples": [] }
    ]
  },
  {
    "id": "pig", "word": "pig", "phonetic": "/pɪɡ/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "猪，小猪，野猪", "examples": [] }
    ]
  },
  // ==================== List 4 ====================
  {
    "id": "you", "word": "you", "phonetic": "/juː/", "unit": 4,
    "senses": [
      { "pos": "pron.", "zh": "你，你们", "examples": [] }
    ]
  },
  {
    "id": "lot", "word": "lot", "phonetic": "/lɒt/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "许多，大量；签，阄", "examples": [] }
    ]
  },
  {
    "id": "dash", "word": "dash", "phonetic": "/dæʃ/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "使猛撞；溅", "examples": [] },
      { "pos": "n.", "zh": "猛冲；短跑；破折号", "examples": [] }
    ]
  },
  {
    "id": "handful", "word": "handful", "phonetic": "/ˈhændfʊl/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "一把；少数，一小撮", "examples": [] }
    ]
  },
  {
    "id": "leather", "word": "leather", "phonetic": "/ˈleðə/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "皮革；皮革制品", "examples": [] }
    ]
  },
  {
    "id": "ham", "word": "ham", "phonetic": "/hæm/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "火腿", "examples": [] }
    ]
  },
  {
    "id": "sufficient", "word": "sufficient", "phonetic": "/səˈfɪʃənt/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "足够的，充分的", "examples": [] }
    ]
  },
  {
    "id": "scatter", "word": "scatter", "phonetic": "/ˈskætə/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "使消散；撒；散播", "examples": [] }
    ]
  },
  {
    "id": "shed", "word": "shed", "phonetic": "/ʃed/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "流出；散发；脱落", "examples": [] },
      { "pos": "n.", "zh": "棚，小屋；货棚", "examples": [] }
    ]
  },
  {
    "id": "hall", "word": "hall", "phonetic": "/hɔːl/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "门厅；过道；会堂", "examples": [] }
    ]
  },
  {
    "id": "brow", "word": "brow", "phonetic": "/braʊ/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "额；眉，眉毛", "examples": [] }
    ]
  },
  {
    "id": "indifferent", "word": "indifferent", "phonetic": "/ɪnˈdɪfərənt/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "冷漠的；不积极的", "examples": [] }
    ]
  },
  {
    "id": "procession", "word": "procession", "phonetic": "/prəˈseʃən/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "队伍，行列", "examples": [] }
    ]
  },
  {
    "id": "broad", "word": "broad", "phonetic": "/brɔːd/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "宽的，阔的；广泛的", "examples": [] }
    ]
  },
  {
    "id": "loud", "word": "loud", "phonetic": "/laʊd/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "响亮的；吵闹的；大声的", "examples": [] }
    ]
  },
  {
    "id": "chief", "word": "chief", "phonetic": "/tʃiːf/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "主要的；首席的", "examples": [] }
    ]
  },
  {
    "id": "jury", "word": "jury", "phonetic": "/ˈdʒʊəri/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "陪审团；评奖团", "examples": [] }
    ]
  },
  {
    "id": "design", "word": "design", "phonetic": "/dɪˈzaɪn/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "设计", "examples": [] },
      { "pos": "n.", "zh": "设计；图样", "examples": [] }
    ]
  },
  {
    "id": "semester", "word": "semester", "phonetic": "/sɪˈmestə/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "半年；学期，半学年", "examples": [] }
    ]
  },
  {
    "id": "intrude", "word": "intrude", "phonetic": "/ɪnˈtruːd/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "闯入，打扰", "examples": [] }
    ]
  },
  {
    "id": "spokesman", "word": "spokesman", "phonetic": "/ˈspoʊksmən/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "发言人", "examples": [] }
    ]
  },
  {
    "id": "blind", "word": "blind", "phonetic": "/blaɪnd/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "瞎的；盲目的", "examples": [] }
    ]
  },
  {
    "id": "anyway", "word": "anyway", "phonetic": "/ˈeniweɪ/", "unit": 4,
    "senses": [
      { "pos": "adv.", "zh": "无论如何，不管怎样（同 anyhow）", "examples": [] }
    ]
  },
  {
    "id": "gate", "word": "gate", "phonetic": "/ɡeɪt/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "大门；篱笆门", "examples": [] }
    ]
  },
  {
    "id": "video", "word": "video", "phonetic": "/ˈvɪdiəʊ/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "电视的", "examples": [] },
      { "pos": "n.", "zh": "电视；录像，视频", "examples": [] }
    ]
  },
  {
    "id": "prescribe", "word": "prescribe", "phonetic": "/prɪsˈkraɪb/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "命令；处（方）", "examples": [] }
    ]
  },
  {
    "id": "evident", "word": "evident", "phonetic": "/ˈevɪdənt/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "明显的，明白的", "examples": [] }
    ]
  },
  {
    "id": "category", "word": "category", "phonetic": "/ˈkætəɡɔːri/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "种类，类别", "examples": [] }
    ]
  },
  {
    "id": "adjective", "word": "adjective", "phonetic": "/ˈædʒɪktɪv/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "形容词", "examples": [] },
      { "pos": "adj.", "zh": "形容词的", "examples": [] }
    ]
  },
  {
    "id": "multiple", "word": "multiple", "phonetic": "/ˈmʌltɪpl/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "多种多样的；复合的；并联的", "examples": [] }
    ]
  },
  {
    "id": "total", "word": "total", "phonetic": "/ˈtəʊtl/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "总的", "examples": [] },
      { "pos": "v.", "zh": "合计，总共", "examples": [] }
    ]
  },
  {
    "id": "husband", "word": "husband", "phonetic": "/ˈhʌzbənd/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "丈夫", "examples": [] }
    ]
  },
  {
    "id": "bear", "word": "bear", "phonetic": "/beə/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "容忍；负担；生育", "examples": [] },
      { "pos": "n.", "zh": "熊；粗鲁的人", "examples": [] }
    ]
  },
  {
    "id": "aboard", "word": "aboard", "phonetic": "/əˈbɔːd/", "unit": 4,
    "senses": [
      { "pos": "adv.", "zh": "在船（车）上；上船", "examples": [] }
    ]
  },
  {
    "id": "so", "word": "so", "phonetic": "/səʊ/", "unit": 4,
    "senses": [
      { "pos": "adv.", "zh": "这样；这么；非常", "examples": [] },
      { "pos": "conj.", "zh": "因此，所以", "examples": [] }
    ]
  },
  {
    "id": "sometime", "word": "sometime", "phonetic": "/ˈsʌmtaɪm/", "unit": 4,
    "senses": [
      { "pos": "adv.", "zh": "在某一时候；从前", "examples": [] }
    ]
  },
  {
    "id": "despair", "word": "despair", "phonetic": "/dɪsˈpeə/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "绝望", "examples": [] },
      { "pos": "v.", "zh": "绝望", "examples": [] }
    ]
  },
  {
    "id": "sausage", "word": "sausage", "phonetic": "/ˈsɒsɪdʒ/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "香肠，腊肠", "examples": [] }
    ]
  },
  {
    "id": "confirm", "word": "confirm", "phonetic": "/kənˈfɜːm/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "证实，肯定；批准", "examples": [] }
    ]
  },
  {
    "id": "resort", "word": "resort", "phonetic": "/rɪˈzɔːt/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "求助，凭借", "examples": [] },
      { "pos": "n.", "zh": "求助，凭借", "examples": [] }
    ]
  },
  {
    "id": "modify", "word": "modify", "phonetic": "/ˈmɒdɪfaɪ/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "更改，修改；修饰", "examples": [] }
    ]
  },
  {
    "id": "politician", "word": "politician", "phonetic": "/pɒlɪˈtɪʃən/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "政治家；政客", "examples": [] }
    ]
  },
  {
    "id": "often", "word": "often", "phonetic": "/ˈɔːfn/", "unit": 4,
    "senses": [
      { "pos": "adv.", "zh": "经常，常常", "examples": [] }
    ]
  },
  {
    "id": "discuss", "word": "discuss", "phonetic": "/dɪsˈkʌs/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "讨论，谈论；论述", "examples": [] }
    ]
  },
  {
    "id": "cope", "word": "cope", "phonetic": "/kəʊp/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "对付，应付", "examples": [] }
    ]
  },
  {
    "id": "them", "word": "them", "phonetic": "/ðem/", "unit": 4,
    "senses": [
      { "pos": "pron.", "zh": "（宾格）他们", "examples": [] }
    ]
  },
  {
    "id": "press", "word": "press", "phonetic": "/pres/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "压，按，揿；催促", "examples": [] }
    ]
  },
  {
    "id": "connection", "word": "connection", "phonetic": "/kəˈnekʃən/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "连接，联系；连贯性", "examples": [] }
    ]
  },
  {
    "id": "year", "word": "year", "phonetic": "/jɪə/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "年；年年", "examples": [] }
    ]
  },
  {
    "id": "excursion", "word": "excursion", "phonetic": "/ɪksˈkɜːʃən/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "远足；短途旅行", "examples": [] }
    ]
  },
  {
    "id": "respect", "word": "respect", "phonetic": "/rɪsˈpekt/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "尊敬，尊重", "examples": [] },
      { "pos": "v.", "zh": "尊敬，尊重", "examples": [] }
    ]
  },
  {
    "id": "harvest", "word": "harvest", "phonetic": "/ˈhɑːvɪst/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "收获，收成", "examples": [] },
      { "pos": "v.", "zh": "收割", "examples": [] }
    ]
  },
  {
    "id": "wheat", "word": "wheat", "phonetic": "/wiːt/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "小麦", "examples": [] }
    ]
  },
  {
    "id": "fairly", "word": "fairly", "phonetic": "/ˈfeəli/", "unit": 4,
    "senses": [
      { "pos": "adv.", "zh": "相当；公平地", "examples": [] }
    ]
  },
  {
    "id": "outlook", "word": "outlook", "phonetic": "/ˈaʊtlʊk/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "观点，看法；展望", "examples": [] }
    ]
  },
  {
    "id": "exercise", "word": "exercise", "phonetic": "/ˈeksəsaɪz/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "锻炼，训练", "examples": [] },
      { "pos": "v.", "zh": "练习", "examples": [] }
    ]
  },
  {
    "id": "honorable", "word": "honorable", "phonetic": "/ˈɒnərəbl/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "诚实的；光荣的", "examples": [] }
    ]
  },
  {
    "id": "up", "word": "up", "phonetic": "/ʌp/", "unit": 4,
    "senses": [
      { "pos": "adv.", "zh": "向上；起床，起来", "examples": [] },
      { "pos": "prep.", "zh": "沿着…向上", "examples": [] }
    ]
  },
  {
    "id": "earnings", "word": "earnings", "phonetic": "/ˈɜːrnɪŋz/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "收入，工资；利润", "examples": [] }
    ]
  },
  {
    "id": "buckle", "word": "buckle", "phonetic": "/ˈbʌkl/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "搭扣，扣环", "examples": [] },
      { "pos": "v.", "zh": "扣住；（使）变形", "examples": [] }
    ]
  },
  {
    "id": "impulse", "word": "impulse", "phonetic": "/ˈɪmpʌls/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "冲动；推动力", "examples": [] }
    ]
  },
  {
    "id": "in", "word": "in", "phonetic": "/ɪn/", "unit": 4,
    "senses": [
      { "pos": "prep.", "zh": "在…里；用（语言、材料等）", "examples": [] },
      { "pos": "adv.", "zh": "进，入", "examples": [] }
    ]
  },
  {
    "id": "winter", "word": "winter", "phonetic": "/ˈwɪntə/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "冬天，冬季", "examples": [] }
    ]
  },
  {
    "id": "wipe", "word": "wipe", "phonetic": "/waɪp/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "揩，擦", "examples": [] },
      { "pos": "n.", "zh": "揩，擦", "examples": [] }
    ]
  },
  {
    "id": "meanwhile", "word": "meanwhile", "phonetic": "/ˈmɪnhwaɪl/", "unit": 4,
    "senses": [
      { "pos": "adv.", "zh": "同时，当时", "examples": [] }
    ]
  },
  {
    "id": "bottom", "word": "bottom", "phonetic": "/ˈbɒtəm/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "底，底部，根基", "examples": [] }
    ]
  },
  {
    "id": "definition", "word": "definition", "phonetic": "/ˌdefɪˈnɪʃən/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "定义，释义；定界", "examples": [] }
    ]
  },
  {
    "id": "gas", "word": "gas", "phonetic": "/ɡæs/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "煤气；气体；汽油", "examples": [] }
    ]
  },
  {
    "id": "landscape", "word": "landscape", "phonetic": "/ˈlændskeɪp/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "风景，景色；风景画", "examples": [] }
    ]
  },
  {
    "id": "installation", "word": "installation", "phonetic": "/ˌɪnstəˈleɪʃən/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "安装；装置；设施", "examples": [] }
    ]
  },
  {
    "id": "cosmos", "word": "cosmos", "phonetic": "/ˈkɑːzmoʊs/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "宇宙", "examples": [] }
    ]
  },
  {
    "id": "compass", "word": "compass", "phonetic": "/ˈkʌmpəs/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "罗盘，指南针；圆规", "examples": [] }
    ]
  },
  {
    "id": "zoology", "word": "zoology", "phonetic": "/zoʊˈɑːlədʒi/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "动物学", "examples": [] }
    ]
  },
  {
    "id": "carbon", "word": "carbon", "phonetic": "/ˈkɑːbən/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "碳", "examples": [] }
    ]
  },
  {
    "id": "condition", "word": "condition", "phonetic": "/kənˈdɪʃən/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "状况，状态；环境", "examples": [] }
    ]
  },
  {
    "id": "journey", "word": "journey", "phonetic": "/ˈdʒɜːni/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "旅行，旅程", "examples": [] }
    ]
  },
  {
    "id": "money", "word": "money", "phonetic": "/ˈmʌni/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "货币；金钱，财富", "examples": [] }
    ]
  },
  {
    "id": "counsel", "word": "counsel", "phonetic": "/ˈkaʊnsl/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "劝告，建议；律师", "examples": [] },
      { "pos": "v.", "zh": "劝告，提供咨询", "examples": [] }
    ]
  },
  {
    "id": "song", "word": "song", "phonetic": "/sɒŋ/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "歌唱；歌曲，歌词", "examples": [] }
    ]
  },
  {
    "id": "dark", "word": "dark", "phonetic": "/dɑːk/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "暗的；黑色的", "examples": [] }
    ]
  },
  {
    "id": "acceptance", "word": "acceptance", "phonetic": "/əkˈseptəns/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "接受，验收；承认", "examples": [] }
    ]
  },
  {
    "id": "sorry", "word": "sorry", "phonetic": "/ˈsɒri/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "难过的；对不起的", "examples": [] }
    ]
  },
  {
    "id": "affectionate", "word": "affectionate", "phonetic": "/əˈfekʃənət/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "充满深情的，慈爱的", "examples": [] }
    ]
  },
  {
    "id": "evaluate", "word": "evaluate", "phonetic": "/ɪˈvæljueɪt/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "评价，估…的价", "examples": [] }
    ]
  },
  {
    "id": "book", "word": "book", "phonetic": "/bʊk/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "书，书籍", "examples": [] },
      { "pos": "v.", "zh": "预定", "examples": [] }
    ]
  },
  {
    "id": "broom", "word": "broom", "phonetic": "/bruːm/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "扫帚", "examples": [] }
    ]
  },
  {
    "id": "vacant", "word": "vacant", "phonetic": "/ˈveɪkənt/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "空的；未被占用的", "examples": [] }
    ]
  },
  {
    "id": "gifted", "word": "gifted", "phonetic": "/ˈɡɪftɪd/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "有天赋的，有才华的", "examples": [] }
    ]
  },
  {
    "id": "eight", "word": "eight", "phonetic": "/eɪt/", "unit": 4,
    "senses": [
      { "pos": "num.", "zh": "八，八个，第八", "examples": [] }
    ]
  },
  {
    "id": "strip", "word": "strip", "phonetic": "/strɪp/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "剥；夺去", "examples": [] },
      { "pos": "n.", "zh": "条带", "examples": [] }
    ]
  },
  {
    "id": "boy", "word": "boy", "phonetic": "/bɔɪ/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "男孩，少年；家伙", "examples": [] }
    ]
  },
  {
    "id": "tray", "word": "tray", "phonetic": "/treɪ/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "（浅）盘，托盘，碟", "examples": [] }
    ]
  },
  {
    "id": "extreme", "word": "extreme", "phonetic": "/ɪkˈstriːm/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "极度的；尽头的", "examples": [] }
    ]
  },
  {
    "id": "see", "word": "see", "phonetic": "/siː/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "看见；遇见；看出；明白，理解", "examples": [] }
    ]
  },
  {
    "id": "similar", "word": "similar", "phonetic": "/ˈsɪmɪlə/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "相似的，类似的", "examples": [] }
    ]
  },
  {
    "id": "overtake", "word": "overtake", "phonetic": "/ˌəʊvəˈteɪk/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "追上，赶上；压倒", "examples": [] }
    ]
  },
  {
    "id": "infrastructure", "word": "infrastructure", "phonetic": "/ˈɪnfrəstrʌktʃər/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "基础设施", "examples": [] }
    ]
  },
  {
    "id": "footprint", "word": "footprint", "phonetic": "/ˈfʊtprɪnt/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "脚印，足迹", "examples": [] }
    ]
  },
  {
    "id": "self", "word": "self", "phonetic": "/self/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "自我，自己", "examples": [] }
    ]
  },
  {
    "id": "lady", "word": "lady", "phonetic": "/ˈleɪdi/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "女士，夫人；贵妇人", "examples": [] }
    ]
  },
  {
    "id": "slave", "word": "slave", "phonetic": "/sleɪv/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "奴隶；苦工", "examples": [] }
    ]
  },
  {
    "id": "vitamin", "word": "vitamin", "phonetic": "/ˈvaɪtəmɪn/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "维生素，维他命", "examples": [] }
    ]
  },
  {
    "id": "convey", "word": "convey", "phonetic": "/kənˈveɪ/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "传送；运送；传播", "examples": [] }
    ]
  },
  {
    "id": "hang", "word": "hang", "phonetic": "/hæŋ/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "挂，悬；吊死", "examples": [] }
    ]
  },
  {
    "id": "equal", "word": "equal", "phonetic": "/ˈiːkwəl/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "相等的；平等的", "examples": [] }
    ]
  },
  {
    "id": "hindrance", "word": "hindrance", "phonetic": "/ˈhɪndrəns/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "妨碍，障碍（物）", "examples": [] }
    ]
  },
  {
    "id": "heart", "word": "heart", "phonetic": "/hɑːt/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "心，内心；勇气", "examples": [] }
    ]
  },
  {
    "id": "soak", "word": "soak", "phonetic": "/səʊk/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "浸，泡；浸泡", "examples": [] }
    ]
  },
  {
    "id": "nationality", "word": "nationality", "phonetic": "/ˌnæʃəˈnælɪti/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "国籍；民族，族", "examples": [] }
    ]
  },
  {
    "id": "hasty", "word": "hasty", "phonetic": "/ˈheɪsti/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "急速的；仓促的", "examples": [] }
    ]
  },
  {
    "id": "hide", "word": "hide", "phonetic": "/haɪd/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "把…藏起来；隐瞒", "examples": [] }
    ]
  },
  {
    "id": "consent", "word": "consent", "phonetic": "/kənˈsent/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "同意，赞成", "examples": [] },
      { "pos": "v.", "zh": "同意", "examples": [] }
    ]
  },
  {
    "id": "earth", "word": "earth", "phonetic": "/ɜːθ/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "地球；陆地，地面", "examples": [] }
    ]
  },
  {
    "id": "controversial", "word": "controversial", "phonetic": "/ˌkɑːntrəˈvɜːrʃl/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "有争议的", "examples": [] }
    ]
  },
  {
    "id": "deadly", "word": "deadly", "phonetic": "/ˈdedli/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "致命的，死一般的", "examples": [] }
    ]
  },
  {
    "id": "polite", "word": "polite", "phonetic": "/pəˈlaɪt/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "有礼貌的；有教养的", "examples": [] }
    ]
  },
  {
    "id": "soluble", "word": "soluble", "phonetic": "/ˈsɒljʊbl/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "可溶的；可以解决的", "examples": [] }
    ]
  },
  {
    "id": "evolution", "word": "evolution", "phonetic": "/evəˈluːʃən/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "进化，演化；发展", "examples": [] }
    ]
  },
  {
    "id": "productive", "word": "productive", "phonetic": "/prəˈdʌktɪv/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "生产的；丰饶的", "examples": [] }
    ]
  },
  {
    "id": "participant", "word": "participant", "phonetic": "/pɑːrˈtɪsɪpənt/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "参与者，参加者", "examples": [] }
    ]
  },
  {
    "id": "accelerate", "word": "accelerate", "phonetic": "/əkˈseləreɪt/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "（使）加快；促进", "examples": [] }
    ]
  },
  {
    "id": "subtract", "word": "subtract", "phonetic": "/səbˈtrækt/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "减，减去，去掉", "examples": [] }
    ]
  },
  {
    "id": "freeze", "word": "freeze", "phonetic": "/friːz/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "冻；结冻；使结冰", "examples": [] }
    ]
  },
  {
    "id": "spoil", "word": "spoil", "phonetic": "/spɔɪl/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "损坏，糟蹋；宠坏", "examples": [] }
    ]
  },
  {
    "id": "bathroom", "word": "bathroom", "phonetic": "/ˈbɑːθruːm/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "浴室；盥洗室", "examples": [] }
    ]
  },
  {
    "id": "ozone", "word": "ozone", "phonetic": "/ˈoʊzoʊn/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "臭氧", "examples": [] }
    ]
  },
  {
    "id": "reliance", "word": "reliance", "phonetic": "/rɪˈlaɪəns/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "依靠，依赖；信赖", "examples": [] }
    ]
  },
  {
    "id": "luxury", "word": "luxury", "phonetic": "/ˈlʌkʃəri/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "奢侈，奢华；奢侈品", "examples": [] }
    ]
  },
  {
    "id": "abolish", "word": "abolish", "phonetic": "/əˈbɑːlɪʃ/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "废除，取消", "examples": [] }
    ]
  },
  {
    "id": "disorder", "word": "disorder", "phonetic": "/dɪsˈɔːdə/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "混乱，杂乱；骚乱", "examples": [] }
    ]
  },
  {
    "id": "snow", "word": "snow", "phonetic": "/snəʊ/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "雪", "examples": [] },
      { "pos": "v.", "zh": "下雪", "examples": [] }
    ]
  },
  {
    "id": "shiver", "word": "shiver", "phonetic": "/ˈʃɪvə/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "颤抖，哆嗦", "examples": [] },
      { "pos": "n.", "zh": "冷颤", "examples": [] }
    ]
  },
  {
    "id": "plain", "word": "plain", "phonetic": "/pleɪn/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "平原", "examples": [] },
      { "pos": "adj.", "zh": "清楚的", "examples": [] }
    ]
  },
  {
    "id": "same", "word": "same", "phonetic": "/seɪm/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "同一的，相同的", "examples": [] }
    ]
  },
  {
    "id": "screw", "word": "screw", "phonetic": "/skruː/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "螺旋，螺丝", "examples": [] },
      { "pos": "v.", "zh": "拧紧", "examples": [] }
    ]
  },
  {
    "id": "dictator", "word": "dictator", "phonetic": "/ˈdɪkteɪtər/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "独裁者", "examples": [] }
    ]
  },
  {
    "id": "defeat", "word": "defeat", "phonetic": "/dɪˈfiːt/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "战胜，击败；挫败", "examples": [] }
    ]
  },
  {
    "id": "bit", "word": "bit", "phonetic": "/bɪt/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "一点，一些，小片", "examples": [] }
    ]
  },
  {
    "id": "deal", "word": "deal", "phonetic": "/diːl/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "买卖；待遇", "examples": [] },
      { "pos": "v.", "zh": "处理，应付；给予", "examples": [] }
    ]
  },
  {
    "id": "nose", "word": "nose", "phonetic": "/nəʊz/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "鼻子；突出部分", "examples": [] }
    ]
  },
  {
    "id": "psychology", "word": "psychology", "phonetic": "/saɪˈkɑːlədʒi/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "心理学；心理", "examples": [] }
    ]
  },
  {
    "id": "affection", "word": "affection", "phonetic": "/əˈfekʃən/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "慈爱，爱；爱慕", "examples": [] }
    ]
  },
  {
    "id": "hateful", "word": "hateful", "phonetic": "/ˈheɪtfʊl/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "可恨的，可恶的", "examples": [] }
    ]
  },
  {
    "id": "gloom", "word": "gloom", "phonetic": "/ɡluːm/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "忧郁，沮丧；昏暗", "examples": [] }
    ]
  },
  {
    "id": "debate", "word": "debate", "phonetic": "/dɪˈbeɪt/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "争论，辩论", "examples": [] },
      { "pos": "v.", "zh": "争论，辩论", "examples": [] }
    ]
  },
  {
    "id": "week", "word": "week", "phonetic": "/wiːk/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "星期，周", "examples": [] }
    ]
  },
  {
    "id": "gangster", "word": "gangster", "phonetic": "/ˈɡæŋstər/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "匪徒，歹徒", "examples": [] }
    ]
  },
  {
    "id": "steak", "word": "steak", "phonetic": "/steɪk/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "牛排，肉排", "examples": [] }
    ]
  },
  {
    "id": "wagon", "word": "wagon", "phonetic": "/ˈwæɡən/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "四轮运货马车", "examples": [] }
    ]
  },
  {
    "id": "relevant", "word": "relevant", "phonetic": "/ˈrelɪvənt/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "有关的，贴切的", "examples": [] }
    ]
  },
  {
    "id": "worthwhile", "word": "worthwhile", "phonetic": "/ˌwɜːθˈwaɪl/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "值得花时间的", "examples": [] }
    ]
  },
  {
    "id": "prejudice", "word": "prejudice", "phonetic": "/ˈpredʒʊdɪs/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "偏见，成见", "examples": [] }
    ]
  },
  {
    "id": "sixty", "word": "sixty", "phonetic": "/ˈsɪksti/", "unit": 4,
    "senses": [
      { "pos": "num.", "zh": "六十，六十个", "examples": [] }
    ]
  },
  {
    "id": "criticize", "word": "criticize", "phonetic": "/ˈkrɪtɪsaɪz/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "批评；评论；非难", "examples": [] }
    ]
  },
  {
    "id": "eager", "word": "eager", "phonetic": "/ˈiːɡə/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "渴望的，热切的", "examples": [] }
    ]
  },
  {
    "id": "quarterly", "word": "quarterly", "phonetic": "/ˈkwɔːtəli/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "季度的", "examples": [] },
      { "pos": "adv.", "zh": "季度地", "examples": [] }
    ]
  },
  {
    "id": "available", "word": "available", "phonetic": "/əˈveɪləbl/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "可利用的；通用的", "examples": [] }
    ]
  },
  {
    "id": "bubble", "word": "bubble", "phonetic": "/ˈbʌbl/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "泡", "examples": [] },
      { "pos": "v.", "zh": "冒泡，沸腾", "examples": [] }
    ]
  },
  {
    "id": "cliff", "word": "cliff", "phonetic": "/klɪf/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "悬崖，峭壁", "examples": [] }
    ]
  },
  {
    "id": "quarter", "word": "quarter", "phonetic": "/ˈkwɔːtə/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "四分之一；一刻钟", "examples": [] }
    ]
  },
  {
    "id": "majority", "word": "majority", "phonetic": "/məˈdʒɒrɪti/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "多数，大多数", "examples": [] }
    ]
  },
  {
    "id": "fasten", "word": "fasten", "phonetic": "/ˈfɑːsn/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "扎牢，扣住", "examples": [] }
    ]
  },
  {
    "id": "point", "word": "point", "phonetic": "/pɔɪnt/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "点；要点；细目；分", "examples": [] },
      { "pos": "v.", "zh": "指，指向", "examples": [] }
    ]
  },
  {
    "id": "circulate", "word": "circulate", "phonetic": "/ˈsɜːkjʊleɪt/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "使循环；循环", "examples": [] }
    ]
  },
  {
    "id": "cite", "word": "cite", "phonetic": "/saɪt/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "引用，引证；列举", "examples": [] }
    ]
  },
  {
    "id": "handbook", "word": "handbook", "phonetic": "/ˈhændbʊk/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "手册，指南", "examples": [] }
    ]
  },
  {
    "id": "bypass", "word": "bypass", "phonetic": "/ˈbaɪpæs/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "旁路，绕行道路", "examples": [] },
      { "pos": "v.", "zh": "绕过，避开", "examples": [] }
    ]
  },
  {
    "id": "healthy", "word": "healthy", "phonetic": "/ˈhelθi/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "健康的；有益健康的", "examples": [] }
    ]
  },
  {
    "id": "other", "word": "other", "phonetic": "/ˈʌðə/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "另外的；其余的", "examples": [] }
    ]
  },
  {
    "id": "quote", "word": "quote", "phonetic": "/kwəʊt/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "引用，引证；报价", "examples": [] }
    ]
  },
  {
    "id": "coat", "word": "coat", "phonetic": "/kəʊt/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "外套，上衣；表皮", "examples": [] }
    ]
  },
  {
    "id": "friendship", "word": "friendship", "phonetic": "/ˈfrendʃɪp/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "友谊，友好", "examples": [] }
    ]
  },
  {
    "id": "mile", "word": "mile", "phonetic": "/maɪl/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "英里", "examples": [] }
    ]
  },
  {
    "id": "origin", "word": "origin", "phonetic": "/ˈɒrɪdʒɪn/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "起源，由来；出身", "examples": [] }
    ]
  },
  {
    "id": "or", "word": "or", "phonetic": "/ɔː/", "unit": 4,
    "senses": [
      { "pos": "conj.", "zh": "或，或者；即", "examples": [] }
    ]
  },
  {
    "id": "pea", "word": "pea", "phonetic": "/piː/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "豌豆；豌豆属植物", "examples": [] }
    ]
  },
  {
    "id": "boom", "word": "boom", "phonetic": "/buːm/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "繁荣，激增", "examples": [] },
      { "pos": "v.", "zh": "迅速发展；隆隆作响", "examples": [] }
    ]
  },
  {
    "id": "rare", "word": "rare", "phonetic": "/reə/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "稀薄的；稀有的", "examples": [] }
    ]
  },
  {
    "id": "once", "word": "once", "phonetic": "/wʌns/", "unit": 4,
    "senses": [
      { "pos": "adv.", "zh": "一次；曾经", "examples": [] },
      { "pos": "n.", "zh": "一次", "examples": [] }
    ]
  },
  {
    "id": "city", "word": "city", "phonetic": "/ˈsɪti/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "城市，都市", "examples": [] }
    ]
  },
  {
    "id": "branch", "word": "branch", "phonetic": "/brɑːntʃ/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "树枝；分部；分科", "examples": [] }
    ]
  },
  {
    "id": "true", "word": "true", "phonetic": "/truː/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "真的；忠实的", "examples": [] }
    ]
  },
  {
    "id": "mention", "word": "mention", "phonetic": "/ˈmenʃən/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "提及，说起", "examples": [] },
      { "pos": "n.", "zh": "提及，说起", "examples": [] }
    ]
  },
  {
    "id": "great", "word": "great", "phonetic": "/ɡreɪt/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "大的；伟大的", "examples": [] }
    ]
  },
  {
    "id": "north", "word": "north", "phonetic": "/nɔːθ/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "北，北方", "examples": [] },
      { "pos": "adj.", "zh": "北方的", "examples": [] }
    ]
  },
  {
    "id": "transcript", "word": "transcript", "phonetic": "/ˈtrænskrɪpt/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "成绩单；文字记录，抄本", "examples": [] }
    ]
  },
  {
    "id": "revelation", "word": "revelation", "phonetic": "/ˌrevəˈleɪʃn/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "揭露，透露；出人意料的发现", "examples": [] }
    ]
  },
  {
    "id": "honeymoon", "word": "honeymoon", "phonetic": "/ˈhʌnɪmuːn/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "蜜月", "examples": [] }
    ]
  },
  {
    "id": "warm", "word": "warm", "phonetic": "/wɔːm/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "温暖的；热烈的", "examples": [] }
    ]
  },
  {
    "id": "egg", "word": "egg", "phonetic": "/eɡ/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "蛋，鸡蛋，卵", "examples": [] }
    ]
  },
  {
    "id": "confront", "word": "confront", "phonetic": "/kənˈfrʌnt/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "面对，正视；使面临", "examples": [] }
    ]
  },
  {
    "id": "feed", "word": "feed", "phonetic": "/fiːd/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "喂（养）；吃饲料", "examples": [] }
    ]
  },
  {
    "id": "modest", "word": "modest", "phonetic": "/ˈmɒdɪst/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "有节制的；谦虚的", "examples": [] }
    ]
  },
  {
    "id": "exceptional", "word": "exceptional", "phonetic": "/ɪkˈsepʃənl/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "杰出的；例外的，罕见的", "examples": [] }
    ]
  },
  {
    "id": "region", "word": "region", "phonetic": "/ˈriːdʒən/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "地区，地带；领域", "examples": [] }
    ]
  },
  {
    "id": "ought to", "word": "ought to", "phonetic": "/ˈɔːt tə/", "unit": 4,
    "senses": [
      { "pos": "aux.", "zh": "应该，应当", "examples": [] }
    ]
  },
  {
    "id": "thorough", "word": "thorough", "phonetic": "/ˈθʌrə/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "彻底的；详尽的", "examples": [] }
    ]
  },
  {
    "id": "grandmother", "word": "grandmother", "phonetic": "/ˈɡrændˌmʌðə/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "祖母，外祖母", "examples": [] }
    ]
  },
  {
    "id": "stupid", "word": "stupid", "phonetic": "/ˈstjuːpɪd/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "愚蠢的；感觉迟钝的", "examples": [] }
    ]
  },
  {
    "id": "bunch", "word": "bunch", "phonetic": "/bʌntʃ/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "束，球，串；一群", "examples": [] }
    ]
  },
  {
    "id": "yet", "word": "yet", "phonetic": "/jet/", "unit": 4,
    "senses": [
      { "pos": "adv.", "zh": "还；已经", "examples": [] },
      { "pos": "conj.", "zh": "而", "examples": [] }
    ]
  },
  {
    "id": "mine", "word": "mine", "phonetic": "/maɪn/", "unit": 4,
    "senses": [
      { "pos": "pron.", "zh": "我的（东西）", "examples": [] },
      { "pos": "n.", "zh": "矿，矿山；地雷", "examples": [] }
    ]
  },
  {
    "id": "anybody", "word": "anybody", "phonetic": "/ˈeniˌbɒdi/", "unit": 4,
    "senses": [
      { "pos": "pron.", "zh": "任何人（同 anyone）", "examples": [] }
    ]
  },
  {
    "id": "everything", "word": "everything", "phonetic": "/ˈevriθɪŋ/", "unit": 4,
    "senses": [
      { "pos": "pron.", "zh": "每件事，事事", "examples": [] }
    ]
  },
  {
    "id": "key", "word": "key", "phonetic": "/kiː/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "钥匙；键；答案", "examples": [] }
    ]
  },
  {
    "id": "suspect", "word": "suspect", "phonetic": "/səsˈpekt/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "怀疑；疑心", "examples": [] }
    ]
  },
  {
    "id": "veto", "word": "veto", "phonetic": "/ˈviːtoʊ/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "否决权，否决", "examples": [] },
      { "pos": "v.", "zh": "否决，拒绝", "examples": [] }
    ]
  },
  {
    "id": "worth", "word": "worth", "phonetic": "/wɜːθ/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "值…的", "examples": [] },
      { "pos": "n.", "zh": "价值", "examples": [] }
    ]
  },
  {
    "id": "sensitive", "word": "sensitive", "phonetic": "/ˈsensɪtɪv/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "敏感的；灵敏的", "examples": [] }
    ]
  },
  {
    "id": "county", "word": "county", "phonetic": "/ˈkaʊnti/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "英国的郡，美国的县", "examples": [] }
    ]
  },
  {
    "id": "kingdom", "word": "kingdom", "phonetic": "/ˈkɪŋdəm/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "王国；领域，界", "examples": [] }
    ]
  },
  {
    "id": "frustrate", "word": "frustrate", "phonetic": "/ˈfrʌstreɪt/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "使沮丧；使受挫，阻挠", "examples": [] }
    ]
  },
  {
    "id": "foresee", "word": "foresee", "phonetic": "/fɔːrˈsiː/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "预见，预知", "examples": [] }
    ]
  },
  {
    "id": "against", "word": "against", "phonetic": "/əˈɡenst/", "unit": 4,
    "senses": [
      { "pos": "prep.", "zh": "倚在；逆，对着", "examples": [] }
    ]
  },
  {
    "id": "valid", "word": "valid", "phonetic": "/ˈvælɪd/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "有效的；正当的", "examples": [] }
    ]
  },
  {
    "id": "shock", "word": "shock", "phonetic": "/ʃɒk/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "冲击；震惊", "examples": [] },
      { "pos": "v.", "zh": "震动", "examples": [] }
    ]
  },
  {
    "id": "should", "word": "should", "phonetic": "/ʃʊd/", "unit": 4,
    "senses": [
      { "pos": "aux.", "zh": "应该；将；万一；就", "examples": [] }
    ]
  },
  {
    "id": "toll", "word": "toll", "phonetic": "/toʊl/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "过路费，过桥费；伤亡人数", "examples": [] }
    ]
  },
  {
    "id": "hat", "word": "hat", "phonetic": "/hæt/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "帽子（一般指有边的）", "examples": [] }
    ]
  },
  {
    "id": "comply", "word": "comply", "phonetic": "/kəmˈplaɪ/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "遵守，服从", "examples": [] }
    ]
  },
  {
    "id": "stress", "word": "stress", "phonetic": "/stres/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "压力；重音", "examples": [] },
      { "pos": "v.", "zh": "着重", "examples": [] }
    ]
  },
  {
    "id": "diameter", "word": "diameter", "phonetic": "/daɪˈæmɪtə/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "直径", "examples": [] }
    ]
  },
  {
    "id": "liar", "word": "liar", "phonetic": "/ˈlaɪə/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "说谎的人", "examples": [] }
    ]
  },
  {
    "id": "sudden", "word": "sudden", "phonetic": "/ˈsʌdn/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "突然的，意外的", "examples": [] }
    ]
  },
  {
    "id": "fence", "word": "fence", "phonetic": "/fens/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "栅栏", "examples": [] }
    ]
  },
  {
    "id": "genetic", "word": "genetic", "phonetic": "/dʒəˈnetɪk/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "基因的，遗传的", "examples": [] }
    ]
  },
  {
    "id": "pursue", "word": "pursue", "phonetic": "/pəˈsjuː/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "追赶，追踪；进行", "examples": [] }
    ]
  },
  {
    "id": "spirit", "word": "spirit", "phonetic": "/ˈspɪrɪt/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "精神；气魄；情绪", "examples": [] }
    ]
  },
  {
    "id": "left", "word": "left", "phonetic": "/left/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "左边的", "examples": [] },
      { "pos": "adv.", "zh": "在左边", "examples": [] }
    ]
  },
  {
    "id": "sophistication", "word": "sophistication", "phonetic": "/səˌfɪstɪˈkeɪʃn/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "老练，有教养；精密，复杂", "examples": [] }
    ]
  },
  {
    "id": "gang", "word": "gang", "phonetic": "/ɡæŋ/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "一帮，一伙", "examples": [] }
    ]
  },
  {
    "id": "eve", "word": "eve", "phonetic": "/iːv/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "前夜，前夕，前一刻", "examples": [] }
    ]
  },
  {
    "id": "metal", "word": "metal", "phonetic": "/ˈmetl/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "金属，金属制品", "examples": [] }
    ]
  },
  {
    "id": "housewife", "word": "housewife", "phonetic": "/ˈhaʊswaɪf/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "家庭主妇", "examples": [] }
    ]
  },
  {
    "id": "elementary", "word": "elementary", "phonetic": "/ˌelɪˈmentəri/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "基本的；初级的", "examples": [] }
    ]
  },
  {
    "id": "infer", "word": "infer", "phonetic": "/ɪnˈfɜː/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "推论，推断；猜想", "examples": [] }
    ]
  },
  {
    "id": "tissue", "word": "tissue", "phonetic": "/ˈtɪʃuː/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "薄绢；薄纸；组织", "examples": [] }
    ]
  },
  {
    "id": "greenhouse", "word": "greenhouse", "phonetic": "/ˈɡriːnhaʊs/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "温室，玻璃暖房", "examples": [] }
    ]
  },
  {
    "id": "date", "word": "date", "phonetic": "/deɪt/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "日期", "examples": [] },
      { "pos": "v.", "zh": "注…日期", "examples": [] }
    ]
  },
  {
    "id": "constant", "word": "constant", "phonetic": "/ˈkɒnstənt/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "经常的；永恒的", "examples": [] }
    ]
  },
  // ==================== List 5 ====================
  {
    "id": "bid", "word": "bid", "phonetic": "/bɪd/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "出价，投标", "examples": [] },
      { "pos": "n.", "zh": "出价；努力争取", "examples": [] }
    ]
  },
  {
    "id": "dependent", "word": "dependent", "phonetic": "/dɪˈpendənt/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "依靠的，依赖的", "examples": [] }
    ]
  },
  {
    "id": "fascinate", "word": "fascinate", "phonetic": "/ˈfæsɪneɪt/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "深深吸引，使着迷", "examples": [] }
    ]
  },
  {
    "id": "coordinate", "word": "coordinate", "phonetic": "/kəʊˈɔːdɪneɪt/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "使协调，调节", "examples": [] }
    ]
  },
  {
    "id": "supreme", "word": "supreme", "phonetic": "/sjuːˈpriːm/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "最高的；最大的", "examples": [] }
    ]
  },
  {
    "id": "freeway", "word": "freeway", "phonetic": "/ˈfriːweɪ/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "（美国的）高速公路", "examples": [] }
    ]
  },
  {
    "id": "asset", "word": "asset", "phonetic": "/ˈæset/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "资产；有价值的人或物", "examples": [] }
    ]
  },
  {
    "id": "statesman", "word": "statesman", "phonetic": "/ˈsteɪtsmən/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "政治家，国务活动家", "examples": [] }
    ]
  },
  {
    "id": "monitor", "word": "monitor", "phonetic": "/ˈmɒnɪtə/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "班长；监视器", "examples": [] }
    ]
  },
  {
    "id": "mirror", "word": "mirror", "phonetic": "/ˈmɪrə/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "镜子", "examples": [] },
      { "pos": "v.", "zh": "反映，反射", "examples": [] }
    ]
  },
  {
    "id": "opportunity", "word": "opportunity", "phonetic": "/ˌɒpəˈtjuːnɪti/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "机会，良机", "examples": [] }
    ]
  },
  {
    "id": "attract", "word": "attract", "phonetic": "/əˈtrækt/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "吸引；引起，诱惑", "examples": [] }
    ]
  },
  {
    "id": "lion", "word": "lion", "phonetic": "/ˈlaɪən/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "狮子；勇猛的人", "examples": [] }
    ]
  },
  {
    "id": "vacation", "word": "vacation", "phonetic": "/veɪˈkeɪʃən/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "假期，休假", "examples": [] }
    ]
  },
  {
    "id": "rebel", "word": "rebel", "phonetic": "v. /rɪˈbel/；n. /ˈrebəl/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "造反", "examples": [] },
      { "pos": "n.", "zh": "造反者", "examples": [] }
    ]
  },
  {
    "id": "equality", "word": "equality", "phonetic": "/iˈkwɒlɪti/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "等同，平等；相等", "examples": [] }
    ]
  },
  {
    "id": "concrete", "word": "concrete", "phonetic": "/ˈkɒŋkriːt/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "混凝土；具体物", "examples": [] }
    ]
  },
  {
    "id": "comma", "word": "comma", "phonetic": "/ˈkɑːmə/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "逗号", "examples": [] }
    ]
  },
  {
    "id": "tail", "word": "tail", "phonetic": "/teɪl/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "尾巴；末尾部分", "examples": [] }
    ]
  },
  {
    "id": "coin", "word": "coin", "phonetic": "/kɔɪn/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "硬币；铸造（硬币）", "examples": [] }
    ]
  },
  {
    "id": "ounce", "word": "ounce", "phonetic": "/aʊns/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "盎司", "examples": [] }
    ]
  },
  {
    "id": "bacon", "word": "bacon", "phonetic": "/ˈbeɪkən/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "培根，咸猪肉", "examples": [] }
    ]
  },
  {
    "id": "really", "word": "really", "phonetic": "/ˈrɪəli/", "unit": 5,
    "senses": [
      { "pos": "adv.", "zh": "真正地；实在", "examples": [] }
    ]
  },
  {
    "id": "civilization", "word": "civilization", "phonetic": "/sɪvəlɪˈzeɪʃən/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "文明，文化；开化", "examples": [] }
    ]
  },
  {
    "id": "post", "word": "post", "phonetic": "/pəʊst/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "邮政，邮寄；邮件", "examples": [] },
      { "pos": "n.", "zh": "岗位，哨所；职位", "examples": [] },
      { "pos": "n.", "zh": "柱，桩，杆", "examples": [] },
      { "pos": "v.", "zh": "贴出；邮寄", "examples": [] }
    ]
  },
  {
    "id": "yes", "word": "yes", "phonetic": "/jes/", "unit": 5,
    "senses": [
      { "pos": "adv.", "zh": "是，是的", "examples": [] }
    ]
  },
  {
    "id": "conduct", "word": "conduct", "phonetic": "v. /kənˈdʌkt/；n. /ˈkɒndʌkt/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "进行；指挥；引导", "examples": [] },
      { "pos": "n.", "zh": "举止，行为；指导", "examples": [] }
    ]
  },
  {
    "id": "favorable", "word": "favorable", "phonetic": "/ˈfeɪvərəbl/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "有利的；赞成的", "examples": [] }
    ]
  },
  {
    "id": "loss", "word": "loss", "phonetic": "/lɒs/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "遗失；损失；失败", "examples": [] }
    ]
  },
  {
    "id": "curve", "word": "curve", "phonetic": "/kɜːv/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "曲线；弯", "examples": [] },
      { "pos": "v.", "zh": "弄弯", "examples": [] }
    ]
  },
  {
    "id": "seventeen", "word": "seventeen", "phonetic": "/ˌsevənˈtiːn/", "unit": 5,
    "senses": [
      { "pos": "num.", "zh": "十七，十七个", "examples": [] }
    ]
  },
  {
    "id": "lucky", "word": "lucky", "phonetic": "/ˈlʌki/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "幸运的；吉祥的", "examples": [] }
    ]
  },
  {
    "id": "recruit", "word": "recruit", "phonetic": "/rɪˈkruːt/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "招聘，招募", "examples": [] },
      { "pos": "n.", "zh": "新兵，新成员", "examples": [] }
    ]
  },
  {
    "id": "repeat", "word": "repeat", "phonetic": "/rɪˈpiːt/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "重说，重做", "examples": [] },
      { "pos": "n.", "zh": "重复", "examples": [] }
    ]
  },
  {
    "id": "drop", "word": "drop", "phonetic": "/drɒp/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "使落下；降低", "examples": [] }
    ]
  },
  {
    "id": "approach", "word": "approach", "phonetic": "/əˈprəʊtʃ/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "向…靠近", "examples": [] },
      { "pos": "n.", "zh": "方法，途径；靠近", "examples": [] }
    ]
  },
  {
    "id": "zero", "word": "zero", "phonetic": "/ˈzɪərəʊ/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "零；零点，零度", "examples": [] }
    ]
  },
  {
    "id": "issue", "word": "issue", "phonetic": "/ˈɪʃuː/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "问题；发行", "examples": [] },
      { "pos": "v.", "zh": "发行", "examples": [] }
    ]
  },
  {
    "id": "questionnaire", "word": "questionnaire", "phonetic": "/ˌkwestʃəˈner/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "调查问卷，调查表", "examples": [] }
    ]
  },
  {
    "id": "pitch", "word": "pitch", "phonetic": "/pɪtʃ/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "投，掷", "examples": [] },
      { "pos": "n.", "zh": "沥青", "examples": [] }
    ]
  },
  {
    "id": "frighten", "word": "frighten", "phonetic": "/ˈfraɪtn/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "使惊恐，吓唬", "examples": [] }
    ]
  },
  {
    "id": "expect", "word": "expect", "phonetic": "/ɪksˈpekt/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "预料，预期；等待", "examples": [] }
    ]
  },
  {
    "id": "some", "word": "some", "phonetic": "/sʌm/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "一些，若干", "examples": [] },
      { "pos": "pron.", "zh": "一些，若干", "examples": [] }
    ]
  },
  {
    "id": "quit", "word": "quit", "phonetic": "/kwɪt/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "离开，退出；停止", "examples": [] }
    ]
  },
  {
    "id": "commence", "word": "commence", "phonetic": "/kəˈmens/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "开始（正式用语，同 begin）", "examples": [] }
    ]
  },
  {
    "id": "faint", "word": "faint", "phonetic": "/feɪnt/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "微弱的；虚弱的", "examples": [] }
    ]
  },
  {
    "id": "family", "word": "family", "phonetic": "/ˈfæmɪli/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "家，家庭；家族", "examples": [] }
    ]
  },
  {
    "id": "ally", "word": "ally", "phonetic": "n. /ˈælaɪ/；v. /əˈlaɪ/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "同盟国，盟友", "examples": [] },
      { "pos": "v.", "zh": "结盟", "examples": [] }
    ]
  },
  {
    "id": "glad", "word": "glad", "phonetic": "/ɡlæd/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "高兴的；乐意的", "examples": [] }
    ]
  },
  {
    "id": "nut", "word": "nut", "phonetic": "/nʌt/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "坚果，干果；螺母", "examples": [] }
    ]
  },
  {
    "id": "insane", "word": "insane", "phonetic": "/ɪnˈseɪn/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "疯狂的，精神失常的", "examples": [] }
    ]
  },
  {
    "id": "engage", "word": "engage", "phonetic": "/ɪnˈɡeɪdʒ/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "使从事于；聘用", "examples": [] }
    ]
  },
  {
    "id": "donate", "word": "donate", "phonetic": "/ˈdoʊneɪt/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "捐赠，捐献", "examples": [] }
    ]
  },
  {
    "id": "underground", "word": "underground", "phonetic": "/ˈʌndəɡraʊnd/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "地下的；秘密的", "examples": [] },
      { "pos": "n.", "zh": "地铁", "examples": [] }
    ]
  },
  {
    "id": "rocket", "word": "rocket", "phonetic": "/ˈrɒkɪt/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "火箭，火箭发动机", "examples": [] }
    ]
  },
  {
    "id": "percent", "word": "percent", "phonetic": "/pəˈsent/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "百分之…", "examples": [] }
    ]
  },
  {
    "id": "help", "word": "help", "phonetic": "/help/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "帮助；援助", "examples": [] },
      { "pos": "n.", "zh": "帮手", "examples": [] }
    ]
  },
  {
    "id": "recent", "word": "recent", "phonetic": "/ˈriːsnt/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "新近的，最近的", "examples": [] }
    ]
  },
  {
    "id": "technician", "word": "technician", "phonetic": "/tekˈnɪʃən/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "技术员，技师", "examples": [] }
    ]
  },
  {
    "id": "honesty", "word": "honesty", "phonetic": "/ˈɒnɪsti/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "诚实，正直", "examples": [] }
    ]
  },
  {
    "id": "everywhere", "word": "everywhere", "phonetic": "/ˈevriweə/", "unit": 5,
    "senses": [
      { "pos": "adv.", "zh": "到处，处处", "examples": [] }
    ]
  },
  {
    "id": "poet", "word": "poet", "phonetic": "/ˈpəʊɪt/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "诗人", "examples": [] }
    ]
  },
  {
    "id": "news", "word": "news", "phonetic": "/njuːz/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "新闻，消息", "examples": [] }
    ]
  },
  {
    "id": "grateful", "word": "grateful", "phonetic": "/ˈɡreɪtfʊl/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "感激的；令人愉快的", "examples": [] }
    ]
  },
  {
    "id": "overnight", "word": "overnight", "phonetic": "/ˌəʊvəˈnaɪt/", "unit": 5,
    "senses": [
      { "pos": "adv.", "zh": "一夜；突然", "examples": [] }
    ]
  },
  {
    "id": "guilty", "word": "guilty", "phonetic": "/ˈɡɪlti/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "内疚的；有罪的", "examples": [] }
    ]
  },
  {
    "id": "do", "word": "do", "phonetic": "/duː/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "做，干，办", "examples": [] },
      { "pos": "aux.", "zh": "（用来构成疑问句和否定句）", "examples": [] }
    ]
  },
  {
    "id": "ash", "word": "ash", "phonetic": "/æʃ/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "灰，灰末；骨灰", "examples": [] }
    ]
  },
  {
    "id": "deputy", "word": "deputy", "phonetic": "/ˈdepjuti/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "副手；代理人", "examples": [] }
    ]
  },
  {
    "id": "economical", "word": "economical", "phonetic": "/ˌiːkəˈnɒmɪkəl/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "节约的；经济学的", "examples": [] }
    ]
  },
  {
    "id": "grave", "word": "grave", "phonetic": "/ɡreɪv/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "坟墓", "examples": [] },
      { "pos": "adj.", "zh": "严重的", "examples": [] }
    ]
  },
  {
    "id": "scare", "word": "scare", "phonetic": "/skeə/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "惊吓；受惊", "examples": [] }
    ]
  },
  {
    "id": "upset", "word": "upset", "phonetic": "/ʌpˈset/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "心烦的，苦恼的", "examples": [] },
      { "pos": "v.", "zh": "使心烦；弄翻，打翻", "examples": [] }
    ]
  },
  {
    "id": "propose", "word": "propose", "phonetic": "/prəˈpəʊz/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "提议；求婚", "examples": [] }
    ]
  },
  {
    "id": "roar", "word": "roar", "phonetic": "/rɔː/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "吼叫；呼喊", "examples": [] },
      { "pos": "n.", "zh": "吼", "examples": [] }
    ]
  },
  {
    "id": "tobacco", "word": "tobacco", "phonetic": "/təˈbækəʊ/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "烟草，烟叶", "examples": [] }
    ]
  },
  {
    "id": "critic", "word": "critic", "phonetic": "/ˈkrɪtɪk/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "批评家，爱挑剔的人", "examples": [] }
    ]
  },
  {
    "id": "fundamental", "word": "fundamental", "phonetic": "/ˌfʌndəˈmentl/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "根本的，十分重要的；基本的", "examples": [] }
    ]
  },
  {
    "id": "manage", "word": "manage", "phonetic": "/ˈmænɪdʒ/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "管理；设法；对付", "examples": [] }
    ]
  },
  {
    "id": "confuse", "word": "confuse", "phonetic": "/kənˈfjuːz/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "使混乱，混淆；使困惑", "examples": [] }
    ]
  },
  {
    "id": "spring", "word": "spring", "phonetic": "/sprɪŋ/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "春天，春季", "examples": [] },
      { "pos": "n.", "zh": "泉；弹簧", "examples": [] },
      { "pos": "v.", "zh": "跳，跃", "examples": [] }
    ]
  },
  {
    "id": "ox", "word": "ox", "phonetic": "/ɒks/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "牛；公牛，阉牛", "examples": [] }
    ]
  },
  {
    "id": "alternative", "word": "alternative", "phonetic": "/ɔːlˈtɜːnətɪv/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "替换物；取舍，抉择", "examples": [] },
      { "pos": "adj.", "zh": "可供选择的", "examples": [] }
    ]
  },
  {
    "id": "acquaintance", "word": "acquaintance", "phonetic": "/əˈkweɪntəns/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "认识；了解；熟人", "examples": [] }
    ]
  },
  {
    "id": "aggression", "word": "aggression", "phonetic": "/əˈɡreʃn/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "侵略；攻击性", "examples": [] }
    ]
  },
  {
    "id": "monetary", "word": "monetary", "phonetic": "/ˈmɑːnɪteri/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "货币的，金融的", "examples": [] }
    ]
  },
  {
    "id": "induce", "word": "induce", "phonetic": "/ɪnˈduːs/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "引起，导致；劝诱", "examples": [] }
    ]
  },
  {
    "id": "lamb", "word": "lamb", "phonetic": "/læm/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "羔羊，小羊；羔羊肉", "examples": [] }
    ]
  },
  {
    "id": "aptitude", "word": "aptitude", "phonetic": "/ˈæptɪtuːd/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "天资，才能", "examples": [] }
    ]
  },
  {
    "id": "bitter", "word": "bitter", "phonetic": "/ˈbɪtə/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "痛苦的；严寒的", "examples": [] }
    ]
  },
  {
    "id": "validate", "word": "validate", "phonetic": "/ˈvælɪdeɪt/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "证实，确认；使生效", "examples": [] }
    ]
  },
  {
    "id": "preliminary", "word": "preliminary", "phonetic": "/prɪˈlɪmɪnəri/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "预备的，初步的", "examples": [] }
    ]
  },
  {
    "id": "scale", "word": "scale", "phonetic": "/skeɪl/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "标度；比例；大小，规模", "examples": [] },
      { "pos": "n.", "zh": "天平，磅秤，秤", "examples": [] }
    ]
  },
  {
    "id": "infant", "word": "infant", "phonetic": "/ˈɪnfənt/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "婴儿", "examples": [] },
      { "pos": "adj.", "zh": "婴儿的", "examples": [] }
    ]
  },
  {
    "id": "mighty", "word": "mighty", "phonetic": "/ˈmaɪti/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "强大的；巨大的", "examples": [] }
    ]
  },
  {
    "id": "humorous", "word": "humorous", "phonetic": "/ˈhjuːmərəs/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "富于幽默的，诙谐的", "examples": [] }
    ]
  },
  {
    "id": "article", "word": "article", "phonetic": "/ˈɑːtɪkl/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "文章；条款；物品", "examples": [] }
    ]
  },
  {
    "id": "corridor", "word": "corridor", "phonetic": "/ˈkɒrɪdɔː/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "走廊，回廊，通路", "examples": [] }
    ]
  },
  {
    "id": "under", "word": "under", "phonetic": "/ˈʌndə/", "unit": 5,
    "senses": [
      { "pos": "prep.", "zh": "在…下面；低于", "examples": [] }
    ]
  },
  {
    "id": "splash", "word": "splash", "phonetic": "/splæʃ/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "溅，泼，飞溅", "examples": [] },
      { "pos": "n.", "zh": "溅，泼，飞溅", "examples": [] }
    ]
  },
  {
    "id": "dominance", "word": "dominance", "phonetic": "/ˈdɑːmɪnəns/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "支配地位，优势", "examples": [] }
    ]
  },
  {
    "id": "team", "word": "team", "phonetic": "/tiːm/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "队，组", "examples": [] }
    ]
  },
  {
    "id": "every", "word": "every", "phonetic": "/ˈevri/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "每一的；每隔…的", "examples": [] }
    ]
  },
  {
    "id": "advisable", "word": "advisable", "phonetic": "/ədˈvaɪzəbl/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "明智的；可取的", "examples": [] }
    ]
  },
  {
    "id": "aerial", "word": "aerial", "phonetic": "/ˈeriəl/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "空中的，航空的", "examples": [] },
      { "pos": "n.", "zh": "天线", "examples": [] }
    ]
  },
  {
    "id": "complicated", "word": "complicated", "phonetic": "/ˈkɒmplɪkeɪtɪd/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "复杂的，难懂的", "examples": [] }
    ]
  },
  {
    "id": "square", "word": "square", "phonetic": "/skweə/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "正方形；广场", "examples": [] }
    ]
  },
  {
    "id": "foot", "word": "foot", "phonetic": "/fʊt/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "脚；最下部；英尺", "examples": [] }
    ]
  },
  {
    "id": "lorry", "word": "lorry", "phonetic": "/ˈlɒri/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "运货汽车，卡车", "examples": [] }
    ]
  },
  {
    "id": "cater", "word": "cater", "phonetic": "/ˈkeɪtər/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "承办酒席；满足需要，迎合", "examples": [] }
    ]
  },
  {
    "id": "speculate", "word": "speculate", "phonetic": "/ˈspekjuleɪt/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "推测，猜想；投机", "examples": [] }
    ]
  },
  {
    "id": "sway", "word": "sway", "phonetic": "/sweɪ/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "摇动；摇", "examples": [] }
    ]
  },
  {
    "id": "dusk", "word": "dusk", "phonetic": "/dʌsk/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "薄暮，黄昏，幽暗", "examples": [] }
    ]
  },
  {
    "id": "haze", "word": "haze", "phonetic": "/heɪz/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "薄雾，霾；迷糊", "examples": [] }
    ]
  },
  {
    "id": "since", "word": "since", "phonetic": "/sɪns/", "unit": 5,
    "senses": [
      { "pos": "conj.", "zh": "从…以来；因为", "examples": [] }
    ]
  },
  {
    "id": "literature", "word": "literature", "phonetic": "/ˈlɪtərɪtʃə/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "文学；文献", "examples": [] }
    ]
  },
  {
    "id": "mess", "word": "mess", "phonetic": "/mes/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "混乱，混杂，肮脏", "examples": [] }
    ]
  },
  {
    "id": "bite", "word": "bite", "phonetic": "/baɪt/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "咬，叮，螫；刺穿", "examples": [] }
    ]
  },
  {
    "id": "teacher", "word": "teacher", "phonetic": "/ˈtiːtʃə/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "教师，老师，先生", "examples": [] }
    ]
  },
  {
    "id": "bang", "word": "bang", "phonetic": "/bæŋ/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "巨响，枪声；猛击", "examples": [] }
    ]
  },
  {
    "id": "pain", "word": "pain", "phonetic": "/peɪn/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "痛，疼痛；辛苦", "examples": [] }
    ]
  },
  {
    "id": "kneel", "word": "kneel", "phonetic": "/niːl/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "跪，跪下，跪着", "examples": [] }
    ]
  },
  {
    "id": "holiday", "word": "holiday", "phonetic": "/ˈhɒlɪdeɪ/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "假日，节日；假期", "examples": [] }
    ]
  },
  {
    "id": "these", "word": "these", "phonetic": "/ðiːz/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "这些", "examples": [] },
      { "pos": "pron.", "zh": "这些", "examples": [] }
    ]
  },
  {
    "id": "core", "word": "core", "phonetic": "/kɔː/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "果实的心，核心", "examples": [] }
    ]
  },
  {
    "id": "elegant", "word": "elegant", "phonetic": "/ˈelɪɡənt/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "优雅的，精美的", "examples": [] }
    ]
  },
  {
    "id": "if", "word": "if", "phonetic": "/ɪf/", "unit": 5,
    "senses": [
      { "pos": "conj.", "zh": "假如，如果", "examples": [] }
    ]
  },
  {
    "id": "hurt", "word": "hurt", "phonetic": "/hɜːt/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "使受伤；使痛心", "examples": [] }
    ]
  },
  {
    "id": "somewhere", "word": "somewhere", "phonetic": "/ˈsʌmweə/", "unit": 5,
    "senses": [
      { "pos": "adv.", "zh": "在某处", "examples": [] },
      { "pos": "n.", "zh": "某地", "examples": [] }
    ]
  },
  {
    "id": "commune", "word": "commune", "phonetic": "/ˈkɑːmjuːn/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "公社，群居团体", "examples": [] }
    ]
  },
  {
    "id": "anchor", "word": "anchor", "phonetic": "/ˈæŋkə/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "锚", "examples": [] },
      { "pos": "v.", "zh": "抛锚，停泊", "examples": [] }
    ]
  },
  {
    "id": "guitar", "word": "guitar", "phonetic": "/ɡɪˈtɑːr/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "吉他", "examples": [] }
    ]
  },
  {
    "id": "explode", "word": "explode", "phonetic": "/ɪksˈpləʊd/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "使爆炸；爆炸", "examples": [] }
    ]
  },
  {
    "id": "tendency", "word": "tendency", "phonetic": "/ˈtendənsi/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "趋向，趋势，倾向", "examples": [] }
    ]
  },
  {
    "id": "theoretical", "word": "theoretical", "phonetic": "/ˌθɪəˈretɪkəl/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "理论（上）的", "examples": [] }
    ]
  },
  {
    "id": "struggle", "word": "struggle", "phonetic": "/ˈstrʌɡl/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "斗争，奋斗", "examples": [] },
      { "pos": "v.", "zh": "斗争，奋斗", "examples": [] }
    ]
  },
  {
    "id": "judge", "word": "judge", "phonetic": "/dʒʌdʒ/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "法官；裁判员", "examples": [] }
    ]
  },
  {
    "id": "machine", "word": "machine", "phonetic": "/məˈʃiːn/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "机器；机械", "examples": [] }
    ]
  },
  {
    "id": "physician", "word": "physician", "phonetic": "/fɪˈzɪʃən/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "医生，内科医生", "examples": [] }
    ]
  },
  {
    "id": "interrupt", "word": "interrupt", "phonetic": "/ˌɪntəˈrʌpt/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "打断，打扰；中止", "examples": [] }
    ]
  },
  {
    "id": "both", "word": "both", "phonetic": "/bəʊθ/", "unit": 5,
    "senses": [
      { "pos": "pron.", "zh": "两者（都）", "examples": [] }
    ]
  },
  {
    "id": "him", "word": "him", "phonetic": "/hɪm/", "unit": 5,
    "senses": [
      { "pos": "pron.", "zh": "（宾格）他", "examples": [] }
    ]
  },
  {
    "id": "soft", "word": "soft", "phonetic": "/sɒft/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "软的；柔和的", "examples": [] }
    ]
  },
  {
    "id": "air conditioner", "word": "air conditioner", "phonetic": "/ˈer kəndɪʃənər/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "空调机", "examples": [] }
    ]
  },
  {
    "id": "await", "word": "await", "phonetic": "/əˈweɪt/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "等候，期待", "examples": [] }
    ]
  },
  {
    "id": "trigger", "word": "trigger", "phonetic": "/ˈtrɪɡər/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "引发，触发", "examples": [] },
      { "pos": "n.", "zh": "扳机；起因", "examples": [] }
    ]
  },
  {
    "id": "treatment", "word": "treatment", "phonetic": "/ˈtriːtmənt/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "待遇；治疗，疗法", "examples": [] }
    ]
  },
  {
    "id": "ditch", "word": "ditch", "phonetic": "/dɪtʃ/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "沟，沟渠，渠道", "examples": [] }
    ]
  },
  {
    "id": "liberal", "word": "liberal", "phonetic": "/ˈlɪbərəl/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "心胸宽大的；慷慨的", "examples": [] }
    ]
  },
  {
    "id": "biology", "word": "biology", "phonetic": "/baɪˈɒlədʒi/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "生物学；生态学", "examples": [] }
    ]
  },
  {
    "id": "symbol", "word": "symbol", "phonetic": "/ˈsɪmbəl/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "象征；符号，记号", "examples": [] }
    ]
  },
  {
    "id": "garage", "word": "garage", "phonetic": "/ˈɡærɑːʒ/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "车库；加油站", "examples": [] }
    ]
  },
  {
    "id": "worst", "word": "worst", "phonetic": "/wɜːst/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "最坏的", "examples": [] },
      { "pos": "adv.", "zh": "最坏地", "examples": [] }
    ]
  },
  {
    "id": "sketch", "word": "sketch", "phonetic": "/sketʃ/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "略图；速写；概略", "examples": [] }
    ]
  },
  {
    "id": "invaluable", "word": "invaluable", "phonetic": "/ɪnˈvæljuəbl/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "极宝贵的，非常有用的", "examples": [] }
    ]
  },
  {
    "id": "accurate", "word": "accurate", "phonetic": "/ˈækjərət/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "准确的；精确的", "examples": [
        { "en": "The weather report was not very accurate this morning.", "zh": "今天早上的天气预报不太准确。", "hl": "accurate" }
      ] }
    ]
  },
  {
    "id": "friend", "word": "friend", "phonetic": "/frend/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "朋友，友人", "examples": [] }
    ]
  },
  {
    "id": "incredible", "word": "incredible", "phonetic": "/ɪnˈkredəbl/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "难以置信的；极好的", "examples": [] }
    ]
  },
  {
    "id": "inside", "word": "inside", "phonetic": "/ˌɪnˈsaɪd/", "unit": 5,
    "senses": [
      { "pos": "prep.", "zh": "在…里面", "examples": [] },
      { "pos": "n.", "zh": "内部", "examples": [] }
    ]
  },
  {
    "id": "literate", "word": "literate", "phonetic": "/ˈlɪtərət/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "有读写能力的，识字的", "examples": [] }
    ]
  },
  {
    "id": "resource", "word": "resource", "phonetic": "/rɪˈsɔːs/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "资源，物力；办法", "examples": [] }
    ]
  },
  {
    "id": "comment", "word": "comment", "phonetic": "/ˈkɒment/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "评论，意见；注释", "examples": [] }
    ]
  },
  {
    "id": "network", "word": "network", "phonetic": "/ˈnetwɜːk/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "网状物；网络", "examples": [] }
    ]
  },
  {
    "id": "balloon", "word": "balloon", "phonetic": "/bəˈluːn/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "气球，玩具气球", "examples": [] }
    ]
  },
  {
    "id": "panda", "word": "panda", "phonetic": "/ˈpændə/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "小猫熊；猫熊", "examples": [] }
    ]
  },
  {
    "id": "goods", "word": "goods", "phonetic": "/ɡʊdz/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "货物，商品", "examples": [] }
    ]
  },
  {
    "id": "immediate", "word": "immediate", "phonetic": "/ɪˈmiːdjət/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "立即的；直接的", "examples": [] }
    ]
  },
  {
    "id": "four", "word": "four", "phonetic": "/fɔː/", "unit": 5,
    "senses": [
      { "pos": "num.", "zh": "四，四个，第四", "examples": [] }
    ]
  },
  {
    "id": "purify", "word": "purify", "phonetic": "/ˈpjʊərɪfaɪ/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "使纯净，使洁净", "examples": [] }
    ]
  },
  {
    "id": "psychological", "word": "psychological", "phonetic": "/ˌsaɪkəˈlɒdʒɪkəl/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "心理（学）的", "examples": [] }
    ]
  },
  {
    "id": "pretty", "word": "pretty", "phonetic": "/ˈprɪti/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "漂亮的，标致的", "examples": [] },
      { "pos": "adv.", "zh": "相当，很", "examples": [] }
    ]
  },
  {
    "id": "thief", "word": "thief", "phonetic": "/θiːf/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "窃贼，偷窃犯", "examples": [] }
    ]
  },
  {
    "id": "shame", "word": "shame", "phonetic": "/ʃeɪm/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "羞耻，羞愧；羞辱；遗憾的事", "examples": [] }
    ]
  },
  {
    "id": "weird", "word": "weird", "phonetic": "/wɪrd/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "怪异的，离奇的", "examples": [] }
    ]
  },
  {
    "id": "morning", "word": "morning", "phonetic": "/ˈmɔːnɪŋ/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "早晨，上午", "examples": [] }
    ]
  },
  {
    "id": "launch", "word": "launch", "phonetic": "/lɔːntʃ/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "发射，投射；发动", "examples": [] }
    ]
  },
  {
    "id": "call", "word": "call", "phonetic": "/kɔːl/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "把…叫做；叫，喊；打电话", "examples": [] }
    ]
  },
  {
    "id": "medical", "word": "medical", "phonetic": "/ˈmedɪkəl/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "医学的；内科的", "examples": [] }
    ]
  },
  {
    "id": "singular", "word": "singular", "phonetic": "/ˈsɪŋɡjʊlə/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "单一的；非凡的", "examples": [] }
    ]
  },
  {
    "id": "external", "word": "external", "phonetic": "/eksˈtɜːnl/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "外部的，外来的；对外的", "examples": [] }
    ]
  },
  {
    "id": "film", "word": "film", "phonetic": "/fɪlm/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "影片；胶卷；薄层", "examples": [] }
    ]
  },
  {
    "id": "marathon", "word": "marathon", "phonetic": "/ˈmærəθɑːn/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "马拉松赛跑；漫长而艰巨的事", "examples": [] }
    ]
  },
  {
    "id": "split", "word": "split", "phonetic": "/splɪt/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "劈开；被劈开", "examples": [] }
    ]
  },
  {
    "id": "awkward", "word": "awkward", "phonetic": "/ˈɔːkwəd/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "笨拙的；尴尬的", "examples": [] }
    ]
  },
  {
    "id": "identification", "word": "identification", "phonetic": "/aɪˌdentɪfɪˈkeɪʃn/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "识别，鉴定；身份证明", "examples": [] }
    ]
  },
  {
    "id": "infect", "word": "infect", "phonetic": "/ɪnˈfekt/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "传染；感染", "examples": [] }
    ]
  },
  {
    "id": "blue", "word": "blue", "phonetic": "/bluː/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "蓝色的", "examples": [] },
      { "pos": "n.", "zh": "蓝色", "examples": [] }
    ]
  },
  {
    "id": "information", "word": "information", "phonetic": "/ˌɪnfəˈmeɪʃən/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "消息，信息；通知", "examples": [] }
    ]
  },
  {
    "id": "officer", "word": "officer", "phonetic": "/ˈɒfɪsə/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "官员；干事；军官", "examples": [] }
    ]
  },
  {
    "id": "height", "word": "height", "phonetic": "/haɪt/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "高，高度；身高；高处", "examples": [] }
    ]
  },
  {
    "id": "register", "word": "register", "phonetic": "/ˈredʒɪstə/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "登记，注册", "examples": [] },
      { "pos": "v.", "zh": "登记，注册", "examples": [] }
    ]
  },
  {
    "id": "demand", "word": "demand", "phonetic": "/dɪˈmɑːnd/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "要求；需要；询问", "examples": [] }
    ]
  },
  {
    "id": "splendor", "word": "splendor", "phonetic": "/ˈsplendər/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "壮丽，辉煌", "examples": [] }
    ]
  },
  {
    "id": "model", "word": "model", "phonetic": "/ˈmɒdl/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "模型；模式；模特儿", "examples": [] }
    ]
  },
  {
    "id": "cell", "word": "cell", "phonetic": "/sel/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "细胞；小房间", "examples": [] }
    ]
  },
  {
    "id": "mat", "word": "mat", "phonetic": "/mæt/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "席子；草席；垫子", "examples": [] }
    ]
  },
  {
    "id": "disco", "word": "disco", "phonetic": "/ˈdɪskoʊ/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "迪斯科舞厅，迪斯科舞会", "examples": [] }
    ]
  },
  {
    "id": "clothing", "word": "clothing", "phonetic": "/ˈkləʊðɪŋ/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "衣服，被褥", "examples": [] }
    ]
  },
  {
    "id": "virtually", "word": "virtually", "phonetic": "/ˈvɜːtjuəli/", "unit": 5,
    "senses": [
      { "pos": "adv.", "zh": "实际上，事实上", "examples": [] }
    ]
  },
  {
    "id": "slight", "word": "slight", "phonetic": "/slaɪt/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "细长的；轻微的", "examples": [] }
    ]
  },
  {
    "id": "pulse", "word": "pulse", "phonetic": "/pʌls/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "脉搏；脉冲，脉动", "examples": [] }
    ]
  },
  {
    "id": "peasant", "word": "peasant", "phonetic": "/ˈpezənt/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "农民", "examples": [] }
    ]
  },
  {
    "id": "along", "word": "along", "phonetic": "/əˈlɒŋ/", "unit": 5,
    "senses": [
      { "pos": "prep.", "zh": "沿着", "examples": [] },
      { "pos": "adv.", "zh": "向前", "examples": [] }
    ]
  },
  {
    "id": "specimen", "word": "specimen", "phonetic": "/ˈspesɪmɪn/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "样本，标本，样品", "examples": [] }
    ]
  },
  {
    "id": "catalog", "word": "catalog", "phonetic": "/ˈkætəlɒɡ/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "目录，目录册", "examples": [] }
    ]
  },
  {
    "id": "admire", "word": "admire", "phonetic": "/ədˈmaɪə/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "钦佩，羡慕，赞赏", "examples": [] }
    ]
  },
  {
    "id": "weight", "word": "weight", "phonetic": "/weɪt/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "重；砝码；重担", "examples": [] }
    ]
  },
  {
    "id": "anyhow", "word": "anyhow", "phonetic": "/ˈenihaʊ/", "unit": 5,
    "senses": [
      { "pos": "adv.", "zh": "无论如何，不管怎样（同 anyway）", "examples": [] }
    ]
  },
  {
    "id": "middle-class", "word": "middle-class", "phonetic": "/ˌmɪdl ˈklæs/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "中产阶级的", "examples": [] }
    ]
  },
  {
    "id": "industry", "word": "industry", "phonetic": "/ˈɪndəstri/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "工业，产业；勤劳", "examples": [] }
    ]
  },
  {
    "id": "browser", "word": "browser", "phonetic": "/ˈbraʊzər/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "浏览器", "examples": [] }
    ]
  },
  {
    "id": "breakthrough", "word": "breakthrough", "phonetic": "/ˈbreɪkθruː/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "突破，重大进展", "examples": [] }
    ]
  },
  {
    "id": "deceit", "word": "deceit", "phonetic": "/dɪˈsiːt/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "欺骗，欺诈", "examples": [] }
    ]
  },
  {
    "id": "classify", "word": "classify", "phonetic": "/ˈklæsɪfaɪ/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "把…分类", "examples": [] }
    ]
  },
  {
    "id": "lack", "word": "lack", "phonetic": "/læk/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "缺乏，不足", "examples": [] },
      { "pos": "n.", "zh": "缺乏，不足", "examples": [] }
    ]
  },
  {
    "id": "boost", "word": "boost", "phonetic": "/buːst/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "促进，提高", "examples": [] },
      { "pos": "n.", "zh": "促进，推动", "examples": [] }
    ]
  },
  {
    "id": "awful", "word": "awful", "phonetic": "/ˈɔːfʊl/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "糟糕的，可怕的；令人不愉快的", "examples": [] }
    ]
  },
  {
    "id": "number", "word": "number", "phonetic": "/ˈnʌmbə/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "数，数字；号码", "examples": [] }
    ]
  },
  {
    "id": "stage", "word": "stage", "phonetic": "/steɪdʒ/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "舞台；戏剧；阶段", "examples": [] }
    ]
  },
  {
    "id": "kin", "word": "kin", "phonetic": "/kɪn/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "（总称）亲属，家族", "examples": [] }
    ]
  },
  {
    "id": "workout", "word": "workout", "phonetic": "/ˈwɜːrkaʊt/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "锻炼，健身", "examples": [] }
    ]
  },
  {
    "id": "travel", "word": "travel", "phonetic": "/ˈtrævl/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "旅行", "examples": [] },
      { "pos": "n.", "zh": "旅行", "examples": [] }
    ]
  },
  {
    "id": "midnight", "word": "midnight", "phonetic": "/ˈmɪdˌnaɪt/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "午夜，子夜，夜半", "examples": [] }
    ]
  },
  {
    "id": "atom", "word": "atom", "phonetic": "/ˈætəm/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "原子；微粒；微量", "examples": [] }
    ]
  },
  {
    "id": "conventional", "word": "conventional", "phonetic": "/kənˈvenʃənl/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "传统的，常规的；普通的；习惯的", "examples": [] }
    ]
  },
  {
    "id": "satellite", "word": "satellite", "phonetic": "/ˈsætəlaɪt/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "卫星；人造卫星", "examples": [] }
    ]
  },
  {
    "id": "think", "word": "think", "phonetic": "/θɪŋk/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "想；想要；认为", "examples": [] }
    ]
  },
  {
    "id": "delegate", "word": "delegate", "phonetic": "n. /ˈdelɪɡət/；v. /ˈdelɪɡeɪt/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "代表", "examples": [] },
      { "pos": "v.", "zh": "委派；授（权）", "examples": [] }
    ]
  },
  {
    "id": "transport", "word": "transport", "phonetic": "v. /trænsˈpɔːt/；n. /ˈtrænspɔːt/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "运输", "examples": [] },
      { "pos": "n.", "zh": "运输", "examples": [] }
    ]
  },
  {
    "id": "mud", "word": "mud", "phonetic": "/mʌd/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "软泥，泥浆", "examples": [] }
    ]
  },
  {
    "id": "visual", "word": "visual", "phonetic": "/ˈvɪʒuəl/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "视觉的；看的；看得见的", "examples": [] }
    ]
  },
  {
    "id": "privilege", "word": "privilege", "phonetic": "/ˈprɪvɪlɪdʒ/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "特权，优惠", "examples": [] }
    ]
  },
  {
    "id": "idiomatic", "word": "idiomatic", "phonetic": "/ˌɪdiəˈmætɪk/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "符合语言习惯的；惯用的", "examples": [] }
    ]
  },
  {
    "id": "rod", "word": "rod", "phonetic": "/rɒd/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "杆，竿，棒", "examples": [] }
    ]
  },
  {
    "id": "pronoun", "word": "pronoun", "phonetic": "/ˈprəʊnaʊn/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "代名词", "examples": [] }
    ]
  },
  {
    "id": "formula", "word": "formula", "phonetic": "/ˈfɔːmjʊlə/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "公式，式", "examples": [] }
    ]
  },
  {
    "id": "burden", "word": "burden", "phonetic": "/ˈbɜːdn/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "担子，重担；装载量", "examples": [] }
    ]
  },
  {
    "id": "staple", "word": "staple", "phonetic": "/ˈsteɪpl/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "主食，主要产品；订书钉", "examples": [] },
      { "pos": "adj.", "zh": "主要的，基本的", "examples": [] },
      { "pos": "v.", "zh": "用订书机订", "examples": [] }
    ]
  },
  {
    "id": "detail", "word": "detail", "phonetic": "/ˈdiːteɪl/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "细节；枝节；零件", "examples": [] }
    ]
  },
  {
    "id": "prepare", "word": "prepare", "phonetic": "/prɪˈpeə/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "准备，预备", "examples": [] }
    ]
  },
  // ==================== List 6 ====================
  {
    "id": "quick", "word": "quick", "phonetic": "/kwɪk/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "快的；敏捷的", "examples": [] }
    ]
  },
  {
    "id": "for", "word": "for", "phonetic": "/fɔː/", "unit": 6,
    "senses": [
      { "pos": "prep.", "zh": "为；给；因为", "examples": [] }
    ]
  },
  {
    "id": "distribute", "word": "distribute", "phonetic": "/dɪˈstrɪbjuːt/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "分发，分送；分布", "examples": [] }
    ]
  },
  {
    "id": "lemon", "word": "lemon", "phonetic": "/ˈlemən/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "柠檬，柠檬树", "examples": [] }
    ]
  },
  {
    "id": "treat", "word": "treat", "phonetic": "/triːt/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "对待；处理；治疗", "examples": [] },
      { "pos": "n.", "zh": "款待", "examples": [] }
    ]
  },
  {
    "id": "distress", "word": "distress", "phonetic": "/dɪsˈtres/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "忧虑，悲伤；不幸", "examples": [] }
    ]
  },
  {
    "id": "mouse", "word": "mouse", "phonetic": "/maʊs/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "鼠，耗子", "examples": [] }
    ]
  },
  {
    "id": "belly", "word": "belly", "phonetic": "/ˈbeli/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "肚子，腹部", "examples": [] }
    ]
  },
  {
    "id": "cooperation", "word": "cooperation", "phonetic": "/koʊˌɑːpəˈreɪʃn/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "合作，协作", "examples": [] }
    ]
  },
  {
    "id": "confusion", "word": "confusion", "phonetic": "/kənˈfjuːʒən/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "混乱；骚乱；混淆", "examples": [] }
    ]
  },
  {
    "id": "gray", "word": "gray", "phonetic": "/ɡreɪ/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "灰色的", "examples": [] },
      { "pos": "n.", "zh": "灰色", "examples": [] }
    ]
  },
  {
    "id": "attain", "word": "attain", "phonetic": "/əˈteɪn/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "达到，获得，完成", "examples": [] }
    ]
  },
  {
    "id": "fertile", "word": "fertile", "phonetic": "/ˈfɜːtaɪl/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "肥沃的；多产的", "examples": [] }
    ]
  },
  {
    "id": "light", "word": "light", "phonetic": "/laɪt/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "光，光线；灯，光源", "examples": [] },
      { "pos": "adj.", "zh": "轻的，少量的", "examples": [] }
    ]
  },
  {
    "id": "blanket", "word": "blanket", "phonetic": "/ˈblæŋkɪt/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "毛毯，毯子，羊毛毯", "examples": [] }
    ]
  },
  {
    "id": "barber", "word": "barber", "phonetic": "/ˈbɑːbə/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "理发师", "examples": [] }
    ]
  },
  {
    "id": "explore", "word": "explore", "phonetic": "/ɪksˈplɔː/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "探险，探索", "examples": [] }
    ]
  },
  {
    "id": "picture", "word": "picture", "phonetic": "/ˈpɪktʃə/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "画，图片", "examples": [] },
      { "pos": "v.", "zh": "画", "examples": [] }
    ]
  },
  {
    "id": "hospitality", "word": "hospitality", "phonetic": "/ˌhɑːspɪˈtæləti/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "好客，殷勤款待", "examples": [] }
    ]
  },
  {
    "id": "cohesion", "word": "cohesion", "phonetic": "/koʊˈhiːʒn/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "凝聚力，团结", "examples": [] }
    ]
  },
  {
    "id": "cruel", "word": "cruel", "phonetic": "/ˈkrʊəl/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "残忍的，残酷的", "examples": [] }
    ]
  },
  {
    "id": "exception", "word": "exception", "phonetic": "/ɪkˈsepʃən/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "例外，除外", "examples": [] }
    ]
  },
  {
    "id": "green", "word": "green", "phonetic": "/ɡriːn/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "绿色的", "examples": [] },
      { "pos": "n.", "zh": "绿色", "examples": [] }
    ]
  },
  {
    "id": "result", "word": "result", "phonetic": "/rɪˈzʌlt/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "成果", "examples": [] },
      { "pos": "v.", "zh": "发生，结果", "examples": [] }
    ]
  },
  {
    "id": "trip", "word": "trip", "phonetic": "/trɪp/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "旅行，行程", "examples": [] },
      { "pos": "v.", "zh": "绊倒；失足", "examples": [] }
    ]
  },
  {
    "id": "personnel", "word": "personnel", "phonetic": "/ˌpɜːsəˈnel/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "全体人员，全体职员", "examples": [] }
    ]
  },
  {
    "id": "livelihood", "word": "livelihood", "phonetic": "/ˈlaɪvlihʊd/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "生计，谋生手段", "examples": [] }
    ]
  },
  {
    "id": "apparent", "word": "apparent", "phonetic": "/əˈpærənt/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "表面上的；明显的", "examples": [] }
    ]
  },
  {
    "id": "brass", "word": "brass", "phonetic": "/brɑːs/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "黄铜；黄铜器", "examples": [] }
    ]
  },
  {
    "id": "forbid", "word": "forbid", "phonetic": "/fəˈbɪd/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "禁止，不许；阻止", "examples": [] }
    ]
  },
  {
    "id": "drug", "word": "drug", "phonetic": "/drʌɡ/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "药，药物；毒品", "examples": [] }
    ]
  },
  {
    "id": "cousin", "word": "cousin", "phonetic": "/ˈkʌzn/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "堂（或表）兄弟（姐妹）", "examples": [] }
    ]
  },
  {
    "id": "intend", "word": "intend", "phonetic": "/ɪnˈtend/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "想要，打算；意指", "examples": [] }
    ]
  },
  {
    "id": "heartfelt", "word": "heartfelt", "phonetic": "/ˈhɑːrtfelt/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "衷心的，真诚的", "examples": [] }
    ]
  },
  {
    "id": "afraid", "word": "afraid", "phonetic": "/əˈfreɪd/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "害怕的；担心的", "examples": [] }
    ]
  },
  {
    "id": "gene", "word": "gene", "phonetic": "/dʒiːn/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "基因", "examples": [] }
    ]
  },
  {
    "id": "narrative", "word": "narrative", "phonetic": "/ˈnærətɪv/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "叙述，故事", "examples": [] },
      { "pos": "adj.", "zh": "叙述的", "examples": [] }
    ]
  },
  {
    "id": "game", "word": "game", "phonetic": "/ɡeɪm/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "游戏；比赛；猎物", "examples": [] }
    ]
  },
  {
    "id": "measure", "word": "measure", "phonetic": "/ˈmeʒə/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "量，测量", "examples": [] },
      { "pos": "n.", "zh": "分量", "examples": [] }
    ]
  },
  {
    "id": "park", "word": "park", "phonetic": "/pɑːk/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "公园；停车场", "examples": [] }
    ]
  },
  {
    "id": "melon", "word": "melon", "phonetic": "/ˈmelən/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "瓜，甜瓜", "examples": [] }
    ]
  },
  {
    "id": "project", "word": "project", "phonetic": "n. /ˈprɒdʒekt/；v. /prəˈdʒekt/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "方案，工程，项目", "examples": [] },
      { "pos": "v.", "zh": "伸出；投射", "examples": [] }
    ]
  },
  {
    "id": "sophisticated", "word": "sophisticated", "phonetic": "/səˈfɪstɪkeɪtɪd/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "老于世故的；高级的", "examples": [] }
    ]
  },
  {
    "id": "peculiar", "word": "peculiar", "phonetic": "/pɪˈkjuːljə/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "特有的；特别的", "examples": [] }
    ]
  },
  {
    "id": "rifle", "word": "rifle", "phonetic": "/ˈraɪfl/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "步枪，来复枪", "examples": [] }
    ]
  },
  {
    "id": "master", "word": "master", "phonetic": "/ˈmɑːstə/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "主人；能手；硕士", "examples": [] }
    ]
  },
  {
    "id": "sour", "word": "sour", "phonetic": "/ˈsaʊə/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "酸的；脾气坏的", "examples": [] }
    ]
  },
  {
    "id": "asleep", "word": "asleep", "phonetic": "/əˈsliːp/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "睡着的，睡熟的", "examples": [] }
    ]
  },
  {
    "id": "automatic", "word": "automatic", "phonetic": "/ˌɔːtəˈmætɪk/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "自动的；机械的", "examples": [] }
    ]
  },
  {
    "id": "cucumber", "word": "cucumber", "phonetic": "/ˈkjuːkʌmbə/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "黄瓜", "examples": [] }
    ]
  },
  {
    "id": "fixture", "word": "fixture", "phonetic": "/ˈfɪkstʃər/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "（房屋内的）固定装置", "examples": [] }
    ]
  },
  {
    "id": "robot", "word": "robot", "phonetic": "/ˈrəʊbɒt/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "机器人；自动机", "examples": [] }
    ]
  },
  {
    "id": "paradox", "word": "paradox", "phonetic": "/ˈpærədɑːks/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "自相矛盾的事（或人）；悖论", "examples": [] }
    ]
  },
  {
    "id": "shut", "word": "shut", "phonetic": "/ʃʌt/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "关上，闭上，关闭", "examples": [] }
    ]
  },
  {
    "id": "impression", "word": "impression", "phonetic": "/ɪmˈpreʃən/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "印；印象；印记", "examples": [] }
    ]
  },
  {
    "id": "annual", "word": "annual", "phonetic": "/ˈænjuəl/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "每年的", "examples": [] },
      { "pos": "n.", "zh": "年报", "examples": [] }
    ]
  },
  {
    "id": "acute", "word": "acute", "phonetic": "/əˈkjuːt/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "尖的，锐的；敏锐的；严重的，急性的", "examples": [] }
    ]
  },
  {
    "id": "gamble", "word": "gamble", "phonetic": "/ˈɡæmbl/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "赌博，冒险", "examples": [] },
      { "pos": "n.", "zh": "冒险", "examples": [] }
    ]
  },
  {
    "id": "fragment", "word": "fragment", "phonetic": "/ˈfræɡmənt/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "碎片，破片，碎块", "examples": [] }
    ]
  },
  {
    "id": "coast", "word": "coast", "phonetic": "/kəʊst/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "海岸，海滨（地区）", "examples": [] }
    ]
  },
  {
    "id": "interior", "word": "interior", "phonetic": "/ɪnˈtɪəriə/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "内的；内地的", "examples": [] },
      { "pos": "n.", "zh": "内部", "examples": [] }
    ]
  },
  {
    "id": "assist", "word": "assist", "phonetic": "/əˈsɪst/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "援助，帮助；搀扶", "examples": [] }
    ]
  },
  {
    "id": "stamp", "word": "stamp", "phonetic": "/stæmp/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "戳子；邮票；标志", "examples": [] }
    ]
  },
  {
    "id": "orient", "word": "orient", "phonetic": "/ˈɔːrient/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "使适应；使朝向", "examples": [] },
      { "pos": "n.", "zh": "（首字母大写）东方", "examples": [] }
    ]
  },
  {
    "id": "span", "word": "span", "phonetic": "/spæn/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "跨距；一段时间", "examples": [] }
    ]
  },
  {
    "id": "humor", "word": "humor", "phonetic": "/ˈhjuːmə/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "幽默，诙谐，幽默感", "examples": [] }
    ]
  },
  {
    "id": "twelve", "word": "twelve", "phonetic": "/twelv/", "unit": 6,
    "senses": [
      { "pos": "num.", "zh": "十二，十二个", "examples": [] }
    ]
  },
  {
    "id": "afterward", "word": "afterward", "phonetic": "/ˈɑːftəwəd/", "unit": 6,
    "senses": [
      { "pos": "adv.", "zh": "后来，以后", "examples": [] }
    ]
  },
  {
    "id": "mule", "word": "mule", "phonetic": "/mjuːl/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "骡子", "examples": [] }
    ]
  },
  {
    "id": "dew", "word": "dew", "phonetic": "/djuː/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "露，露水", "examples": [] }
    ]
  },
  {
    "id": "briefing", "word": "briefing", "phonetic": "/ˈbriːfɪŋ/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "简报，情况介绍", "examples": [] }
    ]
  },
  {
    "id": "exclamation", "word": "exclamation", "phonetic": "/ˌekskləˈmeɪʃn/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "感叹，惊叫", "examples": [] }
    ]
  },
  {
    "id": "twin", "word": "twin", "phonetic": "/twɪn/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "孪生的", "examples": [] },
      { "pos": "n.", "zh": "孪生儿", "examples": [] }
    ]
  },
  {
    "id": "liquid", "word": "liquid", "phonetic": "/ˈlɪkwɪd/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "液体", "examples": [] },
      { "pos": "adj.", "zh": "液体的", "examples": [] }
    ]
  },
  {
    "id": "bundle", "word": "bundle", "phonetic": "/ˈbʌndl/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "捆，包，束；包袱", "examples": [] }
    ]
  },
  {
    "id": "worship", "word": "worship", "phonetic": "/ˈwɜːʃɪp/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "礼拜；崇拜", "examples": [] },
      { "pos": "v.", "zh": "崇拜", "examples": [] }
    ]
  },
  {
    "id": "given", "word": "given", "phonetic": "/ˈɡɪvn/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "特定的，指定的", "examples": [] },
      { "pos": "prep.", "zh": "考虑到，鉴于", "examples": [] }
    ]
  },
  {
    "id": "behave", "word": "behave", "phonetic": "/bɪˈheɪv/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "表现，举止；运转", "examples": [] }
    ]
  },
  {
    "id": "cigarette", "word": "cigarette", "phonetic": "/sɪɡəˈret/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "香烟，纸烟，卷烟", "examples": [] }
    ]
  },
  {
    "id": "transform", "word": "transform", "phonetic": "/trænsˈfɔːm/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "改变，改造；变换", "examples": [] }
    ]
  },
  {
    "id": "water", "word": "water", "phonetic": "/ˈwɔːtə/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "水", "examples": [] },
      { "pos": "v.", "zh": "使湿，灌溉", "examples": [] }
    ]
  },
  {
    "id": "obtain", "word": "obtain", "phonetic": "/əbˈteɪn/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "获得，得到，买到", "examples": [] }
    ]
  },
  {
    "id": "package", "word": "package", "phonetic": "/ˈpækɪdʒ/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "包裹，包，捆", "examples": [] }
    ]
  },
  {
    "id": "trend", "word": "trend", "phonetic": "/trend/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "伸向；倾向", "examples": [] },
      { "pos": "n.", "zh": "倾向", "examples": [] }
    ]
  },
  {
    "id": "proposal", "word": "proposal", "phonetic": "/prəˈpəʊzəl/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "提议，建议；求婚", "examples": [] }
    ]
  },
  {
    "id": "exclusive", "word": "exclusive", "phonetic": "/ɪkˈskluːsɪv/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "独有的，专用的；高档的", "examples": [] }
    ]
  },
  {
    "id": "media", "word": "media", "phonetic": "/ˈmiːdiə/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "媒体，传播媒介", "examples": [] }
    ]
  },
  {
    "id": "work", "word": "work", "phonetic": "/wɜːk/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "工作；职业", "examples": [] },
      { "pos": "v.", "zh": "工作", "examples": [] }
    ]
  },
  {
    "id": "spacecraft", "word": "spacecraft", "phonetic": "/ˈspeɪskrɑːft/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "航天器，宇宙飞船", "examples": [] }
    ]
  },
  {
    "id": "sand", "word": "sand", "phonetic": "/sænd/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "沙，沙子；沙滩", "examples": [] }
    ]
  },
  {
    "id": "terminal", "word": "terminal", "phonetic": "/ˈtɜːmɪnl/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "末端的", "examples": [] },
      { "pos": "n.", "zh": "末端；终点站，航站楼", "examples": [] }
    ]
  },
  {
    "id": "spend", "word": "spend", "phonetic": "/spend/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "用钱，花费；度过", "examples": [] }
    ]
  },
  {
    "id": "flow", "word": "flow", "phonetic": "/fləʊ/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "流动；飘垂；涨潮", "examples": [] }
    ]
  },
  {
    "id": "handicap", "word": "handicap", "phonetic": "/ˈhændikæp/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "障碍，不利条件；残疾", "examples": [] },
      { "pos": "v.", "zh": "妨碍", "examples": [] }
    ]
  },
  {
    "id": "somebody", "word": "somebody", "phonetic": "/ˈsʌmbədi/", "unit": 6,
    "senses": [
      { "pos": "pron.", "zh": "某人，有人（同 someone）", "examples": [] }
    ]
  },
  {
    "id": "blame", "word": "blame", "phonetic": "/bleɪm/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "责备，把…归咎于", "examples": [] }
    ]
  },
  {
    "id": "leader", "word": "leader", "phonetic": "/ˈliːdə/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "领袖，领导人；首领", "examples": [] }
    ]
  },
  {
    "id": "absorb", "word": "absorb", "phonetic": "/əbˈzɔːrb/", "unit": 6,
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
    "id": "status", "word": "status", "phonetic": "/ˈsteɪtəs/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "地位，身分", "examples": [] }
    ]
  },
  {
    "id": "term", "word": "term", "phonetic": "/tɜːm/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "期；学期；条件；词", "examples": [] }
    ]
  },
  {
    "id": "petty", "word": "petty", "phonetic": "/ˈpeti/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "琐碎的，次要的；小气的", "examples": [] }
    ]
  },
  {
    "id": "trunk", "word": "trunk", "phonetic": "/trʌŋk/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "树干；大衣箱，皮箱", "examples": [] }
    ]
  },
  {
    "id": "skin", "word": "skin", "phonetic": "/skɪn/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "皮；兽皮；外皮", "examples": [] }
    ]
  },
  {
    "id": "trust", "word": "trust", "phonetic": "/trʌst/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "信任", "examples": [] },
      { "pos": "v.", "zh": "相信；委托", "examples": [] }
    ]
  },
  {
    "id": "effective", "word": "effective", "phonetic": "/ɪˈfektɪv/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "有效的；有影响的", "examples": [] }
    ]
  },
  {
    "id": "corporation", "word": "corporation", "phonetic": "/ˌkɔːpəˈreɪʃən/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "公司，企业；社团", "examples": [] }
    ]
  },
  {
    "id": "ground", "word": "ground", "phonetic": "/ɡraʊnd/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "地；场地；根据", "examples": [] }
    ]
  },
  {
    "id": "principal", "word": "principal", "phonetic": "/ˈprɪnsɪpəl/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "主要的", "examples": [] },
      { "pos": "n.", "zh": "负责人", "examples": [] }
    ]
  },
  {
    "id": "strength", "word": "strength", "phonetic": "/streŋθ/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "力，力量，力气", "examples": [] }
    ]
  },
  {
    "id": "double", "word": "double", "phonetic": "/ˈdʌbl/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "两倍的；双的", "examples": [] }
    ]
  },
  {
    "id": "public", "word": "public", "phonetic": "/ˈpʌblɪk/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "公众的", "examples": [] },
      { "pos": "n.", "zh": "公众", "examples": [] }
    ]
  },
  {
    "id": "vanity", "word": "vanity", "phonetic": "/ˈvænɪti/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "虚荣心，虚夸", "examples": [] }
    ]
  },
  {
    "id": "musician", "word": "musician", "phonetic": "/mjuːˈzɪʃən/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "音乐家；作曲家", "examples": [] }
    ]
  },
  {
    "id": "king", "word": "king", "phonetic": "/kɪŋ/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "国王，君主", "examples": [] }
    ]
  },
  {
    "id": "workforce", "word": "workforce", "phonetic": "/ˈwɜːrkfɔːrs/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "劳动力；全体员工", "examples": [] }
    ]
  },
  {
    "id": "century", "word": "century", "phonetic": "/ˈsentʃʊri/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "世纪，百年", "examples": [] }
    ]
  },
  {
    "id": "scheme", "word": "scheme", "phonetic": "/skiːm/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "计划，规划；诡计", "examples": [] }
    ]
  },
  {
    "id": "federation", "word": "federation", "phonetic": "/ˌfedəˈreɪʃn/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "联邦；联合会", "examples": [] }
    ]
  },
  {
    "id": "hold", "word": "hold", "phonetic": "/həʊld/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "拿住；掌握；拥有", "examples": [] }
    ]
  },
  {
    "id": "hydrogen", "word": "hydrogen", "phonetic": "/ˈhaɪdrəʊdʒən/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "氢", "examples": [] }
    ]
  },
  {
    "id": "largely", "word": "largely", "phonetic": "/ˈlɑːdʒli/", "unit": 6,
    "senses": [
      { "pos": "adv.", "zh": "大部分；大量地", "examples": [] }
    ]
  },
  {
    "id": "juice", "word": "juice", "phonetic": "/dʒuːs/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "（水果等）汁，液", "examples": [] }
    ]
  },
  {
    "id": "lean", "word": "lean", "phonetic": "/liːn/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "倾斜，屈身；靠", "examples": [] }
    ]
  },
  {
    "id": "communicate", "word": "communicate", "phonetic": "/kəˈmjuːnɪkeɪt/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "交流，沟通；通讯；传达；传播", "examples": [] }
    ]
  },
  {
    "id": "present", "word": "present", "phonetic": "adj. /ˈpreznt/；n. /ˈpreznt/；v. /prɪˈzent/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "现在的；出席的", "examples": [] },
      { "pos": "n.", "zh": "礼物，赠送物", "examples": [] },
      { "pos": "n.", "zh": "现在，目前", "examples": [] },
      { "pos": "v.", "zh": "赠送；介绍；提出", "examples": [] }
    ]
  },
  {
    "id": "standard", "word": "standard", "phonetic": "/ˈstændəd/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "标准", "examples": [] },
      { "pos": "adj.", "zh": "标准的", "examples": [] }
    ]
  },
  {
    "id": "intact", "word": "intact", "phonetic": "/ɪnˈtækt/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "完好无损的，完整的", "examples": [] }
    ]
  },
  {
    "id": "instantaneous", "word": "instantaneous", "phonetic": "/ˌɪnstənˈteɪniəs/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "瞬间的，即刻的", "examples": [] }
    ]
  },
  {
    "id": "appointment", "word": "appointment", "phonetic": "/əˈpɔɪntmənt/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "任命；约定，约会", "examples": [] }
    ]
  },
  {
    "id": "compose", "word": "compose", "phonetic": "/kəmˈpəʊz/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "组成，构成；创作", "examples": [] }
    ]
  },
  {
    "id": "consequence", "word": "consequence", "phonetic": "/ˈkɒnsɪkwəns/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "结果，后果", "examples": [] }
    ]
  },
  {
    "id": "update", "word": "update", "phonetic": "v. /ˌʌpˈdeɪt/；n. /ˈʌpdeɪt/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "更新，使现代化", "examples": [] },
      { "pos": "n.", "zh": "更新；最新消息", "examples": [] }
    ]
  },
  {
    "id": "acquisition", "word": "acquisition", "phonetic": "/ˌækwɪˈzɪʃn/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "获得，习得；收购", "examples": [] }
    ]
  },
  {
    "id": "avenue", "word": "avenue", "phonetic": "/ˈævɪnjuː/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "林荫道，道路；大街", "examples": [] }
    ]
  },
  {
    "id": "throat", "word": "throat", "phonetic": "/θrəʊt/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "咽喉，喉咙；嗓音", "examples": [] }
    ]
  },
  {
    "id": "remarkable", "word": "remarkable", "phonetic": "/rɪˈmɑːkəbl/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "异常的，非凡的", "examples": [] }
    ]
  },
  {
    "id": "tragedy", "word": "tragedy", "phonetic": "/ˈtrædʒɪdi/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "悲剧；惨事，惨案", "examples": [] }
    ]
  },
  {
    "id": "further", "word": "further", "phonetic": "/ˈfɜːðə/", "unit": 6,
    "senses": [
      { "pos": "adv.", "zh": "更进一步地；更远地", "examples": [] },
      { "pos": "adj.", "zh": "更进一步的；更远的", "examples": [] }
    ]
  },
  {
    "id": "nonsense", "word": "nonsense", "phonetic": "/ˈnɒnsəns/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "胡说，废话", "examples": [] }
    ]
  },
  {
    "id": "series", "word": "series", "phonetic": "/ˈsɪəriːz/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "连续，系列；丛书", "examples": [] }
    ]
  },
  {
    "id": "sea", "word": "sea", "phonetic": "/siː/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "海，海洋", "examples": [] }
    ]
  },
  {
    "id": "agree", "word": "agree", "phonetic": "/əˈɡriː/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "同意；持相同意见", "examples": [] }
    ]
  },
  {
    "id": "essential", "word": "essential", "phonetic": "/ɪˈsenʃəl/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "必要的，本质的", "examples": [] }
    ]
  },
  {
    "id": "betray", "word": "betray", "phonetic": "/bɪˈtreɪ/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "背叛；辜负；泄漏", "examples": [] }
    ]
  },
  {
    "id": "philosophy", "word": "philosophy", "phonetic": "/fɪˈlɒsəfi/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "哲学；哲理；人生观", "examples": [] }
    ]
  },
  {
    "id": "mill", "word": "mill", "phonetic": "/mɪl/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "磨坊；制造厂", "examples": [] }
    ]
  },
  {
    "id": "gear", "word": "gear", "phonetic": "/ɡɪr/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "排挡，齿轮；装备", "examples": [] },
      { "pos": "v.", "zh": "使适合", "examples": [] }
    ]
  },
  {
    "id": "precaution", "word": "precaution", "phonetic": "/prɪˈkɔːʃən/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "预防；警惕", "examples": [] }
    ]
  },
  {
    "id": "satisfactory", "word": "satisfactory", "phonetic": "/ˌsætɪsˈfæktəri/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "令人满意的，良好的", "examples": [] }
    ]
  },
  {
    "id": "combine", "word": "combine", "phonetic": "/kəmˈbaɪn/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "使结合；兼有", "examples": [] }
    ]
  },
  {
    "id": "owing to", "word": "owing to", "phonetic": "/ˈoʊɪŋ tə/", "unit": 6,
    "senses": [
      { "pos": "prep.", "zh": "由于，因为", "examples": [] }
    ]
  },
  {
    "id": "profound", "word": "profound", "phonetic": "/prəˈfaʊnd/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "深刻的，深远的；渊博的", "examples": [] }
    ]
  },
  {
    "id": "rude", "word": "rude", "phonetic": "/ruːd/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "加工粗糙的；粗野的", "examples": [] }
    ]
  },
  {
    "id": "stationary", "word": "stationary", "phonetic": "/ˈsteɪʃəneri/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "静止的，不动的；不变的", "examples": [] }
    ]
  },
  {
    "id": "parent", "word": "parent", "phonetic": "/ˈpeərənt/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "父亲，母亲，双亲", "examples": [] }
    ]
  },
  {
    "id": "retail", "word": "retail", "phonetic": "/ˈriːteɪl/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "零售", "examples": [] },
      { "pos": "v.", "zh": "零售", "examples": [] }
    ]
  },
  {
    "id": "camp", "word": "camp", "phonetic": "/kæmp/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "野营，营地，兵营", "examples": [] }
    ]
  },
  {
    "id": "shrimp", "word": "shrimp", "phonetic": "/ʃrɪmp/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "虾，小虾", "examples": [] }
    ]
  },
  {
    "id": "though", "word": "though", "phonetic": "/ðəʊ/", "unit": 6,
    "senses": [
      { "pos": "conj.", "zh": "虽然", "examples": [] },
      { "pos": "adv.", "zh": "可是", "examples": [] }
    ]
  },
  {
    "id": "wrist", "word": "wrist", "phonetic": "/rɪst/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "腕，腕关节", "examples": [] }
    ]
  },
  {
    "id": "cost", "word": "cost", "phonetic": "/kɒst/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "价格，代价；成本", "examples": [] }
    ]
  },
  {
    "id": "bounce", "word": "bounce", "phonetic": "/baʊns/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "反跳，弹起；跳起", "examples": [] }
    ]
  },
  {
    "id": "supplement", "word": "supplement", "phonetic": "/ˈsʌplɪmənt/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "增补，补充", "examples": [] },
      { "pos": "v.", "zh": "增补，补充", "examples": [] }
    ]
  },
  {
    "id": "frontier", "word": "frontier", "phonetic": "/ˈfrʌntjə/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "边境；边疆；新领域", "examples": [] }
    ]
  },
  {
    "id": "interpreter", "word": "interpreter", "phonetic": "/ɪnˈtɜːprɪtə/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "译员，口译者", "examples": [] }
    ]
  },
  {
    "id": "fellow", "word": "fellow", "phonetic": "/ˈfeləʊ/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "人，家伙；伙伴", "examples": [] }
    ]
  },
  {
    "id": "lily", "word": "lily", "phonetic": "/ˈlɪli/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "百合花", "examples": [] }
    ]
  },
  {
    "id": "waiter", "word": "waiter", "phonetic": "/ˈweɪtə/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "侍者，服务员", "examples": [] }
    ]
  },
  {
    "id": "horizontal", "word": "horizontal", "phonetic": "/ˌhɒrɪˈzɒntl/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "地平的；水平的", "examples": [] }
    ]
  },
  {
    "id": "top", "word": "top", "phonetic": "/tɒp/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "顶；首位", "examples": [] },
      { "pos": "adj.", "zh": "顶的", "examples": [] }
    ]
  },
  {
    "id": "bait", "word": "bait", "phonetic": "/beɪt/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "诱饵", "examples": [] },
      { "pos": "v.", "zh": "引诱", "examples": [] }
    ]
  },
  {
    "id": "badly", "word": "badly", "phonetic": "/ˈbædli/", "unit": 6,
    "senses": [
      { "pos": "adv.", "zh": "坏，差；严重地", "examples": [] }
    ]
  },
  {
    "id": "here", "word": "here", "phonetic": "/hɪə/", "unit": 6,
    "senses": [
      { "pos": "adv.", "zh": "这里；向这里", "examples": [] }
    ]
  },
  {
    "id": "generous", "word": "generous", "phonetic": "/ˈdʒenərəs/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "慷慨的；宽厚的", "examples": [] }
    ]
  },
  {
    "id": "cement", "word": "cement", "phonetic": "/sɪˈment/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "水泥；胶泥", "examples": [] },
      { "pos": "v.", "zh": "粘结", "examples": [] }
    ]
  },
  {
    "id": "continent", "word": "continent", "phonetic": "/ˈkɒntɪnənt/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "大陆；陆地；洲", "examples": [] }
    ]
  },
  {
    "id": "backup", "word": "backup", "phonetic": "/ˈbækʌp/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "备份；后援", "examples": [] }
    ]
  },
  {
    "id": "recycle", "word": "recycle", "phonetic": "/ˌriːˈsaɪkl/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "回收利用，再利用", "examples": [] }
    ]
  },
  {
    "id": "art", "word": "art", "phonetic": "/ɑːt/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "艺术，美术；技术", "examples": [] }
    ]
  },
  {
    "id": "wonder", "word": "wonder", "phonetic": "/ˈwʌndə/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "惊异，惊奇；奇迹", "examples": [] }
    ]
  },
  {
    "id": "cute", "word": "cute", "phonetic": "/kjuːt/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "可爱的，漂亮的；机灵的", "examples": [] }
    ]
  },
  {
    "id": "reveal", "word": "reveal", "phonetic": "/rɪˈviːl/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "展现；揭示，揭露", "examples": [] }
    ]
  },
  {
    "id": "tackle", "word": "tackle", "phonetic": "/ˈtækl/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "应付，处理；（足球等）抢断", "examples": [] },
      { "pos": "n.", "zh": "用具；抢断", "examples": [] }
    ]
  },
  {
    "id": "appropriate", "word": "appropriate", "phonetic": "/əˈprəʊpriɪt/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "适当的，恰当的", "examples": [] }
    ]
  },
  {
    "id": "bread", "word": "bread", "phonetic": "/bred/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "面包；食物，粮食", "examples": [] }
    ]
  },
  {
    "id": "reside", "word": "reside", "phonetic": "/rɪˈzaɪd/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "居住，定居；在于", "examples": [] }
    ]
  },
  {
    "id": "shot", "word": "shot", "phonetic": "/ʃɒt/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "发射；弹丸；射门", "examples": [] }
    ]
  },
  {
    "id": "punch", "word": "punch", "phonetic": "/pʌntʃ/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "用拳猛击；打（孔）", "examples": [] },
      { "pos": "n.", "zh": "拳打；冲压机", "examples": [] }
    ]
  },
  {
    "id": "last", "word": "last", "phonetic": "/lɑːst/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "最后的；最近的", "examples": [] },
      { "pos": "adv.", "zh": "最后", "examples": [] },
      { "pos": "v.", "zh": "持续，持久；耐久", "examples": [] }
    ]
  },
  {
    "id": "jet", "word": "jet", "phonetic": "/dʒet/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "喷气式飞机；喷嘴", "examples": [] }
    ]
  },
  {
    "id": "direct", "word": "direct", "phonetic": "/dɪˈrekt/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "直接的；直率的", "examples": [] },
      { "pos": "v.", "zh": "指导，指挥", "examples": [] }
    ]
  },
  {
    "id": "sensible", "word": "sensible", "phonetic": "/ˈsensəbl/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "感觉得到的；明智的", "examples": [] }
    ]
  },
  {
    "id": "hut", "word": "hut", "phonetic": "/hʌt/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "小屋，棚屋", "examples": [] }
    ]
  },
  {
    "id": "email", "word": "email", "phonetic": "/ˈiːmeɪl/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "电子邮件", "examples": [] },
      { "pos": "v.", "zh": "发电子邮件", "examples": [] }
    ]
  },
  {
    "id": "warrior", "word": "warrior", "phonetic": "/ˈwɔːriər/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "武士，战士", "examples": [] }
    ]
  },
  {
    "id": "ray", "word": "ray", "phonetic": "/reɪ/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "光线，射线，辐射线", "examples": [] }
    ]
  },
  {
    "id": "variety", "word": "variety", "phonetic": "/vəˈraɪəti/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "多样化；种类；变种", "examples": [] }
    ]
  },
  {
    "id": "chart", "word": "chart", "phonetic": "/tʃɑːt/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "图，图表；海图", "examples": [] }
    ]
  },
  {
    "id": "legislation", "word": "legislation", "phonetic": "/ˌledʒɪsˈleɪʃn/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "立法；（总称）法律，法规", "examples": [] }
    ]
  },
  {
    "id": "density", "word": "density", "phonetic": "/ˈdensɪti/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "密集，稠密；密度", "examples": [] }
    ]
  },
  {
    "id": "brush", "word": "brush", "phonetic": "/brʌʃ/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "刷子，毛刷；画笔", "examples": [] }
    ]
  },
  {
    "id": "hesitant", "word": "hesitant", "phonetic": "/ˈhezɪtənt/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "犹豫的，迟疑的", "examples": [] }
    ]
  },
  {
    "id": "forehead", "word": "forehead", "phonetic": "/ˈfɔːhed/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "额头，前部", "examples": [] }
    ]
  },
  {
    "id": "merry", "word": "merry", "phonetic": "/ˈmeri/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "欢乐的，愉快的", "examples": [] }
    ]
  },
  {
    "id": "assess", "word": "assess", "phonetic": "/əˈses/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "对（财产等）估价", "examples": [] }
    ]
  },
  {
    "id": "primarily", "word": "primarily", "phonetic": "/ˈpraɪmərɪli/", "unit": 6,
    "senses": [
      { "pos": "adv.", "zh": "首先；主要地", "examples": [] }
    ]
  },
  {
    "id": "apologetic", "word": "apologetic", "phonetic": "/əˌpɑːləˈdʒetɪk/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "道歉的，歉意的", "examples": [] }
    ]
  },
  {
    "id": "sort", "word": "sort", "phonetic": "/sɔːt/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "种类；类别", "examples": [] },
      { "pos": "v.", "zh": "整理", "examples": [] }
    ]
  },
  {
    "id": "upright", "word": "upright", "phonetic": "/ˌʌpˈraɪt/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "垂直的；正直的", "examples": [] }
    ]
  },
  {
    "id": "well-being", "word": "well-being", "phonetic": "/ˈwel biːɪŋ/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "健康，幸福", "examples": [] }
    ]
  },
  {
    "id": "confidential", "word": "confidential", "phonetic": "/ˌkɑːnfɪˈdenʃl/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "机密的，保密的", "examples": [] }
    ]
  },
  {
    "id": "define", "word": "define", "phonetic": "/dɪˈfaɪn/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "给…下定义；限定", "examples": [] }
    ]
  },
  {
    "id": "numerous", "word": "numerous", "phonetic": "/ˈnjuːmərəs/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "为数众多的；许多", "examples": [] }
    ]
  },
  {
    "id": "submissive", "word": "submissive", "phonetic": "/səbˈmɪsɪv/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "顺从的，听话的", "examples": [] }
    ]
  },
  {
    "id": "skip", "word": "skip", "phonetic": "/skɪp/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "跳过，略过；逃（课）；蹦跳", "examples": [] }
    ]
  },
  {
    "id": "sociology", "word": "sociology", "phonetic": "/ˌsoʊsiˈɑːlədʒi/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "社会学", "examples": [] }
    ]
  },
  {
    "id": "crane", "word": "crane", "phonetic": "/kreɪn/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "起重机，摄影升降机", "examples": [] }
    ]
  },
  {
    "id": "flag", "word": "flag", "phonetic": "/flæɡ/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "旗，旗帜；旗舰旗", "examples": [] }
    ]
  },
  {
    "id": "even", "word": "even", "phonetic": "/ˈiːvən/", "unit": 6,
    "senses": [
      { "pos": "adv.", "zh": "甚至；更加", "examples": [] },
      { "pos": "adj.", "zh": "均匀的；平的", "examples": [] }
    ]
  },
  {
    "id": "increase", "word": "increase", "phonetic": "v. /ɪnˈkriːs/；n. /ˈɪŋkriːs/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "增加", "examples": [] },
      { "pos": "n.", "zh": "增加", "examples": [] }
    ]
  },
  {
    "id": "army", "word": "army", "phonetic": "/ˈɑːmi/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "军队；陆军", "examples": [] }
    ]
  },
  {
    "id": "read", "word": "read", "phonetic": "/riːd/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "读，看懂", "examples": [] }
    ]
  },
  {
    "id": "strengthen", "word": "strengthen", "phonetic": "/ˈstreŋθən/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "加强，巩固", "examples": [] }
    ]
  },
  {
    "id": "desirable", "word": "desirable", "phonetic": "/dɪˈzaɪərəbl/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "值得想望的；可取的", "examples": [] }
    ]
  },
  {
    "id": "clothes", "word": "clothes", "phonetic": "/kləʊðz/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "衣服，服装；被褥", "examples": [] }
    ]
  },
  {
    "id": "wear", "word": "wear", "phonetic": "/weə/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "穿着，戴；磨损", "examples": [] }
    ]
  },
  {
    "id": "Medicare", "word": "Medicare", "phonetic": "/ˈmedɪker/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "（美国的）老年医疗保险", "examples": [] }
    ]
  },
  {
    "id": "comparison", "word": "comparison", "phonetic": "/kəmˈpærɪsn/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "比较，对照；比拟", "examples": [] }
    ]
  },
  {
    "id": "grip", "word": "grip", "phonetic": "/ɡrɪp/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "握紧，抓牢", "examples": [] },
      { "pos": "n.", "zh": "紧握", "examples": [] }
    ]
  },
  {
    "id": "hasten", "word": "hasten", "phonetic": "/ˈheɪsn/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "加速，促进；赶紧", "examples": [] }
    ]
  },
  {
    "id": "comfort", "word": "comfort", "phonetic": "/ˈkʌmfət/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "舒适；安慰", "examples": [] },
      { "pos": "v.", "zh": "安慰", "examples": [] }
    ]
  },
  {
    "id": "faculty", "word": "faculty", "phonetic": "/ˈfækəlti/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "才能，能力；系，科", "examples": [] }
    ]
  },
  {
    "id": "fly", "word": "fly", "phonetic": "/flaɪ/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "蝇，苍蝇", "examples": [] },
      { "pos": "v.", "zh": "飞行", "examples": [] }
    ]
  },
  {
    "id": "tolerant", "word": "tolerant", "phonetic": "/ˈtɑːlərənt/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "宽容的，容忍的；耐受的", "examples": [] }
    ]
  },
  {
    "id": "stir", "word": "stir", "phonetic": "/stɜː/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "动；拨动；激动", "examples": [] }
    ]
  },
  {
    "id": "collaborate", "word": "collaborate", "phonetic": "/kəˈlæbəreɪt/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "合作，协作", "examples": [] }
    ]
  },
  {
    "id": "cyberspace", "word": "cyberspace", "phonetic": "/ˈsaɪbərspeɪs/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "网络空间", "examples": [] }
    ]
  },
  {
    "id": "critical", "word": "critical", "phonetic": "/ˈkrɪtɪkəl/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "决定性的；批评的", "examples": [] }
    ]
  },
  {
    "id": "atomic", "word": "atomic", "phonetic": "/əˈtɒmɪk/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "原子的；原子能的", "examples": [] }
    ]
  },
  {
    "id": "deficiency", "word": "deficiency", "phonetic": "/dɪˈfɪʃnsi/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "缺乏，不足；缺陷", "examples": [] }
    ]
  },
  // ==================== List 7 ====================
  {
    "id": "program", "word": "program", "phonetic": "/ˈprəʊɡræm/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "节目单；大纲；程序", "examples": [] }
    ]
  },
  {
    "id": "rich", "word": "rich", "phonetic": "/rɪtʃ/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "富的，丰富的", "examples": [] }
    ]
  },
  {
    "id": "accommodation", "word": "accommodation", "phonetic": "/əˌkɒməˈdeɪʃən/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "住处，膳宿；招待设备；预定铺位", "examples": [] }
    ]
  },
  {
    "id": "drain", "word": "drain", "phonetic": "/dreɪn/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "排去；放水", "examples": [] },
      { "pos": "n.", "zh": "耗竭", "examples": [] }
    ]
  },
  {
    "id": "luck", "word": "luck", "phonetic": "/lʌk/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "运气；好运，幸运", "examples": [] }
    ]
  },
  {
    "id": "normal", "word": "normal", "phonetic": "/ˈnɔːməl/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "正常的，普通的", "examples": [] }
    ]
  },
  {
    "id": "anything", "word": "anything", "phonetic": "/ˈeniθɪŋ/", "unit": 7,
    "senses": [
      { "pos": "pron.", "zh": "任何事物；一切", "examples": [] }
    ]
  },
  {
    "id": "crucial", "word": "crucial", "phonetic": "/ˈkruːʃl/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "至关重要的，决定性的", "examples": [] }
    ]
  },
  {
    "id": "buy", "word": "buy", "phonetic": "/baɪ/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "买，购买", "examples": [] }
    ]
  },
  {
    "id": "skate", "word": "skate", "phonetic": "/skeɪt/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "冰鞋；滑冰", "examples": [] },
      { "pos": "v.", "zh": "滑冰", "examples": [] }
    ]
  },
  {
    "id": "assistant", "word": "assistant", "phonetic": "/əˈsɪstənt/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "助手，助理；助教", "examples": [] }
    ]
  },
  {
    "id": "furthermore", "word": "furthermore", "phonetic": "/ˌfɜːðəˈmɔː/", "unit": 7,
    "senses": [
      { "pos": "adv.", "zh": "而且，此外", "examples": [] }
    ]
  },
  {
    "id": "fossil", "word": "fossil", "phonetic": "/ˈfɑːsl/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "化石", "examples": [] }
    ]
  },
  {
    "id": "daily", "word": "daily", "phonetic": "/ˈdeɪli/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "每日的", "examples": [] },
      { "pos": "n.", "zh": "日报", "examples": [] }
    ]
  },
  {
    "id": "govern", "word": "govern", "phonetic": "/ˈɡʌvən/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "统治，治理；支配", "examples": [] }
    ]
  },
  {
    "id": "downtown", "word": "downtown", "phonetic": "/ˌdaʊnˈtaʊn/", "unit": 7,
    "senses": [
      { "pos": "adv.", "zh": "在市中心，往市中心", "examples": [] },
      { "pos": "n.", "zh": "市中心", "examples": [] }
    ]
  },
  {
    "id": "abroad", "word": "abroad", "phonetic": "/əˈbrɔːd/", "unit": 7,
    "senses": [
      { "pos": "adv.", "zh": "（在）国外；到处", "examples": [] }
    ]
  },
  {
    "id": "reckon", "word": "reckon", "phonetic": "/ˈrekən/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "认为，估计；计算", "examples": [] }
    ]
  },
  {
    "id": "pause", "word": "pause", "phonetic": "/pɔːz/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "中止，暂停", "examples": [] },
      { "pos": "v.", "zh": "中止，暂停", "examples": [] }
    ]
  },
  {
    "id": "table", "word": "table", "phonetic": "/ˈteɪbl/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "桌子；餐桌；项目表", "examples": [] }
    ]
  },
  {
    "id": "animal", "word": "animal", "phonetic": "/ˈænɪməl/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "动物，兽", "examples": [] },
      { "pos": "adj.", "zh": "动物的", "examples": [] }
    ]
  },
  {
    "id": "fault", "word": "fault", "phonetic": "/fɔːlt/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "缺点；过失；故障", "examples": [] }
    ]
  },
  {
    "id": "swing", "word": "swing", "phonetic": "/swɪŋ/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "摇摆；回转", "examples": [] },
      { "pos": "n.", "zh": "摇摆", "examples": [] }
    ]
  },
  {
    "id": "resign", "word": "resign", "phonetic": "/rɪˈzaɪn/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "放弃；辞职", "examples": [] }
    ]
  },
  {
    "id": "bail", "word": "bail", "phonetic": "/beɪl/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "保释（金）", "examples": [] },
      { "pos": "v.", "zh": "保释；帮助摆脱困境", "examples": [] }
    ]
  },
  {
    "id": "sunshine", "word": "sunshine", "phonetic": "/ˈsʌnʃaɪn/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "（直射）日光，阳光", "examples": [] }
    ]
  },
  {
    "id": "up-to-date", "word": "up-to-date", "phonetic": "/ˌʌptəˈdeɪt/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "最新的；现代的", "examples": [] }
    ]
  },
  {
    "id": "grant", "word": "grant", "phonetic": "/ɡrɑːnt/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "授给物", "examples": [] },
      { "pos": "v.", "zh": "授予", "examples": [] }
    ]
  },
  {
    "id": "supper", "word": "supper", "phonetic": "/ˈsʌpə/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "晚饭，晚餐", "examples": [] }
    ]
  },
  {
    "id": "upstairs", "word": "upstairs", "phonetic": "/ˌʌpˈsteəz/", "unit": 7,
    "senses": [
      { "pos": "adv.", "zh": "在楼上", "examples": [] },
      { "pos": "adj.", "zh": "楼上的", "examples": [] }
    ]
  },
  {
    "id": "clever", "word": "clever", "phonetic": "/ˈklevə/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "聪明的；机敏的", "examples": [] }
    ]
  },
  {
    "id": "disaster", "word": "disaster", "phonetic": "/dɪˈzɑːstə/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "灾难，灾祸；天灾", "examples": [] }
    ]
  },
  {
    "id": "framework", "word": "framework", "phonetic": "/ˈfreɪmwɜːk/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "框架，构架，结构", "examples": [] }
    ]
  },
  {
    "id": "oral", "word": "oral", "phonetic": "/ˈɔːrəl/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "口头的；口的", "examples": [] }
    ]
  },
  {
    "id": "discipline", "word": "discipline", "phonetic": "/ˈdɪsɪplɪn/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "纪律；训练", "examples": [] },
      { "pos": "v.", "zh": "训练", "examples": [] }
    ]
  },
  {
    "id": "extend", "word": "extend", "phonetic": "/ɪksˈtend/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "延长；扩大；致", "examples": [] }
    ]
  },
  {
    "id": "transformation", "word": "transformation", "phonetic": "/ˌtrænsfəˈmeɪʃən/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "变化；改造；转变", "examples": [] }
    ]
  },
  {
    "id": "biscuit", "word": "biscuit", "phonetic": "/ˈbɪskɪt/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "（英）饼干；（美）软饼", "examples": [] }
    ]
  },
  {
    "id": "attentive", "word": "attentive", "phonetic": "/əˈtentɪv/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "注意的；有礼貌的", "examples": [] }
    ]
  },
  {
    "id": "resolve", "word": "resolve", "phonetic": "/rɪˈzɒlv/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "解决；决心", "examples": [] },
      { "pos": "n.", "zh": "决心", "examples": [] }
    ]
  },
  {
    "id": "interpret", "word": "interpret", "phonetic": "/ɪnˈtɜːprɪt/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "解释，说明；口译", "examples": [] }
    ]
  },
  {
    "id": "envy", "word": "envy", "phonetic": "/ˈenvi/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "妒忌；羡慕", "examples": [] },
      { "pos": "n.", "zh": "妒忌；羡慕", "examples": [] }
    ]
  },
  {
    "id": "science", "word": "science", "phonetic": "/ˈsaɪəns/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "科学，科学研究", "examples": [] }
    ]
  },
  {
    "id": "haul", "word": "haul", "phonetic": "/hɔːl/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "拖，拉；运送", "examples": [] }
    ]
  },
  {
    "id": "attitude", "word": "attitude", "phonetic": "/ˈætɪtjuːd/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "态度，看法；姿势", "examples": [] }
    ]
  },
  {
    "id": "content", "word": "content", "phonetic": "n. /ˈkɒntent/；adj. /kənˈtent/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "内容，目录；容量", "examples": [] },
      { "pos": "adj.", "zh": "满意的，满足的", "examples": [] }
    ]
  },
  {
    "id": "ballot", "word": "ballot", "phonetic": "/ˈbælət/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "投票；选票", "examples": [] }
    ]
  },
  {
    "id": "fluent", "word": "fluent", "phonetic": "/ˈfluːənt/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "流利的，流畅的", "examples": [] }
    ]
  },
  {
    "id": "correspondent", "word": "correspondent", "phonetic": "/ˌkɒrɪsˈpɒndənt/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "通信者；通讯员", "examples": [] }
    ]
  },
  {
    "id": "relieve", "word": "relieve", "phonetic": "/rɪˈliːv/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "减轻，解除；救济", "examples": [] }
    ]
  },
  {
    "id": "procedure", "word": "procedure", "phonetic": "/prəˈsiːdʒə/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "程序；手续；过程", "examples": [] }
    ]
  },
  {
    "id": "bitch", "word": "bitch", "phonetic": "/bɪtʃ/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "母狗；（粗话，骂女人）贱人", "examples": [] }
    ]
  },
  {
    "id": "uncle", "word": "uncle", "phonetic": "/ˈʌŋkl/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "伯父，叔父，舅父", "examples": [] }
    ]
  },
  {
    "id": "kitchen", "word": "kitchen", "phonetic": "/ˈkɪtʃɪn/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "厨房，灶间", "examples": [] }
    ]
  },
  {
    "id": "forecast", "word": "forecast", "phonetic": "/ˈfɔːkɑːst/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "预测，预报", "examples": [] },
      { "pos": "v.", "zh": "预示", "examples": [] }
    ]
  },
  {
    "id": "nine", "word": "nine", "phonetic": "/naɪn/", "unit": 7,
    "senses": [
      { "pos": "num.", "zh": "九，九个", "examples": [] }
    ]
  },
  {
    "id": "populate", "word": "populate", "phonetic": "/ˈpɑːpjuleɪt/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "居住于，构成…的人口", "examples": [] }
    ]
  },
  {
    "id": "enter", "word": "enter", "phonetic": "/ˈentə/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "走进，进入；参加", "examples": [] }
    ]
  },
  {
    "id": "grain", "word": "grain", "phonetic": "/ɡreɪn/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "谷物，谷粒；颗粒", "examples": [] }
    ]
  },
  {
    "id": "first", "word": "first", "phonetic": "/fɜːst/", "unit": 7,
    "senses": [
      { "pos": "num.", "zh": "第一", "examples": [] },
      { "pos": "adv.", "zh": "最初", "examples": [] }
    ]
  },
  {
    "id": "vital", "word": "vital", "phonetic": "/ˈvaɪtl/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "极其重要的；生命的；有生命力的", "examples": [] }
    ]
  },
  {
    "id": "scream", "word": "scream", "phonetic": "/skriːm/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "尖叫；呼啸", "examples": [] }
    ]
  },
  {
    "id": "applicable", "word": "applicable", "phonetic": "/ˈæplɪkəbl/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "能应用的；适当的", "examples": [] }
    ]
  },
  {
    "id": "surround", "word": "surround", "phonetic": "/səˈraʊnd/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "围，围绕，圈住", "examples": [] }
    ]
  },
  {
    "id": "father", "word": "father", "phonetic": "/ˈfɑːðə/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "父亲；神父；创始人", "examples": [] }
    ]
  },
  {
    "id": "carry", "word": "carry", "phonetic": "/ˈkæri/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "携带；运载；传送", "examples": [] }
    ]
  },
  {
    "id": "spontaneous", "word": "spontaneous", "phonetic": "/spɒnˈteɪniəs/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "自发的，本能的", "examples": [] }
    ]
  },
  {
    "id": "fashion", "word": "fashion", "phonetic": "/ˈfæʃən/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "样子，方式；风尚", "examples": [] }
    ]
  },
  {
    "id": "entertain", "word": "entertain", "phonetic": "/ˌentəˈteɪn/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "使欢乐；招待", "examples": [] }
    ]
  },
  {
    "id": "wherever", "word": "wherever", "phonetic": "/weərˈevə/", "unit": 7,
    "senses": [
      { "pos": "conj.", "zh": "无论在哪里", "examples": [] },
      { "pos": "adv.", "zh": "究竟在哪里", "examples": [] }
    ]
  },
  {
    "id": "pump", "word": "pump", "phonetic": "/pʌmp/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "泵", "examples": [] },
      { "pos": "v.", "zh": "用抽机抽", "examples": [] }
    ]
  },
  {
    "id": "workshop", "word": "workshop", "phonetic": "/ˈwɜːkʃɒp/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "车间，工场；创作室", "examples": [] }
    ]
  },
  {
    "id": "necessitate", "word": "necessitate", "phonetic": "/nəˈsesɪteɪt/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "使成为必要", "examples": [] }
    ]
  },
  {
    "id": "relate", "word": "relate", "phonetic": "/rɪˈleɪt/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "叙述；使联系", "examples": [] }
    ]
  },
  {
    "id": "accomplish", "word": "accomplish", "phonetic": "/əˈkɒmplɪʃ/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "达到（目的）；完成", "examples": [] }
    ]
  },
  {
    "id": "tend", "word": "tend", "phonetic": "/tend/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "走向，趋向；倾向", "examples": [] },
      { "pos": "v.", "zh": "照管，照料，护理", "examples": [] }
    ]
  },
  {
    "id": "description", "word": "description", "phonetic": "/dɪsˈkrɪpʃən/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "描写，形容；种类", "examples": [] }
    ]
  },
  {
    "id": "teenager", "word": "teenager", "phonetic": "/ˈtiːnˌeɪdʒə/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "青少年（8 个字母）", "examples": [] }
    ]
  },
  {
    "id": "implement", "word": "implement", "phonetic": "v. /ˈɪmplɪment/；n. /ˈɪmplɪmənt/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "实施，执行", "examples": [] },
      { "pos": "n.", "zh": "工具，器具", "examples": [] }
    ]
  },
  {
    "id": "multiply", "word": "multiply", "phonetic": "/ˈmʌltɪplaɪ/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "使增加；乘", "examples": [] }
    ]
  },
  {
    "id": "drunk", "word": "drunk", "phonetic": "/drʌŋk/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "醉的；陶醉的", "examples": [] }
    ]
  },
  {
    "id": "preach", "word": "preach", "phonetic": "/priːtʃ/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "布道，说教；宣扬", "examples": [] }
    ]
  },
  {
    "id": "inhabit", "word": "inhabit", "phonetic": "/ɪnˈhæbɪt/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "居住于，栖息于", "examples": [] }
    ]
  },
  {
    "id": "badminton", "word": "badminton", "phonetic": "/ˈbædmɪntən/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "羽毛球", "examples": [] }
    ]
  },
  {
    "id": "craze", "word": "craze", "phonetic": "/kreɪz/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "一时的狂热，风尚", "examples": [] }
    ]
  },
  {
    "id": "distribution", "word": "distribution", "phonetic": "/ˌdɪstrɪˈbjuːʃən/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "分发，分配；分布", "examples": [] }
    ]
  },
  {
    "id": "event", "word": "event", "phonetic": "/ɪˈvent/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "事件，大事；事变", "examples": [] }
    ]
  },
  {
    "id": "section", "word": "section", "phonetic": "/ˈsekʃən/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "切片；一段；部门", "examples": [] }
    ]
  },
  {
    "id": "strange", "word": "strange", "phonetic": "/streɪndʒ/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "陌生的；奇怪的", "examples": [] }
    ]
  },
  {
    "id": "coach", "word": "coach", "phonetic": "/kəʊtʃ/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "教练；长途公共汽车", "examples": [] }
    ]
  },
  {
    "id": "leak", "word": "leak", "phonetic": "/liːk/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "漏；泄露", "examples": [] },
      { "pos": "n.", "zh": "漏洞", "examples": [] }
    ]
  },
  {
    "id": "pencil", "word": "pencil", "phonetic": "/ˈpensl/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "铅笔", "examples": [] }
    ]
  },
  {
    "id": "messenger", "word": "messenger", "phonetic": "/ˈmesɪndʒə/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "送信者，信使", "examples": [] }
    ]
  },
  {
    "id": "virus", "word": "virus", "phonetic": "/ˈvaɪrəs/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "病毒", "examples": [] }
    ]
  },
  {
    "id": "rush", "word": "rush", "phonetic": "/rʌʃ/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "冲，奔；催促", "examples": [] }
    ]
  },
  {
    "id": "answer", "word": "answer", "phonetic": "/ˈɑːnsə/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "回答；响应；适应", "examples": [] }
    ]
  },
  {
    "id": "can", "word": "can", "phonetic": "/kæn/", "unit": 7,
    "senses": [
      { "pos": "aux.", "zh": "能，会，可能", "examples": [] },
      { "pos": "n.", "zh": "罐头，听头；容器", "examples": [] }
    ]
  },
  {
    "id": "alive", "word": "alive", "phonetic": "/əˈlaɪv/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "活着的；活跃的", "examples": [] }
    ]
  },
  {
    "id": "stretch", "word": "stretch", "phonetic": "/stretʃ/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "伸展；伸", "examples": [] },
      { "pos": "n.", "zh": "伸展", "examples": [] }
    ]
  },
  {
    "id": "sheer", "word": "sheer", "phonetic": "/ʃɪr/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "纯粹的，十足的；陡峭的", "examples": [] }
    ]
  },
  {
    "id": "pine", "word": "pine", "phonetic": "/paɪn/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "松树，松木", "examples": [] }
    ]
  },
  {
    "id": "sequential", "word": "sequential", "phonetic": "/sɪˈkwenʃl/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "按顺序的，连续的", "examples": [] }
    ]
  },
  {
    "id": "form", "word": "form", "phonetic": "/fɔːm/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "形式；形状", "examples": [] },
      { "pos": "v.", "zh": "形成", "examples": [] }
    ]
  },
  {
    "id": "temporary", "word": "temporary", "phonetic": "/ˈtempərəri/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "暂时的，临时的", "examples": [] }
    ]
  },
  {
    "id": "helicopter", "word": "helicopter", "phonetic": "/ˈhelɪkɒptə/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "直升机", "examples": [] }
    ]
  },
  {
    "id": "reverse", "word": "reverse", "phonetic": "/rɪˈvɜːs/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "颠倒，翻转", "examples": [] },
      { "pos": "n.", "zh": "背面", "examples": [] }
    ]
  },
  {
    "id": "international", "word": "international", "phonetic": "/ˌɪntəˈnæʃənəl/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "国际的，世界（性）的", "examples": [] }
    ]
  },
  {
    "id": "carriage", "word": "carriage", "phonetic": "/ˈkærɪdʒ/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "客车厢；四轮马车", "examples": [] }
    ]
  },
  {
    "id": "knock", "word": "knock", "phonetic": "/nɒk/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "敲，击，打", "examples": [] },
      { "pos": "n.", "zh": "敲，击，打", "examples": [] }
    ]
  },
  {
    "id": "brown", "word": "brown", "phonetic": "/braʊn/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "褐色，棕色", "examples": [] }
    ]
  },
  {
    "id": "connect", "word": "connect", "phonetic": "/kəˈnekt/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "连接，连结；联系", "examples": [] }
    ]
  },
  {
    "id": "extra", "word": "extra", "phonetic": "/ˈekstrə/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "额外的", "examples": [] },
      { "pos": "adv.", "zh": "特别地", "examples": [] }
    ]
  },
  {
    "id": "laser", "word": "laser", "phonetic": "/ˈleɪzə/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "激光", "examples": [] }
    ]
  },
  {
    "id": "tongue", "word": "tongue", "phonetic": "/tʌŋ/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "舌，舌头；语言", "examples": [] }
    ]
  },
  {
    "id": "except", "word": "except", "phonetic": "/ɪkˈsept/", "unit": 7,
    "senses": [
      { "pos": "prep.", "zh": "除…之外", "examples": [] }
    ]
  },
  {
    "id": "powder", "word": "powder", "phonetic": "/ˈpaʊdə/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "粉末；药粉；火药", "examples": [] }
    ]
  },
  {
    "id": "dense", "word": "dense", "phonetic": "/dens/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "密集的；浓厚的", "examples": [] }
    ]
  },
  {
    "id": "company", "word": "company", "phonetic": "/ˈkʌmpəni/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "公司，商号；同伴", "examples": [] }
    ]
  },
  {
    "id": "band", "word": "band", "phonetic": "/bænd/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "乐队；带；波段", "examples": [] }
    ]
  },
  {
    "id": "chest", "word": "chest", "phonetic": "/tʃest/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "胸腔，胸膛；箱子", "examples": [] }
    ]
  },
  {
    "id": "noble", "word": "noble", "phonetic": "/ˈnəʊbəl/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "贵族的；高尚的", "examples": [] }
    ]
  },
  {
    "id": "sweater", "word": "sweater", "phonetic": "/ˈswetə/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "厚运动衫，毛线衫", "examples": [] }
    ]
  },
  {
    "id": "flame", "word": "flame", "phonetic": "/fleɪm/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "火焰；光辉；热情", "examples": [] }
    ]
  },
  {
    "id": "advantage", "word": "advantage", "phonetic": "/ədˈvæntɪdʒ/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "优势；有利条件", "examples": [
        { "en": "Speaking two languages is a great advantage when you look for a job.", "zh": "找工作时，会说两种语言是很大的优势。", "hl": "advantage" }
      ] }
    ]
  },
  {
    "id": "ballet", "word": "ballet", "phonetic": "/bæˈleɪ/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "芭蕾舞", "examples": [] }
    ]
  },
  {
    "id": "airport", "word": "airport", "phonetic": "/ˈeəpɔːt/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "机场，航空站", "examples": [] }
    ]
  },
  {
    "id": "famine", "word": "famine", "phonetic": "/ˈfæmɪn/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "饥荒；严重的缺乏", "examples": [] }
    ]
  },
  {
    "id": "whatever", "word": "whatever", "phonetic": "/wɒtˈevə/", "unit": 7,
    "senses": [
      { "pos": "pron.", "zh": "无论什么", "examples": [] }
    ]
  },
  {
    "id": "enforce", "word": "enforce", "phonetic": "/ɪnˈfɔːs/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "实施，执行；强制", "examples": [] }
    ]
  },
  {
    "id": "angry", "word": "angry", "phonetic": "/ˈæŋɡri/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "愤怒的，生气的", "examples": [] }
    ]
  },
  {
    "id": "magnet", "word": "magnet", "phonetic": "/ˈmæɡnɪt/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "磁铁，磁石，磁体", "examples": [] }
    ]
  },
  {
    "id": "depend", "word": "depend", "phonetic": "/dɪˈpend/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "依靠，依赖；相信；取决于", "examples": [] }
    ]
  },
  {
    "id": "tomato", "word": "tomato", "phonetic": "/təˈmɑːtəʊ/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "番茄，西红柿", "examples": [] }
    ]
  },
  {
    "id": "fill", "word": "fill", "phonetic": "/fɪl/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "装满，盛满；占满", "examples": [] }
    ]
  },
  {
    "id": "lest", "word": "lest", "phonetic": "/lest/", "unit": 7,
    "senses": [
      { "pos": "conj.", "zh": "惟恐，以免", "examples": [] }
    ]
  },
  {
    "id": "telephone", "word": "telephone", "phonetic": "/ˈtelɪfəʊn/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "电话", "examples": [] },
      { "pos": "v.", "zh": "打电话", "examples": [] }
    ]
  },
  {
    "id": "intimate", "word": "intimate", "phonetic": "/ˈɪntɪmɪt/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "亲密的；个人的", "examples": [] }
    ]
  },
  {
    "id": "urge", "word": "urge", "phonetic": "/ɜːdʒ/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "推进；催促；力劝，敦促", "examples": [] },
      { "pos": "n.", "zh": "冲动", "examples": [] }
    ]
  },
  {
    "id": "diplomatic", "word": "diplomatic", "phonetic": "/ˌdɪpləˈmætɪk/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "外交的；有策略的", "examples": [] }
    ]
  },
  {
    "id": "bleed", "word": "bleed", "phonetic": "/bliːd/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "出血，流血；泌脂", "examples": [] }
    ]
  },
  {
    "id": "corps", "word": "corps", "phonetic": "/kɔːr/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "军团，兵团；（从事某种工作的）一群人", "examples": [] }
    ]
  },
  {
    "id": "friendly", "word": "friendly", "phonetic": "/ˈfrendli/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "友好的，友谊的", "examples": [] }
    ]
  },
  {
    "id": "scholastic", "word": "scholastic", "phonetic": "/skəˈlæstɪk/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "学校的，学业的", "examples": [] }
    ]
  },
  {
    "id": "reinforce", "word": "reinforce", "phonetic": "/ˌriːɪnˈfɔːs/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "增援，支援；加强", "examples": [] }
    ]
  },
  {
    "id": "shorts", "word": "shorts", "phonetic": "/ʃɔːrts/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "短裤", "examples": [] }
    ]
  },
  {
    "id": "lake", "word": "lake", "phonetic": "/leɪk/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "湖", "examples": [] }
    ]
  },
  {
    "id": "lead", "word": "lead", "phonetic": "v. /liːd/；n. /led/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "为…带路；领导；导致", "examples": [] },
      { "pos": "n.", "zh": "铅，铅制品", "examples": [] }
    ]
  },
  {
    "id": "flour", "word": "flour", "phonetic": "/ˈflaʊə/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "面粉，粉；粉状物质", "examples": [] }
    ]
  },
  {
    "id": "mission", "word": "mission", "phonetic": "/ˈmɪʃən/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "使命，任务；使团", "examples": [] }
    ]
  },
  {
    "id": "senate", "word": "senate", "phonetic": "/ˈsenɪt/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "参议院，上院", "examples": [] }
    ]
  },
  {
    "id": "rope", "word": "rope", "phonetic": "/rəʊp/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "绳，索", "examples": [] }
    ]
  },
  {
    "id": "dot", "word": "dot", "phonetic": "/dɒt/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "点，圆点", "examples": [] },
      { "pos": "v.", "zh": "打点于", "examples": [] }
    ]
  },
  {
    "id": "herd", "word": "herd", "phonetic": "/hɜːd/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "兽群，牧群", "examples": [] },
      { "pos": "v.", "zh": "放牧", "examples": [] }
    ]
  },
  {
    "id": "own", "word": "own", "phonetic": "/əʊn/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "自己的", "examples": [] },
      { "pos": "v.", "zh": "有，拥有", "examples": [] }
    ]
  },
  {
    "id": "altitude", "word": "altitude", "phonetic": "/ˈæltɪtjuːd/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "海拔，高度；高处", "examples": [] }
    ]
  },
  {
    "id": "agreement", "word": "agreement", "phonetic": "/əˈɡriːmənt/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "协定，协议；同意", "examples": [] }
    ]
  },
  {
    "id": "path", "word": "path", "phonetic": "/pɑːθ/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "路，小道；道路", "examples": [] }
    ]
  },
  {
    "id": "wind", "word": "wind", "phonetic": "n. /wɪnd/；v. /waɪnd/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "风；气息，呼吸", "examples": [] },
      { "pos": "v.", "zh": "绕，缠绕；卷曲", "examples": [] }
    ]
  },
  {
    "id": "dispose", "word": "dispose", "phonetic": "/dɪsˈpəʊz/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "去掉，丢掉；销毁；处理", "examples": [] }
    ]
  },
  {
    "id": "represent", "word": "represent", "phonetic": "/ˌreprɪˈzent/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "描绘；代表；象征", "examples": [] }
    ]
  },
  {
    "id": "nail", "word": "nail", "phonetic": "/neɪl/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "钉；指甲", "examples": [] },
      { "pos": "v.", "zh": "钉", "examples": [] }
    ]
  },
  {
    "id": "spite", "word": "spite", "phonetic": "/spaɪt/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "（与 in、of 连用）不顾，尽管；恶意，怨恨", "examples": [] }
    ]
  },
  {
    "id": "eagle", "word": "eagle", "phonetic": "/ˈiːɡl/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "鹰", "examples": [] }
    ]
  },
  {
    "id": "suggest", "word": "suggest", "phonetic": "/səˈdʒest/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "建议；暗示，启发", "examples": [] }
    ]
  },
  {
    "id": "effort", "word": "effort", "phonetic": "/ˈefət/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "努力；努力的成果", "examples": [] }
    ]
  },
  {
    "id": "dimension", "word": "dimension", "phonetic": "/dɪˈmenʃən/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "尺寸，尺度；面积", "examples": [] }
    ]
  },
  {
    "id": "genius", "word": "genius", "phonetic": "/ˈdʒiːnjəs/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "天才，天赋，天资", "examples": [] }
    ]
  },
  {
    "id": "skilled", "word": "skilled", "phonetic": "/skɪld/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "有技能的，熟练的", "examples": [] }
    ]
  },
  {
    "id": "mineral", "word": "mineral", "phonetic": "/ˈmɪnərəl/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "矿物", "examples": [] },
      { "pos": "adj.", "zh": "矿物的", "examples": [] }
    ]
  },
  {
    "id": "concentration", "word": "concentration", "phonetic": "/ˌkɒnsenˈtreɪʃən/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "集中；专注；浓缩", "examples": [] }
    ]
  },
  {
    "id": "history", "word": "history", "phonetic": "/ˈhɪstəri/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "历史；个人经历", "examples": [] }
    ]
  },
  {
    "id": "deaf", "word": "deaf", "phonetic": "/def/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "聋的；不愿听的", "examples": [] }
    ]
  },
  {
    "id": "anew", "word": "anew", "phonetic": "/əˈnuː/", "unit": 7,
    "senses": [
      { "pos": "adv.", "zh": "重新，再", "examples": [] }
    ]
  },
  {
    "id": "assign", "word": "assign", "phonetic": "/əˈsaɪn/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "指派；分配；指定", "examples": [] }
    ]
  },
  {
    "id": "affluence", "word": "affluence", "phonetic": "/ˈæfluəns/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "富裕，富足", "examples": [] }
    ]
  },
  {
    "id": "obligation", "word": "obligation", "phonetic": "/ˌɑːblɪˈɡeɪʃn/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "义务，责任", "examples": [] }
    ]
  },
  {
    "id": "confess", "word": "confess", "phonetic": "/kənˈfes/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "供认，承认；坦白", "examples": [] }
    ]
  },
  {
    "id": "indoor", "word": "indoor", "phonetic": "/ˈɪndɔːr/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "室内的", "examples": [] }
    ]
  },
  {
    "id": "chance", "word": "chance", "phonetic": "/tʃɑːns/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "机会，机遇；可能性", "examples": [] }
    ]
  },
  {
    "id": "phenomenon", "word": "phenomenon", "phonetic": "/fɪˈnɒmɪnən/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "现象", "examples": [] }
    ]
  },
  {
    "id": "recommendation", "word": "recommendation", "phonetic": "/ˌrekəmenˈdeɪʃən/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "推荐，介绍；劝告", "examples": [] }
    ]
  },
  {
    "id": "ahead", "word": "ahead", "phonetic": "/əˈhed/", "unit": 7,
    "senses": [
      { "pos": "adv.", "zh": "在前；向前；提前", "examples": [] }
    ]
  },
  {
    "id": "anyone", "word": "anyone", "phonetic": "/ˈeniwʌn/", "unit": 7,
    "senses": [
      { "pos": "pron.", "zh": "任何人（同 anybody）", "examples": [] }
    ]
  },
  {
    "id": "declare", "word": "declare", "phonetic": "/dɪˈkleə/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "宣布，宣告；断言；声明；表明", "examples": [] }
    ]
  },
  {
    "id": "miss", "word": "miss", "phonetic": "/mɪs/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "错过，未看到；惦念", "examples": [] },
      { "pos": "n.", "zh": "小姐", "examples": [] }
    ]
  },
  {
    "id": "merely", "word": "merely", "phonetic": "/ˈmɪəli/", "unit": 7,
    "senses": [
      { "pos": "adv.", "zh": "仅仅，只不过", "examples": [] }
    ]
  },
  {
    "id": "microwave", "word": "microwave", "phonetic": "/ˈmaɪkrəweɪv/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "微波炉；微波", "examples": [] },
      { "pos": "v.", "zh": "用微波炉加热", "examples": [] }
    ]
  },
  {
    "id": "confident", "word": "confident", "phonetic": "/ˈkɒnfɪdənt/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "确信的，自信的", "examples": [] }
    ]
  },
  {
    "id": "species", "word": "species", "phonetic": "/ˈspiːʃiːz/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "（生物的）物种，种类", "examples": [] }
    ]
  },
  {
    "id": "break", "word": "break", "phonetic": "/breɪk/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "打破；损坏；破坏", "examples": [] },
      { "pos": "n.", "zh": "休息", "examples": [] }
    ]
  },
  {
    "id": "door", "word": "door", "phonetic": "/dɔː/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "门，通道；一家", "examples": [] }
    ]
  },
  {
    "id": "acknowledge", "word": "acknowledge", "phonetic": "/əkˈnɑːlɪdʒ/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "承认；感谢；告知收到", "examples": [] }
    ]
  },
  {
    "id": "receipt", "word": "receipt", "phonetic": "/rɪˈsiːt/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "收到；收条，收据", "examples": [] }
    ]
  },
  {
    "id": "honor", "word": "honor", "phonetic": "/ˈɒnə/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "光荣；尊敬，敬意", "examples": [] }
    ]
  },
  {
    "id": "die", "word": "die", "phonetic": "/daɪ/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "死，死亡；灭亡", "examples": [] }
    ]
  },
  {
    "id": "across", "word": "across", "phonetic": "/əˈkrɒs/", "unit": 7,
    "senses": [
      { "pos": "prep.", "zh": "横过；在…对面", "examples": [] }
    ]
  },
  {
    "id": "applause", "word": "applause", "phonetic": "/əˈplɔːz/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "鼓掌，掌声", "examples": [] }
    ]
  },
  {
    "id": "fund", "word": "fund", "phonetic": "/fʌnd/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "资金；基金；存款", "examples": [] }
    ]
  },
  {
    "id": "attachment", "word": "attachment", "phonetic": "/əˈtætʃmənt/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "附件；依恋", "examples": [] }
    ]
  },
  {
    "id": "accessible", "word": "accessible", "phonetic": "/əkˈsesəbl/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "可进入的；易得到的；易懂的", "examples": [] }
    ]
  },
  {
    "id": "situate", "word": "situate", "phonetic": "/ˈsɪtʃueɪt/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "使位于，使坐落在", "examples": [] }
    ]
  },
  {
    "id": "rumor", "word": "rumor", "phonetic": "/ˈruːmə/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "谣言，谣传，传闻", "examples": [] }
    ]
  },
  {
    "id": "legend", "word": "legend", "phonetic": "/ˈledʒənd/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "传说，传奇", "examples": [] }
    ]
  },
  {
    "id": "rug", "word": "rug", "phonetic": "/rʌɡ/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "小地毯；毛毯", "examples": [] }
    ]
  },
  {
    "id": "record", "word": "record", "phonetic": "n. /ˈrekɔːd/；v. /rɪˈkɔːd/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "记录；履历；唱片", "examples": [] },
      { "pos": "v.", "zh": "记录；录制", "examples": [] }
    ]
  },
  {
    "id": "electron", "word": "electron", "phonetic": "/ɪˈlektrɒn/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "电子", "examples": [] }
    ]
  },
  {
    "id": "appear", "word": "appear", "phonetic": "/əˈpɪə/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "出现；来到；似乎", "examples": [] }
    ]
  },
  {
    "id": "democratic", "word": "democratic", "phonetic": "/ˌdeməˈkrætɪk/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "民主的，民主政体的", "examples": [] }
    ]
  },
  {
    "id": "sparkle", "word": "sparkle", "phonetic": "/ˈspɑːkl/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "发火花；使闪耀", "examples": [] }
    ]
  },
  {
    "id": "yours", "word": "yours", "phonetic": "/jɔːz/", "unit": 7,
    "senses": [
      { "pos": "pron.", "zh": "你们的（东西）", "examples": [] }
    ]
  },
  {
    "id": "governor", "word": "governor", "phonetic": "/ˈɡʌvənə/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "州长；主管人员", "examples": [] }
    ]
  },
  {
    "id": "frank", "word": "frank", "phonetic": "/fræŋk/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "坦白的，直率的", "examples": [] }
    ]
  },
  {
    "id": "discard", "word": "discard", "phonetic": "/dɪsˈkɑːd/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "丢弃，抛弃，遗弃", "examples": [] }
    ]
  },
  {
    "id": "palm", "word": "palm", "phonetic": "/pɑːm/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "手掌，手心；掌状物", "examples": [] }
    ]
  },
  {
    "id": "exam", "word": "exam", "phonetic": "/ɪɡˈzæm/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "考试；检查，细查", "examples": [] }
    ]
  },
  {
    "id": "floor", "word": "floor", "phonetic": "/flɔː/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "地板；楼层", "examples": [] }
    ]
  },
  {
    "id": "autumn", "word": "autumn", "phonetic": "/ˈɔːtəm/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "秋，秋季", "examples": [] }
    ]
  },
  {
    "id": "name", "word": "name", "phonetic": "/neɪm/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "名字；名誉", "examples": [] },
      { "pos": "v.", "zh": "说出", "examples": [] }
    ]
  },
  {
    "id": "intelligence", "word": "intelligence", "phonetic": "/ɪnˈtelɪdʒəns/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "智力；理解力；情报", "examples": [] }
    ]
  },
  {
    "id": "lay", "word": "lay", "phonetic": "/leɪ/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "置放；铺设；设置", "examples": [] }
    ]
  },
  {
    "id": "regret", "word": "regret", "phonetic": "/rɪˈɡret/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "懊悔；抱歉；感到遗憾", "examples": [] },
      { "pos": "n.", "zh": "懊悔", "examples": [] }
    ]
  },
  {
    "id": "faith", "word": "faith", "phonetic": "/feɪθ/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "信任，信心；信仰", "examples": [] }
    ]
  },
  {
    "id": "bright", "word": "bright", "phonetic": "/braɪt/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "明亮的；聪明的", "examples": [] }
    ]
  },
  {
    "id": "surf", "word": "surf", "phonetic": "/sɜːrf/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "冲浪；上网浏览", "examples": [] },
      { "pos": "n.", "zh": "拍岸浪花", "examples": [] }
    ]
  },
  {
    "id": "sexual", "word": "sexual", "phonetic": "/ˈsekʃuəl/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "性的，两性的", "examples": [] }
    ]
  },
  {
    "id": "noodle", "word": "noodle", "phonetic": "/ˈnuːdl/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "面条", "examples": [] }
    ]
  },
  {
    "id": "typewriter", "word": "typewriter", "phonetic": "/ˈtaɪpraɪtə/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "打字机", "examples": [] }
    ]
  },
  {
    "id": "care", "word": "care", "phonetic": "/keə/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "关心，介意", "examples": [] },
      { "pos": "n.", "zh": "小心；照顾，照料", "examples": [] }
    ]
  },
  {
    "id": "electricity", "word": "electricity", "phonetic": "/ɪlekˈtrɪsɪti/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "电，电学；电流", "examples": [] }
    ]
  },
  {
    "id": "persist", "word": "persist", "phonetic": "/pəˈsɪst/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "坚持，固执；持续", "examples": [] }
    ]
  },
  {
    "id": "good", "word": "good", "phonetic": "/ɡʊd/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "好的；有本事的", "examples": [] }
    ]
  },
  {
    "id": "success", "word": "success", "phonetic": "/səkˈses/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "成功，成就，胜利", "examples": [] }
    ]
  },
  {
    "id": "tunnel", "word": "tunnel", "phonetic": "/ˈtʌnl/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "隧道，坑道，地道", "examples": [] }
    ]
  },
  {
    "id": "hole", "word": "hole", "phonetic": "/həʊl/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "洞；孔眼，裂开处", "examples": [] }
    ]
  },
  {
    "id": "headquarters", "word": "headquarters", "phonetic": "/ˈhedˌkwɔːtəz/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "司令部；总部", "examples": [] }
    ]
  },
  {
    "id": "goodbye", "word": "goodbye", "phonetic": "/ˌɡʊdˈbaɪ/", "unit": 7,
    "senses": [
      { "pos": "int.", "zh": "再见，再会", "examples": [] }
    ]
  },
  {
    "id": "together", "word": "together", "phonetic": "/təˈɡeðə/", "unit": 7,
    "senses": [
      { "pos": "adv.", "zh": "共同，一起", "examples": [] }
    ]
  },
  {
    "id": "born", "word": "born", "phonetic": "/bɔːn/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "天生的；出生的", "examples": [] }
    ]
  },
  {
    "id": "motion", "word": "motion", "phonetic": "/ˈməʊʃən/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "运动；手势；提议", "examples": [] }
    ]
  },
  {
    "id": "collar", "word": "collar", "phonetic": "/ˈkɒlə/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "衣领，项圈", "examples": [] }
    ]
  },
  // ==================== List 8 ====================
  {
    "id": "dictionary", "word": "dictionary", "phonetic": "/ˈdɪkʃənəri/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "词典，字典", "examples": [] }
    ]
  },
  {
    "id": "champagne", "word": "champagne", "phonetic": "/ʃæmˈpeɪn/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "香槟酒", "examples": [] }
    ]
  },
  {
    "id": "whale", "word": "whale", "phonetic": "/weɪl/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "鲸", "examples": [] }
    ]
  },
  {
    "id": "hospitable", "word": "hospitable", "phonetic": "/hɑːˈspɪtəbl/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "热情好客的；（环境）舒适的", "examples": [] }
    ]
  },
  {
    "id": "inflate", "word": "inflate", "phonetic": "/ɪnˈfleɪt/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "使充气；使通货膨胀；抬高（价格）", "examples": [] }
    ]
  },
  {
    "id": "professor", "word": "professor", "phonetic": "/prəˈfesə/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "教授", "examples": [] }
    ]
  },
  {
    "id": "shelter", "word": "shelter", "phonetic": "/ˈʃeltə/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "隐蔽处；掩蔽，庇护", "examples": [] }
    ]
  },
  {
    "id": "restrain", "word": "restrain", "phonetic": "/rɪsˈtreɪn/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "抑制，遏制；限制", "examples": [] }
    ]
  },
  {
    "id": "mild", "word": "mild", "phonetic": "/maɪld/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "和缓的；温柔的", "examples": [] }
    ]
  },
  {
    "id": "somehow", "word": "somehow", "phonetic": "/ˈsʌmhaʊ/", "unit": 8,
    "senses": [
      { "pos": "adv.", "zh": "由于某种原因；不知怎么地", "examples": [] }
    ]
  },
  {
    "id": "persevere", "word": "persevere", "phonetic": "/ˌpɜːrsəˈvɪr/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "坚持不懈，锲而不舍", "examples": [] }
    ]
  },
  {
    "id": "pit", "word": "pit", "phonetic": "/pɪt/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "坑，地坑；煤矿", "examples": [] }
    ]
  },
  {
    "id": "jar", "word": "jar", "phonetic": "/dʒɑː/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "罐子，坛子，广口瓶", "examples": [] }
    ]
  },
  {
    "id": "civilian", "word": "civilian", "phonetic": "/səˈvɪliən/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "平民，百姓", "examples": [] },
      { "pos": "adj.", "zh": "平民的，民用的", "examples": [] }
    ]
  },
  {
    "id": "still", "word": "still", "phonetic": "/stɪl/", "unit": 8,
    "senses": [
      { "pos": "adv.", "zh": "仍然，还", "examples": [] },
      { "pos": "adj.", "zh": "静止的", "examples": [] },
      { "pos": "n.", "zh": "寂静", "examples": [] }
    ]
  },
  {
    "id": "collapse", "word": "collapse", "phonetic": "/kəˈlæps/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "倒坍；崩溃，瓦解", "examples": [] }
    ]
  },
  {
    "id": "possession", "word": "possession", "phonetic": "/pəˈzeʃən/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "有，所有；占有物", "examples": [] }
    ]
  },
  {
    "id": "accent", "word": "accent", "phonetic": "/ˈæksənt/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "口音，腔调；重音", "examples": [] }
    ]
  },
  {
    "id": "farther", "word": "farther", "phonetic": "/ˈfɑːðə/", "unit": 8,
    "senses": [
      { "pos": "adv.", "zh": "更远地（指距离）", "examples": [] },
      { "pos": "adj.", "zh": "更远的（指距离）", "examples": [] }
    ]
  },
  {
    "id": "Bible", "word": "Bible", "phonetic": "/ˈbaɪbl/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "基督教《圣经》", "examples": [] }
    ]
  },
  {
    "id": "stop", "word": "stop", "phonetic": "/stɒp/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "塞住；阻止；停止", "examples": [] },
      { "pos": "n.", "zh": "车站", "examples": [] }
    ]
  },
  {
    "id": "mental", "word": "mental", "phonetic": "/ˈmentl/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "智力的；精神的", "examples": [] }
    ]
  },
  {
    "id": "found", "word": "found", "phonetic": "/faʊnd/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "创立，创办；建立", "examples": [] }
    ]
  },
  {
    "id": "simple", "word": "simple", "phonetic": "/ˈsɪmpl/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "简单的；朴素的", "examples": [] }
    ]
  },
  {
    "id": "compete", "word": "compete", "phonetic": "/kəmˈpiːt/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "比赛；竞争；对抗", "examples": [] }
    ]
  },
  {
    "id": "lesson", "word": "lesson", "phonetic": "/ˈlesn/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "功课，课；课程；教训", "examples": [] }
    ]
  },
  {
    "id": "ridicule", "word": "ridicule", "phonetic": "/ˈrɪdɪkjuːl/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "嘲笑，讥讽", "examples": [] },
      { "pos": "v.", "zh": "嘲笑，讥讽", "examples": [] }
    ]
  },
  {
    "id": "gentleman", "word": "gentleman", "phonetic": "/ˈdʒentlmən/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "绅士；有教养的人；先生", "examples": [] }
    ]
  },
  {
    "id": "penny", "word": "penny", "phonetic": "/ˈpeni/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "（英）便士；（美）分", "examples": [] }
    ]
  },
  {
    "id": "onto", "word": "onto", "phonetic": "/ˈɒntu/", "unit": 8,
    "senses": [
      { "pos": "prep.", "zh": "到…上", "examples": [] }
    ]
  },
  {
    "id": "strive", "word": "strive", "phonetic": "/straɪv/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "努力，奋斗，力争", "examples": [] }
    ]
  },
  {
    "id": "beer", "word": "beer", "phonetic": "/bɪə/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "啤酒", "examples": [] }
    ]
  },
  {
    "id": "music", "word": "music", "phonetic": "/ˈmjuːzɪk/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "音乐，乐曲，乐谱", "examples": [] }
    ]
  },
  {
    "id": "ornament", "word": "ornament", "phonetic": "/ˈɔːnəmənt/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "装饰物；装饰", "examples": [] }
    ]
  },
  {
    "id": "wed", "word": "wed", "phonetic": "/wed/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "结婚，娶，嫁（3 个字母，同 marry）", "examples": [] }
    ]
  },
  {
    "id": "sink", "word": "sink", "phonetic": "/sɪŋk/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "下沉；下垂；降低", "examples": [] }
    ]
  },
  {
    "id": "document", "word": "document", "phonetic": "/ˈdɒkjʊmənt/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "公文，文件；证件", "examples": [] }
    ]
  },
  {
    "id": "atop", "word": "atop", "phonetic": "/əˈtɑːp/", "unit": 8,
    "senses": [
      { "pos": "prep.", "zh": "在…顶上", "examples": [] }
    ]
  },
  {
    "id": "addict", "word": "addict", "phonetic": "/ˈædɪkt/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "上瘾的人；入迷的人", "examples": [] }
    ]
  },
  {
    "id": "chin", "word": "chin", "phonetic": "/tʃɪn/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "颏，下巴", "examples": [] }
    ]
  },
  {
    "id": "librarian", "word": "librarian", "phonetic": "/laɪˈbreəriən/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "图书馆馆长", "examples": [] }
    ]
  },
  {
    "id": "method", "word": "method", "phonetic": "/ˈmeθəd/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "方法，办法；教学法", "examples": [] }
    ]
  },
  {
    "id": "taxi", "word": "taxi", "phonetic": "/ˈtæksi/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "出租汽车", "examples": [] }
    ]
  },
  {
    "id": "cap", "word": "cap", "phonetic": "/kæp/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "帽子，便帽；帽状物", "examples": [] }
    ]
  },
  {
    "id": "blackboard", "word": "blackboard", "phonetic": "/ˈblækbɔːd/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "黑板", "examples": [] }
    ]
  },
  {
    "id": "supply", "word": "supply", "phonetic": "/səˈplaɪ/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "供给，供应", "examples": [] },
      { "pos": "n.", "zh": "供给，供应", "examples": [] }
    ]
  },
  {
    "id": "iron", "word": "iron", "phonetic": "/ˈaɪən/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "铁；烙铁", "examples": [] },
      { "pos": "v.", "zh": "烫（衣）", "examples": [] }
    ]
  },
  {
    "id": "equip", "word": "equip", "phonetic": "/ɪˈkwɪp/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "装备，配备", "examples": [] }
    ]
  },
  {
    "id": "excite", "word": "excite", "phonetic": "/ɪkˈsaɪt/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "使激动；引起", "examples": [] }
    ]
  },
  {
    "id": "smart", "word": "smart", "phonetic": "/smɑːt/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "聪明的；巧妙的；洒脱的", "examples": [] }
    ]
  },
  {
    "id": "fire", "word": "fire", "phonetic": "/ˈfaɪə/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "火；火灾", "examples": [] },
      { "pos": "v.", "zh": "开火", "examples": [] }
    ]
  },
  {
    "id": "the", "word": "the", "phonetic": "/ðə/", "unit": 8,
    "senses": [
      { "pos": "art.", "zh": "（定冠词）这，那", "examples": [] }
    ]
  },
  {
    "id": "crab", "word": "crab", "phonetic": "/kræb/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "螃蟹，蟹肉", "examples": [] }
    ]
  },
  {
    "id": "accountant", "word": "accountant", "phonetic": "/əˈkaʊntənt/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "会计，会计师", "examples": [] }
    ]
  },
  {
    "id": "agenda", "word": "agenda", "phonetic": "/əˈdʒendə/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "议程；待办事项", "examples": [] }
    ]
  },
  {
    "id": "jewelry", "word": "jewelry", "phonetic": "/ˈdʒuːəlri/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "（总称）珠宝，首饰", "examples": [] }
    ]
  },
  {
    "id": "wrong", "word": "wrong", "phonetic": "/rɒŋ/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "错误的", "examples": [] },
      { "pos": "adv.", "zh": "错，不对", "examples": [] }
    ]
  },
  {
    "id": "health", "word": "health", "phonetic": "/helθ/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "健康，健康状况", "examples": [] }
    ]
  },
  {
    "id": "mass", "word": "mass", "phonetic": "/mæs/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "众多；团；群众；质量", "examples": [] }
    ]
  },
  {
    "id": "miserable", "word": "miserable", "phonetic": "/ˈmɪzərəbl/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "痛苦的，悲惨的", "examples": [] }
    ]
  },
  {
    "id": "withdraw", "word": "withdraw", "phonetic": "/wɪðˈdrɔː/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "收回；撤回；撤退", "examples": [] }
    ]
  },
  {
    "id": "neighbor", "word": "neighbor", "phonetic": "/ˈneɪbə/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "邻居，邻国，邻人", "examples": [] }
    ]
  },
  {
    "id": "passive", "word": "passive", "phonetic": "/ˈpæsɪv/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "被动的；消极的", "examples": [] }
    ]
  },
  {
    "id": "trafficking", "word": "trafficking", "phonetic": "/ˈtræfɪkɪŋ/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "非法买卖，贩卖（毒品、人口等）", "examples": [] }
    ]
  },
  {
    "id": "rock", "word": "rock", "phonetic": "/rɒk/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "岩，岩石；石头", "examples": [] },
      { "pos": "v.", "zh": "摇，使动摇", "examples": [] }
    ]
  },
  {
    "id": "ensure", "word": "ensure", "phonetic": "/ɪnˈʃʊə/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "保证，确保", "examples": [] }
    ]
  },
  {
    "id": "systematic", "word": "systematic", "phonetic": "/ˌsɪstəˈmætɪk/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "系统的，有条理的", "examples": [] }
    ]
  },
  {
    "id": "dime", "word": "dime", "phonetic": "/daɪm/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "（美国、加拿大的）一角硬币", "examples": [] }
    ]
  },
  {
    "id": "dissolve", "word": "dissolve", "phonetic": "/dɪˈzɒlv/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "使溶解；解散", "examples": [] }
    ]
  },
  {
    "id": "little", "word": "little", "phonetic": "/ˈlɪtl/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "小的；少；幼小的", "examples": [] }
    ]
  },
  {
    "id": "drift", "word": "drift", "phonetic": "/drɪft/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "漂流，漂泊", "examples": [] },
      { "pos": "n.", "zh": "漂流", "examples": [] }
    ]
  },
  {
    "id": "suspicious", "word": "suspicious", "phonetic": "/səˈspɪʃəs/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "可疑的；猜疑的，怀疑的", "examples": [] }
    ]
  },
  {
    "id": "skirt", "word": "skirt", "phonetic": "/skɜːt/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "女裙；边缘；郊区", "examples": [] }
    ]
  },
  {
    "id": "shelf", "word": "shelf", "phonetic": "/ʃelf/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "搁板，架子", "examples": [] }
    ]
  },
  {
    "id": "apply", "word": "apply", "phonetic": "/əˈplaɪ/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "应用，实施，使用；申请", "examples": [] }
    ]
  },
  {
    "id": "chaotic", "word": "chaotic", "phonetic": "/keɪˈɑːtɪk/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "混乱的，无秩序的", "examples": [] }
    ]
  },
  {
    "id": "relationship", "word": "relationship", "phonetic": "/rɪˈleɪʃənʃɪp/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "关系，联系", "examples": [] }
    ]
  },
  {
    "id": "massage", "word": "massage", "phonetic": "/məˈsɑːʒ/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "按摩", "examples": [] },
      { "pos": "v.", "zh": "给…按摩", "examples": [] }
    ]
  },
  {
    "id": "spoon", "word": "spoon", "phonetic": "/spuːn/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "匙，调羹", "examples": [] }
    ]
  },
  {
    "id": "Sunday", "word": "Sunday", "phonetic": "/ˈsʌndeɪ/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "星期日，礼拜日", "examples": [] }
    ]
  },
  {
    "id": "amateur", "word": "amateur", "phonetic": "/ˈæmətər/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "业余爱好者", "examples": [] },
      { "pos": "adj.", "zh": "业余的", "examples": [] }
    ]
  },
  {
    "id": "fierce", "word": "fierce", "phonetic": "/fɪəs/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "凶猛的，狂热的", "examples": [] }
    ]
  },
  {
    "id": "by", "word": "by", "phonetic": "/baɪ/", "unit": 8,
    "senses": [
      { "pos": "prep.", "zh": "在…旁；被，由；用，靠；不迟于", "examples": [] }
    ]
  },
  {
    "id": "balance", "word": "balance", "phonetic": "/ˈbæləns/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "使平衡；称", "examples": [] },
      { "pos": "n.", "zh": "天平", "examples": [] }
    ]
  },
  {
    "id": "fear", "word": "fear", "phonetic": "/fɪə/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "害怕；担心", "examples": [] },
      { "pos": "v.", "zh": "害怕", "examples": [] }
    ]
  },
  {
    "id": "his", "word": "his", "phonetic": "/hɪz/", "unit": 8,
    "senses": [
      { "pos": "pron.", "zh": "他的，他的东西", "examples": [] }
    ]
  },
  {
    "id": "homework", "word": "homework", "phonetic": "/ˈhoʊmwɜːrk/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "家庭作业；准备工作", "examples": [] }
    ]
  },
  {
    "id": "offend", "word": "offend", "phonetic": "/əˈfend/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "冒犯；犯过错", "examples": [] }
    ]
  },
  {
    "id": "dizzy", "word": "dizzy", "phonetic": "/ˈdɪzi/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "头晕的，眩晕的", "examples": [] }
    ]
  },
  {
    "id": "foremost", "word": "foremost", "phonetic": "/ˈfɔːməʊst/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "最初的；第一流的", "examples": [] }
    ]
  },
  {
    "id": "haste", "word": "haste", "phonetic": "/heɪst/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "急速，急忙；草率", "examples": [] }
    ]
  },
  {
    "id": "murder", "word": "murder", "phonetic": "/ˈmɜːdə/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "谋杀，凶杀", "examples": [] },
      { "pos": "v.", "zh": "谋杀，凶杀", "examples": [] }
    ]
  },
  {
    "id": "soon", "word": "soon", "phonetic": "/suːn/", "unit": 8,
    "senses": [
      { "pos": "adv.", "zh": "不久；早，快", "examples": [] }
    ]
  },
  {
    "id": "shrug", "word": "shrug", "phonetic": "/ʃrʌɡ/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "耸肩", "examples": [] },
      { "pos": "n.", "zh": "耸肩", "examples": [] }
    ]
  },
  {
    "id": "noticeable", "word": "noticeable", "phonetic": "/ˈnəʊtɪsəbl/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "显而易见的；重要的", "examples": [] }
    ]
  },
  {
    "id": "sequence", "word": "sequence", "phonetic": "/ˈsiːkwəns/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "连续，继续；次序", "examples": [] }
    ]
  },
  {
    "id": "harness", "word": "harness", "phonetic": "/ˈhɑːnɪs/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "治理", "examples": [] },
      { "pos": "n.", "zh": "马具，挽具", "examples": [] }
    ]
  },
  {
    "id": "guideline", "word": "guideline", "phonetic": "/ˈɡaɪdlaɪn/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "指导方针，准则", "examples": [] }
    ]
  },
  {
    "id": "pupil", "word": "pupil", "phonetic": "/ˈpjuːpɪl/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "学生，小学生", "examples": [] },
      { "pos": "n.", "zh": "瞳孔", "examples": [] }
    ]
  },
  {
    "id": "nation", "word": "nation", "phonetic": "/ˈneɪʃən/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "民族；国家", "examples": [] }
    ]
  },
  {
    "id": "physical", "word": "physical", "phonetic": "/ˈfɪzɪkəl/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "身体的；物质的；物理的", "examples": [] }
    ]
  },
  {
    "id": "alcohol", "word": "alcohol", "phonetic": "/ˈælkəhɒl/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "酒精，乙醇", "examples": [] }
    ]
  },
  {
    "id": "pass", "word": "pass", "phonetic": "/pɑːs/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "经过；通过；度过；传递；及格", "examples": [] }
    ]
  },
  {
    "id": "decay", "word": "decay", "phonetic": "/dɪˈkeɪ/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "腐烂；衰败", "examples": [] },
      { "pos": "n.", "zh": "腐烂", "examples": [] }
    ]
  },
  {
    "id": "beard", "word": "beard", "phonetic": "/bɪəd/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "胡须，络腮胡子", "examples": [] }
    ]
  },
  {
    "id": "custom", "word": "custom", "phonetic": "/ˈkʌstəm/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "习惯，风俗；海关", "examples": [] }
    ]
  },
  {
    "id": "curb", "word": "curb", "phonetic": "/kɜːrb/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "控制，抑制", "examples": [] },
      { "pos": "n.", "zh": "限制；路缘", "examples": [] }
    ]
  },
  {
    "id": "keep", "word": "keep", "phonetic": "/kiːp/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "保持；坚持", "examples": [] }
    ]
  },
  {
    "id": "entrance", "word": "entrance", "phonetic": "/ˈentrəns/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "入口，门口；进入", "examples": [] }
    ]
  },
  {
    "id": "willpower", "word": "willpower", "phonetic": "/ˈwɪlpaʊər/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "意志力", "examples": [] }
    ]
  },
  {
    "id": "tool", "word": "tool", "phonetic": "/tuːl/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "工具，器具，用具", "examples": [] }
    ]
  },
  {
    "id": "market", "word": "market", "phonetic": "/ˈmɑːkɪt/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "市场；集市；销路", "examples": [] }
    ]
  },
  {
    "id": "but", "word": "but", "phonetic": "/bʌt/", "unit": 8,
    "senses": [
      { "pos": "conj.", "zh": "但是，可是", "examples": [] }
    ]
  },
  {
    "id": "prince", "word": "prince", "phonetic": "/prɪns/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "王子，亲王", "examples": [] }
    ]
  },
  {
    "id": "actress", "word": "actress", "phonetic": "/ˈæktrɪs/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "女演员", "examples": [] }
    ]
  },
  {
    "id": "astronaut", "word": "astronaut", "phonetic": "/ˈæstrənɔːt/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "宇宙航行员，宇航员", "examples": [] }
    ]
  },
  {
    "id": "purple", "word": "purple", "phonetic": "/ˈpɜːpl/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "紫色", "examples": [] },
      { "pos": "adj.", "zh": "紫的", "examples": [] }
    ]
  },
  {
    "id": "decisive", "word": "decisive", "phonetic": "/dɪˈsaɪsɪv/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "决定性的；果断的", "examples": [] }
    ]
  },
  {
    "id": "desktop", "word": "desktop", "phonetic": "/ˈdesktɑːp/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "桌面；台式电脑", "examples": [] }
    ]
  },
  {
    "id": "via", "word": "via", "phonetic": "/ˈvaɪə/", "unit": 8,
    "senses": [
      { "pos": "prep.", "zh": "经过；通过", "examples": [] }
    ]
  },
  {
    "id": "approve", "word": "approve", "phonetic": "/əˈpruːv/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "赞成，称许；批准", "examples": [] }
    ]
  },
  {
    "id": "dish", "word": "dish", "phonetic": "/dɪʃ/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "碟，盘子；菜肴", "examples": [] }
    ]
  },
  {
    "id": "best-seller", "word": "best-seller", "phonetic": "/ˌbest ˈselər/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "畅销书，畅销品", "examples": [] }
    ]
  },
  {
    "id": "summarize", "word": "summarize", "phonetic": "/ˈsʌməraɪz/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "概括，概述，总结", "examples": [] }
    ]
  },
  {
    "id": "prompt", "word": "prompt", "phonetic": "/prɒmpt/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "及时的；迅速的", "examples": [] },
      { "pos": "v.", "zh": "敦促", "examples": [] }
    ]
  },
  {
    "id": "diet", "word": "diet", "phonetic": "/ˈdaɪət/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "日常饮食；节食", "examples": [] },
      { "pos": "v.", "zh": "节食", "examples": [] }
    ]
  },
  {
    "id": "counterpart", "word": "counterpart", "phonetic": "/ˈkaʊntərpɑːrt/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "职位（或作用）相当的人或物", "examples": [] }
    ]
  },
  {
    "id": "kind", "word": "kind", "phonetic": "/kaɪnd/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "种类", "examples": [] },
      { "pos": "adj.", "zh": "友好的；和蔼的", "examples": [] }
    ]
  },
  {
    "id": "host", "word": "host", "phonetic": "/həʊst/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "主人；东道主", "examples": [] }
    ]
  },
  {
    "id": "manner", "word": "manner", "phonetic": "/ˈmænə/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "方式；态度；礼貌", "examples": [] }
    ]
  },
  {
    "id": "rescue", "word": "rescue", "phonetic": "/ˈreskjuː/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "援救，营救", "examples": [] },
      { "pos": "n.", "zh": "援救，营救", "examples": [] }
    ]
  },
  {
    "id": "headache", "word": "headache", "phonetic": "/ˈhedeɪk/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "头痛；头痛的事", "examples": [] }
    ]
  },
  {
    "id": "locker", "word": "locker", "phonetic": "/ˈlɑːkər/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "（公共场所带锁的）储物柜", "examples": [] }
    ]
  },
  {
    "id": "seedling", "word": "seedling", "phonetic": "/ˈsiːdlɪŋ/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "秧苗，幼苗", "examples": [] }
    ]
  },
  {
    "id": "institution", "word": "institution", "phonetic": "/ˌɪnstɪˈtjuːʃən/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "机构；协会；制度，习俗", "examples": [] }
    ]
  },
  {
    "id": "voyage", "word": "voyage", "phonetic": "/ˈvɔɪɪdʒ/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "航海，航空", "examples": [] },
      { "pos": "v.", "zh": "航海，航空", "examples": [] }
    ]
  },
  {
    "id": "Christmas", "word": "Christmas", "phonetic": "/ˈkrɪsməs/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "圣诞节", "examples": [] }
    ]
  },
  {
    "id": "although", "word": "although", "phonetic": "/ɔːlˈðəʊ/", "unit": 8,
    "senses": [
      { "pos": "conj.", "zh": "尽管，虽然", "examples": [] }
    ]
  },
  {
    "id": "recite", "word": "recite", "phonetic": "/rɪˈsaɪt/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "背诵，朗诵", "examples": [] }
    ]
  },
  {
    "id": "token", "word": "token", "phonetic": "/ˈtoʊkən/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "象征，标志；代币；代金券", "examples": [] },
      { "pos": "adj.", "zh": "象征性的", "examples": [] }
    ]
  },
  {
    "id": "hour", "word": "hour", "phonetic": "/ˈaʊə/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "小时；时间，时刻", "examples": [] }
    ]
  },
  {
    "id": "false", "word": "false", "phonetic": "/fɔːls/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "不真实的；伪造的；假的，错误的", "examples": [] }
    ]
  },
  {
    "id": "field", "word": "field", "phonetic": "/fiːld/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "田野；田；运动场", "examples": [] }
    ]
  },
  {
    "id": "specific", "word": "specific", "phonetic": "/spɪˈsɪfɪk/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "特有的；具体的", "examples": [] }
    ]
  },
  {
    "id": "store", "word": "store", "phonetic": "/stɔː/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "贮藏；贮存品；商店", "examples": [] }
    ]
  },
  {
    "id": "pledge", "word": "pledge", "phonetic": "/pledʒ/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "保证，誓言；抵押品", "examples": [] },
      { "pos": "v.", "zh": "保证，承诺", "examples": [] }
    ]
  },
  {
    "id": "mug", "word": "mug", "phonetic": "/mʌɡ/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "大杯", "examples": [] }
    ]
  },
  {
    "id": "gown", "word": "gown", "phonetic": "/ɡaʊn/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "长袍，长外衣", "examples": [] }
    ]
  },
  {
    "id": "food", "word": "food", "phonetic": "/fuːd/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "食物，食品，养料", "examples": [] }
    ]
  },
  {
    "id": "roughly", "word": "roughly", "phonetic": "/ˈrʌfli/", "unit": 8,
    "senses": [
      { "pos": "adv.", "zh": "粗糙地，粗略地", "examples": [] }
    ]
  },
  {
    "id": "frame", "word": "frame", "phonetic": "/freɪm/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "框架，框子；构架", "examples": [] }
    ]
  },
  {
    "id": "deep", "word": "deep", "phonetic": "/diːp/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "深的；纵深的", "examples": [] }
    ]
  },
  {
    "id": "constitution", "word": "constitution", "phonetic": "/ˌkɒnstɪˈtjuːʃən/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "宪法；章程；体质；构造", "examples": [] }
    ]
  },
  {
    "id": "gift", "word": "gift", "phonetic": "/ɡɪft/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "礼物，赠品；天赋", "examples": [] }
    ]
  },
  {
    "id": "butterfly", "word": "butterfly", "phonetic": "/ˈbʌtəflaɪ/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "蝴蝶", "examples": [] }
    ]
  },
  {
    "id": "detective", "word": "detective", "phonetic": "/dɪˈtektɪv/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "侦探", "examples": [] }
    ]
  },
  {
    "id": "so-called", "word": "so-called", "phonetic": "/ˌsoʊ ˈkɔːld/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "所谓的，号称的", "examples": [] }
    ]
  },
  {
    "id": "rebellion", "word": "rebellion", "phonetic": "/rɪˈbeljən/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "造反；叛乱；反抗", "examples": [] }
    ]
  },
  {
    "id": "scholar", "word": "scholar", "phonetic": "/ˈskɒlə/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "学者（尤指文学方面）", "examples": [] }
    ]
  },
  {
    "id": "sake", "word": "sake", "phonetic": "/seɪk/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "缘故，理由", "examples": [] }
    ]
  },
  {
    "id": "escape", "word": "escape", "phonetic": "/ɪsˈkeɪp/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "逃跑；逸出", "examples": [] },
      { "pos": "n.", "zh": "逃跑", "examples": [] }
    ]
  },
  {
    "id": "diploma", "word": "diploma", "phonetic": "/dɪˈploʊmə/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "文凭，毕业证书", "examples": [] }
    ]
  },
  {
    "id": "pocket", "word": "pocket", "phonetic": "/ˈpɒkɪt/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "衣袋，口袋", "examples": [] },
      { "pos": "adj.", "zh": "袖珍的", "examples": [] }
    ]
  },
  {
    "id": "grocer", "word": "grocer", "phonetic": "/ˈɡrəʊsə/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "食品商；杂货商", "examples": [] }
    ]
  },
  {
    "id": "structure", "word": "structure", "phonetic": "/ˈstrʌktʃə/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "结构；构造", "examples": [] },
      { "pos": "v.", "zh": "建造", "examples": [] }
    ]
  },
  {
    "id": "mechanism", "word": "mechanism", "phonetic": "/ˈmekənɪzəm/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "机制；机械装置", "examples": [] }
    ]
  },
  {
    "id": "narrow", "word": "narrow", "phonetic": "/ˈnærəʊ/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "狭的，狭窄的", "examples": [] }
    ]
  },
  {
    "id": "cough", "word": "cough", "phonetic": "/kɔːf/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "咳，咳嗽", "examples": [] },
      { "pos": "n.", "zh": "咳嗽", "examples": [] }
    ]
  },
  {
    "id": "chicken", "word": "chicken", "phonetic": "/ˈtʃɪkɪn/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "小鸡，小鸟；鸡肉", "examples": [] }
    ]
  },
  {
    "id": "couch", "word": "couch", "phonetic": "/kaʊtʃ/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "长沙发", "examples": [] }
    ]
  },
  {
    "id": "sick", "word": "sick", "phonetic": "/sɪk/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "有病的；恶心的", "examples": [] }
    ]
  },
  {
    "id": "maximum", "word": "maximum", "phonetic": "/ˈmæksɪməm/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "最大量", "examples": [] },
      { "pos": "adj.", "zh": "最大的", "examples": [] }
    ]
  },
  {
    "id": "career", "word": "career", "phonetic": "/kəˈrɪə/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "生涯，职业，经历", "examples": [] }
    ]
  },
  {
    "id": "substance", "word": "substance", "phonetic": "/ˈsʌbstəns/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "物质；实质；本旨", "examples": [] }
    ]
  },
  {
    "id": "prevent", "word": "prevent", "phonetic": "/prɪˈvent/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "预防，防止；阻止", "examples": [] }
    ]
  },
  {
    "id": "feedback", "word": "feedback", "phonetic": "/ˈfiːdbæk/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "回授，反馈，反应", "examples": [] }
    ]
  },
  {
    "id": "way", "word": "way", "phonetic": "/weɪ/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "路；路线；方向", "examples": [] }
    ]
  },
  {
    "id": "slipper", "word": "slipper", "phonetic": "/ˈslɪpə/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "拖鞋，便鞋", "examples": [] }
    ]
  },
  {
    "id": "child", "word": "child", "phonetic": "/tʃaɪld/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "小孩，儿童；儿子", "examples": [] }
    ]
  },
  {
    "id": "cash", "word": "cash", "phonetic": "/kæʃ/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "现金，现款", "examples": [] }
    ]
  },
  {
    "id": "September", "word": "September", "phonetic": "/sepˈtembə/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "九月", "examples": [] }
    ]
  },
  {
    "id": "party", "word": "party", "phonetic": "/ˈpɑːti/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "党，党派；聚会", "examples": [] }
    ]
  },
  {
    "id": "yeah", "word": "yeah", "phonetic": "/jeə/", "unit": 8,
    "senses": [
      { "pos": "int.", "zh": "是，对", "examples": [] }
    ]
  },
  {
    "id": "chew", "word": "chew", "phonetic": "/tʃuː/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "咀嚼，嚼碎", "examples": [] }
    ]
  },
  {
    "id": "certificate", "word": "certificate", "phonetic": "/səˈtɪfɪkɪt/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "证书，证件，执照", "examples": [] }
    ]
  },
  {
    "id": "stranger", "word": "stranger", "phonetic": "/ˈstreɪndʒə/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "陌生人；新来者", "examples": [] }
    ]
  },
  {
    "id": "litter", "word": "litter", "phonetic": "/ˈlɪtər/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "（乱扔的）垃圾", "examples": [] },
      { "pos": "v.", "zh": "乱扔，弄乱", "examples": [] }
    ]
  },
  {
    "id": "contest", "word": "contest", "phonetic": "n. /ˈkɒntest/；v. /kənˈtest/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "比赛，竞赛", "examples": [] },
      { "pos": "v.", "zh": "争夺，争取；辩驳", "examples": [] }
    ]
  },
  {
    "id": "authority", "word": "authority", "phonetic": "/ɔːˈθɒrɪti/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "当局，官方；权力", "examples": [] }
    ]
  },
  {
    "id": "energy", "word": "energy", "phonetic": "/ˈenədʒi/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "活力；精力；能", "examples": [] }
    ]
  },
  {
    "id": "deadline", "word": "deadline", "phonetic": "/ˈdedlaɪn/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "截止日期，最后期限", "examples": [] }
    ]
  },
  {
    "id": "peach", "word": "peach", "phonetic": "/piːtʃ/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "桃子，桃树", "examples": [] }
    ]
  },
  {
    "id": "statistic", "word": "statistic", "phonetic": "/stəˈtɪstɪk/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "统计数据；（复数）统计学", "examples": [] }
    ]
  },
  {
    "id": "lemonade", "word": "lemonade", "phonetic": "/ˌleməˈneɪd/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "柠檬汁，柠檬水", "examples": [] }
    ]
  },
  {
    "id": "cake", "word": "cake", "phonetic": "/keɪk/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "饼，糕，蛋糕", "examples": [] }
    ]
  },
  {
    "id": "clash", "word": "clash", "phonetic": "/klæʃ/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "冲突，争论", "examples": [] },
      { "pos": "v.", "zh": "发生冲突；不协调", "examples": [] }
    ]
  },
  {
    "id": "role", "word": "role", "phonetic": "/rəʊl/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "角色，作用，任务", "examples": [] }
    ]
  },
  {
    "id": "economy", "word": "economy", "phonetic": "/iˈkɒnəmi/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "经济；节约，节省", "examples": [] }
    ]
  },
  {
    "id": "pale", "word": "pale", "phonetic": "/peɪl/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "苍白的；浅的", "examples": [] }
    ]
  },
  {
    "id": "swim", "word": "swim", "phonetic": "/swɪm/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "游，游泳；眼花", "examples": [] }
    ]
  },
  {
    "id": "publication", "word": "publication", "phonetic": "/ˌpʌblɪˈkeɪʃən/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "公布；出版（物）", "examples": [] }
    ]
  },
  {
    "id": "cold", "word": "cold", "phonetic": "/kəʊld/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "冷的；冷淡的", "examples": [] },
      { "pos": "n.", "zh": "冷；感冒", "examples": [] }
    ]
  },
  {
    "id": "spatial", "word": "spatial", "phonetic": "/ˈspeɪʃl/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "空间的", "examples": [] }
    ]
  },
  {
    "id": "capitalism", "word": "capitalism", "phonetic": "/ˈkæpɪtəlɪzəm/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "资本主义", "examples": [] }
    ]
  },
  {
    "id": "exchange", "word": "exchange", "phonetic": "/ɪksˈtʃeɪndʒ/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "交换；交流", "examples": [] },
      { "pos": "n.", "zh": "交换", "examples": [] }
    ]
  },
  {
    "id": "picturesque", "word": "picturesque", "phonetic": "/ˌpɪktʃəˈresk/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "风景如画的；（语言）生动的", "examples": [] }
    ]
  },
  {
    "id": "generator", "word": "generator", "phonetic": "/ˈdʒenəreɪtə/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "发电机；发生器", "examples": [] }
    ]
  },
  {
    "id": "tricky", "word": "tricky", "phonetic": "/ˈtrɪki/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "棘手的，难对付的；狡猾的", "examples": [] }
    ]
  },
  {
    "id": "accord", "word": "accord", "phonetic": "/əˈkɔːd/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "使一致；给予", "examples": [] }
    ]
  },
  {
    "id": "offer", "word": "offer", "phonetic": "/ˈɒfə/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "提供；提出", "examples": [] },
      { "pos": "n.", "zh": "提供", "examples": [] }
    ]
  },
  {
    "id": "instrumental", "word": "instrumental", "phonetic": "/ˌɪnstrəˈmentl/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "起重要作用的；用乐器演奏的", "examples": [] }
    ]
  },
  {
    "id": "elegance", "word": "elegance", "phonetic": "/ˈelɪɡəns/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "优雅，高雅", "examples": [] }
    ]
  },
  {
    "id": "police", "word": "police", "phonetic": "/pəˈliːs/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "警察；警察当局", "examples": [] }
    ]
  },
  {
    "id": "ski", "word": "ski", "phonetic": "/skiː/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "滑雪板", "examples": [] },
      { "pos": "v.", "zh": "滑雪", "examples": [] }
    ]
  },
  {
    "id": "baby", "word": "baby", "phonetic": "/ˈbeɪbi/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "婴儿；孩子气的人", "examples": [] }
    ]
  },
  {
    "id": "widespread", "word": "widespread", "phonetic": "/ˈwaɪdspred/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "分布广的，普遍的", "examples": [] }
    ]
  },
  {
    "id": "impose", "word": "impose", "phonetic": "/ɪmˈpəʊz/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "把…强加；征（税）", "examples": [] }
    ]
  },
  {
    "id": "logic", "word": "logic", "phonetic": "/ˈlɒdʒɪk/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "逻辑，推理；逻辑性", "examples": [] }
    ]
  },
  {
    "id": "garbage", "word": "garbage", "phonetic": "/ˈɡɑːbɪdʒ/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "垃圾，污物，废料", "examples": [] }
    ]
  },
  {
    "id": "apparatus", "word": "apparatus", "phonetic": "/ˌæpəˈreɪtəs/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "器械，仪器；器官", "examples": [] }
    ]
  },
  {
    "id": "classification", "word": "classification", "phonetic": "/ˌklæsɪfɪˈkeɪʃən/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "分类，分级；分类法", "examples": [] }
    ]
  },
  {
    "id": "lobby", "word": "lobby", "phonetic": "/ˈlɑːbi/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "大厅，门厅；游说团体", "examples": [] },
      { "pos": "v.", "zh": "游说", "examples": [] }
    ]
  },
  {
    "id": "agent", "word": "agent", "phonetic": "/ˈeɪdʒənt/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "代理人，代理商", "examples": [] }
    ]
  },
  {
    "id": "brand", "word": "brand", "phonetic": "/brænd/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "商品；烙印", "examples": [] },
      { "pos": "v.", "zh": "铭刻", "examples": [] }
    ]
  },
  {
    "id": "bargain", "word": "bargain", "phonetic": "/ˈbɑːɡɪn/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "交易；便宜货", "examples": [] },
      { "pos": "v.", "zh": "议价；成交", "examples": [] }
    ]
  },
  {
    "id": "muscular", "word": "muscular", "phonetic": "/ˈmʌskjələr/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "肌肉的；肌肉发达的", "examples": [] }
    ]
  },
  {
    "id": "ethnic", "word": "ethnic", "phonetic": "/ˈeθnɪk/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "种族的，民族的", "examples": [] }
    ]
  },
  {
    "id": "used", "word": "used", "phonetic": "v. /juːst/；adj. /juːzd/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "过去常常", "examples": [] },
      { "pos": "adj.", "zh": "旧的，用过的", "examples": [] },
      { "pos": "adj.", "zh": "习惯于…的（这个意思读 /juːst/）", "examples": [] }
    ]
  },
  {
    "id": "ripen", "word": "ripen", "phonetic": "/ˈraɪpən/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "使熟；成熟", "examples": [] }
    ]
  },
  {
    "id": "internal", "word": "internal", "phonetic": "/ɪnˈtɜːnl/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "内的；国内的", "examples": [] }
    ]
  },
  {
    "id": "chore", "word": "chore", "phonetic": "/tʃɔːr/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "家务杂事；烦人的工作", "examples": [] }
    ]
  },
  {
    "id": "thermometer", "word": "thermometer", "phonetic": "/θəˈmɒmɪtə/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "温度计，寒暑表", "examples": [] }
    ]
  },
  {
    "id": "rob", "word": "rob", "phonetic": "/rɒb/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "抢劫；劫掠", "examples": [] }
    ]
  },
  {
    "id": "emerge", "word": "emerge", "phonetic": "/ɪˈmɜːdʒ/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "出现，涌现；冒出", "examples": [] }
    ]
  },
  {
    "id": "upon", "word": "upon", "phonetic": "/əˈpɒn/", "unit": 8,
    "senses": [
      { "pos": "prep.", "zh": "在…上；在…旁", "examples": [] }
    ]
  },
  {
    "id": "suffer", "word": "suffer", "phonetic": "/ˈsʌfə/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "遭受；忍受；容许", "examples": [] }
    ]
  },
  {
    "id": "beginning", "word": "beginning", "phonetic": "/bɪˈɡɪnɪŋ/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "开始，开端；起源", "examples": [] }
    ]
  },
  {
    "id": "without", "word": "without", "phonetic": "/wɪðˈaʊt/", "unit": 8,
    "senses": [
      { "pos": "prep.", "zh": "无，没有，不", "examples": [] }
    ]
  },
  {
    "id": "hatred", "word": "hatred", "phonetic": "/ˈheɪtrɪd/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "憎恶，憎恨，仇恨", "examples": [] }
    ]
  },
  {
    "id": "enthusiasm", "word": "enthusiasm", "phonetic": "/ɪnˈθjuːziæzəm/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "热情，热心，热忱", "examples": [] }
    ]
  },
  // ==================== List 9 ====================
  {
    "id": "distract", "word": "distract", "phonetic": "/dɪˈstrækt/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "使分心，转移注意力", "examples": [] }
    ]
  },
  {
    "id": "train", "word": "train", "phonetic": "/treɪn/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "培养；训练", "examples": [] },
      { "pos": "n.", "zh": "列车；队列", "examples": [] }
    ]
  },
  {
    "id": "chop", "word": "chop", "phonetic": "/tʃɒp/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "砍，劈；切细", "examples": [] }
    ]
  },
  {
    "id": "presentation", "word": "presentation", "phonetic": "/ˌpriːzenˈteɪʃn/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "报告，演示；提交，颁发；呈现", "examples": [] }
    ]
  },
  {
    "id": "knit", "word": "knit", "phonetic": "/nɪt/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "把…编结；编织", "examples": [] }
    ]
  },
  {
    "id": "space", "word": "space", "phonetic": "/speɪs/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "空间；场地；空白", "examples": [] }
    ]
  },
  {
    "id": "spade", "word": "spade", "phonetic": "/speɪd/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "铲，铁锹", "examples": [] }
    ]
  },
  {
    "id": "guidance", "word": "guidance", "phonetic": "/ˈɡaɪdəns/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "引导，指导，领导", "examples": [] }
    ]
  },
  {
    "id": "souvenir", "word": "souvenir", "phonetic": "/ˌsuːvəˈnɪr/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "纪念品", "examples": [] }
    ]
  },
  {
    "id": "load", "word": "load", "phonetic": "/ləʊd/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "装；装满", "examples": [] },
      { "pos": "n.", "zh": "负载", "examples": [] }
    ]
  },
  {
    "id": "accept", "word": "accept", "phonetic": "/əkˈsept/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "接受；同意", "examples": [] }
    ]
  },
  {
    "id": "through", "word": "through", "phonetic": "/θruː/", "unit": 9,
    "senses": [
      { "pos": "prep.", "zh": "穿过", "examples": [] },
      { "pos": "adv.", "zh": "从头到尾", "examples": [] }
    ]
  },
  {
    "id": "nice", "word": "nice", "phonetic": "/naɪs/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "美好的，令人愉快的", "examples": [] }
    ]
  },
  {
    "id": "diversity", "word": "diversity", "phonetic": "/daɪˈvɜːrsəti/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "多样性；差异", "examples": [] }
    ]
  },
  {
    "id": "emission", "word": "emission", "phonetic": "/ɪˈmɪʃn/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "排放（物），散发", "examples": [] }
    ]
  },
  {
    "id": "scientist", "word": "scientist", "phonetic": "/ˈsaɪəntɪst/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "（自然）科学家", "examples": [] }
    ]
  },
  {
    "id": "third", "word": "third", "phonetic": "/θɜːd/", "unit": 9,
    "senses": [
      { "pos": "num.", "zh": "第三；三分之一", "examples": [] }
    ]
  },
  {
    "id": "bias", "word": "bias", "phonetic": "/ˈbaɪəs/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "偏见，偏心", "examples": [] },
      { "pos": "v.", "zh": "使有偏见", "examples": [] }
    ]
  },
  {
    "id": "ass", "word": "ass", "phonetic": "/æs/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "笨蛋；驴；（粗话）屁股", "examples": [] }
    ]
  },
  {
    "id": "danger", "word": "danger", "phonetic": "/ˈdeɪndʒə/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "危险；危险事物", "examples": [] }
    ]
  },
  {
    "id": "Celsius", "word": "Celsius", "phonetic": "/ˈselsiəs/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "摄氏的", "examples": [] },
      { "pos": "n.", "zh": "摄氏度", "examples": [] }
    ]
  },
  {
    "id": "novelty", "word": "novelty", "phonetic": "/ˈnɑːvlti/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "新奇，新颖；新奇的事物", "examples": [] }
    ]
  },
  {
    "id": "compel", "word": "compel", "phonetic": "/kəmˈpel/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "强迫，迫使屈服", "examples": [] }
    ]
  },
  {
    "id": "proud", "word": "proud", "phonetic": "/praʊd/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "骄傲的；自豪的", "examples": [] }
    ]
  },
  {
    "id": "orientation", "word": "orientation", "phonetic": "/ˌɔːriənˈteɪʃn/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "（给新生、新员工的）情况介绍；方向，取向", "examples": [] }
    ]
  },
  {
    "id": "Tuesday", "word": "Tuesday", "phonetic": "/ˈtjuːzdeɪ/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "星期二", "examples": [] }
    ]
  },
  {
    "id": "restrict", "word": "restrict", "phonetic": "/rɪˈstrɪkt/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "限制，限定，约束", "examples": [] }
    ]
  },
  {
    "id": "fraction", "word": "fraction", "phonetic": "/ˈfrækʃən/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "小部分；片断；分数", "examples": [] }
    ]
  },
  {
    "id": "tolerate", "word": "tolerate", "phonetic": "/ˈtɒləreɪt/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "忍受，容忍，宽恕", "examples": [] }
    ]
  },
  {
    "id": "high-tech", "word": "high-tech", "phonetic": "/ˌhaɪ ˈtek/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "高科技的", "examples": [] }
    ]
  },
  {
    "id": "amount", "word": "amount", "phonetic": "/əˈmaʊnt/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "总数；数量；和", "examples": [] }
    ]
  },
  {
    "id": "tired", "word": "tired", "phonetic": "/ˈtaɪəd/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "疲劳的；厌倦的", "examples": [] }
    ]
  },
  {
    "id": "lazy", "word": "lazy", "phonetic": "/ˈleɪzi/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "懒惰的，懒散的", "examples": [] }
    ]
  },
  {
    "id": "dollar", "word": "dollar", "phonetic": "/ˈdɒlə/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "元（货币单位）", "examples": [] }
    ]
  },
  {
    "id": "heel", "word": "heel", "phonetic": "/hiːl/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "脚后跟，踵，后跟", "examples": [] }
    ]
  },
  {
    "id": "one", "word": "one", "phonetic": "/wʌn/", "unit": 9,
    "senses": [
      { "pos": "num.", "zh": "一", "examples": [] },
      { "pos": "pron.", "zh": "一个人", "examples": [] }
    ]
  },
  {
    "id": "loan", "word": "loan", "phonetic": "/ləʊn/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "贷款；暂借", "examples": [] },
      { "pos": "v.", "zh": "借出", "examples": [] }
    ]
  },
  {
    "id": "belongings", "word": "belongings", "phonetic": "/bɪˈlɔːŋɪŋz/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "财物，（随身）物品", "examples": [] }
    ]
  },
  {
    "id": "July", "word": "July", "phonetic": "/dʒuˈlaɪ/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "七月", "examples": [] }
    ]
  },
  {
    "id": "forever", "word": "forever", "phonetic": "/fəˈrevə/", "unit": 9,
    "senses": [
      { "pos": "adv.", "zh": "永远，总是，老是", "examples": [] }
    ]
  },
  {
    "id": "cue", "word": "cue", "phonetic": "/kjuː/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "提示，暗示", "examples": [] }
    ]
  },
  {
    "id": "beloved", "word": "beloved", "phonetic": "/bɪˈlʌvɪd/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "为…的爱的", "examples": [] },
      { "pos": "n.", "zh": "爱人", "examples": [] }
    ]
  },
  {
    "id": "begin", "word": "begin", "phonetic": "/bɪˈɡɪn/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "开始（过去式是 began）", "examples": [] }
    ]
  },
  {
    "id": "able", "word": "able", "phonetic": "/ˈeɪbl/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "有能力的；出色的", "examples": [] }
    ]
  },
  {
    "id": "relief", "word": "relief", "phonetic": "/rɪˈliːf/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "减轻；救济；援救", "examples": [] }
    ]
  },
  {
    "id": "earn", "word": "earn", "phonetic": "/ɜːn/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "赚得，挣得；获得", "examples": [] }
    ]
  },
  {
    "id": "repetitive", "word": "repetitive", "phonetic": "/rɪˈpetətɪv/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "重复的，反复的", "examples": [] }
    ]
  },
  {
    "id": "bath", "word": "bath", "phonetic": "/bɑːθ/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "浴，洗澡；浴缸", "examples": [] }
    ]
  },
  {
    "id": "laptop", "word": "laptop", "phonetic": "/ˈlæptɑːp/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "笔记本电脑", "examples": [] }
    ]
  },
  {
    "id": "dictate", "word": "dictate", "phonetic": "/dɪkˈteɪt/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "口授；命令", "examples": [] }
    ]
  },
  {
    "id": "ton", "word": "ton", "phonetic": "/tʌn/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "吨；大量", "examples": [] }
    ]
  },
  {
    "id": "minimum", "word": "minimum", "phonetic": "/ˈmɪnɪməm/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "最小量", "examples": [] },
      { "pos": "adj.", "zh": "最小的", "examples": [] }
    ]
  },
  {
    "id": "lung", "word": "lung", "phonetic": "/lʌŋ/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "肺脏，肺", "examples": [] }
    ]
  },
  {
    "id": "excel", "word": "excel", "phonetic": "/ɪkˈsel/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "擅长，突出；胜过", "examples": [] }
    ]
  },
  {
    "id": "comprehend", "word": "comprehend", "phonetic": "/ˌkɑːmprɪˈhend/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "理解，领会", "examples": [] }
    ]
  },
  {
    "id": "poverty", "word": "poverty", "phonetic": "/ˈpɒvəti/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "贫穷，贫困", "examples": [] }
    ]
  },
  {
    "id": "expend", "word": "expend", "phonetic": "/ɪkˈspend/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "花费，耗费", "examples": [] }
    ]
  },
  {
    "id": "resumption", "word": "resumption", "phonetic": "/rɪˈzʌmpʃn/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "（中断后的）重新开始，恢复", "examples": [] }
    ]
  },
  {
    "id": "boss", "word": "boss", "phonetic": "/bɒs/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "老板，上司", "examples": [] },
      { "pos": "v.", "zh": "指挥", "examples": [] }
    ]
  },
  {
    "id": "exile", "word": "exile", "phonetic": "/ˈeksaɪl/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "流放，流亡；流亡者", "examples": [] },
      { "pos": "v.", "zh": "流放，放逐", "examples": [] }
    ]
  },
  {
    "id": "nutrient", "word": "nutrient", "phonetic": "/ˈnuːtriənt/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "营养物，养分", "examples": [] }
    ]
  },
  {
    "id": "become", "word": "become", "phonetic": "/bɪˈkʌm/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "变成；成为，变得", "examples": [] }
    ]
  },
  {
    "id": "solve", "word": "solve", "phonetic": "/sɒlv/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "解答，解释，解决", "examples": [] }
    ]
  },
  {
    "id": "how", "word": "how", "phonetic": "/haʊ/", "unit": 9,
    "senses": [
      { "pos": "adv.", "zh": "怎么；怎样；多少", "examples": [] }
    ]
  },
  {
    "id": "mainstream", "word": "mainstream", "phonetic": "/ˈmeɪnstriːm/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "主流", "examples": [] },
      { "pos": "adj.", "zh": "主流的", "examples": [] }
    ]
  },
  {
    "id": "radar", "word": "radar", "phonetic": "/ˈreɪdɑː/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "雷达，无线电探测器", "examples": [] }
    ]
  },
  {
    "id": "fax", "word": "fax", "phonetic": "/fæks/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "传真（机）", "examples": [] },
      { "pos": "v.", "zh": "发传真", "examples": [] }
    ]
  },
  {
    "id": "conference", "word": "conference", "phonetic": "/ˈkɒnfərəns/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "会议，讨论会", "examples": [] }
    ]
  },
  {
    "id": "neglect", "word": "neglect", "phonetic": "/nɪˈɡlekt/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "忽视，忽略；疏忽", "examples": [] }
    ]
  },
  {
    "id": "territory", "word": "territory", "phonetic": "/ˈterɪtəri/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "领土，版图；领域", "examples": [] }
    ]
  },
  {
    "id": "accumulate", "word": "accumulate", "phonetic": "/əˈkjuːmjʊleɪt/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "积累；堆积", "examples": [] }
    ]
  },
  {
    "id": "sideways", "word": "sideways", "phonetic": "/ˈsaɪdweɪz/", "unit": 9,
    "senses": [
      { "pos": "adv.", "zh": "斜着，斜向一边地", "examples": [] }
    ]
  },
  {
    "id": "minimal", "word": "minimal", "phonetic": "/ˈmɪnɪməl/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "最小的，极少的", "examples": [] }
    ]
  },
  {
    "id": "director", "word": "director", "phonetic": "/dɪˈrektə/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "指导者；理事；导演", "examples": [] }
    ]
  },
  {
    "id": "clause", "word": "clause", "phonetic": "/klɔːz/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "从句，分句；（法律文件的）条款", "examples": [] }
    ]
  },
  {
    "id": "inspire", "word": "inspire", "phonetic": "/ɪnˈspaɪə/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "鼓舞；给…以灵感", "examples": [] }
    ]
  },
  {
    "id": "sentence", "word": "sentence", "phonetic": "/ˈsentəns/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "判决；句子", "examples": [] },
      { "pos": "v.", "zh": "宣判", "examples": [] }
    ]
  },
  {
    "id": "rub", "word": "rub", "phonetic": "/rʌb/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "摩擦，擦", "examples": [] }
    ]
  },
  {
    "id": "actual", "word": "actual", "phonetic": "/ˈæktjuəl/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "实际的；现行的", "examples": [] }
    ]
  },
  {
    "id": "massive", "word": "massive", "phonetic": "/ˈmæsɪv/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "巨大的，大规模的", "examples": [] }
    ]
  },
  {
    "id": "survey", "word": "survey", "phonetic": "n. /ˈsɜːveɪ/；v. /səˈveɪ/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "调查；测量", "examples": [] },
      { "pos": "v.", "zh": "俯瞰；检查；测量", "examples": [] }
    ]
  },
  {
    "id": "cow", "word": "cow", "phonetic": "/kaʊ/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "母牛，奶牛；母兽", "examples": [] }
    ]
  },
  {
    "id": "enjoy", "word": "enjoy", "phonetic": "/ɪnˈdʒɔɪ/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "享受；欣赏，喜爱", "examples": [] }
    ]
  },
  {
    "id": "salad", "word": "salad", "phonetic": "/ˈsæləd/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "色拉；莴苣，生菜", "examples": [] }
    ]
  },
  {
    "id": "successful", "word": "successful", "phonetic": "/səkˈsesfʊl/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "成功的，结果良好的", "examples": [] }
    ]
  },
  {
    "id": "subway", "word": "subway", "phonetic": "/ˈsʌbweɪ/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "地道；地下铁路", "examples": [] }
    ]
  },
  {
    "id": "vocational", "word": "vocational", "phonetic": "/voʊˈkeɪʃənl/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "职业的，职业技术的", "examples": [] }
    ]
  },
  {
    "id": "enhance", "word": "enhance", "phonetic": "/ɪnˈhæns/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "提高，增强", "examples": [] }
    ]
  },
  {
    "id": "keyboard", "word": "keyboard", "phonetic": "/ˈkiːbɔːd/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "键盘", "examples": [] }
    ]
  },
  {
    "id": "exaggerate", "word": "exaggerate", "phonetic": "/ɪɡˈzædʒəreɪt/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "夸大，夸张", "examples": [] }
    ]
  },
  {
    "id": "chaos", "word": "chaos", "phonetic": "/ˈkeɪɑːs/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "混乱，无秩序", "examples": [] }
    ]
  },
  {
    "id": "notion", "word": "notion", "phonetic": "/ˈnoʊʃn/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "概念，看法，想法", "examples": [] }
    ]
  },
  {
    "id": "erroneous", "word": "erroneous", "phonetic": "/ɪˈroʊniəs/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "错误的", "examples": [] }
    ]
  },
  {
    "id": "willing", "word": "willing", "phonetic": "/ˈwɪlɪŋ/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "愿意的，心甘情愿的", "examples": [] }
    ]
  },
  {
    "id": "okay", "word": "okay", "phonetic": "/ˌəʊˈkeɪ/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "对，好（缩写为 OK）", "examples": [] },
      { "pos": "adv.", "zh": "对，好", "examples": [] }
    ]
  },
  {
    "id": "honey", "word": "honey", "phonetic": "/ˈhʌni/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "蜜，蜂蜜；甜，甜蜜", "examples": [] }
    ]
  },
  {
    "id": "smoke", "word": "smoke", "phonetic": "/sməʊk/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "烟；抽烟", "examples": [] },
      { "pos": "v.", "zh": "冒烟", "examples": [] }
    ]
  },
  {
    "id": "eliminate", "word": "eliminate", "phonetic": "/ɪˈlɪmɪneɪt/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "消灭，消除，排除", "examples": [] }
    ]
  },
  {
    "id": "test", "word": "test", "phonetic": "/test/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "试验；检验", "examples": [] },
      { "pos": "v.", "zh": "试验；检验", "examples": [] }
    ]
  },
  {
    "id": "clarity", "word": "clarity", "phonetic": "/ˈklærəti/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "清楚，清晰", "examples": [] }
    ]
  },
  {
    "id": "kit", "word": "kit", "phonetic": "/kɪt/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "成套工具，成套用品", "examples": [] }
    ]
  },
  {
    "id": "exposure", "word": "exposure", "phonetic": "/ɪksˈpəʊʒə/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "暴露；揭露；曝光", "examples": [] }
    ]
  },
  {
    "id": "bolt", "word": "bolt", "phonetic": "/bəʊlt/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "螺栓；插销", "examples": [] },
      { "pos": "v.", "zh": "闩门", "examples": [] }
    ]
  },
  {
    "id": "petroleum", "word": "petroleum", "phonetic": "/pɪˈtrəʊliəm/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "石油", "examples": [] }
    ]
  },
  {
    "id": "kilometer", "word": "kilometer", "phonetic": "/ˈkɪləmiːtə/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "千米，公里", "examples": [] }
    ]
  },
  {
    "id": "gay", "word": "gay", "phonetic": "/ɡeɪ/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "快乐的；鲜明的", "examples": [] }
    ]
  },
  {
    "id": "repair", "word": "repair", "phonetic": "/rɪˈpeə/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "修理，修补", "examples": [] },
      { "pos": "n.", "zh": "修理，修补", "examples": [] }
    ]
  },
  {
    "id": "whip", "word": "whip", "phonetic": "/wɪp/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "鞭笞；搅打", "examples": [] },
      { "pos": "n.", "zh": "鞭子", "examples": [] }
    ]
  },
  {
    "id": "birth", "word": "birth", "phonetic": "/bɜːθ/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "分娩，出生；出身", "examples": [] }
    ]
  },
  {
    "id": "irony", "word": "irony", "phonetic": "/ˈaɪrəni/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "讽刺；反语", "examples": [] }
    ]
  },
  {
    "id": "back", "word": "back", "phonetic": "/bæk/", "unit": 9,
    "senses": [
      { "pos": "adv.", "zh": "在后；回原处；回", "examples": [] }
    ]
  },
  {
    "id": "explosive", "word": "explosive", "phonetic": "/ɪksˈpləʊsɪv/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "炸药", "examples": [] },
      { "pos": "adj.", "zh": "爆炸的", "examples": [] }
    ]
  },
  {
    "id": "forthcoming", "word": "forthcoming", "phonetic": "/ˌfɔːrθˈkʌmɪŋ/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "即将到来的；乐意提供信息的", "examples": [] }
    ]
  },
  {
    "id": "consolidate", "word": "consolidate", "phonetic": "/kənˈsɑːlɪdeɪt/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "巩固，加强；合并", "examples": [] }
    ]
  },
  {
    "id": "corrupt", "word": "corrupt", "phonetic": "/kəˈrʌpt/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "腐败的，贪污的", "examples": [] },
      { "pos": "v.", "zh": "使腐败，使堕落", "examples": [] }
    ]
  },
  {
    "id": "develop", "word": "develop", "phonetic": "/dɪˈveləp/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "发展；形成；开发", "examples": [] }
    ]
  },
  {
    "id": "tale", "word": "tale", "phonetic": "/teɪl/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "故事，传说", "examples": [] }
    ]
  },
  {
    "id": "patch", "word": "patch", "phonetic": "/pætʃ/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "补丁；碎片", "examples": [] },
      { "pos": "v.", "zh": "补缀", "examples": [] }
    ]
  },
  {
    "id": "perspective", "word": "perspective", "phonetic": "/pəˈspektɪv/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "透视；远景；观点", "examples": [] }
    ]
  },
  {
    "id": "astronomy", "word": "astronomy", "phonetic": "/əˈstrɑːnəmi/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "天文学", "examples": [] }
    ]
  },
  {
    "id": "file", "word": "file", "phonetic": "/faɪl/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "档案", "examples": [] },
      { "pos": "v.", "zh": "把…归档", "examples": [] }
    ]
  },
  {
    "id": "pistol", "word": "pistol", "phonetic": "/ˈpɪstl/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "手枪", "examples": [] }
    ]
  },
  {
    "id": "likewise", "word": "likewise", "phonetic": "/ˈlaɪkˌwaɪz/", "unit": 9,
    "senses": [
      { "pos": "adv.", "zh": "同样地；也，又", "examples": [] }
    ]
  },
  {
    "id": "retire", "word": "retire", "phonetic": "/rɪˈtaɪə/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "退下；引退；就寝", "examples": [] }
    ]
  },
  {
    "id": "receptive", "word": "receptive", "phonetic": "/rɪˈseptɪv/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "愿意接受（新观点等）的", "examples": [] }
    ]
  },
  {
    "id": "podcast", "word": "podcast", "phonetic": "/ˈpɑːdkæst/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "播客", "examples": [] }
    ]
  },
  {
    "id": "ecology", "word": "ecology", "phonetic": "/iˈkɑːlədʒi/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "生态（学）", "examples": [] }
    ]
  },
  {
    "id": "pound", "word": "pound", "phonetic": "/paʊnd/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "磅；英镑", "examples": [] },
      { "pos": "v.", "zh": "捣碎；舂烂；猛击", "examples": [] }
    ]
  },
  {
    "id": "tell", "word": "tell", "phonetic": "/tel/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "讲述；吩咐；辨别", "examples": [] }
    ]
  },
  {
    "id": "quota", "word": "quota", "phonetic": "/ˈkwoʊtə/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "定额，配额，限额", "examples": [] }
    ]
  },
  {
    "id": "representative", "word": "representative", "phonetic": "/ˌreprɪˈzentətɪv/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "代表性的", "examples": [] },
      { "pos": "n.", "zh": "代表", "examples": [] }
    ]
  },
  {
    "id": "skill", "word": "skill", "phonetic": "/skɪl/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "技能，技巧；熟练", "examples": [] }
    ]
  },
  {
    "id": "prominence", "word": "prominence", "phonetic": "/ˈprɑːmɪnəns/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "重要，杰出，著名", "examples": [] }
    ]
  },
  {
    "id": "envelope", "word": "envelope", "phonetic": "/ˈenvɪləʊp/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "信封；封套；封皮", "examples": [] }
    ]
  },
  {
    "id": "my", "word": "my", "phonetic": "/maɪ/", "unit": 9,
    "senses": [
      { "pos": "pron.", "zh": "我的", "examples": [] }
    ]
  },
  {
    "id": "bug", "word": "bug", "phonetic": "/bʌɡ/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "小虫；（程序的）错误", "examples": [] },
      { "pos": "v.", "zh": "烦扰；窃听", "examples": [] }
    ]
  },
  {
    "id": "stabilize", "word": "stabilize", "phonetic": "/ˈsteɪbəlaɪz/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "使稳定，稳固", "examples": [] }
    ]
  },
  {
    "id": "drought", "word": "drought", "phonetic": "/draʊt/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "旱灾，干旱", "examples": [] }
    ]
  },
  {
    "id": "steal", "word": "steal", "phonetic": "/stiːl/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "偷，窃取", "examples": [] }
    ]
  },
  {
    "id": "geography", "word": "geography", "phonetic": "/dʒɪˈɒɡrəfi/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "地理，地理学", "examples": [] }
    ]
  },
  {
    "id": "west", "word": "west", "phonetic": "/west/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "西；西洋", "examples": [] },
      { "pos": "adj.", "zh": "西方的", "examples": [] }
    ]
  },
  {
    "id": "reunification", "word": "reunification", "phonetic": "/ˌriːˌjuːnɪfɪˈkeɪʃn/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "重新统一", "examples": [] }
    ]
  },
  {
    "id": "fiction", "word": "fiction", "phonetic": "/ˈfɪkʃən/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "小说；虚构，杜撰", "examples": [] }
    ]
  },
  {
    "id": "alone", "word": "alone", "phonetic": "/əˈləʊn/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "单独的", "examples": [] },
      { "pos": "adv.", "zh": "单独地", "examples": [] }
    ]
  },
  {
    "id": "variation", "word": "variation", "phonetic": "/ˌveərɪˈeɪʃən/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "变化，变动；变异", "examples": [] }
    ]
  },
  {
    "id": "nest", "word": "nest", "phonetic": "/nest/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "巢，窝，穴", "examples": [] }
    ]
  },
  {
    "id": "each", "word": "each", "phonetic": "/iːtʃ/", "unit": 9,
    "senses": [
      { "pos": "pron.", "zh": "各，各自", "examples": [] },
      { "pos": "adj.", "zh": "各", "examples": [] }
    ]
  },
  {
    "id": "final", "word": "final", "phonetic": "/ˈfaɪnəl/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "最后的；决定性的", "examples": [] }
    ]
  },
  {
    "id": "reputation", "word": "reputation", "phonetic": "/ˌrepjuˈteɪʃən/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "名誉，名声；好名声", "examples": [] }
    ]
  },
  {
    "id": "keen", "word": "keen", "phonetic": "/kiːn/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "热心的；激烈的", "examples": [] }
    ]
  },
  {
    "id": "Wednesday", "word": "Wednesday", "phonetic": "/ˈwenzdeɪ/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "星期三", "examples": [] }
    ]
  },
  {
    "id": "talent", "word": "talent", "phonetic": "/ˈtælənt/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "天才；才能；人才", "examples": [] }
    ]
  },
  {
    "id": "laundry", "word": "laundry", "phonetic": "/ˈlɔːndri/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "洗衣房，洗衣店", "examples": [] }
    ]
  },
  {
    "id": "lift", "word": "lift", "phonetic": "/lɪft/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "提起，提高", "examples": [] },
      { "pos": "n.", "zh": "电梯；搭便车", "examples": [] }
    ]
  },
  {
    "id": "fertilizer", "word": "fertilizer", "phonetic": "/ˈfɜːtɪˌlaɪzə/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "肥料", "examples": [] }
    ]
  },
  {
    "id": "capture", "word": "capture", "phonetic": "/ˈkæptʃə/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "捕获，俘获；夺得", "examples": [] }
    ]
  },
  {
    "id": "decide", "word": "decide", "phonetic": "/dɪˈsaɪd/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "决定，决心；解决", "examples": [] }
    ]
  },
  {
    "id": "presently", "word": "presently", "phonetic": "/ˈprezəntli/", "unit": 9,
    "senses": [
      { "pos": "adv.", "zh": "一会儿；目前", "examples": [] }
    ]
  },
  {
    "id": "warehouse", "word": "warehouse", "phonetic": "/ˈwerhaʊs/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "仓库，货栈", "examples": [] }
    ]
  },
  {
    "id": "coward", "word": "coward", "phonetic": "/ˈkaʊəd/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "懦夫；胆怯者", "examples": [] }
    ]
  },
  {
    "id": "yoga", "word": "yoga", "phonetic": "/ˈjoʊɡə/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "瑜伽", "examples": [] }
    ]
  },
  {
    "id": "otherwise", "word": "otherwise", "phonetic": "/ˈʌðəwaɪz/", "unit": 9,
    "senses": [
      { "pos": "adv.", "zh": "另外；要不然", "examples": [] }
    ]
  },
  {
    "id": "superb", "word": "superb", "phonetic": "/suːˈpɜːrb/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "极好的，一流的", "examples": [] }
    ]
  },
  {
    "id": "curse", "word": "curse", "phonetic": "/kɜːs/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "诅咒，咒骂；天谴", "examples": [] }
    ]
  },
  {
    "id": "proficient", "word": "proficient", "phonetic": "/prəˈfɪʃnt/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "熟练的，精通的", "examples": [] }
    ]
  },
  {
    "id": "berry", "word": "berry", "phonetic": "/ˈberi/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "浆果（如草莓等）", "examples": [] }
    ]
  },
  {
    "id": "condense", "word": "condense", "phonetic": "/kənˈdens/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "压缩，使缩短", "examples": [] }
    ]
  },
  {
    "id": "depress", "word": "depress", "phonetic": "/dɪˈpres/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "使沮丧；按下", "examples": [] }
    ]
  },
  {
    "id": "pole", "word": "pole", "phonetic": "/pəʊl/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "杆，柱", "examples": [] },
      { "pos": "n.", "zh": "极（点），磁极，电极", "examples": [] }
    ]
  },
  {
    "id": "mate", "word": "mate", "phonetic": "/meɪt/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "伙伴，同事；配偶", "examples": [] }
    ]
  },
  {
    "id": "produce", "word": "produce", "phonetic": "/prəˈdjuːs/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "生产；产生；展现", "examples": [] }
    ]
  },
  {
    "id": "cracker", "word": "cracker", "phonetic": "/ˈkrækər/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "薄脆饼干；爆竹", "examples": [] }
    ]
  },
  {
    "id": "straight", "word": "straight", "phonetic": "/streɪt/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "直的；正直的", "examples": [] },
      { "pos": "adv.", "zh": "直", "examples": [] }
    ]
  },
  {
    "id": "early", "word": "early", "phonetic": "/ˈɜːli/", "unit": 9,
    "senses": [
      { "pos": "adv.", "zh": "早", "examples": [] },
      { "pos": "adj.", "zh": "早的，早期的", "examples": [] }
    ]
  },
  {
    "id": "instinct", "word": "instinct", "phonetic": "/ˈɪnstɪŋkt/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "本能；直觉；生性", "examples": [] }
    ]
  },
  {
    "id": "conductor", "word": "conductor", "phonetic": "/kənˈdʌktə/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "售票员；（乐队）指挥", "examples": [] }
    ]
  },
  {
    "id": "wound", "word": "wound", "phonetic": "/wuːnd/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "创伤，伤", "examples": [] },
      { "pos": "v.", "zh": "使受伤", "examples": [] }
    ]
  },
  {
    "id": "contention", "word": "contention", "phonetic": "/kənˈtenʃn/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "争论；观点，论点", "examples": [] }
    ]
  },
  {
    "id": "surname", "word": "surname", "phonetic": "/ˈsɜːneɪm/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "姓", "examples": [] }
    ]
  },
  {
    "id": "tire", "word": "tire", "phonetic": "/ˈtaɪə/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "使疲劳；厌倦", "examples": [] },
      { "pos": "n.", "zh": "轮胎，车胎", "examples": [] }
    ]
  },
  {
    "id": "consumption", "word": "consumption", "phonetic": "/kənˈsʌmpʃən/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "消耗量；消耗", "examples": [] }
    ]
  },
  {
    "id": "restaurant", "word": "restaurant", "phonetic": "/ˈrestərənt/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "餐馆，饭店，菜馆", "examples": [] }
    ]
  },
  {
    "id": "charity", "word": "charity", "phonetic": "/ˈtʃærɪti/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "施舍；慈善事业", "examples": [] }
    ]
  },
  {
    "id": "outwards", "word": "outwards", "phonetic": "/ˈaʊtwədz/", "unit": 9,
    "senses": [
      { "pos": "adv.", "zh": "向外，往海外", "examples": [] }
    ]
  },
  {
    "id": "shirt", "word": "shirt", "phonetic": "/ʃɜːt/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "（男式）衬衫", "examples": [] }
    ]
  },
  {
    "id": "troop", "word": "troop", "phonetic": "/truːp/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "军队；一群，大量", "examples": [] }
    ]
  },
  {
    "id": "actor", "word": "actor", "phonetic": "/ˈæktə/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "男演员；演剧的人", "examples": [] }
    ]
  },
  {
    "id": "below", "word": "below", "phonetic": "/bɪˈləʊ/", "unit": 9,
    "senses": [
      { "pos": "prep.", "zh": "在…下面（以下）", "examples": [] }
    ]
  },
  {
    "id": "pessimistic", "word": "pessimistic", "phonetic": "/ˌpesɪˈmɪstɪk/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "悲观的；厌世的", "examples": [] }
    ]
  },
  {
    "id": "descriptive", "word": "descriptive", "phonetic": "/dɪˈskrɪptɪv/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "描写的，叙述的", "examples": [] }
    ]
  },
  {
    "id": "am", "word": "am", "phonetic": "/æm/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "是（be 的第一人称单数）", "examples": [] }
    ]
  },
  {
    "id": "identity", "word": "identity", "phonetic": "/aɪˈdentəti/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "身份；个性，特征", "examples": [] }
    ]
  },
  {
    "id": "genuine", "word": "genuine", "phonetic": "/ˈdʒenjuɪn/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "真的；真正的", "examples": [] }
    ]
  },
  {
    "id": "invasion", "word": "invasion", "phonetic": "/ɪnˈveɪʒən/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "入侵，侵略；侵犯", "examples": [] }
    ]
  },
  {
    "id": "bystander", "word": "bystander", "phonetic": "/ˈbaɪstændər/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "旁观者", "examples": [] }
    ]
  },
  {
    "id": "weave", "word": "weave", "phonetic": "/wiːv/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "织，编；纺织", "examples": [] }
    ]
  },
  {
    "id": "opposite", "word": "opposite", "phonetic": "/ˈɒpəzɪt/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "对面的", "examples": [] },
      { "pos": "n.", "zh": "对立物", "examples": [] }
    ]
  },
  {
    "id": "aggressive", "word": "aggressive", "phonetic": "/əˈɡresɪv/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "侵略的；好斗的", "examples": [] }
    ]
  },
  {
    "id": "shallow", "word": "shallow", "phonetic": "/ˈʃæləʊ/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "浅的；浅薄的", "examples": [] }
    ]
  },
  {
    "id": "shoe", "word": "shoe", "phonetic": "/ʃuː/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "鞋", "examples": [] }
    ]
  },
  {
    "id": "expenditure", "word": "expenditure", "phonetic": "/ɪkˈspendɪtʃər/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "花费，支出", "examples": [] }
    ]
  },
  {
    "id": "front", "word": "front", "phonetic": "/frʌnt/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "前面的", "examples": [] },
      { "pos": "n.", "zh": "前部", "examples": [] }
    ]
  },
  {
    "id": "nature", "word": "nature", "phonetic": "/ˈneɪtʃə/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "大自然；本性；性质", "examples": [] }
    ]
  },
  {
    "id": "tuition", "word": "tuition", "phonetic": "/tjuːˈɪʃən/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "教，教诲；学费", "examples": [] }
    ]
  },
  {
    "id": "now", "word": "now", "phonetic": "/naʊ/", "unit": 9,
    "senses": [
      { "pos": "adv.", "zh": "现在；立刻；于是", "examples": [] }
    ]
  },
  {
    "id": "subjective", "word": "subjective", "phonetic": "/səbˈdʒektɪv/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "主观的", "examples": [] }
    ]
  },
  {
    "id": "address", "word": "address", "phonetic": "/əˈdres/", "unit": 9,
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
    "id": "cook", "word": "cook", "phonetic": "/kʊk/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "烹调，煮；烧菜", "examples": [] },
      { "pos": "n.", "zh": "厨师", "examples": [] }
    ]
  },
  {
    "id": "they", "word": "they", "phonetic": "/ðeɪ/", "unit": 9,
    "senses": [
      { "pos": "pron.", "zh": "（主格）他（她）们", "examples": [] }
    ]
  },
  {
    "id": "diligence", "word": "diligence", "phonetic": "/ˈdɪlɪdʒəns/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "勤奋，用功", "examples": [] }
    ]
  },
  {
    "id": "derive", "word": "derive", "phonetic": "/dɪˈraɪv/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "取得；起源", "examples": [] }
    ]
  },
  {
    "id": "float", "word": "float", "phonetic": "/fləʊt/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "漂浮；使漂浮", "examples": [] }
    ]
  },
  {
    "id": "grade", "word": "grade", "phonetic": "/ɡreɪd/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "给…分等级", "examples": [] },
      { "pos": "n.", "zh": "等级；成绩；年级", "examples": [] }
    ]
  },
  {
    "id": "transfer", "word": "transfer", "phonetic": "/trænsˈfɜː/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "转移；调动", "examples": [] }
    ]
  },
  {
    "id": "conjunction", "word": "conjunction", "phonetic": "/kənˈdʒʌŋkʃən/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "接合，连接（词）", "examples": [] }
    ]
  },
  {
    "id": "dive", "word": "dive", "phonetic": "/daɪv/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "跳水；潜水；俯冲", "examples": [] }
    ]
  },
  {
    "id": "empty", "word": "empty", "phonetic": "/ˈempti/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "空的；空洞的", "examples": [] }
    ]
  },
  {
    "id": "quality", "word": "quality", "phonetic": "/ˈkwɒlɪti/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "质量；品质，特性", "examples": [] }
    ]
  },
  {
    "id": "act", "word": "act", "phonetic": "/ækt/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "行动；见效", "examples": [] },
      { "pos": "n.", "zh": "行为；（戏剧的）一幕；法案", "examples": [] }
    ]
  },
  {
    "id": "leaf", "word": "leaf", "phonetic": "/liːf/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "叶，叶子", "examples": [] }
    ]
  },
  {
    "id": "retreat", "word": "retreat", "phonetic": "/rɪˈtriːt/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "（被迫）退却，后退", "examples": [] }
    ]
  },
  {
    "id": "clumsy", "word": "clumsy", "phonetic": "/ˈklʌmzi/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "笨拙的；愚笨的", "examples": [] }
    ]
  },
  {
    "id": "jog", "word": "jog", "phonetic": "/dʒɑːɡ/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "慢跑", "examples": [] },
      { "pos": "n.", "zh": "慢跑", "examples": [] }
    ]
  },
  {
    "id": "cattle", "word": "cattle", "phonetic": "/ˈkætl/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "牛；牲口，家畜", "examples": [] }
    ]
  },
  {
    "id": "several", "word": "several", "phonetic": "/ˈsevərəl/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "几个，数个", "examples": [] }
    ]
  },
  {
    "id": "matter", "word": "matter", "phonetic": "/ˈmætə/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "事情；物质；问题，麻烦", "examples": [] },
      { "pos": "v.", "zh": "要紧", "examples": [] }
    ]
  },
  {
    "id": "recall", "word": "recall", "phonetic": "/rɪˈkɔːl/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "回想；叫回；收回", "examples": [] }
    ]
  },
  {
    "id": "glass", "word": "glass", "phonetic": "/ɡlɑːs/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "玻璃；玻璃杯", "examples": [] }
    ]
  },
  {
    "id": "necessary", "word": "necessary", "phonetic": "/ˈnesəseri/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "必要的；必然的", "examples": [] }
    ]
  },
  {
    "id": "rise", "word": "rise", "phonetic": "/raɪz/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "起立；升起；上涨", "examples": [] }
    ]
  },
  {
    "id": "tin", "word": "tin", "phonetic": "/tɪn/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "锡；罐头", "examples": [] }
    ]
  },
  {
    "id": "sensor", "word": "sensor", "phonetic": "/ˈsensər/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "传感器", "examples": [] }
    ]
  },
  {
    "id": "rate", "word": "rate", "phonetic": "/reɪt/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "比率；速度；价格", "examples": [] }
    ]
  },
  {
    "id": "academy", "word": "academy", "phonetic": "/əˈkædəmi/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "私立中学；专科院校", "examples": [] }
    ]
  },
  {
    "id": "undergo", "word": "undergo", "phonetic": "/ˌʌndəˈɡəʊ/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "经历，经受，忍受", "examples": [] }
    ]
  },
  {
    "id": "player", "word": "player", "phonetic": "/ˈpleɪə/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "游戏的人；比赛者；运动员；播放器", "examples": [] }
    ]
  },
  {
    "id": "ambitious", "word": "ambitious", "phonetic": "/æmˈbɪʃəs/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "有抱负的，雄心勃勃的", "examples": [] }
    ]
  },
  {
    "id": "website", "word": "website", "phonetic": "/ˈwebsaɪt/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "网站", "examples": [] }
    ]
  },
  {
    "id": "convenience", "word": "convenience", "phonetic": "/kənˈviːnjəns/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "便利，方便；厕所", "examples": [] }
    ]
  },
  {
    "id": "which", "word": "which", "phonetic": "/wɪtʃ/", "unit": 9,
    "senses": [
      { "pos": "pron.", "zh": "哪一个", "examples": [] },
      { "pos": "adj.", "zh": "哪一个", "examples": [] }
    ]
  },
  // ==================== List 10 ====================
  {
    "id": "agency", "word": "agency", "phonetic": "/ˈeɪdʒənsi/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "经办；代理；代理处", "examples": [] }
    ]
  },
  {
    "id": "vast", "word": "vast", "phonetic": "/vɑːst/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "巨大的；大量的", "examples": [] }
    ]
  },
  {
    "id": "potential", "word": "potential", "phonetic": "/pəˈtenʃəl/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "潜在的", "examples": [] },
      { "pos": "n.", "zh": "潜力", "examples": [] }
    ]
  },
  {
    "id": "appoint", "word": "appoint", "phonetic": "/əˈpɔɪnt/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "任命，委任；约定", "examples": [] }
    ]
  },
  {
    "id": "wish", "word": "wish", "phonetic": "/wɪʃ/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "祝；想要", "examples": [] },
      { "pos": "n.", "zh": "希望", "examples": [] }
    ]
  },
  {
    "id": "pillar", "word": "pillar", "phonetic": "/ˈpɪlə/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "柱，柱子；栋梁", "examples": [] }
    ]
  },
  {
    "id": "firm", "word": "firm", "phonetic": "/fɜːm/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "商行，商号，公司", "examples": [] },
      { "pos": "adj.", "zh": "坚固的；坚定的", "examples": [] }
    ]
  },
  {
    "id": "depart", "word": "depart", "phonetic": "/dɪˈpɑːt/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "离开，起程；出发", "examples": [] }
    ]
  },
  {
    "id": "goat", "word": "goat", "phonetic": "/ɡəʊt/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "山羊", "examples": [] }
    ]
  },
  {
    "id": "house", "word": "house", "phonetic": "/haʊs/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "房屋，住宅；商号", "examples": [] }
    ]
  },
  {
    "id": "solemn", "word": "solemn", "phonetic": "/ˈsɒləm/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "庄严的；隆重的", "examples": [] }
    ]
  },
  {
    "id": "those", "word": "those", "phonetic": "/ðəʊz/", "unit": 10,
    "senses": [
      { "pos": "pron.", "zh": "那些", "examples": [] }
    ]
  },
  {
    "id": "village", "word": "village", "phonetic": "/ˈvɪlɪdʒ/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "乡村，村庄", "examples": [] }
    ]
  },
  {
    "id": "cable", "word": "cable", "phonetic": "/ˈkeɪbl/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "缆，索；电缆；电报", "examples": [] }
    ]
  },
  {
    "id": "contempt", "word": "contempt", "phonetic": "/kənˈtempt/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "轻蔑；藐视；受辱", "examples": [] }
    ]
  },
  {
    "id": "list", "word": "list", "phonetic": "/lɪst/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "表，目录；列举", "examples": [] }
    ]
  },
  {
    "id": "soccer", "word": "soccer", "phonetic": "/ˈsɒkə/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "英式足球", "examples": [] }
    ]
  },
  {
    "id": "inquisitive", "word": "inquisitive", "phonetic": "/ɪnˈkwɪzətɪv/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "好奇的，爱打听的", "examples": [] }
    ]
  },
  {
    "id": "usage", "word": "usage", "phonetic": "/ˈjuːsɪdʒ/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "使用，对待；惯用法", "examples": [] }
    ]
  },
  {
    "id": "appeal", "word": "appeal", "phonetic": "/əˈpiːl/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "呼吁；申述", "examples": [] },
      { "pos": "n.", "zh": "呼吁；申述", "examples": [] }
    ]
  },
  {
    "id": "likely", "word": "likely", "phonetic": "/ˈlaɪkli/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "可能的", "examples": [] },
      { "pos": "adv.", "zh": "很可能", "examples": [] }
    ]
  },
  {
    "id": "repetition", "word": "repetition", "phonetic": "/ˌrepɪˈtɪʃən/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "重复，反复", "examples": [] }
    ]
  },
  {
    "id": "me", "word": "me", "phonetic": "/miː/", "unit": 10,
    "senses": [
      { "pos": "pron.", "zh": "（宾格）我", "examples": [] }
    ]
  },
  {
    "id": "religious", "word": "religious", "phonetic": "/rɪˈlɪdʒəs/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "宗教的；虔诚的", "examples": [] }
    ]
  },
  {
    "id": "rouse", "word": "rouse", "phonetic": "/raʊz/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "唤醒，唤起；惊起", "examples": [] }
    ]
  },
  {
    "id": "wake", "word": "wake", "phonetic": "/weɪk/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "醒，醒来；唤醒", "examples": [] }
    ]
  },
  {
    "id": "security", "word": "security", "phonetic": "/sɪˈkjʊərɪti/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "安全，安全感", "examples": [] }
    ]
  },
  {
    "id": "insight", "word": "insight", "phonetic": "/ˈɪnsaɪt/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "洞察力；深刻见解", "examples": [] }
    ]
  },
  {
    "id": "queen", "word": "queen", "phonetic": "/kwiːn/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "王后；女王", "examples": [] }
    ]
  },
  {
    "id": "service", "word": "service", "phonetic": "/ˈsɜːvɪs/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "服务；行政部门", "examples": [] }
    ]
  },
  {
    "id": "swell", "word": "swell", "phonetic": "/swel/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "膨胀；隆起；增长", "examples": [] }
    ]
  },
  {
    "id": "bicycle", "word": "bicycle", "phonetic": "/ˈbaɪsɪkl/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "自行车，脚踏车", "examples": [] }
    ]
  },
  {
    "id": "while", "word": "while", "phonetic": "/waɪl/", "unit": 10,
    "senses": [
      { "pos": "conj.", "zh": "当…的时候；而；虽然", "examples": [] },
      { "pos": "n.", "zh": "一会儿", "examples": [] }
    ]
  },
  {
    "id": "muscle", "word": "muscle", "phonetic": "/ˈmʌsl/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "肌肉，肌；体力", "examples": [] }
    ]
  },
  {
    "id": "policy", "word": "policy", "phonetic": "/ˈpɒlɪsi/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "政策，方针", "examples": [] }
    ]
  },
  {
    "id": "reflection", "word": "reflection", "phonetic": "/rɪˈflekʃən/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "反射；映象；反映", "examples": [] }
    ]
  },
  {
    "id": "alike", "word": "alike", "phonetic": "/əˈlaɪk/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "同样的，相同的", "examples": [] }
    ]
  },
  {
    "id": "discount", "word": "discount", "phonetic": "/ˈdɪskaʊnt/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "折扣", "examples": [] },
      { "pos": "v.", "zh": "打折；低估，不重视", "examples": [] }
    ]
  },
  {
    "id": "necessity", "word": "necessity", "phonetic": "/nɪˈsesɪti/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "必要性；必然性", "examples": [] }
    ]
  },
  {
    "id": "dragon", "word": "dragon", "phonetic": "/ˈdræɡən/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "龙；凶暴的人", "examples": [] }
    ]
  },
  {
    "id": "praise", "word": "praise", "phonetic": "/preɪz/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "赞扬，赞美", "examples": [] },
      { "pos": "v.", "zh": "赞扬", "examples": [] }
    ]
  },
  {
    "id": "thunder", "word": "thunder", "phonetic": "/ˈθʌndə/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "雷", "examples": [] },
      { "pos": "v.", "zh": "打雷；吼出", "examples": [] }
    ]
  },
  {
    "id": "acid", "word": "acid", "phonetic": "/ˈæsɪd/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "酸", "examples": [] },
      { "pos": "adj.", "zh": "酸的，酸性的", "examples": [] }
    ]
  },
  {
    "id": "consequent", "word": "consequent", "phonetic": "/ˈkɑːnsɪkwənt/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "随之发生的，因此而来的", "examples": [] }
    ]
  },
  {
    "id": "quiz", "word": "quiz", "phonetic": "/kwɪz/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "小型考试，测验", "examples": [] }
    ]
  },
  {
    "id": "perhaps", "word": "perhaps", "phonetic": "/pəˈhæps/", "unit": 10,
    "senses": [
      { "pos": "adv.", "zh": "也许，可能，多半", "examples": [] }
    ]
  },
  {
    "id": "plan", "word": "plan", "phonetic": "/plæn/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "计划，打算", "examples": [] },
      { "pos": "v.", "zh": "计划，打算", "examples": [] }
    ]
  },
  {
    "id": "hand", "word": "hand", "phonetic": "/hænd/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "手；人手；指针", "examples": [] }
    ]
  },
  {
    "id": "consideration", "word": "consideration", "phonetic": "/kənsɪdəˈreɪʃən/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "考虑，思考；体贴", "examples": [] }
    ]
  },
  {
    "id": "pleasant", "word": "pleasant", "phonetic": "/ˈplezənt/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "令人愉快的，舒适的", "examples": [] }
    ]
  },
  {
    "id": "shave", "word": "shave", "phonetic": "/ʃeɪv/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "剃，刮；修面", "examples": [] }
    ]
  },
  {
    "id": "premier", "word": "premier", "phonetic": "/ˈpremiə/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "总理，首相", "examples": [] }
    ]
  },
  {
    "id": "room", "word": "room", "phonetic": "/ruːm/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "房间；地位；余地", "examples": [] }
    ]
  },
  {
    "id": "skyline", "word": "skyline", "phonetic": "/ˈskaɪlaɪn/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "天际线，（天空映衬下的）建筑物轮廓", "examples": [] }
    ]
  },
  {
    "id": "mood", "word": "mood", "phonetic": "/muːd/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "心情，情绪；语气", "examples": [] }
    ]
  },
  {
    "id": "ban", "word": "ban", "phonetic": "/bæn/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "禁止，取缔", "examples": [] },
      { "pos": "n.", "zh": "禁令", "examples": [] }
    ]
  },
  {
    "id": "roller", "word": "roller", "phonetic": "/ˈrəʊlə/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "滚柱，滚筒，滚轴", "examples": [] }
    ]
  },
  {
    "id": "message", "word": "message", "phonetic": "/ˈmesɪdʒ/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "信息，消息；启示", "examples": [] }
    ]
  },
  {
    "id": "version", "word": "version", "phonetic": "/ˈvɜːʃən/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "译文；说法；改写本", "examples": [] }
    ]
  },
  {
    "id": "fluid", "word": "fluid", "phonetic": "/ˈfluːɪd/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "流体，液体", "examples": [] }
    ]
  },
  {
    "id": "retell", "word": "retell", "phonetic": "/ˌriːˈtel/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "再讲，重述，复述", "examples": [] }
    ]
  },
  {
    "id": "mostly", "word": "mostly", "phonetic": "/ˈməʊstli/", "unit": 10,
    "senses": [
      { "pos": "adv.", "zh": "主要地，大部分", "examples": [] }
    ]
  },
  {
    "id": "box", "word": "box", "phonetic": "/bɒks/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "箱，盒；包厢", "examples": [] },
      { "pos": "v.", "zh": "拳击，打拳", "examples": [] }
    ]
  },
  {
    "id": "society", "word": "society", "phonetic": "/səˈsaɪəti/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "社会；团体；社交界", "examples": [] }
    ]
  },
  {
    "id": "six", "word": "six", "phonetic": "/sɪks/", "unit": 10,
    "senses": [
      { "pos": "num.", "zh": "六，六个", "examples": [] }
    ]
  },
  {
    "id": "hotel", "word": "hotel", "phonetic": "/həʊˈtel/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "旅馆", "examples": [] }
    ]
  },
  {
    "id": "mistress", "word": "mistress", "phonetic": "/ˈmɪstrɪs/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "女主人；夫人", "examples": [] }
    ]
  },
  {
    "id": "shell", "word": "shell", "phonetic": "/ʃel/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "壳；贝壳；炮弹", "examples": [] }
    ]
  },
  {
    "id": "silk", "word": "silk", "phonetic": "/sɪlk/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "蚕丝，丝，丝织品", "examples": [] }
    ]
  },
  {
    "id": "abuse", "word": "abuse", "phonetic": "v. /əˈbjuːz/；n. /əˈbjuːs/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "滥用；虐待", "examples": [] },
      { "pos": "n.", "zh": "滥用；虐待", "examples": [] }
    ]
  },
  {
    "id": "fame", "word": "fame", "phonetic": "/feɪm/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "名声，名望", "examples": [] }
    ]
  },
  {
    "id": "clothe", "word": "clothe", "phonetic": "/kləʊð/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "给…穿衣服", "examples": [] }
    ]
  },
  {
    "id": "island", "word": "island", "phonetic": "/ˈaɪlənd/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "岛，岛屿", "examples": [] }
    ]
  },
  {
    "id": "abandon", "word": "abandon", "phonetic": "/əˈbændən/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "放弃；抛弃", "examples": [
        { "en": "They had to abandon the car in the heavy snow.", "zh": "他们不得不把车丢弃在大雪里。", "hl": "abandon" },
        { "en": "She abandoned her plan to study abroad last year.", "zh": "她去年放弃了出国留学的计划。", "hl": "abandoned" }
      ] }
    ]
  },
  {
    "id": "dessert", "word": "dessert", "phonetic": "/dɪˈzɜːrt/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "（餐后）甜点", "examples": [] }
    ]
  },
  {
    "id": "manager", "word": "manager", "phonetic": "/ˈmænɪdʒə/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "经理，管理人", "examples": [] }
    ]
  },
  {
    "id": "according to", "word": "according to", "phonetic": "/əˈkɔːrdɪŋ tə/", "unit": 10,
    "senses": [
      { "pos": "prep.", "zh": "根据，按照", "examples": [] }
    ]
  },
  {
    "id": "elsewhere", "word": "elsewhere", "phonetic": "/ˌelsˈweə/", "unit": 10,
    "senses": [
      { "pos": "adv.", "zh": "在别处，向别处", "examples": [] }
    ]
  },
  {
    "id": "acquaint", "word": "acquaint", "phonetic": "/əˈkweɪnt/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "使熟悉，使认识", "examples": [] }
    ]
  },
  {
    "id": "ink", "word": "ink", "phonetic": "/ɪŋk/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "墨水，油墨", "examples": [] }
    ]
  },
  {
    "id": "Thursday", "word": "Thursday", "phonetic": "/ˈθɜːzdeɪ/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "星期四", "examples": [] }
    ]
  },
  {
    "id": "joint", "word": "joint", "phonetic": "/dʒɔɪnt/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "接头，接缝；关节", "examples": [] }
    ]
  },
  {
    "id": "shit", "word": "shit", "phonetic": "/ʃɪt/", "unit": 10,
    "senses": [
      { "pos": "int.", "zh": "（粗话）该死，糟了", "examples": [] },
      { "pos": "n.", "zh": "（粗话）屎；废话", "examples": [] }
    ]
  },
  {
    "id": "penalty", "word": "penalty", "phonetic": "/ˈpenəlti/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "处罚，罚款；点球", "examples": [] }
    ]
  },
  {
    "id": "exert", "word": "exert", "phonetic": "/ɪɡˈzɜːt/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "尽（力），运用", "examples": [] }
    ]
  },
  {
    "id": "tangible", "word": "tangible", "phonetic": "/ˈtændʒəbl/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "有形的，可触摸的；明确的", "examples": [] }
    ]
  },
  {
    "id": "customer", "word": "customer", "phonetic": "/ˈkʌstəmə/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "顾客，主顾", "examples": [] }
    ]
  },
  {
    "id": "barrier", "word": "barrier", "phonetic": "/ˈbæriə/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "栅栏，屏障；障碍", "examples": [] }
    ]
  },
  {
    "id": "hardly", "word": "hardly", "phonetic": "/ˈhɑːdli/", "unit": 10,
    "senses": [
      { "pos": "adv.", "zh": "几乎不，简直不", "examples": [] }
    ]
  },
  {
    "id": "process", "word": "process", "phonetic": "/ˈprəʊses/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "过程；工序", "examples": [] },
      { "pos": "v.", "zh": "加工", "examples": [] }
    ]
  },
  {
    "id": "characterize", "word": "characterize", "phonetic": "/ˈkærəktəraɪz/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "是…的特征；描述…的特性", "examples": [] }
    ]
  },
  {
    "id": "worse", "word": "worse", "phonetic": "/wɜːs/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "更坏的", "examples": [] },
      { "pos": "adv.", "zh": "更坏", "examples": [] }
    ]
  },
  {
    "id": "capacity", "word": "capacity", "phonetic": "/kəˈpæsɪti/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "容量；能力；能量", "examples": [] }
    ]
  },
  {
    "id": "haunt", "word": "haunt", "phonetic": "/hɔːnt/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "（鬼魂）常出没于；萦绕心头", "examples": [] }
    ]
  },
  {
    "id": "shore", "word": "shore", "phonetic": "/ʃɔː/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "滨，岸", "examples": [] }
    ]
  },
  {
    "id": "digit", "word": "digit", "phonetic": "/ˈdɪdʒɪt/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "（0 到 9 的）数字；手指，脚趾", "examples": [] }
    ]
  },
  {
    "id": "equivalent", "word": "equivalent", "phonetic": "/ɪˈkwɪvələnt/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "相等的；等量的", "examples": [] }
    ]
  },
  {
    "id": "canal", "word": "canal", "phonetic": "/kəˈnæl/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "运河；沟渠；管", "examples": [] }
    ]
  },
  {
    "id": "cardboard", "word": "cardboard", "phonetic": "/ˈkɑːrdbɔːrd/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "硬纸板", "examples": [] }
    ]
  },
  {
    "id": "liter", "word": "liter", "phonetic": "/ˈliːtə/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "升（容量单位）", "examples": [] }
    ]
  },
  {
    "id": "sheep", "word": "sheep", "phonetic": "/ʃiːp/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "羊，绵羊", "examples": [] }
    ]
  },
  {
    "id": "prominent", "word": "prominent", "phonetic": "/ˈprɒmɪnənt/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "突出的；重要的，著名的", "examples": [] }
    ]
  },
  {
    "id": "moderate", "word": "moderate", "phonetic": "/ˈmɒdərɪt/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "温和的；有节制的", "examples": [] }
    ]
  },
  {
    "id": "depth", "word": "depth", "phonetic": "/depθ/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "深度；深厚；深处", "examples": [] }
    ]
  },
  {
    "id": "around", "word": "around", "phonetic": "/əˈraʊnd/", "unit": 10,
    "senses": [
      { "pos": "prep.", "zh": "在…周围", "examples": [] },
      { "pos": "adv.", "zh": "到处；大约", "examples": [] }
    ]
  },
  {
    "id": "system", "word": "system", "phonetic": "/ˈsɪstəm/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "系统，体系；制度", "examples": [] }
    ]
  },
  {
    "id": "many", "word": "many", "phonetic": "/ˈmeni/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "许多的", "examples": [] },
      { "pos": "pron.", "zh": "许多人", "examples": [] }
    ]
  },
  {
    "id": "primitive", "word": "primitive", "phonetic": "/ˈprɪmɪtɪv/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "原始的；粗糙的", "examples": [] }
    ]
  },
  {
    "id": "fulfill", "word": "fulfill", "phonetic": "/fʊlˈfɪl/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "履行；满足；完成", "examples": [] }
    ]
  },
  {
    "id": "living room", "word": "living room", "phonetic": "/ˈlɪvɪŋ ruːm/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "客厅，起居室", "examples": [] }
    ]
  },
  {
    "id": "research", "word": "research", "phonetic": "/rɪˈsɜːtʃ/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "调查，探究", "examples": [] },
      { "pos": "v.", "zh": "调查，探究", "examples": [] }
    ]
  },
  {
    "id": "controversy", "word": "controversy", "phonetic": "/ˈkɑːntrəvɜːrsi/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "争论，争议", "examples": [] }
    ]
  },
  {
    "id": "sandwich", "word": "sandwich", "phonetic": "/ˈsænwɪdʒ/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "三明治", "examples": [] },
      { "pos": "v.", "zh": "夹入", "examples": [] }
    ]
  },
  {
    "id": "know", "word": "know", "phonetic": "/nəʊ/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "知道；认识；通晓", "examples": [] }
    ]
  },
  {
    "id": "factual", "word": "factual", "phonetic": "/ˈfæktʃuəl/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "事实的，真实的", "examples": [] }
    ]
  },
  {
    "id": "either", "word": "either", "phonetic": "/ˈaɪðə/", "unit": 10,
    "senses": [
      { "pos": "pron.", "zh": "（两者）任何一个", "examples": [] },
      { "pos": "adv.", "zh": "也（不）", "examples": [] }
    ]
  },
  {
    "id": "pregnant", "word": "pregnant", "phonetic": "/ˈpreɡnənt/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "怀孕的", "examples": [] }
    ]
  },
  {
    "id": "aircraft", "word": "aircraft", "phonetic": "/ˈeəkrɑːft/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "飞机，飞行器", "examples": [] }
    ]
  },
  {
    "id": "theft", "word": "theft", "phonetic": "/θeft/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "偷窃，盗窃", "examples": [] }
    ]
  },
  {
    "id": "dine", "word": "dine", "phonetic": "/daɪn/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "吃饭，进餐", "examples": [] }
    ]
  },
  {
    "id": "audience", "word": "audience", "phonetic": "/ˈɔːdjəns/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "听众，观众，读者", "examples": [] }
    ]
  },
  {
    "id": "slavery", "word": "slavery", "phonetic": "/ˈsleɪvəri/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "奴隶制度；苦役", "examples": [] }
    ]
  },
  {
    "id": "costume", "word": "costume", "phonetic": "/ˈkɑːstuːm/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "服装；戏服", "examples": [] }
    ]
  },
  {
    "id": "elevator", "word": "elevator", "phonetic": "/ˈelɪveɪtə/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "电梯；升降机", "examples": [] }
    ]
  },
  {
    "id": "habit", "word": "habit", "phonetic": "/ˈhæbɪt/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "习惯；习性", "examples": [] }
    ]
  },
  {
    "id": "pie", "word": "pie", "phonetic": "/paɪ/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "（西点）馅饼", "examples": [] }
    ]
  },
  {
    "id": "admit", "word": "admit", "phonetic": "/ədˈmɪt/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "承认；准许…进入", "examples": [] }
    ]
  },
  {
    "id": "compelling", "word": "compelling", "phonetic": "/kəmˈpelɪŋ/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "令人信服的；非常吸引人的", "examples": [] }
    ]
  },
  {
    "id": "dangerous", "word": "dangerous", "phonetic": "/ˈdeɪndʒrəs/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "危险的，不安全的", "examples": [] }
    ]
  },
  {
    "id": "rubbish", "word": "rubbish", "phonetic": "/ˈrʌbɪʃ/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "垃圾，废物；废话", "examples": [] }
    ]
  },
  {
    "id": "experience", "word": "experience", "phonetic": "/ɪksˈpɪəriəns/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "经验，感受；经历", "examples": [] }
    ]
  },
  {
    "id": "tender", "word": "tender", "phonetic": "/ˈtendə/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "嫩的；脆弱的", "examples": [] }
    ]
  },
  {
    "id": "simplify", "word": "simplify", "phonetic": "/ˈsɪmplɪfaɪ/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "简化，使单纯", "examples": [] }
    ]
  },
  {
    "id": "contain", "word": "contain", "phonetic": "/kənˈteɪn/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "包含，容纳；等于", "examples": [] }
    ]
  },
  {
    "id": "domestic", "word": "domestic", "phonetic": "/dəˈmestɪk/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "本国的；家庭的", "examples": [] }
    ]
  },
  {
    "id": "mount", "word": "mount", "phonetic": "/maʊnt/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "登上，爬上", "examples": [] },
      { "pos": "n.", "zh": "…山", "examples": [] }
    ]
  },
  {
    "id": "sing", "word": "sing", "phonetic": "/sɪŋ/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "唱，演唱", "examples": [] }
    ]
  },
  {
    "id": "suppose", "word": "suppose", "phonetic": "/səˈpəʊz/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "猜想；假定；让", "examples": [] }
    ]
  },
  {
    "id": "glance", "word": "glance", "phonetic": "/ɡlɑːns/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "看一下", "examples": [] },
      { "pos": "n.", "zh": "一瞥", "examples": [] }
    ]
  },
  {
    "id": "naughty", "word": "naughty", "phonetic": "/ˈnɔːti/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "顽皮的，淘气的", "examples": [] }
    ]
  },
  {
    "id": "request", "word": "request", "phonetic": "/rɪˈkwest/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "请求，要求", "examples": [] },
      { "pos": "v.", "zh": "请求，要求", "examples": [] }
    ]
  },
  {
    "id": "label", "word": "label", "phonetic": "/ˈleɪbl/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "标签；标记，符号", "examples": [] }
    ]
  },
  {
    "id": "electric", "word": "electric", "phonetic": "/ɪˈlektrɪk/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "电的，电动的", "examples": [] }
    ]
  },
  {
    "id": "sweat", "word": "sweat", "phonetic": "/swet/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "汗", "examples": [] },
      { "pos": "v.", "zh": "出汗", "examples": [] }
    ]
  },
  {
    "id": "episode", "word": "episode", "phonetic": "/ˈepɪsoʊd/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "（电视剧的）一集；（一段）经历", "examples": [] }
    ]
  },
  {
    "id": "prior", "word": "prior", "phonetic": "/ˈpraɪə/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "在先的；优先的", "examples": [] }
    ]
  },
  {
    "id": "secret", "word": "secret", "phonetic": "/ˈsiːkrɪt/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "秘密的；隐蔽的", "examples": [] }
    ]
  },
  {
    "id": "know-how", "word": "know-how", "phonetic": "/ˈnoʊ haʊ/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "专门技能，实际经验", "examples": [] }
    ]
  },
  {
    "id": "buddy", "word": "buddy", "phonetic": "/ˈbʌdi/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "好朋友，伙伴", "examples": [] }
    ]
  },
  {
    "id": "horror", "word": "horror", "phonetic": "/ˈhɒrə/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "恐怖；战栗；憎恶", "examples": [] }
    ]
  },
  {
    "id": "soap", "word": "soap", "phonetic": "/səʊp/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "肥皂", "examples": [] }
    ]
  },
  {
    "id": "airplane", "word": "airplane", "phonetic": "/ˈeəˌpleɪn/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "飞机", "examples": [] }
    ]
  },
  {
    "id": "intake", "word": "intake", "phonetic": "/ˈɪnteɪk/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "摄入（量）；（一批）新成员", "examples": [] }
    ]
  },
  {
    "id": "minister", "word": "minister", "phonetic": "/ˈmɪnɪstə/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "部长，大臣；公使", "examples": [] }
    ]
  },
  {
    "id": "dairy", "word": "dairy", "phonetic": "/ˈdeəri/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "牛奶场；乳制品", "examples": [] }
    ]
  },
  {
    "id": "summit", "word": "summit", "phonetic": "/ˈsʌmɪt/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "山顶，顶点；峰会", "examples": [] }
    ]
  },
  {
    "id": "well-off", "word": "well-off", "phonetic": "/ˌwel ˈɔːf/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "富裕的，有钱的", "examples": [] }
    ]
  },
  {
    "id": "liberate", "word": "liberate", "phonetic": "/ˈlɪbəreɪt/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "解放；释放", "examples": [] }
    ]
  },
  {
    "id": "nursery", "word": "nursery", "phonetic": "/ˈnɜːsəri/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "托儿所；苗圃", "examples": [] }
    ]
  },
  {
    "id": "net", "word": "net", "phonetic": "/net/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "网，网状物；通信网", "examples": [] }
    ]
  },
  {
    "id": "today", "word": "today", "phonetic": "/təˈdeɪ/", "unit": 10,
    "senses": [
      { "pos": "adv.", "zh": "在今天；现在", "examples": [] }
    ]
  },
  {
    "id": "yesterday", "word": "yesterday", "phonetic": "/ˈjestədi/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "昨天，昨日", "examples": [] },
      { "pos": "adv.", "zh": "昨天，昨日", "examples": [] }
    ]
  },
  {
    "id": "herself", "word": "herself", "phonetic": "/hɜːˈself/", "unit": 10,
    "senses": [
      { "pos": "pron.", "zh": "她自己；她亲自", "examples": [] }
    ]
  },
  {
    "id": "input", "word": "input", "phonetic": "/ˈɪnpʊt/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "输入；投入的资金", "examples": [] }
    ]
  },
  {
    "id": "bench", "word": "bench", "phonetic": "/bentʃ/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "长凳，条凳；工作台", "examples": [] }
    ]
  },
  {
    "id": "compensation", "word": "compensation", "phonetic": "/ˌkɑːmpenˈseɪʃn/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "补偿，赔偿（金）", "examples": [] }
    ]
  },
  {
    "id": "our", "word": "our", "phonetic": "/ˈaʊə/", "unit": 10,
    "senses": [
      { "pos": "pron.", "zh": "我们的（后面接名词）", "examples": [] }
    ]
  },
  {
    "id": "nerve", "word": "nerve", "phonetic": "/nɜːv/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "神经；勇敢，胆量", "examples": [] }
    ]
  },
  {
    "id": "common", "word": "common", "phonetic": "/ˈkɒmən/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "普通的；共同的", "examples": [] }
    ]
  },
  {
    "id": "set", "word": "set", "phonetic": "/set/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "放；安置；落", "examples": [] },
      { "pos": "n.", "zh": "（一）套，（一）副", "examples": [] }
    ]
  },
  {
    "id": "occupy", "word": "occupy", "phonetic": "/ˈɒkjʊpaɪ/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "占领；占，占有", "examples": [] }
    ]
  },
  {
    "id": "calendar", "word": "calendar", "phonetic": "/ˈkælɪndə/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "日历，历书；历法", "examples": [] }
    ]
  },
  {
    "id": "therapy", "word": "therapy", "phonetic": "/ˈθerəpi/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "治疗，疗法", "examples": [] }
    ]
  },
  {
    "id": "prisoner", "word": "prisoner", "phonetic": "/ˈprɪznə/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "囚犯", "examples": [] }
    ]
  },
  {
    "id": "pad", "word": "pad", "phonetic": "/pæd/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "垫；本子", "examples": [] },
      { "pos": "v.", "zh": "填塞", "examples": [] }
    ]
  },
  {
    "id": "live", "word": "live", "phonetic": "v. /lɪv/；adj. /laɪv/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "居住；活", "examples": [] },
      { "pos": "adj.", "zh": "活的；现场直播的", "examples": [] }
    ]
  },
  {
    "id": "alley", "word": "alley", "phonetic": "/ˈæli/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "小巷，胡同", "examples": [] }
    ]
  },
  {
    "id": "guide", "word": "guide", "phonetic": "/ɡaɪd/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "导游者", "examples": [] },
      { "pos": "v.", "zh": "给…导游", "examples": [] }
    ]
  },
  {
    "id": "paste", "word": "paste", "phonetic": "/peɪst/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "糊，酱；糨糊", "examples": [] }
    ]
  },
  {
    "id": "touch", "word": "touch", "phonetic": "/tʌtʃ/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "触摸；触动", "examples": [] },
      { "pos": "n.", "zh": "触", "examples": [] }
    ]
  },
  {
    "id": "run", "word": "run", "phonetic": "/rʌn/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "跑，奔；行驶；流", "examples": [] }
    ]
  },
  {
    "id": "ripe", "word": "ripe", "phonetic": "/raɪp/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "熟的；时机成熟的", "examples": [] }
    ]
  },
  {
    "id": "aid", "word": "aid", "phonetic": "/eɪd/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "帮助，救护；助手", "examples": [] }
    ]
  },
  {
    "id": "complex", "word": "complex", "phonetic": "/ˈkɒmpleks/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "结合的；复杂的", "examples": [] }
    ]
  },
  {
    "id": "gum", "word": "gum", "phonetic": "/ɡʌm/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "口香糖；树胶", "examples": [] }
    ]
  },
  {
    "id": "donor", "word": "donor", "phonetic": "/ˈdoʊnər/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "捐赠者；献血者", "examples": [] }
    ]
  },
  {
    "id": "rank", "word": "rank", "phonetic": "/ræŋk/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "排，横行；社会阶层；等级，军衔", "examples": [] }
    ]
  },
  {
    "id": "old", "word": "old", "phonetic": "/əʊld/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "老的；…岁的", "examples": [] }
    ]
  },
  {
    "id": "Monday", "word": "Monday", "phonetic": "/ˈmʌndeɪ/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "星期一", "examples": [] }
    ]
  },
  {
    "id": "lid", "word": "lid", "phonetic": "/lɪd/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "盖子，盖，囊盖", "examples": [] }
    ]
  },
  {
    "id": "modern", "word": "modern", "phonetic": "/ˈmɒdən/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "现代的，近代的", "examples": [] }
    ]
  },
  {
    "id": "cabin", "word": "cabin", "phonetic": "/ˈkæbɪn/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "小屋；船舱，机舱", "examples": [] }
    ]
  },
  {
    "id": "turn", "word": "turn", "phonetic": "/tɜːn/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "转；翻；转动", "examples": [] },
      { "pos": "n.", "zh": "（依次轮到的）机会；转弯", "examples": [] }
    ]
  },
  {
    "id": "prayer", "word": "prayer", "phonetic": "/preə/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "祈祷，祈求", "examples": [] }
    ]
  },
  {
    "id": "famous", "word": "famous", "phonetic": "/ˈfeɪməs/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "著名的，出名的", "examples": [] }
    ]
  },
  {
    "id": "wilderness", "word": "wilderness", "phonetic": "/ˈwɪldərnəs/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "荒野，荒地", "examples": [] }
    ]
  },
  {
    "id": "microphone", "word": "microphone", "phonetic": "/ˈmaɪkrəfəʊn/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "话筒，麦克风", "examples": [] }
    ]
  },
  {
    "id": "sphere", "word": "sphere", "phonetic": "/sfɪə/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "球，圆体；范围", "examples": [] }
    ]
  },
  {
    "id": "industrious", "word": "industrious", "phonetic": "/ɪnˈdʌstriəs/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "勤劳的，勤奋的", "examples": [] }
    ]
  },
  {
    "id": "compound", "word": "compound", "phonetic": "/ˈkɒmpaʊnd/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "化合物；复合词", "examples": [] }
    ]
  },
  {
    "id": "mist", "word": "mist", "phonetic": "/mɪst/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "薄雾", "examples": [] }
    ]
  },
  {
    "id": "realm", "word": "realm", "phonetic": "/relm/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "王国，国土；领域", "examples": [] }
    ]
  },
  {
    "id": "rice", "word": "rice", "phonetic": "/raɪs/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "稻，米，饭", "examples": [] }
    ]
  },
  {
    "id": "appearance", "word": "appearance", "phonetic": "/əˈpɪərəns/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "出现，来到；外观", "examples": [] }
    ]
  },
  {
    "id": "oxygen", "word": "oxygen", "phonetic": "/ˈɑːksɪdʒən/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "氧气", "examples": [] }
    ]
  },
  {
    "id": "acceleration", "word": "acceleration", "phonetic": "/ækˌseləˈreɪʃən/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "加速（度）", "examples": [] }
    ]
  },
  {
    "id": "pilot", "word": "pilot", "phonetic": "/ˈpaɪlət/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "领航员；飞行员", "examples": [] }
    ]
  },
  {
    "id": "accident", "word": "accident", "phonetic": "/ˈæksɪdənt/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "意外；事故", "examples": [] }
    ]
  },
  {
    "id": "discriminate", "word": "discriminate", "phonetic": "/dɪˈskrɪmɪneɪt/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "歧视，区别对待；辨别", "examples": [] }
    ]
  },
  {
    "id": "creature", "word": "creature", "phonetic": "/ˈkriːtʃə/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "生物，动物，家畜", "examples": [] }
    ]
  },
  {
    "id": "map", "word": "map", "phonetic": "/mæp/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "地图；图；天体图", "examples": [] }
    ]
  },
  {
    "id": "turkey", "word": "turkey", "phonetic": "/ˈtɜːki/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "火鸡；火鸡肉", "examples": [] }
    ]
  },
  {
    "id": "comprehension", "word": "comprehension", "phonetic": "/ˌkɒmprɪˈhenʃən/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "理解，理解力；领悟", "examples": [] }
    ]
  },
  {
    "id": "antique", "word": "antique", "phonetic": "/ænˈtiːk/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "古董，古玩", "examples": [] },
      { "pos": "adj.", "zh": "古老的，古董的", "examples": [] }
    ]
  },
  {
    "id": "precise", "word": "precise", "phonetic": "/prɪˈsaɪs/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "精确的；明确的，严谨的", "examples": [] }
    ]
  },
  {
    "id": "axe", "word": "axe", "phonetic": "/æks/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "斧子", "examples": [] }
    ]
  },
  {
    "id": "son", "word": "son", "phonetic": "/sʌn/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "儿子", "examples": [] }
    ]
  },
  {
    "id": "minimize", "word": "minimize", "phonetic": "/ˈmɪnɪmaɪz/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "使减到最少；贬低", "examples": [] }
    ]
  },
  {
    "id": "liver", "word": "liver", "phonetic": "/ˈlɪvə/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "肝；肝脏", "examples": [] }
    ]
  },
  {
    "id": "dent", "word": "dent", "phonetic": "/dent/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "凹痕", "examples": [] },
      { "pos": "v.", "zh": "使凹陷；损害", "examples": [] }
    ]
  },
  {
    "id": "verify", "word": "verify", "phonetic": "/ˈverɪfaɪ/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "证实，查证；证明", "examples": [] }
    ]
  },
  {
    "id": "sunset", "word": "sunset", "phonetic": "/ˈsʌnset/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "日落（时分）", "examples": [] }
    ]
  },
  {
    "id": "reflect", "word": "reflect", "phonetic": "/rɪˈflekt/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "反射；反映；思考", "examples": [] }
    ]
  },
  {
    "id": "someone", "word": "someone", "phonetic": "/ˈsʌmwʌn/", "unit": 10,
    "senses": [
      { "pos": "pron.", "zh": "某人，有人（同 somebody）", "examples": [] }
    ]
  },
  {
    "id": "narrate", "word": "narrate", "phonetic": "/ˈnæreɪt/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "叙述；给…作解说", "examples": [] }
    ]
  },
  {
    "id": "scratch", "word": "scratch", "phonetic": "/skrætʃ/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "搔；抓", "examples": [] },
      { "pos": "n.", "zh": "搔；抓", "examples": [] }
    ]
  },
  {
    "id": "passion", "word": "passion", "phonetic": "/ˈpæʃən/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "激情，热情；爱好", "examples": [] }
    ]
  },
  {
    "id": "clear", "word": "clear", "phonetic": "/klɪə/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "清晰的；明白的；晴朗的", "examples": [] },
      { "pos": "v.", "zh": "清除", "examples": [] }
    ]
  },
  {
    "id": "bud", "word": "bud", "phonetic": "/bʌd/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "芽，萌芽；蓓蕾", "examples": [] }
    ]
  },
  {
    "id": "disability", "word": "disability", "phonetic": "/ˌdɪsəˈbɪləti/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "残疾；无能力", "examples": [] }
    ]
  },
  {
    "id": "verbal", "word": "verbal", "phonetic": "/ˈvɜːrbl/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "口头的；言语的；动词的", "examples": [] }
    ]
  },
  {
    "id": "express", "word": "express", "phonetic": "/ɪksˈpres/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "表示", "examples": [] },
      { "pos": "n.", "zh": "快车，快递", "examples": [] }
    ]
  },
  {
    "id": "efficiency", "word": "efficiency", "phonetic": "/ɪˈfɪʃənsi/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "效率；功效，效能", "examples": [] }
    ]
  },
  {
    "id": "shoulder", "word": "shoulder", "phonetic": "/ˈʃəʊldə/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "肩，肩膀；挑起", "examples": [] }
    ]
  },
  {
    "id": "too", "word": "too", "phonetic": "/tuː/", "unit": 10,
    "senses": [
      { "pos": "adv.", "zh": "也，还；太，过分", "examples": [] }
    ]
  },
  {
    "id": "warfare", "word": "warfare", "phonetic": "/ˈwɔːrfer/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "战争，作战", "examples": [] }
    ]
  },
  {
    "id": "blog", "word": "blog", "phonetic": "/blɑːɡ/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "博客", "examples": [] },
      { "pos": "v.", "zh": "写博客", "examples": [] }
    ]
  },
  {
    "id": "advice", "word": "advice", "phonetic": "/ədˈvaɪs/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "劝告；忠告；意见", "examples": [] }
    ]
  },
  {
    "id": "cause", "word": "cause", "phonetic": "/kɔːz/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "原因，理由；事业", "examples": [] },
      { "pos": "v.", "zh": "引起，造成", "examples": [] }
    ]
  },
  {
    "id": "viewpoint", "word": "viewpoint", "phonetic": "/ˈvjuːˌpɔɪnt/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "观点，看法，见解", "examples": [] }
    ]
  },
  // ==================== List 11 ====================
  {
    "id": "switch", "word": "switch", "phonetic": "/swɪtʃ/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "开关；转换", "examples": [] },
      { "pos": "v.", "zh": "转换", "examples": [] }
    ]
  },
  {
    "id": "shy", "word": "shy", "phonetic": "/ʃaɪ/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "易受惊的；害羞的", "examples": [] }
    ]
  },
  {
    "id": "active", "word": "active", "phonetic": "/ˈæktɪv/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "活跃的；积极的", "examples": [] }
    ]
  },
  {
    "id": "opponent", "word": "opponent", "phonetic": "/əˈpəʊnənt/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "对手，敌手；对抗者", "examples": [] }
    ]
  },
  {
    "id": "fail", "word": "fail", "phonetic": "/feɪl/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "失败；失灵；不能", "examples": [] }
    ]
  },
  {
    "id": "drum", "word": "drum", "phonetic": "/drʌm/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "鼓；鼓状物，圆桶", "examples": [] }
    ]
  },
  {
    "id": "analysis", "word": "analysis", "phonetic": "/əˈnælɪsɪs/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "分析，分解，解析", "examples": [] }
    ]
  },
  {
    "id": "portion", "word": "portion", "phonetic": "/ˈpɔːʃən/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "一部分；一分", "examples": [] }
    ]
  },
  {
    "id": "primary", "word": "primary", "phonetic": "/ˈpraɪməri/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "最初的；基本的", "examples": [] }
    ]
  },
  {
    "id": "alliance", "word": "alliance", "phonetic": "/əˈlaɪəns/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "联盟，同盟", "examples": [] }
    ]
  },
  {
    "id": "deceive", "word": "deceive", "phonetic": "/dɪˈsiːv/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "欺骗，蒙蔽，行骗", "examples": [] }
    ]
  },
  {
    "id": "mouthful", "word": "mouthful", "phonetic": "/ˈmaʊθˌfʊl/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "满口，一口，少量", "examples": [] }
    ]
  },
  {
    "id": "secure", "word": "secure", "phonetic": "/sɪˈkjʊə/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "安心的；安全的", "examples": [] },
      { "pos": "v.", "zh": "获得；使安全", "examples": [] }
    ]
  },
  {
    "id": "unit", "word": "unit", "phonetic": "/ˈjuːnɪt/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "单位；单元；部件", "examples": [] }
    ]
  },
  {
    "id": "sympathy", "word": "sympathy", "phonetic": "/ˈsɪmpəθi/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "同情；一致，同感", "examples": [] }
    ]
  },
  {
    "id": "create", "word": "create", "phonetic": "/krɪˈeɪt/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "创造；引起，产生", "examples": [] }
    ]
  },
  {
    "id": "consist", "word": "consist", "phonetic": "/kənˈsɪst/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "由…组成；在于", "examples": [] }
    ]
  },
  {
    "id": "glove", "word": "glove", "phonetic": "/ɡlʌv/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "手套", "examples": [] }
    ]
  },
  {
    "id": "personality", "word": "personality", "phonetic": "/ˌpɜːrsəˈnæləti/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "个性，性格；名人", "examples": [] }
    ]
  },
  {
    "id": "adapt", "word": "adapt", "phonetic": "/əˈdæpt/", "unit": 11,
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
    "id": "grieve", "word": "grieve", "phonetic": "/ɡriːv/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "使悲痛；悲痛", "examples": [] }
    ]
  },
  {
    "id": "concept", "word": "concept", "phonetic": "/ˈkɒnsept/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "概念，观念，设想", "examples": [] }
    ]
  },
  {
    "id": "fable", "word": "fable", "phonetic": "/ˈfeɪbl/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "寓言；虚构的故事", "examples": [] }
    ]
  },
  {
    "id": "cupboard", "word": "cupboard", "phonetic": "/ˈkʌbəd/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "碗柜，碗碟橱；食橱", "examples": [] }
    ]
  },
  {
    "id": "bark", "word": "bark", "phonetic": "/bɑːk/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "吠叫声", "examples": [] },
      { "pos": "v.", "zh": "吠，叫", "examples": [] }
    ]
  },
  {
    "id": "commission", "word": "commission", "phonetic": "/kəˈmɪʃən/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "委任状；委员会", "examples": [] }
    ]
  },
  {
    "id": "oven", "word": "oven", "phonetic": "/ˈʌvən/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "炉，灶；烘箱", "examples": [] }
    ]
  },
  {
    "id": "extensive", "word": "extensive", "phonetic": "/ɪksˈtensɪv/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "广阔的；广泛的", "examples": [] }
    ]
  },
  {
    "id": "grace", "word": "grace", "phonetic": "/ɡreɪs/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "优美，文雅；雅致", "examples": [] }
    ]
  },
  {
    "id": "spray", "word": "spray", "phonetic": "/spreɪ/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "浪花；喷雾", "examples": [] },
      { "pos": "v.", "zh": "喷", "examples": [] }
    ]
  },
  {
    "id": "fantastic", "word": "fantastic", "phonetic": "/fænˈtæstɪk/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "极好的；奇异的，幻想的", "examples": [] }
    ]
  },
  {
    "id": "absent", "word": "absent", "phonetic": "/ˈæbsənt/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "不在场的；缺乏的", "examples": [] }
    ]
  },
  {
    "id": "curious", "word": "curious", "phonetic": "/ˈkjʊəriəs/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "好奇的；稀奇古怪的", "examples": [] }
    ]
  },
  {
    "id": "harbor", "word": "harbor", "phonetic": "/ˈhɑːbə/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "海港，港口", "examples": [] },
      { "pos": "v.", "zh": "庇护", "examples": [] }
    ]
  },
  {
    "id": "furnish", "word": "furnish", "phonetic": "/ˈfɜːnɪʃ/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "供应，提供；装备", "examples": [] }
    ]
  },
  {
    "id": "dust", "word": "dust", "phonetic": "/dʌst/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "尘土，灰尘", "examples": [] }
    ]
  },
  {
    "id": "describe", "word": "describe", "phonetic": "/dɪsˈkraɪb/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "形容；描写，描绘", "examples": [] }
    ]
  },
  {
    "id": "edge", "word": "edge", "phonetic": "/edʒ/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "边缘，边；刀口", "examples": [] }
    ]
  },
  {
    "id": "postpone", "word": "postpone", "phonetic": "/pəʊstˈpəʊn/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "延迟，推迟，延缓", "examples": [] }
    ]
  },
  {
    "id": "special", "word": "special", "phonetic": "/ˈspeʃəl/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "特殊的；专门的", "examples": [] }
    ]
  },
  {
    "id": "tiny", "word": "tiny", "phonetic": "/ˈtaɪni/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "微小的，极小的", "examples": [] }
    ]
  },
  {
    "id": "regular", "word": "regular", "phonetic": "/ˈreɡjʊlə/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "规则的；整齐的", "examples": [] }
    ]
  },
  {
    "id": "obey", "word": "obey", "phonetic": "/əˈbeɪ/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "顺从；服从", "examples": [] }
    ]
  },
  {
    "id": "data", "word": "data", "phonetic": "/ˈdeɪtə/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "数据；资料", "examples": [] }
    ]
  },
  {
    "id": "correction", "word": "correction", "phonetic": "/kəˈrekʃən/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "改正，纠正，修改", "examples": [] }
    ]
  },
  {
    "id": "traditional", "word": "traditional", "phonetic": "/trəˈdɪʃənəl/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "传统的，惯例的", "examples": [] }
    ]
  },
  {
    "id": "rack", "word": "rack", "phonetic": "/ræk/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "搁物架；行李架", "examples": [] },
      { "pos": "v.", "zh": "使苦痛，折磨", "examples": [] }
    ]
  },
  {
    "id": "barrel", "word": "barrel", "phonetic": "/ˈbærəl/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "桶；圆筒；枪管", "examples": [] }
    ]
  },
  {
    "id": "fuel", "word": "fuel", "phonetic": "/fjʊəl/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "燃料", "examples": [] },
      { "pos": "v.", "zh": "给…加燃料", "examples": [] }
    ]
  },
  {
    "id": "worldwide", "word": "worldwide", "phonetic": "/ˌwɜːrldˈwaɪd/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "全世界的", "examples": [] },
      { "pos": "adv.", "zh": "在全世界", "examples": [] }
    ]
  },
  {
    "id": "significance", "word": "significance", "phonetic": "/sɪɡˈnɪfɪkəns/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "意义，意味；重要性", "examples": [] }
    ]
  },
  {
    "id": "poem", "word": "poem", "phonetic": "/ˈpəʊɪm/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "诗，韵文，诗体文", "examples": [] }
    ]
  },
  {
    "id": "stripe", "word": "stripe", "phonetic": "/straɪp/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "条纹，条子", "examples": [] }
    ]
  },
  {
    "id": "racism", "word": "racism", "phonetic": "/ˈreɪsɪzəm/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "种族主义，种族歧视", "examples": [] }
    ]
  },
  {
    "id": "basketball", "word": "basketball", "phonetic": "/ˈbɑːskɪtbɔːl/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "篮球；篮球运动", "examples": [] }
    ]
  },
  {
    "id": "gasoline", "word": "gasoline", "phonetic": "/ˈɡæsəliːn/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "（美）汽油", "examples": [] }
    ]
  },
  {
    "id": "accustomed", "word": "accustomed", "phonetic": "/əˈkʌstəmd/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "惯常的；习惯的", "examples": [] }
    ]
  },
  {
    "id": "uneasy", "word": "uneasy", "phonetic": "/ʌnˈiːzi/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "心神不安的，忧虑的", "examples": [] }
    ]
  },
  {
    "id": "boast", "word": "boast", "phonetic": "/bəʊst/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "自夸；吹嘘", "examples": [] }
    ]
  },
  {
    "id": "mask", "word": "mask", "phonetic": "/mɑːsk/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "面具；伪装", "examples": [] },
      { "pos": "v.", "zh": "掩饰", "examples": [] }
    ]
  },
  {
    "id": "kettle", "word": "kettle", "phonetic": "/ˈketl/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "水壶，水锅", "examples": [] }
    ]
  },
  {
    "id": "remember", "word": "remember", "phonetic": "/rɪˈmembə/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "记得，想起；记住", "examples": [] }
    ]
  },
  {
    "id": "paper", "word": "paper", "phonetic": "/ˈpeɪpə/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "纸；官方文件；文章", "examples": [] }
    ]
  },
  {
    "id": "manufacture", "word": "manufacture", "phonetic": "/ˌmænjʊˈfæktʃə/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "制造", "examples": [] },
      { "pos": "n.", "zh": "制造；产品", "examples": [] }
    ]
  },
  {
    "id": "pleasure", "word": "pleasure", "phonetic": "/ˈpleʒə/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "愉快，快乐；乐事", "examples": [] }
    ]
  },
  {
    "id": "countdown", "word": "countdown", "phonetic": "/ˈkaʊntdaʊn/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "倒计时", "examples": [] }
    ]
  },
  {
    "id": "riddle", "word": "riddle", "phonetic": "/ˈrɪdl/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "谜，谜语", "examples": [] }
    ]
  },
  {
    "id": "junk", "word": "junk", "phonetic": "/dʒʌŋk/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "废旧物品，垃圾", "examples": [] }
    ]
  },
  {
    "id": "strategy", "word": "strategy", "phonetic": "/ˈstrætɪdʒi/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "战略；策略", "examples": [] }
    ]
  },
  {
    "id": "raise", "word": "raise", "phonetic": "/reɪz/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "举起；引起；提高；筹集；抚养", "examples": [] }
    ]
  },
  {
    "id": "member", "word": "member", "phonetic": "/ˈmembə/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "成员，会员", "examples": [] }
    ]
  },
  {
    "id": "solar", "word": "solar", "phonetic": "/ˈsəʊlə/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "太阳的，日光的", "examples": [] }
    ]
  },
  {
    "id": "ocean", "word": "ocean", "phonetic": "/ˈəʊʃən/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "海洋；洋", "examples": [] }
    ]
  },
  {
    "id": "cop", "word": "cop", "phonetic": "/kɑːp/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "警察", "examples": [] }
    ]
  },
  {
    "id": "halt", "word": "halt", "phonetic": "/hɔːlt/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "停止；立定", "examples": [] },
      { "pos": "n.", "zh": "停住", "examples": [] }
    ]
  },
  {
    "id": "plague", "word": "plague", "phonetic": "/pleɪɡ/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "瘟疫，鼠疫；灾害", "examples": [] },
      { "pos": "v.", "zh": "不断困扰，折磨", "examples": [] }
    ]
  },
  {
    "id": "priest", "word": "priest", "phonetic": "/priːst/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "教士，牧师，神父", "examples": [] }
    ]
  },
  {
    "id": "shape", "word": "shape", "phonetic": "/ʃeɪp/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "形状；情况", "examples": [] },
      { "pos": "v.", "zh": "形成", "examples": [] }
    ]
  },
  {
    "id": "their", "word": "their", "phonetic": "/ðeə/", "unit": 11,
    "senses": [
      { "pos": "pron.", "zh": "他（她、它）们的", "examples": [] }
    ]
  },
  {
    "id": "whom", "word": "whom", "phonetic": "/huːm/", "unit": 11,
    "senses": [
      { "pos": "pron.", "zh": "（宾格）谁", "examples": [] }
    ]
  },
  {
    "id": "ourselves", "word": "ourselves", "phonetic": "/ˌaʊəˈselvz/", "unit": 11,
    "senses": [
      { "pos": "pron.", "zh": "我们自己", "examples": [] }
    ]
  },
  {
    "id": "cottage", "word": "cottage", "phonetic": "/ˈkɒtɪdʒ/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "村舍，小屋", "examples": [] }
    ]
  },
  {
    "id": "former", "word": "former", "phonetic": "/ˈfɔːmə/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "在前的", "examples": [] },
      { "pos": "n.", "zh": "前者", "examples": [] }
    ]
  },
  {
    "id": "cheese", "word": "cheese", "phonetic": "/tʃiːz/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "乳酪，干酪", "examples": [] }
    ]
  },
  {
    "id": "fourteen", "word": "fourteen", "phonetic": "/ˌfɔːˈtiːn/", "unit": 11,
    "senses": [
      { "pos": "num.", "zh": "十四，第十四", "examples": [] }
    ]
  },
  {
    "id": "layer", "word": "layer", "phonetic": "/ˈleɪə/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "层，层次；铺设者", "examples": [] }
    ]
  },
  {
    "id": "actually", "word": "actually", "phonetic": "/ˈæktʃuəli/", "unit": 11,
    "senses": [
      { "pos": "adv.", "zh": "实际上；竟然", "examples": [] }
    ]
  },
  {
    "id": "discourage", "word": "discourage", "phonetic": "/dɪsˈkʌrɪdʒ/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "使泄气，使灰心", "examples": [] }
    ]
  },
  {
    "id": "individual", "word": "individual", "phonetic": "/ˌɪndɪˈvɪdjuəl/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "个别的；独特的", "examples": [] }
    ]
  },
  {
    "id": "racial", "word": "racial", "phonetic": "/ˈreɪʃəl/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "种族的，人种的", "examples": [] }
    ]
  },
  {
    "id": "chair", "word": "chair", "phonetic": "/tʃeə/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "椅子；主席", "examples": [] }
    ]
  },
  {
    "id": "screen", "word": "screen", "phonetic": "/skriːn/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "屏；屏幕", "examples": [] },
      { "pos": "v.", "zh": "掩蔽", "examples": [] }
    ]
  },
  {
    "id": "subsequent", "word": "subsequent", "phonetic": "/ˈsʌbsɪkwənt/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "随后的，后来的", "examples": [] }
    ]
  },
  {
    "id": "image", "word": "image", "phonetic": "/ˈɪmɪdʒ/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "像；形象；映象", "examples": [] }
    ]
  },
  {
    "id": "activity", "word": "activity", "phonetic": "/ækˈtɪvɪti/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "活动；活力；行动", "examples": [] }
    ]
  },
  {
    "id": "climb", "word": "climb", "phonetic": "/klaɪm/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "攀登，爬", "examples": [] }
    ]
  },
  {
    "id": "saint", "word": "saint", "phonetic": "/seɪnt/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "圣徒；基督教徒", "examples": [] }
    ]
  },
  {
    "id": "proportional", "word": "proportional", "phonetic": "/prəˈpɔːʃənl/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "成比例的，相称的", "examples": [] }
    ]
  },
  {
    "id": "pray", "word": "pray", "phonetic": "/preɪ/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "请求；祈祷", "examples": [] }
    ]
  },
  {
    "id": "intensity", "word": "intensity", "phonetic": "/ɪnˈtensɪti/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "强烈，剧烈；强度", "examples": [] }
    ]
  },
  {
    "id": "sole", "word": "sole", "phonetic": "/səʊl/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "单独的，唯一的", "examples": [] },
      { "pos": "n.", "zh": "脚底，鞋底，袜底", "examples": [] }
    ]
  },
  {
    "id": "hedge", "word": "hedge", "phonetic": "/hedʒ/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "篱笆，树篱；障碍物", "examples": [] }
    ]
  },
  {
    "id": "commonplace", "word": "commonplace", "phonetic": "/ˈkɑːmənpleɪs/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "平凡的，普遍的", "examples": [] },
      { "pos": "n.", "zh": "平常的事", "examples": [] }
    ]
  },
  {
    "id": "loosen", "word": "loosen", "phonetic": "/ˈluːsn/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "解开；使松弛", "examples": [] }
    ]
  },
  {
    "id": "maiden", "word": "maiden", "phonetic": "/ˈmeɪdn/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "少女，未婚女子", "examples": [] },
      { "pos": "adj.", "zh": "首次的", "examples": [] }
    ]
  },
  {
    "id": "tea", "word": "tea", "phonetic": "/tiː/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "茶；茶叶；茶树", "examples": [] }
    ]
  },
  {
    "id": "ill", "word": "ill", "phonetic": "/ɪl/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "有病的；坏的", "examples": [] },
      { "pos": "adv.", "zh": "坏", "examples": [] }
    ]
  },
  {
    "id": "location", "word": "location", "phonetic": "/ləʊˈkeɪʃən/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "位置，场所", "examples": [] }
    ]
  },
  {
    "id": "versus", "word": "versus", "phonetic": "/ˈvɜːrsəs/", "unit": 11,
    "senses": [
      { "pos": "prep.", "zh": "（比赛、诉讼中）对，对抗；与…相比", "examples": [] }
    ]
  },
  {
    "id": "agriculture", "word": "agriculture", "phonetic": "/ˈæɡrɪkʌltʃə/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "农业，农艺；农学", "examples": [] }
    ]
  },
  {
    "id": "reproduce", "word": "reproduce", "phonetic": "/ˌriːprəˈdjuːs/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "繁殖，生殖；复制", "examples": [] }
    ]
  },
  {
    "id": "knee", "word": "knee", "phonetic": "/niː/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "膝，膝盖，膝关节", "examples": [] }
    ]
  },
  {
    "id": "car", "word": "car", "phonetic": "/kɑː/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "汽车，小汽车，轿车", "examples": [] }
    ]
  },
  {
    "id": "senior", "word": "senior", "phonetic": "/ˈsiːnjə/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "年长的；地位较高的", "examples": [] }
    ]
  },
  {
    "id": "wary", "word": "wary", "phonetic": "/ˈweri/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "小心的，谨慎的，提防的", "examples": [] }
    ]
  },
  {
    "id": "suspicion", "word": "suspicion", "phonetic": "/səsˈpɪʃən/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "怀疑，疑心，猜疑", "examples": [] }
    ]
  },
  {
    "id": "donkey", "word": "donkey", "phonetic": "/ˈdɒŋki/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "驴；笨蛋", "examples": [] }
    ]
  },
  {
    "id": "soldier", "word": "soldier", "phonetic": "/ˈsəʊldʒə/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "（陆军）士兵，军人", "examples": [] }
    ]
  },
  {
    "id": "wide", "word": "wide", "phonetic": "/waɪd/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "宽阔的", "examples": [] },
      { "pos": "adv.", "zh": "全部地", "examples": [] }
    ]
  },
  {
    "id": "breakdown", "word": "breakdown", "phonetic": "/ˈbreɪkdaʊn/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "故障；崩溃；分类", "examples": [] }
    ]
  },
  {
    "id": "surface", "word": "surface", "phonetic": "/ˈsɜːfɪs/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "地面，表面；外表", "examples": [] }
    ]
  },
  {
    "id": "waste", "word": "waste", "phonetic": "/weɪst/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "浪费；废物；垃圾", "examples": [] }
    ]
  },
  {
    "id": "crash", "word": "crash", "phonetic": "/kræʃ/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "碰撞，坠落", "examples": [] },
      { "pos": "n.", "zh": "碰撞", "examples": [] }
    ]
  },
  {
    "id": "mark", "word": "mark", "phonetic": "/mɑːk/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "斑点；记号；分数；痕迹", "examples": [] },
      { "pos": "v.", "zh": "标明", "examples": [] }
    ]
  },
  {
    "id": "bottle", "word": "bottle", "phonetic": "/ˈbɒtl/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "瓶，酒瓶；一瓶", "examples": [] }
    ]
  },
  {
    "id": "June", "word": "June", "phonetic": "/dʒuːn/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "六月", "examples": [] }
    ]
  },
  {
    "id": "suspense", "word": "suspense", "phonetic": "/səˈspens/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "悬念；焦虑，担心", "examples": [] }
    ]
  },
  {
    "id": "substantial", "word": "substantial", "phonetic": "/səbˈstænʃəl/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "物质的；坚固的", "examples": [] }
    ]
  },
  {
    "id": "worthy", "word": "worthy", "phonetic": "/ˈwɜːði/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "有价值的；值得的", "examples": [] }
    ]
  },
  {
    "id": "deem", "word": "deem", "phonetic": "/diːm/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "认为，视为", "examples": [] }
    ]
  },
  {
    "id": "cart", "word": "cart", "phonetic": "/kɑːt/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "二轮运货马车", "examples": [] }
    ]
  },
  {
    "id": "coupon", "word": "coupon", "phonetic": "/ˈkuːpɑːn/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "优惠券，配给券", "examples": [] }
    ]
  },
  {
    "id": "visit", "word": "visit", "phonetic": "/ˈvɪzɪt/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "访问，参观", "examples": [] },
      { "pos": "n.", "zh": "访问，参观", "examples": [] }
    ]
  },
  {
    "id": "rid", "word": "rid", "phonetic": "/rɪd/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "使摆脱，使去掉", "examples": [] }
    ]
  },
  {
    "id": "lock", "word": "lock", "phonetic": "/lɒk/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "锁", "examples": [] },
      { "pos": "v.", "zh": "锁上，锁住", "examples": [] }
    ]
  },
  {
    "id": "supervise", "word": "supervise", "phonetic": "/ˈsuːpərvaɪz/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "监督，管理，指导", "examples": [] }
    ]
  },
  {
    "id": "remain", "word": "remain", "phonetic": "/rɪˈmeɪn/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "剩下，余留；保持", "examples": [] }
    ]
  },
  {
    "id": "immigrant", "word": "immigrant", "phonetic": "/ˈɪmɪɡrənt/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "移民", "examples": [] },
      { "pos": "adj.", "zh": "移民的", "examples": [] }
    ]
  },
  {
    "id": "jewel", "word": "jewel", "phonetic": "/ˈdʒuːəl/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "宝石；宝石饰物", "examples": [] }
    ]
  },
  {
    "id": "relay", "word": "relay", "phonetic": "/ˈriːleɪ/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "接力赛；中继设备", "examples": [] },
      { "pos": "v.", "zh": "转达；转播", "examples": [] }
    ]
  },
  {
    "id": "heading", "word": "heading", "phonetic": "/ˈhedɪŋ/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "标题，题词，题名", "examples": [] }
    ]
  },
  {
    "id": "overall", "word": "overall", "phonetic": "/ˈəʊvərɔːl/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "工装裤", "examples": [] },
      { "pos": "adj.", "zh": "全面的", "examples": [] }
    ]
  },
  {
    "id": "verb", "word": "verb", "phonetic": "/vɜːb/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "动词", "examples": [] }
    ]
  },
  {
    "id": "dialect", "word": "dialect", "phonetic": "/ˈdaɪəlekt/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "方言，土语，地方话", "examples": [] }
    ]
  },
  {
    "id": "circumstance", "word": "circumstance", "phonetic": "/ˈsɜːkəmstəns/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "情况，条件；境遇", "examples": [] }
    ]
  },
  {
    "id": "resume", "word": "resume", "phonetic": "v. /rɪˈzjuːm/；n. /ˈrezjumeɪ/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "重新开始，恢复", "examples": [] },
      { "pos": "n.", "zh": "简历，履历", "examples": [] }
    ]
  },
  {
    "id": "nude", "word": "nude", "phonetic": "/nuːd/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "裸体的", "examples": [] },
      { "pos": "n.", "zh": "裸体画", "examples": [] }
    ]
  },
  {
    "id": "distant", "word": "distant", "phonetic": "/ˈdɪstənt/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "在远处的，疏远的", "examples": [] }
    ]
  },
  {
    "id": "nearly", "word": "nearly", "phonetic": "/ˈnɪəli/", "unit": 11,
    "senses": [
      { "pos": "adv.", "zh": "差不多；密切地", "examples": [] }
    ]
  },
  {
    "id": "butcher", "word": "butcher", "phonetic": "/ˈbʊtʃə/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "屠夫；屠杀者", "examples": [] }
    ]
  },
  {
    "id": "horsepower", "word": "horsepower", "phonetic": "/ˈhɔːsˌpaʊə/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "马力", "examples": [] }
    ]
  },
  {
    "id": "arise", "word": "arise", "phonetic": "/əˈraɪz/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "出现；由…引起", "examples": [] }
    ]
  },
  {
    "id": "initial", "word": "initial", "phonetic": "/ɪˈnɪʃəl/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "最初的；词首的", "examples": [] }
    ]
  },
  {
    "id": "million", "word": "million", "phonetic": "/ˈmɪljən/", "unit": 11,
    "senses": [
      { "pos": "num.", "zh": "百万", "examples": [] },
      { "pos": "n.", "zh": "许多", "examples": [] }
    ]
  },
  {
    "id": "initiate", "word": "initiate", "phonetic": "/ɪˈnɪʃieɪt/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "开始，发起；使入门", "examples": [] }
    ]
  },
  {
    "id": "consultant", "word": "consultant", "phonetic": "/kənˈsʌltənt/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "顾问", "examples": [] }
    ]
  },
  {
    "id": "wage", "word": "wage", "phonetic": "/weɪdʒ/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "工资，报酬", "examples": [] },
      { "pos": "v.", "zh": "开展（运动），发动（战争）", "examples": [] }
    ]
  },
  {
    "id": "bamboo", "word": "bamboo", "phonetic": "/ˌbæmˈbuː/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "竹子", "examples": [] }
    ]
  },
  {
    "id": "theirs", "word": "theirs", "phonetic": "/ðeəz/", "unit": 11,
    "senses": [
      { "pos": "pron.", "zh": "他（她）们的东西", "examples": [] }
    ]
  },
  {
    "id": "sharp", "word": "sharp", "phonetic": "/ʃɑːp/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "锋利的；敏锐的", "examples": [] }
    ]
  },
  {
    "id": "resist", "word": "resist", "phonetic": "/rɪˈzɪst/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "抵抗，抵制", "examples": [] }
    ]
  },
  {
    "id": "broadcast", "word": "broadcast", "phonetic": "/ˈbrɔːdkɑːst/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "广播，播音", "examples": [] }
    ]
  },
  {
    "id": "kindergarten", "word": "kindergarten", "phonetic": "/ˈkɪndərɡɑːrtn/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "幼儿园", "examples": [] }
    ]
  },
  {
    "id": "breakfast", "word": "breakfast", "phonetic": "/ˈbrekfəst/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "早饭，早餐", "examples": [] }
    ]
  },
  {
    "id": "lass", "word": "lass", "phonetic": "/læs/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "少女，小姑娘", "examples": [] }
    ]
  },
  {
    "id": "fine", "word": "fine", "phonetic": "/faɪn/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "美好的；纤细的", "examples": [] },
      { "pos": "n.", "zh": "罚金，罚款", "examples": [] }
    ]
  },
  {
    "id": "among", "word": "among", "phonetic": "/əˈmʌŋ/", "unit": 11,
    "senses": [
      { "pos": "prep.", "zh": "在…之中", "examples": [] }
    ]
  },
  {
    "id": "only", "word": "only", "phonetic": "/ˈəʊnli/", "unit": 11,
    "senses": [
      { "pos": "adv.", "zh": "只，仅仅", "examples": [] },
      { "pos": "adj.", "zh": "唯一的", "examples": [] }
    ]
  },
  {
    "id": "passenger", "word": "passenger", "phonetic": "/ˈpæsɪndʒə/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "乘客，旅客，过路人", "examples": [] }
    ]
  },
  {
    "id": "sister", "word": "sister", "phonetic": "/ˈsɪstə/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "姐妹，姐，妹", "examples": [] }
    ]
  },
  {
    "id": "funny", "word": "funny", "phonetic": "/ˈfʌni/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "好笑的，有趣的；古怪的；滑稽的", "examples": [] }
    ]
  },
  {
    "id": "course", "word": "course", "phonetic": "/kɔːs/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "课程；过程；一道菜", "examples": [] }
    ]
  },
  {
    "id": "cry", "word": "cry", "phonetic": "/kraɪ/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "哭，哭泣；叫喊", "examples": [] }
    ]
  },
  {
    "id": "ice cream", "word": "ice cream", "phonetic": "/ˈaɪs kriːm/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "冰淇淋", "examples": [] }
    ]
  },
  {
    "id": "proficiency", "word": "proficiency", "phonetic": "/prəˈfɪʃnsi/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "熟练，精通", "examples": [] }
    ]
  },
  {
    "id": "natural", "word": "natural", "phonetic": "/ˈnætʃərəl/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "自然界的；天然的", "examples": [] }
    ]
  },
  {
    "id": "successor", "word": "successor", "phonetic": "/səkˈsesər/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "继任者，接替的人或事物", "examples": [] }
    ]
  },
  {
    "id": "joy", "word": "joy", "phonetic": "/dʒɔɪ/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "欢乐，喜悦；乐事", "examples": [] }
    ]
  },
  {
    "id": "vulnerable", "word": "vulnerable", "phonetic": "/ˈvʌlnərəbl/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "脆弱的，易受伤害的", "examples": [] }
    ]
  },
  {
    "id": "mend", "word": "mend", "phonetic": "/mend/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "修理，修补，缝补", "examples": [] }
    ]
  },
  {
    "id": "telecommunications", "word": "telecommunications", "phonetic": "/ˌtelikəˌmjuːnɪˈkeɪʃnz/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "电信，通信技术", "examples": [] }
    ]
  },
  {
    "id": "pure", "word": "pure", "phonetic": "/pjʊə/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "纯粹的；纯洁的", "examples": [] }
    ]
  },
  {
    "id": "click", "word": "click", "phonetic": "/klɪk/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "点击（鼠标）；发出咔嗒声", "examples": [] },
      { "pos": "n.", "zh": "点击；咔嗒声", "examples": [] }
    ]
  },
  {
    "id": "scissors", "word": "scissors", "phonetic": "/ˈsɪzəz/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "剪刀，剪子", "examples": [] }
    ]
  },
  {
    "id": "preparation", "word": "preparation", "phonetic": "/ˌprepəˈreɪʃən/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "准备，预备；制备", "examples": [] }
    ]
  },
  {
    "id": "trolley", "word": "trolley", "phonetic": "/ˈtrɑːli/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "手推车；（美）有轨电车", "examples": [] }
    ]
  },
  {
    "id": "season", "word": "season", "phonetic": "/ˈsiːzn/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "季，季节，时节", "examples": [] }
    ]
  },
  {
    "id": "lately", "word": "lately", "phonetic": "/ˈleɪtli/", "unit": 11,
    "senses": [
      { "pos": "adv.", "zh": "最近，不久前", "examples": [] }
    ]
  },
  {
    "id": "kiss", "word": "kiss", "phonetic": "/kɪs/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "吻；接吻", "examples": [] },
      { "pos": "n.", "zh": "吻", "examples": [] }
    ]
  },
  {
    "id": "stuffy", "word": "stuffy", "phonetic": "/ˈstʌfi/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "（空气）不新鲜的，闷热的；古板的", "examples": [] }
    ]
  },
  {
    "id": "dentist", "word": "dentist", "phonetic": "/ˈdentɪst/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "牙科医生", "examples": [] }
    ]
  },
  {
    "id": "climate", "word": "climate", "phonetic": "/ˈklaɪmɪt/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "气候；风土，地带", "examples": [] }
    ]
  },
  {
    "id": "ridiculous", "word": "ridiculous", "phonetic": "/rɪˈdɪkjʊləs/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "荒谬的，可笑的", "examples": [] }
    ]
  },
  {
    "id": "administration", "word": "administration", "phonetic": "/ədmɪnɪsˈtreɪʃən/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "管理；管理部门", "examples": [] }
    ]
  },
  {
    "id": "dam", "word": "dam", "phonetic": "/dæm/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "水坝，水堤；障碍物", "examples": [] }
    ]
  },
  {
    "id": "X-ray", "word": "X-ray", "phonetic": "/ˈeksreɪ/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "X 射线，X 光", "examples": [] }
    ]
  },
  {
    "id": "employ", "word": "employ", "phonetic": "/ɪmˈplɔɪ/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "雇用；用；使忙于", "examples": [] }
    ]
  },
  {
    "id": "drive", "word": "drive", "phonetic": "/draɪv/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "驾驶；打入；驱", "examples": [] }
    ]
  },
  {
    "id": "buck", "word": "buck", "phonetic": "/bʌk/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "（美）一美元；雄鹿", "examples": [] }
    ]
  },
  {
    "id": "hundred", "word": "hundred", "phonetic": "/ˈhʌndrəd/", "unit": 11,
    "senses": [
      { "pos": "num.", "zh": "百，百个", "examples": [] },
      { "pos": "n.", "zh": "许多", "examples": [] }
    ]
  },
  {
    "id": "blond", "word": "blond", "phonetic": "/blɑːnd/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "（头发）金黄色的", "examples": [] },
      { "pos": "n.", "zh": "金发的人", "examples": [] }
    ]
  },
  {
    "id": "zone", "word": "zone", "phonetic": "/zəʊn/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "地区，区域，范围", "examples": [] }
    ]
  },
  {
    "id": "loyal", "word": "loyal", "phonetic": "/ˈlɔɪəl/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "忠诚的，忠心的", "examples": [] }
    ]
  },
  {
    "id": "tear", "word": "tear", "phonetic": "v. /teə/；n. /tɪə/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "撕开，撕裂", "examples": [] },
      { "pos": "n.", "zh": "眼泪，泪珠", "examples": [] }
    ]
  },
  {
    "id": "idealistic", "word": "idealistic", "phonetic": "/ˌaɪdiəˈlɪstɪk/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "理想主义的", "examples": [] }
    ]
  },
  {
    "id": "youngster", "word": "youngster", "phonetic": "/ˈjʌŋstər/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "年轻人，少年，孩子", "examples": [] }
    ]
  },
  {
    "id": "power", "word": "power", "phonetic": "/ˈpaʊə/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "能力；力；权；幂", "examples": [] }
    ]
  },
  {
    "id": "excellent", "word": "excellent", "phonetic": "/ˈeksələnt/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "优秀的，杰出的", "examples": [] }
    ]
  },
  {
    "id": "orderly", "word": "orderly", "phonetic": "/ˈɔːdəli/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "整洁的；有秩序的", "examples": [] }
    ]
  },
  {
    "id": "proceedings", "word": "proceedings", "phonetic": "/prəˈsiːdɪŋz/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "诉讼（程序）；会议记录", "examples": [] }
    ]
  },
  {
    "id": "certain", "word": "certain", "phonetic": "/ˈsɜːtən/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "确实的；肯定的", "examples": [] }
    ]
  },
  {
    "id": "blur", "word": "blur", "phonetic": "/blɜːr/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "使模糊", "examples": [] },
      { "pos": "n.", "zh": "模糊不清的东西", "examples": [] }
    ]
  },
  {
    "id": "disease", "word": "disease", "phonetic": "/dɪˈziːz/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "病，疾病；病害", "examples": [] }
    ]
  },
  {
    "id": "smash", "word": "smash", "phonetic": "/smæʃ/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "打碎，粉碎；猛撞", "examples": [] },
      { "pos": "n.", "zh": "破碎（声）", "examples": [] }
    ]
  },
  {
    "id": "chip", "word": "chip", "phonetic": "/tʃɪp/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "芯片；薯片；碎片", "examples": [] }
    ]
  },
  {
    "id": "voluntary", "word": "voluntary", "phonetic": "/ˈvɒləntəri/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "自愿的，志愿的", "examples": [] }
    ]
  },
  {
    "id": "real", "word": "real", "phonetic": "/ˈriːəl/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "真的；现实的", "examples": [] }
    ]
  },
  {
    "id": "stare", "word": "stare", "phonetic": "/steə/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "盯，凝视", "examples": [] }
    ]
  },
  {
    "id": "pastime", "word": "pastime", "phonetic": "/ˈpɑːstaɪm/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "消遣，业余爱好", "examples": [] }
    ]
  },
  {
    "id": "fifty", "word": "fifty", "phonetic": "/ˈfɪfti/", "unit": 11,
    "senses": [
      { "pos": "num.", "zh": "五十，五十个", "examples": [] }
    ]
  },
  {
    "id": "install", "word": "install", "phonetic": "/ɪnˈstɔːl/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "安装，设置", "examples": [] }
    ]
  },
  {
    "id": "furnace", "word": "furnace", "phonetic": "/ˈfɜːnɪs/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "炉子，熔炉；鼓风炉", "examples": [] }
    ]
  },
  {
    "id": "utter", "word": "utter", "phonetic": "/ˈʌtə/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "发出，说，讲", "examples": [] },
      { "pos": "adj.", "zh": "完全的，彻底的", "examples": [] }
    ]
  },
  {
    "id": "outlet", "word": "outlet", "phonetic": "/ˈaʊtlet/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "出口，出路；排遣", "examples": [] }
    ]
  },
  {
    "id": "preference", "word": "preference", "phonetic": "/ˈprefərəns/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "偏爱，优先（权）", "examples": [] }
    ]
  },
  {
    "id": "pull", "word": "pull", "phonetic": "/pʊl/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "拉，拖；拉，拉力", "examples": [] }
    ]
  },
  {
    "id": "come", "word": "come", "phonetic": "/kʌm/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "来，来到；出现", "examples": [] }
    ]
  },
  {
    "id": "embarrass", "word": "embarrass", "phonetic": "/ɪmˈbærəs/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "使窘迫，使为难", "examples": [] }
    ]
  },
  {
    "id": "accordance", "word": "accordance", "phonetic": "/əˈkɔːdəns/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "一致；和谐；授予", "examples": [] }
    ]
  },
  {
    "id": "no", "word": "no", "phonetic": "/nəʊ/", "unit": 11,
    "senses": [
      { "pos": "adv.", "zh": "不；并不", "examples": [] },
      { "pos": "adj.", "zh": "没有", "examples": [] }
    ]
  },
  {
    "id": "confine", "word": "confine", "phonetic": "/kənˈfaɪn/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "限制；禁闭", "examples": [] }
    ]
  },
  {
    "id": "size", "word": "size", "phonetic": "/saɪz/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "大小；体积；尺码", "examples": [] }
    ]
  },
  {
    "id": "bond", "word": "bond", "phonetic": "/bɒnd/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "联结，联系；公债", "examples": [] }
    ]
  },
  {
    "id": "goal", "word": "goal", "phonetic": "/ɡəʊl/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "球门；得分；目的", "examples": [] }
    ]
  },
  {
    "id": "hair", "word": "hair", "phonetic": "/heə/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "头发，毛发；毛", "examples": [] }
    ]
  },
  {
    "id": "lick", "word": "lick", "phonetic": "/lɪk/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "舔；舔吃", "examples": [] }
    ]
  },
  {
    "id": "stock", "word": "stock", "phonetic": "/stɒk/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "原料；库存品；股本", "examples": [] }
    ]
  },
  {
    "id": "financial", "word": "financial", "phonetic": "/faɪˈnænʃəl/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "财政的，金融的", "examples": [] }
    ]
  },
  {
    "id": "broker", "word": "broker", "phonetic": "/ˈbroʊkər/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "经纪人，中间人", "examples": [] }
    ]
  },
  {
    "id": "hail", "word": "hail", "phonetic": "/heɪl/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "冰雹", "examples": [] },
      { "pos": "v.", "zh": "赞扬；招呼；下冰雹", "examples": [] }
    ]
  },
  // ==================== List 12 ====================
  {
    "id": "interfere", "word": "interfere", "phonetic": "/ˌɪntəˈfɪə/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "干涉，干预；妨碍", "examples": [] }
    ]
  },
  {
    "id": "expense", "word": "expense", "phonetic": "/ɪkˈspens/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "花费，消费；费用", "examples": [] }
    ]
  },
  {
    "id": "desert", "word": "desert", "phonetic": "n. /ˈdezət/；v. /dɪˈzɜːt/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "沙漠", "examples": [] },
      { "pos": "v.", "zh": "离弃；擅离", "examples": [] }
    ]
  },
  {
    "id": "glimpse", "word": "glimpse", "phonetic": "/ɡlɪmps/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "瞥见", "examples": [] },
      { "pos": "n.", "zh": "一瞥，一看", "examples": [] }
    ]
  },
  {
    "id": "television", "word": "television", "phonetic": "/ˈtelɪvɪʒən/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "电视；电视机", "examples": [] }
    ]
  },
  {
    "id": "greet", "word": "greet", "phonetic": "/ɡriːt/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "问候，招呼；反应", "examples": [] }
    ]
  },
  {
    "id": "opt", "word": "opt", "phonetic": "/ɑːpt/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "选择", "examples": [] }
    ]
  },
  {
    "id": "pile", "word": "pile", "phonetic": "/paɪl/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "堆", "examples": [] },
      { "pos": "v.", "zh": "堆叠，累积", "examples": [] }
    ]
  },
  {
    "id": "catch", "word": "catch", "phonetic": "/kætʃ/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "捉住；赶上；领会", "examples": [] }
    ]
  },
  {
    "id": "proportion", "word": "proportion", "phonetic": "/prəˈpɔːʃən/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "比，比率，部分", "examples": [] }
    ]
  },
  {
    "id": "defend", "word": "defend", "phonetic": "/dɪˈfend/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "保卫，防守", "examples": [] }
    ]
  },
  {
    "id": "aloud", "word": "aloud", "phonetic": "/əˈlaʊd/", "unit": 12,
    "senses": [
      { "pos": "adv.", "zh": "出声地，大声地", "examples": [] }
    ]
  },
  {
    "id": "student", "word": "student", "phonetic": "/ˈstjuːdənt/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "学生；研究生，学者", "examples": [] }
    ]
  },
  {
    "id": "block", "word": "block", "phonetic": "/blɒk/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "街区", "examples": [] },
      { "pos": "v.", "zh": "堵塞，拦阻", "examples": [] }
    ]
  },
  {
    "id": "curiosity", "word": "curiosity", "phonetic": "/ˌkjʊərɪˈɒsɪti/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "好奇，好奇心；珍品", "examples": [] }
    ]
  },
  {
    "id": "league", "word": "league", "phonetic": "/liːɡ/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "同盟，联盟；联合会", "examples": [] }
    ]
  },
  {
    "id": "advanced", "word": "advanced", "phonetic": "/ədˈvɑːnst/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "先进的；高级的", "examples": [] }
    ]
  },
  {
    "id": "dilemma", "word": "dilemma", "phonetic": "/dɪˈlemə/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "（进退两难的）困境", "examples": [] }
    ]
  },
  {
    "id": "second-hand", "word": "second-hand", "phonetic": "/ˌsekənd ˈhænd/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "二手的，用过的；间接的", "examples": [] },
      { "pos": "adv.", "zh": "间接地", "examples": [] }
    ]
  },
  {
    "id": "apple", "word": "apple", "phonetic": "/ˈæpl/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "苹果，苹果树", "examples": [] }
    ]
  },
  {
    "id": "chase", "word": "chase", "phonetic": "/tʃeɪs/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "追逐，追赶，追求", "examples": [] }
    ]
  },
  {
    "id": "standpoint", "word": "standpoint", "phonetic": "/ˈstændpɔɪnt/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "立场，观点", "examples": [] }
    ]
  },
  {
    "id": "bearing", "word": "bearing", "phonetic": "/ˈberɪŋ/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "关系，影响；举止；轴承", "examples": [] }
    ]
  },
  {
    "id": "whisky", "word": "whisky", "phonetic": "/ˈwɪski/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "威士忌酒", "examples": [] }
    ]
  },
  {
    "id": "copyright", "word": "copyright", "phonetic": "/ˈkɑːpiraɪt/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "版权，著作权", "examples": [] }
    ]
  },
  {
    "id": "palace", "word": "palace", "phonetic": "/ˈpælɪs/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "宫，宫殿", "examples": [] }
    ]
  },
  {
    "id": "balcony", "word": "balcony", "phonetic": "/ˈbælkəni/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "阳台；（剧院的）楼座", "examples": [] }
    ]
  },
  {
    "id": "cashier", "word": "cashier", "phonetic": "/kæˈʃɪr/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "收银员，出纳", "examples": [] }
    ]
  },
  {
    "id": "exhibition", "word": "exhibition", "phonetic": "/ˌeksɪˈbɪʃən/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "展览，陈列；展览会", "examples": [] }
    ]
  },
  {
    "id": "straightforward", "word": "straightforward", "phonetic": "/ˌstreɪtˈfɔːrwərd/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "简单的，易懂的；坦率的", "examples": [] }
    ]
  },
  {
    "id": "separate", "word": "separate", "phonetic": "adj. /ˈseprət/；v. /ˈsepəreɪt/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "分离的；个别的", "examples": [] },
      { "pos": "v.", "zh": "使分开；区分", "examples": [] }
    ]
  },
  {
    "id": "soul", "word": "soul", "phonetic": "/səʊl/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "灵魂；精神；人", "examples": [] }
    ]
  },
  {
    "id": "problem", "word": "problem", "phonetic": "/ˈprɒbləm/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "问题；习题，问题", "examples": [] }
    ]
  },
  {
    "id": "pearl", "word": "pearl", "phonetic": "/pɜːl/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "珍珠；珍珠母", "examples": [] }
    ]
  },
  {
    "id": "bully", "word": "bully", "phonetic": "/ˈbʊli/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "欺负，霸凌", "examples": [] },
      { "pos": "n.", "zh": "欺凌弱小者", "examples": [] }
    ]
  },
  {
    "id": "target", "word": "target", "phonetic": "/ˈtɑːɡɪt/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "靶，标的；目标", "examples": [] }
    ]
  },
  {
    "id": "forward", "word": "forward", "phonetic": "/ˈfɔːwəd/", "unit": 12,
    "senses": [
      { "pos": "adv.", "zh": "向前；今后，往后", "examples": [] }
    ]
  },
  {
    "id": "diagram", "word": "diagram", "phonetic": "/ˈdaɪəɡræm/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "图解，图表，简图", "examples": [] }
    ]
  },
  {
    "id": "corresponding", "word": "corresponding", "phonetic": "/ˌkɒrɪsˈpɒndɪŋ/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "相应的；符合的", "examples": [] }
    ]
  },
  {
    "id": "frequent", "word": "frequent", "phonetic": "/ˈfriːkwənt/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "时常发生的；经常的", "examples": [] }
    ]
  },
  {
    "id": "home", "word": "home", "phonetic": "/həʊm/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "家；家乡", "examples": [] },
      { "pos": "adj.", "zh": "家庭的", "examples": [] }
    ]
  },
  {
    "id": "rail", "word": "rail", "phonetic": "/reɪl/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "横条，横杆；铁轨", "examples": [] }
    ]
  },
  {
    "id": "boundary", "word": "boundary", "phonetic": "/ˈbaʊndəri/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "分界线，边界", "examples": [] }
    ]
  },
  {
    "id": "vinegar", "word": "vinegar", "phonetic": "/ˈvɪnɪɡə/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "醋", "examples": [] }
    ]
  },
  {
    "id": "wild", "word": "wild", "phonetic": "/waɪld/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "野生的；野蛮的", "examples": [] }
    ]
  },
  {
    "id": "settle", "word": "settle", "phonetic": "/ˈsetl/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "安排；安放；调停；解决；定居", "examples": [] }
    ]
  },
  {
    "id": "response", "word": "response", "phonetic": "/rɪsˈpɒns/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "作答，回答；响应", "examples": [] }
    ]
  },
  {
    "id": "excuse", "word": "excuse", "phonetic": "v. /ɪkˈskjuːz/；n. /ɪkˈskjuːs/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "原谅；免除", "examples": [] },
      { "pos": "n.", "zh": "借口", "examples": [] }
    ]
  },
  {
    "id": "whereas", "word": "whereas", "phonetic": "/ˌwerˈæz/", "unit": 12,
    "senses": [
      { "pos": "conj.", "zh": "然而，而；鉴于", "examples": [] }
    ]
  },
  {
    "id": "dock", "word": "dock", "phonetic": "/dɒk/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "船坞；码头；船厂", "examples": [] }
    ]
  },
  {
    "id": "trial", "word": "trial", "phonetic": "/ˈtraɪəl/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "试，试验；审判", "examples": [] }
    ]
  },
  {
    "id": "teller", "word": "teller", "phonetic": "/ˈtelər/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "（银行的）出纳员；讲述者", "examples": [] }
    ]
  },
  {
    "id": "penalize", "word": "penalize", "phonetic": "/ˈpiːnəlaɪz/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "处罚；使处于不利地位", "examples": [] }
    ]
  },
  {
    "id": "drip", "word": "drip", "phonetic": "/drɪp/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "滴下；漏水", "examples": [] },
      { "pos": "n.", "zh": "水滴", "examples": [] }
    ]
  },
  {
    "id": "violin", "word": "violin", "phonetic": "/ˌvaɪəˈlɪn/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "小提琴", "examples": [] }
    ]
  },
  {
    "id": "ordinary", "word": "ordinary", "phonetic": "/ˈɔːdɪnəri/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "平常的；平凡的", "examples": [] }
    ]
  },
  {
    "id": "overcoat", "word": "overcoat", "phonetic": "/ˈəʊvəkəʊt/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "外衣，大衣", "examples": [] }
    ]
  },
  {
    "id": "contrary", "word": "contrary", "phonetic": "/ˈkɒntrəri/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "相反的", "examples": [] },
      { "pos": "n.", "zh": "相反", "examples": [] }
    ]
  },
  {
    "id": "performance", "word": "performance", "phonetic": "/pəˈfɔːməns/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "履行；演出；行为", "examples": [] }
    ]
  },
  {
    "id": "late", "word": "late", "phonetic": "/leɪt/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "迟的", "examples": [] },
      { "pos": "adv.", "zh": "迟，晚", "examples": [] }
    ]
  },
  {
    "id": "torture", "word": "torture", "phonetic": "/ˈtɔːtʃə/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "拷问；折磨", "examples": [] },
      { "pos": "v.", "zh": "拷打", "examples": [] }
    ]
  },
  {
    "id": "outcome", "word": "outcome", "phonetic": "/ˈaʊtkʌm/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "结果，后果，成果", "examples": [] }
    ]
  },
  {
    "id": "during", "word": "during", "phonetic": "/ˈdjʊərɪŋ/", "unit": 12,
    "senses": [
      { "pos": "prep.", "zh": "在…期间", "examples": [] }
    ]
  },
  {
    "id": "property", "word": "property", "phonetic": "/ˈprɒpəti/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "财产，资产；性质", "examples": [] }
    ]
  },
  {
    "id": "privacy", "word": "privacy", "phonetic": "/ˈpraɪvəsi/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "隐私，私生活；清静", "examples": [] }
    ]
  },
  {
    "id": "marital", "word": "marital", "phonetic": "/ˈmærɪtl/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "婚姻的", "examples": [] }
    ]
  },
  {
    "id": "above", "word": "above", "phonetic": "/əˈbʌv/", "unit": 12,
    "senses": [
      { "pos": "prep.", "zh": "在…上面；高于", "examples": [] }
    ]
  },
  {
    "id": "canteen", "word": "canteen", "phonetic": "/kænˈtiːn/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "小卖部；临时餐室", "examples": [] }
    ]
  },
  {
    "id": "big", "word": "big", "phonetic": "/bɪɡ/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "大的，巨大的（3 个字母）", "examples": [] }
    ]
  },
  {
    "id": "provision", "word": "provision", "phonetic": "/prəˈvɪʒən/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "供应；预备；存粮", "examples": [] }
    ]
  },
  {
    "id": "round", "word": "round", "phonetic": "/raʊnd/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "圆的", "examples": [] },
      { "pos": "n.", "zh": "兜圈；一轮", "examples": [] },
      { "pos": "prep.", "zh": "围绕", "examples": [] }
    ]
  },
  {
    "id": "knot", "word": "knot", "phonetic": "/nɒt/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "（绳的）结，（树的）节", "examples": [] }
    ]
  },
  {
    "id": "count", "word": "count", "phonetic": "/kaʊnt/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "计算；数，计数", "examples": [] }
    ]
  },
  {
    "id": "awesome", "word": "awesome", "phonetic": "/ˈɔːsəm/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "极好的；令人惊叹的", "examples": [] }
    ]
  },
  {
    "id": "wedding", "word": "wedding", "phonetic": "/ˈwedɪŋ/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "婚礼", "examples": [] }
    ]
  },
  {
    "id": "ugly", "word": "ugly", "phonetic": "/ˈʌɡli/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "丑陋的；可怕的", "examples": [] }
    ]
  },
  {
    "id": "habitat", "word": "habitat", "phonetic": "/ˈhæbɪtæt/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "（动植物的）栖息地", "examples": [] }
    ]
  },
  {
    "id": "ongoing", "word": "ongoing", "phonetic": "/ˈɑːnɡoʊɪŋ/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "正在进行的，持续的", "examples": [] }
    ]
  },
  {
    "id": "noise", "word": "noise", "phonetic": "/nɔɪz/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "喧闹声；响声；噪声", "examples": [] }
    ]
  },
  {
    "id": "objective", "word": "objective", "phonetic": "/əbˈdʒektɪv/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "客观的；无偏见的", "examples": [] }
    ]
  },
  {
    "id": "exploit", "word": "exploit", "phonetic": "/ɪksˈplɔɪt/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "剥削；利用；开拓", "examples": [] }
    ]
  },
  {
    "id": "hug", "word": "hug", "phonetic": "/hʌɡ/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "拥抱，抱住", "examples": [] },
      { "pos": "n.", "zh": "拥抱", "examples": [] }
    ]
  },
  {
    "id": "seal", "word": "seal", "phonetic": "/siːl/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "封，密封", "examples": [] },
      { "pos": "n.", "zh": "封蜡；印记", "examples": [] },
      { "pos": "n.", "zh": "海豹", "examples": [] }
    ]
  },
  {
    "id": "coverage", "word": "coverage", "phonetic": "/ˈkʌvərɪdʒ/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "新闻报道；覆盖范围", "examples": [] }
    ]
  },
  {
    "id": "unique", "word": "unique", "phonetic": "/juːˈniːk/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "唯一的，独一无二的", "examples": [] }
    ]
  },
  {
    "id": "add", "word": "add", "phonetic": "/æd/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "添加，附加，掺加", "examples": [] }
    ]
  },
  {
    "id": "inherit", "word": "inherit", "phonetic": "/ɪnˈherɪt/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "继承（传统等）", "examples": [] }
    ]
  },
  {
    "id": "sugar", "word": "sugar", "phonetic": "/ˈʃʊɡə/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "糖", "examples": [] }
    ]
  },
  {
    "id": "adventure", "word": "adventure", "phonetic": "/ədˈventʃə/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "冒险；惊险活动", "examples": [] }
    ]
  },
  {
    "id": "brain", "word": "brain", "phonetic": "/breɪn/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "脑，脑髓；脑力", "examples": [] }
    ]
  },
  {
    "id": "outer", "word": "outer", "phonetic": "/ˈaʊtə/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "外面的，外层的", "examples": [] }
    ]
  },
  {
    "id": "leg", "word": "leg", "phonetic": "/leɡ/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "腿，腿部", "examples": [] }
    ]
  },
  {
    "id": "tolerance", "word": "tolerance", "phonetic": "/ˈtɒlərəns/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "忍受，容忍；公差", "examples": [] }
    ]
  },
  {
    "id": "brunch", "word": "brunch", "phonetic": "/brʌntʃ/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "早午餐", "examples": [] }
    ]
  },
  {
    "id": "coil", "word": "coil", "phonetic": "/kɔɪl/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "（一）卷；线圈", "examples": [] },
      { "pos": "v.", "zh": "卷", "examples": [] }
    ]
  },
  {
    "id": "banner", "word": "banner", "phonetic": "/ˈbænə/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "旗，旗帜，横幅", "examples": [] }
    ]
  },
  {
    "id": "panel", "word": "panel", "phonetic": "/ˈpænl/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "专门小组；面，板", "examples": [] }
    ]
  },
  {
    "id": "neither", "word": "neither", "phonetic": "/ˈniːðə/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "（两者）都不的", "examples": [] },
      { "pos": "conj.", "zh": "也不", "examples": [] }
    ]
  },
  {
    "id": "daughter", "word": "daughter", "phonetic": "/ˈdɔːtə/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "女儿", "examples": [] }
    ]
  },
  {
    "id": "omission", "word": "omission", "phonetic": "/əˈmɪʃn/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "省略，遗漏", "examples": [] }
    ]
  },
  {
    "id": "weather", "word": "weather", "phonetic": "/ˈweðə/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "天气", "examples": [] }
    ]
  },
  {
    "id": "intellectual", "word": "intellectual", "phonetic": "/ˌɪntɪˈlektjuəl/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "知识分子", "examples": [] },
      { "pos": "adj.", "zh": "智力的", "examples": [] }
    ]
  },
  {
    "id": "abolition", "word": "abolition", "phonetic": "/ˌæbəˈlɪʃn/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "废除，废止", "examples": [] }
    ]
  },
  {
    "id": "victim", "word": "victim", "phonetic": "/ˈvɪktɪm/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "牺牲者，受害者", "examples": [] }
    ]
  },
  {
    "id": "underwear", "word": "underwear", "phonetic": "/ˈʌndərwer/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "内衣", "examples": [] }
    ]
  },
  {
    "id": "sin", "word": "sin", "phonetic": "/sɪn/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "罪，罪孽", "examples": [] },
      { "pos": "v.", "zh": "犯罪", "examples": [] }
    ]
  },
  {
    "id": "drown", "word": "drown", "phonetic": "/draʊn/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "淹死，溺死", "examples": [] }
    ]
  },
  {
    "id": "violence", "word": "violence", "phonetic": "/ˈvaɪələns/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "猛烈，激烈；暴力", "examples": [] }
    ]
  },
  {
    "id": "moreover", "word": "moreover", "phonetic": "/mɔːˈrəʊvə/", "unit": 12,
    "senses": [
      { "pos": "adv.", "zh": "再者，加之，此外", "examples": [] }
    ]
  },
  {
    "id": "ticket", "word": "ticket", "phonetic": "/ˈtɪkɪt/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "票，券；纲领；传票", "examples": [] }
    ]
  },
  {
    "id": "claw", "word": "claw", "phonetic": "/klɔː/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "爪，脚爪，螯", "examples": [] }
    ]
  },
  {
    "id": "congratulate", "word": "congratulate", "phonetic": "/kənˈɡrætjʊleɪt/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "祝贺，向…道喜", "examples": [] }
    ]
  },
  {
    "id": "freshman", "word": "freshman", "phonetic": "/ˈfreʃmən/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "（大学）一年级学生，新生", "examples": [] }
    ]
  },
  {
    "id": "hear", "word": "hear", "phonetic": "/hɪə/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "听见；审讯；听说", "examples": [] }
    ]
  },
  {
    "id": "dim", "word": "dim", "phonetic": "/dɪm/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "昏暗的；朦胧的", "examples": [] }
    ]
  },
  {
    "id": "skyscraper", "word": "skyscraper", "phonetic": "/ˈskaɪskreɪpər/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "摩天大楼", "examples": [] }
    ]
  },
  {
    "id": "ceiling", "word": "ceiling", "phonetic": "/ˈsiːlɪŋ/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "天花板，顶蓬", "examples": [] }
    ]
  },
  {
    "id": "giant", "word": "giant", "phonetic": "/ˈdʒaɪənt/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "巨人；巨物", "examples": [] }
    ]
  },
  {
    "id": "inch", "word": "inch", "phonetic": "/ɪntʃ/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "英寸", "examples": [] }
    ]
  },
  {
    "id": "slip", "word": "slip", "phonetic": "/slɪp/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "滑跤；滑落；溜", "examples": [] }
    ]
  },
  {
    "id": "tap", "word": "tap", "phonetic": "/tæp/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "水龙头；塞子", "examples": [] },
      { "pos": "v.", "zh": "轻叩，轻敲；开发", "examples": [] },
      { "pos": "n.", "zh": "轻叩", "examples": [] }
    ]
  },
  {
    "id": "particular", "word": "particular", "phonetic": "/pəˈtɪkjʊlə/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "特殊的；特定的", "examples": [] }
    ]
  },
  {
    "id": "duty", "word": "duty", "phonetic": "/ˈdjuːti/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "职责；责任；税", "examples": [] }
    ]
  },
  {
    "id": "fetch", "word": "fetch", "phonetic": "/fetʃ/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "拿来；请来，接去", "examples": [] }
    ]
  },
  {
    "id": "yourselves", "word": "yourselves", "phonetic": "/jɔːrˈselvz/", "unit": 12,
    "senses": [
      { "pos": "pron.", "zh": "你们自己", "examples": [] }
    ]
  },
  {
    "id": "attractive", "word": "attractive", "phonetic": "/əˈtræktɪv/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "有吸引力的", "examples": [] }
    ]
  },
  {
    "id": "enough", "word": "enough", "phonetic": "/ɪˈnʌf/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "足够的", "examples": [] },
      { "pos": "adv.", "zh": "足够地", "examples": [] }
    ]
  },
  {
    "id": "instruct", "word": "instruct", "phonetic": "/ɪnˈstrʌkt/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "教；指示；通知", "examples": [] }
    ]
  },
  {
    "id": "order", "word": "order", "phonetic": "/ˈɔːdə/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "次序；整齐", "examples": [] },
      { "pos": "v.", "zh": "命令", "examples": [] }
    ]
  },
  {
    "id": "vary", "word": "vary", "phonetic": "/ˈveəri/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "改变；使多样化", "examples": [] }
    ]
  },
  {
    "id": "sow", "word": "sow", "phonetic": "/səʊ/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "播（种）；播种", "examples": [] }
    ]
  },
  {
    "id": "weaken", "word": "weaken", "phonetic": "/ˈwiːkən/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "削弱；变弱", "examples": [] }
    ]
  },
  {
    "id": "close", "word": "close", "phonetic": "v. /kləʊz/；adj. /kləʊs/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "关，闭；结束", "examples": [] },
      { "pos": "adj.", "zh": "近的；亲密的", "examples": [] }
    ]
  },
  {
    "id": "rally", "word": "rally", "phonetic": "/ˈræli/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "集会；（汽车）拉力赛", "examples": [] },
      { "pos": "v.", "zh": "集合，团结；恢复，振作", "examples": [] }
    ]
  },
  {
    "id": "hospital", "word": "hospital", "phonetic": "/ˈhɒspɪtl/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "医院", "examples": [] }
    ]
  },
  {
    "id": "conquest", "word": "conquest", "phonetic": "/ˈkɒŋkwest/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "攻取，征服；克服", "examples": [] }
    ]
  },
  {
    "id": "arithmetic", "word": "arithmetic", "phonetic": "/əˈrɪθmətɪk/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "算术，四则运算", "examples": [] }
    ]
  },
  {
    "id": "webcast", "word": "webcast", "phonetic": "/ˈwebkæst/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "网络直播，网络播放", "examples": [] }
    ]
  },
  {
    "id": "hay", "word": "hay", "phonetic": "/heɪ/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "干草", "examples": [] }
    ]
  },
  {
    "id": "button", "word": "button", "phonetic": "/ˈbʌtn/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "扣子；按钮", "examples": [] },
      { "pos": "v.", "zh": "扣紧", "examples": [] }
    ]
  },
  {
    "id": "seek", "word": "seek", "phonetic": "/siːk/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "寻找，探索；试图", "examples": [] }
    ]
  },
  {
    "id": "hammer", "word": "hammer", "phonetic": "/ˈhæmə/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "锤，榔头", "examples": [] },
      { "pos": "v.", "zh": "锤击", "examples": [] }
    ]
  },
  {
    "id": "courage", "word": "courage", "phonetic": "/ˈkʌrɪdʒ/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "勇气，胆量，胆识", "examples": [] }
    ]
  },
  {
    "id": "conscientious", "word": "conscientious", "phonetic": "/ˌkɑːnʃiˈenʃəs/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "认真的，尽责的", "examples": [] }
    ]
  },
  {
    "id": "refreshment", "word": "refreshment", "phonetic": "/rɪˈfreʃmənt/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "茶点，点心，便餐", "examples": [] }
    ]
  },
  {
    "id": "garment", "word": "garment", "phonetic": "/ˈɡɑːrmənt/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "（一件）衣服", "examples": [] }
    ]
  },
  {
    "id": "heavy", "word": "heavy", "phonetic": "/ˈhevi/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "重的；大的；充满的", "examples": [] }
    ]
  },
  {
    "id": "err", "word": "err", "phonetic": "/er/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "犯错，出差错", "examples": [] }
    ]
  },
  {
    "id": "force", "word": "force", "phonetic": "/fɔːs/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "强迫", "examples": [] },
      { "pos": "n.", "zh": "力，力量", "examples": [] }
    ]
  },
  {
    "id": "example", "word": "example", "phonetic": "/ɪɡˈzɑːmpl/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "例子，实例；模范", "examples": [] }
    ]
  },
  {
    "id": "vapor", "word": "vapor", "phonetic": "/ˈveɪpə/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "汽，蒸气", "examples": [] }
    ]
  },
  {
    "id": "destroy", "word": "destroy", "phonetic": "/dɪsˈtrɔɪ/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "破坏；消灭；打破", "examples": [] }
    ]
  },
  {
    "id": "cloud", "word": "cloud", "phonetic": "/klaʊd/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "云；云状物；阴影", "examples": [] }
    ]
  },
  {
    "id": "elimination", "word": "elimination", "phonetic": "/ɪˌlɪmɪˈneɪʃən/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "消灭，排除，消除", "examples": [] }
    ]
  },
  {
    "id": "attendant", "word": "attendant", "phonetic": "/əˈtendənt/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "服务员；随从", "examples": [] }
    ]
  },
  {
    "id": "positive", "word": "positive", "phonetic": "/ˈpɒzətɪv/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "确定的；积极的", "examples": [] }
    ]
  },
  {
    "id": "candidate", "word": "candidate", "phonetic": "/ˈkændɪdɪt/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "候选人；投考者", "examples": [] }
    ]
  },
  {
    "id": "surge", "word": "surge", "phonetic": "/sɜːrdʒ/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "激增，猛涨；汹涌", "examples": [] },
      { "pos": "v.", "zh": "激增；汹涌，蜂拥", "examples": [] }
    ]
  },
  {
    "id": "specify", "word": "specify", "phonetic": "/ˈspesɪfaɪ/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "指定，详细说明", "examples": [] }
    ]
  },
  {
    "id": "she", "word": "she", "phonetic": "/ʃiː/", "unit": 12,
    "senses": [
      { "pos": "pron.", "zh": "（主格）她", "examples": [] }
    ]
  },
  {
    "id": "newspaper", "word": "newspaper", "phonetic": "/ˈnjuːspeɪpə/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "报纸，报", "examples": [] }
    ]
  },
  {
    "id": "blast", "word": "blast", "phonetic": "/blɑːst/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "爆炸，冲击波", "examples": [] },
      { "pos": "v.", "zh": "炸", "examples": [] }
    ]
  },
  {
    "id": "materialism", "word": "materialism", "phonetic": "/məˈtɪəriəlɪzəm/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "唯物主义", "examples": [] }
    ]
  },
  {
    "id": "hurry", "word": "hurry", "phonetic": "/ˈhʌri/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "赶紧，匆忙；催促", "examples": [] }
    ]
  },
  {
    "id": "diary", "word": "diary", "phonetic": "/ˈdaɪəri/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "日记，日记簿", "examples": [] }
    ]
  },
  {
    "id": "thing", "word": "thing", "phonetic": "/θɪŋ/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "物；用品；事；情况", "examples": [] }
    ]
  },
  {
    "id": "succession", "word": "succession", "phonetic": "/səkˈseʃən/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "连续；继任，继承", "examples": [] }
    ]
  },
  {
    "id": "posture", "word": "posture", "phonetic": "/ˈpɑːstʃər/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "姿势，体态；态度", "examples": [] }
    ]
  },
  {
    "id": "breathe", "word": "breathe", "phonetic": "/briːð/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "呼吸", "examples": [] }
    ]
  },
  {
    "id": "vessel", "word": "vessel", "phonetic": "/ˈvesl/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "容器；船，飞船；管", "examples": [] }
    ]
  },
  {
    "id": "preferable", "word": "preferable", "phonetic": "/ˈprefərəbl/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "更可取的，更好的", "examples": [] }
    ]
  },
  {
    "id": "respond", "word": "respond", "phonetic": "/rɪsˈpɒnd/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "作答；响应", "examples": [] }
    ]
  },
  {
    "id": "two", "word": "two", "phonetic": "/tuː/", "unit": 12,
    "senses": [
      { "pos": "num.", "zh": "二，两个", "examples": [] }
    ]
  },
  {
    "id": "radical", "word": "radical", "phonetic": "/ˈrædɪkl/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "根本的，彻底的；激进的", "examples": [] },
      { "pos": "n.", "zh": "激进分子", "examples": [] }
    ]
  },
  {
    "id": "absolute", "word": "absolute", "phonetic": "/ˈæbsəluːt/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "绝对的；纯粹的", "examples": [] }
    ]
  },
  {
    "id": "rhythm", "word": "rhythm", "phonetic": "/ˈrɪðəm/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "韵律，格律；节奏", "examples": [] }
    ]
  },
  {
    "id": "intense", "word": "intense", "phonetic": "/ɪnˈtens/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "强烈的；紧张的", "examples": [] }
    ]
  },
  {
    "id": "forum", "word": "forum", "phonetic": "/ˈfɔːrəm/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "论坛，讨论会", "examples": [] }
    ]
  },
  {
    "id": "triangle", "word": "triangle", "phonetic": "/ˈtraɪæŋɡl/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "三角（形）", "examples": [] }
    ]
  },
  {
    "id": "group", "word": "group", "phonetic": "/ɡruːp/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "小组，群", "examples": [] },
      { "pos": "v.", "zh": "聚集", "examples": [] }
    ]
  },
  {
    "id": "ceremony", "word": "ceremony", "phonetic": "/ˈserɪməni/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "典礼，仪式；礼节", "examples": [] }
    ]
  },
  {
    "id": "class", "word": "class", "phonetic": "/klɑːs/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "班，班级；阶级", "examples": [] }
    ]
  },
  {
    "id": "bowl", "word": "bowl", "phonetic": "/bəʊl/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "碗，钵；碗状物", "examples": [] }
    ]
  },
  {
    "id": "moist", "word": "moist", "phonetic": "/mɔɪst/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "湿润的；多雨的", "examples": [] }
    ]
  },
  {
    "id": "locate", "word": "locate", "phonetic": "/ləʊˈkeɪt/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "探明，找出，查出；（be located）位于", "examples": [] }
    ]
  },
  {
    "id": "Confucian", "word": "Confucian", "phonetic": "/kənˈfjuːʃn/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "孔子的，儒家的", "examples": [] },
      { "pos": "n.", "zh": "儒家学者", "examples": [] }
    ]
  },
  {
    "id": "take", "word": "take", "phonetic": "/teɪk/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "拿；抓；拿走；吃；花费（时间）；乘坐", "examples": [] }
    ]
  },
  {
    "id": "evolve", "word": "evolve", "phonetic": "/ɪˈvɒlv/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "使进化；使发展", "examples": [] }
    ]
  },
  {
    "id": "superficial", "word": "superficial", "phonetic": "/sjuːpəˈfɪʃəl/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "表面的；肤浅的", "examples": [] }
    ]
  },
  {
    "id": "conquer", "word": "conquer", "phonetic": "/ˈkɒŋkə/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "征服，战胜；破除", "examples": [] }
    ]
  },
  {
    "id": "probable", "word": "probable", "phonetic": "/ˈprɒbəbl/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "或有的；大概的", "examples": [] }
    ]
  },
  {
    "id": "heat", "word": "heat", "phonetic": "/hiːt/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "热，炎热", "examples": [] },
      { "pos": "v.", "zh": "变热", "examples": [] }
    ]
  },
  {
    "id": "subject", "word": "subject", "phonetic": "/ˈsʌbdʒɪkt/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "题目；学科；主语", "examples": [] }
    ]
  },
  {
    "id": "pour", "word": "pour", "phonetic": "/pɔː/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "灌，倒；倾泻", "examples": [] }
    ]
  },
  {
    "id": "blade", "word": "blade", "phonetic": "/bleɪd/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "刀刃，刀片；叶片", "examples": [] }
    ]
  },
  {
    "id": "fur", "word": "fur", "phonetic": "/fɜː/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "软毛；毛皮，裘皮", "examples": [] }
    ]
  },
  {
    "id": "extent", "word": "extent", "phonetic": "/ɪksˈtent/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "广度；范围；程度", "examples": [] }
    ]
  },
  {
    "id": "folk", "word": "folk", "phonetic": "/fəʊk/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "人们，家属，亲属", "examples": [] },
      { "pos": "adj.", "zh": "民间的", "examples": [] }
    ]
  },
  {
    "id": "object", "word": "object", "phonetic": "n. /ˈɒbdʒɪkt/；v. /əbˈdʒekt/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "物，物体；目的", "examples": [] },
      { "pos": "v.", "zh": "反对；抱反感", "examples": [] }
    ]
  },
  {
    "id": "transparent", "word": "transparent", "phonetic": "/trænsˈpærənt/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "透明的；易识破的", "examples": [] }
    ]
  },
  {
    "id": "niece", "word": "niece", "phonetic": "/niːs/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "侄女，外甥女", "examples": [] }
    ]
  },
  {
    "id": "damp", "word": "damp", "phonetic": "/dæmp/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "潮湿的，有湿气的", "examples": [] }
    ]
  },
  {
    "id": "January", "word": "January", "phonetic": "/ˈdʒænjuəri/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "一月", "examples": [] }
    ]
  },
  {
    "id": "magazine", "word": "magazine", "phonetic": "/ˌmæɡəˈziːn/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "杂志，期刊", "examples": [] }
    ]
  },
  {
    "id": "afford", "word": "afford", "phonetic": "/əˈfɔːrd/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "买得起；负担得起", "examples": [
        { "en": "Many students cannot afford to rent a flat near the campus.", "zh": "很多学生租不起学校附近的公寓。", "hl": "afford" }
      ] }
    ]
  },
  {
    "id": "rational", "word": "rational", "phonetic": "/ˈræʃənl/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "理性的；出于理性的", "examples": [] }
    ]
  },
  {
    "id": "eternal", "word": "eternal", "phonetic": "/ɪˈtɜːrnl/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "永恒的，永久的", "examples": [] }
    ]
  },
  {
    "id": "official", "word": "official", "phonetic": "/əˈfɪʃəl/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "官员的；官方的", "examples": [] }
    ]
  },
  {
    "id": "salary", "word": "salary", "phonetic": "/ˈsæləri/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "薪金，薪水", "examples": [] }
    ]
  },
  {
    "id": "tip", "word": "tip", "phonetic": "/tɪp/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "梢，末端，尖端", "examples": [] },
      { "pos": "n.", "zh": "小费；提示", "examples": [] },
      { "pos": "v.", "zh": "给小费；轻击", "examples": [] }
    ]
  },
  {
    "id": "brick", "word": "brick", "phonetic": "/brɪk/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "砖，砖块；砖状物", "examples": [] }
    ]
  },
  {
    "id": "swipe", "word": "swipe", "phonetic": "/swaɪp/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "刷（卡）；（在屏幕上）滑动；挥打", "examples": [] }
    ]
  },
  {
    "id": "socialism", "word": "socialism", "phonetic": "/ˈsəʊʃəlɪzəm/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "社会主义", "examples": [] }
    ]
  },
  {
    "id": "provided", "word": "provided", "phonetic": "/prɜːˈvaɪdɪd/", "unit": 12,
    "senses": [
      { "pos": "conj.", "zh": "以…为条件", "examples": [] }
    ]
  },
  {
    "id": "household", "word": "household", "phonetic": "/ˈhaʊshəʊld/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "家庭，户；家务", "examples": [] }
    ]
  },
  {
    "id": "sting", "word": "sting", "phonetic": "/stɪŋ/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "刺；刺痛", "examples": [] },
      { "pos": "n.", "zh": "刺", "examples": [] }
    ]
  },
  {
    "id": "extension", "word": "extension", "phonetic": "/ɪksˈtenʃən/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "延长部分；伸展", "examples": [] }
    ]
  },
  {
    "id": "dormitory", "word": "dormitory", "phonetic": "/ˈdɔːmɪtri/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "集体寝室；宿舍", "examples": [] }
    ]
  },
  {
    "id": "hollow", "word": "hollow", "phonetic": "/ˈhɒləʊ/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "空心的，中空的；空洞的", "examples": [] }
    ]
  },
  {
    "id": "incentive", "word": "incentive", "phonetic": "/ɪnˈsentɪv/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "激励，鼓励，动力", "examples": [] }
    ]
  },
  {
    "id": "generation", "word": "generation", "phonetic": "/ˌdʒenəˈreɪʃən/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "一代（人）；产生", "examples": [] }
    ]
  },
  {
    "id": "commitment", "word": "commitment", "phonetic": "/kəˈmɪtmənt/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "承诺，保证；投入，奉献", "examples": [] }
    ]
  },
  {
    "id": "headline", "word": "headline", "phonetic": "/ˈhedlaɪn/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "大字标题；新闻提要", "examples": [] }
    ]
  },
  {
    "id": "literacy", "word": "literacy", "phonetic": "/ˈlɪtərəsi/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "读写能力，识字", "examples": [] }
    ]
  },
  {
    "id": "innocent", "word": "innocent", "phonetic": "/ˈɪnəsnt/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "清白的，幼稚的；无罪的；天真的", "examples": [] }
    ]
  },
  {
    "id": "volcanic", "word": "volcanic", "phonetic": "/vɑːlˈkænɪk/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "火山的", "examples": [] }
    ]
  },
  {
    "id": "wine", "word": "wine", "phonetic": "/waɪn/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "葡萄酒，果酒", "examples": [] }
    ]
  },
  {
    "id": "ashore", "word": "ashore", "phonetic": "/əˈʃɔːr/", "unit": 12,
    "senses": [
      { "pos": "adv.", "zh": "上岸，在岸上", "examples": [] }
    ]
  },
  {
    "id": "cooperate", "word": "cooperate", "phonetic": "/kəʊˈɒpəreɪt/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "合作，协作；配合", "examples": [] }
    ]
  },
  {
    "id": "dull", "word": "dull", "phonetic": "/dʌl/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "枯燥的；不鲜明的", "examples": [] }
    ]
  },
  {
    "id": "contract", "word": "contract", "phonetic": "/ˈkɒntrækt/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "契约，合同；婚约", "examples": [] }
    ]
  },
  {
    "id": "life", "word": "life", "phonetic": "/laɪf/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "生命；一生；寿命", "examples": [] }
    ]
  },
  {
    "id": "sympathetic", "word": "sympathetic", "phonetic": "/ˌsɪmpəˈθetɪk/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "同情的；和谐的", "examples": [] }
    ]
  },
  {
    "id": "tidy", "word": "tidy", "phonetic": "/ˈtaɪdi/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "整洁的；整齐的", "examples": [] }
    ]
  },
  {
    "id": "fork", "word": "fork", "phonetic": "/fɔːk/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "餐叉；叉；分叉", "examples": [] }
    ]
  },
  {
    "id": "brag", "word": "brag", "phonetic": "/bræɡ/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "吹嘘，夸耀", "examples": [] }
    ]
  },
  {
    "id": "recreation", "word": "recreation", "phonetic": "/ˌrekriˈeɪʃn/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "娱乐，消遣", "examples": [] }
    ]
  },
  {
    "id": "language", "word": "language", "phonetic": "/ˈlæŋɡwɪdʒ/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "语言，语言课程", "examples": [] }
    ]
  },
  {
    "id": "jaw", "word": "jaw", "phonetic": "/dʒɔː/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "颌，颚", "examples": [] }
    ]
  },
  {
    "id": "wave", "word": "wave", "phonetic": "/weɪv/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "波；波涛", "examples": [] },
      { "pos": "v.", "zh": "波动；挥手，招手", "examples": [] }
    ]
  },
  // ==================== List 13 ====================
  {
    "id": "highly", "word": "highly", "phonetic": "/ˈhaɪli/", "unit": 13,
    "senses": [
      { "pos": "adv.", "zh": "高度地，很，非常", "examples": [] }
    ]
  },
  {
    "id": "mop", "word": "mop", "phonetic": "/mɑːp/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "拖把", "examples": [] },
      { "pos": "v.", "zh": "用拖把拖；擦干", "examples": [] }
    ]
  },
  {
    "id": "world", "word": "world", "phonetic": "/wɜːld/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "世界；世人；世间", "examples": [] }
    ]
  },
  {
    "id": "view", "word": "view", "phonetic": "/vjuː/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "看；视力；风景", "examples": [] }
    ]
  },
  {
    "id": "scarcely", "word": "scarcely", "phonetic": "/ˈskeəsli/", "unit": 13,
    "senses": [
      { "pos": "adv.", "zh": "仅仅；几乎不", "examples": [] }
    ]
  },
  {
    "id": "a", "word": "a", "phonetic": "/ə/", "unit": 13,
    "senses": [
      { "pos": "art.", "zh": "一（个）；每一（个）", "examples": [] }
    ]
  },
  {
    "id": "underneath", "word": "underneath", "phonetic": "/ˌʌndəˈniːθ/", "unit": 13,
    "senses": [
      { "pos": "adv.", "zh": "在下面，在底下", "examples": [] }
    ]
  },
  {
    "id": "brandy", "word": "brandy", "phonetic": "/ˈbrændi/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "白兰地酒", "examples": [] }
    ]
  },
  {
    "id": "cookie", "word": "cookie", "phonetic": "/ˈkʊki/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "曲奇饼干", "examples": [] }
    ]
  },
  {
    "id": "implicit", "word": "implicit", "phonetic": "/ɪmˈplɪsɪt/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "含蓄的，暗含的；绝对的", "examples": [] }
    ]
  },
  {
    "id": "rat", "word": "rat", "phonetic": "/ræt/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "老鼠，耗子", "examples": [] }
    ]
  },
  {
    "id": "misery", "word": "misery", "phonetic": "/ˈmɪzəri/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "痛苦，苦难；穷困", "examples": [] }
    ]
  },
  {
    "id": "indeed", "word": "indeed", "phonetic": "/ɪnˈdiːd/", "unit": 13,
    "senses": [
      { "pos": "adv.", "zh": "真正地；确实", "examples": [] }
    ]
  },
  {
    "id": "resemble", "word": "resemble", "phonetic": "/rɪˈzembl/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "像，类似", "examples": [] }
    ]
  },
  {
    "id": "worm", "word": "worm", "phonetic": "/wɜːm/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "虫，蠕虫", "examples": [] }
    ]
  },
  {
    "id": "insurance", "word": "insurance", "phonetic": "/ɪnˈʃʊərəns/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "保险；保险费", "examples": [] }
    ]
  },
  {
    "id": "criminal", "word": "criminal", "phonetic": "/ˈkrɪmɪnl/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "犯人，罪犯，刑事犯", "examples": [] }
    ]
  },
  {
    "id": "seed", "word": "seed", "phonetic": "/siːd/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "种（子），籽，萌芽", "examples": [] }
    ]
  },
  {
    "id": "neck", "word": "neck", "phonetic": "/nek/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "颈，脖子", "examples": [] }
    ]
  },
  {
    "id": "gallon", "word": "gallon", "phonetic": "/ˈɡælən/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "加仑", "examples": [] }
    ]
  },
  {
    "id": "this", "word": "this", "phonetic": "/ðɪs/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "这；今", "examples": [] },
      { "pos": "pron.", "zh": "这", "examples": [] }
    ]
  },
  {
    "id": "sun", "word": "sun", "phonetic": "/sʌn/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "太阳，日", "examples": [] }
    ]
  },
  {
    "id": "customs", "word": "customs", "phonetic": "/ˈkʌstəmz/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "海关；关税", "examples": [] }
    ]
  },
  {
    "id": "conversation", "word": "conversation", "phonetic": "/ˌkɒnvəˈseɪʃən/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "会话，非正式会谈", "examples": [] }
    ]
  },
  {
    "id": "dad", "word": "dad", "phonetic": "/dæd/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "爸爸", "examples": [] }
    ]
  },
  {
    "id": "porter", "word": "porter", "phonetic": "/ˈpɔːtə/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "搬运工人", "examples": [] }
    ]
  },
  {
    "id": "shrink", "word": "shrink", "phonetic": "/ʃrɪŋk/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "收缩；缩小；退缩", "examples": [] }
    ]
  },
  {
    "id": "penetrate", "word": "penetrate", "phonetic": "/ˈpenɪtreɪt/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "穿过；穿入", "examples": [] }
    ]
  },
  {
    "id": "fast", "word": "fast", "phonetic": "/fɑːst/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "快的；偏快的", "examples": [] },
      { "pos": "adv.", "zh": "快", "examples": [] }
    ]
  },
  {
    "id": "playground", "word": "playground", "phonetic": "/ˈpleɪɡraʊnd/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "操场，运动场", "examples": [] }
    ]
  },
  {
    "id": "sore", "word": "sore", "phonetic": "/sɒ/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "痛的；恼火的", "examples": [] },
      { "pos": "n.", "zh": "疮", "examples": [] }
    ]
  },
  {
    "id": "have", "word": "have", "phonetic": "/hæv/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "有；吃", "examples": [] },
      { "pos": "aux.", "zh": "（用来构成完成时）已经", "examples": [] }
    ]
  },
  {
    "id": "high", "word": "high", "phonetic": "/haɪ/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "高的；高级的", "examples": [] },
      { "pos": "adv.", "zh": "高", "examples": [] }
    ]
  },
  {
    "id": "cancer", "word": "cancer", "phonetic": "/ˈkænsə/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "癌，癌症，肿瘤", "examples": [] }
    ]
  },
  {
    "id": "layoff", "word": "layoff", "phonetic": "/ˈleɪɔːf/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "裁员，（临时）解雇", "examples": [] }
    ]
  },
  {
    "id": "retain", "word": "retain", "phonetic": "/rɪˈteɪn/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "保持，保留，保有", "examples": [] }
    ]
  },
  {
    "id": "lunar", "word": "lunar", "phonetic": "/ˈluːnər/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "月球的，月亮的；阴历的", "examples": [] }
    ]
  },
  {
    "id": "cave", "word": "cave", "phonetic": "/keɪv/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "山洞，洞穴，窑洞", "examples": [] }
    ]
  },
  {
    "id": "beauty", "word": "beauty", "phonetic": "/ˈbjuːti/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "美，美丽；美人", "examples": [] }
    ]
  },
  {
    "id": "night", "word": "night", "phonetic": "/naɪt/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "夜，夜间", "examples": [] }
    ]
  },
  {
    "id": "cushion", "word": "cushion", "phonetic": "/ˈkʊʃən/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "垫子，坐垫，靠垫", "examples": [] }
    ]
  },
  {
    "id": "inclusive", "word": "inclusive", "phonetic": "/ɪnˈkluːsɪv/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "包括在内的；包容的", "examples": [] }
    ]
  },
  {
    "id": "down", "word": "down", "phonetic": "/daʊn/", "unit": 13,
    "senses": [
      { "pos": "adv.", "zh": "向下，在下面", "examples": [] }
    ]
  },
  {
    "id": "ore", "word": "ore", "phonetic": "/ɔː/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "矿，矿石，矿砂", "examples": [] }
    ]
  },
  {
    "id": "classroom", "word": "classroom", "phonetic": "/ˈklɑːsrʊm/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "教室，课堂", "examples": [] }
    ]
  },
  {
    "id": "ninth", "word": "ninth", "phonetic": "/naɪnθ/", "unit": 13,
    "senses": [
      { "pos": "num.", "zh": "第九；九分之一", "examples": [] }
    ]
  },
  {
    "id": "departure", "word": "departure", "phonetic": "/dɪˈpɑːtʃə/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "离开，出发，起程", "examples": [] }
    ]
  },
  {
    "id": "pepper", "word": "pepper", "phonetic": "/ˈpepə/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "胡椒，胡椒粉", "examples": [] }
    ]
  },
  {
    "id": "creep", "word": "creep", "phonetic": "/kriːp/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "爬行；缓慢地行进", "examples": [] }
    ]
  },
  {
    "id": "adjust", "word": "adjust", "phonetic": "/əˈdʒʌst/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "调整，调节；校正", "examples": [] }
    ]
  },
  {
    "id": "minus", "word": "minus", "phonetic": "/ˈmaɪnəs/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "负的", "examples": [] },
      { "pos": "prep.", "zh": "减（去）", "examples": [] }
    ]
  },
  {
    "id": "option", "word": "option", "phonetic": "/ˈɒpʃən/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "选择，选择权", "examples": [] }
    ]
  },
  {
    "id": "rib", "word": "rib", "phonetic": "/rɪb/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "肋，肋骨", "examples": [] }
    ]
  },
  {
    "id": "corn", "word": "corn", "phonetic": "/kɔːn/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "玉米；谷物；（英）小麦", "examples": [] }
    ]
  },
  {
    "id": "best-selling", "word": "best-selling", "phonetic": "/ˌbest ˈselɪŋ/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "畅销的", "examples": [] }
    ]
  },
  {
    "id": "general", "word": "general", "phonetic": "/ˈdʒenərəl/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "总的；一般的", "examples": [] },
      { "pos": "n.", "zh": "将军", "examples": [] }
    ]
  },
  {
    "id": "negotiate", "word": "negotiate", "phonetic": "/nɪˈɡoʊʃieɪt/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "谈判，协商", "examples": [] }
    ]
  },
  {
    "id": "scientific", "word": "scientific", "phonetic": "/ˌsaɪənˈtɪfɪk/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "科学（上）的", "examples": [] }
    ]
  },
  {
    "id": "behavior", "word": "behavior", "phonetic": "/bɪˈheɪvjə/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "行为，举止，态度", "examples": [] }
    ]
  },
  {
    "id": "operation", "word": "operation", "phonetic": "/ˌɒpəˈreɪʃən/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "操作；手术；运算", "examples": [] }
    ]
  },
  {
    "id": "curtain", "word": "curtain", "phonetic": "/ˈkɜːtən/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "帘，窗帘；幕（布）", "examples": [] }
    ]
  },
  {
    "id": "tense", "word": "tense", "phonetic": "/tens/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "拉紧的，绷紧的；紧张的", "examples": [] },
      { "pos": "n.", "zh": "（动词的）时态，时", "examples": [] }
    ]
  },
  {
    "id": "fist", "word": "fist", "phonetic": "/fɪst/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "拳（头）", "examples": [] }
    ]
  },
  {
    "id": "delicious", "word": "delicious", "phonetic": "/dɪˈlɪʃəs/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "美味的，怡人的", "examples": [] }
    ]
  },
  {
    "id": "pin", "word": "pin", "phonetic": "/pɪn/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "针，饰针；别住", "examples": [] }
    ]
  },
  {
    "id": "mom", "word": "mom", "phonetic": "/mɑːm/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "妈妈", "examples": [] }
    ]
  },
  {
    "id": "schedule", "word": "schedule", "phonetic": "/ˈskedʒuːl/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "时间表；计划表", "examples": [] }
    ]
  },
  {
    "id": "attention", "word": "attention", "phonetic": "/əˈtenʃən/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "注意，留心；注意力", "examples": [] }
    ]
  },
  {
    "id": "until", "word": "until", "phonetic": "/ənˈtɪl/", "unit": 13,
    "senses": [
      { "pos": "prep.", "zh": "直到…为止（同 till）", "examples": [] },
      { "pos": "conj.", "zh": "直到…为止（同 till）", "examples": [] }
    ]
  },
  {
    "id": "educate", "word": "educate", "phonetic": "/ˈedjukeɪt/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "教育；培养；训练", "examples": [] }
    ]
  },
  {
    "id": "dig", "word": "dig", "phonetic": "/dɪɡ/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "掘，挖；采掘", "examples": [] }
    ]
  },
  {
    "id": "enroll", "word": "enroll", "phonetic": "/ɪnˈroʊl/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "注册，登记入学；招收", "examples": [] }
    ]
  },
  {
    "id": "accuracy", "word": "accuracy", "phonetic": "/ˈækjʊrəsi/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "准确（性）；准确度", "examples": [] }
    ]
  },
  {
    "id": "visible", "word": "visible", "phonetic": "/ˈvɪzəbl/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "可见的，看得见的", "examples": [] }
    ]
  },
  {
    "id": "three", "word": "three", "phonetic": "/θriː/", "unit": 13,
    "senses": [
      { "pos": "num.", "zh": "三，三个", "examples": [] }
    ]
  },
  {
    "id": "ignorant", "word": "ignorant", "phonetic": "/ˈɪɡnərənt/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "不知道的；无知的", "examples": [] }
    ]
  },
  {
    "id": "plunge", "word": "plunge", "phonetic": "/plʌndʒ/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "使投入；使陷入", "examples": [] }
    ]
  },
  {
    "id": "heap", "word": "heap", "phonetic": "/hiːp/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "（一）堆；大量", "examples": [] }
    ]
  },
  {
    "id": "star", "word": "star", "phonetic": "/stɑː/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "星；恒星；明星", "examples": [] }
    ]
  },
  {
    "id": "dove", "word": "dove", "phonetic": "/dʌv/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "鸽子，和平鸽", "examples": [] }
    ]
  },
  {
    "id": "currency", "word": "currency", "phonetic": "/ˈkɜːrənsi/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "货币；流通", "examples": [] }
    ]
  },
  {
    "id": "industrialize", "word": "industrialize", "phonetic": "/ɪnˈdʌstriəlaɪz/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "使工业化", "examples": [] }
    ]
  },
  {
    "id": "headmaster", "word": "headmaster", "phonetic": "/ˌhedˈmɑːstə/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "校长", "examples": [] }
    ]
  },
  {
    "id": "rain", "word": "rain", "phonetic": "/reɪn/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "雨，雨水", "examples": [] },
      { "pos": "v.", "zh": "下雨", "examples": [] }
    ]
  },
  {
    "id": "mystery", "word": "mystery", "phonetic": "/ˈmɪstəri/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "神秘；神秘的事物", "examples": [] }
    ]
  },
  {
    "id": "fleet", "word": "fleet", "phonetic": "/fliːt/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "舰队；船队，机群", "examples": [] }
    ]
  },
  {
    "id": "attach", "word": "attach", "phonetic": "/əˈtætʃ/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "缚，系，贴；附加", "examples": [] }
    ]
  },
  {
    "id": "billion", "word": "billion", "phonetic": "/ˈbɪljən/", "unit": 13,
    "senses": [
      { "pos": "num.", "zh": "十亿", "examples": [] }
    ]
  },
  {
    "id": "local", "word": "local", "phonetic": "/ˈləʊkəl/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "地方的；局部的；当地的", "examples": [] }
    ]
  },
  {
    "id": "tractor", "word": "tractor", "phonetic": "/ˈtræktə/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "拖拉机；牵引车", "examples": [] }
    ]
  },
  {
    "id": "attraction", "word": "attraction", "phonetic": "/əˈtrækʃən/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "吸引；吸引力；引力", "examples": [] }
    ]
  },
  {
    "id": "insist", "word": "insist", "phonetic": "/ɪnˈsɪst/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "坚持；坚持要求", "examples": [] }
    ]
  },
  {
    "id": "chemistry", "word": "chemistry", "phonetic": "/ˈkemɪstri/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "化学", "examples": [] }
    ]
  },
  {
    "id": "focus", "word": "focus", "phonetic": "/ˈfəʊkəs/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "聚焦，注视", "examples": [] },
      { "pos": "n.", "zh": "焦点", "examples": [] }
    ]
  },
  {
    "id": "contend", "word": "contend", "phonetic": "/kənˈtend/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "竞争；声称，主张；应付", "examples": [] }
    ]
  },
  {
    "id": "biography", "word": "biography", "phonetic": "/baɪˈɑːɡrəfi/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "传记", "examples": [] }
    ]
  },
  {
    "id": "professional", "word": "professional", "phonetic": "/prəˈfeʃənl/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "职业的", "examples": [] },
      { "pos": "n.", "zh": "专业人员", "examples": [] }
    ]
  },
  {
    "id": "affect", "word": "affect", "phonetic": "/əˈfekt/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "影响", "examples": [
        { "en": "Lack of sleep can seriously affect your health and your grades.", "zh": "睡眠不足会严重影响你的健康和成绩。", "hl": "affect" }
      ] }
    ]
  },
  {
    "id": "uniform", "word": "uniform", "phonetic": "/ˈjuːnɪfɔːm/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "一样的", "examples": [] },
      { "pos": "n.", "zh": "制服", "examples": [] }
    ]
  },
  {
    "id": "transmission", "word": "transmission", "phonetic": "/trænzˈmɪʃən/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "传送；传动；发射", "examples": [] }
    ]
  },
  {
    "id": "gross", "word": "gross", "phonetic": "/ɡrəʊs/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "总的；严重的", "examples": [] }
    ]
  },
  {
    "id": "sociable", "word": "sociable", "phonetic": "/ˈsoʊʃəbl/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "好交际的，合群的", "examples": [] }
    ]
  },
  {
    "id": "dispute", "word": "dispute", "phonetic": "/dɪsˈpjuːt/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "争论，争执", "examples": [] },
      { "pos": "n.", "zh": "争论", "examples": [] }
    ]
  },
  {
    "id": "quotation", "word": "quotation", "phonetic": "/kwəʊˈteɪʃən/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "引用；引文；报价单", "examples": [] }
    ]
  },
  {
    "id": "justify", "word": "justify", "phonetic": "/ˈdʒʌstɪfaɪ/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "证明…是正当的", "examples": [] }
    ]
  },
  {
    "id": "bare", "word": "bare", "phonetic": "/beə/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "赤裸的；仅仅的", "examples": [] }
    ]
  },
  {
    "id": "millimeter", "word": "millimeter", "phonetic": "/ˈmɪlɪˌmiːtə/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "毫米", "examples": [] }
    ]
  },
  {
    "id": "microscope", "word": "microscope", "phonetic": "/ˈmaɪkrəskəʊp/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "显微镜", "examples": [] }
    ]
  },
  {
    "id": "freight", "word": "freight", "phonetic": "/freɪt/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "货运；货物；运费", "examples": [] }
    ]
  },
  {
    "id": "survive", "word": "survive", "phonetic": "/səˈvaɪv/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "幸免于；活下来", "examples": [] }
    ]
  },
  {
    "id": "dare", "word": "dare", "phonetic": "/deə/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "敢；竟敢", "examples": [] },
      { "pos": "aux.", "zh": "敢；竟敢", "examples": [] }
    ]
  },
  {
    "id": "sorrow", "word": "sorrow", "phonetic": "/ˈsɒrəʊ/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "悲痛，悲哀，悲伤", "examples": [] }
    ]
  },
  {
    "id": "flavor", "word": "flavor", "phonetic": "/ˈfleɪvə/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "味，味道；风味", "examples": [] }
    ]
  },
  {
    "id": "gloomy", "word": "gloomy", "phonetic": "/ˈɡluːmi/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "黑暗的；令人沮丧的", "examples": [] }
    ]
  },
  {
    "id": "fifth", "word": "fifth", "phonetic": "/fɪfθ/", "unit": 13,
    "senses": [
      { "pos": "num.", "zh": "第五", "examples": [] },
      { "pos": "n.", "zh": "五分之一", "examples": [] }
    ]
  },
  {
    "id": "seventy", "word": "seventy", "phonetic": "/ˈsevənti/", "unit": 13,
    "senses": [
      { "pos": "num.", "zh": "七十，七十个", "examples": [] }
    ]
  },
  {
    "id": "length", "word": "length", "phonetic": "/leŋθ/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "长，长度；一段", "examples": [] }
    ]
  },
  {
    "id": "exhaust", "word": "exhaust", "phonetic": "/ɪɡˈzɔːst/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "使筋疲力尽；用尽", "examples": [] }
    ]
  },
  {
    "id": "comfortable", "word": "comfortable", "phonetic": "/ˈkʌmfətəbl/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "舒适的，安慰的", "examples": [] }
    ]
  },
  {
    "id": "magnificence", "word": "magnificence", "phonetic": "/mæɡˈnɪfɪsns/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "壮丽，宏伟", "examples": [] }
    ]
  },
  {
    "id": "action", "word": "action", "phonetic": "/ˈækʃən/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "行动；作用；功能", "examples": [] }
    ]
  },
  {
    "id": "choice", "word": "choice", "phonetic": "/tʃɔɪs/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "选择，抉择", "examples": [] }
    ]
  },
  {
    "id": "liability", "word": "liability", "phonetic": "/ˌlaɪəˈbɪləti/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "（法律上的）责任；负债；累赘", "examples": [] }
    ]
  },
  {
    "id": "away", "word": "away", "phonetic": "/əˈweɪ/", "unit": 13,
    "senses": [
      { "pos": "adv.", "zh": "离开，远离；…去", "examples": [] }
    ]
  },
  {
    "id": "rip", "word": "rip", "phonetic": "/rɪp/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "撕裂，扯破", "examples": [] },
      { "pos": "n.", "zh": "裂口", "examples": [] }
    ]
  },
  {
    "id": "experimental", "word": "experimental", "phonetic": "/ɪkˌsperɪˈmentl/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "实验的，试验的", "examples": [] }
    ]
  },
  {
    "id": "bet", "word": "bet", "phonetic": "/bet/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "打赌", "examples": [] },
      { "pos": "n.", "zh": "打赌", "examples": [] }
    ]
  },
  {
    "id": "liberation", "word": "liberation", "phonetic": "/ˌlɪbəˈreɪʃən/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "解放", "examples": [] }
    ]
  },
  {
    "id": "nineteen", "word": "nineteen", "phonetic": "/ˌnaɪnˈtiːn/", "unit": 13,
    "senses": [
      { "pos": "num.", "zh": "十九，十九个", "examples": [] }
    ]
  },
  {
    "id": "patent", "word": "patent", "phonetic": "/ˈpætnt/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "专利（权）", "examples": [] },
      { "pos": "v.", "zh": "获得…的专利", "examples": [] }
    ]
  },
  {
    "id": "native", "word": "native", "phonetic": "/ˈneɪtɪv/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "本土的", "examples": [] },
      { "pos": "n.", "zh": "本地人", "examples": [] }
    ]
  },
  {
    "id": "fair", "word": "fair", "phonetic": "/feə/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "公平的；相当的", "examples": [] },
      { "pos": "n.", "zh": "定期集市；博览会", "examples": [] }
    ]
  },
  {
    "id": "missing", "word": "missing", "phonetic": "/ˈmɪsɪŋ/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "缺掉的，失去的", "examples": [] }
    ]
  },
  {
    "id": "buffet", "word": "buffet", "phonetic": "/bəˈfeɪ/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "自助餐", "examples": [] }
    ]
  },
  {
    "id": "cornerstone", "word": "cornerstone", "phonetic": "/ˈkɔːrnərstoʊn/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "基石，基础", "examples": [] }
    ]
  },
  {
    "id": "downstairs", "word": "downstairs", "phonetic": "/daʊnˈsteəz/", "unit": 13,
    "senses": [
      { "pos": "adv.", "zh": "在楼下", "examples": [] },
      { "pos": "adj.", "zh": "楼下的", "examples": [] }
    ]
  },
  {
    "id": "documentary", "word": "documentary", "phonetic": "/ˌdɑːkjuˈmentri/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "纪录片", "examples": [] },
      { "pos": "adj.", "zh": "文件的，纪实的", "examples": [] }
    ]
  },
  {
    "id": "shout", "word": "shout", "phonetic": "/ʃaʊt/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "呼喊，喊叫", "examples": [] },
      { "pos": "v.", "zh": "呼喊，喊叫", "examples": [] }
    ]
  },
  {
    "id": "fit", "word": "fit", "phonetic": "/fɪt/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "适合；安装", "examples": [] },
      { "pos": "adj.", "zh": "健康的；合适的", "examples": [] }
    ]
  },
  {
    "id": "complain", "word": "complain", "phonetic": "/kəmˈpleɪn/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "抱怨，诉苦；控告", "examples": [] }
    ]
  },
  {
    "id": "strict", "word": "strict", "phonetic": "/strɪkt/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "严格的；严谨的", "examples": [] }
    ]
  },
  {
    "id": "summer", "word": "summer", "phonetic": "/ˈsʌmə/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "夏，夏季", "examples": [] }
    ]
  },
  {
    "id": "trap", "word": "trap", "phonetic": "/træp/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "陷阱；诡计", "examples": [] },
      { "pos": "v.", "zh": "诱骗；使困住", "examples": [] }
    ]
  },
  {
    "id": "gender", "word": "gender", "phonetic": "/ˈdʒendər/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "性别", "examples": [] }
    ]
  },
  {
    "id": "fan", "word": "fan", "phonetic": "/fæn/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "扇子，风扇", "examples": [] },
      { "pos": "n.", "zh": "（运动等）狂热爱好者", "examples": [] },
      { "pos": "v.", "zh": "扇", "examples": [] }
    ]
  },
  {
    "id": "blossom", "word": "blossom", "phonetic": "/ˈblɒsəm/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "花，开花", "examples": [] },
      { "pos": "v.", "zh": "开花", "examples": [] }
    ]
  },
  {
    "id": "center", "word": "center", "phonetic": "/ˈsentə/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "中心；中枢", "examples": [] },
      { "pos": "v.", "zh": "集中", "examples": [] }
    ]
  },
  {
    "id": "internet", "word": "internet", "phonetic": "/ˈɪntərnet/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "互联网，因特网", "examples": [] }
    ]
  },
  {
    "id": "dear", "word": "dear", "phonetic": "/dɪə/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "亲爱的", "examples": [] },
      { "pos": "int.", "zh": "啊", "examples": [] }
    ]
  },
  {
    "id": "bake", "word": "bake", "phonetic": "/beɪk/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "烤，烘，焙；烧硬", "examples": [] }
    ]
  },
  {
    "id": "lunch", "word": "lunch", "phonetic": "/lʌntʃ/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "午餐，（美）便餐", "examples": [] }
    ]
  },
  {
    "id": "voltage", "word": "voltage", "phonetic": "/ˈvəʊltɪdʒ/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "电压", "examples": [] }
    ]
  },
  {
    "id": "nod", "word": "nod", "phonetic": "/nɒd/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "点（头）；点头表示", "examples": [] }
    ]
  },
  {
    "id": "incident", "word": "incident", "phonetic": "/ˈɪnsɪdənt/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "发生的事；事件", "examples": [] }
    ]
  },
  {
    "id": "comrade", "word": "comrade", "phonetic": "/ˈkɒmreɪd/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "同志，亲密的同伴", "examples": [] }
    ]
  },
  {
    "id": "hunt", "word": "hunt", "phonetic": "/hʌnt/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "打猎；搜寻", "examples": [] },
      { "pos": "v.", "zh": "追猎", "examples": [] }
    ]
  },
  {
    "id": "bomb", "word": "bomb", "phonetic": "/bɒm/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "炸弹", "examples": [] },
      { "pos": "v.", "zh": "轰炸", "examples": [] }
    ]
  },
  {
    "id": "flower", "word": "flower", "phonetic": "/ˈflaʊə/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "花，花卉；开花", "examples": [] }
    ]
  },
  {
    "id": "few", "word": "few", "phonetic": "/fjuː/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "很少的；少数的", "examples": [] }
    ]
  },
  {
    "id": "August", "word": "August", "phonetic": "/ˈɔːɡəst/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "八月", "examples": [] }
    ]
  },
  {
    "id": "club", "word": "club", "phonetic": "/klʌb/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "俱乐部，夜总会", "examples": [] }
    ]
  },
  {
    "id": "place", "word": "place", "phonetic": "/pleɪs/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "地方，地点；住所", "examples": [] },
      { "pos": "v.", "zh": "放置", "examples": [] }
    ]
  },
  {
    "id": "receive", "word": "receive", "phonetic": "/rɪˈsiːv/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "收到；得到；接待", "examples": [] }
    ]
  },
  {
    "id": "story", "word": "story", "phonetic": "/ˈstɔːri/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "故事，小说，传说", "examples": [] },
      { "pos": "n.", "zh": "（房屋的）楼层", "examples": [] }
    ]
  },
  {
    "id": "emotional", "word": "emotional", "phonetic": "/ɪˈməʊʃənl/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "感情的，情绪的", "examples": [] }
    ]
  },
  {
    "id": "ache", "word": "ache", "phonetic": "/eɪk/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "痛；想念", "examples": [] },
      { "pos": "n.", "zh": "疼痛", "examples": [] }
    ]
  },
  {
    "id": "oil", "word": "oil", "phonetic": "/ɔɪl/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "油；石油", "examples": [] },
      { "pos": "v.", "zh": "加油于", "examples": [] }
    ]
  },
  {
    "id": "period", "word": "period", "phonetic": "/ˈpɪəriəd/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "时期；学时；句号", "examples": [] }
    ]
  },
  {
    "id": "password", "word": "password", "phonetic": "/ˈpæswɜːrd/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "密码，口令", "examples": [] }
    ]
  },
  {
    "id": "business", "word": "business", "phonetic": "/ˈbɪznɪs/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "商业，生意；事务", "examples": [] }
    ]
  },
  {
    "id": "doctorate", "word": "doctorate", "phonetic": "/ˈdɑːktərət/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "博士学位", "examples": [] }
    ]
  },
  {
    "id": "craft", "word": "craft", "phonetic": "/krɑːft/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "工艺；手艺，行业", "examples": [] }
    ]
  },
  {
    "id": "earnest", "word": "earnest", "phonetic": "/ˈɜːnɪst/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "认真的，诚恳的", "examples": [] }
    ]
  },
  {
    "id": "negate", "word": "negate", "phonetic": "/nɪˈɡeɪt/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "否定；使无效", "examples": [] }
    ]
  },
  {
    "id": "tooth", "word": "tooth", "phonetic": "/tuːθ/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "牙齿", "examples": [] }
    ]
  },
  {
    "id": "fright", "word": "fright", "phonetic": "/fraɪt/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "惊吓，恐怖", "examples": [] }
    ]
  },
  {
    "id": "compensate", "word": "compensate", "phonetic": "/ˈkɑːmpenseɪt/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "补偿，赔偿", "examples": [] }
    ]
  },
  {
    "id": "arouse", "word": "arouse", "phonetic": "/əˈraʊz/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "引起，唤起；唤醒", "examples": [] }
    ]
  },
  {
    "id": "interact", "word": "interact", "phonetic": "/ˌɪntərˈækt/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "互相作用；互动，交流", "examples": [] }
    ]
  },
  {
    "id": "devil", "word": "devil", "phonetic": "/ˈdevl/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "魔鬼，恶魔", "examples": [] }
    ]
  },
  {
    "id": "strap", "word": "strap", "phonetic": "/stræp/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "带子", "examples": [] },
      { "pos": "v.", "zh": "捆扎", "examples": [] }
    ]
  },
  {
    "id": "decorate", "word": "decorate", "phonetic": "/ˈdekəreɪt/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "装饰，装潢，修饰", "examples": [] }
    ]
  },
  {
    "id": "reception", "word": "reception", "phonetic": "/rɪˈsepʃən/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "接待；招待会；接受", "examples": [] }
    ]
  },
  {
    "id": "web", "word": "web", "phonetic": "/web/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "（万维）网；蜘蛛网", "examples": [] }
    ]
  },
  {
    "id": "metric", "word": "metric", "phonetic": "/ˈmetrɪk/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "公制的，米制的", "examples": [] }
    ]
  },
  {
    "id": "theory", "word": "theory", "phonetic": "/ˈθɪəri/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "理论；学说；意见", "examples": [] }
    ]
  },
  {
    "id": "birthday", "word": "birthday", "phonetic": "/ˈbɜːθdeɪ/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "生日，诞生的日期", "examples": [] }
    ]
  },
  {
    "id": "cabinet", "word": "cabinet", "phonetic": "/ˈkæbɪnɪt/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "橱，柜；内阁", "examples": [] }
    ]
  },
  {
    "id": "pay", "word": "pay", "phonetic": "/peɪ/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "支付；付给；给予", "examples": [] }
    ]
  },
  {
    "id": "end", "word": "end", "phonetic": "/end/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "末端；目标", "examples": [] },
      { "pos": "v.", "zh": "结束", "examples": [] }
    ]
  },
  {
    "id": "girl", "word": "girl", "phonetic": "/ɡɜːl/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "女孩子，姑娘；女儿", "examples": [] }
    ]
  },
  {
    "id": "send", "word": "send", "phonetic": "/send/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "送，寄发；派遣", "examples": [] }
    ]
  },
  {
    "id": "scent", "word": "scent", "phonetic": "/sent/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "气味，香味；香水", "examples": [] }
    ]
  },
  {
    "id": "factor", "word": "factor", "phonetic": "/ˈfæktə/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "因素；因子，系数", "examples": [] }
    ]
  },
  {
    "id": "industrial", "word": "industrial", "phonetic": "/ɪnˈdʌstriəl/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "工业的；产业的", "examples": [] }
    ]
  },
  {
    "id": "drill", "word": "drill", "phonetic": "/drɪl/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "钻头；操练", "examples": [] },
      { "pos": "v.", "zh": "钻孔", "examples": [] }
    ]
  },
  {
    "id": "clarification", "word": "clarification", "phonetic": "/ˌklærəfɪˈkeɪʃn/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "澄清，说明", "examples": [] }
    ]
  },
  {
    "id": "unity", "word": "unity", "phonetic": "/ˈjuːnɪti/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "单一；统一；团结", "examples": [] }
    ]
  },
  {
    "id": "grammar", "word": "grammar", "phonetic": "/ˈɡræmə/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "语法；语法书", "examples": [] }
    ]
  },
  {
    "id": "despite", "word": "despite", "phonetic": "/dɪsˈpaɪt/", "unit": 13,
    "senses": [
      { "pos": "prep.", "zh": "不管，不顾", "examples": [] }
    ]
  },
  {
    "id": "mercy", "word": "mercy", "phonetic": "/ˈmɜːsi/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "仁慈，慈悲，恩惠", "examples": [] }
    ]
  },
  {
    "id": "witness", "word": "witness", "phonetic": "/ˈwɪtnɪs/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "证据；证人", "examples": [] },
      { "pos": "v.", "zh": "目击", "examples": [] }
    ]
  },
  {
    "id": "bind", "word": "bind", "phonetic": "/baɪnd/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "捆绑；包扎；装订", "examples": [] }
    ]
  },
  {
    "id": "fingerprint", "word": "fingerprint", "phonetic": "/ˈfɪŋɡərprɪnt/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "指纹", "examples": [] }
    ]
  },
  {
    "id": "crowd", "word": "crowd", "phonetic": "/kraʊd/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "群；大众；一伙人", "examples": [] }
    ]
  },
  {
    "id": "mind", "word": "mind", "phonetic": "/maɪnd/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "头脑；理智；记忆", "examples": [] },
      { "pos": "v.", "zh": "介意", "examples": [] }
    ]
  },
  {
    "id": "empress", "word": "empress", "phonetic": "/ˈemprəs/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "皇后，女皇", "examples": [] }
    ]
  },
  {
    "id": "quite", "word": "quite", "phonetic": "/kwaɪt/", "unit": 13,
    "senses": [
      { "pos": "adv.", "zh": "完全；相当；的确", "examples": [] }
    ]
  },
  {
    "id": "nurse", "word": "nurse", "phonetic": "/nɜːs/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "保姆；护士", "examples": [] },
      { "pos": "v.", "zh": "看护", "examples": [] }
    ]
  },
  {
    "id": "cast", "word": "cast", "phonetic": "/kɑːst/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "投，扔，抛；浇铸", "examples": [] }
    ]
  },
  {
    "id": "overseas", "word": "overseas", "phonetic": "/ˌəʊvəˈsiːz/", "unit": 13,
    "senses": [
      { "pos": "adv.", "zh": "海外", "examples": [] },
      { "pos": "adj.", "zh": "在海外的", "examples": [] }
    ]
  },
  {
    "id": "choose", "word": "choose", "phonetic": "/tʃuːz/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "选择，挑选；情愿", "examples": [] }
    ]
  },
  {
    "id": "dioxide", "word": "dioxide", "phonetic": "/daɪˈɑːksaɪd/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "二氧化物", "examples": [] }
    ]
  },
  {
    "id": "minority", "word": "minority", "phonetic": "/maɪˈnɒrɪti/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "少数；少数民族", "examples": [] }
    ]
  },
  {
    "id": "refine", "word": "refine", "phonetic": "/rɪˈfaɪn/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "精炼，提纯", "examples": [] }
    ]
  },
  {
    "id": "ace", "word": "ace", "phonetic": "/eɪs/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "高手，能手；（纸牌的）A", "examples": [] }
    ]
  },
  {
    "id": "lovely", "word": "lovely", "phonetic": "/ˈlʌvli/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "可爱的；令人愉快的", "examples": [] }
    ]
  },
  {
    "id": "classmate", "word": "classmate", "phonetic": "/ˈklɑːsmeɪt/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "同班同学", "examples": [] }
    ]
  },
  {
    "id": "stiff", "word": "stiff", "phonetic": "/stɪf/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "硬的；僵直的", "examples": [] }
    ]
  },
  {
    "id": "mechanical", "word": "mechanical", "phonetic": "/mɪˈkænɪkl/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "机械的；力学的", "examples": [] }
    ]
  },
  {
    "id": "magnificent", "word": "magnificent", "phonetic": "/mæɡˈnɪfɪsnt/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "壮丽的；华丽的", "examples": [] }
    ]
  },
  {
    "id": "violent", "word": "violent", "phonetic": "/ˈvaɪələnt/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "猛烈的；狂暴的", "examples": [] }
    ]
  },
  {
    "id": "chimney", "word": "chimney", "phonetic": "/ˈtʃɪmni/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "烟囱，烟筒；玻璃罩", "examples": [] }
    ]
  },
  {
    "id": "protest", "word": "protest", "phonetic": "v. /prəˈtest/；n. /ˈprəʊtest/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "抗议", "examples": [] },
      { "pos": "n.", "zh": "抗议", "examples": [] }
    ]
  },
  {
    "id": "funeral", "word": "funeral", "phonetic": "/ˈfjuːnərəl/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "葬礼，丧礼，丧葬", "examples": [] }
    ]
  },
  {
    "id": "transplant", "word": "transplant", "phonetic": "v. /trænsˈplænt/；n. /ˈtrænsplænt/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "移植，移栽", "examples": [] },
      { "pos": "n.", "zh": "（器官的）移植", "examples": [] }
    ]
  },
  {
    "id": "reference", "word": "reference", "phonetic": "/ˈrefrəns/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "参考；出处；提及", "examples": [] }
    ]
  },
  {
    "id": "advance", "word": "advance", "phonetic": "/ədˈvɑːns/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "前进；提高", "examples": [] },
      { "pos": "n.", "zh": "进展", "examples": [] }
    ]
  },
  {
    "id": "cure", "word": "cure", "phonetic": "/kjʊə/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "医治；消除", "examples": [] },
      { "pos": "n.", "zh": "治愈", "examples": [] }
    ]
  },
  {
    "id": "brilliance", "word": "brilliance", "phonetic": "/ˈbrɪliəns/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "光辉；卓越的才华", "examples": [] }
    ]
  },
  {
    "id": "sound", "word": "sound", "phonetic": "/saʊnd/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "声音", "examples": [] },
      { "pos": "v.", "zh": "响，发声；听起来", "examples": [] },
      { "pos": "adj.", "zh": "健康的；完好的", "examples": [] }
    ]
  },
  {
    "id": "could", "word": "could", "phonetic": "/kʊd/", "unit": 13,
    "senses": [
      { "pos": "aux.", "zh": "能，可以（can 的过去式）", "examples": [] }
    ]
  },
  {
    "id": "storm", "word": "storm", "phonetic": "/stɔːm/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "风暴；暴（风）雨", "examples": [] }
    ]
  },
  {
    "id": "consult", "word": "consult", "phonetic": "/kənˈsʌlt/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "请教，查阅", "examples": [] }
    ]
  },
  {
    "id": "woman", "word": "woman", "phonetic": "/ˈwʊmən/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "妇女，女人，女性", "examples": [] }
    ]
  },
  {
    "id": "congress", "word": "congress", "phonetic": "/ˈkɒŋɡres/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "大会；国会，议会", "examples": [] }
    ]
  },
  {
    "id": "embassy", "word": "embassy", "phonetic": "/ˈembəsi/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "大使馆", "examples": [] }
    ]
  },
  {
    "id": "cheap", "word": "cheap", "phonetic": "/tʃiːp/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "廉价的；劣质的", "examples": [] }
    ]
  },
  {
    "id": "identify", "word": "identify", "phonetic": "/aɪˈdentɪfaɪ/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "认出，识别，鉴定", "examples": [] }
    ]
  },
  {
    "id": "environment", "word": "environment", "phonetic": "/ɪnˈvaɪərənmənt/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "环境，外界；围绕", "examples": [] }
    ]
  },
  // ==================== List 14 ====================
  {
    "id": "hi", "word": "hi", "phonetic": "/haɪ/", "unit": 14,
    "senses": [
      { "pos": "int.", "zh": "嗨（表示问候等）", "examples": [] }
    ]
  },
  {
    "id": "emphasize", "word": "emphasize", "phonetic": "/ˈemfəsaɪz/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "强调，着重", "examples": [] }
    ]
  },
  {
    "id": "nevertheless", "word": "nevertheless", "phonetic": "/ˌnevəðəˈles/", "unit": 14,
    "senses": [
      { "pos": "conj.", "zh": "然而", "examples": [] },
      { "pos": "adv.", "zh": "仍然", "examples": [] }
    ]
  },
  {
    "id": "somewhat", "word": "somewhat", "phonetic": "/ˈsʌmwɒt/", "unit": 14,
    "senses": [
      { "pos": "pron.", "zh": "一点儿", "examples": [] },
      { "pos": "adv.", "zh": "有点", "examples": [] }
    ]
  },
  {
    "id": "shine", "word": "shine", "phonetic": "/ʃaɪn/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "照耀，发光", "examples": [] },
      { "pos": "n.", "zh": "光", "examples": [] }
    ]
  },
  {
    "id": "maybe", "word": "maybe", "phonetic": "/ˈmeɪbi/", "unit": 14,
    "senses": [
      { "pos": "adv.", "zh": "大概，或许；也许", "examples": [] }
    ]
  },
  {
    "id": "anniversary", "word": "anniversary", "phonetic": "/ˌænɪˈvɜːrsəri/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "周年纪念日", "examples": [] }
    ]
  },
  {
    "id": "deliver", "word": "deliver", "phonetic": "/dɪˈlɪvə/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "投递，送交；发表", "examples": [] }
    ]
  },
  {
    "id": "comparable", "word": "comparable", "phonetic": "/ˈkɑːmpərəbl/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "类似的，可比较的", "examples": [] }
    ]
  },
  {
    "id": "bird", "word": "bird", "phonetic": "/bɜːd/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "鸟，禽", "examples": [] }
    ]
  },
  {
    "id": "resent", "word": "resent", "phonetic": "/rɪˈzent/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "怨恨，对…感到气愤", "examples": [] }
    ]
  },
  {
    "id": "castle", "word": "castle", "phonetic": "/ˈkæsl/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "城堡；巨大建筑物", "examples": [] }
    ]
  },
  {
    "id": "trifle", "word": "trifle", "phonetic": "/ˈtraɪfl/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "小事，琐事；少许", "examples": [] }
    ]
  },
  {
    "id": "like", "word": "like", "phonetic": "/laɪk/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "喜欢；喜爱；希望", "examples": [] },
      { "pos": "prep.", "zh": "像，如；像要", "examples": [] }
    ]
  },
  {
    "id": "pub", "word": "pub", "phonetic": "/pʌb/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "（英国的）酒吧，酒馆", "examples": [] }
    ]
  },
  {
    "id": "proclaim", "word": "proclaim", "phonetic": "/prəˈkleɪm/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "宣告，宣布；表明", "examples": [] }
    ]
  },
  {
    "id": "fold", "word": "fold", "phonetic": "/fəʊld/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "折叠；合拢", "examples": [] },
      { "pos": "n.", "zh": "褶", "examples": [] }
    ]
  },
  {
    "id": "find", "word": "find", "phonetic": "/faɪnd/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "找到；发觉；找出", "examples": [] }
    ]
  },
  {
    "id": "hell", "word": "hell", "phonetic": "/hel/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "地狱；极大的痛苦", "examples": [] }
    ]
  },
  {
    "id": "armament", "word": "armament", "phonetic": "/ˈɑːrməmənt/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "军备，武器", "examples": [] }
    ]
  },
  {
    "id": "attic", "word": "attic", "phonetic": "/ˈætɪk/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "阁楼", "examples": [] }
    ]
  },
  {
    "id": "dance", "word": "dance", "phonetic": "/ˈdɑːns/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "跳舞；摇晃", "examples": [] },
      { "pos": "n.", "zh": "舞", "examples": [] }
    ]
  },
  {
    "id": "abstract", "word": "abstract", "phonetic": "/ˈæbstrækt/", "unit": 14,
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
    "id": "divide", "word": "divide", "phonetic": "/dɪˈvaɪd/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "分；分配；分开", "examples": [] }
    ]
  },
  {
    "id": "religion", "word": "religion", "phonetic": "/rɪˈlɪdʒən/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "宗教；宗教信仰", "examples": [] }
    ]
  },
  {
    "id": "fabric", "word": "fabric", "phonetic": "/ˈfæbrɪk/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "织物，纺织品；结构", "examples": [] }
    ]
  },
  {
    "id": "plural", "word": "plural", "phonetic": "/ˈplʊərəl/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "复数的", "examples": [] },
      { "pos": "n.", "zh": "复数", "examples": [] }
    ]
  },
  {
    "id": "reserve", "word": "reserve", "phonetic": "/rɪˈzɜːv/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "储备，保留；预定", "examples": [] }
    ]
  },
  {
    "id": "alter", "word": "alter", "phonetic": "/ˈɔːltə/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "改变，变更；改做", "examples": [] }
    ]
  },
  {
    "id": "recommend", "word": "recommend", "phonetic": "/rekəˈmend/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "推荐，介绍；劝告", "examples": [] }
    ]
  },
  {
    "id": "solution", "word": "solution", "phonetic": "/səˈljuːʃən/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "解决，解答；溶解", "examples": [] }
    ]
  },
  {
    "id": "possibility", "word": "possibility", "phonetic": "/ˌpɒsɪˈbɪlɪti/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "可能；可能的事", "examples": [] }
    ]
  },
  {
    "id": "downward", "word": "downward", "phonetic": "/ˈdaʊnwəd/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "向下的", "examples": [] },
      { "pos": "adv.", "zh": "向下地", "examples": [] }
    ]
  },
  {
    "id": "outside", "word": "outside", "phonetic": "/ˌaʊtˈsaɪd/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "外部；外表", "examples": [] },
      { "pos": "adj.", "zh": "外部的", "examples": [] }
    ]
  },
  {
    "id": "bin", "word": "bin", "phonetic": "/bɪn/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "箱子；垃圾箱", "examples": [] }
    ]
  },
  {
    "id": "contact", "word": "contact", "phonetic": "/ˈkɒntækt/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "使接触；与…联系", "examples": [] }
    ]
  },
  {
    "id": "handwriting", "word": "handwriting", "phonetic": "/ˈhændˌraɪtɪŋ/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "笔迹，手迹，书法", "examples": [] }
    ]
  },
  {
    "id": "area", "word": "area", "phonetic": "/ˈeəriə/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "面积；地区；领域", "examples": [] }
    ]
  },
  {
    "id": "equipment", "word": "equipment", "phonetic": "/ɪˈkwɪpmənt/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "装备，设备，配备", "examples": [] }
    ]
  },
  {
    "id": "improve", "word": "improve", "phonetic": "/ɪmˈpruːv/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "使更好；改善", "examples": [] }
    ]
  },
  {
    "id": "pipe", "word": "pipe", "phonetic": "/paɪp/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "管子，导管；烟斗", "examples": [] }
    ]
  },
  {
    "id": "finally", "word": "finally", "phonetic": "/ˈfaɪnəli/", "unit": 14,
    "senses": [
      { "pos": "adv.", "zh": "最后，终于；（列举时）最后一点", "examples": [] }
    ]
  },
  {
    "id": "interval", "word": "interval", "phonetic": "/ˈɪntəvəl/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "间隔；休息；间距", "examples": [] }
    ]
  },
  {
    "id": "man", "word": "man", "phonetic": "/mæn/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "男人；人；人类", "examples": [] }
    ]
  },
  {
    "id": "pace", "word": "pace", "phonetic": "/peɪs/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "步，步速", "examples": [] },
      { "pos": "v.", "zh": "踱步", "examples": [] }
    ]
  },
  {
    "id": "start", "word": "start", "phonetic": "/stɑːt/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "开始；出发；跳起", "examples": [] },
      { "pos": "n.", "zh": "开始", "examples": [] }
    ]
  },
  {
    "id": "knowledge", "word": "knowledge", "phonetic": "/ˈnɒlɪdʒ/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "知识，学识；知道", "examples": [] }
    ]
  },
  {
    "id": "estate", "word": "estate", "phonetic": "/ɪˈsteɪt/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "房地产；庄园；遗产", "examples": [] }
    ]
  },
  {
    "id": "imply", "word": "imply", "phonetic": "/ɪmˈplaɪ/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "暗示，意指", "examples": [] }
    ]
  },
  {
    "id": "accountable", "word": "accountable", "phonetic": "/əˈkaʊntəbl/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "负有责任的", "examples": [] }
    ]
  },
  {
    "id": "regardless", "word": "regardless", "phonetic": "/rɪˈɡɑːdlɪs/", "unit": 14,
    "senses": [
      { "pos": "adv.", "zh": "不顾一切地", "examples": [] }
    ]
  },
  {
    "id": "pat", "word": "pat", "phonetic": "/pæt/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "轻拍", "examples": [] },
      { "pos": "v.", "zh": "轻拍", "examples": [] }
    ]
  },
  {
    "id": "gallery", "word": "gallery", "phonetic": "/ˈɡæləri/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "长廊，游廊；画廊", "examples": [] }
    ]
  },
  {
    "id": "layout", "word": "layout", "phonetic": "/ˈleɪˌaʊt/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "布局，安排，设计", "examples": [] }
    ]
  },
  {
    "id": "incidence", "word": "incidence", "phonetic": "/ˈɪnsɪdəns/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "发生率", "examples": [] }
    ]
  },
  {
    "id": "wrap", "word": "wrap", "phonetic": "/ræp/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "裹，包，捆", "examples": [] },
      { "pos": "n.", "zh": "披肩", "examples": [] }
    ]
  },
  {
    "id": "sail", "word": "sail", "phonetic": "/seɪl/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "帆；船", "examples": [] },
      { "pos": "v.", "zh": "航行", "examples": [] }
    ]
  },
  {
    "id": "commit", "word": "commit", "phonetic": "/kəˈmɪt/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "犯（错误）；干（坏事）；承诺；投入", "examples": [] }
    ]
  },
  {
    "id": "December", "word": "December", "phonetic": "/dɪˈsembə/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "十二月", "examples": [] }
    ]
  },
  {
    "id": "hot", "word": "hot", "phonetic": "/hɒt/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "热的；刺激的；辣的", "examples": [] }
    ]
  },
  {
    "id": "venture", "word": "venture", "phonetic": "/ˈventʃə/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "冒险", "examples": [] },
      { "pos": "v.", "zh": "冒险；敢于", "examples": [] }
    ]
  },
  {
    "id": "bend", "word": "bend", "phonetic": "/bend/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "使弯曲；弯曲", "examples": [] }
    ]
  },
  {
    "id": "cowardice", "word": "cowardice", "phonetic": "/ˈkaʊərdɪs/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "胆小，懦弱", "examples": [] }
    ]
  },
  {
    "id": "echo", "word": "echo", "phonetic": "/ˈekəʊ/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "回声，反响", "examples": [] },
      { "pos": "v.", "zh": "重复", "examples": [] }
    ]
  },
  {
    "id": "copy", "word": "copy", "phonetic": "/ˈkɒpi/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "抄件；（一）本，（一）份", "examples": [] },
      { "pos": "v.", "zh": "抄写，复制", "examples": [] }
    ]
  },
  {
    "id": "tree", "word": "tree", "phonetic": "/triː/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "树", "examples": [] }
    ]
  },
  {
    "id": "column", "word": "column", "phonetic": "/ˈkɒləm/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "柱，支柱，圆柱", "examples": [] }
    ]
  },
  {
    "id": "parade", "word": "parade", "phonetic": "/pəˈreɪd/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "游行；检阅", "examples": [] },
      { "pos": "v.", "zh": "游行", "examples": [] }
    ]
  },
  {
    "id": "play", "word": "play", "phonetic": "/pleɪ/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "玩，游戏；演奏", "examples": [] }
    ]
  },
  {
    "id": "jazz", "word": "jazz", "phonetic": "/dʒæz/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "爵士音乐，爵士舞曲", "examples": [] }
    ]
  },
  {
    "id": "devote", "word": "devote", "phonetic": "/dɪˈvəʊt/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "将…奉献，致力于", "examples": [] }
    ]
  },
  {
    "id": "midday", "word": "midday", "phonetic": "/ˌmɪdˈdeɪ/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "正午，中午（同 noon）", "examples": [] }
    ]
  },
  {
    "id": "cigar", "word": "cigar", "phonetic": "/sɪˈɡɑːr/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "雪茄烟", "examples": [] }
    ]
  },
  {
    "id": "surprise", "word": "surprise", "phonetic": "/səˈpraɪz/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "使惊奇；突然袭击", "examples": [] }
    ]
  },
  {
    "id": "responsibility", "word": "responsibility", "phonetic": "/rɪsˌpɒnsəˈbɪlɪti/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "责任（心）；职责", "examples": [] }
    ]
  },
  {
    "id": "card", "word": "card", "phonetic": "/kɑːd/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "卡，卡片，名片", "examples": [] }
    ]
  },
  {
    "id": "learned", "word": "learned", "phonetic": "/ˈlɜːnɪd/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "有学问的；学术上的", "examples": [] }
    ]
  },
  {
    "id": "jet lag", "word": "jet lag", "phonetic": "/ˈdʒet læɡ/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "时差反应", "examples": [] }
    ]
  },
  {
    "id": "innovate", "word": "innovate", "phonetic": "/ˈɪnəveɪt/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "创新，改革", "examples": [] }
    ]
  },
  {
    "id": "behind", "word": "behind", "phonetic": "/bɪˈhaɪnd/", "unit": 14,
    "senses": [
      { "pos": "prep.", "zh": "在…后面", "examples": [] }
    ]
  },
  {
    "id": "dye", "word": "dye", "phonetic": "/daɪ/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "染", "examples": [] },
      { "pos": "n.", "zh": "染料；染色", "examples": [] }
    ]
  },
  {
    "id": "delicate", "word": "delicate", "phonetic": "/ˈdelɪkɪt/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "纤细的；易碎的；精致的；微妙的", "examples": [] }
    ]
  },
  {
    "id": "signal", "word": "signal", "phonetic": "/ˈsɪɡnl/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "信号", "examples": [] },
      { "pos": "v.", "zh": "发信号", "examples": [] }
    ]
  },
  {
    "id": "due", "word": "due", "phonetic": "/djuː/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "预期的；应给的", "examples": [] }
    ]
  },
  {
    "id": "meantime", "word": "meantime", "phonetic": "/ˌmiːnˈtaɪm/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "其时，其间", "examples": [] }
    ]
  },
  {
    "id": "van", "word": "van", "phonetic": "/væn/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "大篷车，运货车", "examples": [] }
    ]
  },
  {
    "id": "monument", "word": "monument", "phonetic": "/ˈmɒnjʊmənt/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "纪念碑；纪念馆", "examples": [] }
    ]
  },
  {
    "id": "occupation", "word": "occupation", "phonetic": "/ˌɒkjʊˈpeɪʃən/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "占领，占据；职业", "examples": [] }
    ]
  },
  {
    "id": "prevail", "word": "prevail", "phonetic": "/prɪˈveɪl/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "胜，优胜；流行", "examples": [] }
    ]
  },
  {
    "id": "us", "word": "us", "phonetic": "/ʌs/", "unit": 14,
    "senses": [
      { "pos": "pron.", "zh": "（宾格）我们", "examples": [] }
    ]
  },
  {
    "id": "countryside", "word": "countryside", "phonetic": "/ˈkʌntrisaɪd/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "乡下，农村", "examples": [] }
    ]
  },
  {
    "id": "piano", "word": "piano", "phonetic": "/pɪˈænəʊ/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "钢琴", "examples": [] }
    ]
  },
  {
    "id": "worry", "word": "worry", "phonetic": "/ˈwʌri/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "使烦恼；发愁；担心", "examples": [] }
    ]
  },
  {
    "id": "almost", "word": "almost", "phonetic": "/ˈɔːlməʊst/", "unit": 14,
    "senses": [
      { "pos": "adv.", "zh": "几乎，差不多", "examples": [] }
    ]
  },
  {
    "id": "super", "word": "super", "phonetic": "/ˈsjuːpə/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "极好的，超级的", "examples": [] }
    ]
  },
  {
    "id": "affair", "word": "affair", "phonetic": "/əˈfeə/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "事情，事件；事务", "examples": [] }
    ]
  },
  {
    "id": "classical", "word": "classical", "phonetic": "/ˈklæsɪkəl/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "古典的；经典的", "examples": [] }
    ]
  },
  {
    "id": "previous", "word": "previous", "phonetic": "/ˈpriːviəs/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "先的；前的", "examples": [] },
      { "pos": "adv.", "zh": "在前", "examples": [] }
    ]
  },
  {
    "id": "belief", "word": "belief", "phonetic": "/bɪˈliːf/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "信任，相信；信念", "examples": [] }
    ]
  },
  {
    "id": "sportsman", "word": "sportsman", "phonetic": "/ˈspɔːtsmən/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "运动员", "examples": [] }
    ]
  },
  {
    "id": "nationwide", "word": "nationwide", "phonetic": "/ˌneɪʃnˈwaɪd/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "全国范围的", "examples": [] },
      { "pos": "adv.", "zh": "在全国", "examples": [] }
    ]
  },
  {
    "id": "integrity", "word": "integrity", "phonetic": "/ɪnˈteɡrəti/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "正直，诚实；完整", "examples": [] }
    ]
  },
  {
    "id": "visa", "word": "visa", "phonetic": "/ˈviːzə/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "签证", "examples": [] }
    ]
  },
  {
    "id": "eggplant", "word": "eggplant", "phonetic": "/ˈeɡplænt/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "茄子", "examples": [] }
    ]
  },
  {
    "id": "fight", "word": "fight", "phonetic": "/faɪt/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "打（仗）；斗争", "examples": [] }
    ]
  },
  {
    "id": "recognition", "word": "recognition", "phonetic": "/ˌrekəɡˈnɪʃən/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "认出，识别；承认", "examples": [] }
    ]
  },
  {
    "id": "anger", "word": "anger", "phonetic": "/ˈæŋɡə/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "怒，愤怒", "examples": [] },
      { "pos": "v.", "zh": "使发怒", "examples": [] }
    ]
  },
  {
    "id": "china", "word": "china", "phonetic": "/ˈtʃaɪnə/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "瓷器，瓷料", "examples": [] },
      { "pos": "n.", "zh": "（首字母大写）中国", "examples": [] }
    ]
  },
  {
    "id": "allow", "word": "allow", "phonetic": "/əˈlaʊ/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "允许，准许；任", "examples": [] }
    ]
  },
  {
    "id": "inland", "word": "inland", "phonetic": "/ˈɪnlænd/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "内陆的，内地的", "examples": [] },
      { "pos": "adv.", "zh": "在内陆，向内陆", "examples": [] }
    ]
  },
  {
    "id": "practice", "word": "practice", "phonetic": "/ˈpræktɪs/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "实践；练习；业务", "examples": [] },
      { "pos": "v.", "zh": "练习，实习，训练", "examples": [] }
    ]
  },
  {
    "id": "sight", "word": "sight", "phonetic": "/saɪt/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "视力；见；情景", "examples": [] }
    ]
  },
  {
    "id": "review", "word": "review", "phonetic": "/rɪˈvjuː/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "再检查", "examples": [] },
      { "pos": "n.", "zh": "复习；评论；回顾", "examples": [] }
    ]
  },
  {
    "id": "harsh", "word": "harsh", "phonetic": "/hɑːʃ/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "严厉的；刺耳的", "examples": [] }
    ]
  },
  {
    "id": "organ", "word": "organ", "phonetic": "/ˈɔːɡən/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "器官；机构；管风琴", "examples": [] }
    ]
  },
  {
    "id": "essay", "word": "essay", "phonetic": "/ˈeseɪ/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "短文，散文，小品文", "examples": [] }
    ]
  },
  {
    "id": "partner", "word": "partner", "phonetic": "/ˈpɑːtnə/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "伙伴；搭档；配偶", "examples": [] }
    ]
  },
  {
    "id": "safety", "word": "safety", "phonetic": "/ˈseɪfti/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "安全，保险", "examples": [] }
    ]
  },
  {
    "id": "basement", "word": "basement", "phonetic": "/ˈbeɪsmənt/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "地下室", "examples": [] }
    ]
  },
  {
    "id": "important", "word": "important", "phonetic": "/ɪmˈpɔːtənt/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "重要的；有势力的", "examples": [] }
    ]
  },
  {
    "id": "particle", "word": "particle", "phonetic": "/ˈpɑːtɪkl/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "粒子，微粒", "examples": [] }
    ]
  },
  {
    "id": "bureau", "word": "bureau", "phonetic": "/ˈbjʊərəʊ/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "局，司，处；社，所", "examples": [] }
    ]
  },
  {
    "id": "carrier", "word": "carrier", "phonetic": "/ˈkæriə/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "运输工具；运载工具", "examples": [] }
    ]
  },
  {
    "id": "clarify", "word": "clarify", "phonetic": "/ˈklærɪfaɪ/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "澄清，阐明", "examples": [] }
    ]
  },
  {
    "id": "unless", "word": "unless", "phonetic": "/ʌnˈles/", "unit": 14,
    "senses": [
      { "pos": "conj.", "zh": "除非，如果不", "examples": [] }
    ]
  },
  {
    "id": "guarantee", "word": "guarantee", "phonetic": "/ˌɡærənˈtiː/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "保证；担保物", "examples": [] }
    ]
  },
  {
    "id": "horn", "word": "horn", "phonetic": "/hɔːn/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "号角；警报器；角", "examples": [] }
    ]
  },
  {
    "id": "aunt", "word": "aunt", "phonetic": "/ɑːnt/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "伯母，婶母，姑母", "examples": [] }
    ]
  },
  {
    "id": "sense", "word": "sense", "phonetic": "/sens/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "感官；感觉；见识；意义，道理", "examples": [] }
    ]
  },
  {
    "id": "south", "word": "south", "phonetic": "/saʊθ/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "南，南方", "examples": [] },
      { "pos": "adj.", "zh": "南方的", "examples": [] }
    ]
  },
  {
    "id": "age", "word": "age", "phonetic": "/eɪdʒ/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "年龄；时代", "examples": [] },
      { "pos": "v.", "zh": "变老", "examples": [] }
    ]
  },
  {
    "id": "rather", "word": "rather", "phonetic": "/ˈrɑːðə/", "unit": 14,
    "senses": [
      { "pos": "adv.", "zh": "宁可，宁愿；相当", "examples": [] }
    ]
  },
  {
    "id": "reject", "word": "reject", "phonetic": "/rɪˈdʒekt/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "拒绝；丢掉；驳回", "examples": [] }
    ]
  },
  {
    "id": "football", "word": "football", "phonetic": "/ˈfʊtbɔːl/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "足球比赛；足球", "examples": [] }
    ]
  },
  {
    "id": "memorial", "word": "memorial", "phonetic": "/mɪˈmɔːriəl/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "纪念的；记忆的", "examples": [] }
    ]
  },
  {
    "id": "thrive", "word": "thrive", "phonetic": "/θraɪv/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "兴旺，繁荣，旺盛", "examples": [] }
    ]
  },
  {
    "id": "clerical", "word": "clerical", "phonetic": "/ˈklerɪkl/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "办公室工作的，文书的", "examples": [] }
    ]
  },
  {
    "id": "precious", "word": "precious", "phonetic": "/ˈpreʃəs/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "珍贵的，宝贵的", "examples": [] }
    ]
  },
  {
    "id": "negotiable", "word": "negotiable", "phonetic": "/nɪˈɡoʊʃiəbl/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "可协商的；可转让的", "examples": [] }
    ]
  },
  {
    "id": "warn", "word": "warn", "phonetic": "/wɔːn/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "警告；发生警告", "examples": [] }
    ]
  },
  {
    "id": "medicine", "word": "medicine", "phonetic": "/ˈmedɪsn/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "内服药；医学", "examples": [] }
    ]
  },
  {
    "id": "instance", "word": "instance", "phonetic": "/ˈɪnstəns/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "例子，实例，事例", "examples": [] }
    ]
  },
  {
    "id": "injury", "word": "injury", "phonetic": "/ˈɪndʒəri/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "损害，伤害；受伤处", "examples": [] }
    ]
  },
  {
    "id": "government", "word": "government", "phonetic": "/ˈɡʌvənmənt/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "政府；治理；政治", "examples": [] }
    ]
  },
  {
    "id": "candle", "word": "candle", "phonetic": "/ˈkændl/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "蜡烛；烛形物；烛光", "examples": [] }
    ]
  },
  {
    "id": "plant", "word": "plant", "phonetic": "/plɑːnt/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "植物；工厂", "examples": [] },
      { "pos": "v.", "zh": "栽种", "examples": [] }
    ]
  },
  {
    "id": "withstand", "word": "withstand", "phonetic": "/wɪðˈstænd/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "抵挡，反抗", "examples": [] }
    ]
  },
  {
    "id": "scripture", "word": "scripture", "phonetic": "/ˈskrɪptʃər/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "（宗教的）经文，圣典", "examples": [] }
    ]
  },
  {
    "id": "look", "word": "look", "phonetic": "/lʊk/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "看，显得", "examples": [] },
      { "pos": "n.", "zh": "看", "examples": [] }
    ]
  },
  {
    "id": "threaten", "word": "threaten", "phonetic": "/ˈθretn/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "威胁，恐吓", "examples": [] }
    ]
  },
  {
    "id": "hit", "word": "hit", "phonetic": "/hɪt/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "打；碰撞", "examples": [] },
      { "pos": "n.", "zh": "击", "examples": [] }
    ]
  },
  {
    "id": "petrol", "word": "petrol", "phonetic": "/ˈpetrəl/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "（英）汽油", "examples": [] }
    ]
  },
  {
    "id": "bachelor", "word": "bachelor", "phonetic": "/ˈbætʃələr/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "学士；单身汉", "examples": [] }
    ]
  },
  {
    "id": "character", "word": "character", "phonetic": "/ˈkærɪktə/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "性格；特性；角色；人物；（汉）字", "examples": [] }
    ]
  },
  {
    "id": "phrase", "word": "phrase", "phonetic": "/freɪz/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "短语；习惯用语", "examples": [] }
    ]
  },
  {
    "id": "nasty", "word": "nasty", "phonetic": "/ˈnæsti/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "龌龊的；淫猥的", "examples": [] }
    ]
  },
  {
    "id": "ancient", "word": "ancient", "phonetic": "/ˈeɪnʃənt/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "古代的，古老的", "examples": [] }
    ]
  },
  {
    "id": "mixture", "word": "mixture", "phonetic": "/ˈmɪkstʃə/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "混合；混合物", "examples": [] }
    ]
  },
  {
    "id": "command", "word": "command", "phonetic": "/kəˈmɑːnd/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "命令，指挥；控制", "examples": [] }
    ]
  },
  {
    "id": "perfect", "word": "perfect", "phonetic": "/ˈpɜːfɪkt/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "完美的；完全的", "examples": [] }
    ]
  },
  {
    "id": "whisper", "word": "whisper", "phonetic": "/ˈwɪspə/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "低声地讲；低语", "examples": [] }
    ]
  },
  {
    "id": "anxiety", "word": "anxiety", "phonetic": "/æŋˈzaɪəti/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "焦虑，忧虑；渴望", "examples": [] }
    ]
  },
  {
    "id": "level", "word": "level", "phonetic": "/ˈlevəl/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "水平面", "examples": [] },
      { "pos": "adj.", "zh": "水平的", "examples": [] }
    ]
  },
  {
    "id": "stability", "word": "stability", "phonetic": "/stəˈbɪlɪti/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "稳定，稳定性，巩固", "examples": [] }
    ]
  },
  {
    "id": "crawl", "word": "crawl", "phonetic": "/krɔːl/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "爬，爬行", "examples": [] }
    ]
  },
  {
    "id": "slogan", "word": "slogan", "phonetic": "/ˈsləʊɡən/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "标语，口号", "examples": [] }
    ]
  },
  {
    "id": "logo", "word": "logo", "phonetic": "/ˈloʊɡoʊ/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "标志，徽标", "examples": [] }
    ]
  },
  {
    "id": "notify", "word": "notify", "phonetic": "/ˈnoʊtɪfaɪ/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "通知，告知", "examples": [] }
    ]
  },
  {
    "id": "stiffen", "word": "stiffen", "phonetic": "/ˈstɪfn/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "使硬；使僵硬", "examples": [] }
    ]
  },
  {
    "id": "maintenance", "word": "maintenance", "phonetic": "/ˈmeɪntɪnəns/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "维持，保持；维修", "examples": [] }
    ]
  },
  {
    "id": "athlete", "word": "athlete", "phonetic": "/ˈæθliːt/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "运动员；田径运动员", "examples": [] }
    ]
  },
  {
    "id": "adult", "word": "adult", "phonetic": "/ˈædʌlt/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "成年人", "examples": [] },
      { "pos": "adj.", "zh": "成年的", "examples": [] }
    ]
  },
  {
    "id": "occasional", "word": "occasional", "phonetic": "/əˈkeɪʒənəl/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "偶然的；临时的", "examples": [] }
    ]
  },
  {
    "id": "happy", "word": "happy", "phonetic": "/ˈhæpi/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "快乐的；幸福的", "examples": [] }
    ]
  },
  {
    "id": "slice", "word": "slice", "phonetic": "/slaɪs/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "薄片，切片；部分", "examples": [] }
    ]
  },
  {
    "id": "figure", "word": "figure", "phonetic": "/ˈfɪɡə/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "数字；外形；人物", "examples": [] }
    ]
  },
  {
    "id": "waitress", "word": "waitress", "phonetic": "/ˈweɪtrəs/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "女服务员，女侍者", "examples": [] }
    ]
  },
  {
    "id": "blouse", "word": "blouse", "phonetic": "/blaʊs/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "女衬衫", "examples": [] }
    ]
  },
  {
    "id": "eye", "word": "eye", "phonetic": "/aɪ/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "眼睛；眼力；鉴赏力", "examples": [] }
    ]
  },
  {
    "id": "fun", "word": "fun", "phonetic": "/fʌn/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "乐趣，娱乐；玩笑", "examples": [] }
    ]
  },
  {
    "id": "surroundings", "word": "surroundings", "phonetic": "/səˈraʊndɪŋz/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "周围的事物，环境", "examples": [] }
    ]
  },
  {
    "id": "restore", "word": "restore", "phonetic": "/rɪsˈtɔː/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "恢复；归还；修补", "examples": [] }
    ]
  },
  {
    "id": "detect", "word": "detect", "phonetic": "/dɪˈtekt/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "察觉，发觉；侦察", "examples": [] }
    ]
  },
  {
    "id": "liable", "word": "liable", "phonetic": "/ˈlaɪəbl/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "易于…的；可能的", "examples": [] }
    ]
  },
  {
    "id": "assumption", "word": "assumption", "phonetic": "/əˈsʌmpʃn/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "假定，设想；承担", "examples": [] }
    ]
  },
  {
    "id": "gain", "word": "gain", "phonetic": "/ɡeɪn/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "获得；增加", "examples": [] },
      { "pos": "n.", "zh": "增进", "examples": [] }
    ]
  },
  {
    "id": "rubber", "word": "rubber", "phonetic": "/ˈrʌbə/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "橡皮（擦子）；橡胶", "examples": [] }
    ]
  },
  {
    "id": "basis", "word": "basis", "phonetic": "/ˈbeɪsɪs/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "基础，根据", "examples": [] }
    ]
  },
  {
    "id": "admission", "word": "admission", "phonetic": "/ədˈmɪʃən/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "允许进入；承认", "examples": [] }
    ]
  },
  {
    "id": "conform", "word": "conform", "phonetic": "/kənˈfɔːrm/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "遵守，符合；顺从", "examples": [] }
    ]
  },
  {
    "id": "navy", "word": "navy", "phonetic": "/ˈneɪvi/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "海军", "examples": [] }
    ]
  },
  {
    "id": "compatible", "word": "compatible", "phonetic": "/kəmˈpætəbl/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "兼容的；能和睦相处的", "examples": [] }
    ]
  },
  {
    "id": "meter", "word": "meter", "phonetic": "/ˈmiːtə/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "米；计量器，计，表", "examples": [] }
    ]
  },
  {
    "id": "theater", "word": "theater", "phonetic": "/ˈθɪətə/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "戏院；戏剧；教室", "examples": [] }
    ]
  },
  {
    "id": "hostile", "word": "hostile", "phonetic": "/ˈhɒstaɪl/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "敌方的；不友善的", "examples": [] }
    ]
  },
  {
    "id": "transit", "word": "transit", "phonetic": "/ˈtrænzɪt/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "运输，运送；中转，过境", "examples": [] }
    ]
  },
  {
    "id": "safe", "word": "safe", "phonetic": "/seɪf/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "安全的；谨慎的", "examples": [] },
      { "pos": "n.", "zh": "保险箱", "examples": [] }
    ]
  },
  {
    "id": "isolate", "word": "isolate", "phonetic": "/ˈaɪsəleɪt/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "使隔离，使孤立", "examples": [] }
    ]
  },
  {
    "id": "startle", "word": "startle", "phonetic": "/ˈstɑːtl/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "使大吃一惊", "examples": [] },
      { "pos": "n.", "zh": "吃惊", "examples": [] }
    ]
  },
  {
    "id": "veteran", "word": "veteran", "phonetic": "/ˈvetərən/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "老兵，老手", "examples": [] }
    ]
  },
  {
    "id": "opera", "word": "opera", "phonetic": "/ˈɒpərə/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "歌剧", "examples": [] }
    ]
  },
  {
    "id": "central", "word": "central", "phonetic": "/ˈsentrəl/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "中心的；主要的", "examples": [] }
    ]
  },
  {
    "id": "revenue", "word": "revenue", "phonetic": "/ˈrevənuː/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "收入；税收", "examples": [] }
    ]
  },
  {
    "id": "habitual", "word": "habitual", "phonetic": "/həˈbɪtjuəl/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "习惯性的，惯常的", "examples": [] }
    ]
  },
  {
    "id": "paperback", "word": "paperback", "phonetic": "/ˈpeɪpərbæk/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "平装书", "examples": [] }
    ]
  },
  {
    "id": "scold", "word": "scold", "phonetic": "/skəʊld/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "责骂；申斥", "examples": [] }
    ]
  },
  {
    "id": "beverage", "word": "beverage", "phonetic": "/ˈbevərɪdʒ/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "饮料", "examples": [] }
    ]
  },
  {
    "id": "durable", "word": "durable", "phonetic": "/ˈdjʊərəbl/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "耐久的，耐用的", "examples": [] }
    ]
  },
  {
    "id": "after", "word": "after", "phonetic": "/ˈɑːftə/", "unit": 14,
    "senses": [
      { "pos": "prep.", "zh": "在…以后；次于", "examples": [] }
    ]
  },
  {
    "id": "speech", "word": "speech", "phonetic": "/spiːtʃ/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "言语；演说；方言", "examples": [] }
    ]
  },
  {
    "id": "major", "word": "major", "phonetic": "/ˈmeɪdʒə/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "主要的；较大的", "examples": [] },
      { "pos": "n.", "zh": "专业", "examples": [] }
    ]
  },
  {
    "id": "undertaking", "word": "undertaking", "phonetic": "/ˌʌndəˈteɪkɪŋ/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "任务，事业；许诺", "examples": [] }
    ]
  },
  {
    "id": "easy-going", "word": "easy-going", "phonetic": "/ˌiːzi ˈɡoʊɪŋ/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "随和的，脾气好的", "examples": [] }
    ]
  },
  {
    "id": "criterion", "word": "criterion", "phonetic": "/kraɪˈtɪriən/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "标准，准则", "examples": [] }
    ]
  },
  {
    "id": "prison", "word": "prison", "phonetic": "/ˈprɪzn/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "监狱，监禁", "examples": [] }
    ]
  },
  {
    "id": "expectation", "word": "expectation", "phonetic": "/ˌekspekˈteɪʃən/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "期待，期望，预期", "examples": [] }
    ]
  },
  {
    "id": "architect", "word": "architect", "phonetic": "/ˈɑːrkɪtekt/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "建筑师", "examples": [] }
    ]
  },
  {
    "id": "converse", "word": "converse", "phonetic": "v. /kənˈvɜːrs/；adj. /ˈkɑːnvɜːrs/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "交谈，谈话", "examples": [] },
      { "pos": "adj.", "zh": "相反的，颠倒的", "examples": [] }
    ]
  },
  {
    "id": "bridegroom", "word": "bridegroom", "phonetic": "/ˈbraɪdɡruːm/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "新郎", "examples": [] }
    ]
  },
  {
    "id": "easy", "word": "easy", "phonetic": "/ˈiːzi/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "容易的；安逸的", "examples": [] }
    ]
  },
  {
    "id": "partial", "word": "partial", "phonetic": "/ˈpɑːʃəl/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "部分的；不公平的", "examples": [] }
    ]
  },
  {
    "id": "drama", "word": "drama", "phonetic": "/ˈdrɑːmə/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "一出戏剧，剧本", "examples": [] }
    ]
  },
  {
    "id": "product", "word": "product", "phonetic": "/ˈprɒdəkt/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "产品，产物；（乘）积", "examples": [] }
    ]
  },
  {
    "id": "implication", "word": "implication", "phonetic": "/ˌɪmplɪˈkeɪʃən/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "含义，暗示，暗指", "examples": [] }
    ]
  },
  {
    "id": "preserve", "word": "preserve", "phonetic": "/prɪˈzɜːv/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "保护；保存；腌渍", "examples": [] }
    ]
  },
  {
    "id": "determination", "word": "determination", "phonetic": "/dɪˌtɜːmɪˈneɪʃən/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "决心，决定；确定", "examples": [] }
    ]
  },
  {
    "id": "responsible", "word": "responsible", "phonetic": "/rɪsˈpɒnsəbl/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "有责任的；尽责的", "examples": [] }
    ]
  },
  {
    "id": "tragic", "word": "tragic", "phonetic": "/ˈtrædʒɪk/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "悲惨的；悲剧的", "examples": [] }
    ]
  },
  {
    "id": "outdoors", "word": "outdoors", "phonetic": "/aʊtˈdɔːz/", "unit": 14,
    "senses": [
      { "pos": "adv.", "zh": "在户外，在野外", "examples": [] }
    ]
  },
  {
    "id": "into", "word": "into", "phonetic": "/ˈɪntu/", "unit": 14,
    "senses": [
      { "pos": "prep.", "zh": "进，入；进入到", "examples": [] }
    ]
  },
  {
    "id": "least", "word": "least", "phonetic": "/liːst/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "最少的", "examples": [] },
      { "pos": "adv.", "zh": "最少", "examples": [] }
    ]
  },
  {
    "id": "urgent", "word": "urgent", "phonetic": "/ˈɜːdʒənt/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "紧急的；强求的", "examples": [] }
    ]
  },
  {
    "id": "selfish", "word": "selfish", "phonetic": "/ˈselfɪʃ/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "自私的，利己的", "examples": [] }
    ]
  },
  {
    "id": "volume", "word": "volume", "phonetic": "/ˈvɒljuːm/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "卷，册；容积；音量", "examples": [] }
    ]
  },
  {
    "id": "throw", "word": "throw", "phonetic": "/θrəʊ/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "投，掷，抛，扔", "examples": [] }
    ]
  },
  {
    "id": "because", "word": "because", "phonetic": "/bɪˈkɒz/", "unit": 14,
    "senses": [
      { "pos": "conj.", "zh": "由于，因为", "examples": [] }
    ]
  },
  {
    "id": "February", "word": "February", "phonetic": "/ˈfebruəri/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "二月", "examples": [] }
    ]
  },
  {
    "id": "ago", "word": "ago", "phonetic": "/əˈɡəʊ/", "unit": 14,
    "senses": [
      { "pos": "adv.", "zh": "以前", "examples": [] }
    ]
  },
  {
    "id": "operate", "word": "operate", "phonetic": "/ˈɒpəreɪt/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "操作；施行手术", "examples": [] }
    ]
  },
  {
    "id": "stuff", "word": "stuff", "phonetic": "/stʌf/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "材料", "examples": [] },
      { "pos": "v.", "zh": "装，填，塞", "examples": [] }
    ]
  },
  // ==================== List 15 ====================
  {
    "id": "university", "word": "university", "phonetic": "/ˌjuːnɪˈvɜːsɪti/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "大学，综合性大学", "examples": [] }
    ]
  },
  {
    "id": "baby boom", "word": "baby boom", "phonetic": "/ˈbeɪbi buːm/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "生育高峰，婴儿潮", "examples": [] }
    ]
  },
  {
    "id": "optimism", "word": "optimism", "phonetic": "/ˈɑːptɪmɪzəm/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "乐观，乐观主义", "examples": [] }
    ]
  },
  {
    "id": "clue", "word": "clue", "phonetic": "/kluː/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "线索，暗示，提示", "examples": [] }
    ]
  },
  {
    "id": "assume", "word": "assume", "phonetic": "/əˈsjuːm/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "假定；承担；呈现", "examples": [] }
    ]
  },
  {
    "id": "bill", "word": "bill", "phonetic": "/bɪl/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "账单；招贴；票据", "examples": [] }
    ]
  },
  {
    "id": "pair", "word": "pair", "phonetic": "/peə/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "一对", "examples": [] },
      { "pos": "v.", "zh": "成对，配对", "examples": [] }
    ]
  },
  {
    "id": "ever", "word": "ever", "phonetic": "/ˈevə/", "unit": 15,
    "senses": [
      { "pos": "adv.", "zh": "在任何时候；曾经", "examples": [] }
    ]
  },
  {
    "id": "circular", "word": "circular", "phonetic": "/ˈsɜːkjʊlə/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "圆的；循环的", "examples": [] }
    ]
  },
  {
    "id": "twentieth", "word": "twentieth", "phonetic": "/ˈtwentiɪθ/", "unit": 15,
    "senses": [
      { "pos": "num.", "zh": "第二十", "examples": [] }
    ]
  },
  {
    "id": "invest", "word": "invest", "phonetic": "/ɪnˈvest/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "投资；投入", "examples": [] }
    ]
  },
  {
    "id": "deed", "word": "deed", "phonetic": "/diːd/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "行为；功绩；契约", "examples": [] }
    ]
  },
  {
    "id": "refuse", "word": "refuse", "phonetic": "/rɪˈfjuːz/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "拒绝", "examples": [] }
    ]
  },
  {
    "id": "I", "word": "I", "phonetic": "/aɪ/", "unit": 15,
    "senses": [
      { "pos": "pron.", "zh": "（主格）我", "examples": [] }
    ]
  },
  {
    "id": "fruit", "word": "fruit", "phonetic": "/fruːt/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "水果；果实；成果", "examples": [] }
    ]
  },
  {
    "id": "also", "word": "also", "phonetic": "/ˈɔːlsəʊ/", "unit": 15,
    "senses": [
      { "pos": "adv.", "zh": "亦，也；而且，还", "examples": [] }
    ]
  },
  {
    "id": "pessimism", "word": "pessimism", "phonetic": "/ˈpesɪmɪzəm/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "悲观，悲观主义", "examples": [] }
    ]
  },
  {
    "id": "interview", "word": "interview", "phonetic": "/ˈɪntəvjuː/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "接见；会见；面谈", "examples": [] }
    ]
  },
  {
    "id": "blood", "word": "blood", "phonetic": "/blʌd/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "血，血液；血统", "examples": [] }
    ]
  },
  {
    "id": "very", "word": "very", "phonetic": "/ˈveri/", "unit": 15,
    "senses": [
      { "pos": "adv.", "zh": "很；完全", "examples": [] },
      { "pos": "adj.", "zh": "真的", "examples": [] }
    ]
  },
  {
    "id": "bridge", "word": "bridge", "phonetic": "/brɪdʒ/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "桥，桥梁；桥牌", "examples": [] }
    ]
  },
  {
    "id": "competent", "word": "competent", "phonetic": "/ˈkɒmpɪtənt/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "有能力的；应该做的", "examples": [] }
    ]
  },
  {
    "id": "monster", "word": "monster", "phonetic": "/ˈmɑːnstər/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "怪物，妖怪；巨大的东西", "examples": [] }
    ]
  },
  {
    "id": "insect", "word": "insect", "phonetic": "/ˈɪnsekt/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "昆虫，虫", "examples": [] }
    ]
  },
  {
    "id": "loyalty", "word": "loyalty", "phonetic": "/ˈlɔɪəlti/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "忠诚，忠心", "examples": [] }
    ]
  },
  {
    "id": "saving", "word": "saving", "phonetic": "/ˈseɪvɪŋ/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "搭救；节约；存款", "examples": [] }
    ]
  },
  {
    "id": "overhear", "word": "overhear", "phonetic": "/ˌoʊvərˈhɪr/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "无意中听到，偷听到", "examples": [] }
    ]
  },
  {
    "id": "occur", "word": "occur", "phonetic": "/əˈkɜː/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "发生；出现，存在", "examples": [] }
    ]
  },
  {
    "id": "hatch", "word": "hatch", "phonetic": "/hætʃ/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "孵出；（蛋）孵化", "examples": [] }
    ]
  },
  {
    "id": "luncheon", "word": "luncheon", "phonetic": "/ˈlʌntʃən/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "午宴，正式的午餐", "examples": [] }
    ]
  },
  {
    "id": "convention", "word": "convention", "phonetic": "/kənˈvenʃən/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "习俗，惯例；公约", "examples": [] }
    ]
  },
  {
    "id": "portable", "word": "portable", "phonetic": "/ˈpɔːtəbl/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "轻便的；手提的", "examples": [] }
    ]
  },
  {
    "id": "single", "word": "single", "phonetic": "/ˈsɪŋɡl/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "单一的；独身的", "examples": [] }
    ]
  },
  {
    "id": "mode", "word": "mode", "phonetic": "/məʊd/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "方式，样式", "examples": [] }
    ]
  },
  {
    "id": "something", "word": "something", "phonetic": "/ˈsʌmθɪŋ/", "unit": 15,
    "senses": [
      { "pos": "pron.", "zh": "某事，某物", "examples": [] }
    ]
  },
  {
    "id": "clip", "word": "clip", "phonetic": "/klɪp/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "夹子；（视频）片段", "examples": [] },
      { "pos": "v.", "zh": "夹住；修剪", "examples": [] }
    ]
  },
  {
    "id": "within", "word": "within", "phonetic": "/wɪˈðɪn/", "unit": 15,
    "senses": [
      { "pos": "prep.", "zh": "在…里面", "examples": [] }
    ]
  },
  {
    "id": "stride", "word": "stride", "phonetic": "/straɪd/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "大步走", "examples": [] },
      { "pos": "n.", "zh": "大步；进展，进步", "examples": [] }
    ]
  },
  {
    "id": "staircase", "word": "staircase", "phonetic": "/ˈsteəkeɪs/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "楼梯，楼梯间", "examples": [] }
    ]
  },
  {
    "id": "troublesome", "word": "troublesome", "phonetic": "/ˈtrʌblsəm/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "令人烦恼的；麻烦的", "examples": [] }
    ]
  },
  {
    "id": "absorption", "word": "absorption", "phonetic": "/əbˈzɔːrpʃn/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "吸收；专注", "examples": [] }
    ]
  },
  {
    "id": "cease", "word": "cease", "phonetic": "/siːs/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "停止，停息", "examples": [] },
      { "pos": "n.", "zh": "停止，停息", "examples": [] }
    ]
  },
  {
    "id": "broke", "word": "broke", "phonetic": "/broʊk/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "身无分文的，破产的", "examples": [] },
      { "pos": "v.", "zh": "打破（break 的过去式）", "examples": [] }
    ]
  },
  {
    "id": "immigrate", "word": "immigrate", "phonetic": "/ˈɪmɪɡreɪt/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "（从国外）移民，移居入境", "examples": [] }
    ]
  },
  {
    "id": "terrorist", "word": "terrorist", "phonetic": "/ˈterərɪst/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "恐怖分子", "examples": [] }
    ]
  },
  {
    "id": "typical", "word": "typical", "phonetic": "/ˈtɪpɪkəl/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "典型的，代表性的", "examples": [] }
    ]
  },
  {
    "id": "male", "word": "male", "phonetic": "/meɪl/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "男的，雄的", "examples": [] },
      { "pos": "n.", "zh": "男子", "examples": [] }
    ]
  },
  {
    "id": "wait", "word": "wait", "phonetic": "/weɪt/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "等，等候", "examples": [] },
      { "pos": "n.", "zh": "等待", "examples": [] }
    ]
  },
  {
    "id": "dirty", "word": "dirty", "phonetic": "/ˈdɜːti/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "脏的；下流的", "examples": [] }
    ]
  },
  {
    "id": "o'clock", "word": "o'clock", "phonetic": "/əˈklɑːk/", "unit": 15,
    "senses": [
      { "pos": "adv.", "zh": "…点钟", "examples": [] }
    ]
  },
  {
    "id": "gorgeous", "word": "gorgeous", "phonetic": "/ˈɡɔːrdʒəs/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "非常漂亮的，极好的", "examples": [] }
    ]
  },
  {
    "id": "mushroom", "word": "mushroom", "phonetic": "/ˈmʌʃrʊm/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "蘑菇，菌类植物", "examples": [] }
    ]
  },
  {
    "id": "gradual", "word": "gradual", "phonetic": "/ˈɡrædjuəl/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "逐渐的；渐进的", "examples": [] }
    ]
  },
  {
    "id": "mobile", "word": "mobile", "phonetic": "/ˈməʊbaɪl/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "运动的；流动的", "examples": [] }
    ]
  },
  {
    "id": "federal", "word": "federal", "phonetic": "/ˈfedərəl/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "联邦的；联盟的", "examples": [] }
    ]
  },
  {
    "id": "impressive", "word": "impressive", "phonetic": "/ɪmˈpresɪv/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "给人印象深刻的", "examples": [] }
    ]
  },
  {
    "id": "shop", "word": "shop", "phonetic": "/ʃɒp/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "商店，店铺；车间", "examples": [] },
      { "pos": "v.", "zh": "购物", "examples": [] }
    ]
  },
  {
    "id": "deliberate", "word": "deliberate", "phonetic": "adj. /dɪˈlɪbərət/；v. /dɪˈlɪbəreɪt/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "故意的；深思熟虑的", "examples": [] },
      { "pos": "v.", "zh": "仔细考虑", "examples": [] }
    ]
  },
  {
    "id": "feasible", "word": "feasible", "phonetic": "/ˈfiːzəbl/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "可行的；可能的", "examples": [] }
    ]
  },
  {
    "id": "continue", "word": "continue", "phonetic": "/kənˈtɪnjuː/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "继续，连续；延伸", "examples": [] }
    ]
  },
  {
    "id": "any", "word": "any", "phonetic": "/ˈeni/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "什么，一些；任何的", "examples": [] }
    ]
  },
  {
    "id": "pill", "word": "pill", "phonetic": "/pɪl/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "药丸，丸剂", "examples": [] }
    ]
  },
  {
    "id": "brother", "word": "brother", "phonetic": "/ˈbrʌðə/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "兄弟；同事，同胞", "examples": [] }
    ]
  },
  {
    "id": "ten", "word": "ten", "phonetic": "/ten/", "unit": 15,
    "senses": [
      { "pos": "num.", "zh": "十，十个", "examples": [] }
    ]
  },
  {
    "id": "continual", "word": "continual", "phonetic": "/kənˈtɪnjuəl/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "不断的；连续的", "examples": [] }
    ]
  },
  {
    "id": "yellow", "word": "yellow", "phonetic": "/ˈjeləʊ/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "黄（色）的", "examples": [] },
      { "pos": "n.", "zh": "黄（色）", "examples": [] }
    ]
  },
  {
    "id": "her", "word": "her", "phonetic": "/hɜː/", "unit": 15,
    "senses": [
      { "pos": "pron.", "zh": "（宾格）她；她的", "examples": [] }
    ]
  },
  {
    "id": "province", "word": "province", "phonetic": "/ˈprɒvɪns/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "省；领域，部门", "examples": [] }
    ]
  },
  {
    "id": "tape", "word": "tape", "phonetic": "/teɪp/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "线带；磁带，录音带", "examples": [] }
    ]
  },
  {
    "id": "ambassador", "word": "ambassador", "phonetic": "/æmˈbæsədər/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "大使", "examples": [] }
    ]
  },
  {
    "id": "nourish", "word": "nourish", "phonetic": "/ˈnɜːrɪʃ/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "滋养，养育；培养（感情等）", "examples": [] }
    ]
  },
  {
    "id": "upwards", "word": "upwards", "phonetic": "/ˈʌpwədz/", "unit": 15,
    "senses": [
      { "pos": "adv.", "zh": "趋向上升；以上", "examples": [] }
    ]
  },
  {
    "id": "serious", "word": "serious", "phonetic": "/ˈsɪəriəs/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "严肃的；认真的", "examples": [] }
    ]
  },
  {
    "id": "discharge", "word": "discharge", "phonetic": "/dɪsˈtʃɑːdʒ/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "释放；排出", "examples": [] },
      { "pos": "n.", "zh": "释放", "examples": [] }
    ]
  },
  {
    "id": "poetry", "word": "poetry", "phonetic": "/ˈpəʊɪtri/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "诗，诗歌，诗作", "examples": [] }
    ]
  },
  {
    "id": "desire", "word": "desire", "phonetic": "/dɪˈzaɪə/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "想望；要求", "examples": [] },
      { "pos": "n.", "zh": "愿望", "examples": [] }
    ]
  },
  {
    "id": "truth", "word": "truth", "phonetic": "/truːθ/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "真理；真实；真实性", "examples": [] }
    ]
  },
  {
    "id": "medium", "word": "medium", "phonetic": "/ˈmiːdjəm/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "媒质；中间", "examples": [] },
      { "pos": "adj.", "zh": "中等的", "examples": [] }
    ]
  },
  {
    "id": "lease", "word": "lease", "phonetic": "/liːs/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "租约，租契", "examples": [] },
      { "pos": "v.", "zh": "租用，出租", "examples": [] }
    ]
  },
  {
    "id": "noon", "word": "noon", "phonetic": "/nuːn/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "正午，中午（同 midday）", "examples": [] }
    ]
  },
  {
    "id": "more", "word": "more", "phonetic": "/mɔː/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "更多的", "examples": [] },
      { "pos": "adv.", "zh": "更", "examples": [] }
    ]
  },
  {
    "id": "regarding", "word": "regarding", "phonetic": "/rɪˈɡɑːdɪŋ/", "unit": 15,
    "senses": [
      { "pos": "prep.", "zh": "关于（同 concerning）", "examples": [] }
    ]
  },
  {
    "id": "neutral", "word": "neutral", "phonetic": "/ˈnjuːtrəl/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "中立的；中性的", "examples": [] }
    ]
  },
  {
    "id": "borrow", "word": "borrow", "phonetic": "/ˈbɒrəʊ/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "借，借用，借入", "examples": [] }
    ]
  },
  {
    "id": "mean", "word": "mean", "phonetic": "/miːn/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "意思是，意指；打算", "examples": [] },
      { "pos": "adj.", "zh": "自私的；吝啬的", "examples": [] },
      { "pos": "adj.", "zh": "平均的", "examples": [] },
      { "pos": "n.", "zh": "平均值", "examples": [] }
    ]
  },
  {
    "id": "entrepreneur", "word": "entrepreneur", "phonetic": "/ˌɑːntrəprəˈnɜːr/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "企业家，创业者", "examples": [] }
    ]
  },
  {
    "id": "realistic", "word": "realistic", "phonetic": "/ˌriːəˈlɪstɪk/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "现实的，实际的；逼真的", "examples": [] }
    ]
  },
  {
    "id": "deficit", "word": "deficit", "phonetic": "/ˈdefɪsɪt/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "赤字，逆差；不足额", "examples": [] }
    ]
  },
  {
    "id": "plenty", "word": "plenty", "phonetic": "/ˈplenti/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "丰富，充足，大量", "examples": [] }
    ]
  },
  {
    "id": "speak", "word": "speak", "phonetic": "/spiːk/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "说话；发言；说", "examples": [] }
    ]
  },
  {
    "id": "punctual", "word": "punctual", "phonetic": "/ˈpʌŋktjuəl/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "严守时刻的；准时的", "examples": [] }
    ]
  },
  {
    "id": "stick", "word": "stick", "phonetic": "/stɪk/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "棍，棒", "examples": [] },
      { "pos": "v.", "zh": "刺；粘贴", "examples": [] }
    ]
  },
  {
    "id": "at", "word": "at", "phonetic": "/æt/", "unit": 15,
    "senses": [
      { "pos": "prep.", "zh": "在…里；在…时", "examples": [] }
    ]
  },
  {
    "id": "lace", "word": "lace", "phonetic": "/leɪs/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "鞋带，系带；花边", "examples": [] }
    ]
  },
  {
    "id": "emotion", "word": "emotion", "phonetic": "/ɪˈməʊʃən/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "情感，感情；激动", "examples": [] }
    ]
  },
  {
    "id": "base", "word": "base", "phonetic": "/beɪs/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "基础，底层；基地", "examples": [] },
      { "pos": "v.", "zh": "以…为根据", "examples": [] }
    ]
  },
  {
    "id": "originate", "word": "originate", "phonetic": "/əˈrɪdʒɪneɪt/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "起源于，发源；创始", "examples": [] }
    ]
  },
  {
    "id": "may", "word": "may", "phonetic": "/meɪ/", "unit": 15,
    "senses": [
      { "pos": "aux.", "zh": "可能；可以；祝", "examples": [] },
      { "pos": "n.", "zh": "（首字母大写）五月", "examples": [] }
    ]
  },
  {
    "id": "interpretation", "word": "interpretation", "phonetic": "/ɪnˌtɜːprɪˈteɪʃən/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "解释；口译", "examples": [] }
    ]
  },
  {
    "id": "apologize", "word": "apologize", "phonetic": "/əˈpɒlədʒaɪz/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "道歉，谢罪，认错", "examples": [] }
    ]
  },
  {
    "id": "root", "word": "root", "phonetic": "/ruːt/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "根，根子", "examples": [] },
      { "pos": "v.", "zh": "生根", "examples": [] }
    ]
  },
  {
    "id": "permissive", "word": "permissive", "phonetic": "/pərˈmɪsɪv/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "纵容的，宽容的", "examples": [] }
    ]
  },
  {
    "id": "bulletin", "word": "bulletin", "phonetic": "/ˈbʊlətɪn/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "公告；新闻简报", "examples": [] }
    ]
  },
  {
    "id": "rough", "word": "rough", "phonetic": "/rʌf/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "表面不平的；粗略的", "examples": [] }
    ]
  },
  {
    "id": "statement", "word": "statement", "phonetic": "/ˈsteɪtmənt/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "陈述，声明", "examples": [] }
    ]
  },
  {
    "id": "manipulate", "word": "manipulate", "phonetic": "/məˈnɪpjuleɪt/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "操纵，控制；熟练地使用", "examples": [] }
    ]
  },
  {
    "id": "reach", "word": "reach", "phonetic": "/riːtʃ/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "抵达；伸出；达到", "examples": [] }
    ]
  },
  {
    "id": "museum", "word": "museum", "phonetic": "/mjuˈziːəm/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "博物馆；展览馆", "examples": [] }
    ]
  },
  {
    "id": "veil", "word": "veil", "phonetic": "/veɪl/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "面纱，面罩；遮蔽物", "examples": [] }
    ]
  },
  {
    "id": "sock", "word": "sock", "phonetic": "/sɒk/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "短袜", "examples": [] }
    ]
  },
  {
    "id": "refrain", "word": "refrain", "phonetic": "/rɪˈfreɪn/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "克制，忍住", "examples": [] },
      { "pos": "n.", "zh": "（歌曲的）副歌", "examples": [] }
    ]
  },
  {
    "id": "lodge", "word": "lodge", "phonetic": "/lɒdʒ/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "暂住，借宿，投宿", "examples": [] }
    ]
  },
  {
    "id": "assemble", "word": "assemble", "phonetic": "/əˈsembl/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "集合，召集；装配", "examples": [] }
    ]
  },
  {
    "id": "fantasy", "word": "fantasy", "phonetic": "/ˈfæntəsi/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "幻想，想象", "examples": [] }
    ]
  },
  {
    "id": "roof", "word": "roof", "phonetic": "/ruːf/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "屋顶，车顶；顶", "examples": [] }
    ]
  },
  {
    "id": "hijack", "word": "hijack", "phonetic": "/ˈhaɪdʒæk/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "劫持（飞机等）", "examples": [] },
      { "pos": "n.", "zh": "劫持", "examples": [] }
    ]
  },
  {
    "id": "sigh", "word": "sigh", "phonetic": "/saɪ/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "叹气，叹息", "examples": [] },
      { "pos": "v.", "zh": "叹气，叹息", "examples": [] }
    ]
  },
  {
    "id": "estimate", "word": "estimate", "phonetic": "v. /ˈestɪmeɪt/；n. /ˈestɪmət/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "估计，评价", "examples": [] },
      { "pos": "n.", "zh": "估计", "examples": [] }
    ]
  },
  {
    "id": "contrast", "word": "contrast", "phonetic": "/ˈkɒntræst/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "对比，对照，悬殊", "examples": [] }
    ]
  },
  {
    "id": "boil", "word": "boil", "phonetic": "/bɔɪl/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "沸腾；汽化；煮沸", "examples": [] }
    ]
  },
  {
    "id": "thirst", "word": "thirst", "phonetic": "/θɜːst/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "渴，口渴；渴望", "examples": [] }
    ]
  },
  {
    "id": "favorite", "word": "favorite", "phonetic": "/ˈfeɪvərɪt/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "特别受喜爱的", "examples": [] }
    ]
  },
  {
    "id": "inward", "word": "inward", "phonetic": "/ˈɪnwəd/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "里面的", "examples": [] },
      { "pos": "adv.", "zh": "向内", "examples": [] }
    ]
  },
  {
    "id": "municipal", "word": "municipal", "phonetic": "/mjuːˈnɪsɪpl/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "市政的，市的", "examples": [] }
    ]
  },
  {
    "id": "instant", "word": "instant", "phonetic": "/ˈɪnstənt/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "瞬间", "examples": [] },
      { "pos": "adj.", "zh": "立即的", "examples": [] }
    ]
  },
  {
    "id": "citizen", "word": "citizen", "phonetic": "/ˈsɪtɪzn/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "公民；市民，居民", "examples": [] }
    ]
  },
  {
    "id": "glory", "word": "glory", "phonetic": "/ˈɡlɔːri/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "光荣；荣誉的事", "examples": [] }
    ]
  },
  {
    "id": "musical", "word": "musical", "phonetic": "/ˈmjuːzɪkəl/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "音乐的；和谐的", "examples": [] }
    ]
  },
  {
    "id": "tube", "word": "tube", "phonetic": "/ˈtjuːb/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "管；电子管，显像管；（英国的）地铁", "examples": [] }
    ]
  },
  {
    "id": "entitle", "word": "entitle", "phonetic": "/ɪnˈtaɪtl/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "给…权利（或资格）", "examples": [] }
    ]
  },
  {
    "id": "believe", "word": "believe", "phonetic": "/bɪˈliːv/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "相信；认为", "examples": [] }
    ]
  },
  {
    "id": "deserve", "word": "deserve", "phonetic": "/dɪˈzɜːv/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "应受，值得", "examples": [] }
    ]
  },
  {
    "id": "bore", "word": "bore", "phonetic": "/bɔː/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "使厌烦；钻，挖", "examples": [] }
    ]
  },
  {
    "id": "gentle", "word": "gentle", "phonetic": "/ˈdʒentl/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "和蔼的；轻柔的", "examples": [] }
    ]
  },
  {
    "id": "solely", "word": "solely", "phonetic": "/ˈsəʊlli/", "unit": 15,
    "senses": [
      { "pos": "adv.", "zh": "单独地，唯一地", "examples": [] }
    ]
  },
  {
    "id": "condemn", "word": "condemn", "phonetic": "/kənˈdem/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "谴责，指责；判刑", "examples": [] }
    ]
  },
  {
    "id": "want", "word": "want", "phonetic": "/wɒnt/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "要", "examples": [] },
      { "pos": "n.", "zh": "需要；缺乏", "examples": [] }
    ]
  },
  {
    "id": "imperial", "word": "imperial", "phonetic": "/ɪmˈpɪriəl/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "帝国的，皇帝的", "examples": [] }
    ]
  },
  {
    "id": "kilogram", "word": "kilogram", "phonetic": "/ˈkɪləɡræm/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "千克，公斤", "examples": [] }
    ]
  },
  {
    "id": "council", "word": "council", "phonetic": "/ˈkaʊnsɪl/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "理事会，委员会", "examples": [] }
    ]
  },
  {
    "id": "commercial", "word": "commercial", "phonetic": "/kəˈmɜːʃəl/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "商业的；商品化的", "examples": [] },
      { "pos": "n.", "zh": "商业广告", "examples": [] }
    ]
  },
  {
    "id": "motive", "word": "motive", "phonetic": "/ˈməʊtɪv/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "动机，目的", "examples": [] }
    ]
  },
  {
    "id": "gratitude", "word": "gratitude", "phonetic": "/ˈɡrætɪtjuːd/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "感激，感谢，感恩", "examples": [] }
    ]
  },
  {
    "id": "effect", "word": "effect", "phonetic": "/ɪˈfekt/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "结果；效果，效力", "examples": [] }
    ]
  },
  {
    "id": "elder", "word": "elder", "phonetic": "/ˈeldə/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "年龄较大的", "examples": [] },
      { "pos": "n.", "zh": "长者", "examples": [] }
    ]
  },
  {
    "id": "nucleus", "word": "nucleus", "phonetic": "/ˈnjuːkliəs/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "核，核心；（原子）核", "examples": [] }
    ]
  },
  {
    "id": "doubt", "word": "doubt", "phonetic": "/daʊt/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "怀疑；疑虑", "examples": [] },
      { "pos": "v.", "zh": "怀疑", "examples": [] }
    ]
  },
  {
    "id": "diabetes", "word": "diabetes", "phonetic": "/ˌdaɪəˈbiːtiːz/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "糖尿病", "examples": [] }
    ]
  },
  {
    "id": "merchant", "word": "merchant", "phonetic": "/ˈmɜːtʃənt/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "商人；零售商", "examples": [] }
    ]
  },
  {
    "id": "zoo", "word": "zoo", "phonetic": "/zuː/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "动物园", "examples": [] }
    ]
  },
  {
    "id": "tradition", "word": "tradition", "phonetic": "/trəˈdɪʃən/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "传统，惯例", "examples": [] }
    ]
  },
  {
    "id": "drastic", "word": "drastic", "phonetic": "/ˈdræstɪk/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "剧烈的，极端的", "examples": [] }
    ]
  },
  {
    "id": "slap", "word": "slap", "phonetic": "/slæp/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "用手掌打，掴", "examples": [] },
      { "pos": "n.", "zh": "一巴掌，一记耳光", "examples": [] }
    ]
  },
  {
    "id": "setback", "word": "setback", "phonetic": "/ˈsetbæk/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "挫折，阻碍", "examples": [] }
    ]
  },
  {
    "id": "sweet", "word": "sweet", "phonetic": "/swiːt/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "甜的；愉快的", "examples": [] }
    ]
  },
  {
    "id": "bull", "word": "bull", "phonetic": "/bʊl/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "公牛；雄的象", "examples": [] }
    ]
  },
  {
    "id": "part", "word": "part", "phonetic": "/pɑːt/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "一部分；零件；本分", "examples": [] }
    ]
  },
  {
    "id": "tumor", "word": "tumor", "phonetic": "/ˈtuːmər/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "肿瘤", "examples": [] }
    ]
  },
  {
    "id": "sad", "word": "sad", "phonetic": "/sæd/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "悲哀的，令人悲痛的", "examples": [] }
    ]
  },
  {
    "id": "calculate", "word": "calculate", "phonetic": "/ˈkælkjʊleɪt/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "计算；估计；计划", "examples": [] }
    ]
  },
  {
    "id": "fish", "word": "fish", "phonetic": "/fɪʃ/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "鱼，鱼肉", "examples": [] },
      { "pos": "v.", "zh": "钓鱼", "examples": [] }
    ]
  },
  {
    "id": "stair", "word": "stair", "phonetic": "/steə/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "楼梯", "examples": [] }
    ]
  },
  {
    "id": "underline", "word": "underline", "phonetic": "/ˌʌndəˈlaɪn/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "划线于…之下；强调", "examples": [] }
    ]
  },
  {
    "id": "historical", "word": "historical", "phonetic": "/hɪsˈtɒrɪkəl/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "历史的，有关历史的", "examples": [] }
    ]
  },
  {
    "id": "steel", "word": "steel", "phonetic": "/stiːl/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "钢，钢铁", "examples": [] }
    ]
  },
  {
    "id": "clinic", "word": "clinic", "phonetic": "/ˈklɪnɪk/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "诊所，门诊部", "examples": [] }
    ]
  },
  {
    "id": "cab", "word": "cab", "phonetic": "/kæb/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "出租车；驾驶室", "examples": [] }
    ]
  },
  {
    "id": "atmosphere", "word": "atmosphere", "phonetic": "/ˈætməsfɪə/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "大气；空气；气氛", "examples": [] }
    ]
  },
  {
    "id": "beam", "word": "beam", "phonetic": "/biːm/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "梁；横梁；束，柱", "examples": [] }
    ]
  },
  {
    "id": "charter", "word": "charter", "phonetic": "/ˈtʃɑːrtər/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "宪章，章程；包租", "examples": [] },
      { "pos": "v.", "zh": "包租（飞机、船等）", "examples": [] }
    ]
  },
  {
    "id": "camera", "word": "camera", "phonetic": "/ˈkæmərə/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "照相机，摄影机", "examples": [] }
    ]
  },
  {
    "id": "hostess", "word": "hostess", "phonetic": "/ˈhəʊstɪs/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "女主人；空姐", "examples": [] }
    ]
  },
  {
    "id": "skillful", "word": "skillful", "phonetic": "/ˈskɪlfʊl/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "灵巧的，娴熟的", "examples": [] }
    ]
  },
  {
    "id": "complete", "word": "complete", "phonetic": "/kəmˈpliːt/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "完整的；完成的", "examples": [] }
    ]
  },
  {
    "id": "lame", "word": "lame", "phonetic": "/leɪm/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "跛的；瘸的，残废的", "examples": [] }
    ]
  },
  {
    "id": "astonish", "word": "astonish", "phonetic": "/əsˈtɒnɪʃ/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "使惊讶，使吃惊", "examples": [] }
    ]
  },
  {
    "id": "bonus", "word": "bonus", "phonetic": "/ˈboʊnəs/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "奖金，红利；额外的好处", "examples": [] }
    ]
  },
  {
    "id": "thousand", "word": "thousand", "phonetic": "/ˈθaʊzənd/", "unit": 15,
    "senses": [
      { "pos": "num.", "zh": "千，千个", "examples": [] },
      { "pos": "n.", "zh": "无数", "examples": [] }
    ]
  },
  {
    "id": "retention", "word": "retention", "phonetic": "/rɪˈtenʃn/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "保持，保留；记忆力", "examples": [] }
    ]
  },
  {
    "id": "utmost", "word": "utmost", "phonetic": "/ˈʌtməʊst/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "最远的", "examples": [] },
      { "pos": "n.", "zh": "极限", "examples": [] }
    ]
  },
  {
    "id": "exterior", "word": "exterior", "phonetic": "/eksˈtɪəriə/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "外部的；对外的", "examples": [] }
    ]
  },
  {
    "id": "owe", "word": "owe", "phonetic": "/əʊ/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "欠；应把…归功于", "examples": [] }
    ]
  },
  {
    "id": "anxious", "word": "anxious", "phonetic": "/ˈæŋkʃəs/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "忧虑的；渴望的", "examples": [] }
    ]
  },
  {
    "id": "east", "word": "east", "phonetic": "/iːst/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "东；东部", "examples": [] },
      { "pos": "adv.", "zh": "在东方", "examples": [] }
    ]
  },
  {
    "id": "cover", "word": "cover", "phonetic": "/ˈkʌvə/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "盖，包括", "examples": [] },
      { "pos": "n.", "zh": "盖子", "examples": [] }
    ]
  },
  {
    "id": "conversion", "word": "conversion", "phonetic": "/kənˈvɜːʃən/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "转变，转化；改变", "examples": [] }
    ]
  },
  {
    "id": "mathematics", "word": "mathematics", "phonetic": "/ˌmæθɪˈmætɪks/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "数学", "examples": [] }
    ]
  },
  {
    "id": "awake", "word": "awake", "phonetic": "/əˈweɪk/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "醒着的", "examples": [] },
      { "pos": "v.", "zh": "唤醒", "examples": [] }
    ]
  },
  {
    "id": "payroll", "word": "payroll", "phonetic": "/ˈpeɪroʊl/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "（公司的）工资名单；工资总额", "examples": [] }
    ]
  },
  {
    "id": "contaminate", "word": "contaminate", "phonetic": "/kənˈtæmɪneɪt/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "污染，弄脏", "examples": [] }
    ]
  },
  {
    "id": "dignity", "word": "dignity", "phonetic": "/ˈdɪɡnəti/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "尊严；庄重", "examples": [] }
    ]
  },
  {
    "id": "infinite", "word": "infinite", "phonetic": "/ˈɪnfɪnɪt/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "无限的；无数的", "examples": [] }
    ]
  },
  {
    "id": "achieve", "word": "achieve", "phonetic": "/əˈtʃiːv/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "实现；取得", "examples": [
        { "en": "He finally achieved his goal of running a full marathon.", "zh": "他终于实现了跑完全程马拉松的目标。", "hl": "achieved" }
      ] }
    ]
  },
  {
    "id": "memo", "word": "memo", "phonetic": "/ˈmemoʊ/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "备忘录，便条", "examples": [] }
    ]
  },
  {
    "id": "low", "word": "low", "phonetic": "/ləʊ/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "低的，矮的；低下的", "examples": [] }
    ]
  },
  {
    "id": "long", "word": "long", "phonetic": "/lɒŋ/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "长的；远的", "examples": [] },
      { "pos": "adv.", "zh": "长久", "examples": [] },
      { "pos": "v.", "zh": "渴望，极想念", "examples": [] }
    ]
  },
  {
    "id": "prove", "word": "prove", "phonetic": "/pruːv/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "证明；结果是", "examples": [] }
    ]
  },
  {
    "id": "what", "word": "what", "phonetic": "/wɒt/", "unit": 15,
    "senses": [
      { "pos": "pron.", "zh": "什么", "examples": [] },
      { "pos": "adj.", "zh": "什么", "examples": [] }
    ]
  },
  {
    "id": "thereby", "word": "thereby", "phonetic": "/ˌðeəˈbaɪ/", "unit": 15,
    "senses": [
      { "pos": "adv.", "zh": "因此，从而，由此", "examples": [] }
    ]
  },
  {
    "id": "need", "word": "need", "phonetic": "/niːd/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "需要", "examples": [] },
      { "pos": "aux.", "zh": "需要", "examples": [] }
    ]
  },
  {
    "id": "brutal", "word": "brutal", "phonetic": "/ˈbruːtl/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "残忍的，野蛮的；严酷的", "examples": [] }
    ]
  },
  {
    "id": "pirate", "word": "pirate", "phonetic": "/ˈpaɪrət/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "海盗；盗版者", "examples": [] },
      { "pos": "v.", "zh": "盗版，盗印", "examples": [] }
    ]
  },
  {
    "id": "exhibit", "word": "exhibit", "phonetic": "/ɪɡˈzɪbɪt/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "展出，展览；表现出", "examples": [] },
      { "pos": "n.", "zh": "展览品", "examples": [] }
    ]
  },
  {
    "id": "oneself", "word": "oneself", "phonetic": "/wʌnˈself/", "unit": 15,
    "senses": [
      { "pos": "pron.", "zh": "自己；亲自", "examples": [] }
    ]
  },
  {
    "id": "before", "word": "before", "phonetic": "/bɪˈfɔː/", "unit": 15,
    "senses": [
      { "pos": "prep.", "zh": "在…以前；向…", "examples": [] }
    ]
  },
  {
    "id": "basin", "word": "basin", "phonetic": "/ˈbeɪsn/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "盆，洗脸盆；盆地", "examples": [] }
    ]
  },
  {
    "id": "hence", "word": "hence", "phonetic": "/hens/", "unit": 15,
    "senses": [
      { "pos": "adv.", "zh": "因此，所以；今后", "examples": [] }
    ]
  },
  {
    "id": "crop", "word": "crop", "phonetic": "/krɒp/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "农作物，庄稼；一熟", "examples": [] }
    ]
  },
  {
    "id": "watch", "word": "watch", "phonetic": "/wɒtʃ/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "观看", "examples": [] },
      { "pos": "n.", "zh": "手表", "examples": [] }
    ]
  },
  {
    "id": "exemplify", "word": "exemplify", "phonetic": "/ɪɡˈzemplɪfaɪ/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "是…的典范；举例说明", "examples": [] }
    ]
  },
  {
    "id": "golden", "word": "golden", "phonetic": "/ˈɡəʊldən/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "金色的；极好的", "examples": [] }
    ]
  },
  {
    "id": "speed", "word": "speed", "phonetic": "/spiːd/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "快；速率", "examples": [] },
      { "pos": "v.", "zh": "快行", "examples": [] }
    ]
  },
  {
    "id": "weigh", "word": "weigh", "phonetic": "/weɪ/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "称…的重量；掂量", "examples": [] }
    ]
  },
  {
    "id": "democracy", "word": "democracy", "phonetic": "/dɪˈmɒkrəsi/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "民主，民主制", "examples": [] }
    ]
  },
  {
    "id": "author", "word": "author", "phonetic": "/ˈɔːθə/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "作者，作家", "examples": [] }
    ]
  },
  {
    "id": "shortcoming", "word": "shortcoming", "phonetic": "/ˈʃɔːtkʌmɪŋ/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "短处，缺点", "examples": [] }
    ]
  },
  {
    "id": "smile", "word": "smile", "phonetic": "/smaɪl/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "微笑", "examples": [] },
      { "pos": "n.", "zh": "微笑，笑容", "examples": [] }
    ]
  },
  {
    "id": "liberty", "word": "liberty", "phonetic": "/ˈlɪbəti/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "自由；释放；许可", "examples": [] }
    ]
  },
  {
    "id": "attend", "word": "attend", "phonetic": "/əˈtend/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "出席；照顾，护理", "examples": [] }
    ]
  },
  {
    "id": "silence", "word": "silence", "phonetic": "/ˈsaɪləns/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "沉默；寂静", "examples": [] },
      { "pos": "v.", "zh": "使沉默", "examples": [] }
    ]
  },
  {
    "id": "cross", "word": "cross", "phonetic": "/krɒs/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "穿过；使交叉", "examples": [] }
    ]
  },
  {
    "id": "relation", "word": "relation", "phonetic": "/rɪˈleɪʃən/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "关系，联系；家属", "examples": [] }
    ]
  },
  {
    "id": "ear", "word": "ear", "phonetic": "/ɪə/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "耳朵；听力，听觉", "examples": [] }
    ]
  },
  {
    "id": "trick", "word": "trick", "phonetic": "/trɪk/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "诡计；窍门", "examples": [] },
      { "pos": "v.", "zh": "哄骗", "examples": [] }
    ]
  },
  {
    "id": "marry", "word": "marry", "phonetic": "/ˈmæri/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "娶，嫁；结婚", "examples": [] }
    ]
  },
  {
    "id": "code", "word": "code", "phonetic": "/kəʊd/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "准则；法典；代码", "examples": [] }
    ]
  },
  {
    "id": "shade", "word": "shade", "phonetic": "/ʃeɪd/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "荫；遮光物", "examples": [] },
      { "pos": "v.", "zh": "荫蔽", "examples": [] }
    ]
  },
  {
    "id": "permission", "word": "permission", "phonetic": "/pəˈmɪʃən/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "允许，许可，同意", "examples": [] }
    ]
  },
  {
    "id": "inspect", "word": "inspect", "phonetic": "/ɪnˈspekt/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "检查，审查；检阅", "examples": [] }
    ]
  },
  {
    "id": "overthrow", "word": "overthrow", "phonetic": "v. /ˌoʊvərˈθroʊ/；n. /ˈoʊvərθroʊ/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "推翻，打倒", "examples": [] },
      { "pos": "n.", "zh": "推翻", "examples": [] }
    ]
  },
  {
    "id": "sit", "word": "sit", "phonetic": "/sɪt/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "坐，就坐；使坐", "examples": [] }
    ]
  },
  {
    "id": "crime", "word": "crime", "phonetic": "/kraɪm/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "罪，罪行；犯罪", "examples": [] }
    ]
  },
  {
    "id": "backyard", "word": "backyard", "phonetic": "/ˌbækˈjɑːrd/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "后院", "examples": [] }
    ]
  },
  {
    "id": "vivid", "word": "vivid", "phonetic": "/ˈvɪvɪd/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "鲜艳的；生动的", "examples": [] }
    ]
  },
  {
    "id": "mall", "word": "mall", "phonetic": "/mɔːl/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "购物中心", "examples": [] }
    ]
  },
  {
    "id": "seat", "word": "seat", "phonetic": "/siːt/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "座；座部", "examples": [] },
      { "pos": "v.", "zh": "使坐下", "examples": [] }
    ]
  },
  {
    "id": "oversight", "word": "oversight", "phonetic": "/ˈoʊvərsaɪt/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "疏忽，失察；监督", "examples": [] }
    ]
  },
  {
    "id": "incidentally", "word": "incidentally", "phonetic": "/ˌɪnsɪˈdentli/", "unit": 15,
    "senses": [
      { "pos": "adv.", "zh": "顺便说一句；附带地", "examples": [] }
    ]
  },
  {
    "id": "bother", "word": "bother", "phonetic": "/ˈbɒðə/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "烦扰，迷惑", "examples": [] },
      { "pos": "n.", "zh": "麻烦", "examples": [] }
    ]
  },
  {
    "id": "make", "word": "make", "phonetic": "/meɪk/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "使；做，制造", "examples": [] }
    ]
  },
  // ==================== List 16 ====================
  {
    "id": "death", "word": "death", "phonetic": "/deθ/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "死，死亡；灭亡", "examples": [] }
    ]
  },
  {
    "id": "itself", "word": "itself", "phonetic": "/ɪtˈself/", "unit": 16,
    "senses": [
      { "pos": "pron.", "zh": "它自己；自身", "examples": [] }
    ]
  },
  {
    "id": "cell phone", "word": "cell phone", "phonetic": "/ˈsel foʊn/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "手机", "examples": [] }
    ]
  },
  {
    "id": "marriage", "word": "marriage", "phonetic": "/ˈmærɪdʒ/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "结婚，婚姻；婚礼", "examples": [] }
    ]
  },
  {
    "id": "thirteen", "word": "thirteen", "phonetic": "/ˌθɜːˈtiːn/", "unit": 16,
    "senses": [
      { "pos": "num.", "zh": "十三，十三个", "examples": [] }
    ]
  },
  {
    "id": "volunteer", "word": "volunteer", "phonetic": "/ˌvɑːlənˈtɪr/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "志愿者", "examples": [] },
      { "pos": "v.", "zh": "自愿做，主动提供", "examples": [] }
    ]
  },
  {
    "id": "euro", "word": "euro", "phonetic": "/ˈjʊroʊ/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "欧元", "examples": [] }
    ]
  },
  {
    "id": "wallet", "word": "wallet", "phonetic": "/ˈwɒlɪt/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "钱包，皮夹子", "examples": [] }
    ]
  },
  {
    "id": "illustrate", "word": "illustrate", "phonetic": "/ˈɪləstreɪt/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "（用图等）说明", "examples": [] }
    ]
  },
  {
    "id": "vertical", "word": "vertical", "phonetic": "/ˈvɜːtɪkəl/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "垂直的，竖式的", "examples": [] }
    ]
  },
  {
    "id": "batch", "word": "batch", "phonetic": "/bætʃ/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "一批，一组", "examples": [] }
    ]
  },
  {
    "id": "priceless", "word": "priceless", "phonetic": "/ˈpraɪsləs/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "无价的，极贵重的", "examples": [] }
    ]
  },
  {
    "id": "acquire", "word": "acquire", "phonetic": "/əˈkwaɪər/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "获得；学到", "examples": [
        { "en": "Children usually acquire a new language faster than adults do.", "zh": "孩子学会一门新语言通常比成年人快。", "hl": "acquire" }
      ] }
    ]
  },
  {
    "id": "coherent", "word": "coherent", "phonetic": "/koʊˈhɪrənt/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "连贯的，有条理的", "examples": [] }
    ]
  },
  {
    "id": "political", "word": "political", "phonetic": "/pəˈlɪtɪkəl/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "政治的，政治上的", "examples": [] }
    ]
  },
  {
    "id": "protein", "word": "protein", "phonetic": "/ˈprəʊtiːn/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "蛋白质，朊", "examples": [] }
    ]
  },
  {
    "id": "calf", "word": "calf", "phonetic": "/kæf/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "小牛；小腿肚", "examples": [] }
    ]
  },
  {
    "id": "to", "word": "to", "phonetic": "/tuː/", "unit": 16,
    "senses": [
      { "pos": "prep.", "zh": "到，向，达到", "examples": [] }
    ]
  },
  {
    "id": "missile", "word": "missile", "phonetic": "/ˈmɪsaɪl/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "发射物；导弹", "examples": [] }
    ]
  },
  {
    "id": "applicant", "word": "applicant", "phonetic": "/ˈæplɪkənt/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "申请人", "examples": [] }
    ]
  },
  {
    "id": "exist", "word": "exist", "phonetic": "/ɪɡˈzɪst/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "存在；生存，生活", "examples": [] }
    ]
  },
  {
    "id": "pardon", "word": "pardon", "phonetic": "/ˈpɑːdn/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "原谅；赦免", "examples": [] },
      { "pos": "v.", "zh": "原谅", "examples": [] },
      { "pos": "int.", "zh": "对不起，请再说一遍", "examples": [] }
    ]
  },
  {
    "id": "ease", "word": "ease", "phonetic": "/iːz/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "容易，舒适", "examples": [] },
      { "pos": "v.", "zh": "缓和", "examples": [] }
    ]
  },
  {
    "id": "marsh", "word": "marsh", "phonetic": "/mɑːrʃ/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "沼泽，湿地", "examples": [] }
    ]
  },
  {
    "id": "towel", "word": "towel", "phonetic": "/ˈtaʊəl/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "毛巾，手巾", "examples": [] }
    ]
  },
  {
    "id": "limited", "word": "limited", "phonetic": "/ˈlɪmɪtɪd/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "有限的", "examples": [] }
    ]
  },
  {
    "id": "creative", "word": "creative", "phonetic": "/kriˈeɪtɪv/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "创造性的，创作的", "examples": [] }
    ]
  },
  {
    "id": "plastic", "word": "plastic", "phonetic": "/ˈplæstɪk/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "可塑的", "examples": [] },
      { "pos": "n.", "zh": "塑料", "examples": [] }
    ]
  },
  {
    "id": "evidence", "word": "evidence", "phonetic": "/ˈevɪdəns/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "根据；证据，证人", "examples": [] }
    ]
  },
  {
    "id": "vanish", "word": "vanish", "phonetic": "/ˈvænɪʃ/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "突然不见，消失", "examples": [] }
    ]
  },
  {
    "id": "copper", "word": "copper", "phonetic": "/ˈkɒpə/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "铜；铜币，铜制器", "examples": [] }
    ]
  },
  {
    "id": "hesitate", "word": "hesitate", "phonetic": "/ˈhezɪteɪt/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "犹豫，踌躇；含糊", "examples": [] }
    ]
  },
  {
    "id": "alongside", "word": "alongside", "phonetic": "/əˌlɔːŋˈsaɪd/", "unit": 16,
    "senses": [
      { "pos": "prep.", "zh": "在…旁边；与…一起", "examples": [] }
    ]
  },
  {
    "id": "claim", "word": "claim", "phonetic": "/kleɪm/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "声称，主张；索取", "examples": [] }
    ]
  },
  {
    "id": "shortage", "word": "shortage", "phonetic": "/ˈʃɔːtɪdʒ/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "不足，缺少，不足额", "examples": [] }
    ]
  },
  {
    "id": "string", "word": "string", "phonetic": "/strɪŋ/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "线，细绳；一串", "examples": [] }
    ]
  },
  {
    "id": "remind", "word": "remind", "phonetic": "/rɪˈmaɪnd/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "提醒，使想起", "examples": [] }
    ]
  },
  {
    "id": "hot dog", "word": "hot dog", "phonetic": "/ˈhɑːt dɔːɡ/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "热狗（香肠面包）", "examples": [] }
    ]
  },
  {
    "id": "huge", "word": "huge", "phonetic": "/hjuːdʒ/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "巨大的，庞大的（同 enormous）", "examples": [] }
    ]
  },
  {
    "id": "tent", "word": "tent", "phonetic": "/tent/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "帐篷", "examples": [] }
    ]
  },
  {
    "id": "idle", "word": "idle", "phonetic": "/ˈaɪdl/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "空闲的；懒散的", "examples": [] }
    ]
  },
  {
    "id": "competition", "word": "competition", "phonetic": "/kɒmpɪˈtɪʃən/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "竞争，比赛", "examples": [] }
    ]
  },
  {
    "id": "delivery", "word": "delivery", "phonetic": "/dɪˈlɪvəri/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "投递；交付；分娩", "examples": [] }
    ]
  },
  {
    "id": "collective", "word": "collective", "phonetic": "/kəˈlektɪv/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "集体的；集合性的", "examples": [] }
    ]
  },
  {
    "id": "concerted", "word": "concerted", "phonetic": "/kənˈsɜːrtɪd/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "共同的，协力的", "examples": [] }
    ]
  },
  {
    "id": "sheet", "word": "sheet", "phonetic": "/ʃiːt/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "被单；纸张；薄板", "examples": [] }
    ]
  },
  {
    "id": "persuasive", "word": "persuasive", "phonetic": "/pərˈsweɪsɪv/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "有说服力的", "examples": [] }
    ]
  },
  {
    "id": "overdue", "word": "overdue", "phonetic": "/ˌoʊvərˈduː/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "过期的，迟到的；早该有的", "examples": [] }
    ]
  },
  {
    "id": "impress", "word": "impress", "phonetic": "/ɪmˈpres/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "给…深刻印象", "examples": [] }
    ]
  },
  {
    "id": "electronic", "word": "electronic", "phonetic": "/ɪlekˈtrɒnɪk/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "电子的", "examples": [] }
    ]
  },
  {
    "id": "remote", "word": "remote", "phonetic": "/rɪˈməʊt/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "相隔很远的；冷淡的", "examples": [] }
    ]
  },
  {
    "id": "steady", "word": "steady", "phonetic": "/ˈstedi/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "稳固的", "examples": [] },
      { "pos": "v.", "zh": "使稳定", "examples": [] }
    ]
  },
  {
    "id": "toss", "word": "toss", "phonetic": "/tɔːs/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "扔，抛，掷", "examples": [] }
    ]
  },
  {
    "id": "elevate", "word": "elevate", "phonetic": "/ˈelɪveɪt/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "提升，提高；举起", "examples": [] }
    ]
  },
  {
    "id": "maximize", "word": "maximize", "phonetic": "/ˈmæksɪmaɪz/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "使最大化，充分利用", "examples": [] }
    ]
  },
  {
    "id": "time", "word": "time", "phonetic": "/taɪm/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "时间；时机；次，回", "examples": [] }
    ]
  },
  {
    "id": "establishment", "word": "establishment", "phonetic": "/ɪsˈtæblɪʃmənt/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "建立，设立，确立", "examples": [] }
    ]
  },
  {
    "id": "figurative", "word": "figurative", "phonetic": "/ˈfɪɡjərətɪv/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "比喻的，形象的", "examples": [] }
    ]
  },
  {
    "id": "concerning", "word": "concerning", "phonetic": "/kənˈsɜːnɪŋ/", "unit": 16,
    "senses": [
      { "pos": "prep.", "zh": "关于（同 regarding）", "examples": [] }
    ]
  },
  {
    "id": "institute", "word": "institute", "phonetic": "/ˈɪnstɪtjuːt/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "研究所；学院", "examples": [] }
    ]
  },
  {
    "id": "refresh", "word": "refresh", "phonetic": "/rɪˈfreʃ/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "使清新；恢复精神", "examples": [] }
    ]
  },
  {
    "id": "control", "word": "control", "phonetic": "/kənˈtrəʊl/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "控制，克制", "examples": [] },
      { "pos": "n.", "zh": "控制", "examples": [] }
    ]
  },
  {
    "id": "disguise", "word": "disguise", "phonetic": "/dɪsˈɡaɪz/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "隐瞒，掩埋", "examples": [] },
      { "pos": "n.", "zh": "假装", "examples": [] }
    ]
  },
  {
    "id": "decision", "word": "decision", "phonetic": "/dɪˈsɪʒən/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "决定，决心；果断", "examples": [] }
    ]
  },
  {
    "id": "military", "word": "military", "phonetic": "/ˈmɪlɪtəri/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "军事的；军人的", "examples": [] }
    ]
  },
  {
    "id": "conflict", "word": "conflict", "phonetic": "/ˈkɒnflɪkt/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "争论；冲突；斗争", "examples": [] }
    ]
  },
  {
    "id": "motel", "word": "motel", "phonetic": "/moʊˈtel/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "汽车旅馆", "examples": [] }
    ]
  },
  {
    "id": "forth", "word": "forth", "phonetic": "/fɔːθ/", "unit": 16,
    "senses": [
      { "pos": "adv.", "zh": "向前；向外，往外", "examples": [] }
    ]
  },
  {
    "id": "decrease", "word": "decrease", "phonetic": "v. /dɪˈkriːs/；n. /ˈdiːkriːs/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "减少，减小", "examples": [] },
      { "pos": "n.", "zh": "减少，减小", "examples": [] }
    ]
  },
  {
    "id": "about", "word": "about", "phonetic": "/əˈbaʊt/", "unit": 16,
    "senses": [
      { "pos": "prep.", "zh": "关于；在…周围", "examples": [] },
      { "pos": "adv.", "zh": "大约", "examples": [] }
    ]
  },
  {
    "id": "battery", "word": "battery", "phonetic": "/ˈbætəri/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "电池；一套，一组", "examples": [] }
    ]
  },
  {
    "id": "tide", "word": "tide", "phonetic": "/taɪd/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "潮，潮汐；潮流", "examples": [] }
    ]
  },
  {
    "id": "cowboy", "word": "cowboy", "phonetic": "/ˈkaʊbɔɪ/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "牛仔", "examples": [] }
    ]
  },
  {
    "id": "prize", "word": "prize", "phonetic": "/praɪz/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "奖赏，奖金", "examples": [] },
      { "pos": "v.", "zh": "珍视", "examples": [] }
    ]
  },
  {
    "id": "context", "word": "context", "phonetic": "/ˈkɑːntekst/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "上下文，语境；背景", "examples": [] }
    ]
  },
  {
    "id": "princess", "word": "princess", "phonetic": "/prɪnˈses/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "公主，王妃", "examples": [] }
    ]
  },
  {
    "id": "memory", "word": "memory", "phonetic": "/ˈmeməri/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "记忆；回忆；存储", "examples": [] }
    ]
  },
  {
    "id": "handsome", "word": "handsome", "phonetic": "/ˈhænsəm/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "英俊的；相当大的", "examples": [] }
    ]
  },
  {
    "id": "yield", "word": "yield", "phonetic": "/jiːld/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "出产", "examples": [] },
      { "pos": "n.", "zh": "产量", "examples": [] }
    ]
  },
  {
    "id": "tremble", "word": "tremble", "phonetic": "/ˈtrembl/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "发抖，哆嗦；摇动", "examples": [] }
    ]
  },
  {
    "id": "tremendous", "word": "tremendous", "phonetic": "/trɪˈmendəs/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "极大的，非常的", "examples": [] }
    ]
  },
  {
    "id": "apology", "word": "apology", "phonetic": "/əˈpɒlədʒi/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "道歉，认错，谢罪", "examples": [] }
    ]
  },
  {
    "id": "welcome", "word": "welcome", "phonetic": "/ˈwelkəm/", "unit": 16,
    "senses": [
      { "pos": "int.", "zh": "欢迎", "examples": [] },
      { "pos": "n.", "zh": "欢迎", "examples": [] },
      { "pos": "v.", "zh": "欢迎", "examples": [] }
    ]
  },
  {
    "id": "case", "word": "case", "phonetic": "/keɪs/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "情况；事实；病例", "examples": [] },
      { "pos": "n.", "zh": "箱（子），盒（子），套", "examples": [] }
    ]
  },
  {
    "id": "appetite", "word": "appetite", "phonetic": "/ˈæpɪtaɪt/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "食欲，胃口；欲望", "examples": [] }
    ]
  },
  {
    "id": "volt", "word": "volt", "phonetic": "/vəʊlt/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "伏特，伏", "examples": [] }
    ]
  },
  {
    "id": "foolish", "word": "foolish", "phonetic": "/ˈfuːlɪʃ/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "愚蠢的；鲁莽的", "examples": [] }
    ]
  },
  {
    "id": "carpenter", "word": "carpenter", "phonetic": "/ˈkɑːpɪntə/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "木工，木匠", "examples": [] }
    ]
  },
  {
    "id": "parallel", "word": "parallel", "phonetic": "/ˈpærəlel/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "平行的；相同的", "examples": [] }
    ]
  },
  {
    "id": "perception", "word": "perception", "phonetic": "/pərˈsepʃn/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "看法，认识；感知，洞察力", "examples": [] }
    ]
  },
  {
    "id": "crew", "word": "crew", "phonetic": "/kruː/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "全体船员", "examples": [] }
    ]
  },
  {
    "id": "successive", "word": "successive", "phonetic": "/səkˈsesɪv/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "连续的；接连的", "examples": [] }
    ]
  },
  {
    "id": "score", "word": "score", "phonetic": "/skɔː/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "得分，比数，成绩", "examples": [] }
    ]
  },
  {
    "id": "icy", "word": "icy", "phonetic": "/ˈaɪsi/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "冰冷的；结冰的；冷淡的", "examples": [] }
    ]
  },
  {
    "id": "sector", "word": "sector", "phonetic": "/ˈsektər/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "部门，行业；区域；扇形", "examples": [] }
    ]
  },
  {
    "id": "amid", "word": "amid", "phonetic": "/əˈmɪd/", "unit": 16,
    "senses": [
      { "pos": "prep.", "zh": "在…之中，在…期间", "examples": [] }
    ]
  },
  {
    "id": "leisure", "word": "leisure", "phonetic": "/ˈliːʒə/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "空闲时间；悠闲", "examples": [] }
    ]
  },
  {
    "id": "grasp", "word": "grasp", "phonetic": "/ɡrɑːsp/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "抓紧；掌握", "examples": [] },
      { "pos": "n.", "zh": "抓", "examples": [] }
    ]
  },
  {
    "id": "renovate", "word": "renovate", "phonetic": "/ˈrenəveɪt/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "翻新，修复（建筑物）", "examples": [] }
    ]
  },
  {
    "id": "cling", "word": "cling", "phonetic": "/klɪŋ/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "紧抓，紧贴；坚持", "examples": [] }
    ]
  },
  {
    "id": "dose", "word": "dose", "phonetic": "/dəʊs/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "剂量，用量；一剂", "examples": [] }
    ]
  },
  {
    "id": "terrible", "word": "terrible", "phonetic": "/ˈterəbl/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "可怕的；极度的", "examples": [] }
    ]
  },
  {
    "id": "railway", "word": "railway", "phonetic": "/ˈreɪlweɪ/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "铁路，铁道", "examples": [] }
    ]
  },
  {
    "id": "ask", "word": "ask", "phonetic": "/ɑːsk/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "问；要求；邀请", "examples": [] }
    ]
  },
  {
    "id": "female", "word": "female", "phonetic": "/ˈfiːmeɪl/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "雌性的动物；女子", "examples": [] }
    ]
  },
  {
    "id": "duration", "word": "duration", "phonetic": "/djuˈreɪʃən/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "持续，持久", "examples": [] }
    ]
  },
  {
    "id": "drink", "word": "drink", "phonetic": "/drɪŋk/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "饮；喝", "examples": [] },
      { "pos": "n.", "zh": "饮料", "examples": [] }
    ]
  },
  {
    "id": "chess", "word": "chess", "phonetic": "/tʃes/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "棋；国际象棋", "examples": [] }
    ]
  },
  {
    "id": "vegetable", "word": "vegetable", "phonetic": "/ˈvedʒɪtəbl/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "植物；蔬菜", "examples": [] }
    ]
  },
  {
    "id": "wool", "word": "wool", "phonetic": "/wʊl/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "羊毛；毛线，绒线", "examples": [] }
    ]
  },
  {
    "id": "napkin", "word": "napkin", "phonetic": "/ˈnæpkɪn/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "餐巾，餐巾纸", "examples": [] }
    ]
  },
  {
    "id": "cruise", "word": "cruise", "phonetic": "/kruːz/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "乘船游览，巡航", "examples": [] },
      { "pos": "v.", "zh": "乘船游览；巡航", "examples": [] }
    ]
  },
  {
    "id": "ninety", "word": "ninety", "phonetic": "/ˈnaɪnti/", "unit": 16,
    "senses": [
      { "pos": "num.", "zh": "九十，九十个", "examples": [] }
    ]
  },
  {
    "id": "regulate", "word": "regulate", "phonetic": "/ˈreɡjʊleɪt/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "管理，控制；调整", "examples": [] }
    ]
  },
  {
    "id": "tour", "word": "tour", "phonetic": "/tʊə/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "旅行，游历", "examples": [] },
      { "pos": "v.", "zh": "旅行，游历", "examples": [] }
    ]
  },
  {
    "id": "small", "word": "small", "phonetic": "/smɔːl/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "小的，少的；小型的", "examples": [] }
    ]
  },
  {
    "id": "grand", "word": "grand", "phonetic": "/ɡrænd/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "宏伟的；重大的", "examples": [] }
    ]
  },
  {
    "id": "tick", "word": "tick", "phonetic": "/tɪk/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "滴答声；记号", "examples": [] }
    ]
  },
  {
    "id": "where", "word": "where", "phonetic": "/weə/", "unit": 16,
    "senses": [
      { "pos": "adv.", "zh": "在哪里", "examples": [] },
      { "pos": "pron.", "zh": "哪里", "examples": [] }
    ]
  },
  {
    "id": "silicon", "word": "silicon", "phonetic": "/ˈsɪlɪkən/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "硅", "examples": [] }
    ]
  },
  {
    "id": "scholarship", "word": "scholarship", "phonetic": "/ˈskɒləʃɪp/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "学业成绩；奖学金", "examples": [] }
    ]
  },
  {
    "id": "kill", "word": "kill", "phonetic": "/kɪl/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "杀死；扼杀；消磨", "examples": [] }
    ]
  },
  {
    "id": "elderly", "word": "elderly", "phonetic": "/ˈeldərli/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "年长的，上了年纪的", "examples": [] }
    ]
  },
  {
    "id": "we", "word": "we", "phonetic": "/wiː/", "unit": 16,
    "senses": [
      { "pos": "pron.", "zh": "（主格）我们", "examples": [] }
    ]
  },
  {
    "id": "original", "word": "original", "phonetic": "/əˈrɪdʒənəl/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "最初的；新颖的", "examples": [] }
    ]
  },
  {
    "id": "thought", "word": "thought", "phonetic": "/θɔːt/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "思想；思维；想法", "examples": [] }
    ]
  },
  {
    "id": "angle", "word": "angle", "phonetic": "/ˈæŋɡl/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "角，角度", "examples": [] }
    ]
  },
  {
    "id": "monkey", "word": "monkey", "phonetic": "/ˈmʌŋki/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "猴子，猿", "examples": [] }
    ]
  },
  {
    "id": "ribbon", "word": "ribbon", "phonetic": "/ˈrɪbən/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "缎带，丝带；带", "examples": [] }
    ]
  },
  {
    "id": "wife", "word": "wife", "phonetic": "/waɪf/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "妻子", "examples": [] }
    ]
  },
  {
    "id": "ownership", "word": "ownership", "phonetic": "/ˈəʊnəʃɪp/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "所有（权），所有制", "examples": [] }
    ]
  },
  {
    "id": "optimistic", "word": "optimistic", "phonetic": "/ˌɒptɪˈmɪstɪk/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "乐观的，乐观主义的", "examples": [] }
    ]
  },
  {
    "id": "squeeze", "word": "squeeze", "phonetic": "/skwiːz/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "榨，挤；压榨", "examples": [] }
    ]
  },
  {
    "id": "cancel", "word": "cancel", "phonetic": "/ˈkænsəl/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "取消，撤消；删去", "examples": [] }
    ]
  },
  {
    "id": "committee", "word": "committee", "phonetic": "/kəˈmɪti/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "委员会；全体委员", "examples": [] }
    ]
  },
  {
    "id": "different", "word": "different", "phonetic": "/ˈdɪfrənt/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "不同的；差异的；各种的", "examples": [] }
    ]
  },
  {
    "id": "deprive", "word": "deprive", "phonetic": "/dɪˈpraɪv/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "剥夺，使丧失", "examples": [] }
    ]
  },
  {
    "id": "textile", "word": "textile", "phonetic": "/ˈtekstaɪl/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "纺织品", "examples": [] },
      { "pos": "adj.", "zh": "纺织的", "examples": [] }
    ]
  },
  {
    "id": "jam", "word": "jam", "phonetic": "/dʒæm/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "果酱", "examples": [] },
      { "pos": "v.", "zh": "使塞满；使堵塞", "examples": [] },
      { "pos": "n.", "zh": "堵塞，拥挤", "examples": [] }
    ]
  },
  {
    "id": "fatigue", "word": "fatigue", "phonetic": "/fəˈtiːɡ/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "疲劳，劳累", "examples": [] }
    ]
  },
  {
    "id": "lawyer", "word": "lawyer", "phonetic": "/ˈlɔːjə/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "律师；法学家", "examples": [] }
    ]
  },
  {
    "id": "migrate", "word": "migrate", "phonetic": "/ˈmaɪɡreɪt/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "迁移，迁徙；移居", "examples": [] }
    ]
  },
  {
    "id": "check", "word": "check", "phonetic": "/tʃek/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "检查；制止", "examples": [] },
      { "pos": "n.", "zh": "检查", "examples": [] },
      { "pos": "n.", "zh": "支票", "examples": [] }
    ]
  },
  {
    "id": "full", "word": "full", "phonetic": "/fʊl/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "满的；完全的", "examples": [] }
    ]
  },
  {
    "id": "mechanize", "word": "mechanize", "phonetic": "/ˈmekənaɪz/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "使机械化", "examples": [] }
    ]
  },
  {
    "id": "revise", "word": "revise", "phonetic": "/rɪˈvaɪz/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "修订，校订；修改；复习", "examples": [] }
    ]
  },
  {
    "id": "require", "word": "require", "phonetic": "/rɪˈkwaɪə/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "需要；要求，命令", "examples": [] }
    ]
  },
  {
    "id": "hardship", "word": "hardship", "phonetic": "/ˈhɑːdˌʃɪp/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "艰难，困苦", "examples": [] }
    ]
  },
  {
    "id": "search", "word": "search", "phonetic": "/sɜːtʃ/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "在…中搜寻，搜查", "examples": [] }
    ]
  },
  {
    "id": "second", "word": "second", "phonetic": "/ˈsekənd/", "unit": 16,
    "senses": [
      { "pos": "num.", "zh": "第二", "examples": [] },
      { "pos": "adj.", "zh": "二等的", "examples": [] },
      { "pos": "n.", "zh": "秒", "examples": [] }
    ]
  },
  {
    "id": "announce", "word": "announce", "phonetic": "/əˈnaʊns/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "宣布，宣告，发表", "examples": [] }
    ]
  },
  {
    "id": "pension", "word": "pension", "phonetic": "/ˈpenʃən/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "抚恤金，年金", "examples": [] }
    ]
  },
  {
    "id": "as", "word": "as", "phonetic": "/æz/", "unit": 16,
    "senses": [
      { "pos": "conj.", "zh": "当…的时候；像…一样；因为", "examples": [] },
      { "pos": "prep.", "zh": "作为", "examples": [] }
    ]
  },
  {
    "id": "fairy", "word": "fairy", "phonetic": "/ˈferi/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "仙女，小精灵", "examples": [] }
    ]
  },
  {
    "id": "elephant", "word": "elephant", "phonetic": "/ˈelɪfənt/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "象", "examples": [] }
    ]
  },
  {
    "id": "soar", "word": "soar", "phonetic": "/sɔːr/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "猛增；高飞，翱翔", "examples": [] }
    ]
  },
  {
    "id": "limit", "word": "limit", "phonetic": "/ˈlɪmɪt/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "限度；限制；范围", "examples": [] }
    ]
  },
  {
    "id": "spell", "word": "spell", "phonetic": "/spel/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "拼写；拼字", "examples": [] }
    ]
  },
  {
    "id": "terror", "word": "terror", "phonetic": "/ˈterə/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "恐怖，惊骇", "examples": [] }
    ]
  },
  {
    "id": "strong", "word": "strong", "phonetic": "/strɒŋ/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "强壮的；擅长的", "examples": [] }
    ]
  },
  {
    "id": "commute", "word": "commute", "phonetic": "/kəˈmjuːt/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "（上下班）通勤", "examples": [] },
      { "pos": "n.", "zh": "通勤（路程）", "examples": [] }
    ]
  },
  {
    "id": "executive", "word": "executive", "phonetic": "/ɪɡˈzekjʊtɪv/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "执行的", "examples": [] },
      { "pos": "n.", "zh": "执行者", "examples": [] }
    ]
  },
  {
    "id": "riot", "word": "riot", "phonetic": "/ˈraɪət/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "暴乱，骚乱", "examples": [] },
      { "pos": "v.", "zh": "聚众闹事", "examples": [] }
    ]
  },
  {
    "id": "sauce", "word": "sauce", "phonetic": "/sɔːs/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "调味汁，酱汁", "examples": [] }
    ]
  },
  {
    "id": "background", "word": "background", "phonetic": "/ˈbækɡraʊnd/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "背景，后景，经历", "examples": [] }
    ]
  },
  {
    "id": "indispensable", "word": "indispensable", "phonetic": "/ˌɪndɪsˈpensəbl/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "必不可少的，必需的", "examples": [] }
    ]
  },
  {
    "id": "arm", "word": "arm", "phonetic": "/ɑːm/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "臂；臂状物；武器", "examples": [] }
    ]
  },
  {
    "id": "inevitable", "word": "inevitable", "phonetic": "/ɪnˈevɪtəbl/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "不可避免的，必然的", "examples": [] }
    ]
  },
  {
    "id": "mechanics", "word": "mechanics", "phonetic": "/mɪˈkænɪks/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "力学；技术性细节", "examples": [] }
    ]
  },
  {
    "id": "ring", "word": "ring", "phonetic": "/rɪŋ/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "环形物（如圈、环等）；戒指", "examples": [] },
      { "pos": "v.", "zh": "鸣；按铃", "examples": [] },
      { "pos": "n.", "zh": "铃声", "examples": [] }
    ]
  },
  {
    "id": "literal", "word": "literal", "phonetic": "/ˈlɪtərəl/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "字面的；逐字的", "examples": [] }
    ]
  },
  {
    "id": "widow", "word": "widow", "phonetic": "/ˈwɪdəʊ/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "寡妇", "examples": [] }
    ]
  },
  {
    "id": "hero", "word": "hero", "phonetic": "/ˈhɪərəʊ/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "男主角；英雄；勇士", "examples": [] }
    ]
  },
  {
    "id": "Saturday", "word": "Saturday", "phonetic": "/ˈsætədeɪ/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "星期六", "examples": [] }
    ]
  },
  {
    "id": "roast", "word": "roast", "phonetic": "/rəʊst/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "烤，炙，烘", "examples": [] }
    ]
  },
  {
    "id": "poll", "word": "poll", "phonetic": "/poʊl/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "民意调查；选举投票", "examples": [] },
      { "pos": "v.", "zh": "对…进行民意调查", "examples": [] }
    ]
  },
  {
    "id": "contradict", "word": "contradict", "phonetic": "/ˌkɑːntrəˈdɪkt/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "反驳；与…矛盾", "examples": [] }
    ]
  },
  {
    "id": "calm", "word": "calm", "phonetic": "/kɑːm/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "静的，平静的", "examples": [] }
    ]
  },
  {
    "id": "whatsoever", "word": "whatsoever", "phonetic": "/ˌwɑːtsoʊˈevər/", "unit": 16,
    "senses": [
      { "pos": "adv.", "zh": "（用于否定句）任何，丝毫", "examples": [] }
    ]
  },
  {
    "id": "spur", "word": "spur", "phonetic": "/spɜː/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "刺激物", "examples": [] },
      { "pos": "v.", "zh": "刺激", "examples": [] }
    ]
  },
  {
    "id": "overlook", "word": "overlook", "phonetic": "/ˌəʊvəˈlʊk/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "眺望；看漏；放任；忽视", "examples": [] }
    ]
  },
  {
    "id": "feather", "word": "feather", "phonetic": "/ˈfeðə/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "羽毛；翎毛；羽状物", "examples": [] }
    ]
  },
  {
    "id": "temper", "word": "temper", "phonetic": "/ˈtempə/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "韧度；心情，情绪", "examples": [] }
    ]
  },
  {
    "id": "novel", "word": "novel", "phonetic": "/ˈnɒvəl/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "小说", "examples": [] },
      { "pos": "adj.", "zh": "新的", "examples": [] }
    ]
  },
  {
    "id": "commodity", "word": "commodity", "phonetic": "/kəˈmɑːdəti/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "商品，日用品", "examples": [] }
    ]
  },
  {
    "id": "smog", "word": "smog", "phonetic": "/smɒɡ/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "烟雾", "examples": [] }
    ]
  },
  {
    "id": "revolve", "word": "revolve", "phonetic": "/rɪˈvɑːlv/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "旋转，绕转；以…为中心", "examples": [] }
    ]
  },
  {
    "id": "component", "word": "component", "phonetic": "/kəmˈpəʊnənt/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "组成部分；分；组件", "examples": [] }
    ]
  },
  {
    "id": "past", "word": "past", "phonetic": "/pɑːst/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "过去的", "examples": [] },
      { "pos": "n.", "zh": "过去", "examples": [] }
    ]
  },
  {
    "id": "plow", "word": "plow", "phonetic": "/plaʊ/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "犁", "examples": [] },
      { "pos": "v.", "zh": "犁，耕", "examples": [] }
    ]
  },
  {
    "id": "ethic", "word": "ethic", "phonetic": "/ˈeθɪk/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "道德准则，伦理标准", "examples": [] }
    ]
  },
  {
    "id": "bloom", "word": "bloom", "phonetic": "/bluːm/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "花；开花，开花期", "examples": [] }
    ]
  },
  {
    "id": "sport", "word": "sport", "phonetic": "/spɔːt/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "运动；运动会", "examples": [] }
    ]
  },
  {
    "id": "descend", "word": "descend", "phonetic": "/dɪˈsend/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "下来，下降；下倾", "examples": [] }
    ]
  },
  {
    "id": "badge", "word": "badge", "phonetic": "/bædʒ/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "徽章；标志", "examples": [] }
    ]
  },
  {
    "id": "economic", "word": "economic", "phonetic": "/ˌiːkəˈnɒmɪk/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "经济的，经济学的", "examples": [] }
    ]
  },
  {
    "id": "discovery", "word": "discovery", "phonetic": "/dɪsˈkʌvəri/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "发现；被发现的事物", "examples": [] }
    ]
  },
  {
    "id": "give", "word": "give", "phonetic": "/ɡɪv/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "做，作；送给", "examples": [] }
    ]
  },
  {
    "id": "bandage", "word": "bandage", "phonetic": "/ˈbændɪdʒ/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "绷带", "examples": [] },
      { "pos": "v.", "zh": "用绷带包扎", "examples": [] }
    ]
  },
  {
    "id": "smooth", "word": "smooth", "phonetic": "/smuːð/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "平滑的；平静的", "examples": [] }
    ]
  },
  {
    "id": "lap", "word": "lap", "phonetic": "/læp/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "膝部；一圈", "examples": [] }
    ]
  },
  {
    "id": "passport", "word": "passport", "phonetic": "/ˈpɑːspɔːt/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "护照", "examples": [] }
    ]
  },
  {
    "id": "peer", "word": "peer", "phonetic": "/pɪr/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "同龄人，同辈", "examples": [] },
      { "pos": "v.", "zh": "仔细看，凝视", "examples": [] }
    ]
  },
  {
    "id": "beforehand", "word": "beforehand", "phonetic": "/bɪˈfɔːrhænd/", "unit": 16,
    "senses": [
      { "pos": "adv.", "zh": "预先，事先", "examples": [] }
    ]
  },
  {
    "id": "imposing", "word": "imposing", "phonetic": "/ɪmˈpoʊzɪŋ/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "壮观的，气势宏伟的", "examples": [] }
    ]
  },
  {
    "id": "flee", "word": "flee", "phonetic": "/fliː/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "逃跑，逃离", "examples": [] }
    ]
  },
  {
    "id": "wet", "word": "wet", "phonetic": "/wet/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "湿的；下雨的", "examples": [] }
    ]
  },
  {
    "id": "session", "word": "session", "phonetic": "/ˈseʃən/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "会议，一段时间", "examples": [] }
    ]
  },
  {
    "id": "disgust", "word": "disgust", "phonetic": "/dɪsˈɡʌst/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "厌恶，憎恶", "examples": [] }
    ]
  },
  {
    "id": "orange", "word": "orange", "phonetic": "/ˈɒrɪndʒ/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "橙（树）；柑（树）", "examples": [] },
      { "pos": "adj.", "zh": "橙色的", "examples": [] }
    ]
  },
  {
    "id": "severe", "word": "severe", "phonetic": "/sɪˈvɪə/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "严格的；严厉的", "examples": [] }
    ]
  },
  {
    "id": "eventually", "word": "eventually", "phonetic": "/ɪˈventjuəli/", "unit": 16,
    "senses": [
      { "pos": "adv.", "zh": "（经过一段时间后）终于，最终", "examples": [] }
    ]
  },
  {
    "id": "glow", "word": "glow", "phonetic": "/ɡləʊ/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "白热光", "examples": [] },
      { "pos": "v.", "zh": "发白热光", "examples": [] }
    ]
  },
  {
    "id": "dual", "word": "dual", "phonetic": "/ˈduːəl/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "双的，双重的", "examples": [] }
    ]
  },
  {
    "id": "additional", "word": "additional", "phonetic": "/əˈdɪʃənl/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "附加的，追加的", "examples": [] }
    ]
  },
  {
    "id": "remove", "word": "remove", "phonetic": "/rɪˈmuːv/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "移动，搬开；脱掉", "examples": [] }
    ]
  },
  {
    "id": "letter", "word": "letter", "phonetic": "/ˈletə/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "信；证书；字母", "examples": [] }
    ]
  },
  {
    "id": "maid", "word": "maid", "phonetic": "/meɪd/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "女佣，女仆；少女", "examples": [] }
    ]
  },
  {
    "id": "romance", "word": "romance", "phonetic": "/ˈroʊmæns/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "浪漫史，爱情；爱情故事", "examples": [] }
    ]
  },
  {
    "id": "weapon", "word": "weapon", "phonetic": "/ˈwepən/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "武器，兵器", "examples": [] }
    ]
  },
  {
    "id": "ingredient", "word": "ingredient", "phonetic": "/ɪnˈɡriːdiənt/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "（食品的）原料，配料；要素", "examples": [] }
    ]
  },
  {
    "id": "mammal", "word": "mammal", "phonetic": "/ˈmæml/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "哺乳动物", "examples": [] }
    ]
  },
  {
    "id": "germ", "word": "germ", "phonetic": "/dʒɜːm/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "微生物，细菌，幼芽", "examples": [] }
    ]
  },
  {
    "id": "exclaim", "word": "exclaim", "phonetic": "/ɪksˈkleɪm/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "呼喊；惊叫", "examples": [] }
    ]
  },
  {
    "id": "gradually", "word": "gradually", "phonetic": "/ˈɡrædjuəli/", "unit": 16,
    "senses": [
      { "pos": "adv.", "zh": "逐渐地，逐步地", "examples": [] }
    ]
  },
  {
    "id": "incline", "word": "incline", "phonetic": "v. /ɪnˈklaɪn/；n. /ˈɪnklaɪn/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "使倾斜；使倾向于", "examples": [] },
      { "pos": "n.", "zh": "斜坡", "examples": [] }
    ]
  },
  {
    "id": "costly", "word": "costly", "phonetic": "/ˈkɒstli/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "昂贵的；价值高的", "examples": [] }
    ]
  },
  {
    "id": "defendant", "word": "defendant", "phonetic": "/dɪˈfendənt/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "被告", "examples": [] }
    ]
  },
  {
    "id": "furniture", "word": "furniture", "phonetic": "/ˈfɜːnɪtʃə/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "家具；装置，设备", "examples": [] }
    ]
  },
  {
    "id": "tennis", "word": "tennis", "phonetic": "/ˈtenɪs/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "网球，网球运动", "examples": [] }
    ]
  },
  {
    "id": "moon", "word": "moon", "phonetic": "/muːn/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "月球，月亮；卫星", "examples": [] }
    ]
  },
  {
    "id": "conscious", "word": "conscious", "phonetic": "/ˈkɒnʃəs/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "意识到的；有意的", "examples": [] }
    ]
  },
  {
    "id": "naked", "word": "naked", "phonetic": "/ˈneɪkɪd/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "裸体的；无遮蔽的", "examples": [] }
    ]
  },
  {
    "id": "punish", "word": "punish", "phonetic": "/ˈpʌnɪʃ/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "罚，惩罚，处罚", "examples": [] }
    ]
  },
  {
    "id": "experiment", "word": "experiment", "phonetic": "/ɪksˈperɪmənt/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "实验；试验", "examples": [] }
    ]
  },
  {
    "id": "abundant", "word": "abundant", "phonetic": "/əˈbʌndənt/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "丰富的；大量的", "examples": [] }
    ]
  },
  {
    "id": "hunger", "word": "hunger", "phonetic": "/ˈhʌŋɡə/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "饿，饥饿；渴望", "examples": [] }
    ]
  },
  {
    "id": "jungle", "word": "jungle", "phonetic": "/ˈdʒʌŋɡl/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "丛林，密林，莽丛", "examples": [] }
    ]
  },
  {
    "id": "victorious", "word": "victorious", "phonetic": "/vɪkˈtɔːriəs/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "胜利的，得胜的", "examples": [] }
    ]
  },
  {
    "id": "dynamic", "word": "dynamic", "phonetic": "/daɪˈnæmɪk/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "有活力的；动力的", "examples": [] }
    ]
  },
  // ==================== List 17 ====================
  {
    "id": "globe", "word": "globe", "phonetic": "/ɡləʊb/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "地球，世界；地球仪", "examples": [] }
    ]
  },
  {
    "id": "earthquake", "word": "earthquake", "phonetic": "/ˈɜːθkweɪk/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "地震；大震荡", "examples": [] }
    ]
  },
  {
    "id": "October", "word": "October", "phonetic": "/ɒkˈtəʊbə/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "十月", "examples": [] }
    ]
  },
  {
    "id": "probability", "word": "probability", "phonetic": "/ˌprɒbəˈbɪlɪti/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "可能性；概率", "examples": [] }
    ]
  },
  {
    "id": "crown", "word": "crown", "phonetic": "/kraʊn/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "王冠，冕；花冠", "examples": [] }
    ]
  },
  {
    "id": "myself", "word": "myself", "phonetic": "/maɪˈself/", "unit": 17,
    "senses": [
      { "pos": "pron.", "zh": "我自己；我亲自", "examples": [] }
    ]
  },
  {
    "id": "print", "word": "print", "phonetic": "/prɪnt/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "印刷", "examples": [] },
      { "pos": "n.", "zh": "印刷；正片", "examples": [] }
    ]
  },
  {
    "id": "god", "word": "god", "phonetic": "/ɡɒd/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "神，神像；上帝", "examples": [] }
    ]
  },
  {
    "id": "empire", "word": "empire", "phonetic": "/ˈempaɪə/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "帝国", "examples": [] }
    ]
  },
  {
    "id": "average", "word": "average", "phonetic": "/ˈævərɪdʒ/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "平均数", "examples": [] },
      { "pos": "adj.", "zh": "平均的", "examples": [] }
    ]
  },
  {
    "id": "dinner", "word": "dinner", "phonetic": "/ˈdɪnə/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "正餐，主餐；宴会", "examples": [] }
    ]
  },
  {
    "id": "solid", "word": "solid", "phonetic": "/ˈsɒlɪd/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "固体的", "examples": [] },
      { "pos": "n.", "zh": "固体", "examples": [] }
    ]
  },
  {
    "id": "sustain", "word": "sustain", "phonetic": "/səsˈteɪn/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "支撑；供养；忍受；保持，维持", "examples": [] }
    ]
  },
  {
    "id": "tram", "word": "tram", "phonetic": "/træm/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "（有轨）电车", "examples": [] }
    ]
  },
  {
    "id": "reap", "word": "reap", "phonetic": "/riːp/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "收割，收获", "examples": [] }
    ]
  },
  {
    "id": "era", "word": "era", "phonetic": "/ˈɪərə/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "时代，年代；纪元", "examples": [] }
    ]
  },
  {
    "id": "breast", "word": "breast", "phonetic": "/brest/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "乳房；胸脯，胸膛", "examples": [] }
    ]
  },
  {
    "id": "stool", "word": "stool", "phonetic": "/stuːl/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "凳子", "examples": [] }
    ]
  },
  {
    "id": "digest", "word": "digest", "phonetic": "v. /daɪˈdʒest/；n. /ˈdaɪdʒest/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "消化；领会", "examples": [] },
      { "pos": "n.", "zh": "文摘", "examples": [] }
    ]
  },
  {
    "id": "style", "word": "style", "phonetic": "/staɪl/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "风格；文体；式样", "examples": [] }
    ]
  },
  {
    "id": "grind", "word": "grind", "phonetic": "/ɡraɪnd/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "磨（碎）；磨快", "examples": [] }
    ]
  },
  {
    "id": "automobile", "word": "automobile", "phonetic": "/ˈɔːtəməbiːl/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "汽车，机动车", "examples": [] }
    ]
  },
  {
    "id": "oriental", "word": "oriental", "phonetic": "/ˌɔːriˈentl/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "东方的；东方国家的", "examples": [] }
    ]
  },
  {
    "id": "reply", "word": "reply", "phonetic": "/rɪˈplaɪ/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "回答，答复", "examples": [] },
      { "pos": "n.", "zh": "回答，答复", "examples": [] }
    ]
  },
  {
    "id": "gravity", "word": "gravity", "phonetic": "/ˈɡrævɪti/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "重力，引力；严重性", "examples": [] }
    ]
  },
  {
    "id": "formulate", "word": "formulate", "phonetic": "/ˈfɔːrmjuleɪt/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "制定，规划；阐述", "examples": [] }
    ]
  },
  {
    "id": "migrant", "word": "migrant", "phonetic": "/ˈmaɪɡrənt/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "移民，（外来）务工者；候鸟", "examples": [] },
      { "pos": "adj.", "zh": "迁移的", "examples": [] }
    ]
  },
  {
    "id": "preposition", "word": "preposition", "phonetic": "/ˌprepəˈzɪʃən/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "前置词，介词", "examples": [] }
    ]
  },
  {
    "id": "tailor", "word": "tailor", "phonetic": "/ˈteɪlə/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "裁缝", "examples": [] },
      { "pos": "v.", "zh": "裁制衣服", "examples": [] }
    ]
  },
  {
    "id": "hamburger", "word": "hamburger", "phonetic": "/ˈhæmbɜːɡə/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "汉堡包，牛肉饼", "examples": [] }
    ]
  },
  {
    "id": "historic", "word": "historic", "phonetic": "/hɪˈstɔːrɪk/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "有历史意义的，历史性的", "examples": [] }
    ]
  },
  {
    "id": "cereal", "word": "cereal", "phonetic": "/ˈsɪriəl/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "谷物；（早餐）麦片", "examples": [] }
    ]
  },
  {
    "id": "fiber", "word": "fiber", "phonetic": "/ˈfaɪbə/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "纤维，纤维质", "examples": [] }
    ]
  },
  {
    "id": "gut", "word": "gut", "phonetic": "/ɡʌt/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "肠子，内脏；勇气；直觉", "examples": [] }
    ]
  },
  {
    "id": "communism", "word": "communism", "phonetic": "/ˈkɒmjʊnɪzəm/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "共产主义", "examples": [] }
    ]
  },
  {
    "id": "orchestra", "word": "orchestra", "phonetic": "/ˈɔːkɪstrə/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "管弦乐队", "examples": [] }
    ]
  },
  {
    "id": "tax", "word": "tax", "phonetic": "/tæks/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "税，税款；负担", "examples": [] }
    ]
  },
  {
    "id": "odds", "word": "odds", "phonetic": "/ɑːdz/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "可能性，机会；不利条件", "examples": [] }
    ]
  },
  {
    "id": "quarrel", "word": "quarrel", "phonetic": "/ˈkwɒrəl/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "争吵，吵架，口角", "examples": [] }
    ]
  },
  {
    "id": "cafeteria", "word": "cafeteria", "phonetic": "/ˌkæfɪˈtɪəriə/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "自助食堂", "examples": [] }
    ]
  },
  {
    "id": "stadium", "word": "stadium", "phonetic": "/ˈsteɪdiəm/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "露天大型运动场", "examples": [] }
    ]
  },
  {
    "id": "guardian", "word": "guardian", "phonetic": "/ˈɡɑːrdiən/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "监护人；保护者", "examples": [] }
    ]
  },
  {
    "id": "patient", "word": "patient", "phonetic": "/ˈpeɪʃənt/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "忍耐的", "examples": [] },
      { "pos": "n.", "zh": "病人", "examples": [] }
    ]
  },
  {
    "id": "everyday", "word": "everyday", "phonetic": "/ˈevrideɪ/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "每天的，日常的", "examples": [] }
    ]
  },
  {
    "id": "carrot", "word": "carrot", "phonetic": "/ˈkærət/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "胡萝卜", "examples": [] }
    ]
  },
  {
    "id": "hard", "word": "hard", "phonetic": "/hɑːd/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "硬的；困难的", "examples": [] },
      { "pos": "adv.", "zh": "努力地", "examples": [] }
    ]
  },
  {
    "id": "tough", "word": "tough", "phonetic": "/tʌf/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "坚韧的；健壮的；困难的；强硬的", "examples": [] }
    ]
  },
  {
    "id": "parcel", "word": "parcel", "phonetic": "/ˈpɑːsl/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "包裹，小包，邮包", "examples": [] }
    ]
  },
  {
    "id": "pot", "word": "pot", "phonetic": "/pɒt/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "锅，壶，罐，盆", "examples": [] }
    ]
  },
  {
    "id": "entire", "word": "entire", "phonetic": "/ɪnˈtaɪə/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "全部的，整个的", "examples": [] }
    ]
  },
  {
    "id": "electronics", "word": "electronics", "phonetic": "/ɪlekˈtrɒnɪks/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "电子学", "examples": [] }
    ]
  },
  {
    "id": "paw", "word": "paw", "phonetic": "/pɔː/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "脚爪，爪子", "examples": [] }
    ]
  },
  {
    "id": "moisture", "word": "moisture", "phonetic": "/ˈmɔɪstʃə/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "潮湿，湿气；温度", "examples": [] }
    ]
  },
  {
    "id": "colleague", "word": "colleague", "phonetic": "/ˈkɒliːɡ/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "同事，同僚", "examples": [] }
    ]
  },
  {
    "id": "paint", "word": "paint", "phonetic": "/peɪnt/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "画；油漆；绘画", "examples": [] }
    ]
  },
  {
    "id": "contradiction", "word": "contradiction", "phonetic": "/ˌkɒntrəˈdɪkʃən/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "矛盾，不一致；否认", "examples": [] }
    ]
  },
  {
    "id": "pillow", "word": "pillow", "phonetic": "/ˈpɪləʊ/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "枕头", "examples": [] }
    ]
  },
  {
    "id": "applaud", "word": "applaud", "phonetic": "/əˈplɔːd/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "鼓掌；称赞", "examples": [] }
    ]
  },
  {
    "id": "heaven", "word": "heaven", "phonetic": "/ˈhevn/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "天堂；天，天空", "examples": [] }
    ]
  },
  {
    "id": "satisfy", "word": "satisfy", "phonetic": "/ˈsætɪsfaɪ/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "满足；使满意", "examples": [] }
    ]
  },
  {
    "id": "living", "word": "living", "phonetic": "/ˈlɪvɪŋ/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "活的", "examples": [] },
      { "pos": "n.", "zh": "生活，生计", "examples": [] }
    ]
  },
  {
    "id": "loaf", "word": "loaf", "phonetic": "/ləʊf/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "一条面包，一个面包", "examples": [] }
    ]
  },
  {
    "id": "constitute", "word": "constitute", "phonetic": "/ˈkɑːnstətuːt/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "构成，组成；设立", "examples": [] }
    ]
  },
  {
    "id": "billionaire", "word": "billionaire", "phonetic": "/ˌbɪljəˈner/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "亿万富翁", "examples": [] }
    ]
  },
  {
    "id": "would", "word": "would", "phonetic": "/wʊd/", "unit": 17,
    "senses": [
      { "pos": "aux.", "zh": "将；愿；总是", "examples": [] }
    ]
  },
  {
    "id": "sample", "word": "sample", "phonetic": "/ˈsæmpl/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "样品；实例，标本", "examples": [] }
    ]
  },
  {
    "id": "structural", "word": "structural", "phonetic": "/ˈstrʌktʃərəl/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "结构的，构造的", "examples": [] }
    ]
  },
  {
    "id": "legal", "word": "legal", "phonetic": "/ˈliːɡəl/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "法律的；合法的", "examples": [] }
    ]
  },
  {
    "id": "authentic", "word": "authentic", "phonetic": "/ɔːˈθentɪk/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "真正的，真实的；可靠的", "examples": [] }
    ]
  },
  {
    "id": "tutor", "word": "tutor", "phonetic": "/ˈtjuːtə/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "家庭教师；导师", "examples": [] }
    ]
  },
  {
    "id": "runway", "word": "runway", "phonetic": "/ˈrʌnweɪ/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "（机场的）跑道；（时装表演的）T 型台", "examples": [] }
    ]
  },
  {
    "id": "booth", "word": "booth", "phonetic": "/buːð/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "货摊；公用电话亭", "examples": [] }
    ]
  },
  {
    "id": "authorize", "word": "authorize", "phonetic": "/ˈɔːθəraɪz/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "授权，批准", "examples": [] }
    ]
  },
  {
    "id": "woolen", "word": "woolen", "phonetic": "/ˈwʊlɪn/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "羊毛制的，毛线的", "examples": [] }
    ]
  },
  {
    "id": "half", "word": "half", "phonetic": "/hɑːf/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "半，一半", "examples": [] },
      { "pos": "adj.", "zh": "一半的", "examples": [] }
    ]
  },
  {
    "id": "lively", "word": "lively", "phonetic": "/ˈlaɪvli/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "活泼的；逼真的", "examples": [] }
    ]
  },
  {
    "id": "facility", "word": "facility", "phonetic": "/fəˈsɪlɪti/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "设备；容易；便利", "examples": [] }
    ]
  },
  {
    "id": "strain", "word": "strain", "phonetic": "/streɪn/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "拉紧；尽力", "examples": [] }
    ]
  },
  {
    "id": "blueprint", "word": "blueprint", "phonetic": "/ˈbluːprɪnt/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "蓝图，计划", "examples": [] }
    ]
  },
  {
    "id": "economics", "word": "economics", "phonetic": "/ˌiːkəˈnɑːmɪks/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "经济学；经济情况", "examples": [] }
    ]
  },
  {
    "id": "elbow", "word": "elbow", "phonetic": "/ˈelbəʊ/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "肘，肘部；弯管", "examples": [] }
    ]
  },
  {
    "id": "build", "word": "build", "phonetic": "/bɪld/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "建筑；建立；创立", "examples": [] }
    ]
  },
  {
    "id": "warmth", "word": "warmth", "phonetic": "/wɔːmθ/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "暖和，温暖；热烈", "examples": [] }
    ]
  },
  {
    "id": "feel", "word": "feel", "phonetic": "/fiːl/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "有知觉；触，摸", "examples": [] }
    ]
  },
  {
    "id": "Olympic", "word": "Olympic", "phonetic": "/əˈlɪmpɪk/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "奥林匹克的，奥运会的", "examples": [] }
    ]
  },
  {
    "id": "urban", "word": "urban", "phonetic": "/ˈɜːrbən/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "城市的，都市的", "examples": [] }
    ]
  },
  {
    "id": "precision", "word": "precision", "phonetic": "/prɪˈsɪʒən/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "精确，精密，精密度", "examples": [] }
    ]
  },
  {
    "id": "cargo", "word": "cargo", "phonetic": "/ˈkɑːɡəʊ/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "船货，货物", "examples": [] }
    ]
  },
  {
    "id": "siege", "word": "siege", "phonetic": "/siːdʒ/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "包围，围攻", "examples": [] }
    ]
  },
  {
    "id": "captain", "word": "captain", "phonetic": "/ˈkæptɪn/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "陆军上尉；队长", "examples": [] }
    ]
  },
  {
    "id": "bold", "word": "bold", "phonetic": "/bəʊld/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "大胆的；冒失的", "examples": [] }
    ]
  },
  {
    "id": "treaty", "word": "treaty", "phonetic": "/ˈtriːti/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "条约；协议，协定", "examples": [] }
    ]
  },
  {
    "id": "barbecue", "word": "barbecue", "phonetic": "/ˈbɑːrbɪkjuː/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "烧烤（野餐）", "examples": [] },
      { "pos": "v.", "zh": "烧烤", "examples": [] }
    ]
  },
  {
    "id": "error", "word": "error", "phonetic": "/ˈerə/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "错误，谬误；差错", "examples": [] }
    ]
  },
  {
    "id": "border", "word": "border", "phonetic": "/ˈbɔːdə/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "边，边缘；边界", "examples": [] }
    ]
  },
  {
    "id": "suspend", "word": "suspend", "phonetic": "/səsˈpend/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "吊，悬；推迟", "examples": [] }
    ]
  },
  {
    "id": "provide", "word": "provide", "phonetic": "/prəˈvaɪd/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "提供；装备，供给", "examples": [] }
    ]
  },
  {
    "id": "specialize", "word": "specialize", "phonetic": "/ˈspeʃəlaɪz/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "成为…专家；专攻", "examples": [] }
    ]
  },
  {
    "id": "addiction", "word": "addiction", "phonetic": "/əˈdɪkʃn/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "上瘾，沉迷", "examples": [] }
    ]
  },
  {
    "id": "cinema", "word": "cinema", "phonetic": "/ˈsɪnɪmə/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "电影院；电影，影片", "examples": [] }
    ]
  },
  {
    "id": "road", "word": "road", "phonetic": "/rəʊd/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "路，道路，公路", "examples": [] }
    ]
  },
  {
    "id": "gaze", "word": "gaze", "phonetic": "/ɡeɪz/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "凝视，盯，注视", "examples": [] }
    ]
  },
  {
    "id": "undoubtedly", "word": "undoubtedly", "phonetic": "/ʌnˈdaʊtɪdli/", "unit": 17,
    "senses": [
      { "pos": "adv.", "zh": "无容置疑，肯定地", "examples": [] }
    ]
  },
  {
    "id": "pigeon", "word": "pigeon", "phonetic": "/ˈpɪdʒɪn/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "鸽子，信鸽", "examples": [] }
    ]
  },
  {
    "id": "imagine", "word": "imagine", "phonetic": "/ɪˈmædʒɪn/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "想象，设想；料想", "examples": [] }
    ]
  },
  {
    "id": "symptom", "word": "symptom", "phonetic": "/ˈsɪmptəm/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "症状；征兆", "examples": [] }
    ]
  },
  {
    "id": "logical", "word": "logical", "phonetic": "/ˈlɒdʒɪkəl/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "逻辑的；符合逻辑的", "examples": [] }
    ]
  },
  {
    "id": "accidental", "word": "accidental", "phonetic": "/ˌæksɪˈdentl/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "偶然的；非本质的", "examples": [] }
    ]
  },
  {
    "id": "notice", "word": "notice", "phonetic": "/ˈnəʊtɪs/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "注意", "examples": [] },
      { "pos": "n.", "zh": "通知；注意", "examples": [] }
    ]
  },
  {
    "id": "opening", "word": "opening", "phonetic": "/ˈəʊpnɪŋ/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "开始的", "examples": [] },
      { "pos": "n.", "zh": "开始；空缺；开口", "examples": [] }
    ]
  },
  {
    "id": "type", "word": "type", "phonetic": "/taɪp/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "型，类型", "examples": [] },
      { "pos": "v.", "zh": "打字", "examples": [] }
    ]
  },
  {
    "id": "platform", "word": "platform", "phonetic": "/ˈplætfɔːm/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "平台；站台；讲台", "examples": [] }
    ]
  },
  {
    "id": "permit", "word": "permit", "phonetic": "v. /pəˈmɪt/；n. /ˈpɜːmɪt/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "允许", "examples": [] },
      { "pos": "n.", "zh": "执照，许可证", "examples": [] }
    ]
  },
  {
    "id": "leadership", "word": "leadership", "phonetic": "/ˈliːdəʃɪp/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "领导", "examples": [] }
    ]
  },
  {
    "id": "flesh", "word": "flesh", "phonetic": "/fleʃ/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "肉，肌肉；肉体", "examples": [] }
    ]
  },
  {
    "id": "eighth", "word": "eighth", "phonetic": "/eɪtθ/", "unit": 17,
    "senses": [
      { "pos": "num.", "zh": "第八", "examples": [] },
      { "pos": "n.", "zh": "八分之一", "examples": [] }
    ]
  },
  {
    "id": "satisfaction", "word": "satisfaction", "phonetic": "/ˌsætɪsˈfækʃən/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "满意；快事；赔偿", "examples": [] }
    ]
  },
  {
    "id": "orbit", "word": "orbit", "phonetic": "/ˈɔːbɪt/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "运行轨道", "examples": [] },
      { "pos": "v.", "zh": "环绕", "examples": [] }
    ]
  },
  {
    "id": "protective", "word": "protective", "phonetic": "/prəˈtektɪv/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "保护的，防护的", "examples": [] }
    ]
  },
  {
    "id": "elite", "word": "elite", "phonetic": "/eɪˈliːt/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "精英，杰出人物", "examples": [] },
      { "pos": "adj.", "zh": "精英的", "examples": [] }
    ]
  },
  {
    "id": "just", "word": "just", "phonetic": "/dʒʌst/", "unit": 17,
    "senses": [
      { "pos": "adv.", "zh": "刚才；只是；正好", "examples": [] }
    ]
  },
  {
    "id": "gap", "word": "gap", "phonetic": "/ɡæp/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "缺口；间隔；差距", "examples": [] }
    ]
  },
  {
    "id": "expression", "word": "expression", "phonetic": "/ɪksˈpreʃən/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "词句；表达；表情", "examples": [] }
    ]
  },
  {
    "id": "republic", "word": "republic", "phonetic": "/rɪˈpʌblɪk/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "共和国，共和政体", "examples": [] }
    ]
  },
  {
    "id": "intensive", "word": "intensive", "phonetic": "/ɪnˈtensɪv/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "加强的；精耕细作的", "examples": [] }
    ]
  },
  {
    "id": "proceed", "word": "proceed", "phonetic": "/prəˈsiːd/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "进行；继续进行", "examples": [] }
    ]
  },
  {
    "id": "go", "word": "go", "phonetic": "/ɡəʊ/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "去；走；变为", "examples": [] }
    ]
  },
  {
    "id": "pinch", "word": "pinch", "phonetic": "/pɪntʃ/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "捏，拧，掐掉", "examples": [] }
    ]
  },
  {
    "id": "nutrition", "word": "nutrition", "phonetic": "/nuˈtrɪʃn/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "营养（学）", "examples": [] }
    ]
  },
  {
    "id": "intent", "word": "intent", "phonetic": "/ɪnˈtent/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "意图，目的", "examples": [] },
      { "pos": "adj.", "zh": "专注的；坚决要做的", "examples": [] }
    ]
  },
  {
    "id": "crystal", "word": "crystal", "phonetic": "/ˈkrɪstl/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "水晶，结晶体；晶粒", "examples": [] }
    ]
  },
  {
    "id": "dead", "word": "dead", "phonetic": "/ded/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "死的，无生命的", "examples": [] }
    ]
  },
  {
    "id": "mislead", "word": "mislead", "phonetic": "/mɪsˈliːd/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "使误入歧途", "examples": [] }
    ]
  },
  {
    "id": "cord", "word": "cord", "phonetic": "/kɔːd/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "细绳，粗线，索", "examples": [] }
    ]
  },
  {
    "id": "detection", "word": "detection", "phonetic": "/dɪˈtekʃən/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "察觉，发觉；侦察", "examples": [] }
    ]
  },
  {
    "id": "dirt", "word": "dirt", "phonetic": "/dɜːt/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "尘，土；污物，污垢", "examples": [] }
    ]
  },
  {
    "id": "clock", "word": "clock", "phonetic": "/klɒk/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "钟，仪表", "examples": [] }
    ]
  },
  {
    "id": "ready", "word": "ready", "phonetic": "/ˈredi/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "准备好的；愿意的", "examples": [] }
    ]
  },
  {
    "id": "adequate", "word": "adequate", "phonetic": "/ˈædɪkwɪt/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "足够的；可以胜任的", "examples": [] }
    ]
  },
  {
    "id": "notebook", "word": "notebook", "phonetic": "/ˈnəʊtbʊk/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "笔记本，期票簿", "examples": [] }
    ]
  },
  {
    "id": "Thanksgiving", "word": "Thanksgiving", "phonetic": "/ˌθæŋksˈɡɪvɪŋ/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "感恩节", "examples": [] }
    ]
  },
  {
    "id": "render", "word": "render", "phonetic": "/ˈrendə/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "表示，给予；使得", "examples": [] }
    ]
  },
  {
    "id": "proper", "word": "proper", "phonetic": "/ˈprɒpə/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "适合的；合乎体统的", "examples": [] }
    ]
  },
  {
    "id": "truck", "word": "truck", "phonetic": "/trʌk/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "卡车，载重汽车", "examples": [] }
    ]
  },
  {
    "id": "knife", "word": "knife", "phonetic": "/naɪf/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "小刀，刀，餐刀", "examples": [] }
    ]
  },
  {
    "id": "optional", "word": "optional", "phonetic": "/ˈɒpʃənəl/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "可以任意选择的", "examples": [] }
    ]
  },
  {
    "id": "will", "word": "will", "phonetic": "/wɪl/", "unit": 17,
    "senses": [
      { "pos": "aux.", "zh": "将要，会；愿", "examples": [] },
      { "pos": "n.", "zh": "意志；遗嘱", "examples": [] }
    ]
  },
  {
    "id": "onion", "word": "onion", "phonetic": "/ˈʌnjən/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "洋葱，洋葱头", "examples": [] }
    ]
  },
  {
    "id": "observe", "word": "observe", "phonetic": "/əbˈzɜːv/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "观察；遵守；看到；说", "examples": [] }
    ]
  },
  {
    "id": "purse", "word": "purse", "phonetic": "/pɜːs/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "钱包，小钱袋，手袋", "examples": [] }
    ]
  },
  {
    "id": "lens", "word": "lens", "phonetic": "/lenz/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "透镜，镜片；镜头", "examples": [] }
    ]
  },
  {
    "id": "obedience", "word": "obedience", "phonetic": "/əˈbiːdiəns/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "服从，顺从", "examples": [] }
    ]
  },
  {
    "id": "tame", "word": "tame", "phonetic": "/teɪm/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "驯服的；顺从的", "examples": [] }
    ]
  },
  {
    "id": "trouble", "word": "trouble", "phonetic": "/ˈtrʌbl/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "烦恼；困难", "examples": [] },
      { "pos": "v.", "zh": "烦恼", "examples": [] }
    ]
  },
  {
    "id": "hire", "word": "hire", "phonetic": "/ˈhaɪə/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "租借", "examples": [] },
      { "pos": "n.", "zh": "租用，雇用", "examples": [] }
    ]
  },
  {
    "id": "flaw", "word": "flaw", "phonetic": "/flɔː/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "缺点，瑕疵", "examples": [] }
    ]
  },
  {
    "id": "oblige", "word": "oblige", "phonetic": "/əˈblaɪdʒ/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "迫使；施恩惠于", "examples": [] }
    ]
  },
  {
    "id": "traffic", "word": "traffic", "phonetic": "/ˈtræfɪk/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "交通，通行；交通量", "examples": [] }
    ]
  },
  {
    "id": "vegetarian", "word": "vegetarian", "phonetic": "/ˌvedʒəˈteriən/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "素食者", "examples": [] },
      { "pos": "adj.", "zh": "素食的", "examples": [] }
    ]
  },
  {
    "id": "obese", "word": "obese", "phonetic": "/oʊˈbiːs/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "过度肥胖的", "examples": [] }
    ]
  },
  {
    "id": "hectare", "word": "hectare", "phonetic": "/ˈhekter/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "公顷", "examples": [] }
    ]
  },
  {
    "id": "objection", "word": "objection", "phonetic": "/əbˈdʒekʃən/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "反对，异议；不喜欢", "examples": [] }
    ]
  },
  {
    "id": "basically", "word": "basically", "phonetic": "/ˈbeɪsɪkəli/", "unit": 17,
    "senses": [
      { "pos": "adv.", "zh": "基本上", "examples": [] }
    ]
  },
  {
    "id": "cooker", "word": "cooker", "phonetic": "/ˈkʊkər/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "炊具，炉灶", "examples": [] }
    ]
  },
  {
    "id": "study", "word": "study", "phonetic": "/ˈstʌdi/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "学习，研究", "examples": [] },
      { "pos": "v.", "zh": "学", "examples": [] }
    ]
  },
  {
    "id": "facilitate", "word": "facilitate", "phonetic": "/fəˈsɪlɪteɪt/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "使便利，促进", "examples": [] }
    ]
  },
  {
    "id": "cent", "word": "cent", "phonetic": "/sent/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "分；分币；百", "examples": [] }
    ]
  },
  {
    "id": "probably", "word": "probably", "phonetic": "/ˈprɒbəbəli/", "unit": 17,
    "senses": [
      { "pos": "adv.", "zh": "或许，大概", "examples": [] }
    ]
  },
  {
    "id": "smell", "word": "smell", "phonetic": "/smel/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "嗅觉；气味", "examples": [] },
      { "pos": "v.", "zh": "嗅", "examples": [] }
    ]
  },
  {
    "id": "enthusiastic", "word": "enthusiastic", "phonetic": "/ɪnθjuːzɪˈæstɪk/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "热情的，热心的", "examples": [] }
    ]
  },
  {
    "id": "spot", "word": "spot", "phonetic": "/spɒt/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "点，斑点；地点", "examples": [] },
      { "pos": "v.", "zh": "认出，发现", "examples": [] }
    ]
  },
  {
    "id": "boxing", "word": "boxing", "phonetic": "/ˈbɑːksɪŋ/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "拳击", "examples": [] }
    ]
  },
  {
    "id": "less", "word": "less", "phonetic": "/les/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "更少的", "examples": [] },
      { "pos": "adv.", "zh": "更少地", "examples": [] }
    ]
  },
  {
    "id": "emphatic", "word": "emphatic", "phonetic": "/ɪmˈfætɪk/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "强调的；断然的", "examples": [] }
    ]
  },
  {
    "id": "preview", "word": "preview", "phonetic": "/ˈpriːvjuː/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "预演，预映；预告片", "examples": [] },
      { "pos": "v.", "zh": "预先查看；预习", "examples": [] }
    ]
  },
  {
    "id": "range", "word": "range", "phonetic": "/reɪndʒ/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "排，行；山脉；范围", "examples": [] }
    ]
  },
  {
    "id": "monstrous", "word": "monstrous", "phonetic": "/ˈmɑːnstrəs/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "骇人听闻的，丑恶的；巨大的", "examples": [] }
    ]
  },
  {
    "id": "weak", "word": "weak", "phonetic": "/wiːk/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "弱的；软弱的", "examples": [] }
    ]
  },
  {
    "id": "themselves", "word": "themselves", "phonetic": "/ðəmˈselvz/", "unit": 17,
    "senses": [
      { "pos": "pron.", "zh": "他们自己", "examples": [] }
    ]
  },
  {
    "id": "intelligent", "word": "intelligent", "phonetic": "/ɪnˈtelɪdʒənt/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "聪明的；理智的", "examples": [] }
    ]
  },
  {
    "id": "miracle", "word": "miracle", "phonetic": "/ˈmɪrəkl/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "奇迹，令人惊奇的人", "examples": [] }
    ]
  },
  {
    "id": "Friday", "word": "Friday", "phonetic": "/ˈfraɪdeɪ/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "星期五", "examples": [] }
    ]
  },
  {
    "id": "wash", "word": "wash", "phonetic": "/wɒʃ/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "洗；冲出；洗涤", "examples": [] }
    ]
  },
  {
    "id": "oppose", "word": "oppose", "phonetic": "/əˈpəʊz/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "反对；反抗", "examples": [] }
    ]
  },
  {
    "id": "prevalence", "word": "prevalence", "phonetic": "/ˈprevələns/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "流行，普遍", "examples": [] }
    ]
  },
  {
    "id": "occurrence", "word": "occurrence", "phonetic": "/əˈkʌrəns/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "发生，出现；事件", "examples": [] }
    ]
  },
  {
    "id": "react", "word": "react", "phonetic": "/rɪˈækt/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "起反应；有影响", "examples": [] }
    ]
  },
  {
    "id": "Marxism", "word": "Marxism", "phonetic": "/ˈmɑːksɪzəm/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "马克思主义", "examples": [] }
    ]
  },
  {
    "id": "shadow", "word": "shadow", "phonetic": "/ˈʃædəʊ/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "阴影，阴，影子", "examples": [] }
    ]
  },
  {
    "id": "statistical", "word": "statistical", "phonetic": "/stəˈtɪstɪkəl/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "统计的，统计学的", "examples": [] }
    ]
  },
  {
    "id": "cholesterol", "word": "cholesterol", "phonetic": "/kəˈlestərɔːl/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "胆固醇", "examples": [] }
    ]
  },
  {
    "id": "steamer", "word": "steamer", "phonetic": "/ˈstiːmə/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "轮船，汽船", "examples": [] }
    ]
  },
  {
    "id": "grab", "word": "grab", "phonetic": "/ɡræb/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "抓住，抢夺", "examples": [] }
    ]
  },
  {
    "id": "artistic", "word": "artistic", "phonetic": "/ɑːˈtɪstɪk/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "艺术的；艺术家的", "examples": [] }
    ]
  },
  {
    "id": "influence", "word": "influence", "phonetic": "/ˈɪnfluəns/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "影响；势力", "examples": [] },
      { "pos": "v.", "zh": "影响", "examples": [] }
    ]
  },
  {
    "id": "out", "word": "out", "phonetic": "/aʊt/", "unit": 17,
    "senses": [
      { "pos": "adv.", "zh": "出，在外；现出来", "examples": [] }
    ]
  },
  {
    "id": "thesis", "word": "thesis", "phonetic": "/ˈθiːsɪs/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "论文，毕业论文；论点", "examples": [] }
    ]
  },
  {
    "id": "sixteen", "word": "sixteen", "phonetic": "/ˌsɪksˈtiːn/", "unit": 17,
    "senses": [
      { "pos": "num.", "zh": "十六，十六个", "examples": [] }
    ]
  },
  {
    "id": "attempt", "word": "attempt", "phonetic": "/əˈtempt/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "尝试，试图", "examples": [] },
      { "pos": "n.", "zh": "企图", "examples": [] }
    ]
  },
  {
    "id": "calculation", "word": "calculation", "phonetic": "/ˌkælkjʊˈleɪʃən/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "计算，计算结果", "examples": [] }
    ]
  },
  {
    "id": "limb", "word": "limb", "phonetic": "/lɪm/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "肢，臂，翼；树枝", "examples": [] }
    ]
  },
  {
    "id": "most", "word": "most", "phonetic": "/məʊst/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "最多的", "examples": [] },
      { "pos": "adv.", "zh": "最，很", "examples": [] }
    ]
  },
  {
    "id": "reluctance", "word": "reluctance", "phonetic": "/rɪˈlʌktəns/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "不情愿，勉强", "examples": [] }
    ]
  },
  {
    "id": "sacrifice", "word": "sacrifice", "phonetic": "/ˈsækrɪfaɪs/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "牺牲；献祭", "examples": [] },
      { "pos": "v.", "zh": "牺牲；献祭", "examples": [] }
    ]
  },
  {
    "id": "triple", "word": "triple", "phonetic": "/ˈtrɪpl/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "三倍的；三部分的", "examples": [] },
      { "pos": "v.", "zh": "使增至三倍", "examples": [] }
    ]
  },
  {
    "id": "bathe", "word": "bathe", "phonetic": "/beɪð/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "给…洗澡；弄湿", "examples": [] }
    ]
  },
  {
    "id": "ship", "word": "ship", "phonetic": "/ʃɪp/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "（大）船，海船，舰", "examples": [] }
    ]
  },
  {
    "id": "curl", "word": "curl", "phonetic": "/kɜːl/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "卷毛；螺旋", "examples": [] },
      { "pos": "v.", "zh": "卷曲", "examples": [] }
    ]
  },
  {
    "id": "establish", "word": "establish", "phonetic": "/ɪsˈtæblɪʃ/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "建立，设立；确立", "examples": [] }
    ]
  },
  {
    "id": "delight", "word": "delight", "phonetic": "/dɪˈlaɪt/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "快乐", "examples": [] },
      { "pos": "v.", "zh": "使高兴", "examples": [] }
    ]
  },
  {
    "id": "nowhere", "word": "nowhere", "phonetic": "/ˈnəʊhweə/", "unit": 17,
    "senses": [
      { "pos": "adv.", "zh": "任何地方都不", "examples": [] }
    ]
  },
  {
    "id": "prose", "word": "prose", "phonetic": "/proʊz/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "散文", "examples": [] }
    ]
  },
  {
    "id": "sew", "word": "sew", "phonetic": "/səʊ/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "缝制；缝纫", "examples": [] }
    ]
  },
  {
    "id": "fog", "word": "fog", "phonetic": "/fɒɡ/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "雾；烟雾，尘雾", "examples": [] }
    ]
  },
  {
    "id": "flood", "word": "flood", "phonetic": "/flʌd/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "洪水", "examples": [] },
      { "pos": "v.", "zh": "淹没", "examples": [] }
    ]
  },
  {
    "id": "row", "word": "row", "phonetic": "/rəʊ/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "（一）排，（一）行", "examples": [] },
      { "pos": "v.", "zh": "划（船等）", "examples": [] }
    ]
  },
  {
    "id": "engineer", "word": "engineer", "phonetic": "/ˌendʒɪˈnɪə/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "工程师，技师", "examples": [] }
    ]
  },
  {
    "id": "mainland", "word": "mainland", "phonetic": "/ˈmeɪnlənd/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "大陆", "examples": [] }
    ]
  },
  {
    "id": "adverb", "word": "adverb", "phonetic": "/ˈædvɜːb/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "副词", "examples": [] }
    ]
  },
  {
    "id": "pioneer", "word": "pioneer", "phonetic": "/ˌpaɪəˈnɪə/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "拓荒者；先驱者", "examples": [] }
    ]
  },
  {
    "id": "sack", "word": "sack", "phonetic": "/sæk/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "袋，麻袋；开除", "examples": [] }
    ]
  },
  {
    "id": "circle", "word": "circle", "phonetic": "/ˈsɜːkl/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "圆，圆周；圈子", "examples": [] }
    ]
  },
  {
    "id": "defense", "word": "defense", "phonetic": "/dɪˈfens/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "防御；防务；辩护", "examples": [] }
    ]
  },
  {
    "id": "investigation", "word": "investigation", "phonetic": "/ɪnˌvestɪˈɡeɪʃən/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "调查，调查研究", "examples": [] }
    ]
  },
  {
    "id": "slow", "word": "slow", "phonetic": "/sləʊ/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "慢的；迟钝的", "examples": [] }
    ]
  },
  {
    "id": "crack", "word": "crack", "phonetic": "/kræk/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "裂缝，裂纹", "examples": [] },
      { "pos": "v.", "zh": "爆裂", "examples": [] }
    ]
  },
  {
    "id": "differ", "word": "differ", "phonetic": "/ˈdɪfə/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "不同，相异", "examples": [] }
    ]
  },
  {
    "id": "problematic", "word": "problematic", "phonetic": "/ˌprɑːbləˈmætɪk/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "成问题的，有疑问的", "examples": [] }
    ]
  },
  {
    "id": "civilize", "word": "civilize", "phonetic": "/ˈsɪvɪlaɪz/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "使文明；教育", "examples": [] }
    ]
  },
  {
    "id": "chalk", "word": "chalk", "phonetic": "/tʃɔːk/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "白垩；粉笔", "examples": [] }
    ]
  },
  {
    "id": "storage", "word": "storage", "phonetic": "/ˈstɒrɪdʒ/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "贮藏；贮藏量", "examples": [] }
    ]
  },
  {
    "id": "limitation", "word": "limitation", "phonetic": "/ˌlɪmɪˈteɪʃən/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "限制；限度，局限", "examples": [] }
    ]
  },
  {
    "id": "paragraph", "word": "paragraph", "phonetic": "/ˈpærəɡrɑːf/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "（文章的）段，节", "examples": [] }
    ]
  },
  {
    "id": "swear", "word": "swear", "phonetic": "/sweə/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "宣（誓）；诅咒", "examples": [] }
    ]
  },
  {
    "id": "rear", "word": "rear", "phonetic": "/rɪə/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "后部，后面；背面", "examples": [] },
      { "pos": "v.", "zh": "抚养，培养；栽种", "examples": [] }
    ]
  },
  {
    "id": "expertise", "word": "expertise", "phonetic": "/ˌekspɜːrˈtiːz/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "专门知识，专长", "examples": [] }
    ]
  },
  {
    "id": "tower", "word": "tower", "phonetic": "/ˈtaʊə/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "塔", "examples": [] },
      { "pos": "v.", "zh": "屹立，高耸", "examples": [] }
    ]
  },
  {
    "id": "when", "word": "when", "phonetic": "/wen/", "unit": 17,
    "senses": [
      { "pos": "adv.", "zh": "什么时候；当…时", "examples": [] }
    ]
  },
  {
    "id": "sip", "word": "sip", "phonetic": "/sɪp/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "小口地喝", "examples": [] },
      { "pos": "n.", "zh": "一小口（饮料）", "examples": [] }
    ]
  },
  {
    "id": "surplus", "word": "surplus", "phonetic": "/ˈsɜːrpləs/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "过剩，剩余；顺差", "examples": [] },
      { "pos": "adj.", "zh": "过剩的，剩余的", "examples": [] }
    ]
  },
  // ==================== List 18 ====================
  {
    "id": "perform", "word": "perform", "phonetic": "/pəˈfɔːm/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "履行，执行；演出", "examples": [] }
    ]
  },
  {
    "id": "nightmare", "word": "nightmare", "phonetic": "/ˈnaɪtmer/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "噩梦；可怕的经历", "examples": [] }
    ]
  },
  {
    "id": "reason", "word": "reason", "phonetic": "/ˈriːzn/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "理由；理性", "examples": [] },
      { "pos": "v.", "zh": "推理", "examples": [] }
    ]
  },
  {
    "id": "accordingly", "word": "accordingly", "phonetic": "/əˈkɔːdɪŋli/", "unit": 18,
    "senses": [
      { "pos": "adv.", "zh": "因此，所以；照着", "examples": [] }
    ]
  },
  {
    "id": "war", "word": "war", "phonetic": "/wɔː/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "战争；冲突，斗争", "examples": [] }
    ]
  },
  {
    "id": "shift", "word": "shift", "phonetic": "/ʃɪft/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "替换，转移", "examples": [] },
      { "pos": "n.", "zh": "转换", "examples": [] }
    ]
  },
  {
    "id": "slim", "word": "slim", "phonetic": "/slɪm/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "苗条的；微小的，不足的", "examples": [] },
      { "pos": "v.", "zh": "减肥，变苗条", "examples": [] }
    ]
  },
  {
    "id": "dawn", "word": "dawn", "phonetic": "/dɔːn/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "黎明；开端", "examples": [] },
      { "pos": "v.", "zh": "破晓", "examples": [] }
    ]
  },
  {
    "id": "raid", "word": "raid", "phonetic": "/reɪd/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "袭击；突然搜查", "examples": [] }
    ]
  },
  {
    "id": "he", "word": "he", "phonetic": "/hiː/", "unit": 18,
    "senses": [
      { "pos": "pron.", "zh": "（主格）他", "examples": [] }
    ]
  },
  {
    "id": "temperature", "word": "temperature", "phonetic": "/ˈtemprɪtʃə/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "温度；体温", "examples": [] }
    ]
  },
  {
    "id": "national", "word": "national", "phonetic": "/ˈnæʃənəl/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "民族的；国家的", "examples": [] }
    ]
  },
  {
    "id": "accustom", "word": "accustom", "phonetic": "/əˈkʌstəm/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "使习惯", "examples": [] }
    ]
  },
  {
    "id": "accuse", "word": "accuse", "phonetic": "/əˈkjuːz/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "指责；归咎于", "examples": [] }
    ]
  },
  {
    "id": "port", "word": "port", "phonetic": "/pɔːt/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "港，港口", "examples": [] }
    ]
  },
  {
    "id": "millionaire", "word": "millionaire", "phonetic": "/ˌmɪljəˈner/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "百万富翁", "examples": [] }
    ]
  },
  {
    "id": "republican", "word": "republican", "phonetic": "/rɪˈpʌblɪkən/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "共和国的", "examples": [] }
    ]
  },
  {
    "id": "equivalence", "word": "equivalence", "phonetic": "/ɪˈkwɪvələns/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "相等，等值", "examples": [] }
    ]
  },
  {
    "id": "wit", "word": "wit", "phonetic": "/wɪt/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "智力，才智，智能", "examples": [] }
    ]
  },
  {
    "id": "sofa", "word": "sofa", "phonetic": "/ˈsoʊfə/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "沙发", "examples": [] }
    ]
  },
  {
    "id": "meet", "word": "meet", "phonetic": "/miːt/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "遇见；相遇", "examples": [] }
    ]
  },
  {
    "id": "chocolate", "word": "chocolate", "phonetic": "/ˈtʃɒkəlɪt/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "巧克力；巧克力糖", "examples": [] }
    ]
  },
  {
    "id": "shower", "word": "shower", "phonetic": "/ˈʃaʊə/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "阵雨；（一）阵；淋浴", "examples": [] }
    ]
  },
  {
    "id": "hook", "word": "hook", "phonetic": "/hʊk/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "钩，挂钩", "examples": [] },
      { "pos": "v.", "zh": "钩住", "examples": [] }
    ]
  },
  {
    "id": "enlighten", "word": "enlighten", "phonetic": "/ɪnˈlaɪtn/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "启发，使明白", "examples": [] }
    ]
  },
  {
    "id": "destructive", "word": "destructive", "phonetic": "/dɪˈstrʌktɪv/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "破坏性的，毁灭性的", "examples": [] }
    ]
  },
  {
    "id": "signature", "word": "signature", "phonetic": "/ˈsɪɡnɪtʃə/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "署名，签字，签名", "examples": [] }
    ]
  },
  {
    "id": "stay", "word": "stay", "phonetic": "/steɪ/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "停留；住", "examples": [] },
      { "pos": "n.", "zh": "逗留", "examples": [] }
    ]
  },
  {
    "id": "surgeon", "word": "surgeon", "phonetic": "/ˈsɜːdʒən/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "外科医师；军医", "examples": [] }
    ]
  },
  {
    "id": "descendant", "word": "descendant", "phonetic": "/dɪˈsendənt/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "后代，后裔", "examples": [] }
    ]
  },
  {
    "id": "leap", "word": "leap", "phonetic": "/liːp/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "跳，跃", "examples": [] },
      { "pos": "n.", "zh": "跳跃", "examples": [] }
    ]
  },
  {
    "id": "capital", "word": "capital", "phonetic": "/ˈkæpɪtəl/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "资本，资金；首都", "examples": [] }
    ]
  },
  {
    "id": "possess", "word": "possess", "phonetic": "/pəˈzes/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "占用，拥有（财产）", "examples": [] }
    ]
  },
  {
    "id": "building", "word": "building", "phonetic": "/ˈbɪldɪŋ/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "建筑物，大楼；建筑", "examples": [] }
    ]
  },
  {
    "id": "twenty", "word": "twenty", "phonetic": "/ˈtwenti/", "unit": 18,
    "senses": [
      { "pos": "num.", "zh": "二十，二十个", "examples": [] }
    ]
  },
  {
    "id": "predict", "word": "predict", "phonetic": "/prɪˈdɪkt/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "预言，预告，预测", "examples": [] }
    ]
  },
  {
    "id": "desperate", "word": "desperate", "phonetic": "/ˈdespərɪt/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "拼死的；绝望的", "examples": [] }
    ]
  },
  {
    "id": "tension", "word": "tension", "phonetic": "/ˈtenʃn/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "紧张（局势、气氛）；拉力", "examples": [] }
    ]
  },
  {
    "id": "stable", "word": "stable", "phonetic": "/ˈsteɪbl/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "稳定的，不变的", "examples": [] },
      { "pos": "n.", "zh": "厩，马厩，牛棚", "examples": [] }
    ]
  },
  {
    "id": "fade", "word": "fade", "phonetic": "/feɪd/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "褪色；逐渐消失", "examples": [] }
    ]
  },
  {
    "id": "scene", "word": "scene", "phonetic": "/siːn/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "场面，景色；（戏剧的）一场；发生地点", "examples": [] }
    ]
  },
  {
    "id": "examine", "word": "examine", "phonetic": "/ɪɡˈzæmɪn/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "检查，仔细观察", "examples": [] }
    ]
  },
  {
    "id": "mistake", "word": "mistake", "phonetic": "/mɪsˈteɪk/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "错误", "examples": [] },
      { "pos": "v.", "zh": "误解，弄错", "examples": [] }
    ]
  },
  {
    "id": "drag", "word": "drag", "phonetic": "/dræɡ/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "拖，拉；拖曳", "examples": [] }
    ]
  },
  {
    "id": "burn", "word": "burn", "phonetic": "/bɜːn/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "烧，燃烧", "examples": [] },
      { "pos": "n.", "zh": "烧伤", "examples": [] }
    ]
  },
  {
    "id": "resolution", "word": "resolution", "phonetic": "/ˌrezəˈljuːʃən/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "坚决，坚定；决定", "examples": [] }
    ]
  },
  {
    "id": "red", "word": "red", "phonetic": "/red/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "红色的", "examples": [] },
      { "pos": "n.", "zh": "红色", "examples": [] }
    ]
  },
  {
    "id": "poisonous", "word": "poisonous", "phonetic": "/ˈpɔɪznəs/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "有毒的，有害的", "examples": [] }
    ]
  },
  {
    "id": "introduce", "word": "introduce", "phonetic": "/ˌɪntrəˈdjuːs/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "介绍；引进，传入", "examples": [] }
    ]
  },
  {
    "id": "accompany", "word": "accompany", "phonetic": "/əˈkʌmpəni/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "陪伴，陪同；伴随", "examples": [] }
    ]
  },
  {
    "id": "department", "word": "department", "phonetic": "/dɪˈpɑːtmənt/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "部，司，局，处，系", "examples": [] }
    ]
  },
  {
    "id": "crocodile", "word": "crocodile", "phonetic": "/ˈkrɑːkədaɪl/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "鳄鱼", "examples": [] }
    ]
  },
  {
    "id": "characteristic", "word": "characteristic", "phonetic": "/ˌkærɪktəˈrɪstɪk/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "特有的", "examples": [] },
      { "pos": "n.", "zh": "特性", "examples": [] }
    ]
  },
  {
    "id": "secondary", "word": "secondary", "phonetic": "/ˈsekəndəri/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "第二的；次要的", "examples": [] }
    ]
  },
  {
    "id": "trailer", "word": "trailer", "phonetic": "/ˈtreɪlər/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "拖车；（电影等的）预告片", "examples": [] }
    ]
  },
  {
    "id": "counter", "word": "counter", "phonetic": "/ˈkaʊntə/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "柜台；计数器", "examples": [] }
    ]
  },
  {
    "id": "pretend", "word": "pretend", "phonetic": "/prɪˈtend/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "假托，借口；假装", "examples": [] }
    ]
  },
  {
    "id": "diplomat", "word": "diplomat", "phonetic": "/ˈdɪpləmæt/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "外交官", "examples": [] }
    ]
  },
  {
    "id": "moment", "word": "moment", "phonetic": "/ˈməʊmənt/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "片刻，瞬间，时刻", "examples": [] }
    ]
  },
  {
    "id": "eyesight", "word": "eyesight", "phonetic": "/ˈaɪsaɪt/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "视力，目力", "examples": [] }
    ]
  },
  {
    "id": "liquor", "word": "liquor", "phonetic": "/ˈlɪkə/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "酒；溶液，液剂", "examples": [] }
    ]
  },
  {
    "id": "fancy", "word": "fancy", "phonetic": "/ˈfænsi/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "想象力；设想；爱好", "examples": [] },
      { "pos": "adj.", "zh": "花哨的；昂贵的", "examples": [] }
    ]
  },
  {
    "id": "substitute", "word": "substitute", "phonetic": "/ˈsʌbstɪtjuːt/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "代替人", "examples": [] },
      { "pos": "v.", "zh": "用…代替", "examples": [] }
    ]
  },
  {
    "id": "useful", "word": "useful", "phonetic": "/ˈjuːsfʊl/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "有用的，有益的", "examples": [] }
    ]
  },
  {
    "id": "illusion", "word": "illusion", "phonetic": "/ɪˈluːʒn/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "幻觉，错觉；幻想", "examples": [] }
    ]
  },
  {
    "id": "script", "word": "script", "phonetic": "/skrɪpt/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "剧本，脚本；笔迹", "examples": [] }
    ]
  },
  {
    "id": "proof", "word": "proof", "phonetic": "/pruːf/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "证据；证明；校样", "examples": [] }
    ]
  },
  {
    "id": "race", "word": "race", "phonetic": "/reɪs/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "比赛，竞赛，竞争", "examples": [] },
      { "pos": "n.", "zh": "人种，种族，民族", "examples": [] }
    ]
  },
  {
    "id": "beneficial", "word": "beneficial", "phonetic": "/benɪˈfɪʃəl/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "有利的，有益的", "examples": [] }
    ]
  },
  {
    "id": "melt", "word": "melt", "phonetic": "/melt/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "融化；使融化", "examples": [] }
    ]
  },
  {
    "id": "horrible", "word": "horrible", "phonetic": "/ˈhɔːrəbl/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "可怕的；糟糕的", "examples": [] }
    ]
  },
  {
    "id": "finance", "word": "finance", "phonetic": "/faɪˈnæns/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "财政，金融；财源", "examples": [] }
    ]
  },
  {
    "id": "gigantic", "word": "gigantic", "phonetic": "/dʒaɪˈɡæntɪk/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "巨人般的，极其巨大的", "examples": [] }
    ]
  },
  {
    "id": "publish", "word": "publish", "phonetic": "/ˈpʌblɪʃ/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "公布；发表；出版", "examples": [] }
    ]
  },
  {
    "id": "theme", "word": "theme", "phonetic": "/θiːm/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "主题，题目", "examples": [] }
    ]
  },
  {
    "id": "far", "word": "far", "phonetic": "/fɑː/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "远的", "examples": [] },
      { "pos": "adv.", "zh": "远，遥远", "examples": [] }
    ]
  },
  {
    "id": "understand", "word": "understand", "phonetic": "/ˌʌndəˈstænd/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "理解，明白；懂；获悉；懂得", "examples": [] }
    ]
  },
  {
    "id": "arrow", "word": "arrow", "phonetic": "/ˈærəʊ/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "箭；箭状物", "examples": [] }
    ]
  },
  {
    "id": "risk", "word": "risk", "phonetic": "/rɪsk/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "风险，危险，冒险", "examples": [] }
    ]
  },
  {
    "id": "multiplication", "word": "multiplication", "phonetic": "/ˌmʌltɪplɪˈkeɪʃn/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "乘法；增加，繁殖", "examples": [] }
    ]
  },
  {
    "id": "division", "word": "division", "phonetic": "/dɪˈvɪʒən/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "分，分配；除法", "examples": [] }
    ]
  },
  {
    "id": "remedy", "word": "remedy", "phonetic": "/ˈremɪdi/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "治疗；补救", "examples": [] },
      { "pos": "v.", "zh": "治疗；补救", "examples": [] }
    ]
  },
  {
    "id": "exclude", "word": "exclude", "phonetic": "/ɪksˈkluːd/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "把…排除在外", "examples": [] }
    ]
  },
  {
    "id": "outgoing", "word": "outgoing", "phonetic": "/ˈaʊtɡoʊɪŋ/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "外向的，友好的；即将离职的", "examples": [] }
    ]
  },
  {
    "id": "marine", "word": "marine", "phonetic": "/məˈriːn/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "海的；海上的", "examples": [] }
    ]
  },
  {
    "id": "than", "word": "than", "phonetic": "/ðæn/", "unit": 18,
    "senses": [
      { "pos": "conj.", "zh": "（比较级）比", "examples": [] }
    ]
  },
  {
    "id": "quake", "word": "quake", "phonetic": "/kweɪk/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "地震", "examples": [] },
      { "pos": "v.", "zh": "发抖，颤抖", "examples": [] }
    ]
  },
  {
    "id": "indication", "word": "indication", "phonetic": "/ˌɪndɪˈkeɪʃən/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "指示；表示；表明", "examples": [] }
    ]
  },
  {
    "id": "greeting", "word": "greeting", "phonetic": "/ˈɡriːtɪŋ/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "问候，招呼，致敬", "examples": [] }
    ]
  },
  {
    "id": "inferior", "word": "inferior", "phonetic": "/ɪnˈfɪəriə/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "下等的；劣等的", "examples": [] }
    ]
  },
  {
    "id": "bee", "word": "bee", "phonetic": "/biː/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "蜂，蜜蜂；忙碌的人", "examples": [] }
    ]
  },
  {
    "id": "might", "word": "might", "phonetic": "/maɪt/", "unit": 18,
    "senses": [
      { "pos": "aux.", "zh": "可能，会，也许", "examples": [] },
      { "pos": "n.", "zh": "力量，威力，能力", "examples": [] }
    ]
  },
  {
    "id": "white", "word": "white", "phonetic": "/waɪt/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "白的", "examples": [] },
      { "pos": "n.", "zh": "白色", "examples": [] }
    ]
  },
  {
    "id": "journal", "word": "journal", "phonetic": "/ˈdʒɜːnl/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "日报，杂志；日志", "examples": [] }
    ]
  },
  {
    "id": "maintain", "word": "maintain", "phonetic": "/meɪnˈteɪn/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "维持；赡养；维修", "examples": [] }
    ]
  },
  {
    "id": "color", "word": "color", "phonetic": "/ˈkʌlə/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "颜色，彩色；颜料", "examples": [] }
    ]
  },
  {
    "id": "toast", "word": "toast", "phonetic": "/təʊst/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "烤面包", "examples": [] },
      { "pos": "v.", "zh": "烘，烤", "examples": [] },
      { "pos": "n.", "zh": "祝酒；祝酒词", "examples": [] }
    ]
  },
  {
    "id": "eleven", "word": "eleven", "phonetic": "/ɪˈlevən/", "unit": 18,
    "senses": [
      { "pos": "num.", "zh": "十一，十一个", "examples": [] }
    ]
  },
  {
    "id": "ashamed", "word": "ashamed", "phonetic": "/əˈʃeɪmd/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "惭愧（的）；羞耻（的）", "examples": [] }
    ]
  },
  {
    "id": "between", "word": "between", "phonetic": "/bɪˈtwiːn/", "unit": 18,
    "senses": [
      { "pos": "prep.", "zh": "在…中间", "examples": [] }
    ]
  },
  {
    "id": "horse", "word": "horse", "phonetic": "/hɔːs/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "马；马科动物", "examples": [] }
    ]
  },
  {
    "id": "progressive", "word": "progressive", "phonetic": "/prəˈɡresɪv/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "进步的，向前进的", "examples": [] }
    ]
  },
  {
    "id": "advertise", "word": "advertise", "phonetic": "/ˈædvərtaɪz/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "做广告，宣传", "examples": [] }
    ]
  },
  {
    "id": "heal", "word": "heal", "phonetic": "/hiːl/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "治愈；使和解", "examples": [] }
    ]
  },
  {
    "id": "cut", "word": "cut", "phonetic": "/kʌt/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "切，割，剪；减少", "examples": [] }
    ]
  },
  {
    "id": "qualify", "word": "qualify", "phonetic": "/ˈkwɒlɪfaɪ/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "使具有资格", "examples": [] }
    ]
  },
  {
    "id": "assembly", "word": "assembly", "phonetic": "/əˈsembli/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "集合；集会；装配", "examples": [] }
    ]
  },
  {
    "id": "hungry", "word": "hungry", "phonetic": "/ˈhʌŋɡri/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "饥饿的；渴望的", "examples": [] }
    ]
  },
  {
    "id": "dream", "word": "dream", "phonetic": "/driːm/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "梦；梦想", "examples": [] },
      { "pos": "v.", "zh": "做梦", "examples": [] }
    ]
  },
  {
    "id": "roll", "word": "roll", "phonetic": "/rəʊl/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "滚动；转动", "examples": [] }
    ]
  },
  {
    "id": "fatal", "word": "fatal", "phonetic": "/ˈfeɪtl/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "致命的；命运的", "examples": [] }
    ]
  },
  {
    "id": "client", "word": "client", "phonetic": "/ˈklaɪənt/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "客户，委托人", "examples": [] }
    ]
  },
  {
    "id": "defect", "word": "defect", "phonetic": "/ˈdiːfekt/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "缺点，缺陷，欠缺", "examples": [] }
    ]
  },
  {
    "id": "grammatical", "word": "grammatical", "phonetic": "/ɡrəˈmætɪkəl/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "语法上的", "examples": [] }
    ]
  },
  {
    "id": "pen", "word": "pen", "phonetic": "/pen/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "钢笔，自来水笔", "examples": [] }
    ]
  },
  {
    "id": "medal", "word": "medal", "phonetic": "/ˈmedl/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "奖章，勋章，纪念章", "examples": [] }
    ]
  },
  {
    "id": "match", "word": "match", "phonetic": "/mætʃ/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "比赛，竞赛；对手", "examples": [] },
      { "pos": "v.", "zh": "和…相配", "examples": [] },
      { "pos": "n.", "zh": "（一根）火柴", "examples": [] }
    ]
  },
  {
    "id": "app", "word": "app", "phonetic": "/æp/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "（手机等的）应用程序", "examples": [] }
    ]
  },
  {
    "id": "resistant", "word": "resistant", "phonetic": "/rɪˈzɪstənt/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "抵抗的，反抗的", "examples": [] }
    ]
  },
  {
    "id": "elective", "word": "elective", "phonetic": "/ɪˈlektɪv/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "选修的；选举的", "examples": [] },
      { "pos": "n.", "zh": "选修课", "examples": [] }
    ]
  },
  {
    "id": "himself", "word": "himself", "phonetic": "/hɪmˈself/", "unit": 18,
    "senses": [
      { "pos": "pron.", "zh": "他自己；他亲自", "examples": [] }
    ]
  },
  {
    "id": "packet", "word": "packet", "phonetic": "/ˈpækɪt/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "小包（裹），小捆", "examples": [] }
    ]
  },
  {
    "id": "blow", "word": "blow", "phonetic": "/bləʊ/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "吹，吹动；吹响", "examples": [] }
    ]
  },
  {
    "id": "participate", "word": "participate", "phonetic": "/pɑːˈtɪsɪpeɪt/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "参与，参加；分享", "examples": [] }
    ]
  },
  {
    "id": "snack", "word": "snack", "phonetic": "/snæk/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "小吃，点心", "examples": [] },
      { "pos": "v.", "zh": "吃零食", "examples": [] }
    ]
  },
  {
    "id": "prospect", "word": "prospect", "phonetic": "/ˈprɒspekt/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "展望；前景，前程", "examples": [] }
    ]
  },
  {
    "id": "publicity", "word": "publicity", "phonetic": "/pʌbˈlɪsəti/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "宣传，推广；公众的关注", "examples": [] }
    ]
  },
  {
    "id": "shuttle", "word": "shuttle", "phonetic": "/ˈʃʌtl/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "（往返两地的）班车，班机；航天飞机", "examples": [] },
      { "pos": "v.", "zh": "往返，穿梭", "examples": [] }
    ]
  },
  {
    "id": "drawer", "word": "drawer", "phonetic": "/ˈdrɔːə/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "抽屉", "examples": [] }
    ]
  },
  {
    "id": "battle", "word": "battle", "phonetic": "/ˈbætl/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "战役；斗争", "examples": [] },
      { "pos": "v.", "zh": "作战", "examples": [] }
    ]
  },
  {
    "id": "arrival", "word": "arrival", "phonetic": "/əˈraɪvəl/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "到达；到来；到达者", "examples": [] }
    ]
  },
  {
    "id": "civil", "word": "civil", "phonetic": "/ˈsɪvl/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "公民的；文职的", "examples": [] }
    ]
  },
  {
    "id": "it", "word": "it", "phonetic": "/ɪt/", "unit": 18,
    "senses": [
      { "pos": "pron.", "zh": "这，那，它", "examples": [] }
    ]
  },
  {
    "id": "fix", "word": "fix", "phonetic": "/fɪks/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "使固定；决定；修理", "examples": [] }
    ]
  },
  {
    "id": "diagnosis", "word": "diagnosis", "phonetic": "/ˌdaɪəɡˈnoʊsɪs/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "诊断", "examples": [] }
    ]
  },
  {
    "id": "ruin", "word": "ruin", "phonetic": "/ˈruːɪn/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "毁灭；废墟", "examples": [] },
      { "pos": "v.", "zh": "毁坏", "examples": [] }
    ]
  },
  {
    "id": "soda", "word": "soda", "phonetic": "/ˈsəʊdə/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "碳酸钠，纯碱；汽水", "examples": [] }
    ]
  },
  {
    "id": "transaction", "word": "transaction", "phonetic": "/trænˈzækʃn/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "交易，业务；办理", "examples": [] }
    ]
  },
  {
    "id": "insult", "word": "insult", "phonetic": "v. /ɪnˈsʌlt/；n. /ˈɪnsʌlt/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "侮辱，凌辱", "examples": [] },
      { "pos": "n.", "zh": "侮辱，凌辱", "examples": [] }
    ]
  },
  {
    "id": "tedious", "word": "tedious", "phonetic": "/ˈtiːdiəs/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "冗长乏味的，沉闷的", "examples": [] }
    ]
  },
  {
    "id": "head", "word": "head", "phonetic": "/hed/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "头；上端", "examples": [] },
      { "pos": "v.", "zh": "率领", "examples": [] }
    ]
  },
  {
    "id": "crazy", "word": "crazy", "phonetic": "/ˈkreɪzi/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "疯狂的，荒唐的", "examples": [] }
    ]
  },
  {
    "id": "delete", "word": "delete", "phonetic": "/dɪˈliːt/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "删除，删去（文件、文字等）", "examples": [] }
    ]
  },
  {
    "id": "couple", "word": "couple", "phonetic": "/ˈkʌpl/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "夫妇；（一）对；几个", "examples": [] }
    ]
  },
  {
    "id": "cheer", "word": "cheer", "phonetic": "/tʃɪə/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "使振作；欢呼", "examples": [] }
    ]
  },
  {
    "id": "dip", "word": "dip", "phonetic": "/dɪp/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "浸，蘸；浸一浸", "examples": [] }
    ]
  },
  {
    "id": "enterprise", "word": "enterprise", "phonetic": "/ˈentərpraɪz/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "企业，公司；事业；进取心", "examples": [] }
    ]
  },
  {
    "id": "guess", "word": "guess", "phonetic": "/ɡes/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "猜测，推测", "examples": [] },
      { "pos": "n.", "zh": "猜测，推测", "examples": [] }
    ]
  },
  {
    "id": "necklace", "word": "necklace", "phonetic": "/ˈneklɪs/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "项链，项圈", "examples": [] }
    ]
  },
  {
    "id": "scan", "word": "scan", "phonetic": "/skæn/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "细看；浏览；扫描", "examples": [] }
    ]
  },
  {
    "id": "readily", "word": "readily", "phonetic": "/ˈredɪli/", "unit": 18,
    "senses": [
      { "pos": "adv.", "zh": "乐意地；无困难地", "examples": [] }
    ]
  },
  {
    "id": "dumb", "word": "dumb", "phonetic": "/dʌm/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "哑的；无言的", "examples": [] }
    ]
  },
  {
    "id": "sailor", "word": "sailor", "phonetic": "/ˈseɪlə/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "水手，海员，水兵", "examples": [] }
    ]
  },
  {
    "id": "charm", "word": "charm", "phonetic": "/tʃɑːrm/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "魅力；护身符", "examples": [] },
      { "pos": "v.", "zh": "迷住，吸引", "examples": [] }
    ]
  },
  {
    "id": "finish", "word": "finish", "phonetic": "/ˈfɪnɪʃ/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "完成，结束", "examples": [] },
      { "pos": "n.", "zh": "结束", "examples": [] }
    ]
  },
  {
    "id": "sometimes", "word": "sometimes", "phonetic": "/ˈsʌmtaɪmz/", "unit": 18,
    "senses": [
      { "pos": "adv.", "zh": "不时，有时", "examples": [] }
    ]
  },
  {
    "id": "near", "word": "near", "phonetic": "/nɪə/", "unit": 18,
    "senses": [
      { "pos": "adv.", "zh": "近，接近", "examples": [] },
      { "pos": "adj.", "zh": "近的", "examples": [] }
    ]
  },
  {
    "id": "gossip", "word": "gossip", "phonetic": "/ˈɡɑːsɪp/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "流言，闲话", "examples": [] },
      { "pos": "v.", "zh": "说长道短", "examples": [] }
    ]
  },
  {
    "id": "outward", "word": "outward", "phonetic": "/ˈaʊtwəd/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "外面的；向外的", "examples": [] }
    ]
  },
  {
    "id": "indoors", "word": "indoors", "phonetic": "/ˌɪnˈdɔːz/", "unit": 18,
    "senses": [
      { "pos": "adv.", "zh": "在室内，在屋里", "examples": [] }
    ]
  },
  {
    "id": "corner", "word": "corner", "phonetic": "/ˈkɔːnə/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "角；犄角；边远地区", "examples": [] }
    ]
  },
  {
    "id": "bribe", "word": "bribe", "phonetic": "/braɪb/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "贿赂", "examples": [] },
      { "pos": "v.", "zh": "行贿，收买", "examples": [] }
    ]
  },
  {
    "id": "fuck", "word": "fuck", "phonetic": "/fʌk/", "unit": 18,
    "senses": [
      { "pos": "int.", "zh": "（粗话）他妈的", "examples": [] },
      { "pos": "v.", "zh": "（粗话）与…性交", "examples": [] }
    ]
  },
  {
    "id": "edit", "word": "edit", "phonetic": "/ˈedɪt/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "编辑，校订；剪辑", "examples": [] }
    ]
  },
  {
    "id": "tie", "word": "tie", "phonetic": "/taɪ/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "领带；联系", "examples": [] },
      { "pos": "v.", "zh": "系", "examples": [] }
    ]
  },
  {
    "id": "who", "word": "who", "phonetic": "/huː/", "unit": 18,
    "senses": [
      { "pos": "pron.", "zh": "谁；…的人", "examples": [] }
    ]
  },
  {
    "id": "dolphin", "word": "dolphin", "phonetic": "/ˈdɑːlfɪn/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "海豚", "examples": [] }
    ]
  },
  {
    "id": "open", "word": "open", "phonetic": "/ˈəʊpən/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "开的；开放的", "examples": [] },
      { "pos": "v.", "zh": "开", "examples": [] }
    ]
  },
  {
    "id": "upper", "word": "upper", "phonetic": "/ˈʌpə/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "上面的；地位较高的", "examples": [] }
    ]
  },
  {
    "id": "say", "word": "say", "phonetic": "/seɪ/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "说；说明；比如说", "examples": [] }
    ]
  },
  {
    "id": "bone", "word": "bone", "phonetic": "/bəʊn/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "骨，骨骼", "examples": [] }
    ]
  },
  {
    "id": "endure", "word": "endure", "phonetic": "/ɪnˈdjʊə/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "忍受；容忍", "examples": [] }
    ]
  },
  {
    "id": "motor", "word": "motor", "phonetic": "/ˈməʊtə/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "发动机；机动车", "examples": [] }
    ]
  },
  {
    "id": "simply", "word": "simply", "phonetic": "/ˈsɪmpli/", "unit": 18,
    "senses": [
      { "pos": "adv.", "zh": "简单地；朴素地；仅仅；简直", "examples": [] }
    ]
  },
  {
    "id": "chorus", "word": "chorus", "phonetic": "/ˈkɔːrəs/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "合唱队；副歌", "examples": [] },
      { "pos": "v.", "zh": "异口同声地说", "examples": [] }
    ]
  },
  {
    "id": "consensus", "word": "consensus", "phonetic": "/kənˈsensəs/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "一致意见，共识", "examples": [] }
    ]
  },
  {
    "id": "kick", "word": "kick", "phonetic": "/kɪk/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "踢", "examples": [] },
      { "pos": "n.", "zh": "踢", "examples": [] }
    ]
  },
  {
    "id": "breath", "word": "breath", "phonetic": "/breθ/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "气息，呼吸；气味", "examples": [] }
    ]
  },
  {
    "id": "cane", "word": "cane", "phonetic": "/keɪn/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "手杖；（植物的）茎，藤条", "examples": [] }
    ]
  },
  {
    "id": "try", "word": "try", "phonetic": "/traɪ/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "试；审问；尝试", "examples": [] }
    ]
  },
  {
    "id": "be", "word": "be", "phonetic": "/biː/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "是；在", "examples": [] },
      { "pos": "aux.", "zh": "（用来构成进行时和被动语态）", "examples": [] }
    ]
  },
  {
    "id": "assignment", "word": "assignment", "phonetic": "/əˈsaɪnmənt/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "任务，指定的作业", "examples": [] }
    ]
  },
  {
    "id": "beneath", "word": "beneath", "phonetic": "/bɪˈniːθ/", "unit": 18,
    "senses": [
      { "pos": "prep.", "zh": "在…下方", "examples": [] }
    ]
  },
  {
    "id": "renew", "word": "renew", "phonetic": "/rɪˈnjuː/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "使更新；更新", "examples": [] }
    ]
  },
  {
    "id": "encounter", "word": "encounter", "phonetic": "/ɪnˈkaʊntə/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "遭遇，遇到", "examples": [] },
      { "pos": "n.", "zh": "遭遇", "examples": [] }
    ]
  },
  {
    "id": "bless", "word": "bless", "phonetic": "/bles/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "为…祝福", "examples": [] }
    ]
  },
  {
    "id": "pose", "word": "pose", "phonetic": "/poʊz/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "造成，提出；摆姿势", "examples": [] },
      { "pos": "n.", "zh": "姿势", "examples": [] }
    ]
  },
  {
    "id": "contemporary", "word": "contemporary", "phonetic": "/kənˈtempərəri/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "当代的，同时代的", "examples": [] }
    ]
  },
  {
    "id": "motivate", "word": "motivate", "phonetic": "/ˈməʊtɪveɪt/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "促动；激励，激发", "examples": [] }
    ]
  },
  {
    "id": "favor", "word": "favor", "phonetic": "/ˈfeɪvə/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "好感；赞同；恩惠", "examples": [] }
    ]
  },
  {
    "id": "stroke", "word": "stroke", "phonetic": "/strəʊk/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "打，击；鸣声；中风", "examples": [] },
      { "pos": "v.", "zh": "抚，摩，捋", "examples": [] }
    ]
  },
  {
    "id": "especially", "word": "especially", "phonetic": "/ɪsˈpeʃəli/", "unit": 18,
    "senses": [
      { "pos": "adv.", "zh": "特别，尤其，格外", "examples": [] }
    ]
  },
  {
    "id": "ratio", "word": "ratio", "phonetic": "/ˈreɪʃiəʊ/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "比，比率", "examples": [] }
    ]
  },
  {
    "id": "consistent", "word": "consistent", "phonetic": "/kənˈsɪstənt/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "坚持的，一贯的；一致的", "examples": [] }
    ]
  },
  {
    "id": "sleeve", "word": "sleeve", "phonetic": "/sliːv/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "袖子，袖套", "examples": [] }
    ]
  },
  {
    "id": "text", "word": "text", "phonetic": "/tekst/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "原文，本文；课文", "examples": [] }
    ]
  },
  {
    "id": "engine", "word": "engine", "phonetic": "/ˈendʒɪn/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "发动机，引擎；机车", "examples": [] }
    ]
  },
  {
    "id": "board", "word": "board", "phonetic": "/bɔːd/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "板", "examples": [] },
      { "pos": "v.", "zh": "上（船、车等）", "examples": [] }
    ]
  },
  {
    "id": "makeup", "word": "makeup", "phonetic": "/ˈmeɪkʌp/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "化妆品；构成；补考", "examples": [] }
    ]
  },
  {
    "id": "tone", "word": "tone", "phonetic": "/təʊn/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "音；腔调；声调", "examples": [] }
    ]
  },
  {
    "id": "poster", "word": "poster", "phonetic": "/ˈpoʊstər/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "海报，招贴画", "examples": [] }
    ]
  },
  {
    "id": "please", "word": "please", "phonetic": "/pliːz/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "使高兴，请；满意", "examples": [] }
    ]
  },
  {
    "id": "centimeter", "word": "centimeter", "phonetic": "/ˈsentɪˌmiːtə/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "公分，厘米", "examples": [] }
    ]
  },
  {
    "id": "priority", "word": "priority", "phonetic": "/praɪˈɔːrəti/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "优先考虑的事；优先权", "examples": [] }
    ]
  },
  {
    "id": "ball", "word": "ball", "phonetic": "/bɔːl/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "球，球状物；舞会", "examples": [] }
    ]
  },
  {
    "id": "share", "word": "share", "phonetic": "/ʃeə/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "份；份额；股份", "examples": [] },
      { "pos": "v.", "zh": "分享；分担", "examples": [] }
    ]
  },
  {
    "id": "mail", "word": "mail", "phonetic": "/meɪl/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "邮件", "examples": [] },
      { "pos": "v.", "zh": "邮寄", "examples": [] }
    ]
  },
  {
    "id": "finger", "word": "finger", "phonetic": "/ˈfɪŋɡə/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "手指；指状物", "examples": [] }
    ]
  },
  {
    "id": "eventual", "word": "eventual", "phonetic": "/ɪˈventʃuəl/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "最终的，最后的（指结果）", "examples": [] }
    ]
  },
  {
    "id": "nowadays", "word": "nowadays", "phonetic": "/ˈnaʊədeɪz/", "unit": 18,
    "senses": [
      { "pos": "adv.", "zh": "现今，现在", "examples": [] }
    ]
  },
  {
    "id": "best", "word": "best", "phonetic": "/best/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "最好的；最大的", "examples": [] }
    ]
  },
  {
    "id": "outstanding", "word": "outstanding", "phonetic": "/aʊtˈstændɪŋ/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "突出的，杰出的", "examples": [] }
    ]
  },
  {
    "id": "ruler", "word": "ruler", "phonetic": "/ˈruːlə/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "统治者；尺，直尺", "examples": [] }
    ]
  },
  {
    "id": "menu", "word": "menu", "phonetic": "/ˈmenjuː/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "菜单；饭菜，菜肴", "examples": [] }
    ]
  },
  {
    "id": "invariably", "word": "invariably", "phonetic": "/ɪnˈveriəbli/", "unit": 18,
    "senses": [
      { "pos": "adv.", "zh": "总是，始终不变地", "examples": [] }
    ]
  },
  {
    "id": "always", "word": "always", "phonetic": "/ˈɔːlweɪz/", "unit": 18,
    "senses": [
      { "pos": "adv.", "zh": "总是，一直；永远", "examples": [] }
    ]
  },
  {
    "id": "lecture", "word": "lecture", "phonetic": "/ˈlektʃə/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "演讲，讲课", "examples": [] },
      { "pos": "v.", "zh": "演讲，讲课", "examples": [] }
    ]
  },
  {
    "id": "robbery", "word": "robbery", "phonetic": "/ˈrɒbəri/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "抢劫，劫掠，盗取", "examples": [] }
    ]
  },
  {
    "id": "exceed", "word": "exceed", "phonetic": "/ɪkˈsiːd/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "超过，胜过；超出", "examples": [] }
    ]
  },
  {
    "id": "till", "word": "till", "phonetic": "/tɪl/", "unit": 18,
    "senses": [
      { "pos": "prep.", "zh": "直到…为止（同 until）", "examples": [] },
      { "pos": "conj.", "zh": "直到…为止（同 until）", "examples": [] }
    ]
  },
  {
    "id": "track", "word": "track", "phonetic": "/træk/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "行踪；路径；轨道", "examples": [] }
    ]
  },
  {
    "id": "overtime", "word": "overtime", "phonetic": "/ˈəʊvətaɪm/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "超时的，加班的", "examples": [] }
    ]
  },
  {
    "id": "weep", "word": "weep", "phonetic": "/wiːp/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "哭泣，流泪", "examples": [] }
    ]
  },
  {
    "id": "magic", "word": "magic", "phonetic": "/ˈmædʒɪk/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "魔法，巫术；戏法", "examples": [] }
    ]
  },
  {
    "id": "put", "word": "put", "phonetic": "/pʊt/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "放，摆；使处于", "examples": [] }
    ]
  },
  {
    "id": "embrace", "word": "embrace", "phonetic": "/ɪmˈbreɪs/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "拥抱；包括；包围", "examples": [] }
    ]
  },
  {
    "id": "online", "word": "online", "phonetic": "/ˌɑːnˈlaɪn/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "在线的，网上的", "examples": [] },
      { "pos": "adv.", "zh": "在线，上网", "examples": [] }
    ]
  },
  {
    "id": "physics", "word": "physics", "phonetic": "/ˈfɪzɪks/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "物理学", "examples": [] }
    ]
  },
  {
    "id": "existence", "word": "existence", "phonetic": "/ɪɡˈzɪstəns/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "存在，实在；生存", "examples": [] }
    ]
  },
  {
    "id": "rose", "word": "rose", "phonetic": "/rəʊz/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "蔷薇花，蔷薇科植物", "examples": [] }
    ]
  },
  {
    "id": "nephew", "word": "nephew", "phonetic": "/ˈnefjuː/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "侄子，外甥", "examples": [] }
    ]
  },
  {
    "id": "removal", "word": "removal", "phonetic": "/rɪˈmuːvəl/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "移动；迁移；除掉", "examples": [] }
    ]
  },
  {
    "id": "recession", "word": "recession", "phonetic": "/rɪˈseʃn/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "经济衰退，不景气；后退", "examples": [] }
    ]
  },
  {
    "id": "umbrella", "word": "umbrella", "phonetic": "/ʌmˈbrelə/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "伞，雨伞", "examples": [] }
    ]
  },
  {
    "id": "stimulant", "word": "stimulant", "phonetic": "/ˈstɪmjələnt/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "兴奋剂，刺激物", "examples": [] }
    ]
  },
  {
    "id": "sword", "word": "sword", "phonetic": "/sɔːd/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "剑，刀", "examples": [] }
    ]
  },
  {
    "id": "sir", "word": "sir", "phonetic": "/sɜː/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "先生，阁下；…爵士", "examples": [] }
    ]
  },
  {
    "id": "desk", "word": "desk", "phonetic": "/desk/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "书桌，办公桌", "examples": [] }
    ]
  },
  {
    "id": "bacteria", "word": "bacteria", "phonetic": "/bækˈtɪəriə/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "细菌", "examples": [] }
    ]
  },
  {
    "id": "social", "word": "social", "phonetic": "/ˈsəʊʃəl/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "社会的；社交的", "examples": [] }
    ]
  },
  // ==================== List 19 ====================
  {
    "id": "kid", "word": "kid", "phonetic": "/kɪd/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "小孩，儿童，少年", "examples": [] }
    ]
  },
  {
    "id": "fuss", "word": "fuss", "phonetic": "/fʌs/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "大惊小怪，忙乱", "examples": [] },
      { "pos": "v.", "zh": "大惊小怪", "examples": [] }
    ]
  },
  {
    "id": "soil", "word": "soil", "phonetic": "/sɔɪl/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "泥土，土壤，土地", "examples": [] },
      { "pos": "v.", "zh": "弄脏，变脏", "examples": [] }
    ]
  },
  {
    "id": "belong", "word": "belong", "phonetic": "/bɪˈlɒŋ/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "属于，附属", "examples": [] }
    ]
  },
  {
    "id": "tank", "word": "tank", "phonetic": "/tæŋk/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "坦克；大容器，槽", "examples": [] }
    ]
  },
  {
    "id": "difficult", "word": "difficult", "phonetic": "/ˈdɪfɪkəlt/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "困难的；难对付的", "examples": [] }
    ]
  },
  {
    "id": "milk", "word": "milk", "phonetic": "/mɪlk/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "乳，牛奶", "examples": [] },
      { "pos": "v.", "zh": "挤（奶）", "examples": [] }
    ]
  },
  {
    "id": "chain", "word": "chain", "phonetic": "/tʃeɪn/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "链，链条，项圈", "examples": [] }
    ]
  },
  {
    "id": "mysterious", "word": "mysterious", "phonetic": "/mɪsˈtɪəriəs/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "神秘的；难以理解的", "examples": [] }
    ]
  },
  {
    "id": "human", "word": "human", "phonetic": "/ˈhjuːmən/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "人的，人类的", "examples": [] },
      { "pos": "n.", "zh": "人", "examples": [] }
    ]
  },
  {
    "id": "beggar", "word": "beggar", "phonetic": "/ˈbeɡə/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "乞丐，穷人", "examples": [] }
    ]
  },
  {
    "id": "bulk", "word": "bulk", "phonetic": "/bʌlk/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "物体，容积，大批", "examples": [] }
    ]
  },
  {
    "id": "bring", "word": "bring", "phonetic": "/brɪŋ/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "带来；引出；促使", "examples": [] }
    ]
  },
  {
    "id": "rag", "word": "rag", "phonetic": "/ræɡ/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "破布，碎布，抹布", "examples": [] }
    ]
  },
  {
    "id": "reform", "word": "reform", "phonetic": "/rɪˈfɔːm/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "改革，改良", "examples": [] },
      { "pos": "n.", "zh": "改革，改良", "examples": [] }
    ]
  },
  {
    "id": "loose", "word": "loose", "phonetic": "/luːs/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "松的；宽松的", "examples": [] }
    ]
  },
  {
    "id": "perceive", "word": "perceive", "phonetic": "/pəˈsiːv/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "察觉，发觉；理解", "examples": [] }
    ]
  },
  {
    "id": "fry", "word": "fry", "phonetic": "/fraɪ/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "油煎，油炸，油炒", "examples": [] }
    ]
  },
  {
    "id": "question", "word": "question", "phonetic": "/ˈkwestʃən/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "发问；问题；疑问", "examples": [] }
    ]
  },
  {
    "id": "corporate", "word": "corporate", "phonetic": "/ˈkɔːrpərət/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "公司的，企业的；共同的", "examples": [] }
    ]
  },
  {
    "id": "labor", "word": "labor", "phonetic": "/ˈleɪbə/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "劳动；工作；劳工", "examples": [] }
    ]
  },
  {
    "id": "conscience", "word": "conscience", "phonetic": "/ˈkɒnʃəns/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "良心，道德心", "examples": [] }
    ]
  },
  {
    "id": "tomorrow", "word": "tomorrow", "phonetic": "/təˈmɒrəʊ/", "unit": 19,
    "senses": [
      { "pos": "adv.", "zh": "在明天", "examples": [] },
      { "pos": "n.", "zh": "明天", "examples": [] }
    ]
  },
  {
    "id": "account", "word": "account", "phonetic": "/əˈkaʊnt/", "unit": 19,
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
    "id": "naval", "word": "naval", "phonetic": "/ˈneɪvəl/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "海军的，军舰的", "examples": [] }
    ]
  },
  {
    "id": "lavatory", "word": "lavatory", "phonetic": "/ˈlævəˌtəri/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "盥洗室，厕所", "examples": [] }
    ]
  },
  {
    "id": "mix", "word": "mix", "phonetic": "/mɪks/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "使混合，混淆", "examples": [] }
    ]
  },
  {
    "id": "tall", "word": "tall", "phonetic": "/tɔːl/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "高的，身材高的", "examples": [] }
    ]
  },
  {
    "id": "AIDS", "word": "AIDS", "phonetic": "/eɪdz/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "艾滋病", "examples": [] }
    ]
  },
  {
    "id": "hyphen", "word": "hyphen", "phonetic": "/ˈhaɪfn/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "连字符", "examples": [] }
    ]
  },
  {
    "id": "surgery", "word": "surgery", "phonetic": "/ˈsɜːdʒəri/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "外科，外科手术", "examples": [] }
    ]
  },
  {
    "id": "timber", "word": "timber", "phonetic": "/ˈtɪmbə/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "木材，木料", "examples": [] }
    ]
  },
  {
    "id": "communication", "word": "communication", "phonetic": "/kəˌmjuːnɪˈkeɪʃn/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "通讯；传达；交通", "examples": [] }
    ]
  },
  {
    "id": "slender", "word": "slender", "phonetic": "/ˈslendə/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "细长的；微薄的", "examples": [] }
    ]
  },
  {
    "id": "variable", "word": "variable", "phonetic": "/ˈveəriəbl/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "易变的", "examples": [] },
      { "pos": "n.", "zh": "变量", "examples": [] }
    ]
  },
  {
    "id": "court", "word": "court", "phonetic": "/kɔːt/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "法院，法庭；庭院", "examples": [] }
    ]
  },
  {
    "id": "idea", "word": "idea", "phonetic": "/aɪˈdɪə/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "想法；思想；意见", "examples": [] }
    ]
  },
  {
    "id": "young", "word": "young", "phonetic": "/jʌŋ/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "年轻的", "examples": [] },
      { "pos": "n.", "zh": "青年们", "examples": [] }
    ]
  },
  {
    "id": "lend", "word": "lend", "phonetic": "/lend/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "把…借给，贷（款）", "examples": [] }
    ]
  },
  {
    "id": "commander", "word": "commander", "phonetic": "/kəˈmɑːndə/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "司令官，指挥员", "examples": [] }
    ]
  },
  {
    "id": "burst", "word": "burst", "phonetic": "/bɜːst/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "使爆裂；爆炸", "examples": [] },
      { "pos": "n.", "zh": "爆炸", "examples": [] }
    ]
  },
  {
    "id": "fireplace", "word": "fireplace", "phonetic": "/ˈfaɪərpleɪs/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "壁炉", "examples": [] }
    ]
  },
  {
    "id": "reduction", "word": "reduction", "phonetic": "/rɪˈdʌkʃən/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "减少，减小，缩减", "examples": [] }
    ]
  },
  {
    "id": "excessive", "word": "excessive", "phonetic": "/ɪkˈsesɪv/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "过多的，极度的", "examples": [] }
    ]
  },
  {
    "id": "pedestrian", "word": "pedestrian", "phonetic": "/pəˈdestriən/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "行人，步行者", "examples": [] },
      { "pos": "adj.", "zh": "行人的；平淡的", "examples": [] }
    ]
  },
  {
    "id": "flourish", "word": "flourish", "phonetic": "/ˈflʌrɪʃ/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "繁荣，茂盛，兴旺", "examples": [] }
    ]
  },
  {
    "id": "neat", "word": "neat", "phonetic": "/niːt/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "整洁的；熟练的", "examples": [] }
    ]
  },
  {
    "id": "merit", "word": "merit", "phonetic": "/ˈmerɪt/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "长处，优点；功过", "examples": [] }
    ]
  },
  {
    "id": "organize", "word": "organize", "phonetic": "/ˈɔːɡənaɪz/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "组织，编组", "examples": [] }
    ]
  },
  {
    "id": "mother", "word": "mother", "phonetic": "/ˈmʌðə/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "母亲，妈妈", "examples": [] }
    ]
  },
  {
    "id": "thread", "word": "thread", "phonetic": "/θred/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "线；丝；螺纹；头绪", "examples": [] }
    ]
  },
  {
    "id": "stem", "word": "stem", "phonetic": "/stem/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "茎，（树）干", "examples": [] },
      { "pos": "v.", "zh": "起源", "examples": [] }
    ]
  },
  {
    "id": "laugh", "word": "laugh", "phonetic": "/lɑːf/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "笑，发笑", "examples": [] },
      { "pos": "n.", "zh": "笑", "examples": [] }
    ]
  },
  {
    "id": "enlarge", "word": "enlarge", "phonetic": "/ɪnˈlɑːdʒ/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "扩大，扩展；放大", "examples": [] }
    ]
  },
  {
    "id": "better", "word": "better", "phonetic": "/ˈbetə/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "较好的", "examples": [] },
      { "pos": "adv.", "zh": "更好地", "examples": [] }
    ]
  },
  {
    "id": "rainbow", "word": "rainbow", "phonetic": "/ˈreɪnbəʊ/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "虹，彩虹", "examples": [] }
    ]
  },
  {
    "id": "harden", "word": "harden", "phonetic": "/ˈhɑːdn/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "使变硬；变硬", "examples": [] }
    ]
  },
  {
    "id": "gun", "word": "gun", "phonetic": "/ɡʌn/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "枪，炮，手枪", "examples": [] }
    ]
  },
  {
    "id": "computer", "word": "computer", "phonetic": "/kəmˈpjuːtə/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "计算机，电脑", "examples": [] }
    ]
  },
  {
    "id": "new", "word": "new", "phonetic": "/njuː/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "新的；新近出现的", "examples": [] }
    ]
  },
  {
    "id": "argue", "word": "argue", "phonetic": "/ˈɑːɡjuː/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "争论，争辩，辩论", "examples": [] }
    ]
  },
  {
    "id": "sustainable", "word": "sustainable", "phonetic": "/səˈsteɪnəbl/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "可持续的", "examples": [] }
    ]
  },
  {
    "id": "awe", "word": "awe", "phonetic": "/ɔː/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "敬畏", "examples": [] },
      { "pos": "v.", "zh": "使敬畏", "examples": [] }
    ]
  },
  {
    "id": "respective", "word": "respective", "phonetic": "/rɪsˈpektɪv/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "各自的，各个的", "examples": [] }
    ]
  },
  {
    "id": "auditorium", "word": "auditorium", "phonetic": "/ˌɔːdɪˈtɔːriəm/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "礼堂；观众席", "examples": [] }
    ]
  },
  {
    "id": "beef", "word": "beef", "phonetic": "/biːf/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "牛肉；菜牛", "examples": [] }
    ]
  },
  {
    "id": "courtyard", "word": "courtyard", "phonetic": "/ˈkɔːrtjɑːrd/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "庭院，院子", "examples": [] }
    ]
  },
  {
    "id": "combination", "word": "combination", "phonetic": "/ˌkɒmbɪˈneɪʃən/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "结合，联合；化合", "examples": [] }
    ]
  },
  {
    "id": "stale", "word": "stale", "phonetic": "/steɪl/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "陈腐的；不新鲜的", "examples": [] }
    ]
  },
  {
    "id": "voice", "word": "voice", "phonetic": "/vɔɪs/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "说话声；意见；语态", "examples": [] }
    ]
  },
  {
    "id": "quantity", "word": "quantity", "phonetic": "/ˈkwɒntɪti/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "量，数量，分量", "examples": [] }
    ]
  },
  {
    "id": "and", "word": "and", "phonetic": "/ænd/", "unit": 19,
    "senses": [
      { "pos": "conj.", "zh": "和，又，并，则", "examples": [] }
    ]
  },
  {
    "id": "November", "word": "November", "phonetic": "/nəʊˈvembə/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "十一月", "examples": [] }
    ]
  },
  {
    "id": "beast", "word": "beast", "phonetic": "/biːst/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "兽，野兽；牲畜", "examples": [] }
    ]
  },
  {
    "id": "respectively", "word": "respectively", "phonetic": "/rɪˈspektɪvli/", "unit": 19,
    "senses": [
      { "pos": "adv.", "zh": "各自地，分别地", "examples": [] }
    ]
  },
  {
    "id": "fortunate", "word": "fortunate", "phonetic": "/ˈfɔːtʃənɪt/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "幸运的，侥幸的", "examples": [] }
    ]
  },
  {
    "id": "conclusive", "word": "conclusive", "phonetic": "/kənˈkluːsɪv/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "决定性的，令人确信的", "examples": [] }
    ]
  },
  {
    "id": "of", "word": "of", "phonetic": "/əv/", "unit": 19,
    "senses": [
      { "pos": "prep.", "zh": "…的；由于", "examples": [] }
    ]
  },
  {
    "id": "population", "word": "population", "phonetic": "/ˌpɒpjʊˈleɪʃən/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "人口；全体居民", "examples": [] }
    ]
  },
  {
    "id": "grin", "word": "grin", "phonetic": "/ɡrɪn/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "咧嘴笑", "examples": [] },
      { "pos": "n.", "zh": "咧嘴的笑", "examples": [] }
    ]
  },
  {
    "id": "being", "word": "being", "phonetic": "/ˈbiːɪŋ/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "存在；生物；生命", "examples": [] }
    ]
  },
  {
    "id": "future", "word": "future", "phonetic": "/ˈfjuːtʃə/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "将来，未来；前途", "examples": [] }
    ]
  },
  {
    "id": "landlord", "word": "landlord", "phonetic": "/ˈlændlɔːd/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "地主；房东，店主", "examples": [] }
    ]
  },
  {
    "id": "learn", "word": "learn", "phonetic": "/lɜːn/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "学，学习", "examples": [] }
    ]
  },
  {
    "id": "comedy", "word": "comedy", "phonetic": "/ˈkɑːmədi/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "喜剧", "examples": [] }
    ]
  },
  {
    "id": "note", "word": "note", "phonetic": "/nəʊt/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "笔记；便条；注释；纸币", "examples": [] }
    ]
  },
  {
    "id": "aware", "word": "aware", "phonetic": "/əˈweə/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "知道的，意识到的", "examples": [] }
    ]
  },
  {
    "id": "emperor", "word": "emperor", "phonetic": "/ˈempərə/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "皇帝", "examples": [] }
    ]
  },
  {
    "id": "hello", "word": "hello", "phonetic": "/həˈləʊ/", "unit": 19,
    "senses": [
      { "pos": "int.", "zh": "喂，你好", "examples": [] }
    ]
  },
  {
    "id": "waterproof", "word": "waterproof", "phonetic": "/ˈwɔːtəpruːf/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "不透水的，防水的", "examples": [] }
    ]
  },
  {
    "id": "whose", "word": "whose", "phonetic": "/huːz/", "unit": 19,
    "senses": [
      { "pos": "pron.", "zh": "谁的；哪个人的", "examples": [] }
    ]
  },
  {
    "id": "summary", "word": "summary", "phonetic": "/ˈsʌməri/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "摘要，概要，一览", "examples": [] }
    ]
  },
  {
    "id": "passionate", "word": "passionate", "phonetic": "/ˈpæʃənət/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "热情的，充满激情的", "examples": [] }
    ]
  },
  {
    "id": "however", "word": "however", "phonetic": "/haʊˈevə/", "unit": 19,
    "senses": [
      { "pos": "adv.", "zh": "然而；不管怎样", "examples": [] }
    ]
  },
  {
    "id": "inquiry", "word": "inquiry", "phonetic": "/ɪnˈkwaɪəri/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "询问，打听；调查", "examples": [] }
    ]
  },
  {
    "id": "barely", "word": "barely", "phonetic": "/ˈberli/", "unit": 19,
    "senses": [
      { "pos": "adv.", "zh": "勉强，仅仅；几乎不", "examples": [] }
    ]
  },
  {
    "id": "container", "word": "container", "phonetic": "/kənˈteɪnə/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "容器；集装箱", "examples": [] }
    ]
  },
  {
    "id": "snake", "word": "snake", "phonetic": "/sneɪk/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "蛇", "examples": [] }
    ]
  },
  {
    "id": "suitcase", "word": "suitcase", "phonetic": "/ˈsuːtkeɪs/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "手提箱，行李箱", "examples": [] }
    ]
  },
  {
    "id": "nobody", "word": "nobody", "phonetic": "/ˈnəʊbədi/", "unit": 19,
    "senses": [
      { "pos": "pron.", "zh": "谁也不；无人", "examples": [] }
    ]
  },
  {
    "id": "handy", "word": "handy", "phonetic": "/ˈhændi/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "手边的；便于使用的", "examples": [] }
    ]
  },
  {
    "id": "union", "word": "union", "phonetic": "/ˈjuːnjən/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "联合；团结；协会", "examples": [] }
    ]
  },
  {
    "id": "spit", "word": "spit", "phonetic": "/spɪt/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "吐；吐唾沫", "examples": [] }
    ]
  },
  {
    "id": "identical", "word": "identical", "phonetic": "/aɪˈdentɪkəl/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "完全相同的；同一的", "examples": [] }
    ]
  },
  {
    "id": "bat", "word": "bat", "phonetic": "/bæt/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "球拍；短棍；蝙蝠", "examples": [] }
    ]
  },
  {
    "id": "undo", "word": "undo", "phonetic": "/ˌʌnˈduː/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "解开，打开；取消", "examples": [] }
    ]
  },
  {
    "id": "periodical", "word": "periodical", "phonetic": "/ˌpɪriˈɑːdɪkl/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "期刊", "examples": [] },
      { "pos": "adj.", "zh": "定期的，周期的", "examples": [] }
    ]
  },
  {
    "id": "hers", "word": "hers", "phonetic": "/hɜːz/", "unit": 19,
    "senses": [
      { "pos": "pron.", "zh": "她的（所有物）", "examples": [] }
    ]
  },
  {
    "id": "shortly", "word": "shortly", "phonetic": "/ˈʃɔːtli/", "unit": 19,
    "senses": [
      { "pos": "adv.", "zh": "立刻；简短地", "examples": [] }
    ]
  },
  {
    "id": "nuisance", "word": "nuisance", "phonetic": "/ˈnjuːsns/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "讨厌的东西", "examples": [] }
    ]
  },
  {
    "id": "supermarket", "word": "supermarket", "phonetic": "/ˈsjuːpəˌmɑːkɪt/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "超级市场", "examples": [] }
    ]
  },
  {
    "id": "suck", "word": "suck", "phonetic": "/sʌk/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "吸，吮，啜；吸收", "examples": [] }
    ]
  },
  {
    "id": "transmit", "word": "transmit", "phonetic": "/trænzˈmɪt/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "传送，传达；发射", "examples": [] }
    ]
  },
  {
    "id": "raw", "word": "raw", "phonetic": "/rɔː/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "未煮过的；未加工的", "examples": [] }
    ]
  },
  {
    "id": "decent", "word": "decent", "phonetic": "/ˈdiːsnt/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "正派的；体面的", "examples": [] }
    ]
  },
  {
    "id": "dismiss", "word": "dismiss", "phonetic": "/dɪsˈmɪs/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "不再考虑；解雇", "examples": [] }
    ]
  },
  {
    "id": "dominate", "word": "dominate", "phonetic": "/ˈdɑːmɪneɪt/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "支配，控制；占主要地位", "examples": [] }
    ]
  },
  {
    "id": "cellar", "word": "cellar", "phonetic": "/ˈselə/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "地窖，地下室", "examples": [] }
    ]
  },
  {
    "id": "pity", "word": "pity", "phonetic": "/ˈpɪti/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "怜悯；遗憾", "examples": [] },
      { "pos": "v.", "zh": "同情", "examples": [] }
    ]
  },
  {
    "id": "instruction", "word": "instruction", "phonetic": "/ɪnˈstrʌkʃən/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "命令；教学；教训", "examples": [] }
    ]
  },
  {
    "id": "chapter", "word": "chapter", "phonetic": "/ˈtʃæptə/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "章，回，篇", "examples": [] }
    ]
  },
  {
    "id": "presence", "word": "presence", "phonetic": "/ˈprezns/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "出席，到场；在", "examples": [] }
    ]
  },
  {
    "id": "alphabet", "word": "alphabet", "phonetic": "/ˈælfəbet/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "字母表，字母系统", "examples": [] }
    ]
  },
  {
    "id": "upward", "word": "upward", "phonetic": "/ˈʌpwəd/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "向上的，上升的", "examples": [] }
    ]
  },
  {
    "id": "gram", "word": "gram", "phonetic": "/ɡræm/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "克（重量单位）", "examples": [] }
    ]
  },
  {
    "id": "handle", "word": "handle", "phonetic": "/ˈhændl/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "柄，把手", "examples": [] },
      { "pos": "v.", "zh": "拿，触；处理", "examples": [] }
    ]
  },
  {
    "id": "legislate", "word": "legislate", "phonetic": "/ˈledʒɪsleɪt/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "立法，制定法律", "examples": [] }
    ]
  },
  {
    "id": "threat", "word": "threat", "phonetic": "/θret/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "威胁，恐吓，凶兆", "examples": [] }
    ]
  },
  {
    "id": "manly", "word": "manly", "phonetic": "/ˈmænli/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "男子气概的，果断的", "examples": [] }
    ]
  },
  {
    "id": "shall", "word": "shall", "phonetic": "/ʃæl/", "unit": 19,
    "senses": [
      { "pos": "aux.", "zh": "将要；必须；应", "examples": [] }
    ]
  },
  {
    "id": "lane", "word": "lane", "phonetic": "/leɪn/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "（乡间）小路；跑道", "examples": [] }
    ]
  },
  {
    "id": "movie", "word": "movie", "phonetic": "/ˈmuːvi/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "电影；电影院", "examples": [] }
    ]
  },
  {
    "id": "banana", "word": "banana", "phonetic": "/bəˈnɑːnə/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "香蕉；芭蕉属植物", "examples": [] }
    ]
  },
  {
    "id": "obstacle", "word": "obstacle", "phonetic": "/ˈɒbstəkl/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "障碍，障碍物，妨害", "examples": [] }
    ]
  },
  {
    "id": "translate", "word": "translate", "phonetic": "/trænsˈleɪt/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "翻译，译", "examples": [] }
    ]
  },
  {
    "id": "certainty", "word": "certainty", "phonetic": "/ˈsɜːtənti/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "必然；肯定", "examples": [] }
    ]
  },
  {
    "id": "encourage", "word": "encourage", "phonetic": "/ɪnˈkʌrɪdʒ/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "鼓励，支持，助长", "examples": [] }
    ]
  },
  {
    "id": "universal", "word": "universal", "phonetic": "/ˌjuːnɪˈvɜːsəl/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "宇宙的；普遍的", "examples": [] }
    ]
  },
  {
    "id": "expansion", "word": "expansion", "phonetic": "/ɪksˈpænʃən/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "扩大，扩充；扩张", "examples": [] }
    ]
  },
  {
    "id": "material", "word": "material", "phonetic": "/məˈtɪəriəl/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "材料；素材", "examples": [] },
      { "pos": "adj.", "zh": "物质的", "examples": [] }
    ]
  },
  {
    "id": "proclamation", "word": "proclamation", "phonetic": "/ˌprɑːkləˈmeɪʃn/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "公告，宣言；宣布", "examples": [] }
    ]
  },
  {
    "id": "thank", "word": "thank", "phonetic": "/θæŋk/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "谢谢，感谢", "examples": [] },
      { "pos": "n.", "zh": "感谢", "examples": [] }
    ]
  },
  {
    "id": "sympathize", "word": "sympathize", "phonetic": "/ˈsɪmpəθaɪz/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "同情，同感，共鸣", "examples": [] }
    ]
  },
  {
    "id": "humble", "word": "humble", "phonetic": "/ˈhʌmbl/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "谦逊的；地位低下的", "examples": [] }
    ]
  },
  {
    "id": "deceptive", "word": "deceptive", "phonetic": "/dɪˈseptɪv/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "欺骗性的，误导的", "examples": [] }
    ]
  },
  {
    "id": "sign", "word": "sign", "phonetic": "/saɪn/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "符号；招牌；签名", "examples": [] }
    ]
  },
  {
    "id": "get", "word": "get", "phonetic": "/ɡet/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "得到；变得，成为；到达", "examples": [] }
    ]
  },
  {
    "id": "wreck", "word": "wreck", "phonetic": "/rek/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "失事；残骸", "examples": [] },
      { "pos": "v.", "zh": "破坏", "examples": [] }
    ]
  },
  {
    "id": "volcano", "word": "volcano", "phonetic": "/vɒlˈkeɪnəʊ/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "火山", "examples": [] }
    ]
  },
  {
    "id": "twice", "word": "twice", "phonetic": "/twaɪs/", "unit": 19,
    "senses": [
      { "pos": "adv.", "zh": "两次，两倍", "examples": [] }
    ]
  },
  {
    "id": "country", "word": "country", "phonetic": "/ˈkʌntri/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "国家，国土；农村", "examples": [] }
    ]
  },
  {
    "id": "use", "word": "use", "phonetic": "v. /juːz/；n. /juːs/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "用；耗费", "examples": [] },
      { "pos": "n.", "zh": "用，用途", "examples": [] }
    ]
  },
  {
    "id": "banknote", "word": "banknote", "phonetic": "/ˈbæŋknoʊt/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "钞票，纸币", "examples": [] }
    ]
  },
  {
    "id": "purpose", "word": "purpose", "phonetic": "/ˈpɜːpəs/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "目的；意图；效果", "examples": [] }
    ]
  },
  {
    "id": "poison", "word": "poison", "phonetic": "/ˈpɔɪzn/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "毒，毒药", "examples": [] },
      { "pos": "v.", "zh": "毒害", "examples": [] }
    ]
  },
  {
    "id": "gym", "word": "gym", "phonetic": "/dʒɪm/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "体育馆，健身房", "examples": [] }
    ]
  },
  {
    "id": "lie", "word": "lie", "phonetic": "/laɪ/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "躺，平放；位于", "examples": [] },
      { "pos": "v.", "zh": "说谎，欺骗", "examples": [] },
      { "pos": "n.", "zh": "谎话", "examples": [] }
    ]
  },
  {
    "id": "virtue", "word": "virtue", "phonetic": "/ˈvɜːtjuː/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "善；美德；优点", "examples": [] }
    ]
  },
  {
    "id": "pool", "word": "pool", "phonetic": "/puːl/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "水塘，游泳池，水池", "examples": [] },
      { "pos": "n.", "zh": "共用物", "examples": [] },
      { "pos": "v.", "zh": "共有，集中", "examples": [] }
    ]
  },
  {
    "id": "busy", "word": "busy", "phonetic": "/ˈbɪzi/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "忙的，繁忙的", "examples": [] }
    ]
  },
  {
    "id": "instrument", "word": "instrument", "phonetic": "/ˈɪnstrʊmənt/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "仪器；工具；乐器", "examples": [] }
    ]
  },
  {
    "id": "guest", "word": "guest", "phonetic": "/ɡest/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "客人，宾客；旅客", "examples": [] }
    ]
  },
  {
    "id": "scenery", "word": "scenery", "phonetic": "/ˈsiːnəri/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "舞台布景；风景", "examples": [] }
    ]
  },
  {
    "id": "grow", "word": "grow", "phonetic": "/ɡrəʊ/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "生长；变得；增长；种植", "examples": [] }
    ]
  },
  {
    "id": "lawn", "word": "lawn", "phonetic": "/lɔːn/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "草地，草坪，草场", "examples": [] }
    ]
  },
  {
    "id": "calorie", "word": "calorie", "phonetic": "/ˈkæləri/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "卡路里（热量单位）", "examples": [] }
    ]
  },
  {
    "id": "acre", "word": "acre", "phonetic": "/ˈeɪkə/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "英亩（约 6.07 亩）", "examples": [] }
    ]
  },
  {
    "id": "homely", "word": "homely", "phonetic": "/ˈhoʊmli/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "家常的，朴素的；（美）相貌平平的", "examples": [] }
    ]
  },
  {
    "id": "refrigerator", "word": "refrigerator", "phonetic": "/rɪˈfrɪdʒəreɪtə/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "冰箱，冷藏库", "examples": [] }
    ]
  },
  {
    "id": "masterpiece", "word": "masterpiece", "phonetic": "/ˈmɑːstəpiːs/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "杰作，名著", "examples": [] }
    ]
  },
  {
    "id": "pave", "word": "pave", "phonetic": "/peɪv/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "铺，筑（路等）", "examples": [] }
    ]
  },
  {
    "id": "farm", "word": "farm", "phonetic": "/fɑːm/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "农场，农庄；饲养场", "examples": [] }
    ]
  },
  {
    "id": "dispatch", "word": "dispatch", "phonetic": "/dɪˈspætʃ/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "派遣；发送", "examples": [] },
      { "pos": "n.", "zh": "派遣；急件", "examples": [] }
    ]
  },
  {
    "id": "contribute", "word": "contribute", "phonetic": "/kənˈtrɪbjuːt/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "捐献，捐助；投稿", "examples": [] }
    ]
  },
  {
    "id": "toy", "word": "toy", "phonetic": "/tɔɪ/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "玩具，玩物", "examples": [] }
    ]
  },
  {
    "id": "slide", "word": "slide", "phonetic": "/slaɪd/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "滑；使滑动", "examples": [] },
      { "pos": "n.", "zh": "滑", "examples": [] }
    ]
  },
  {
    "id": "registration", "word": "registration", "phonetic": "/ˌredʒɪˈstreɪʃn/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "登记，注册；挂号", "examples": [] }
    ]
  },
  {
    "id": "vigor", "word": "vigor", "phonetic": "/ˈvɪɡər/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "活力，精力", "examples": [] }
    ]
  },
  {
    "id": "ignore", "word": "ignore", "phonetic": "/ɪɡˈnɔː/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "不顾，不理，忽视", "examples": [] }
    ]
  },
  {
    "id": "main", "word": "main", "phonetic": "/meɪn/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "主要的，最重要的", "examples": [] }
    ]
  },
  {
    "id": "compare", "word": "compare", "phonetic": "/kəmˈpeə/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "比较，对照；比作", "examples": [] }
    ]
  },
  {
    "id": "mountain", "word": "mountain", "phonetic": "/ˈmaʊntɪn/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "山，山岳；山脉", "examples": [] }
    ]
  },
  {
    "id": "eat", "word": "eat", "phonetic": "/iːt/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "吃，喝；吃饭", "examples": [] }
    ]
  },
  {
    "id": "champion", "word": "champion", "phonetic": "/ˈtʃæmpiən/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "冠军，得胜者", "examples": [] }
    ]
  },
  {
    "id": "price", "word": "price", "phonetic": "/praɪs/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "价格，价钱；代价", "examples": [] }
    ]
  },
  {
    "id": "sharpen", "word": "sharpen", "phonetic": "/ˈʃɑːpən/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "削尖，使敏锐", "examples": [] }
    ]
  },
  {
    "id": "advertisement", "word": "advertisement", "phonetic": "/ədˈvɜːtɪsmənt/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "广告；公告；登广告", "examples": [] }
    ]
  },
  {
    "id": "routine", "word": "routine", "phonetic": "/ruːˈtiːn/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "例行公事", "examples": [] },
      { "pos": "adj.", "zh": "日常的", "examples": [] }
    ]
  },
  {
    "id": "refer", "word": "refer", "phonetic": "/rɪˈfɜː/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "使求助于；谈到", "examples": [] }
    ]
  },
  {
    "id": "elect", "word": "elect", "phonetic": "/ɪˈlekt/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "选举，推选；选择", "examples": [] }
    ]
  },
  {
    "id": "nervous", "word": "nervous", "phonetic": "/ˈnɜːvəs/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "紧张的；神经的；易激动的", "examples": [] }
    ]
  },
  {
    "id": "restriction", "word": "restriction", "phonetic": "/rɪsˈtrɪkʃən/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "限制，限定，约束", "examples": [] }
    ]
  },
  {
    "id": "reunion", "word": "reunion", "phonetic": "/riːˈjuːniən/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "团聚，聚会；重聚", "examples": [] }
    ]
  },
  {
    "id": "sex", "word": "sex", "phonetic": "/seks/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "性别，性", "examples": [] }
    ]
  },
  {
    "id": "execute", "word": "execute", "phonetic": "/ˈeksɪkjuːt/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "将…处死；实施", "examples": [] }
    ]
  },
  {
    "id": "sunrise", "word": "sunrise", "phonetic": "/ˈsʌnraɪz/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "日出（时分）", "examples": [] }
    ]
  },
  {
    "id": "large", "word": "large", "phonetic": "/lɑːdʒ/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "大的；巨大的（5 个字母）", "examples": [] }
    ]
  },
  {
    "id": "impact", "word": "impact", "phonetic": "/ˈɪmpækt/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "影响，作用；冲击", "examples": [] }
    ]
  },
  {
    "id": "dramatic", "word": "dramatic", "phonetic": "/drəˈmætɪk/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "引人注目的，戏剧的", "examples": [] }
    ]
  },
  {
    "id": "relevance", "word": "relevance", "phonetic": "/ˈreləvəns/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "相关性，关联", "examples": [] }
    ]
  },
  {
    "id": "throughout", "word": "throughout", "phonetic": "/θruːˈaʊt/", "unit": 19,
    "senses": [
      { "pos": "prep.", "zh": "遍及", "examples": [] },
      { "pos": "adv.", "zh": "到处", "examples": [] }
    ]
  },
  {
    "id": "there", "word": "there", "phonetic": "/ðeə/", "unit": 19,
    "senses": [
      { "pos": "adv.", "zh": "在那里；在那点上", "examples": [] }
    ]
  },
  {
    "id": "stain", "word": "stain", "phonetic": "/steɪn/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "沾污；给…着色", "examples": [] }
    ]
  },
  {
    "id": "diagnose", "word": "diagnose", "phonetic": "/ˌdaɪəɡˈnoʊs/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "诊断，判断", "examples": [] }
    ]
  },
  {
    "id": "clone", "word": "clone", "phonetic": "/kloʊn/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "克隆，复制品", "examples": [] },
      { "pos": "v.", "zh": "克隆", "examples": [] }
    ]
  },
  {
    "id": "practical", "word": "practical", "phonetic": "/ˈpræktɪkəl/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "实践的；实用的", "examples": [] }
    ]
  },
  {
    "id": "lose", "word": "lose", "phonetic": "/luːz/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "失去；迷失；输掉", "examples": [] }
    ]
  },
  {
    "id": "advise", "word": "advise", "phonetic": "/ədˈvaɪz/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "劝告；建议；通知", "examples": [] }
    ]
  },
  {
    "id": "imaginary", "word": "imaginary", "phonetic": "/ɪˈmædʒɪnəri/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "想象中的，假想的", "examples": [] }
    ]
  },
  {
    "id": "nap", "word": "nap", "phonetic": "/næp/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "小睡，打盹，瞌睡", "examples": [] }
    ]
  },
  {
    "id": "gadget", "word": "gadget", "phonetic": "/ˈɡædʒɪt/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "小器具，小装置", "examples": [] }
    ]
  },
  {
    "id": "arbitrary", "word": "arbitrary", "phonetic": "/ˈɑːbɪtrəri/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "随心所欲的；专断的", "examples": [] }
    ]
  },
  {
    "id": "dropout", "word": "dropout", "phonetic": "/ˈdrɑːpaʊt/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "辍学者，退学学生", "examples": [] }
    ]
  },
  {
    "id": "hack", "word": "hack", "phonetic": "/hæk/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "非法侵入（电脑）；砍，劈", "examples": [] }
    ]
  },
  {
    "id": "comparative", "word": "comparative", "phonetic": "/kəmˈpærətɪv/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "比较的，相对的", "examples": [] }
    ]
  },
  {
    "id": "skinny", "word": "skinny", "phonetic": "/ˈskɪni/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "极瘦的，皮包骨的", "examples": [] }
    ]
  },
  {
    "id": "splendid", "word": "splendid", "phonetic": "/ˈsplendɪd/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "壮丽的；显著的", "examples": [] }
    ]
  },
  {
    "id": "never", "word": "never", "phonetic": "/ˈnevə/", "unit": 19,
    "senses": [
      { "pos": "adv.", "zh": "永不，决不；不", "examples": [] }
    ]
  },
  {
    "id": "sleep", "word": "sleep", "phonetic": "/sliːp/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "睡眠", "examples": [] },
      { "pos": "v.", "zh": "睡", "examples": [] }
    ]
  },
  {
    "id": "occasion", "word": "occasion", "phonetic": "/əˈkeɪʒən/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "场合，时刻；时机", "examples": [] }
    ]
  },
  {
    "id": "sincere", "word": "sincere", "phonetic": "/sɪnˈsɪə/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "真诚的；真挚的", "examples": [] }
    ]
  },
  {
    "id": "black", "word": "black", "phonetic": "/blæk/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "黑色的；黑暗的", "examples": [] }
    ]
  },
  {
    "id": "already", "word": "already", "phonetic": "/ɔːlˈredi/", "unit": 19,
    "senses": [
      { "pos": "adv.", "zh": "早已，已经", "examples": [] }
    ]
  },
  {
    "id": "five", "word": "five", "phonetic": "/faɪv/", "unit": 19,
    "senses": [
      { "pos": "num.", "zh": "五，五个，第五", "examples": [] }
    ]
  },
  {
    "id": "hen", "word": "hen", "phonetic": "/hen/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "母鸡，雌禽", "examples": [] }
    ]
  },
  {
    "id": "clear-cut", "word": "clear-cut", "phonetic": "/ˌklɪr ˈkʌt/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "明确的，清晰的", "examples": [] }
    ]
  },
  {
    "id": "compromise", "word": "compromise", "phonetic": "/ˈkɒmprəmaɪz/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "妥协，和解", "examples": [] }
    ]
  },
  {
    "id": "Christian", "word": "Christian", "phonetic": "/ˈkrɪstjən/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "基督教徒；信徒", "examples": [] }
    ]
  },
  {
    "id": "provoke", "word": "provoke", "phonetic": "/prəˈvoʊk/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "激起，引起；激怒", "examples": [] }
    ]
  },
  {
    "id": "latter", "word": "latter", "phonetic": "/ˈlætə/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "（两者中）后者的", "examples": [] }
    ]
  },
  {
    "id": "besides", "word": "besides", "phonetic": "/bɪˈsaɪdz/", "unit": 19,
    "senses": [
      { "pos": "adv.", "zh": "而且", "examples": [] },
      { "pos": "prep.", "zh": "除…之外", "examples": [] }
    ]
  },
  {
    "id": "royal", "word": "royal", "phonetic": "/ˈrɔɪəl/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "王的；皇家的", "examples": [] }
    ]
  },
  {
    "id": "show", "word": "show", "phonetic": "/ʃəʊ/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "给…看；表明", "examples": [] },
      { "pos": "n.", "zh": "演出，展览", "examples": [] }
    ]
  },
  {
    "id": "none", "word": "none", "phonetic": "/nʌn/", "unit": 19,
    "senses": [
      { "pos": "pron.", "zh": "没有人", "examples": [] },
      { "pos": "adv.", "zh": "毫不", "examples": [] }
    ]
  },
  {
    "id": "tiger", "word": "tiger", "phonetic": "/ˈtaɪɡə/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "虎", "examples": [] }
    ]
  },
  {
    "id": "meat", "word": "meat", "phonetic": "/miːt/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "肉", "examples": [] }
    ]
  },
  {
    "id": "seven", "word": "seven", "phonetic": "/ˈsevən/", "unit": 19,
    "senses": [
      { "pos": "num.", "zh": "七，七个（人或物）", "examples": [] }
    ]
  },
  {
    "id": "organism", "word": "organism", "phonetic": "/ˈɔːɡənɪzəm/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "生物体；有机体", "examples": [] }
    ]
  },
  {
    "id": "thoughtful", "word": "thoughtful", "phonetic": "/ˈθɔːtfʊl/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "沉思的；体贴的", "examples": [] }
    ]
  },
  {
    "id": "emergency", "word": "emergency", "phonetic": "/ɪˈmɜːdʒnsi/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "紧急情况，突然事件", "examples": [] }
    ]
  },
  // ==================== List 20 ====================
  {
    "id": "telescope", "word": "telescope", "phonetic": "/ˈtelɪskəʊp/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "望远镜", "examples": [] }
    ]
  },
  {
    "id": "following", "word": "following", "phonetic": "/ˈfɒləʊɪŋ/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "接着的；下列的", "examples": [] }
    ]
  },
  {
    "id": "school", "word": "school", "phonetic": "/skuːl/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "学校；学院；学派", "examples": [] }
    ]
  },
  {
    "id": "ample", "word": "ample", "phonetic": "/ˈæmpl/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "充足的，足够的", "examples": [] }
    ]
  },
  {
    "id": "heroic", "word": "heroic", "phonetic": "/hɪˈrəʊɪk/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "英雄的；英勇的", "examples": [] }
    ]
  },
  {
    "id": "bow", "word": "bow", "phonetic": "n. /bəʊ/；v. /baʊ/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "弓；蝴蝶结", "examples": [] },
      { "pos": "v.", "zh": "鞠躬", "examples": [] }
    ]
  },
  {
    "id": "recovery", "word": "recovery", "phonetic": "/rɪˈkʌvəri/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "重获；痊愈，恢复", "examples": [] }
    ]
  },
  {
    "id": "church", "word": "church", "phonetic": "/tʃɜːtʃ/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "教堂，礼拜堂；教会", "examples": [] }
    ]
  },
  {
    "id": "whichever", "word": "whichever", "phonetic": "/wɪtʃˈevə/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "无论哪个，无论哪些", "examples": [] }
    ]
  },
  {
    "id": "flash", "word": "flash", "phonetic": "/flæʃ/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "闪光", "examples": [] },
      { "pos": "v.", "zh": "闪，闪烁", "examples": [] }
    ]
  },
  {
    "id": "independence", "word": "independence", "phonetic": "/ˌɪndɪˈpendəns/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "独立，自主，自立", "examples": [] }
    ]
  },
  {
    "id": "rival", "word": "rival", "phonetic": "/ˈraɪvəl/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "竞争者", "examples": [] },
      { "pos": "adj.", "zh": "竞争的", "examples": [] }
    ]
  },
  {
    "id": "fortune", "word": "fortune", "phonetic": "/ˈfɔːtʃən/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "命运，运气；财产", "examples": [] }
    ]
  },
  {
    "id": "push", "word": "push", "phonetic": "/pʊʃ/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "推，逼迫", "examples": [] }
    ]
  },
  {
    "id": "face", "word": "face", "phonetic": "/feɪs/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "脸；表面；外表", "examples": [] }
    ]
  },
  {
    "id": "disable", "word": "disable", "phonetic": "/dɪsˈeɪbl/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "使无能，使伤残", "examples": [] }
    ]
  },
  {
    "id": "coal", "word": "coal", "phonetic": "/kəʊl/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "煤，煤块", "examples": [] }
    ]
  },
  {
    "id": "jeans", "word": "jeans", "phonetic": "/dʒiːnz/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "牛仔裤", "examples": [] }
    ]
  },
  {
    "id": "principle", "word": "principle", "phonetic": "/ˈprɪnsəpl/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "原则，原理；主义", "examples": [] }
    ]
  },
  {
    "id": "district", "word": "district", "phonetic": "/ˈdɪstrɪkt/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "区；地区，区域", "examples": [] }
    ]
  },
  {
    "id": "tag", "word": "tag", "phonetic": "/tæɡ/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "附加语；标签", "examples": [] }
    ]
  },
  {
    "id": "grape", "word": "grape", "phonetic": "/ɡreɪp/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "葡萄；葡萄藤", "examples": [] }
    ]
  },
  {
    "id": "gesture", "word": "gesture", "phonetic": "/ˈdʒestʃə/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "姿势，手势；姿态", "examples": [] }
    ]
  },
  {
    "id": "brighten", "word": "brighten", "phonetic": "/ˈbraɪtn/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "使发光；使快活", "examples": [] }
    ]
  },
  {
    "id": "various", "word": "various", "phonetic": "/ˈveəriəs/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "各种各样的，不同的", "examples": [] }
    ]
  },
  {
    "id": "exit", "word": "exit", "phonetic": "/ˈeksɪt/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "出口；退场", "examples": [] },
      { "pos": "v.", "zh": "退出", "examples": [] }
    ]
  },
  {
    "id": "avoid", "word": "avoid", "phonetic": "/əˈvɔɪd/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "避免，躲开；撤消", "examples": [] }
    ]
  },
  {
    "id": "tight", "word": "tight", "phonetic": "/taɪt/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "紧的；紧身的", "examples": [] }
    ]
  },
  {
    "id": "convert", "word": "convert", "phonetic": "/kənˈvɜːt/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "使转变；使改变", "examples": [] }
    ]
  },
  {
    "id": "editor", "word": "editor", "phonetic": "/ˈedɪtə/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "编辑，编者，校订者", "examples": [] }
    ]
  },
  {
    "id": "dynasty", "word": "dynasty", "phonetic": "/ˈdaɪnəsti/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "朝代，王朝", "examples": [] }
    ]
  },
  {
    "id": "tolerable", "word": "tolerable", "phonetic": "/ˈtɑːlərəbl/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "可忍受的；尚好的", "examples": [] }
    ]
  },
  {
    "id": "starve", "word": "starve", "phonetic": "/stɑːv/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "饿死；使饿死", "examples": [] }
    ]
  },
  {
    "id": "overhead", "word": "overhead", "phonetic": "/ˈəʊvəhed/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "在头顶上的；架空的", "examples": [] }
    ]
  },
  {
    "id": "heritage", "word": "heritage", "phonetic": "/ˈherɪtɪdʒ/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "遗产，传统", "examples": [] }
    ]
  },
  {
    "id": "arrive", "word": "arrive", "phonetic": "/əˈraɪv/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "到达；来临；达到", "examples": [] }
    ]
  },
  {
    "id": "later", "word": "later", "phonetic": "/ˈleɪtə/", "unit": 20,
    "senses": [
      { "pos": "adv.", "zh": "后来；过一会儿", "examples": [] }
    ]
  },
  {
    "id": "emphasis", "word": "emphasis", "phonetic": "/ˈemfəsɪs/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "强调，重点，重要性", "examples": [] }
    ]
  },
  {
    "id": "expose", "word": "expose", "phonetic": "/ɪksˈpəʊz/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "使暴露；揭露", "examples": [] }
    ]
  },
  {
    "id": "reaction", "word": "reaction", "phonetic": "/riˈækʃən/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "反应；反作用", "examples": [] }
    ]
  },
  {
    "id": "stimulus", "word": "stimulus", "phonetic": "/ˈstɪmjələs/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "刺激，激励，促进因素", "examples": [] }
    ]
  },
  {
    "id": "pronunciation", "word": "pronunciation", "phonetic": "/prəˌnʌnsɪˈeɪʃən/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "发音（法）", "examples": [] }
    ]
  },
  {
    "id": "bowel", "word": "bowel", "phonetic": "/ˈbaʊəl/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "肠；内部深处", "examples": [] }
    ]
  },
  {
    "id": "concert", "word": "concert", "phonetic": "/ˈkɒnsət/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "音乐会，演奏会", "examples": [] }
    ]
  },
  {
    "id": "chemist", "word": "chemist", "phonetic": "/ˈkemɪst/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "化学家；药剂师", "examples": [] }
    ]
  },
  {
    "id": "virtual", "word": "virtual", "phonetic": "/ˈvɜːrtʃuəl/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "虚拟的；实质上的，事实上的", "examples": [] }
    ]
  },
  {
    "id": "textbook", "word": "textbook", "phonetic": "/ˈtekstbʊk/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "课本，教科书", "examples": [] }
    ]
  },
  {
    "id": "extinguish", "word": "extinguish", "phonetic": "/ɪkˈstɪŋɡwɪʃ/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "熄灭，扑灭；使破灭", "examples": [] }
    ]
  },
  {
    "id": "wisdom", "word": "wisdom", "phonetic": "/ˈwɪzdəm/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "智慧，才智；名言", "examples": [] }
    ]
  },
  {
    "id": "observation", "word": "observation", "phonetic": "/ˌəbzɜːˈveɪʃən/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "注意；观察（力）", "examples": [] }
    ]
  },
  {
    "id": "radio", "word": "radio", "phonetic": "/ˈreɪdiəʊ/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "无线电；收音机", "examples": [] }
    ]
  },
  {
    "id": "well", "word": "well", "phonetic": "/wel/", "unit": 20,
    "senses": [
      { "pos": "adv.", "zh": "好；完全地", "examples": [] },
      { "pos": "n.", "zh": "井", "examples": [] },
      { "pos": "int.", "zh": "好吧；嘿", "examples": [] }
    ]
  },
  {
    "id": "march", "word": "march", "phonetic": "/mɑːtʃ/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "行军；游行示威", "examples": [] },
      { "pos": "n.", "zh": "（首字母大写）三月", "examples": [] }
    ]
  },
  {
    "id": "page", "word": "page", "phonetic": "/peɪdʒ/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "页", "examples": [] }
    ]
  },
  {
    "id": "dry", "word": "dry", "phonetic": "/draɪ/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "干的，干燥的", "examples": [] }
    ]
  },
  {
    "id": "obvious", "word": "obvious", "phonetic": "/ˈɒbviəs/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "明显的，显而易见的", "examples": [] }
    ]
  },
  {
    "id": "promising", "word": "promising", "phonetic": "/ˈprɒmɪsɪŋ/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "有希望的；有前途的", "examples": [] }
    ]
  },
  {
    "id": "position", "word": "position", "phonetic": "/pəˈzɪʃən/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "位置；职位；姿势", "examples": [] }
    ]
  },
  {
    "id": "beat", "word": "beat", "phonetic": "/biːt/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "打，敲；打败", "examples": [] }
    ]
  },
  {
    "id": "slope", "word": "slope", "phonetic": "/sləʊp/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "倾斜；斜面", "examples": [] },
      { "pos": "v.", "zh": "倾斜", "examples": [] }
    ]
  },
  {
    "id": "transportation", "word": "transportation", "phonetic": "/ˌtrænspɔːˈteɪʃən/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "运输，运送，客运", "examples": [] }
    ]
  },
  {
    "id": "fact", "word": "fact", "phonetic": "/fækt/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "事实；实际，实情", "examples": [] }
    ]
  },
  {
    "id": "bound", "word": "bound", "phonetic": "/baʊnd/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "一定的；有义务的", "examples": [] }
    ]
  },
  {
    "id": "pink", "word": "pink", "phonetic": "/pɪŋk/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "粉红色", "examples": [] },
      { "pos": "adj.", "zh": "粉红色的", "examples": [] }
    ]
  },
  {
    "id": "pond", "word": "pond", "phonetic": "/pɒnd/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "池塘", "examples": [] }
    ]
  },
  {
    "id": "outbreak", "word": "outbreak", "phonetic": "/ˈaʊtbreɪk/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "（战争、疾病的）爆发", "examples": [] }
    ]
  },
  {
    "id": "explicit", "word": "explicit", "phonetic": "/ɪkˈsplɪsɪt/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "明确的，清楚的；直率的", "examples": [] }
    ]
  },
  {
    "id": "welfare", "word": "welfare", "phonetic": "/ˈwelfeə/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "幸福，福利", "examples": [] }
    ]
  },
  {
    "id": "norm", "word": "norm", "phonetic": "/nɔːrm/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "标准，规范；常态", "examples": [] }
    ]
  },
  {
    "id": "graph", "word": "graph", "phonetic": "/ɡrɑːf/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "（曲线）图，图表", "examples": [] }
    ]
  },
  {
    "id": "compact", "word": "compact", "phonetic": "/kəmˈpækt/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "紧凑的；小型的；紧密的", "examples": [] }
    ]
  },
  {
    "id": "ankle", "word": "ankle", "phonetic": "/ˈæŋkl/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "踝，踝节部", "examples": [] }
    ]
  },
  {
    "id": "chemical", "word": "chemical", "phonetic": "/ˈkemɪkəl/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "化学的", "examples": [] },
      { "pos": "n.", "zh": "化学制品", "examples": [] }
    ]
  },
  {
    "id": "explosion", "word": "explosion", "phonetic": "/ɪksˈpləʊʒən/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "爆炸，爆发，炸裂", "examples": [] }
    ]
  },
  {
    "id": "wood", "word": "wood", "phonetic": "/wʊd/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "树林，森林；木头", "examples": [] }
    ]
  },
  {
    "id": "parliament", "word": "parliament", "phonetic": "/ˈpɑːləmənt/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "议会，国会", "examples": [] }
    ]
  },
  {
    "id": "technique", "word": "technique", "phonetic": "/tekˈniːk/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "技术，技巧；技能", "examples": [] }
    ]
  },
  {
    "id": "steam", "word": "steam", "phonetic": "/stiːm/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "蒸汽", "examples": [] },
      { "pos": "v.", "zh": "蒸发；蒸", "examples": [] }
    ]
  },
  {
    "id": "next", "word": "next", "phonetic": "/nekst/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "紧接的；贴近的", "examples": [] }
    ]
  },
  {
    "id": "engineering", "word": "engineering", "phonetic": "/ˌendʒɪˈnɪərɪŋ/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "工程，工程学", "examples": [] }
    ]
  },
  {
    "id": "amaze", "word": "amaze", "phonetic": "/əˈmeɪz/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "使惊奇，使惊愕", "examples": [] }
    ]
  },
  {
    "id": "boot", "word": "boot", "phonetic": "/buːt/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "靴子，长统靴", "examples": [] }
    ]
  },
  {
    "id": "pressure", "word": "pressure", "phonetic": "/ˈpreʃə/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "压力；压力；压，按", "examples": [] }
    ]
  },
  {
    "id": "heir", "word": "heir", "phonetic": "/eə/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "后嗣，继承人", "examples": [] }
    ]
  },
  {
    "id": "return", "word": "return", "phonetic": "/rɪˈtɜːn/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "回来，返回", "examples": [] },
      { "pos": "n.", "zh": "回来，返回", "examples": [] }
    ]
  },
  {
    "id": "accommodate", "word": "accommodate", "phonetic": "/əˈkɒmədeɪt/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "容纳；供应，供给", "examples": [] }
    ]
  },
  {
    "id": "comprise", "word": "comprise", "phonetic": "/kəmˈpraɪz/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "包含，包括；构成", "examples": [] }
    ]
  },
  {
    "id": "entry", "word": "entry", "phonetic": "/ˈentri/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "入口处；登记；进入", "examples": [] }
    ]
  },
  {
    "id": "flock", "word": "flock", "phonetic": "/flɒk/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "羊群，群；大量", "examples": [] }
    ]
  },
  {
    "id": "wall", "word": "wall", "phonetic": "/wɔːl/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "墙，壁，围墙，城墙", "examples": [] }
    ]
  },
  {
    "id": "sure", "word": "sure", "phonetic": "/ʃʊə/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "确信的；确实的", "examples": [] }
    ]
  },
  {
    "id": "fellowship", "word": "fellowship", "phonetic": "/ˈfeloʊʃɪp/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "友谊，伙伴关系；（研究生的）奖学金", "examples": [] }
    ]
  },
  {
    "id": "stone", "word": "stone", "phonetic": "/stəʊn/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "石，石头；宝石", "examples": [] }
    ]
  },
  {
    "id": "excess", "word": "excess", "phonetic": "/ˈekses/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "超越；过量；过度", "examples": [] }
    ]
  },
  {
    "id": "college", "word": "college", "phonetic": "/ˈkɒlɪdʒ/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "学院；大学", "examples": [] }
    ]
  },
  {
    "id": "stream", "word": "stream", "phonetic": "/striːm/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "河；流", "examples": [] },
      { "pos": "v.", "zh": "流", "examples": [] }
    ]
  },
  {
    "id": "angel", "word": "angel", "phonetic": "/ˈeɪndʒəl/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "天使，安琪儿", "examples": [] }
    ]
  },
  {
    "id": "waken", "word": "waken", "phonetic": "/ˈweɪkən/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "醒来；弄醒", "examples": [] }
    ]
  },
  {
    "id": "laughter", "word": "laughter", "phonetic": "/ˈlɑːftə/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "笑，笑声", "examples": [] }
    ]
  },
  {
    "id": "staff", "word": "staff", "phonetic": "/stɑːf/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "工作人员；参谋", "examples": [] }
    ]
  },
  {
    "id": "minor", "word": "minor", "phonetic": "/ˈmaɪnə/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "较小的；较次要的", "examples": [] }
    ]
  },
  {
    "id": "people", "word": "people", "phonetic": "/ˈpiːpl/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "人民，民族；人", "examples": [] }
    ]
  },
  {
    "id": "adopt", "word": "adopt", "phonetic": "/əˈdɑːpt/", "unit": 20,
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
    "id": "doctor", "word": "doctor", "phonetic": "/ˈdɒktə/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "医生，医师；博士", "examples": [] }
    ]
  },
  {
    "id": "beyond", "word": "beyond", "phonetic": "/bɪˈjɒnd/", "unit": 20,
    "senses": [
      { "pos": "prep.", "zh": "在…的那边；超出", "examples": [] }
    ]
  },
  {
    "id": "dog", "word": "dog", "phonetic": "/dɒɡ/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "狗，犬，犬科动物", "examples": [] }
    ]
  },
  {
    "id": "cloth", "word": "cloth", "phonetic": "/klɒθ/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "布；衣料；桌布", "examples": [] }
    ]
  },
  {
    "id": "beach", "word": "beach", "phonetic": "/biːtʃ/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "海滩，湖滩，河滩", "examples": [] }
    ]
  },
  {
    "id": "law", "word": "law", "phonetic": "/lɔː/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "法律，法令；法则", "examples": [] }
    ]
  },
  {
    "id": "pierce", "word": "pierce", "phonetic": "/pɪəs/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "刺穿；穿入", "examples": [] }
    ]
  },
  {
    "id": "ours", "word": "ours", "phonetic": "/ˈaʊəz/", "unit": 20,
    "senses": [
      { "pos": "pron.", "zh": "我们的（东西）", "examples": [] }
    ]
  },
  {
    "id": "duck", "word": "duck", "phonetic": "/dʌk/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "鸭，雌鸭；鸭肉", "examples": [] }
    ]
  },
  {
    "id": "plot", "word": "plot", "phonetic": "/plɒt/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "小块土地", "examples": [] },
      { "pos": "v.", "zh": "密谋", "examples": [] }
    ]
  },
  {
    "id": "youth", "word": "youth", "phonetic": "/juːθ/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "青春；青年们；青年", "examples": [] }
    ]
  },
  {
    "id": "draft", "word": "draft", "phonetic": "/drɑːft/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "草稿；汇票", "examples": [] },
      { "pos": "v.", "zh": "起草", "examples": [] }
    ]
  },
  {
    "id": "justice", "word": "justice", "phonetic": "/ˈdʒʌstɪs/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "正义，公正；司法", "examples": [] }
    ]
  },
  {
    "id": "wildlife", "word": "wildlife", "phonetic": "/ˈwaɪldlaɪf/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "野生动植物", "examples": [] }
    ]
  },
  {
    "id": "considerable", "word": "considerable", "phonetic": "/kənˈsɪdərəbl/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "相当大的；重要的", "examples": [] }
    ]
  },
  {
    "id": "convenient", "word": "convenient", "phonetic": "/kənˈviːnjənt/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "便利的；近便的", "examples": [] }
    ]
  },
  {
    "id": "mold", "word": "mold", "phonetic": "/məʊld/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "模子，模型", "examples": [] },
      { "pos": "v.", "zh": "浇铸", "examples": [] }
    ]
  },
  {
    "id": "volleyball", "word": "volleyball", "phonetic": "/ˈvɒlɪbɔːl/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "排球，排球运动", "examples": [] }
    ]
  },
  {
    "id": "argument", "word": "argument", "phonetic": "/ˈɑːɡjʊmənt/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "争论，辩论；理由", "examples": [] }
    ]
  },
  {
    "id": "bump", "word": "bump", "phonetic": "/bʌmp/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "碰撞；颠簸", "examples": [] },
      { "pos": "n.", "zh": "碰撞；肿块", "examples": [] }
    ]
  },
  {
    "id": "significant", "word": "significant", "phonetic": "/sɪɡˈnɪfɪkənt/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "有意义的；重要的", "examples": [] }
    ]
  },
  {
    "id": "usual", "word": "usual", "phonetic": "/ˈjuːʒuəl/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "通常的；平常的", "examples": [] }
    ]
  },
  {
    "id": "damage", "word": "damage", "phonetic": "/ˈdæmɪdʒ/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "损害，毁坏", "examples": [] },
      { "pos": "n.", "zh": "损害", "examples": [] }
    ]
  },
  {
    "id": "disposal", "word": "disposal", "phonetic": "/dɪsˈpəʊzəl/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "丢掉，处理，销毁", "examples": [] }
    ]
  },
  {
    "id": "miraculous", "word": "miraculous", "phonetic": "/mɪˈrækjələs/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "奇迹般的，不可思议的", "examples": [] }
    ]
  },
  {
    "id": "resident", "word": "resident", "phonetic": "/ˈrezɪdənt/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "居住的", "examples": [] },
      { "pos": "n.", "zh": "居民", "examples": [] }
    ]
  },
  {
    "id": "lightning", "word": "lightning", "phonetic": "/ˈlaɪtnɪŋ/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "闪电，闪电放电", "examples": [] }
    ]
  },
  {
    "id": "invent", "word": "invent", "phonetic": "/ɪnˈvent/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "发明，创造；捏造", "examples": [] }
    ]
  },
  {
    "id": "specialist", "word": "specialist", "phonetic": "/ˈspeʃəlɪst/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "专家", "examples": [] }
    ]
  },
  {
    "id": "seem", "word": "seem", "phonetic": "/siːm/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "好像，似乎", "examples": [] }
    ]
  },
  {
    "id": "utility", "word": "utility", "phonetic": "/juːˈtɪlɪti/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "效用，有用，实用", "examples": [] }
    ]
  },
  {
    "id": "spouse", "word": "spouse", "phonetic": "/spaʊs/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "配偶", "examples": [] }
    ]
  },
  {
    "id": "undermine", "word": "undermine", "phonetic": "/ˌʌndərˈmaɪn/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "逐渐削弱，暗中破坏", "examples": [] }
    ]
  },
  {
    "id": "definite", "word": "definite", "phonetic": "/ˈdefɪnɪt/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "明确的；肯定的", "examples": [] }
    ]
  },
  {
    "id": "amuse", "word": "amuse", "phonetic": "/əˈmjuːz/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "逗…乐；给…娱乐", "examples": [] }
    ]
  },
  {
    "id": "influential", "word": "influential", "phonetic": "/ˌɪnflʊˈenʃəl/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "有影响的；有权势的", "examples": [] }
    ]
  },
  {
    "id": "takeoff", "word": "takeoff", "phonetic": "/ˈteɪkɔːf/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "（飞机的）起飞；（经济的）腾飞", "examples": [] }
    ]
  },
  {
    "id": "postage", "word": "postage", "phonetic": "/ˈpəʊstɪdʒ/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "邮费，邮资", "examples": [] }
    ]
  },
  {
    "id": "acceptable", "word": "acceptable", "phonetic": "/əkˈseptəbl/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "可接受的，合意的", "examples": [] }
    ]
  },
  {
    "id": "trash", "word": "trash", "phonetic": "/træʃ/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "垃圾，废物", "examples": [] }
    ]
  },
  {
    "id": "swift", "word": "swift", "phonetic": "/swɪft/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "快的；反应快的", "examples": [] }
    ]
  },
  {
    "id": "organic", "word": "organic", "phonetic": "/ɔːˈɡænɪk/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "有机体的；器官的", "examples": [] }
    ]
  },
  {
    "id": "save", "word": "save", "phonetic": "/seɪv/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "救；节省；储蓄", "examples": [] }
    ]
  },
  {
    "id": "include", "word": "include", "phonetic": "/ɪnˈkluːd/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "包括，包含", "examples": [] }
    ]
  },
  {
    "id": "delegation", "word": "delegation", "phonetic": "/ˌdelɪˈɡeɪʃən/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "代表团", "examples": [] }
    ]
  },
  {
    "id": "depression", "word": "depression", "phonetic": "/dɪˈpreʃn/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "沮丧，抑郁症；萧条（期）", "examples": [] }
    ]
  },
  {
    "id": "chairman", "word": "chairman", "phonetic": "/ˈtʃeəmən/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "主席；议长，会长", "examples": [] }
    ]
  },
  {
    "id": "toilet", "word": "toilet", "phonetic": "/ˈtɔɪlɪt/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "厕所，盥洗室，浴室", "examples": [] }
    ]
  },
  {
    "id": "step", "word": "step", "phonetic": "/step/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "（脚）步；步骤", "examples": [] },
      { "pos": "v.", "zh": "走", "examples": [] }
    ]
  },
  {
    "id": "dozen", "word": "dozen", "phonetic": "/ˈdʌzn/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "一打，十二个", "examples": [] }
    ]
  },
  {
    "id": "clown", "word": "clown", "phonetic": "/klaʊn/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "小丑", "examples": [] }
    ]
  },
  {
    "id": "generate", "word": "generate", "phonetic": "/ˈdʒenəˌreɪt/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "发生；引起；生殖", "examples": [] }
    ]
  },
  {
    "id": "organization", "word": "organization", "phonetic": "/ˌɔːɡənaɪˈzeɪʃən/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "组织；团体，机构", "examples": [] }
    ]
  },
  {
    "id": "relax", "word": "relax", "phonetic": "/rɪˈlæks/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "使松弛；松弛", "examples": [] }
    ]
  },
  {
    "id": "rule", "word": "rule", "phonetic": "/ruːl/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "统治；规定；习惯", "examples": [] }
    ]
  },
  {
    "id": "bell", "word": "bell", "phonetic": "/bel/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "钟，铃，门铃；钟声", "examples": [] }
    ]
  },
  {
    "id": "indicate", "word": "indicate", "phonetic": "/ˈɪndɪkeɪt/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "标示，表示；表明", "examples": [] }
    ]
  },
  {
    "id": "channel", "word": "channel", "phonetic": "/ˈtʃænl/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "海峡；渠道；频道", "examples": [] }
    ]
  },
  {
    "id": "mortgage", "word": "mortgage", "phonetic": "/ˈmɔːrɡɪdʒ/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "抵押贷款，按揭", "examples": [] },
      { "pos": "v.", "zh": "抵押", "examples": [] }
    ]
  },
  {
    "id": "chill", "word": "chill", "phonetic": "/tʃɪl/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "使变冷", "examples": [] },
      { "pos": "n.", "zh": "寒冷", "examples": [] }
    ]
  },
  {
    "id": "stand", "word": "stand", "phonetic": "/stænd/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "站；坐落；忍受", "examples": [] },
      { "pos": "n.", "zh": "架，台", "examples": [] }
    ]
  },
  {
    "id": "distance", "word": "distance", "phonetic": "/ˈdɪstəns/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "距离，间距；远处", "examples": [] }
    ]
  },
  {
    "id": "altogether", "word": "altogether", "phonetic": "/ˌɔːltəˈɡeðə/", "unit": 20,
    "senses": [
      { "pos": "adv.", "zh": "完全；总而言之", "examples": [] }
    ]
  },
  {
    "id": "pop", "word": "pop", "phonetic": "/pɒp/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "流行音乐，流行歌曲", "examples": [] },
      { "pos": "n.", "zh": "砰的一声，爆破声", "examples": [] }
    ]
  },
  {
    "id": "allege", "word": "allege", "phonetic": "/əˈledʒ/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "（没有证据地）声称，指控", "examples": [] }
    ]
  },
  {
    "id": "change", "word": "change", "phonetic": "/tʃeɪndʒ/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "改变，变化；零钱", "examples": [] }
    ]
  },
  {
    "id": "approximate", "word": "approximate", "phonetic": "adj. /əˈprɒksɪmət/；v. /əˈprɒksɪmeɪt/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "近似的", "examples": [] },
      { "pos": "v.", "zh": "近似", "examples": [] }
    ]
  },
  {
    "id": "forgive", "word": "forgive", "phonetic": "/fəˈɡɪv/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "原谅，饶恕，宽恕", "examples": [] }
    ]
  },
  {
    "id": "compulsory", "word": "compulsory", "phonetic": "/kəmˈpʌlsəri/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "强制的；必修的", "examples": [] }
    ]
  },
  {
    "id": "everyone", "word": "everyone", "phonetic": "/ˈevriwʌn/", "unit": 20,
    "senses": [
      { "pos": "pron.", "zh": "每人，人人（同 everybody）", "examples": [] }
    ]
  },
  {
    "id": "brake", "word": "brake", "phonetic": "/breɪk/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "闸，刹车", "examples": [] },
      { "pos": "v.", "zh": "制动", "examples": [] }
    ]
  },
  {
    "id": "outdated", "word": "outdated", "phonetic": "/ˌaʊtˈdeɪtɪd/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "过时的，陈旧的", "examples": [] }
    ]
  },
  {
    "id": "collect", "word": "collect", "phonetic": "/kəˈlekt/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "收集；收款", "examples": [] }
    ]
  },
  {
    "id": "dial", "word": "dial", "phonetic": "/ˈdaɪəl/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "钟面；拨号盘", "examples": [] },
      { "pos": "v.", "zh": "拨", "examples": [] }
    ]
  },
  {
    "id": "invite", "word": "invite", "phonetic": "/ɪnˈvaɪt/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "邀请，聘请；招待", "examples": [] }
    ]
  },
  {
    "id": "tourist", "word": "tourist", "phonetic": "/ˈtʊərɪst/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "旅游者，观光者", "examples": [] }
    ]
  },
  {
    "id": "jail", "word": "jail", "phonetic": "/dʒeɪl/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "监狱", "examples": [] },
      { "pos": "v.", "zh": "监禁", "examples": [] }
    ]
  },
  {
    "id": "line", "word": "line", "phonetic": "/laɪn/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "线；排；路线；线条", "examples": [] }
    ]
  },
  {
    "id": "needle", "word": "needle", "phonetic": "/ˈniːdl/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "针，缝补，编织针", "examples": [] }
    ]
  },
  {
    "id": "overcome", "word": "overcome", "phonetic": "/ˌəʊvəˈkʌm/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "战胜，克服", "examples": [] }
    ]
  },
  {
    "id": "hinder", "word": "hinder", "phonetic": "/ˈhɪndər/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "阻碍，妨碍", "examples": [] }
    ]
  },
  {
    "id": "chopstick", "word": "chopstick", "phonetic": "/ˈtʃɑːpstɪk/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "筷子", "examples": [] }
    ]
  },
  {
    "id": "short", "word": "short", "phonetic": "/ʃɔːt/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "短的；短期的", "examples": [] }
    ]
  },
  {
    "id": "clap", "word": "clap", "phonetic": "/klæp/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "拍手；拍，轻拍", "examples": [] }
    ]
  },
  {
    "id": "fever", "word": "fever", "phonetic": "/ˈfiːvə/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "发热，发烧；狂热", "examples": [] }
    ]
  },
  {
    "id": "combat", "word": "combat", "phonetic": "/ˈkɑːmbæt/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "战斗，搏斗", "examples": [] },
      { "pos": "v.", "zh": "与…作斗争，防止", "examples": [] }
    ]
  },
  {
    "id": "plantation", "word": "plantation", "phonetic": "/plænˈteɪʃən/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "种植园；栽植", "examples": [] }
    ]
  },
  {
    "id": "street", "word": "street", "phonetic": "/striːt/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "街，街道；行车道", "examples": [] }
    ]
  },
  {
    "id": "debt", "word": "debt", "phonetic": "/det/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "债，债务，欠债", "examples": [] }
    ]
  },
  {
    "id": "queue", "word": "queue", "phonetic": "/kjuː/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "行列", "examples": [] },
      { "pos": "v.", "zh": "排队等候", "examples": [] }
    ]
  },
  {
    "id": "middle", "word": "middle", "phonetic": "/ˈmɪdl/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "中部", "examples": [] },
      { "pos": "adj.", "zh": "中部的", "examples": [] }
    ]
  },
  {
    "id": "triumph", "word": "triumph", "phonetic": "/ˈtraɪəmf/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "凯旋；胜利", "examples": [] },
      { "pos": "v.", "zh": "成功", "examples": [] }
    ]
  },
  {
    "id": "pizza", "word": "pizza", "phonetic": "/ˈpiːtsə/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "比萨饼", "examples": [] }
    ]
  },
  {
    "id": "twist", "word": "twist", "phonetic": "/twɪst/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "捻；拧；扭弯", "examples": [] },
      { "pos": "n.", "zh": "扭弯", "examples": [] }
    ]
  },
  {
    "id": "potato", "word": "potato", "phonetic": "/pəˈteɪtəʊ/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "马铃薯，土豆", "examples": [] }
    ]
  },
  {
    "id": "income", "word": "income", "phonetic": "/ˈɪnkəm/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "收入；收益；进款", "examples": [] }
    ]
  },
  {
    "id": "residence", "word": "residence", "phonetic": "/ˈrezɪdəns/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "居住；驻扎；住处", "examples": [] }
    ]
  },
  {
    "id": "ideal", "word": "ideal", "phonetic": "/aɪˈdɪəl/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "理想的；观念的", "examples": [] }
    ]
  },
  {
    "id": "classic", "word": "classic", "phonetic": "/ˈklæsɪk/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "经典的；典型的", "examples": [] },
      { "pos": "n.", "zh": "经典作品，名著", "examples": [] }
    ]
  },
  {
    "id": "quiet", "word": "quiet", "phonetic": "/ˈkwaɪət/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "寂静的；安静的", "examples": [] }
    ]
  },
  {
    "id": "element", "word": "element", "phonetic": "/ˈelɪmənt/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "成分；要素；元素", "examples": [] }
    ]
  },
  {
    "id": "proverb", "word": "proverb", "phonetic": "/ˈprɑːvɜːrb/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "谚语，格言", "examples": [] }
    ]
  },
  {
    "id": "approximately", "word": "approximately", "phonetic": "/əˈprɒksɪmətli/", "unit": 20,
    "senses": [
      { "pos": "adv.", "zh": "近似地，大约", "examples": [] }
    ]
  },
  {
    "id": "enable", "word": "enable", "phonetic": "/ɪˈneɪbl/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "使能够，使可能", "examples": [] }
    ]
  },
  {
    "id": "progress", "word": "progress", "phonetic": "/ˈprəʊɡres/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "前进，进展；进步", "examples": [] }
    ]
  },
  {
    "id": "architecture", "word": "architecture", "phonetic": "/ˈɑːkɪtektʃə/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "建筑学；建筑式样", "examples": [] }
    ]
  },
  {
    "id": "over", "word": "over", "phonetic": "/ˈəʊvə/", "unit": 20,
    "senses": [
      { "pos": "prep.", "zh": "在…上方；超过", "examples": [] },
      { "pos": "adv.", "zh": "结束", "examples": [] }
    ]
  },
  {
    "id": "backward", "word": "backward", "phonetic": "/ˈbækwəd/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "向后的；倒的", "examples": [] },
      { "pos": "adv.", "zh": "倒", "examples": [] }
    ]
  },
  {
    "id": "administer", "word": "administer", "phonetic": "/ədˈmɪnɪstər/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "管理；执行；给予（药物）", "examples": [] }
    ]
  },
  {
    "id": "nearby", "word": "nearby", "phonetic": "/ˈnɪəbaɪ/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "附近的", "examples": [] },
      { "pos": "adv.", "zh": "在附近", "examples": [] }
    ]
  },
  {
    "id": "confidence", "word": "confidence", "phonetic": "/ˈkɒnfɪdəns/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "信任；信赖；信心", "examples": [] }
    ]
  },
  {
    "id": "export", "word": "export", "phonetic": "v. /ɪkˈspɔːt/；n. /ˈekspɔːt/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "输出，出口；运走", "examples": [] },
      { "pos": "n.", "zh": "输出，出口", "examples": [] }
    ]
  },
  {
    "id": "imitate", "word": "imitate", "phonetic": "/ˈɪmɪteɪt/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "模仿，仿效；仿制", "examples": [] }
    ]
  },
  {
    "id": "promote", "word": "promote", "phonetic": "/prəˈməʊt/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "促进，发扬；提升", "examples": [] }
    ]
  },
  {
    "id": "expand", "word": "expand", "phonetic": "/ɪksˈpænd/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "扩大；使膨胀", "examples": [] }
    ]
  },
  {
    "id": "task", "word": "task", "phonetic": "/tɑːsk/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "任务，工作，作业", "examples": [] }
    ]
  },
  {
    "id": "pan", "word": "pan", "phonetic": "/pæn/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "平底锅，盘子", "examples": [] }
    ]
  },
  {
    "id": "immune", "word": "immune", "phonetic": "/ɪˈmjuːn/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "免疫的；不受影响的", "examples": [] }
    ]
  },
  {
    "id": "approval", "word": "approval", "phonetic": "/əˈpruːvəl/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "赞成，同意；批准", "examples": [] }
    ]
  },
  {
    "id": "body", "word": "body", "phonetic": "/ˈbɒdi/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "身体；主体；尸体", "examples": [] }
    ]
  },
  {
    "id": "flat", "word": "flat", "phonetic": "/flæt/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "平的，扁平的", "examples": [] },
      { "pos": "n.", "zh": "一套房间；单元住宅", "examples": [] }
    ]
  },
  {
    "id": "rage", "word": "rage", "phonetic": "/reɪdʒ/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "（一阵）狂怒，盛怒", "examples": [] }
    ]
  },
  {
    "id": "paddy", "word": "paddy", "phonetic": "/ˈpædi/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "稻田，水田", "examples": [] }
    ]
  },
  {
    "id": "stove", "word": "stove", "phonetic": "/stəʊv/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "炉，火炉，电炉", "examples": [] }
    ]
  },
  {
    "id": "obedient", "word": "obedient", "phonetic": "/əˈbiːdiənt/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "服从的，听话的", "examples": [] }
    ]
  },
  {
    "id": "bucket", "word": "bucket", "phonetic": "/ˈbʌkɪt/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "水桶；吊桶；铲斗", "examples": [] }
    ]
  },
  {
    "id": "prescription", "word": "prescription", "phonetic": "/prɪˈskrɪpʃn/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "处方，药方；处方药", "examples": [] }
    ]
  },
  {
    "id": "resistance", "word": "resistance", "phonetic": "/rɪˈzɪstəns/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "抵抗，抵制；抵抗力", "examples": [] }
    ]
  },
  {
    "id": "simplicity", "word": "simplicity", "phonetic": "/sɪmˈplɪsɪti/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "简单，简易；朴素", "examples": [] }
    ]
  },
  {
    "id": "polish", "word": "polish", "phonetic": "/ˈpɒlɪʃ/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "磨光；使优美", "examples": [] }
    ]
  },
  {
    "id": "bag", "word": "bag", "phonetic": "/bæɡ/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "袋，包，钱包，背包", "examples": [] }
    ]
  },
  {
    "id": "digital", "word": "digital", "phonetic": "/ˈdɪdʒɪtl/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "数字的，计数的", "examples": [] }
    ]
  },
  {
    "id": "grass", "word": "grass", "phonetic": "/ɡrɑːs/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "草；牧草；草地", "examples": [] }
    ]
  },
  {
    "id": "fluctuate", "word": "fluctuate", "phonetic": "/ˈflʌktʃueɪt/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "波动，起伏不定", "examples": [] }
    ]
  },
  {
    "id": "revolutionary", "word": "revolutionary", "phonetic": "/ˌrevəˈluːʃənəri/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "革命的", "examples": [] },
      { "pos": "n.", "zh": "革命者", "examples": [] }
    ]
  },
  {
    "id": "victory", "word": "victory", "phonetic": "/ˈvɪktəri/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "胜利，战胜", "examples": [] }
    ]
  },
  {
    "id": "cabbage", "word": "cabbage", "phonetic": "/ˈkæbɪdʒ/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "洋白菜，卷心菜", "examples": [] }
    ]
  }
];
