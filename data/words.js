// 词库数据：官方 2016 年大纲的四级词，去掉了能从原词推出来的派生词，顺序已经打乱
// 每个单词的格式说明见 SPEC.md 第四节；unit 就是 List 号。例句单独放在 data/examples.js 里
window.WORDS_TOTAL = 4800; // 全部导入后的总词数。单词分批导入，分 List 按这个数来算（见 js/words.js）
window.WORDS = [
  // ==================== List 1 ====================
  {
    "id": "vision", "word": "vision", "phonetic": "/ˈvɪʒn/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "视力；视野" },
      { "pos": "n.", "zh": "设想；远见" }
    ]
  },
  {
    "id": "congratulation", "word": "congratulation", "phonetic": "/kənˌɡrætʃuˈleɪʃn/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "祝贺；恭喜（常用复数）" }
    ]
  },
  {
    "id": "deny", "word": "deny", "phonetic": "/dɪˈnaɪ/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "否认" },
      { "pos": "v.", "zh": "拒绝给予；剥夺" }
    ]
  },
  {
    "id": "brave", "word": "brave", "phonetic": "/breɪv/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "勇敢的" }
    ]
  },
  {
    "id": "advocate", "word": "advocate", "phonetic": "v. /ˈædvəkeɪt/；n. /ˈædvəkət/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "提倡；主张" },
      { "pos": "n.", "zh": "提倡者；拥护者" }
    ]
  },
  {
    "id": "graduate", "word": "graduate", "phonetic": "v. /ˈɡrædʒueɪt/；n. /ˈɡrædʒuət/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "毕业" },
      { "pos": "n.", "zh": "毕业生" }
    ]
  },
  {
    "id": "degree", "word": "degree", "phonetic": "/dɪˈɡriː/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "学位" },
      { "pos": "n.", "zh": "程度" },
      { "pos": "n.", "zh": "度，度数（温度、角度单位）" }
    ]
  },
  {
    "id": "ferry", "word": "ferry", "phonetic": "/ˈferi/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "渡船" }
    ]
  },
  {
    "id": "exact", "word": "exact", "phonetic": "/ɪɡˈzækt/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "准确的；确切的" }
    ]
  },
  {
    "id": "mad", "word": "mad", "phonetic": "/mæd/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "很生气的；恼火的" },
      { "pos": "adj.", "zh": "发疯的；疯狂的" }
    ]
  },
  {
    "id": "weekend", "word": "weekend", "phonetic": "/ˈwiːkend/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "周末" }
    ]
  },
  {
    "id": "replace", "word": "replace", "phonetic": "/rɪˈpleɪs/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "代替；取代" },
      { "pos": "v.", "zh": "更换" }
    ]
  },
  {
    "id": "cream", "word": "cream", "phonetic": "/kriːm/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "奶油" },
      { "pos": "n.", "zh": "护肤霜；药膏" }
    ]
  },
  {
    "id": "correspond", "word": "correspond", "phonetic": "/ˌkɔːrəˈspɑːnd/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "相符合；一致" },
      { "pos": "v.", "zh": "通信" }
    ]
  },
  {
    "id": "harm", "word": "harm", "phonetic": "/hɑːrm/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "伤害；损害" },
      { "pos": "v.", "zh": "伤害；损害" }
    ]
  },
  {
    "id": "campaign", "word": "campaign", "phonetic": "/kæmˈpeɪn/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "（有组织的）运动，活动" }
    ]
  },
  {
    "id": "frost", "word": "frost", "phonetic": "/frɔːst/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "霜；霜冻" }
    ]
  },
  {
    "id": "cotton", "word": "cotton", "phonetic": "/ˈkɑːtn/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "棉花；棉布" }
    ]
  },
  {
    "id": "budget", "word": "budget", "phonetic": "/ˈbʌdʒɪt/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "预算" }
    ]
  },
  {
    "id": "charge", "word": "charge", "phonetic": "/tʃɑːrdʒ/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "收费；要价" },
      { "pos": "v.", "zh": "给……充电" },
      { "pos": "n.", "zh": "负责；掌管" }
    ]
  },
  {
    "id": "serve", "word": "serve", "phonetic": "/sɜːrv/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "接待；为……服务" },
      { "pos": "v.", "zh": "供应，端上（饭菜）" },
      { "pos": "v.", "zh": "（与 as 连用）用作；充当" }
    ]
  },
  {
    "id": "independent", "word": "independent", "phonetic": "/ˌɪndɪˈpendənt/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "独立的；自立的" }
    ]
  },
  {
    "id": "reality", "word": "reality", "phonetic": "/riˈæləti/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "现实；真实" }
    ]
  },
  {
    "id": "construction", "word": "construction", "phonetic": "/kənˈstrʌkʃn/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "建造；建设" }
    ]
  },
  {
    "id": "affluent", "word": "affluent", "phonetic": "/ˈæfluənt/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "富裕的" }
    ]
  },
  {
    "id": "negative", "word": "negative", "phonetic": "/ˈneɡətɪv/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "消极的；负面的" },
      { "pos": "adj.", "zh": "否定的" },
      { "pos": "adj.", "zh": "（检查结果）阴性的" }
    ]
  },
  {
    "id": "teen", "word": "teen", "phonetic": "/tiːn/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "（十几岁的）青少年（4 个字母）" }
    ]
  },
  {
    "id": "aviation", "word": "aviation", "phonetic": "/ˌeɪviˈeɪʃn/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "航空；航空业" }
    ]
  },
  {
    "id": "alarm", "word": "alarm", "phonetic": "/əˈlɑːrm/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "警报；闹钟" },
      { "pos": "v.", "zh": "使担心；使惊恐" }
    ]
  },
  {
    "id": "erase", "word": "erase", "phonetic": "/ɪˈreɪs/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "擦掉；删除" }
    ]
  },
  {
    "id": "upgrade", "word": "upgrade", "phonetic": "v. /ˌʌpˈɡreɪd/；n. /ˈʌpɡreɪd/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "升级；改善" },
      { "pos": "n.", "zh": "升级" }
    ]
  },
  {
    "id": "breed", "word": "breed", "phonetic": "/briːd/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "繁殖；饲养" },
      { "pos": "n.", "zh": "品种" }
    ]
  },
  {
    "id": "realize", "word": "realize", "phonetic": "/ˈriːəlaɪz/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "意识到" },
      { "pos": "v.", "zh": "实现" }
    ]
  },
  {
    "id": "ladder", "word": "ladder", "phonetic": "/ˈlædər/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "梯子" }
    ]
  },
  {
    "id": "outskirts", "word": "outskirts", "phonetic": "/ˈaʊtskɜːrts/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "郊区；市郊" }
    ]
  },
  {
    "id": "efficient", "word": "efficient", "phonetic": "/ɪˈfɪʃnt/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "效率高的；有效率的" }
    ]
  },
  {
    "id": "inhabitant", "word": "inhabitant", "phonetic": "/ɪnˈhæbɪtənt/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "居民" }
    ]
  },
  {
    "id": "basic", "word": "basic", "phonetic": "/ˈbeɪsɪk/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "基本的；基础的" }
    ]
  },
  {
    "id": "assure", "word": "assure", "phonetic": "/əˈʃʊr/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "向……保证；使确信" }
    ]
  },
  {
    "id": "determine", "word": "determine", "phonetic": "/dɪˈtɜːrmɪn/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "决定；确定" }
    ]
  },
  {
    "id": "current", "word": "current", "phonetic": "/ˈkɜːrənt/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "当前的；现在的" },
      { "pos": "n.", "zh": "水流；气流；电流" }
    ]
  },
  {
    "id": "choke", "word": "choke", "phonetic": "/tʃoʊk/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "噎住；（使）窒息" }
    ]
  },
  {
    "id": "select", "word": "select", "phonetic": "/sɪˈlekt/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "选择；挑选" }
    ]
  },
  {
    "id": "community", "word": "community", "phonetic": "/kəˈmjuːnəti/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "社区；群体" }
    ]
  },
  {
    "id": "extraordinary", "word": "extraordinary", "phonetic": "/ɪkˈstrɔːrdəneri/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "非凡的；不寻常的" }
    ]
  },
  {
    "id": "another", "word": "another", "phonetic": "/əˈnʌðər/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "另一个的；再一个的" },
      { "pos": "pron.", "zh": "另一个" }
    ]
  },
  {
    "id": "lonely", "word": "lonely", "phonetic": "/ˈloʊnli/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "孤独的；寂寞的" }
    ]
  },
  {
    "id": "concentrate", "word": "concentrate", "phonetic": "/ˈkɑːnsntreɪt/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "集中（注意力）；专心" }
    ]
  },
  {
    "id": "rent", "word": "rent", "phonetic": "/rent/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "租金" },
      { "pos": "v.", "zh": "租用；出租" }
    ]
  },
  {
    "id": "inner", "word": "inner", "phonetic": "/ˈɪnər/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "内部的；里面的" },
      { "pos": "adj.", "zh": "内心的" }
    ]
  },
  {
    "id": "briefcase", "word": "briefcase", "phonetic": "/ˈbriːfkeɪs/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "公文包" }
    ]
  },
  {
    "id": "from", "word": "from", "phonetic": "/frʌm/", "unit": 1,
    "senses": [
      { "pos": "prep.", "zh": "从；来自" }
    ]
  },
  {
    "id": "trade", "word": "trade", "phonetic": "/treɪd/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "贸易；买卖" },
      { "pos": "v.", "zh": "交换；做买卖" }
    ]
  },
  {
    "id": "mutual", "word": "mutual", "phonetic": "/ˈmjuːtʃuəl/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "相互的；共同的" }
    ]
  },
  {
    "id": "madam", "word": "madam", "phonetic": "/ˈmædəm/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "女士；夫人" }
    ]
  },
  {
    "id": "undertake", "word": "undertake", "phonetic": "/ˌʌndərˈteɪk/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "承担；着手做" }
    ]
  },
  {
    "id": "outdoor", "word": "outdoor", "phonetic": "/ˈaʊtdɔːr/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "户外的" }
    ]
  },
  {
    "id": "joke", "word": "joke", "phonetic": "/dʒoʊk/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "笑话；玩笑" },
      { "pos": "v.", "zh": "开玩笑" }
    ]
  },
  {
    "id": "inform", "word": "inform", "phonetic": "/ɪnˈfɔːrm/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "通知；告知" }
    ]
  },
  {
    "id": "that", "word": "that", "phonetic": "/ðæt/", "unit": 1,
    "senses": [
      { "pos": "pron.", "zh": "那；那个" },
      { "pos": "conj.", "zh": "（引导从句，本身没有意思）" }
    ]
  },
  {
    "id": "challenge", "word": "challenge", "phonetic": "/ˈtʃælɪndʒ/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "挑战；难题" }
    ]
  },
  {
    "id": "link", "word": "link", "phonetic": "/lɪŋk/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "联系；关联" },
      { "pos": "v.", "zh": "连接；把……联系起来" },
      { "pos": "n.", "zh": "（网页的）链接" }
    ]
  },
  {
    "id": "decline", "word": "decline", "phonetic": "/dɪˈklaɪn/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "下降；减少" },
      { "pos": "v.", "zh": "谢绝；婉拒" }
    ]
  },
  {
    "id": "housework", "word": "housework", "phonetic": "/ˈhaʊswɜːrk/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "家务；家务劳动" }
    ]
  },
  {
    "id": "factory", "word": "factory", "phonetic": "/ˈfæktəri/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "工厂" }
    ]
  },
  {
    "id": "distinction", "word": "distinction", "phonetic": "/dɪˈstɪŋkʃn/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "区别；差别" },
      { "pos": "n.", "zh": "优秀；荣誉" }
    ]
  },
  {
    "id": "boat", "word": "boat", "phonetic": "/boʊt/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "小船；船" }
    ]
  },
  {
    "id": "rapid", "word": "rapid", "phonetic": "/ˈræpɪd/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "快速的；迅速的" }
    ]
  },
  {
    "id": "convince", "word": "convince", "phonetic": "/kənˈvɪns/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "使相信；说服" }
    ]
  },
  {
    "id": "Christ", "word": "Christ", "phonetic": "/kraɪst/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "基督；耶稣" }
    ]
  },
  {
    "id": "route", "word": "route", "phonetic": "/ruːt/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "路线；路程" }
    ]
  },
  {
    "id": "arrest", "word": "arrest", "phonetic": "/əˈrest/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "逮捕" },
      { "pos": "n.", "zh": "逮捕" }
    ]
  },
  {
    "id": "fireworks", "word": "fireworks", "phonetic": "/ˈfaɪərwɜːrks/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "烟花；焰火" }
    ]
  },
  {
    "id": "dean", "word": "dean", "phonetic": "/diːn/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "（大学的）院长；系主任" }
    ]
  },
  {
    "id": "bullet", "word": "bullet", "phonetic": "/ˈbʊlɪt/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "子弹" }
    ]
  },
  {
    "id": "inflation", "word": "inflation", "phonetic": "/ɪnˈfleɪʃn/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "通货膨胀" }
    ]
  },
  {
    "id": "consider", "word": "consider", "phonetic": "/kənˈsɪdər/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "考虑" },
      { "pos": "v.", "zh": "认为；看作" }
    ]
  },
  {
    "id": "well-known", "word": "well-known", "phonetic": "/ˌwel ˈnoʊn/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "著名的；众所周知的" }
    ]
  },
  {
    "id": "finding", "word": "finding", "phonetic": "/ˈfaɪndɪŋ/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "研究结果；发现（常用复数）" }
    ]
  },
  {
    "id": "your", "word": "your", "phonetic": "/jʊr/", "unit": 1,
    "senses": [
      { "pos": "pron.", "zh": "你的；你们的（后面接名词）" }
    ]
  },
  {
    "id": "benefit", "word": "benefit", "phonetic": "/ˈbenɪfɪt/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "好处；益处" },
      { "pos": "v.", "zh": "使受益；得益于" }
    ]
  },
  {
    "id": "bank", "word": "bank", "phonetic": "/bæŋk/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "银行" },
      { "pos": "n.", "zh": "河岸；堤" }
    ]
  },
  {
    "id": "goose", "word": "goose", "phonetic": "/ɡuːs/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "鹅" }
    ]
  },
  {
    "id": "month", "word": "month", "phonetic": "/mʌnθ/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "月；月份" }
    ]
  },
  {
    "id": "consequently", "word": "consequently", "phonetic": "/ˈkɑːnsɪkwentli/", "unit": 1,
    "senses": [
      { "pos": "adv.", "zh": "因此，结果是" }
    ]
  },
  {
    "id": "passage", "word": "passage", "phonetic": "/ˈpæsɪdʒ/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "（文章的）一段；段落" },
      { "pos": "n.", "zh": "通道；走廊" }
    ]
  },
  {
    "id": "noun", "word": "noun", "phonetic": "/naʊn/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "名词" }
    ]
  },
  {
    "id": "jeep", "word": "jeep", "phonetic": "/dʒiːp/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "吉普车" }
    ]
  },
  {
    "id": "banquet", "word": "banquet", "phonetic": "/ˈbæŋkwɪt/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "宴会" }
    ]
  },
  {
    "id": "apartment", "word": "apartment", "phonetic": "/əˈpɑːrtmənt/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "公寓；（公寓里的）一套房间" }
    ]
  },
  {
    "id": "terrific", "word": "terrific", "phonetic": "/təˈrɪfɪk/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "极好的；了不起的" }
    ]
  },
  {
    "id": "moral", "word": "moral", "phonetic": "/ˈmɔːrəl/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "道德的" },
      { "pos": "n.", "zh": "寓意；教训" }
    ]
  },
  {
    "id": "muddy", "word": "muddy", "phonetic": "/ˈmʌdi/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "泥泞的；沾满泥的" }
    ]
  },
  {
    "id": "disastrous", "word": "disastrous", "phonetic": "/dɪˈzæstrəs/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "灾难性的；极糟的" }
    ]
  },
  {
    "id": "familiar", "word": "familiar", "phonetic": "/fəˈmɪljər/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "熟悉的；通晓的" }
    ]
  },
  {
    "id": "consume", "word": "consume", "phonetic": "/kənˈsuːm/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "消耗；消费" }
    ]
  },
  {
    "id": "station", "word": "station", "phonetic": "/ˈsteɪʃn/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "车站" },
      { "pos": "n.", "zh": "（广播、电视）台；（警察等的）局，所" }
    ]
  },
  {
    "id": "heroine", "word": "heroine", "phonetic": "/ˈheroʊɪn/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "女主角；女英雄" }
    ]
  },
  {
    "id": "clean", "word": "clean", "phonetic": "/kliːn/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "干净的；清洁的" },
      { "pos": "v.", "zh": "打扫；弄干净" }
    ]
  },
  {
    "id": "battalion", "word": "battalion", "phonetic": "/bəˈtæliən/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "（军队的）营" }
    ]
  },
  {
    "id": "attribute", "word": "attribute", "phonetic": "v. /əˈtrɪbjuːt/；n. /ˈætrɪbjuːt/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "把…归因于" },
      { "pos": "n.", "zh": "属性" }
    ]
  },
  {
    "id": "inquire", "word": "inquire", "phonetic": "/ɪnˈkwaɪə/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "打听，询问；调查" }
    ]
  },
  {
    "id": "aside", "word": "aside", "phonetic": "/əˈsaɪd/", "unit": 1,
    "senses": [
      { "pos": "adv.", "zh": "在旁边，到旁边" }
    ]
  },
  {
    "id": "permanent", "word": "permanent", "phonetic": "/ˈpɜːmənənt/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "永久的，持久的" }
    ]
  },
  {
    "id": "spin", "word": "spin", "phonetic": "/spɪn/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "（使）旋转；纺（线）" },
      { "pos": "n.", "zh": "旋转" }
    ]
  },
  {
    "id": "complaint", "word": "complaint", "phonetic": "/kəmˈpleɪnt/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "抱怨；怨言；控告" }
    ]
  },
  {
    "id": "disk", "word": "disk", "phonetic": "/dɪsk/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "圆盘，唱片；磁盘" }
    ]
  },
  {
    "id": "display", "word": "display", "phonetic": "/dɪˈspleɪ/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "陈列，展览；显示" },
      { "pos": "n.", "zh": "展览，陈列" }
    ]
  },
  {
    "id": "bury", "word": "bury", "phonetic": "/ˈberi/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "埋葬，葬；埋藏" }
    ]
  },
  {
    "id": "clockwise", "word": "clockwise", "phonetic": "/ˈklɑːkwaɪz/", "unit": 1,
    "senses": [
      { "pos": "adv.", "zh": "顺时针方向地" },
      { "pos": "adj.", "zh": "顺时针的" }
    ]
  },
  {
    "id": "protect", "word": "protect", "phonetic": "/prəˈtekt/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "保护，保卫" }
    ]
  },
  {
    "id": "childish", "word": "childish", "phonetic": "/ˈtʃaɪldɪʃ/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "孩子的；幼稚的" }
    ]
  },
  {
    "id": "guy", "word": "guy", "phonetic": "/ɡaɪ/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "家伙，小伙子；（复数）大伙儿" }
    ]
  },
  {
    "id": "forge", "word": "forge", "phonetic": "/fɔːrdʒ/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "锻造；伪造；建立（关系）" },
      { "pos": "n.", "zh": "铁匠铺" }
    ]
  },
  {
    "id": "brilliant", "word": "brilliant", "phonetic": "/ˈbrɪljənt/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "才华横溢的，杰出的；明亮的" }
    ]
  },
  {
    "id": "grandfather", "word": "grandfather", "phonetic": "/ˈɡrændˌfɑːðə/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "祖父；外祖父" }
    ]
  },
  {
    "id": "manual", "word": "manual", "phonetic": "/ˈmænjuəl/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "体力的；手动的" },
      { "pos": "n.", "zh": "手册" }
    ]
  },
  {
    "id": "campus", "word": "campus", "phonetic": "/ˈkæmpəs/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "校园，学校场地" }
    ]
  },
  {
    "id": "whole", "word": "whole", "phonetic": "/həʊl/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "完整的" },
      { "pos": "n.", "zh": "全部" }
    ]
  },
  {
    "id": "cup", "word": "cup", "phonetic": "/kʌp/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "杯子；（一）杯；奖杯" }
    ]
  },
  {
    "id": "wrinkle", "word": "wrinkle", "phonetic": "/ˈrɪŋkl/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "皱纹" },
      { "pos": "v.", "zh": "起皱纹" }
    ]
  },
  {
    "id": "vocation", "word": "vocation", "phonetic": "/voʊˈkeɪʃn/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "职业；使命感" }
    ]
  },
  {
    "id": "emit", "word": "emit", "phonetic": "/ɪˈmɪt/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "散发；发射；发表" }
    ]
  },
  {
    "id": "tablet", "word": "tablet", "phonetic": "/ˈtæblɪt/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "药片；平板电脑；碑，匾" }
    ]
  },
  {
    "id": "browse", "word": "browse", "phonetic": "/braʊz/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "浏览；随便看看" }
    ]
  },
  {
    "id": "library", "word": "library", "phonetic": "/ˈlaɪbrəri/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "图书馆；藏书" }
    ]
  },
  {
    "id": "rural", "word": "rural", "phonetic": "/ˈrʊərəl/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "农村的，田园的" }
    ]
  },
  {
    "id": "therefore", "word": "therefore", "phonetic": "/ˈðeəfɔː/", "unit": 1,
    "senses": [
      { "pos": "adv.", "zh": "因此，所以" }
    ]
  },
  {
    "id": "wax", "word": "wax", "phonetic": "/wæks/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "蜡，蜂蜡" }
    ]
  },
  {
    "id": "pants", "word": "pants", "phonetic": "/pænts/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "（美）裤子；（英）内裤" }
    ]
  },
  {
    "id": "whistle", "word": "whistle", "phonetic": "/ˈwɪsl/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "口哨" },
      { "pos": "v.", "zh": "吹口哨" }
    ]
  },
  {
    "id": "vacancy", "word": "vacancy", "phonetic": "/ˈveɪkənsi/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "（职位）空缺；（旅馆的）空房" }
    ]
  },
  {
    "id": "outline", "word": "outline", "phonetic": "/ˈaʊtlaɪn/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "大纲，概要；轮廓" },
      { "pos": "v.", "zh": "概述" }
    ]
  },
  {
    "id": "pack", "word": "pack", "phonetic": "/pæk/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "打包，收拾（行李）；挤满" },
      { "pos": "n.", "zh": "（一）包，（一）盒；背包" }
    ]
  },
  {
    "id": "private", "word": "private", "phonetic": "/ˈpraɪvɪt/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "私人的；私下的" }
    ]
  },
  {
    "id": "conservative", "word": "conservative", "phonetic": "/kənˈsɜːvətɪv/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "保守的" },
      { "pos": "n.", "zh": "保守的人" }
    ]
  },
  {
    "id": "spiritual", "word": "spiritual", "phonetic": "/ˈspɪrɪtjuəl/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "精神的，心灵的" }
    ]
  },
  {
    "id": "involve", "word": "involve", "phonetic": "/ɪnˈvɒlv/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "包含，需要；使参与；牵涉" }
    ]
  },
  {
    "id": "again", "word": "again", "phonetic": "/əˈɡen/", "unit": 1,
    "senses": [
      { "pos": "adv.", "zh": "又一次；而且" }
    ]
  },
  {
    "id": "breadth", "word": "breadth", "phonetic": "/bredθ/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "宽度，幅度；幅面" }
    ]
  },
  {
    "id": "sightseeing", "word": "sightseeing", "phonetic": "/ˈsaɪtsiːɪŋ/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "观光，游览" }
    ]
  },
  {
    "id": "gather", "word": "gather", "phonetic": "/ˈɡæðə/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "聚集；集合；收集" }
    ]
  },
  {
    "id": "spare", "word": "spare", "phonetic": "/speə/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "空闲的；备用的；多余的" },
      { "pos": "v.", "zh": "抽出（时间、钱）；节约" }
    ]
  },
  {
    "id": "sweep", "word": "sweep", "phonetic": "/swiːp/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "扫；刮起；扫过" }
    ]
  },
  {
    "id": "circus", "word": "circus", "phonetic": "/ˈsɜːrkəs/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "马戏团，马戏表演" }
    ]
  },
  {
    "id": "grief", "word": "grief", "phonetic": "/ɡriːf/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "悲伤，悲痛" }
    ]
  },
  {
    "id": "servant", "word": "servant", "phonetic": "/ˈsɜːvənt/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "仆人，佣人，雇工" }
    ]
  },
  {
    "id": "function", "word": "function", "phonetic": "/ˈfʌŋkʃən/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "功能；职务；函数" },
      { "pos": "v.", "zh": "运转，起作用" }
    ]
  },
  {
    "id": "foundation", "word": "foundation", "phonetic": "/faʊnˈdeɪʃən/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "基础；地基；基金" }
    ]
  },
  {
    "id": "requirement", "word": "requirement", "phonetic": "/rɪˈkwaɪəmənt/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "需要；要求" }
    ]
  },
  {
    "id": "concern", "word": "concern", "phonetic": "/kənˈsɜːn/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "涉及，关系到；使担心" },
      { "pos": "n.", "zh": "担忧；关心（的事）" }
    ]
  },
  {
    "id": "profit", "word": "profit", "phonetic": "/ˈprɒfɪt/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "益处；利润" },
      { "pos": "v.", "zh": "得益" }
    ]
  },
  {
    "id": "cage", "word": "cage", "phonetic": "/keɪdʒ/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "笼；鸟笼，囚笼" }
    ]
  },
  {
    "id": "wheel", "word": "wheel", "phonetic": "/wiːl/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "轮子，车轮；方向盘" }
    ]
  },
  {
    "id": "treasure", "word": "treasure", "phonetic": "/ˈtreʒə/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "财富；珍宝" },
      { "pos": "v.", "zh": "珍视" }
    ]
  },
  {
    "id": "ward", "word": "ward", "phonetic": "/wɔːrd/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "病房；行政区" },
      { "pos": "v.", "zh": "（与 off 连用）避开，挡住" }
    ]
  },
  {
    "id": "afternoon", "word": "afternoon", "phonetic": "/ˌɑːftəˈnuːn/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "下午，午后" }
    ]
  },
  {
    "id": "seize", "word": "seize", "phonetic": "/siːz/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "抓住，逮捕；夺取" }
    ]
  },
  {
    "id": "download", "word": "download", "phonetic": "/ˈdaʊnloʊd/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "下载" },
      { "pos": "n.", "zh": "下载（的文件）" }
    ]
  },
  {
    "id": "photograph", "word": "photograph", "phonetic": "/ˈfəʊtəɡrɑːf/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "照片，相片" },
      { "pos": "v.", "zh": "给…拍照" }
    ]
  },
  {
    "id": "odd", "word": "odd", "phonetic": "/ɒd/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "奇怪的；奇数的；单只的" }
    ]
  },
  {
    "id": "release", "word": "release", "phonetic": "/rɪˈliːs/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "释放；发布，发行；放松" },
      { "pos": "n.", "zh": "释放；发布" }
    ]
  },
  {
    "id": "brochure", "word": "brochure", "phonetic": "/broʊˈʃʊr/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "小册子" }
    ]
  },
  {
    "id": "oversee", "word": "oversee", "phonetic": "/ˌoʊvərˈsiː/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "监督，监管" }
    ]
  },
  {
    "id": "destruction", "word": "destruction", "phonetic": "/dɪsˈtrʌkʃən/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "破坏，毁灭，消灭" }
    ]
  },
  {
    "id": "foreign", "word": "foreign", "phonetic": "/ˈfɒrɪn/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "外国的；外来的" }
    ]
  },
  {
    "id": "failure", "word": "failure", "phonetic": "/ˈfeɪljə/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "失败；失败的人" }
    ]
  },
  {
    "id": "software", "word": "software", "phonetic": "/ˈsɔːftwer/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "软件" }
    ]
  },
  {
    "id": "feature", "word": "feature", "phonetic": "/ˈfiːtʃə/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "特征，特色；（报刊的）特写" },
      { "pos": "v.", "zh": "以…为特色" }
    ]
  },
  {
    "id": "ware", "word": "ware", "phonetic": "/wer/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "（某种材料的）制品，器皿；（复数）商品" }
    ]
  },
  {
    "id": "ride", "word": "ride", "phonetic": "/raɪd/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "骑马，乘车" },
      { "pos": "n.", "zh": "骑马，乘车" }
    ]
  },
  {
    "id": "jealous", "word": "jealous", "phonetic": "/ˈdʒeləs/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "妒忌的；猜疑的" }
    ]
  },
  {
    "id": "move", "word": "move", "phonetic": "/muːv/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "移动；搬家；感动" },
      { "pos": "n.", "zh": "行动，步骤；移动" }
    ]
  },
  {
    "id": "fashionable", "word": "fashionable", "phonetic": "/ˈfæʃənəbl/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "流行的，时髦的" }
    ]
  },
  {
    "id": "taste", "word": "taste", "phonetic": "/teɪst/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "尝；尝起来" },
      { "pos": "n.", "zh": "味道；味觉；品味，爱好" }
    ]
  },
  {
    "id": "association", "word": "association", "phonetic": "/əˌsəʊsɪˈeɪʃən/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "协会，团体；联想；关联" }
    ]
  },
  {
    "id": "thirty", "word": "thirty", "phonetic": "/ˈθɜːti/", "unit": 1,
    "senses": [
      { "pos": "num.", "zh": "三十，三十个" }
    ]
  },
  {
    "id": "sky", "word": "sky", "phonetic": "/skaɪ/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "天，天空" }
    ]
  },
  {
    "id": "farewell", "word": "farewell", "phonetic": "/ˌfeəˈwel/", "unit": 1,
    "senses": [
      { "pos": "int.", "zh": "再会" },
      { "pos": "n.", "zh": "告别" }
    ]
  },
  {
    "id": "pet", "word": "pet", "phonetic": "/pet/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "宠物；受宠的人" },
      { "pos": "adj.", "zh": "宠爱的" }
    ]
  },
  {
    "id": "automate", "word": "automate", "phonetic": "/ˈɔːtəmeɪt/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "使自动化" }
    ]
  },
  {
    "id": "evening", "word": "evening", "phonetic": "/ˈiːvnɪŋ/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "傍晚，黄昏，晚上" }
    ]
  },
  {
    "id": "descent", "word": "descent", "phonetic": "/dɪˈsent/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "下降；血统，出身" }
    ]
  },
  {
    "id": "inn", "word": "inn", "phonetic": "/ɪn/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "小旅店；小酒店" }
    ]
  },
  {
    "id": "frog", "word": "frog", "phonetic": "/frɒɡ/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "青蛙" }
    ]
  },
  {
    "id": "topic", "word": "topic", "phonetic": "/ˈtɒpɪk/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "题目，论题，话题" }
    ]
  },
  {
    "id": "land", "word": "land", "phonetic": "/lænd/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "陆地；土地" },
      { "pos": "v.", "zh": "上岸；降落" }
    ]
  },
  {
    "id": "reward", "word": "reward", "phonetic": "/rɪˈwɔːd/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "报酬，奖赏" },
      { "pos": "v.", "zh": "奖励，报答" }
    ]
  },
  {
    "id": "conceal", "word": "conceal", "phonetic": "/kənˈsiːl/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "把…隐藏起来" }
    ]
  },
  {
    "id": "format", "word": "format", "phonetic": "/ˈfɔːrmæt/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "格式；形式，版式" },
      { "pos": "v.", "zh": "使格式化" }
    ]
  },
  {
    "id": "brand-new", "word": "brand-new", "phonetic": "/ˌbræn ˈnuː/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "全新的" }
    ]
  },
  {
    "id": "curriculum", "word": "curriculum", "phonetic": "/kəˈrɪkjələm/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "（全部）课程" }
    ]
  },
  {
    "id": "allowance", "word": "allowance", "phonetic": "/əˈlaʊəns/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "津贴，补助；零花钱" }
    ]
  },
  {
    "id": "piece", "word": "piece", "phonetic": "/piːs/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "碎片，块；（一）件，（一）篇" },
      { "pos": "v.", "zh": "拼合" }
    ]
  },
  {
    "id": "romantic", "word": "romantic", "phonetic": "/rəˈmæntɪk/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "浪漫的；传奇的" }
    ]
  },
  {
    "id": "comb", "word": "comb", "phonetic": "/kəʊm/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "梳子" },
      { "pos": "v.", "zh": "梳理" }
    ]
  },
  {
    "id": "aspect", "word": "aspect", "phonetic": "/ˈæspekt/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "方面；样子，外表" }
    ]
  },
  {
    "id": "bankrupt", "word": "bankrupt", "phonetic": "/ˈbæŋkrʌpt/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "破产的" },
      { "pos": "v.", "zh": "使破产" }
    ]
  },
  {
    "id": "holy", "word": "holy", "phonetic": "/ˈhəʊli/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "神圣的；圣洁的" }
    ]
  },
  {
    "id": "resolute", "word": "resolute", "phonetic": "/ˈrezəluːt/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "坚决的，果断的" }
    ]
  },
  {
    "id": "grocery", "word": "grocery", "phonetic": "/ˈɡrəʊsəri/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "食品杂货店" }
    ]
  },
  {
    "id": "centigrade", "word": "centigrade", "phonetic": "/ˈsentɪɡreɪd/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "摄氏的" }
    ]
  },
  {
    "id": "refusal", "word": "refusal", "phonetic": "/rɪˈfjuːzəl/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "拒绝" }
    ]
  },
  {
    "id": "bed", "word": "bed", "phonetic": "/bed/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "床，床位；花坛；河床" }
    ]
  },
  {
    "id": "integrate", "word": "integrate", "phonetic": "/ˈɪntɪɡreɪt/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "使结合，使成为一体；融入" }
    ]
  },
  {
    "id": "reliable", "word": "reliable", "phonetic": "/rɪˈlaɪəbl/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "可靠的，可信赖的" }
    ]
  },
  {
    "id": "cheat", "word": "cheat", "phonetic": "/tʃiːt/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "欺骗；（考试）作弊" },
      { "pos": "n.", "zh": "骗子；欺骗行为" }
    ]
  },
  {
    "id": "metro", "word": "metro", "phonetic": "/ˈmetroʊ/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "地铁" }
    ]
  },
  {
    "id": "persuade", "word": "persuade", "phonetic": "/pəˈsweɪd/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "说服，劝服" }
    ]
  },
  {
    "id": "universe", "word": "universe", "phonetic": "/ˈjuːnɪvɜːs/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "宇宙，世界" }
    ]
  },
  {
    "id": "widen", "word": "widen", "phonetic": "/ˈwaɪdn/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "加宽；变宽" }
    ]
  },
  {
    "id": "striking", "word": "striking", "phonetic": "/ˈstraɪkɪŋ/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "显著的，惊人的；引人注目的" }
    ]
  },
  {
    "id": "suburb", "word": "suburb", "phonetic": "/ˈsʌbɜːb/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "郊区，郊外，近郊" }
    ]
  },
  {
    "id": "plate", "word": "plate", "phonetic": "/pleɪt/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "盘子；板，金属片" },
      { "pos": "v.", "zh": "电镀" }
    ]
  },
  {
    "id": "wireless", "word": "wireless", "phonetic": "/ˈwaɪəlɪs/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "不用电线的，无线的" }
    ]
  },
  {
    "id": "air", "word": "air", "phonetic": "/eə/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "空气；空中；外观" }
    ]
  },
  {
    "id": "diverse", "word": "diverse", "phonetic": "/daɪˈvɜːs/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "不一样的，相异的" }
    ]
  },
  {
    "id": "cautious", "word": "cautious", "phonetic": "/ˈkɔːʃəs/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "谨慎的，小心的" }
    ]
  },
  {
    "id": "deposit", "word": "deposit", "phonetic": "/dɪˈpɒzɪt/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "存（钱）；存放；使沉淀" },
      { "pos": "n.", "zh": "存款；押金，定金" }
    ]
  },
  {
    "id": "essence", "word": "essence", "phonetic": "/ˈesns/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "本质，精髓；香精" }
    ]
  },
  {
    "id": "demonstrate", "word": "demonstrate", "phonetic": "/ˈdemənstreɪt/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "证明，说明；示范，演示；示威游行" }
    ]
  },
  {
    "id": "valuable", "word": "valuable", "phonetic": "/ˈvæljuəbl/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "值钱的；有价值的；宝贵的" }
    ]
  },
  {
    "id": "journalist", "word": "journalist", "phonetic": "/ˈdʒɜːnəlɪst/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "记者，新闻工作者" }
    ]
  },
  {
    "id": "bride", "word": "bride", "phonetic": "/braɪd/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "新娘" }
    ]
  },
  {
    "id": "toward", "word": "toward", "phonetic": "/tɔːrd/", "unit": 1,
    "senses": [
      { "pos": "prep.", "zh": "向，朝；对于；将近" }
    ]
  },
  {
    "id": "guilt", "word": "guilt", "phonetic": "/ɡɪlt/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "内疚；有罪" }
    ]
  },
  {
    "id": "smartphone", "word": "smartphone", "phonetic": "/ˈsmɑːrtfoʊn/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "智能手机" }
    ]
  },
  {
    "id": "April", "word": "April", "phonetic": "/ˈeɪprəl/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "四月" }
    ]
  },
  {
    "id": "support", "word": "support", "phonetic": "/səˈpɔːt/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "支持；支撑；供养" },
      { "pos": "n.", "zh": "支持；支撑物" }
    ]
  },
  {
    "id": "percentage", "word": "percentage", "phonetic": "/pəˈsentɪdʒ/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "百分比，百分率" }
    ]
  },
  {
    "id": "complicate", "word": "complicate", "phonetic": "/ˈkɒmplɪkeɪt/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "使复杂" }
    ]
  },
  {
    "id": "cool", "word": "cool", "phonetic": "/kuːl/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "凉的，凉爽的；冷静的；酷的" },
      { "pos": "v.", "zh": "（使）变凉" }
    ]
  },
  {
    "id": "profession", "word": "profession", "phonetic": "/prəˈfeʃən/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "职业" }
    ]
  },
  {
    "id": "sum", "word": "sum", "phonetic": "/sʌm/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "总数；金额" },
      { "pos": "v.", "zh": "共计" }
    ]
  },
  {
    "id": "thick", "word": "thick", "phonetic": "/θɪk/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "厚的；粗的；浓的，密的" }
    ]
  },
  {
    "id": "bad", "word": "bad", "phonetic": "/bæd/", "unit": 1,
    "senses": [
      { "pos": "adj.", "zh": "坏的，恶的；严重的" }
    ]
  },
  {
    "id": "draw", "word": "draw", "phonetic": "/drɔː/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "画；拉，拖；吸引；得出（结论）" }
    ]
  },
  {
    "id": "divorce", "word": "divorce", "phonetic": "/dɪˈvɔːs/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "离婚，离异" },
      { "pos": "v.", "zh": "离婚" }
    ]
  },
  {
    "id": "patience", "word": "patience", "phonetic": "/ˈpeɪʃəns/", "unit": 1,
    "senses": [
      { "pos": "n.", "zh": "耐心，忍耐" }
    ]
  },
  {
    "id": "expel", "word": "expel", "phonetic": "/ɪkˈspel/", "unit": 1,
    "senses": [
      { "pos": "v.", "zh": "开除，驱逐；排出" }
    ]
  },
  // ==================== List 2 ====================
  {
    "id": "algebra", "word": "algebra", "phonetic": "/ˈældʒɪbrə/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "代数" }
    ]
  },
  {
    "id": "rely", "word": "rely", "phonetic": "/rɪˈlaɪ/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "依赖，依靠；信赖" }
    ]
  },
  {
    "id": "statue", "word": "statue", "phonetic": "/ˈstætʃuː/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "塑像，雕像，铸像" }
    ]
  },
  {
    "id": "competitive", "word": "competitive", "phonetic": "/kəmˈpetətɪv/", "unit": 2,
    "senses": [
      { "pos": "adj.", "zh": "竞争的；有竞争力的" }
    ]
  },
  {
    "id": "jacket", "word": "jacket", "phonetic": "/ˈdʒækɪt/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "短上衣，夹克衫" }
    ]
  },
  {
    "id": "development", "word": "development", "phonetic": "/dɪˈveləpmənt/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "发展；开发；生长" }
    ]
  },
  {
    "id": "lip", "word": "lip", "phonetic": "/lɪp/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "嘴唇" }
    ]
  },
  {
    "id": "peanut", "word": "peanut", "phonetic": "/ˈpiːnʌt/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "花生" }
    ]
  },
  {
    "id": "achievement", "word": "achievement", "phonetic": "/əˈtʃiːvmənt/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "完成；成就，成绩" }
    ]
  },
  {
    "id": "qualification", "word": "qualification", "phonetic": "/ˌkwɑːlɪfɪˈkeɪʃn/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "资格，学历；限定条件" }
    ]
  },
  {
    "id": "ultimate", "word": "ultimate", "phonetic": "/ˈʌltɪmɪt/", "unit": 2,
    "senses": [
      { "pos": "adj.", "zh": "最后的，最终的；根本的" }
    ]
  },
  {
    "id": "distinguish", "word": "distinguish", "phonetic": "/dɪsˈtɪŋɡwɪʃ/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "区别，辨别，识别" }
    ]
  },
  {
    "id": "junior", "word": "junior", "phonetic": "/ˈdʒuːnjə/", "unit": 2,
    "senses": [
      { "pos": "adj.", "zh": "地位较低的，初级的；年少的" },
      { "pos": "n.", "zh": "晚辈；（大学）三年级学生" }
    ]
  },
  {
    "id": "kite", "word": "kite", "phonetic": "/kaɪt/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "风筝" }
    ]
  },
  {
    "id": "culture", "word": "culture", "phonetic": "/ˈkʌltʃə/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "文化，文明；教养" }
    ]
  },
  {
    "id": "formation", "word": "formation", "phonetic": "/fɔːˈmeɪʃən/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "形成；构成；形成物" }
    ]
  },
  {
    "id": "explanation", "word": "explanation", "phonetic": "/ˌekspləˈneɪʃən/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "解释，说明；辩解" }
    ]
  },
  {
    "id": "artist", "word": "artist", "phonetic": "/ˈɑːtɪst/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "艺术家，美术家" }
    ]
  },
  {
    "id": "succeed", "word": "succeed", "phonetic": "/səkˈsiːd/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "成功；继承，接替" }
    ]
  },
  {
    "id": "rabbit", "word": "rabbit", "phonetic": "/ˈræbɪt/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "兔子，野兔" }
    ]
  },
  {
    "id": "output", "word": "output", "phonetic": "/ˈaʊtpʊt/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "产量；输出量；输出" }
    ]
  },
  {
    "id": "picnic", "word": "picnic", "phonetic": "/ˈpɪknɪk/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "郊游，野餐" },
      { "pos": "v.", "zh": "野餐" }
    ]
  },
  {
    "id": "application", "word": "application", "phonetic": "/ˌæplɪˈkeɪʃən/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "申请，申请书；应用，运用；应用程序" }
    ]
  },
  {
    "id": "recipient", "word": "recipient", "phonetic": "/rɪˈsɪpiənt/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "接受者，收件人" }
    ]
  },
  {
    "id": "eyebrow", "word": "eyebrow", "phonetic": "/ˈaɪbraʊ/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "眉毛" }
    ]
  },
  {
    "id": "lamp", "word": "lamp", "phonetic": "/læmp/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "灯" }
    ]
  },
  {
    "id": "vocabulary", "word": "vocabulary", "phonetic": "/vəˈkæbjʊləri/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "词汇表；词汇，语汇" }
    ]
  },
  {
    "id": "analyze", "word": "analyze", "phonetic": "/ˈænəlaɪz/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "分析，分解，解析" }
    ]
  },
  {
    "id": "caution", "word": "caution", "phonetic": "/ˈkɔːʃn/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "谨慎，小心；警告" },
      { "pos": "v.", "zh": "警告" }
    ]
  },
  {
    "id": "violate", "word": "violate", "phonetic": "/ˈvaɪəleɪt/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "违反，违背；侵犯" }
    ]
  },
  {
    "id": "physicist", "word": "physicist", "phonetic": "/ˈfɪzɪsɪst/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "物理学家" }
    ]
  },
  {
    "id": "interference", "word": "interference", "phonetic": "/ˌɪntəˈfɪərəns/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "干涉，干预；阻碍" }
    ]
  },
  {
    "id": "cock", "word": "cock", "phonetic": "/kɒk/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "公鸡；雄禽；旋塞" }
    ]
  },
  {
    "id": "global", "word": "global", "phonetic": "/ˈɡloʊbl/", "unit": 2,
    "senses": [
      { "pos": "adj.", "zh": "全球的；全面的" }
    ]
  },
  {
    "id": "oval", "word": "oval", "phonetic": "/ˈoʊvl/", "unit": 2,
    "senses": [
      { "pos": "adj.", "zh": "椭圆形的" },
      { "pos": "n.", "zh": "椭圆形" }
    ]
  },
  {
    "id": "pear", "word": "pear", "phonetic": "/peə/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "梨子，梨树" }
    ]
  },
  {
    "id": "studio", "word": "studio", "phonetic": "/ˈstuːdioʊ/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "工作室，画室；演播室，录音室" }
    ]
  },
  {
    "id": "investigate", "word": "investigate", "phonetic": "/ɪnˈvestɪɡeɪt/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "调查" }
    ]
  },
  {
    "id": "regard", "word": "regard", "phonetic": "/rɪˈɡɑːd/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "把…看作；尊敬" },
      { "pos": "n.", "zh": "尊重，关心；（常用复数）问候" }
    ]
  },
  {
    "id": "blank", "word": "blank", "phonetic": "/blæŋk/", "unit": 2,
    "senses": [
      { "pos": "adj.", "zh": "空白的" },
      { "pos": "n.", "zh": "空白" }
    ]
  },
  {
    "id": "offense", "word": "offense", "phonetic": "/əˈfens/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "犯法（行为）；冒犯，得罪" }
    ]
  },
  {
    "id": "abundance", "word": "abundance", "phonetic": "/əˈbʌndəns/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "大量，丰富" }
    ]
  },
  {
    "id": "bus", "word": "bus", "phonetic": "/bʌs/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "公共汽车" }
    ]
  },
  {
    "id": "popular", "word": "popular", "phonetic": "/ˈpɒpjʊlə/", "unit": 2,
    "senses": [
      { "pos": "adj.", "zh": "受欢迎的；民众的；流行的" }
    ]
  },
  {
    "id": "pride", "word": "pride", "phonetic": "/praɪd/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "骄傲，自豪；自尊心" },
      { "pos": "v.", "zh": "（和 oneself 连用）以…为荣" }
    ]
  },
  {
    "id": "marvel", "word": "marvel", "phonetic": "/ˈmɑːrvl/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "奇迹，令人惊奇的事" },
      { "pos": "v.", "zh": "感到惊奇" }
    ]
  },
  {
    "id": "everybody", "word": "everybody", "phonetic": "/ˈevribɒdi/", "unit": 2,
    "senses": [
      { "pos": "pron.", "zh": "每人，人人（同 everyone）" }
    ]
  },
  {
    "id": "interaction", "word": "interaction", "phonetic": "/ˌɪntərˈækʃən/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "相互作用；互动，交流" }
    ]
  },
  {
    "id": "such", "word": "such", "phonetic": "/sʌtʃ/", "unit": 2,
    "senses": [
      { "pos": "adj.", "zh": "这样的；如此的" },
      { "pos": "pron.", "zh": "这样的人（或事物）" }
    ]
  },
  {
    "id": "orphan", "word": "orphan", "phonetic": "/ˈɔːfən/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "孤儿" }
    ]
  },
  {
    "id": "editorial", "word": "editorial", "phonetic": "/ˌedɪˈtɔːriəl/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "社论" },
      { "pos": "adj.", "zh": "编辑的" }
    ]
  },
  {
    "id": "conclude", "word": "conclude", "phonetic": "/kənˈkluːd/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "推断出；结束" }
    ]
  },
  {
    "id": "diligent", "word": "diligent", "phonetic": "/ˈdɪlɪdʒənt/", "unit": 2,
    "senses": [
      { "pos": "adj.", "zh": "勤勉的，勤奋的" }
    ]
  },
  {
    "id": "temple", "word": "temple", "phonetic": "/ˈtempl/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "庙宇，寺院；神殿；太阳穴" }
    ]
  },
  {
    "id": "pollute", "word": "pollute", "phonetic": "/pəˈluːt/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "弄脏，污染，沾污" }
    ]
  },
  {
    "id": "listen", "word": "listen", "phonetic": "/ˈlɪsn/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "听，留神听；听从" }
    ]
  },
  {
    "id": "pork", "word": "pork", "phonetic": "/pɔːk/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "猪肉" }
    ]
  },
  {
    "id": "dialogue", "word": "dialogue", "phonetic": "/ˈdaɪəlɒɡ/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "对话，对白" }
    ]
  },
  {
    "id": "silent", "word": "silent", "phonetic": "/ˈsaɪlənt/", "unit": 2,
    "senses": [
      { "pos": "adj.", "zh": "沉默的；寂静无声的" }
    ]
  },
  {
    "id": "formal", "word": "formal", "phonetic": "/ˈfɔːməl/", "unit": 2,
    "senses": [
      { "pos": "adj.", "zh": "正式的；礼仪上的" }
    ]
  },
  {
    "id": "credit", "word": "credit", "phonetic": "/ˈkredɪt/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "信用贷款；信用；赞扬；学分" }
    ]
  },
  {
    "id": "shake", "word": "shake", "phonetic": "/ʃeɪk/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "摇动，抖动；使震动；握（手）" },
      { "pos": "n.", "zh": "摇动" }
    ]
  },
  {
    "id": "correct", "word": "correct", "phonetic": "/kəˈrekt/", "unit": 2,
    "senses": [
      { "pos": "adj.", "zh": "正确的" },
      { "pos": "v.", "zh": "纠正" }
    ]
  },
  {
    "id": "pursuit", "word": "pursuit", "phonetic": "/pəˈsjuːt/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "追赶；追求；职业，爱好" }
    ]
  },
  {
    "id": "recover", "word": "recover", "phonetic": "/rɪˈkʌvə/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "重新获得；挽回；恢复，康复" }
    ]
  },
  {
    "id": "horizon", "word": "horizon", "phonetic": "/həˈraɪzn/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "地平线；眼界，见识" }
    ]
  },
  {
    "id": "inspection", "word": "inspection", "phonetic": "/ɪnˈspekʃən/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "检查，审查；检阅" }
    ]
  },
  {
    "id": "technology", "word": "technology", "phonetic": "/tekˈnɒlədʒi/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "技术，科技；工艺" }
    ]
  },
  {
    "id": "atmospheric", "word": "atmospheric", "phonetic": "/ˌætməsˈferɪk/", "unit": 2,
    "senses": [
      { "pos": "adj.", "zh": "大气的；大气层的" }
    ]
  },
  {
    "id": "vague", "word": "vague", "phonetic": "/veɪɡ/", "unit": 2,
    "senses": [
      { "pos": "adj.", "zh": "模糊的，含糊的" }
    ]
  },
  {
    "id": "decade", "word": "decade", "phonetic": "/ˈdekeɪd/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "十年，十年期" }
    ]
  },
  {
    "id": "uncover", "word": "uncover", "phonetic": "/ʌnˈkʌvə/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "揭开…的盖子；揭露，发现" }
    ]
  },
  {
    "id": "education", "word": "education", "phonetic": "/ˌedjuˈkeɪʃən/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "教育；训导；教育学" }
    ]
  },
  {
    "id": "regulation", "word": "regulation", "phonetic": "/reɡjʊˈleɪʃən/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "规则，规章；管理" }
    ]
  },
  {
    "id": "destination", "word": "destination", "phonetic": "/ˌdestɪˈneɪʃən/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "目的地，终点；目标" }
    ]
  },
  {
    "id": "geometry", "word": "geometry", "phonetic": "/dʒɪˈɒmɪtri/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "几何，几何学" }
    ]
  },
  {
    "id": "aluminum", "word": "aluminum", "phonetic": "/ˌæljuːˈmɪnjəm/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "铝" }
    ]
  },
  {
    "id": "scope", "word": "scope", "phonetic": "/skəʊp/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "范围；余地，机会" }
    ]
  },
  {
    "id": "thumb", "word": "thumb", "phonetic": "/θʌm/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "（大）拇指" }
    ]
  },
  {
    "id": "all", "word": "all", "phonetic": "/ɔːl/", "unit": 2,
    "senses": [
      { "pos": "adj.", "zh": "全部的，所有的" },
      { "pos": "pron.", "zh": "全部，一切" },
      { "pos": "adv.", "zh": "完全，都" }
    ]
  },
  {
    "id": "bush", "word": "bush", "phonetic": "/bʊʃ/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "灌木，灌木丛，矮树" }
    ]
  },
  {
    "id": "fresh", "word": "fresh", "phonetic": "/freʃ/", "unit": 2,
    "senses": [
      { "pos": "adj.", "zh": "新的；新鲜的" }
    ]
  },
  {
    "id": "bulb", "word": "bulb", "phonetic": "/bʌlb/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "电灯泡；球状物" }
    ]
  },
  {
    "id": "possible", "word": "possible", "phonetic": "/ˈpɒsəbl/", "unit": 2,
    "senses": [
      { "pos": "adj.", "zh": "可能的；可能存在的" }
    ]
  },
  {
    "id": "nor", "word": "nor", "phonetic": "/nɔː/", "unit": 2,
    "senses": [
      { "pos": "conj.", "zh": "也不；不" }
    ]
  },
  {
    "id": "site", "word": "site", "phonetic": "/saɪt/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "地点，场所；工地，遗址；网站" }
    ]
  },
  {
    "id": "brief", "word": "brief", "phonetic": "/briːf/", "unit": 2,
    "senses": [
      { "pos": "adj.", "zh": "简短的；短暂的" },
      { "pos": "n.", "zh": "摘要，简报" },
      { "pos": "v.", "zh": "向…介绍情况" }
    ]
  },
  {
    "id": "tune", "word": "tune", "phonetic": "/tjuːn/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "曲调，调子；和谐" },
      { "pos": "v.", "zh": "调音；调（频道）" }
    ]
  },
  {
    "id": "ghost", "word": "ghost", "phonetic": "/ɡəʊst/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "鬼，灵魂；鬼魂" }
    ]
  },
  {
    "id": "expert", "word": "expert", "phonetic": "/ˈekspɜːt/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "专家" },
      { "pos": "adj.", "zh": "熟练的" }
    ]
  },
  {
    "id": "stomach", "word": "stomach", "phonetic": "/ˈstʌmək/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "胃；肚子；食欲" }
    ]
  },
  {
    "id": "side", "word": "side", "phonetic": "/saɪd/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "边，旁边；侧面；方面；（对立的）一方" }
    ]
  },
  {
    "id": "fool", "word": "fool", "phonetic": "/fuːl/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "蠢人，傻子" },
      { "pos": "v.", "zh": "欺骗" }
    ]
  },
  {
    "id": "seminar", "word": "seminar", "phonetic": "/ˈsemɪnɑːr/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "研讨会；（大学的）研讨课" }
    ]
  },
  {
    "id": "evil", "word": "evil", "phonetic": "/ˈiːvl/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "邪恶；祸害" },
      { "pos": "adj.", "zh": "坏的" }
    ]
  },
  {
    "id": "report", "word": "report", "phonetic": "/rɪˈpɔːt/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "报告；报道；举报" },
      { "pos": "n.", "zh": "报告；报道；成绩单" }
    ]
  },
  {
    "id": "job", "word": "job", "phonetic": "/dʒɒb/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "职业；工作；零活" }
    ]
  },
  {
    "id": "laboratory", "word": "laboratory", "phonetic": "/ˈlæbərətəri/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "实验室，研究室" }
    ]
  },
  {
    "id": "deck", "word": "deck", "phonetic": "/dek/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "甲板；舱面；层面" }
    ]
  },
  {
    "id": "mayor", "word": "mayor", "phonetic": "/meə/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "市长" }
    ]
  },
  {
    "id": "wander", "word": "wander", "phonetic": "/ˈwɒndə/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "漫游；迷路；离题" }
    ]
  },
  {
    "id": "spill", "word": "spill", "phonetic": "/spɪl/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "使溢出；溢出" }
    ]
  },
  {
    "id": "access", "word": "access", "phonetic": "/ˈækses/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "（使用某物的）机会，权利；通道" },
      { "pos": "v.", "zh": "访问，存取（计算机文件等）" }
    ]
  },
  {
    "id": "seldom", "word": "seldom", "phonetic": "/ˈseldəm/", "unit": 2,
    "senses": [
      { "pos": "adv.", "zh": "很少，不常，难得" }
    ]
  },
  {
    "id": "attorney", "word": "attorney", "phonetic": "/əˈtɜːrni/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "律师" }
    ]
  },
  {
    "id": "torch", "word": "torch", "phonetic": "/tɔːtʃ/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "火炬，火把；手电筒" }
    ]
  },
  {
    "id": "compute", "word": "compute", "phonetic": "/kəmˈpjuːt/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "计算，估计，估算" }
    ]
  },
  {
    "id": "dump", "word": "dump", "phonetic": "/dʌmp/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "倾卸，倾倒；倾销" }
    ]
  },
  {
    "id": "love", "word": "love", "phonetic": "/lʌv/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "爱，喜欢" },
      { "pos": "n.", "zh": "爱" }
    ]
  },
  {
    "id": "title", "word": "title", "phonetic": "/ˈtaɪtl/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "标题，题目；称号" }
    ]
  },
  {
    "id": "commerce", "word": "commerce", "phonetic": "/ˈkɒmɜːs/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "商业，贸易；社交" }
    ]
  },
  {
    "id": "disturb", "word": "disturb", "phonetic": "/dɪsˈtɜːb/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "打扰，扰乱；弄乱" }
    ]
  },
  {
    "id": "outset", "word": "outset", "phonetic": "/ˈaʊtset/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "开始，开端" }
    ]
  },
  {
    "id": "annoy", "word": "annoy", "phonetic": "/əˈnɔɪ/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "使恼怒；打搅" }
    ]
  },
  {
    "id": "damn", "word": "damn", "phonetic": "/dæm/", "unit": 2,
    "senses": [
      { "pos": "int.", "zh": "（粗话）该死，见鬼" },
      { "pos": "v.", "zh": "谴责，咒骂" }
    ]
  },
  {
    "id": "upload", "word": "upload", "phonetic": "/ˌʌpˈloʊd/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "上传" }
    ]
  },
  {
    "id": "collection", "word": "collection", "phonetic": "/kəˈlekʃən/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "搜集，收集；收藏品" }
    ]
  },
  {
    "id": "axis", "word": "axis", "phonetic": "/ˈæksɪs/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "轴，轴线；中心线" }
    ]
  },
  {
    "id": "cafe", "word": "cafe", "phonetic": "/ˈkæfeɪ/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "咖啡馆；小餐厅" }
    ]
  },
  {
    "id": "off", "word": "off", "phonetic": "/ɔːf/", "unit": 2,
    "senses": [
      { "pos": "adv.", "zh": "（离）开；（停）止；（脱、切）掉；休息，不上班" },
      { "pos": "prep.", "zh": "从…离开；从…脱落" }
    ]
  },
  {
    "id": "margin", "word": "margin", "phonetic": "/ˈmɑːdʒɪn/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "页边空白；边缘；差额；利润" }
    ]
  },
  {
    "id": "else", "word": "else", "phonetic": "/els/", "unit": 2,
    "senses": [
      { "pos": "adv.", "zh": "另外，其他；（和 or 连用）否则" }
    ]
  },
  {
    "id": "then", "word": "then", "phonetic": "/ðen/", "unit": 2,
    "senses": [
      { "pos": "adv.", "zh": "当时；然后；那么" }
    ]
  },
  {
    "id": "neighborhood", "word": "neighborhood", "phonetic": "/ˈneɪbəhʊd/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "街区，街坊；附近；（统称）邻居" }
    ]
  },
  {
    "id": "stack", "word": "stack", "phonetic": "/stæk/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "堆，垛" },
      { "pos": "v.", "zh": "堆积" }
    ]
  },
  {
    "id": "politics", "word": "politics", "phonetic": "/ˈpɒlɪtɪks/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "政治，政治学；政纲" }
    ]
  },
  {
    "id": "cat", "word": "cat", "phonetic": "/kæt/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "猫；猫科动物" }
    ]
  },
  {
    "id": "carpet", "word": "carpet", "phonetic": "/ˈkɑːpɪt/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "地毯，毡毯，毛毯" }
    ]
  },
  {
    "id": "coherence", "word": "coherence", "phonetic": "/koʊˈhɪrəns/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "连贯性，条理性" }
    ]
  },
  {
    "id": "colony", "word": "colony", "phonetic": "/ˈkɒləni/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "殖民地；侨居地" }
    ]
  },
  {
    "id": "peak", "word": "peak", "phonetic": "/piːk/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "山顶；顶点，高峰" },
      { "pos": "v.", "zh": "达到高峰" },
      { "pos": "adj.", "zh": "高峰时期的" }
    ]
  },
  {
    "id": "defy", "word": "defy", "phonetic": "/dɪˈfaɪ/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "违抗，反抗；使不可能" }
    ]
  },
  {
    "id": "doll", "word": "doll", "phonetic": "/dɑːl/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "玩偶，洋娃娃" }
    ]
  },
  {
    "id": "window", "word": "window", "phonetic": "/ˈwɪndəʊ/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "窗子，窗户，窗口" }
    ]
  },
  {
    "id": "thrust", "word": "thrust", "phonetic": "/θrʌst/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "猛推；插，刺" },
      { "pos": "n.", "zh": "猛推，刺；要点" }
    ]
  },
  {
    "id": "spy", "word": "spy", "phonetic": "/spaɪ/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "间谍，特务" },
      { "pos": "v.", "zh": "侦察" }
    ]
  },
  {
    "id": "day", "word": "day", "phonetic": "/deɪ/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "（一）天，白昼，白天" }
    ]
  },
  {
    "id": "poor", "word": "poor", "phonetic": "/pʊə/", "unit": 2,
    "senses": [
      { "pos": "adj.", "zh": "贫穷的；可怜的；差的，不好的；贫乏的" }
    ]
  },
  {
    "id": "diamond", "word": "diamond", "phonetic": "/ˈdaɪəmənd/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "钻石，金刚石；菱形" }
    ]
  },
  {
    "id": "bean", "word": "bean", "phonetic": "/biːn/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "豆，蚕豆" }
    ]
  },
  {
    "id": "not", "word": "not", "phonetic": "/nɒt/", "unit": 2,
    "senses": [
      { "pos": "adv.", "zh": "不，没有" }
    ]
  },
  {
    "id": "strike", "word": "strike", "phonetic": "/straɪk/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "打，击；使突然想到；给…深刻印象；罢工" },
      { "pos": "n.", "zh": "罢工；袭击" }
    ]
  },
  {
    "id": "license", "word": "license", "phonetic": "/ˈlaɪsəns/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "许可；执照" },
      { "pos": "v.", "zh": "准许" }
    ]
  },
  {
    "id": "dictation", "word": "dictation", "phonetic": "/dɪkˈteɪʃən/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "听写；口述" }
    ]
  },
  {
    "id": "guard", "word": "guard", "phonetic": "/ɡɑːd/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "守卫；看守" },
      { "pos": "n.", "zh": "卫兵" }
    ]
  },
  {
    "id": "bar", "word": "bar", "phonetic": "/bɑː/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "酒吧；条，棒；栅栏；障碍" },
      { "pos": "v.", "zh": "阻止，禁止" }
    ]
  },
  {
    "id": "forest", "word": "forest", "phonetic": "/ˈfɒrɪst/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "森林；森林地带" }
    ]
  },
  {
    "id": "outing", "word": "outing", "phonetic": "/ˈaʊtɪŋ/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "短途旅游，外出" }
    ]
  },
  {
    "id": "planet", "word": "planet", "phonetic": "/ˈplænɪt/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "行星" }
    ]
  },
  {
    "id": "employment", "word": "employment", "phonetic": "/ɪmˈplɔɪmənt/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "雇用，使用；工作" }
    ]
  },
  {
    "id": "activist", "word": "activist", "phonetic": "/ˈæktɪvɪst/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "积极分子，活动家" }
    ]
  },
  {
    "id": "hobby", "word": "hobby", "phonetic": "/ˈhɒbi/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "业余爱好，癖好" }
    ]
  },
  {
    "id": "fee", "word": "fee", "phonetic": "/fiː/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "费用；（律师、医生等的）酬金" }
    ]
  },
  {
    "id": "pattern", "word": "pattern", "phonetic": "/ˈpætən/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "图案，花样；模式，方式；样式" }
    ]
  },
  {
    "id": "sell", "word": "sell", "phonetic": "/sel/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "卖，销售" }
    ]
  },
  {
    "id": "luggage", "word": "luggage", "phonetic": "/ˈlʌɡɪdʒ/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "行李；皮箱，皮包" }
    ]
  },
  {
    "id": "myth", "word": "myth", "phonetic": "/mɪθ/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "神话；荒诞的说法，错误的观念" }
    ]
  },
  {
    "id": "candy", "word": "candy", "phonetic": "/ˈkændi/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "糖果；砂糖结晶" }
    ]
  },
  {
    "id": "mankind", "word": "mankind", "phonetic": "/mænˈkaɪnd/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "人类" }
    ]
  },
  {
    "id": "fare", "word": "fare", "phonetic": "/feə/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "车费，船费，票价" }
    ]
  },
  {
    "id": "highlight", "word": "highlight", "phonetic": "/ˈhaɪlaɪt/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "突出，强调" },
      { "pos": "n.", "zh": "最精彩的部分" }
    ]
  },
  {
    "id": "judgment", "word": "judgment", "phonetic": "/ˈdʒʌdʒmənt/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "判断（力）；看法，意见；审判，判决" }
    ]
  },
  {
    "id": "edition", "word": "edition", "phonetic": "/ɪˈdɪʃən/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "版，版本，版次" }
    ]
  },
  {
    "id": "soup", "word": "soup", "phonetic": "/suːp/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "汤" }
    ]
  },
  {
    "id": "dominant", "word": "dominant", "phonetic": "/ˈdɑːmɪnənt/", "unit": 2,
    "senses": [
      { "pos": "adj.", "zh": "占支配地位的，主要的" }
    ]
  },
  {
    "id": "delay", "word": "delay", "phonetic": "/dɪˈleɪ/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "推迟；耽搁" },
      { "pos": "n.", "zh": "延误，耽搁" }
    ]
  },
  {
    "id": "log", "word": "log", "phonetic": "/lɒɡ/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "原木，木头；日志，记录" },
      { "pos": "v.", "zh": "记录；（和 in 连用）登录" }
    ]
  },
  {
    "id": "segment", "word": "segment", "phonetic": "/ˈseɡmənt/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "部分，片段；（水果的）瓣" }
    ]
  },
  {
    "id": "invade", "word": "invade", "phonetic": "/ɪnˈveɪd/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "入侵，侵略；侵袭" }
    ]
  },
  {
    "id": "insure", "word": "insure", "phonetic": "/ɪnˈʃʊə/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "给…保险，投保" }
    ]
  },
  {
    "id": "submit", "word": "submit", "phonetic": "/səbˈmɪt/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "提交，呈交；使服从；服从" }
    ]
  },
  {
    "id": "database", "word": "database", "phonetic": "/ˈdeɪtəbeɪs/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "数据库" }
    ]
  },
  {
    "id": "intentional", "word": "intentional", "phonetic": "/ɪnˈtenʃənəl/", "unit": 2,
    "senses": [
      { "pos": "adj.", "zh": "故意的，有意识的" }
    ]
  },
  {
    "id": "ant", "word": "ant", "phonetic": "/ænt/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "蚂蚁" }
    ]
  },
  {
    "id": "homosexual", "word": "homosexual", "phonetic": "/ˌhoʊməˈsekʃuəl/", "unit": 2,
    "senses": [
      { "pos": "adj.", "zh": "同性恋的" },
      { "pos": "n.", "zh": "同性恋者" }
    ]
  },
  {
    "id": "construct", "word": "construct", "phonetic": "/kənˈstrʌkt/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "建造；建设；构筑" }
    ]
  },
  {
    "id": "aim", "word": "aim", "phonetic": "/eɪm/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "瞄准，针对；致力" },
      { "pos": "n.", "zh": "目标，目的" }
    ]
  },
  {
    "id": "composition", "word": "composition", "phonetic": "/kɒmpəˈzɪʃən/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "作文；（音乐等的）作品；构成，成分" }
    ]
  },
  {
    "id": "intermediate", "word": "intermediate", "phonetic": "/ˌɪntəˈmiːdjət/", "unit": 2,
    "senses": [
      { "pos": "adj.", "zh": "中间的，中级的" }
    ]
  },
  {
    "id": "ministry", "word": "ministry", "phonetic": "/ˈmɪnɪstri/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "（政府的）部" }
    ]
  },
  {
    "id": "discover", "word": "discover", "phonetic": "/dɪsˈkʌvə/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "发现；暴露，显示" }
    ]
  },
  {
    "id": "setting", "word": "setting", "phonetic": "/ˈsetɪŋ/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "环境；（小说等的）背景；（机器的）设置" }
    ]
  },
  {
    "id": "mechanic", "word": "mechanic", "phonetic": "/mɪˈkænɪk/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "机修工，技工" }
    ]
  },
  {
    "id": "fate", "word": "fate", "phonetic": "/feɪt/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "命运，天数" }
    ]
  },
  {
    "id": "flight", "word": "flight", "phonetic": "/flaɪt/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "航班；飞行；逃跑" }
    ]
  },
  {
    "id": "geology", "word": "geology", "phonetic": "/dʒiˈɑːlədʒi/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "地质学" }
    ]
  },
  {
    "id": "meal", "word": "meal", "phonetic": "/miːl/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "膳食，一餐" }
    ]
  },
  {
    "id": "utilize", "word": "utilize", "phonetic": "/ˈjuːtəlaɪz/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "利用" }
    ]
  },
  {
    "id": "cultivate", "word": "cultivate", "phonetic": "/ˈkʌltɪveɪt/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "耕；种植；培养" }
    ]
  },
  {
    "id": "wing", "word": "wing", "phonetic": "/wɪŋ/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "翅膀；机翼；（建筑物的）侧翼" }
    ]
  },
  {
    "id": "scandal", "word": "scandal", "phonetic": "/ˈskændl/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "丑闻，丑事" }
    ]
  },
  {
    "id": "lord", "word": "lord", "phonetic": "/lɔːd/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "贵族；上帝，基督" }
    ]
  },
  {
    "id": "on", "word": "on", "phonetic": "/ɒn/", "unit": 2,
    "senses": [
      { "pos": "prep.", "zh": "在…上；在（某天）；关于；通过，用（电话等）" },
      { "pos": "adv.", "zh": "继续，向前；开着；穿（戴）上" }
    ]
  },
  {
    "id": "bracket", "word": "bracket", "phonetic": "/ˈbrækɪt/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "括号；等级；支架" }
    ]
  },
  {
    "id": "energetic", "word": "energetic", "phonetic": "/ˌenərˈdʒetɪk/", "unit": 2,
    "senses": [
      { "pos": "adj.", "zh": "精力充沛的，积极的" }
    ]
  },
  {
    "id": "plane", "word": "plane", "phonetic": "/pleɪn/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "飞机；平面；水平" }
    ]
  },
  {
    "id": "datum", "word": "datum", "phonetic": "/ˈdeɪtəm/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "数据，资料（复数是 data）" }
    ]
  },
  {
    "id": "settlement", "word": "settlement", "phonetic": "/ˈsetlmənt/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "解决；殖民（地）；定居地" }
    ]
  },
  {
    "id": "toe", "word": "toe", "phonetic": "/təʊ/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "脚趾，足尖" }
    ]
  },
  {
    "id": "undergraduate", "word": "undergraduate", "phonetic": "/ˌʌndəˈɡrædjuɪt/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "大学本科生" }
    ]
  },
  {
    "id": "disappoint", "word": "disappoint", "phonetic": "/ˌdɪsəˈpɔɪnt/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "使失望，使受挫折" }
    ]
  },
  {
    "id": "value", "word": "value", "phonetic": "/ˈvæljuː/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "价值；价格" },
      { "pos": "v.", "zh": "评价；重视，珍视" }
    ]
  },
  {
    "id": "criticism", "word": "criticism", "phonetic": "/ˈkrɪtɪsɪzəm/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "批评；批判；评论" }
    ]
  },
  {
    "id": "valley", "word": "valley", "phonetic": "/ˈvæli/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "（山）谷，溪谷；流域" }
    ]
  },
  {
    "id": "chef", "word": "chef", "phonetic": "/ʃef/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "厨师，主厨" }
    ]
  },
  {
    "id": "remainder", "word": "remainder", "phonetic": "/rɪˈmeɪndər/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "剩余部分，其余的人或物" }
    ]
  },
  {
    "id": "omit", "word": "omit", "phonetic": "/əˈmɪt/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "省略，省去；遗漏" }
    ]
  },
  {
    "id": "companion", "word": "companion", "phonetic": "/kəmˈpænjən/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "同伴；共事者；伴侣" }
    ]
  },
  {
    "id": "scout", "word": "scout", "phonetic": "/skaʊt/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "侦察员；童子军" },
      { "pos": "v.", "zh": "侦察，搜寻" }
    ]
  },
  {
    "id": "source", "word": "source", "phonetic": "/sɔːs/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "来源，出处；根源；河流的源头" }
    ]
  },
  {
    "id": "pavement", "word": "pavement", "phonetic": "/ˈpeɪvmənt/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "（英）人行道；（美）路面" }
    ]
  },
  {
    "id": "vehicle", "word": "vehicle", "phonetic": "/ˈviːɪkl/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "车辆，机动车" }
    ]
  },
  {
    "id": "capable", "word": "capable", "phonetic": "/ˈkeɪpəbl/", "unit": 2,
    "senses": [
      { "pos": "adj.", "zh": "有能力的，有才能的" }
    ]
  },
  {
    "id": "chat", "word": "chat", "phonetic": "/tʃæt/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "聊天，闲谈" },
      { "pos": "n.", "zh": "聊天，闲谈" }
    ]
  },
  {
    "id": "import", "word": "import", "phonetic": "v. /ɪmˈpɔːt/；n. /ˈɪmpɔːt/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "输入，进口" },
      { "pos": "n.", "zh": "输入，进口" }
    ]
  },
  {
    "id": "wealth", "word": "wealth", "phonetic": "/welθ/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "财富，财产；丰富" }
    ]
  },
  {
    "id": "salt", "word": "salt", "phonetic": "/sɔːlt/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "盐；盐类" },
      { "pos": "v.", "zh": "加盐于" }
    ]
  },
  {
    "id": "situation", "word": "situation", "phonetic": "/ˌsɪtjʊˈeɪʃən/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "情况，形势；处境；（建筑物等的）位置" }
    ]
  },
  {
    "id": "filter", "word": "filter", "phonetic": "/ˈfɪltə/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "过滤" },
      { "pos": "n.", "zh": "过滤器；滤纸" }
    ]
  },
  {
    "id": "daylight", "word": "daylight", "phonetic": "/ˈdeɪlaɪt/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "白昼，日光；黎明" }
    ]
  },
  {
    "id": "teach", "word": "teach", "phonetic": "/tiːtʃ/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "教，讲授；教书；教育，使懂得" }
    ]
  },
  {
    "id": "coffee", "word": "coffee", "phonetic": "/ˈkɒfi/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "咖啡，咖啡茶" }
    ]
  },
  {
    "id": "flu", "word": "flu", "phonetic": "/fluː/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "流行性感冒" }
    ]
  },
  {
    "id": "reluctant", "word": "reluctant", "phonetic": "/rɪˈlʌktənt/", "unit": 2,
    "senses": [
      { "pos": "adj.", "zh": "不愿的，勉强的" }
    ]
  },
  {
    "id": "trousers", "word": "trousers", "phonetic": "/ˈtraʊzəz/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "裤子，长裤" }
    ]
  },
  {
    "id": "coarse", "word": "coarse", "phonetic": "/kɔːs/", "unit": 2,
    "senses": [
      { "pos": "adj.", "zh": "粗的，粗糙的；粗俗的" }
    ]
  },
  {
    "id": "preface", "word": "preface", "phonetic": "/ˈprefɪs/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "序言，前言，引语" }
    ]
  },
  {
    "id": "dress", "word": "dress", "phonetic": "/dres/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "连衣裙；服装" },
      { "pos": "v.", "zh": "穿衣；给…穿衣；打扮" }
    ]
  },
  {
    "id": "yard", "word": "yard", "phonetic": "/jɑːd/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "院子，庭院；场地" },
      { "pos": "n.", "zh": "码（长度单位）" }
    ]
  },
  {
    "id": "river", "word": "river", "phonetic": "/ˈrɪvə/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "江，河，水道" }
    ]
  },
  {
    "id": "per", "word": "per", "phonetic": "/pɜː/", "unit": 2,
    "senses": [
      { "pos": "prep.", "zh": "每" }
    ]
  },
  {
    "id": "sticky", "word": "sticky", "phonetic": "/ˈstɪki/", "unit": 2,
    "senses": [
      { "pos": "adj.", "zh": "粘性的；胶粘的" }
    ]
  },
  {
    "id": "blend", "word": "blend", "phonetic": "/blend/", "unit": 2,
    "senses": [
      { "pos": "v.", "zh": "混合；融合" },
      { "pos": "n.", "zh": "混合物" }
    ]
  },
  {
    "id": "employee", "word": "employee", "phonetic": "/ˌemplɔɪˈiː/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "受雇者，雇员，雇工" }
    ]
  },
  {
    "id": "wooden", "word": "wooden", "phonetic": "/ˈwʊdn/", "unit": 2,
    "senses": [
      { "pos": "adj.", "zh": "木制的；呆板的" }
    ]
  },
  {
    "id": "stocking", "word": "stocking", "phonetic": "/ˈstɒkɪŋ/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "长（统）袜" }
    ]
  },
  {
    "id": "its", "word": "its", "phonetic": "/ɪts/", "unit": 2,
    "senses": [
      { "pos": "pron.", "zh": "它的" }
    ]
  },
  {
    "id": "marshal", "word": "marshal", "phonetic": "/ˈmɑːrʃl/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "元帅；（美国的）执法官；典礼官" }
    ]
  },
  {
    "id": "golf", "word": "golf", "phonetic": "/ɡɒlf/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "高尔夫球" }
    ]
  },
  {
    "id": "hill", "word": "hill", "phonetic": "/hɪl/", "unit": 2,
    "senses": [
      { "pos": "n.", "zh": "小山，山岗；丘陵" }
    ]
  },
  // ==================== List 3 ====================
  {
    "id": "office", "word": "office", "phonetic": "/ˈɒfɪs/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "办公室；（政府）部门；公职，职务" }
    ]
  },
  {
    "id": "recognize", "word": "recognize", "phonetic": "/ˈrekəɡnaɪz/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "认识，认出；承认" }
    ]
  },
  {
    "id": "relative", "word": "relative", "phonetic": "/ˈrelətɪv/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "有关系的；相对的" },
      { "pos": "n.", "zh": "亲属，亲戚" }
    ]
  },
  {
    "id": "immense", "word": "immense", "phonetic": "/ɪˈmens/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "巨大的；极好的" }
    ]
  },
  {
    "id": "much", "word": "much", "phonetic": "/mʌtʃ/", "unit": 3,
    "senses": [
      { "pos": "adv.", "zh": "非常，很；（和比较级连用）…得多" },
      { "pos": "adj.", "zh": "（和不可数名词连用）许多的" },
      { "pos": "pron.", "zh": "许多，大量" }
    ]
  },
  {
    "id": "insert", "word": "insert", "phonetic": "/ɪnˈsɜːt/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "插入；嵌入；登载" }
    ]
  },
  {
    "id": "swallow", "word": "swallow", "phonetic": "/ˈswɒləʊ/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "吞下，咽下" },
      { "pos": "n.", "zh": "燕子" }
    ]
  },
  {
    "id": "hardware", "word": "hardware", "phonetic": "/ˈhɑːdweə/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "五金器具；硬件" }
    ]
  },
  {
    "id": "considerate", "word": "considerate", "phonetic": "/kənˈsɪdərɪt/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "考虑周到的；体谅的" }
    ]
  },
  {
    "id": "wholly", "word": "wholly", "phonetic": "/ˈhəʊli/", "unit": 3,
    "senses": [
      { "pos": "adv.", "zh": "完全地，全部" }
    ]
  },
  {
    "id": "nickel", "word": "nickel", "phonetic": "/ˈnɪkl/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "镍；（美国、加拿大的）五分硬币" }
    ]
  },
  {
    "id": "peace", "word": "peace", "phonetic": "/piːs/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "和平；和睦；平静" }
    ]
  },
  {
    "id": "audio", "word": "audio", "phonetic": "/ˈɔːdioʊ/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "声音的，录音的" },
      { "pos": "n.", "zh": "音频" }
    ]
  },
  {
    "id": "highway", "word": "highway", "phonetic": "/ˈhaɪweɪ/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "公路；大路" }
    ]
  },
  {
    "id": "spread", "word": "spread", "phonetic": "/spred/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "展开；传播，蔓延；涂，抹" },
      { "pos": "n.", "zh": "传播，蔓延" }
    ]
  },
  {
    "id": "deteriorate", "word": "deteriorate", "phonetic": "/dɪˈtɪriəreɪt/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "恶化，变坏" }
    ]
  },
  {
    "id": "mere", "word": "mere", "phonetic": "/mɪə/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "仅仅的；纯粹的" }
    ]
  },
  {
    "id": "pint", "word": "pint", "phonetic": "/paɪnt/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "品脱" }
    ]
  },
  {
    "id": "plug", "word": "plug", "phonetic": "/plʌɡ/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "塞子；插头" },
      { "pos": "v.", "zh": "塞住；（和 in 连用）插上电源" }
    ]
  },
  {
    "id": "comprehensive", "word": "comprehensive", "phonetic": "/ˌkɒmprɪˈhensɪv/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "全面的，综合的；理解的" }
    ]
  },
  {
    "id": "technical", "word": "technical", "phonetic": "/ˈteknɪkəl/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "技术的，工艺的" }
    ]
  },
  {
    "id": "reduce", "word": "reduce", "phonetic": "/rɪˈdjuːs/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "减少，减小；简化" }
    ]
  },
  {
    "id": "loophole", "word": "loophole", "phonetic": "/ˈluːphoʊl/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "（法律等的）漏洞，空子" }
    ]
  },
  {
    "id": "dental", "word": "dental", "phonetic": "/ˈdentl/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "牙齿的，牙科的" }
    ]
  },
  {
    "id": "cube", "word": "cube", "phonetic": "/kjuːb/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "立方形；立方" }
    ]
  },
  {
    "id": "phase", "word": "phase", "phonetic": "/feɪz/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "阶段；方面；相位" }
    ]
  },
  {
    "id": "innocence", "word": "innocence", "phonetic": "/ˈɪnəsns/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "清白，无罪；天真" }
    ]
  },
  {
    "id": "odor", "word": "odor", "phonetic": "/ˈəʊdə/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "气味，香气；味道" }
    ]
  },
  {
    "id": "yourself", "word": "yourself", "phonetic": "/jɔːˈself/", "unit": 3,
    "senses": [
      { "pos": "pron.", "zh": "你自己；你亲自" }
    ]
  },
  {
    "id": "automation", "word": "automation", "phonetic": "/ɔːtəˈmeɪʃən/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "自动，自动化" }
    ]
  },
  {
    "id": "initiative", "word": "initiative", "phonetic": "/ɪˈnɪʃətɪv/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "主动性；倡议，新方案" }
    ]
  },
  {
    "id": "panic", "word": "panic", "phonetic": "/ˈpænɪk/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "恐慌，惊慌" },
      { "pos": "v.", "zh": "惊慌失措" }
    ]
  },
  {
    "id": "nuclear", "word": "nuclear", "phonetic": "/ˈnjuːkliə/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "原子核的；核心的" }
    ]
  },
  {
    "id": "walk", "word": "walk", "phonetic": "/wɔːk/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "走，步行；陪…走，遛（狗）" },
      { "pos": "n.", "zh": "散步；步行" }
    ]
  },
  {
    "id": "album", "word": "album", "phonetic": "/ˈælbəm/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "相册；（音乐）专辑" }
    ]
  },
  {
    "id": "apart", "word": "apart", "phonetic": "/əˈpɑːt/", "unit": 3,
    "senses": [
      { "pos": "adv.", "zh": "相隔；分开；除去" }
    ]
  },
  {
    "id": "baseball", "word": "baseball", "phonetic": "/ˈbeɪsbɔːl/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "棒球（运动）" }
    ]
  },
  {
    "id": "opinion", "word": "opinion", "phonetic": "/əˈpɪnjən/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "意见，看法，主张" }
    ]
  },
  {
    "id": "forget", "word": "forget", "phonetic": "/fəˈɡet/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "忘记，遗忘" }
    ]
  },
  {
    "id": "dying", "word": "dying", "phonetic": "/ˈdaɪɪŋ/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "垂死的；临终的" }
    ]
  },
  {
    "id": "superior", "word": "superior", "phonetic": "/sjuːˈpɪəriə/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "更好的，优越的；上级的" },
      { "pos": "n.", "zh": "上级" }
    ]
  },
  {
    "id": "twelfth", "word": "twelfth", "phonetic": "/twelfθ/", "unit": 3,
    "senses": [
      { "pos": "num.", "zh": "第十二" }
    ]
  },
  {
    "id": "camel", "word": "camel", "phonetic": "/ˈkæməl/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "骆驼" }
    ]
  },
  {
    "id": "purchase", "word": "purchase", "phonetic": "/ˈpɜːtʃəs/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "买，购买" },
      { "pos": "v.", "zh": "买" }
    ]
  },
  {
    "id": "thin", "word": "thin", "phonetic": "/θɪn/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "薄的；淡的；瘦的" },
      { "pos": "v.", "zh": "变薄" }
    ]
  },
  {
    "id": "literary", "word": "literary", "phonetic": "/ˈlɪtərəri/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "文学（上）的" }
    ]
  },
  {
    "id": "ancestor", "word": "ancestor", "phonetic": "/ˈænsestə/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "祖宗，祖先" }
    ]
  },
  {
    "id": "tonight", "word": "tonight", "phonetic": "/təˈnaɪt/", "unit": 3,
    "senses": [
      { "pos": "adv.", "zh": "在今夜" },
      { "pos": "n.", "zh": "今夜" }
    ]
  },
  {
    "id": "aisle", "word": "aisle", "phonetic": "/aɪl/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "过道，走廊" }
    ]
  },
  {
    "id": "forty", "word": "forty", "phonetic": "/ˈfɔːti/", "unit": 3,
    "senses": [
      { "pos": "num.", "zh": "四十，四十个" }
    ]
  },
  {
    "id": "anywhere", "word": "anywhere", "phonetic": "/ˈeniweə/", "unit": 3,
    "senses": [
      { "pos": "adv.", "zh": "在任何地方；（用于疑问句、否定句）什么地方" }
    ]
  },
  {
    "id": "shoot", "word": "shoot", "phonetic": "/ʃuːt/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "射击，发射；拍摄；投篮，射门" },
      { "pos": "n.", "zh": "嫩芽；拍摄" }
    ]
  },
  {
    "id": "mouth", "word": "mouth", "phonetic": "/maʊθ/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "嘴，口，口腔" }
    ]
  },
  {
    "id": "addition", "word": "addition", "phonetic": "/əˈdɪʃən/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "加，加法；附加物" }
    ]
  },
  {
    "id": "anticipate", "word": "anticipate", "phonetic": "/ænˈtɪsɪpeɪt/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "预料，预期，期望" }
    ]
  },
  {
    "id": "absence", "word": "absence", "phonetic": "/ˈæbsəns/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "缺席，不在场；缺乏" }
    ]
  },
  {
    "id": "gulf", "word": "gulf", "phonetic": "/ɡʌlf/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "海湾" }
    ]
  },
  {
    "id": "steep", "word": "steep", "phonetic": "/stiːp/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "险峻的，陡峭的" }
    ]
  },
  {
    "id": "ambulance", "word": "ambulance", "phonetic": "/ˈæmbjʊləns/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "救护车" }
    ]
  },
  {
    "id": "stimulate", "word": "stimulate", "phonetic": "/ˈstɪmjʊleɪt/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "刺激，激励，激发" }
    ]
  },
  {
    "id": "breeze", "word": "breeze", "phonetic": "/briːz/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "微风，和风" }
    ]
  },
  {
    "id": "cheek", "word": "cheek", "phonetic": "/tʃiːk/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "面颊，脸蛋" }
    ]
  },
  {
    "id": "crush", "word": "crush", "phonetic": "/krʌʃ/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "压碎，碾碎；镇压" }
    ]
  },
  {
    "id": "whether", "word": "whether", "phonetic": "/ˈweðə/", "unit": 3,
    "senses": [
      { "pos": "conj.", "zh": "是否" }
    ]
  },
  {
    "id": "trail", "word": "trail", "phonetic": "/treɪl/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "痕迹；小径" },
      { "pos": "v.", "zh": "跟踪" }
    ]
  },
  {
    "id": "instead", "word": "instead", "phonetic": "/ɪnˈsted/", "unit": 3,
    "senses": [
      { "pos": "adv.", "zh": "代替，顶替；反而" }
    ]
  },
  {
    "id": "vendor", "word": "vendor", "phonetic": "/ˈvendər/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "小贩，摊贩；（房屋等的）卖主" }
    ]
  },
  {
    "id": "hope", "word": "hope", "phonetic": "/həʊp/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "希望" },
      { "pos": "v.", "zh": "希望" }
    ]
  },
  {
    "id": "mature", "word": "mature", "phonetic": "/məˈtjʊə/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "成熟的" },
      { "pos": "v.", "zh": "使成熟" }
    ]
  },
  {
    "id": "win", "word": "win", "phonetic": "/wɪn/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "获胜，赢；赢得" }
    ]
  },
  {
    "id": "explain", "word": "explain", "phonetic": "/ɪksˈpleɪn/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "解释；为…辩解" }
    ]
  },
  {
    "id": "clerk", "word": "clerk", "phonetic": "/klɑːk/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "店员；办事员，职员" }
    ]
  },
  {
    "id": "vote", "word": "vote", "phonetic": "/vəʊt/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "投票，选举" },
      { "pos": "n.", "zh": "投票，表决；选票" }
    ]
  },
  {
    "id": "airline", "word": "airline", "phonetic": "/ˈeəlaɪn/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "航空公司；航线" }
    ]
  },
  {
    "id": "let", "word": "let", "phonetic": "/let/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "允许，让；使" }
    ]
  },
  {
    "id": "beside", "word": "beside", "phonetic": "/bɪˈsaɪd/", "unit": 3,
    "senses": [
      { "pos": "prep.", "zh": "在…旁边" }
    ]
  },
  {
    "id": "imagination", "word": "imagination", "phonetic": "/ɪˌmædʒɪˈneɪʃən/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "想象（力）；空想" }
    ]
  },
  {
    "id": "marvelous", "word": "marvelous", "phonetic": "/ˈmɑːvələs/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "奇迹般的；了不起的" }
    ]
  },
  {
    "id": "peril", "word": "peril", "phonetic": "/ˈperəl/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "（严重的）危险" }
    ]
  },
  {
    "id": "continuous", "word": "continuous", "phonetic": "/kənˈtɪnjuəs/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "连续不断的，持续的" }
    ]
  },
  {
    "id": "separation", "word": "separation", "phonetic": "/sepəˈreɪʃən/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "分离，分开；分居" }
    ]
  },
  {
    "id": "baggage", "word": "baggage", "phonetic": "/ˈbæɡɪdʒ/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "行李" }
    ]
  },
  {
    "id": "honest", "word": "honest", "phonetic": "/ˈɒnɪst/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "诚实的；坦率的" }
    ]
  },
  {
    "id": "lag", "word": "lag", "phonetic": "/læɡ/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "落后，走得慢" },
      { "pos": "n.", "zh": "落后；（时间上的）间隔" }
    ]
  },
  {
    "id": "suit", "word": "suit", "phonetic": "/sjuːt/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "一套衣服；诉讼" },
      { "pos": "v.", "zh": "适合" }
    ]
  },
  {
    "id": "write", "word": "write", "phonetic": "/raɪt/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "写；写作；写信（给）" }
    ]
  },
  {
    "id": "ambition", "word": "ambition", "phonetic": "/æmˈbɪʃən/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "雄心，抱负，野心" }
    ]
  },
  {
    "id": "installment", "word": "installment", "phonetic": "/ɪnˈstɔːlmənt/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "分期付款（的一期）；（连载的）一集" }
    ]
  },
  {
    "id": "growth", "word": "growth", "phonetic": "/ɡrəʊθ/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "增长；增长量；生长" }
    ]
  },
  {
    "id": "hip", "word": "hip", "phonetic": "/hɪp/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "臀部，髋部" },
      { "pos": "adj.", "zh": "时髦的" }
    ]
  },
  {
    "id": "singer", "word": "singer", "phonetic": "/ˈsɪŋə/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "歌唱家，歌手" }
    ]
  },
  {
    "id": "deer", "word": "deer", "phonetic": "/dɪə/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "鹿" }
    ]
  },
  {
    "id": "fifteen", "word": "fifteen", "phonetic": "/ˌfɪfˈtiːn/", "unit": 3,
    "senses": [
      { "pos": "num.", "zh": "十五；十五个" }
    ]
  },
  {
    "id": "whoever", "word": "whoever", "phonetic": "/huːˈevə/", "unit": 3,
    "senses": [
      { "pos": "pron.", "zh": "谁；无论谁" }
    ]
  },
  {
    "id": "idiom", "word": "idiom", "phonetic": "/ˈɪdiəm/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "习语，成语" }
    ]
  },
  {
    "id": "prime", "word": "prime", "phonetic": "/praɪm/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "首要的；最好的" },
      { "pos": "n.", "zh": "全盛时期，壮年" }
    ]
  },
  {
    "id": "gold", "word": "gold", "phonetic": "/ɡəʊld/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "金；钱财" },
      { "pos": "adj.", "zh": "金制的" }
    ]
  },
  {
    "id": "person", "word": "person", "phonetic": "/ˈpɜːsn/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "人；人身；本人" }
    ]
  },
  {
    "id": "surrender", "word": "surrender", "phonetic": "/səˈrendə/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "交出；投降" }
    ]
  },
  {
    "id": "solvent", "word": "solvent", "phonetic": "/ˈsɑːlvənt/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "溶剂" },
      { "pos": "adj.", "zh": "有偿付能力的" }
    ]
  },
  {
    "id": "president", "word": "president", "phonetic": "/ˈprezɪdənt/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "总统；校长；会长" }
    ]
  },
  {
    "id": "triangular", "word": "triangular", "phonetic": "/traɪˈæŋɡjələr/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "三角形的；三方的" }
    ]
  },
  {
    "id": "means", "word": "means", "phonetic": "/miːnz/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "方法，手段，工具" }
    ]
  },
  {
    "id": "garden", "word": "garden", "phonetic": "/ˈɡɑːdn/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "花园，菜园；公园" }
    ]
  },
  {
    "id": "spark", "word": "spark", "phonetic": "/spɑːk/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "火花，火星" },
      { "pos": "v.", "zh": "引发，触发" }
    ]
  },
  {
    "id": "darling", "word": "darling", "phonetic": "/ˈdɑːlɪŋ/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "亲爱的人；宠儿" }
    ]
  },
  {
    "id": "fox", "word": "fox", "phonetic": "/fɔːks/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "狐狸；狡猾的人" }
    ]
  },
  {
    "id": "doom", "word": "doom", "phonetic": "/duːm/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "厄运，毁灭" },
      { "pos": "v.", "zh": "注定（失败、死亡等）" }
    ]
  },
  {
    "id": "town", "word": "town", "phonetic": "/taʊn/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "镇，市镇，城镇" }
    ]
  },
  {
    "id": "waist", "word": "waist", "phonetic": "/weɪst/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "腰，腰部" }
    ]
  },
  {
    "id": "silver", "word": "silver", "phonetic": "/ˈsɪlvə/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "银；银器" },
      { "pos": "adj.", "zh": "银的；银色的" }
    ]
  },
  {
    "id": "bay", "word": "bay", "phonetic": "/beɪ/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "湾；山脉中的凹处" }
    ]
  },
  {
    "id": "hate", "word": "hate", "phonetic": "/heɪt/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "恨，憎恨；讨厌" },
      { "pos": "n.", "zh": "仇恨" }
    ]
  },
  {
    "id": "trace", "word": "trace", "phonetic": "/treɪs/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "痕迹；丝毫" },
      { "pos": "v.", "zh": "追溯；查出，追踪" }
    ]
  },
  {
    "id": "beautiful", "word": "beautiful", "phonetic": "/ˈbjuːtəfʊl/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "美的，美丽的" }
    ]
  },
  {
    "id": "award", "word": "award", "phonetic": "/əˈwɔːd/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "奖，奖品" },
      { "pos": "v.", "zh": "授予，颁发；判给" }
    ]
  },
  {
    "id": "minute", "word": "minute", "phonetic": "n. /ˈmɪnɪt/；adj. /maɪˈnjuːt/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "分，分钟；一会儿" },
      { "pos": "adj.", "zh": "微细的；详细的" }
    ]
  },
  {
    "id": "magnetic", "word": "magnetic", "phonetic": "/mæɡˈnetɪk/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "磁的，有吸引力的" }
    ]
  },
  {
    "id": "fountain", "word": "fountain", "phonetic": "/ˈfaʊntɪn/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "泉水，喷泉；源泉" }
    ]
  },
  {
    "id": "interest", "word": "interest", "phonetic": "/ˈɪntrɪst/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "兴趣；利益；利息" },
      { "pos": "v.", "zh": "使感兴趣" }
    ]
  },
  {
    "id": "purity", "word": "purity", "phonetic": "/ˈpjʊərɪti/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "纯净；纯洁；纯度" }
    ]
  },
  {
    "id": "enormous", "word": "enormous", "phonetic": "/ɪˈnɔːməs/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "巨大的，庞大的（同 huge）" }
    ]
  },
  {
    "id": "trademark", "word": "trademark", "phonetic": "/ˈtreɪdmɑːrk/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "商标；（人的）特征，标志" }
    ]
  },
  {
    "id": "gracious", "word": "gracious", "phonetic": "/ˈɡreɪʃəs/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "有礼貌的；仁慈的" }
    ]
  },
  {
    "id": "fond", "word": "fond", "phonetic": "/fɒnd/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "喜爱的；溺爱的" }
    ]
  },
  {
    "id": "academic", "word": "academic", "phonetic": "/ˌækəˈdemɪk/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "学术的；学校的；学业的" },
      { "pos": "n.", "zh": "大学教师，学者" }
    ]
  },
  {
    "id": "width", "word": "width", "phonetic": "/wɪdθ/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "宽阔，广阔；宽度" }
    ]
  },
  {
    "id": "arrange", "word": "arrange", "phonetic": "/əˈreɪndʒ/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "安排；筹备；整理，排列" }
    ]
  },
  {
    "id": "fat", "word": "fat", "phonetic": "/fæt/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "胖的，肥的" },
      { "pos": "n.", "zh": "脂肪，肥肉" }
    ]
  },
  {
    "id": "circuit", "word": "circuit", "phonetic": "/ˈsɜːkɪt/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "电路；环行；巡行" }
    ]
  },
  {
    "id": "puzzle", "word": "puzzle", "phonetic": "/ˈpʌzl/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "难题，谜；拼图游戏" },
      { "pos": "v.", "zh": "使迷惑" }
    ]
  },
  {
    "id": "vain", "word": "vain", "phonetic": "/veɪn/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "徒劳的；自负的" }
    ]
  },
  {
    "id": "jump", "word": "jump", "phonetic": "/dʒʌmp/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "跳；猛增；跳过" },
      { "pos": "n.", "zh": "跳；猛增" }
    ]
  },
  {
    "id": "distinct", "word": "distinct", "phonetic": "/dɪsˈtɪŋkt/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "不同的；清楚的，明显的" }
    ]
  },
  {
    "id": "seizure", "word": "seizure", "phonetic": "/ˈsiːʒər/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "没收，夺取；（疾病的）突然发作" }
    ]
  },
  {
    "id": "cycle", "word": "cycle", "phonetic": "/ˈsaɪkl/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "循环，周期；自行车" },
      { "pos": "v.", "zh": "骑自行车" }
    ]
  },
  {
    "id": "rest", "word": "rest", "phonetic": "/rest/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "休息；安静；静止" },
      { "pos": "v.", "zh": "休息" },
      { "pos": "n.", "zh": "剩余部分；其余的人" }
    ]
  },
  {
    "id": "associate", "word": "associate", "phonetic": "v. /əˈsəʊʃieɪt/；n. /əˈsəʊʃiət/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "把…联系起来；交往" },
      { "pos": "n.", "zh": "伙伴，同事" }
    ]
  },
  {
    "id": "straw", "word": "straw", "phonetic": "/strɔː/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "稻草，麦秆；吸管" }
    ]
  },
  {
    "id": "sponsor", "word": "sponsor", "phonetic": "/ˈspɒnsə/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "发起者；赞助人" },
      { "pos": "v.", "zh": "发起；赞助" }
    ]
  },
  {
    "id": "wise", "word": "wise", "phonetic": "/waɪz/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "有智慧的，聪明的" }
    ]
  },
  {
    "id": "crisis", "word": "crisis", "phonetic": "/ˈkraɪsɪs/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "危机；存亡之际" }
    ]
  },
  {
    "id": "glorious", "word": "glorious", "phonetic": "/ˈɡlɔːriəs/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "光荣的；壮丽的" }
    ]
  },
  {
    "id": "casual", "word": "casual", "phonetic": "/ˈkæʒuəl/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "随便的，非正式的；偶然的" }
    ]
  },
  {
    "id": "glue", "word": "glue", "phonetic": "/ɡluː/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "胶，胶水" },
      { "pos": "v.", "zh": "胶合" }
    ]
  },
  {
    "id": "free", "word": "free", "phonetic": "/friː/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "自由的；免费的；空闲的" },
      { "pos": "v.", "zh": "释放，使自由" }
    ]
  },
  {
    "id": "direction", "word": "direction", "phonetic": "/dɪˈrekʃən/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "方向，方位；指导；（常用复数）使用说明" }
    ]
  },
  {
    "id": "intention", "word": "intention", "phonetic": "/ɪnˈtenʃən/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "意图，意向，目的" }
    ]
  },
  {
    "id": "eighty", "word": "eighty", "phonetic": "/ˈeɪti/", "unit": 3,
    "senses": [
      { "pos": "num.", "zh": "八十，八十个" }
    ]
  },
  {
    "id": "prevalent", "word": "prevalent", "phonetic": "/ˈprevələnt/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "流行的，普遍的" }
    ]
  },
  {
    "id": "skeleton", "word": "skeleton", "phonetic": "/ˈskelɪtn/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "骨骼，骨架；梗概" }
    ]
  },
  {
    "id": "cherish", "word": "cherish", "phonetic": "/ˈtʃerɪʃ/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "珍爱，珍惜；怀有" }
    ]
  },
  {
    "id": "yell", "word": "yell", "phonetic": "/jel/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "叫喊" }
    ]
  },
  {
    "id": "sale", "word": "sale", "phonetic": "/seɪl/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "卖；拍卖；销售额" }
    ]
  },
  {
    "id": "irrigate", "word": "irrigate", "phonetic": "/ˈɪrɪɡeɪt/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "灌溉" }
    ]
  },
  {
    "id": "why", "word": "why", "phonetic": "/waɪ/", "unit": 3,
    "senses": [
      { "pos": "adv.", "zh": "为什么" }
    ]
  },
  {
    "id": "butter", "word": "butter", "phonetic": "/ˈbʌtə/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "黄油；奶油" }
    ]
  },
  {
    "id": "hint", "word": "hint", "phonetic": "/hɪnt/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "暗示，提示；建议" },
      { "pos": "v.", "zh": "暗示" }
    ]
  },
  {
    "id": "ice", "word": "ice", "phonetic": "/aɪs/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "冰，冰块" },
      { "pos": "v.", "zh": "冰镇" }
    ]
  },
  {
    "id": "vacuum", "word": "vacuum", "phonetic": "/ˈvækjuəm/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "真空；真空吸尘器" }
    ]
  },
  {
    "id": "fall", "word": "fall", "phonetic": "/fɔːl/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "落下；跌倒；下降；变成（某种状态）" },
      { "pos": "n.", "zh": "秋天；落下；下降" }
    ]
  },
  {
    "id": "overwhelm", "word": "overwhelm", "phonetic": "/ˌoʊvərˈwelm/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "使不知所措；压倒，击败" }
    ]
  },
  {
    "id": "expensive", "word": "expensive", "phonetic": "/ɪksˈpensɪv/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "昂贵的，花钱多的" }
    ]
  },
  {
    "id": "behalf", "word": "behalf", "phonetic": "/bɪˈhɑːf/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "利益，维护，支持；代表" }
    ]
  },
  {
    "id": "ethics", "word": "ethics", "phonetic": "/ˈeθɪks/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "道德规范；伦理学" }
    ]
  },
  {
    "id": "celebrate", "word": "celebrate", "phonetic": "/ˈselɪbreɪt/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "庆祝；歌颂，赞美" }
    ]
  },
  {
    "id": "employer", "word": "employer", "phonetic": "/ɪmˈplɔɪə/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "雇佣者，雇主" }
    ]
  },
  {
    "id": "festival", "word": "festival", "phonetic": "/ˈfestəvəl/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "节日；音乐节" }
    ]
  },
  {
    "id": "happen", "word": "happen", "phonetic": "/ˈhæpən/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "发生；碰巧，恰好" }
    ]
  },
  {
    "id": "plus", "word": "plus", "phonetic": "/plʌs/", "unit": 3,
    "senses": [
      { "pos": "prep.", "zh": "加，加上" },
      { "pos": "adj.", "zh": "正的；零上的" },
      { "pos": "n.", "zh": "加号；好处，优势" }
    ]
  },
  {
    "id": "item", "word": "item", "phonetic": "/ˈaɪtəm/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "（清单上的）项目，条款；一件（物品）；（新闻）一则" }
    ]
  },
  {
    "id": "whenever", "word": "whenever", "phonetic": "/wenˈevə/", "unit": 3,
    "senses": [
      { "pos": "conj.", "zh": "无论何时，每当" }
    ]
  },
  {
    "id": "leave", "word": "leave", "phonetic": "/liːv/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "离去；离开；留下，丢下" },
      { "pos": "n.", "zh": "休假" }
    ]
  },
  {
    "id": "attack", "word": "attack", "phonetic": "/əˈtæk/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "攻击，进攻" },
      { "pos": "n.", "zh": "攻击，进攻" }
    ]
  },
  {
    "id": "stake", "word": "stake", "phonetic": "/steɪk/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "赌注，利害关系；股份；桩" }
    ]
  },
  {
    "id": "resignation", "word": "resignation", "phonetic": "/ˌrezɪɡˈneɪʃən/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "辞职；放弃；听任，顺从" }
    ]
  },
  {
    "id": "word", "word": "word", "phonetic": "/wɜːd/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "词；话；消息；语言" }
    ]
  },
  {
    "id": "index", "word": "index", "phonetic": "/ˈɪndeks/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "索引；指数；指标" }
    ]
  },
  {
    "id": "deception", "word": "deception", "phonetic": "/dɪˈsepʃn/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "欺骗，骗局" }
    ]
  },
  {
    "id": "yogurt", "word": "yogurt", "phonetic": "/ˈjoʊɡərt/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "酸奶" }
    ]
  },
  {
    "id": "right", "word": "right", "phonetic": "/raɪt/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "正确的；右边的" },
      { "pos": "adv.", "zh": "对，正好" },
      { "pos": "n.", "zh": "权利；右边" }
    ]
  },
  {
    "id": "weed", "word": "weed", "phonetic": "/wiːd/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "杂草，野草" },
      { "pos": "v.", "zh": "除草" }
    ]
  },
  {
    "id": "thus", "word": "thus", "phonetic": "/ðʌs/", "unit": 3,
    "senses": [
      { "pos": "adv.", "zh": "如此，这样；因而" }
    ]
  },
  {
    "id": "pick", "word": "pick", "phonetic": "/pɪk/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "挑选；拾，摘，采" },
      { "pos": "n.", "zh": "镐，鹤嘴锄" }
    ]
  },
  {
    "id": "appreciate", "word": "appreciate", "phonetic": "/əˈpriːʃieɪt/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "欣赏；领会；感谢" }
    ]
  },
  {
    "id": "talk", "word": "talk", "phonetic": "/tɔːk/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "讲话；谈论" },
      { "pos": "n.", "zh": "谈话；演讲；（常用复数）会谈" }
    ]
  },
  {
    "id": "lower", "word": "lower", "phonetic": "/ˈləʊə/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "较低的" },
      { "pos": "v.", "zh": "降低；放下" }
    ]
  },
  {
    "id": "frequency", "word": "frequency", "phonetic": "/ˈfriːkwənsi/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "屡次；次数；频率" }
    ]
  },
  {
    "id": "alert", "word": "alert", "phonetic": "/əˈlɜːrt/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "警觉的，机敏的" },
      { "pos": "v.", "zh": "使警觉，提醒" },
      { "pos": "n.", "zh": "警报" }
    ]
  },
  {
    "id": "preferential", "word": "preferential", "phonetic": "/ˌprefəˈrenʃl/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "优先的，优惠的" }
    ]
  },
  {
    "id": "nothing", "word": "nothing", "phonetic": "/ˈnʌθɪŋ/", "unit": 3,
    "senses": [
      { "pos": "pron.", "zh": "没有什么，没有东西" },
      { "pos": "adv.", "zh": "毫不" }
    ]
  },
  {
    "id": "hazard", "word": "hazard", "phonetic": "/ˈhæzəd/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "危险；公害" }
    ]
  },
  {
    "id": "with", "word": "with", "phonetic": "/wɪð/", "unit": 3,
    "senses": [
      { "pos": "prep.", "zh": "和…一起；具有；用" }
    ]
  },
  {
    "id": "revolution", "word": "revolution", "phonetic": "/ˌrevəˈluːʃən/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "革命；旋转，绕转" }
    ]
  },
  {
    "id": "follow", "word": "follow", "phonetic": "/ˈfɒləʊ/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "跟随；遵循；听懂，理解；结果是" }
    ]
  },
  {
    "id": "scar", "word": "scar", "phonetic": "/skɑː/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "伤疤，伤痕；创伤" }
    ]
  },
  {
    "id": "belt", "word": "belt", "phonetic": "/belt/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "带，腰带；皮带；区" }
    ]
  },
  {
    "id": "promise", "word": "promise", "phonetic": "/ˈprɒmɪs/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "诺言；希望，前途" },
      { "pos": "v.", "zh": "允诺，保证；有希望" }
    ]
  },
  {
    "id": "devise", "word": "devise", "phonetic": "/dɪˈvaɪz/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "设计，发明" }
    ]
  },
  {
    "id": "state", "word": "state", "phonetic": "/steɪt/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "状态；国家；州" },
      { "pos": "v.", "zh": "陈述，说明，阐明" }
    ]
  },
  {
    "id": "join", "word": "join", "phonetic": "/dʒɔɪn/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "参加；连接" }
    ]
  },
  {
    "id": "colon", "word": "colon", "phonetic": "/ˈkoʊlən/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "冒号；结肠" }
    ]
  },
  {
    "id": "slippery", "word": "slippery", "phonetic": "/ˈslɪpəri/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "滑的，使人滑跤的" }
    ]
  },
  {
    "id": "remark", "word": "remark", "phonetic": "/rɪˈmɑːk/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "评论，谈论" },
      { "pos": "n.", "zh": "评论，谈论" }
    ]
  },
  {
    "id": "lump", "word": "lump", "phonetic": "/lʌmp/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "团，块；肿块" }
    ]
  },
  {
    "id": "flexible", "word": "flexible", "phonetic": "/ˈfleksəbl/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "易弯曲的；灵活的" }
    ]
  },
  {
    "id": "namely", "word": "namely", "phonetic": "/ˈneɪmli/", "unit": 3,
    "senses": [
      { "pos": "adv.", "zh": "即，也就是" }
    ]
  },
  {
    "id": "enemy", "word": "enemy", "phonetic": "/ˈenɪmi/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "敌人；仇敌；敌兵" }
    ]
  },
  {
    "id": "disrupt", "word": "disrupt", "phonetic": "/dɪsˈrʌpt/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "扰乱，使中断" }
    ]
  },
  {
    "id": "beg", "word": "beg", "phonetic": "/beɡ/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "乞求；请求" }
    ]
  },
  {
    "id": "unite", "word": "unite", "phonetic": "/juˈnaɪt/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "联合；使联合" }
    ]
  },
  {
    "id": "secretary", "word": "secretary", "phonetic": "/ˈsekrəteri/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "秘书；书记；大臣" }
    ]
  },
  {
    "id": "pronounce", "word": "pronounce", "phonetic": "/prəˈnaʊns/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "发…的音；宣布" }
    ]
  },
  {
    "id": "prohibit", "word": "prohibit", "phonetic": "/prəˈhɪbɪt/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "禁止，阻止" }
    ]
  },
  {
    "id": "artificial", "word": "artificial", "phonetic": "/ˌɑːtɪˈfɪʃəl/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "人工的；矫揉造作的" }
    ]
  },
  {
    "id": "cartoon", "word": "cartoon", "phonetic": "/kɑːrˈtuːn/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "漫画；动画片" }
    ]
  },
  {
    "id": "appliance", "word": "appliance", "phonetic": "/əˈplaɪəns/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "用具，器具，器械" }
    ]
  },
  {
    "id": "restraint", "word": "restraint", "phonetic": "/rɪsˈtreɪnt/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "抑制；遏制；克制" }
    ]
  },
  {
    "id": "ability", "word": "ability", "phonetic": "/əˈbɪləti/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "能力；才能" }
    ]
  },
  {
    "id": "climax", "word": "climax", "phonetic": "/ˈklaɪmæks/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "高潮，顶点" }
    ]
  },
  {
    "id": "mister", "word": "mister", "phonetic": "/ˈmɪstə/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "先生" }
    ]
  },
  {
    "id": "device", "word": "device", "phonetic": "/dɪˈvaɪs/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "器械，装置；设计" }
    ]
  },
  {
    "id": "scarce", "word": "scarce", "phonetic": "/skeəs/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "缺乏的；稀有的" }
    ]
  },
  {
    "id": "steer", "word": "steer", "phonetic": "/stɪə/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "驾驶" }
    ]
  },
  {
    "id": "clay", "word": "clay", "phonetic": "/kleɪ/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "黏土，泥土" }
    ]
  },
  {
    "id": "fake", "word": "fake", "phonetic": "/feɪk/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "假的，伪造的" },
      { "pos": "n.", "zh": "假货，赝品" },
      { "pos": "v.", "zh": "伪造；假装" }
    ]
  },
  {
    "id": "injure", "word": "injure", "phonetic": "/ˈɪndʒə/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "伤害，损害，损伤" }
    ]
  },
  {
    "id": "wire", "word": "wire", "phonetic": "/ˈwaɪə/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "金属线；电缆；电信" }
    ]
  },
  {
    "id": "memorize", "word": "memorize", "phonetic": "/ˈmeməraɪz/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "记住，背熟" }
    ]
  },
  {
    "id": "conclusion", "word": "conclusion", "phonetic": "/kənˈkluːʒən/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "结论，推论；结尾" }
    ]
  },
  {
    "id": "must", "word": "must", "phonetic": "/mʌst/", "unit": 3,
    "senses": [
      { "pos": "aux.", "zh": "必须；必然要；一定，肯定" }
    ]
  },
  {
    "id": "eighteen", "word": "eighteen", "phonetic": "/ˌeɪˈtiːn/", "unit": 3,
    "senses": [
      { "pos": "num.", "zh": "十八，十八个" }
    ]
  },
  {
    "id": "wolf", "word": "wolf", "phonetic": "/wʊlf/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "狼" }
    ]
  },
  {
    "id": "prefer", "word": "prefer", "phonetic": "/prɪˈfɜː/", "unit": 3,
    "senses": [
      { "pos": "v.", "zh": "更喜欢；宁可，宁愿" }
    ]
  },
  {
    "id": "exhaustive", "word": "exhaustive", "phonetic": "/ɪɡˈzɔːstɪv/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "（调查、研究等）详尽无遗的" }
    ]
  },
  {
    "id": "vigorous", "word": "vigorous", "phonetic": "/ˈvɪɡərəs/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "精力充沛的，朝气蓬勃的；强有力的" }
    ]
  },
  {
    "id": "harmony", "word": "harmony", "phonetic": "/ˈhɑːməni/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "和谐，协调；融洽" }
    ]
  },
  {
    "id": "basket", "word": "basket", "phonetic": "/ˈbɑːskɪt/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "篮，篓，筐" }
    ]
  },
  {
    "id": "personal", "word": "personal", "phonetic": "/ˈpɜːsənl/", "unit": 3,
    "senses": [
      { "pos": "adj.", "zh": "个人的，私人的；亲自的" }
    ]
  },
  {
    "id": "pig", "word": "pig", "phonetic": "/pɪɡ/", "unit": 3,
    "senses": [
      { "pos": "n.", "zh": "猪" }
    ]
  },
  // ==================== List 4 ====================
  {
    "id": "you", "word": "you", "phonetic": "/juː/", "unit": 4,
    "senses": [
      { "pos": "pron.", "zh": "你，你们" }
    ]
  },
  {
    "id": "lot", "word": "lot", "phonetic": "/lɒt/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "许多，大量；一块地；签，阄" }
    ]
  },
  {
    "id": "dash", "word": "dash", "phonetic": "/dæʃ/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "使猛撞；溅" },
      { "pos": "n.", "zh": "猛冲；短跑；破折号" }
    ]
  },
  {
    "id": "handful", "word": "handful", "phonetic": "/ˈhændfʊl/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "一把；少数，一小撮" }
    ]
  },
  {
    "id": "leather", "word": "leather", "phonetic": "/ˈleðə/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "皮革；皮革制品" }
    ]
  },
  {
    "id": "ham", "word": "ham", "phonetic": "/hæm/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "火腿" }
    ]
  },
  {
    "id": "sufficient", "word": "sufficient", "phonetic": "/səˈfɪʃənt/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "足够的，充分的" }
    ]
  },
  {
    "id": "scatter", "word": "scatter", "phonetic": "/ˈskætə/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "使消散；撒；散播" }
    ]
  },
  {
    "id": "shed", "word": "shed", "phonetic": "/ʃed/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "流出；散发；脱落" },
      { "pos": "n.", "zh": "棚，小屋；货棚" }
    ]
  },
  {
    "id": "hall", "word": "hall", "phonetic": "/hɔːl/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "大厅，会堂；门厅，过道" }
    ]
  },
  {
    "id": "brow", "word": "brow", "phonetic": "/braʊ/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "额；眉，眉毛" }
    ]
  },
  {
    "id": "indifferent", "word": "indifferent", "phonetic": "/ɪnˈdɪfərənt/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "冷漠的；不积极的" }
    ]
  },
  {
    "id": "procession", "word": "procession", "phonetic": "/prəˈseʃən/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "队伍，行列" }
    ]
  },
  {
    "id": "broad", "word": "broad", "phonetic": "/brɔːd/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "宽的，阔的；广泛的" }
    ]
  },
  {
    "id": "loud", "word": "loud", "phonetic": "/laʊd/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "响亮的；吵闹的；大声的" }
    ]
  },
  {
    "id": "chief", "word": "chief", "phonetic": "/tʃiːf/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "主要的；首席的" },
      { "pos": "n.", "zh": "首领，长官" }
    ]
  },
  {
    "id": "jury", "word": "jury", "phonetic": "/ˈdʒʊəri/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "陪审团；评奖团" }
    ]
  },
  {
    "id": "design", "word": "design", "phonetic": "/dɪˈzaɪn/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "设计" },
      { "pos": "n.", "zh": "设计；图样" }
    ]
  },
  {
    "id": "semester", "word": "semester", "phonetic": "/sɪˈmestə/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "学期（一学年有两个）" }
    ]
  },
  {
    "id": "intrude", "word": "intrude", "phonetic": "/ɪnˈtruːd/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "闯入，打扰" }
    ]
  },
  {
    "id": "spokesman", "word": "spokesman", "phonetic": "/ˈspoʊksmən/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "发言人" }
    ]
  },
  {
    "id": "blind", "word": "blind", "phonetic": "/blaɪnd/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "瞎的；盲目的" }
    ]
  },
  {
    "id": "anyway", "word": "anyway", "phonetic": "/ˈeniweɪ/", "unit": 4,
    "senses": [
      { "pos": "adv.", "zh": "无论如何，不管怎样（同 anyhow）" }
    ]
  },
  {
    "id": "gate", "word": "gate", "phonetic": "/ɡeɪt/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "大门；（机场的）登机口" }
    ]
  },
  {
    "id": "video", "word": "video", "phonetic": "/ˈvɪdiəʊ/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "录像，视频" },
      { "pos": "adj.", "zh": "录像的，视频的" },
      { "pos": "v.", "zh": "录制" }
    ]
  },
  {
    "id": "prescribe", "word": "prescribe", "phonetic": "/prɪsˈkraɪb/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "开（药）；规定" }
    ]
  },
  {
    "id": "evident", "word": "evident", "phonetic": "/ˈevɪdənt/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "明显的，明白的" }
    ]
  },
  {
    "id": "category", "word": "category", "phonetic": "/ˈkætəɡɔːri/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "种类，类别" }
    ]
  },
  {
    "id": "adjective", "word": "adjective", "phonetic": "/ˈædʒɪktɪv/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "形容词" },
      { "pos": "adj.", "zh": "形容词的" }
    ]
  },
  {
    "id": "multiple", "word": "multiple", "phonetic": "/ˈmʌltɪpl/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "多种多样的；复合的；并联的" }
    ]
  },
  {
    "id": "total", "word": "total", "phonetic": "/ˈtəʊtl/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "总的；完全的" },
      { "pos": "n.", "zh": "总数" },
      { "pos": "v.", "zh": "合计，总共" }
    ]
  },
  {
    "id": "husband", "word": "husband", "phonetic": "/ˈhʌzbənd/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "丈夫" }
    ]
  },
  {
    "id": "bear", "word": "bear", "phonetic": "/beə/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "忍受；承担；生（孩子）" },
      { "pos": "n.", "zh": "熊" }
    ]
  },
  {
    "id": "aboard", "word": "aboard", "phonetic": "/əˈbɔːd/", "unit": 4,
    "senses": [
      { "pos": "adv.", "zh": "在船（车）上；上船" }
    ]
  },
  {
    "id": "so", "word": "so", "phonetic": "/səʊ/", "unit": 4,
    "senses": [
      { "pos": "adv.", "zh": "这样；这么；非常" },
      { "pos": "conj.", "zh": "因此，所以" }
    ]
  },
  {
    "id": "sometime", "word": "sometime", "phonetic": "/ˈsʌmtaɪm/", "unit": 4,
    "senses": [
      { "pos": "adv.", "zh": "在某一时候；从前" }
    ]
  },
  {
    "id": "despair", "word": "despair", "phonetic": "/dɪsˈpeə/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "绝望" },
      { "pos": "v.", "zh": "绝望" }
    ]
  },
  {
    "id": "sausage", "word": "sausage", "phonetic": "/ˈsɒsɪdʒ/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "香肠，腊肠" }
    ]
  },
  {
    "id": "confirm", "word": "confirm", "phonetic": "/kənˈfɜːm/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "证实，肯定；批准" }
    ]
  },
  {
    "id": "resort", "word": "resort", "phonetic": "/rɪˈzɔːt/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "度假胜地；手段，凭借" },
      { "pos": "v.", "zh": "（和 to 连用）求助于，诉诸" }
    ]
  },
  {
    "id": "modify", "word": "modify", "phonetic": "/ˈmɒdɪfaɪ/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "更改，修改；修饰" }
    ]
  },
  {
    "id": "politician", "word": "politician", "phonetic": "/pɒlɪˈtɪʃən/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "政治家；政客" }
    ]
  },
  {
    "id": "often", "word": "often", "phonetic": "/ˈɔːfn/", "unit": 4,
    "senses": [
      { "pos": "adv.", "zh": "经常，常常" }
    ]
  },
  {
    "id": "discuss", "word": "discuss", "phonetic": "/dɪsˈkʌs/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "讨论，谈论；论述" }
    ]
  },
  {
    "id": "cope", "word": "cope", "phonetic": "/kəʊp/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "对付，应付" }
    ]
  },
  {
    "id": "them", "word": "them", "phonetic": "/ðem/", "unit": 4,
    "senses": [
      { "pos": "pron.", "zh": "他们，她们，它们（作宾语）" }
    ]
  },
  {
    "id": "press", "word": "press", "phonetic": "/pres/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "压，按；催促" },
      { "pos": "n.", "zh": "报刊，新闻界；出版社；印刷机" }
    ]
  },
  {
    "id": "connection", "word": "connection", "phonetic": "/kəˈnekʃən/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "连接，联系；连贯性" }
    ]
  },
  {
    "id": "year", "word": "year", "phonetic": "/jɪə/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "年；年度；年级，学年" }
    ]
  },
  {
    "id": "excursion", "word": "excursion", "phonetic": "/ɪksˈkɜːʃən/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "远足；短途旅行" }
    ]
  },
  {
    "id": "respect", "word": "respect", "phonetic": "/rɪsˈpekt/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "尊敬，尊重；方面" },
      { "pos": "v.", "zh": "尊敬，尊重" }
    ]
  },
  {
    "id": "harvest", "word": "harvest", "phonetic": "/ˈhɑːvɪst/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "收获，收成" },
      { "pos": "v.", "zh": "收割" }
    ]
  },
  {
    "id": "wheat", "word": "wheat", "phonetic": "/wiːt/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "小麦" }
    ]
  },
  {
    "id": "fairly", "word": "fairly", "phonetic": "/ˈfeəli/", "unit": 4,
    "senses": [
      { "pos": "adv.", "zh": "相当；公平地" }
    ]
  },
  {
    "id": "outlook", "word": "outlook", "phonetic": "/ˈaʊtlʊk/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "观点，看法；展望" }
    ]
  },
  {
    "id": "exercise", "word": "exercise", "phonetic": "/ˈeksəsaɪz/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "锻炼；练习，习题" },
      { "pos": "v.", "zh": "锻炼；运用，行使" }
    ]
  },
  {
    "id": "honorable", "word": "honorable", "phonetic": "/ˈɒnərəbl/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "诚实的；光荣的" }
    ]
  },
  {
    "id": "up", "word": "up", "phonetic": "/ʌp/", "unit": 4,
    "senses": [
      { "pos": "adv.", "zh": "向上；起床，起来" },
      { "pos": "prep.", "zh": "沿着…向上" }
    ]
  },
  {
    "id": "earnings", "word": "earnings", "phonetic": "/ˈɜːrnɪŋz/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "收入，工资；利润" }
    ]
  },
  {
    "id": "buckle", "word": "buckle", "phonetic": "/ˈbʌkl/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "搭扣，扣环" },
      { "pos": "v.", "zh": "扣住；（使）变形" }
    ]
  },
  {
    "id": "impulse", "word": "impulse", "phonetic": "/ˈɪmpʌls/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "冲动；推动力" }
    ]
  },
  {
    "id": "in", "word": "in", "phonetic": "/ɪn/", "unit": 4,
    "senses": [
      { "pos": "prep.", "zh": "在…里；在（某年、某月）；过…之后；用（语言、材料等）；穿着" },
      { "pos": "adv.", "zh": "进，入；在家" }
    ]
  },
  {
    "id": "winter", "word": "winter", "phonetic": "/ˈwɪntə/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "冬天，冬季" }
    ]
  },
  {
    "id": "wipe", "word": "wipe", "phonetic": "/waɪp/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "揩，擦" },
      { "pos": "n.", "zh": "揩，擦" }
    ]
  },
  {
    "id": "meanwhile", "word": "meanwhile", "phonetic": "/ˈmɪnhwaɪl/", "unit": 4,
    "senses": [
      { "pos": "adv.", "zh": "同时，当时" }
    ]
  },
  {
    "id": "bottom", "word": "bottom", "phonetic": "/ˈbɒtəm/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "底，底部，根基" }
    ]
  },
  {
    "id": "definition", "word": "definition", "phonetic": "/ˌdefɪˈnɪʃən/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "定义，释义；定界" }
    ]
  },
  {
    "id": "gas", "word": "gas", "phonetic": "/ɡæs/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "煤气；气体；汽油" }
    ]
  },
  {
    "id": "landscape", "word": "landscape", "phonetic": "/ˈlændskeɪp/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "风景，景色；风景画" }
    ]
  },
  {
    "id": "installation", "word": "installation", "phonetic": "/ˌɪnstəˈleɪʃən/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "安装；装置；设施" }
    ]
  },
  {
    "id": "cosmos", "word": "cosmos", "phonetic": "/ˈkɑːzmoʊs/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "宇宙" }
    ]
  },
  {
    "id": "compass", "word": "compass", "phonetic": "/ˈkʌmpəs/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "罗盘，指南针；圆规" }
    ]
  },
  {
    "id": "zoology", "word": "zoology", "phonetic": "/zoʊˈɑːlədʒi/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "动物学" }
    ]
  },
  {
    "id": "carbon", "word": "carbon", "phonetic": "/ˈkɑːbən/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "碳" }
    ]
  },
  {
    "id": "condition", "word": "condition", "phonetic": "/kənˈdɪʃən/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "状况，状态；条件；（常用复数）环境" }
    ]
  },
  {
    "id": "journey", "word": "journey", "phonetic": "/ˈdʒɜːni/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "旅行，旅程" }
    ]
  },
  {
    "id": "money", "word": "money", "phonetic": "/ˈmʌni/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "货币；金钱，财富" }
    ]
  },
  {
    "id": "counsel", "word": "counsel", "phonetic": "/ˈkaʊnsl/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "劝告，建议；律师" },
      { "pos": "v.", "zh": "劝告，提供咨询" }
    ]
  },
  {
    "id": "song", "word": "song", "phonetic": "/sɒŋ/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "歌唱；歌曲，歌词" }
    ]
  },
  {
    "id": "dark", "word": "dark", "phonetic": "/dɑːk/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "黑暗的；深色的，黑色的" },
      { "pos": "n.", "zh": "黑暗；天黑" }
    ]
  },
  {
    "id": "acceptance", "word": "acceptance", "phonetic": "/əkˈseptəns/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "接受，验收；承认" }
    ]
  },
  {
    "id": "sorry", "word": "sorry", "phonetic": "/ˈsɒri/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "难过的；对不起的" }
    ]
  },
  {
    "id": "affectionate", "word": "affectionate", "phonetic": "/əˈfekʃənət/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "充满深情的，慈爱的" }
    ]
  },
  {
    "id": "evaluate", "word": "evaluate", "phonetic": "/ɪˈvæljueɪt/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "评价，估…的价" }
    ]
  },
  {
    "id": "book", "word": "book", "phonetic": "/bʊk/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "书，书籍" },
      { "pos": "v.", "zh": "预订" }
    ]
  },
  {
    "id": "broom", "word": "broom", "phonetic": "/bruːm/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "扫帚" }
    ]
  },
  {
    "id": "vacant", "word": "vacant", "phonetic": "/ˈveɪkənt/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "空的；未被占用的" }
    ]
  },
  {
    "id": "gifted", "word": "gifted", "phonetic": "/ˈɡɪftɪd/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "有天赋的，有才华的" }
    ]
  },
  {
    "id": "eight", "word": "eight", "phonetic": "/eɪt/", "unit": 4,
    "senses": [
      { "pos": "num.", "zh": "八，八个" }
    ]
  },
  {
    "id": "strip", "word": "strip", "phonetic": "/strɪp/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "剥；夺去" },
      { "pos": "n.", "zh": "条带" }
    ]
  },
  {
    "id": "boy", "word": "boy", "phonetic": "/bɔɪ/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "男孩，少年；家伙" }
    ]
  },
  {
    "id": "tray", "word": "tray", "phonetic": "/treɪ/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "（浅）盘，托盘，碟" }
    ]
  },
  {
    "id": "extreme", "word": "extreme", "phonetic": "/ɪkˈstriːm/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "极度的；极端的" },
      { "pos": "n.", "zh": "极端" }
    ]
  },
  {
    "id": "see", "word": "see", "phonetic": "/siː/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "看见；遇见；看出；明白，理解" }
    ]
  },
  {
    "id": "similar", "word": "similar", "phonetic": "/ˈsɪmɪlə/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "相似的，类似的" }
    ]
  },
  {
    "id": "overtake", "word": "overtake", "phonetic": "/ˌəʊvəˈteɪk/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "超过，追上；超车；（不幸等）突然降临" }
    ]
  },
  {
    "id": "infrastructure", "word": "infrastructure", "phonetic": "/ˈɪnfrəstrʌktʃər/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "基础设施" }
    ]
  },
  {
    "id": "footprint", "word": "footprint", "phonetic": "/ˈfʊtprɪnt/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "脚印，足迹" }
    ]
  },
  {
    "id": "self", "word": "self", "phonetic": "/self/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "自我，自己" }
    ]
  },
  {
    "id": "lady", "word": "lady", "phonetic": "/ˈleɪdi/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "女士，夫人；贵妇人" }
    ]
  },
  {
    "id": "slave", "word": "slave", "phonetic": "/sleɪv/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "奴隶；苦工" }
    ]
  },
  {
    "id": "vitamin", "word": "vitamin", "phonetic": "/ˈvaɪtəmɪn/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "维生素，维他命" }
    ]
  },
  {
    "id": "convey", "word": "convey", "phonetic": "/kənˈveɪ/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "传达，表达；运送" }
    ]
  },
  {
    "id": "hang", "word": "hang", "phonetic": "/hæŋ/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "挂，悬；吊死" }
    ]
  },
  {
    "id": "equal", "word": "equal", "phonetic": "/ˈiːkwəl/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "相等的；平等的；能胜任的" },
      { "pos": "v.", "zh": "等于；比得上" },
      { "pos": "n.", "zh": "同等的人" }
    ]
  },
  {
    "id": "hindrance", "word": "hindrance", "phonetic": "/ˈhɪndrəns/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "妨碍，障碍（物）" }
    ]
  },
  {
    "id": "heart", "word": "heart", "phonetic": "/hɑːt/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "心脏；内心；中心，要点；勇气" }
    ]
  },
  {
    "id": "soak", "word": "soak", "phonetic": "/səʊk/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "浸，泡；浸泡" }
    ]
  },
  {
    "id": "nationality", "word": "nationality", "phonetic": "/ˌnæʃəˈnælɪti/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "国籍；民族，族" }
    ]
  },
  {
    "id": "hasty", "word": "hasty", "phonetic": "/ˈheɪsti/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "急速的；仓促的" }
    ]
  },
  {
    "id": "hide", "word": "hide", "phonetic": "/haɪd/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "把…藏起来；躲藏；隐瞒" }
    ]
  },
  {
    "id": "consent", "word": "consent", "phonetic": "/kənˈsent/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "同意，赞成" },
      { "pos": "v.", "zh": "同意" }
    ]
  },
  {
    "id": "earth", "word": "earth", "phonetic": "/ɜːθ/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "地球；陆地，地面；泥土" }
    ]
  },
  {
    "id": "controversial", "word": "controversial", "phonetic": "/ˌkɑːntrəˈvɜːrʃl/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "有争议的" }
    ]
  },
  {
    "id": "deadly", "word": "deadly", "phonetic": "/ˈdedli/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "致命的，死一般的" }
    ]
  },
  {
    "id": "polite", "word": "polite", "phonetic": "/pəˈlaɪt/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "有礼貌的；有教养的" }
    ]
  },
  {
    "id": "soluble", "word": "soluble", "phonetic": "/ˈsɒljʊbl/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "可溶的；可以解决的" }
    ]
  },
  {
    "id": "evolution", "word": "evolution", "phonetic": "/evəˈluːʃən/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "进化，演化；发展" }
    ]
  },
  {
    "id": "productive", "word": "productive", "phonetic": "/prəˈdʌktɪv/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "多产的，效率高的；富有成效的" }
    ]
  },
  {
    "id": "participant", "word": "participant", "phonetic": "/pɑːrˈtɪsɪpənt/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "参与者，参加者" }
    ]
  },
  {
    "id": "accelerate", "word": "accelerate", "phonetic": "/əkˈseləreɪt/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "（使）加快；促进" }
    ]
  },
  {
    "id": "subtract", "word": "subtract", "phonetic": "/səbˈtrækt/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "减，减去，去掉" }
    ]
  },
  {
    "id": "freeze", "word": "freeze", "phonetic": "/friːz/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "冻；结冻；使结冰" }
    ]
  },
  {
    "id": "spoil", "word": "spoil", "phonetic": "/spɔɪl/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "损坏，糟蹋；宠坏" }
    ]
  },
  {
    "id": "bathroom", "word": "bathroom", "phonetic": "/ˈbɑːθruːm/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "浴室；盥洗室" }
    ]
  },
  {
    "id": "ozone", "word": "ozone", "phonetic": "/ˈoʊzoʊn/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "臭氧" }
    ]
  },
  {
    "id": "reliance", "word": "reliance", "phonetic": "/rɪˈlaɪəns/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "依靠，依赖；信赖" }
    ]
  },
  {
    "id": "luxury", "word": "luxury", "phonetic": "/ˈlʌkʃəri/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "奢侈，奢华；奢侈品" }
    ]
  },
  {
    "id": "abolish", "word": "abolish", "phonetic": "/əˈbɑːlɪʃ/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "废除，取消" }
    ]
  },
  {
    "id": "disorder", "word": "disorder", "phonetic": "/dɪsˈɔːdə/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "混乱，杂乱；骚乱；（身心）失调，病" }
    ]
  },
  {
    "id": "snow", "word": "snow", "phonetic": "/snəʊ/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "雪" },
      { "pos": "v.", "zh": "下雪" }
    ]
  },
  {
    "id": "shiver", "word": "shiver", "phonetic": "/ˈʃɪvə/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "颤抖，哆嗦" },
      { "pos": "n.", "zh": "冷颤" }
    ]
  },
  {
    "id": "plain", "word": "plain", "phonetic": "/pleɪn/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "清楚的；朴素的，简单的" },
      { "pos": "n.", "zh": "平原" }
    ]
  },
  {
    "id": "same", "word": "same", "phonetic": "/seɪm/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "同一的，相同的" }
    ]
  },
  {
    "id": "screw", "word": "screw", "phonetic": "/skruː/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "螺旋，螺丝" },
      { "pos": "v.", "zh": "拧紧" }
    ]
  },
  {
    "id": "dictator", "word": "dictator", "phonetic": "/ˈdɪkteɪtər/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "独裁者" }
    ]
  },
  {
    "id": "defeat", "word": "defeat", "phonetic": "/dɪˈfiːt/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "战胜，击败" },
      { "pos": "n.", "zh": "失败，战败" }
    ]
  },
  {
    "id": "bit", "word": "bit", "phonetic": "/bɪt/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "一点，一些，小片" }
    ]
  },
  {
    "id": "deal", "word": "deal", "phonetic": "/diːl/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "买卖；待遇" },
      { "pos": "v.", "zh": "处理，应付；给予" }
    ]
  },
  {
    "id": "nose", "word": "nose", "phonetic": "/nəʊz/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "鼻子；突出部分" }
    ]
  },
  {
    "id": "psychology", "word": "psychology", "phonetic": "/saɪˈkɑːlədʒi/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "心理学；心理" }
    ]
  },
  {
    "id": "affection", "word": "affection", "phonetic": "/əˈfekʃən/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "慈爱，爱；爱慕" }
    ]
  },
  {
    "id": "hateful", "word": "hateful", "phonetic": "/ˈheɪtfʊl/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "可恨的，可恶的" }
    ]
  },
  {
    "id": "gloom", "word": "gloom", "phonetic": "/ɡluːm/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "忧郁，沮丧；昏暗" }
    ]
  },
  {
    "id": "debate", "word": "debate", "phonetic": "/dɪˈbeɪt/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "争论，辩论" },
      { "pos": "v.", "zh": "争论，辩论" }
    ]
  },
  {
    "id": "week", "word": "week", "phonetic": "/wiːk/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "星期，周" }
    ]
  },
  {
    "id": "gangster", "word": "gangster", "phonetic": "/ˈɡæŋstər/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "匪徒，歹徒" }
    ]
  },
  {
    "id": "steak", "word": "steak", "phonetic": "/steɪk/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "牛排，肉排" }
    ]
  },
  {
    "id": "wagon", "word": "wagon", "phonetic": "/ˈwæɡən/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "四轮运货马车" }
    ]
  },
  {
    "id": "relevant", "word": "relevant", "phonetic": "/ˈrelɪvənt/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "有关的，贴切的" }
    ]
  },
  {
    "id": "worthwhile", "word": "worthwhile", "phonetic": "/ˌwɜːθˈwaɪl/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "值得花时间的" }
    ]
  },
  {
    "id": "prejudice", "word": "prejudice", "phonetic": "/ˈpredʒʊdɪs/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "偏见，成见" }
    ]
  },
  {
    "id": "sixty", "word": "sixty", "phonetic": "/ˈsɪksti/", "unit": 4,
    "senses": [
      { "pos": "num.", "zh": "六十，六十个" }
    ]
  },
  {
    "id": "criticize", "word": "criticize", "phonetic": "/ˈkrɪtɪsaɪz/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "批评；评论；非难" }
    ]
  },
  {
    "id": "eager", "word": "eager", "phonetic": "/ˈiːɡə/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "渴望的，热切的" }
    ]
  },
  {
    "id": "quarterly", "word": "quarterly", "phonetic": "/ˈkwɔːtəli/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "季度的" },
      { "pos": "adv.", "zh": "季度地" }
    ]
  },
  {
    "id": "available", "word": "available", "phonetic": "/əˈveɪləbl/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "可利用的，可得到的；（人）有空的" }
    ]
  },
  {
    "id": "bubble", "word": "bubble", "phonetic": "/ˈbʌbl/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "泡" },
      { "pos": "v.", "zh": "冒泡，沸腾" }
    ]
  },
  {
    "id": "cliff", "word": "cliff", "phonetic": "/klɪf/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "悬崖，峭壁" }
    ]
  },
  {
    "id": "quarter", "word": "quarter", "phonetic": "/ˈkwɔːtə/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "四分之一；一刻钟；季度；（美国、加拿大的）二角五分硬币" }
    ]
  },
  {
    "id": "majority", "word": "majority", "phonetic": "/məˈdʒɒrɪti/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "多数，大多数" }
    ]
  },
  {
    "id": "fasten", "word": "fasten", "phonetic": "/ˈfɑːsn/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "扎牢，扣住" }
    ]
  },
  {
    "id": "point", "word": "point", "phonetic": "/pɔɪnt/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "点；要点；目的，意义；分数" },
      { "pos": "v.", "zh": "指，指向" }
    ]
  },
  {
    "id": "circulate", "word": "circulate", "phonetic": "/ˈsɜːkjʊleɪt/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "使循环；循环" }
    ]
  },
  {
    "id": "cite", "word": "cite", "phonetic": "/saɪt/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "引用，引证；列举" }
    ]
  },
  {
    "id": "handbook", "word": "handbook", "phonetic": "/ˈhændbʊk/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "手册，指南" }
    ]
  },
  {
    "id": "bypass", "word": "bypass", "phonetic": "/ˈbaɪpæs/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "旁路，绕行道路" },
      { "pos": "v.", "zh": "绕过，避开" }
    ]
  },
  {
    "id": "healthy", "word": "healthy", "phonetic": "/ˈhelθi/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "健康的；有益健康的" }
    ]
  },
  {
    "id": "other", "word": "other", "phonetic": "/ˈʌðə/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "另外的；其余的" },
      { "pos": "pron.", "zh": "（复数）其他人，其他事物" }
    ]
  },
  {
    "id": "quote", "word": "quote", "phonetic": "/kwəʊt/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "引用，引证；报价" }
    ]
  },
  {
    "id": "coat", "word": "coat", "phonetic": "/kəʊt/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "外套，大衣；（动物的）皮毛；（油漆等的）涂层" }
    ]
  },
  {
    "id": "friendship", "word": "friendship", "phonetic": "/ˈfrendʃɪp/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "友谊，友好" }
    ]
  },
  {
    "id": "mile", "word": "mile", "phonetic": "/maɪl/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "英里" }
    ]
  },
  {
    "id": "origin", "word": "origin", "phonetic": "/ˈɒrɪdʒɪn/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "起源，由来；出身" }
    ]
  },
  {
    "id": "or", "word": "or", "phonetic": "/ɔː/", "unit": 4,
    "senses": [
      { "pos": "conj.", "zh": "或，或者；否则；也就是说" }
    ]
  },
  {
    "id": "pea", "word": "pea", "phonetic": "/piː/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "豌豆；豌豆属植物" }
    ]
  },
  {
    "id": "boom", "word": "boom", "phonetic": "/buːm/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "繁荣，激增" },
      { "pos": "v.", "zh": "迅速发展；隆隆作响" }
    ]
  },
  {
    "id": "rare", "word": "rare", "phonetic": "/reə/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "稀有的，罕见的；（牛排）半熟的" }
    ]
  },
  {
    "id": "once", "word": "once", "phonetic": "/wʌns/", "unit": 4,
    "senses": [
      { "pos": "adv.", "zh": "一次；曾经" },
      { "pos": "conj.", "zh": "一旦" }
    ]
  },
  {
    "id": "city", "word": "city", "phonetic": "/ˈsɪti/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "城市，都市" }
    ]
  },
  {
    "id": "branch", "word": "branch", "phonetic": "/brɑːntʃ/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "树枝；分支机构，分部；分科" }
    ]
  },
  {
    "id": "true", "word": "true", "phonetic": "/truː/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "真的；忠实的" }
    ]
  },
  {
    "id": "mention", "word": "mention", "phonetic": "/ˈmenʃən/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "提及，说起" },
      { "pos": "n.", "zh": "提及，说起" }
    ]
  },
  {
    "id": "great", "word": "great", "phonetic": "/ɡreɪt/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "伟大的；大的，巨大的；极好的" }
    ]
  },
  {
    "id": "north", "word": "north", "phonetic": "/nɔːθ/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "北，北方；北部" },
      { "pos": "adj.", "zh": "北方的，北部的" },
      { "pos": "adv.", "zh": "向北" }
    ]
  },
  {
    "id": "transcript", "word": "transcript", "phonetic": "/ˈtrænskrɪpt/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "成绩单；文字记录，抄本" }
    ]
  },
  {
    "id": "revelation", "word": "revelation", "phonetic": "/ˌrevəˈleɪʃn/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "揭露，透露；出人意料的发现" }
    ]
  },
  {
    "id": "honeymoon", "word": "honeymoon", "phonetic": "/ˈhʌnɪmuːn/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "蜜月" }
    ]
  },
  {
    "id": "warm", "word": "warm", "phonetic": "/wɔːm/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "温暖的；热情的" },
      { "pos": "v.", "zh": "使暖和，变暖" }
    ]
  },
  {
    "id": "egg", "word": "egg", "phonetic": "/eɡ/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "蛋，鸡蛋，卵" }
    ]
  },
  {
    "id": "confront", "word": "confront", "phonetic": "/kənˈfrʌnt/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "面对，正视；使面临" }
    ]
  },
  {
    "id": "feed", "word": "feed", "phonetic": "/fiːd/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "喂（养）；吃饲料" }
    ]
  },
  {
    "id": "modest", "word": "modest", "phonetic": "/ˈmɒdɪst/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "谦虚的；适度的，不太大的" }
    ]
  },
  {
    "id": "exceptional", "word": "exceptional", "phonetic": "/ɪkˈsepʃənl/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "杰出的；例外的，罕见的" }
    ]
  },
  {
    "id": "region", "word": "region", "phonetic": "/ˈriːdʒən/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "地区，地带；领域" }
    ]
  },
  {
    "id": "ought to", "word": "ought to", "phonetic": "/ˈɔːt tə/", "unit": 4,
    "senses": [
      { "pos": "aux.", "zh": "应该，应当" }
    ]
  },
  {
    "id": "thorough", "word": "thorough", "phonetic": "/ˈθʌrə/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "彻底的；详尽的" }
    ]
  },
  {
    "id": "grandmother", "word": "grandmother", "phonetic": "/ˈɡrændˌmʌðə/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "祖母，外祖母" }
    ]
  },
  {
    "id": "stupid", "word": "stupid", "phonetic": "/ˈstjuːpɪd/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "愚蠢的；感觉迟钝的" }
    ]
  },
  {
    "id": "bunch", "word": "bunch", "phonetic": "/bʌntʃ/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "束，球，串；一群" }
    ]
  },
  {
    "id": "yet", "word": "yet", "phonetic": "/jet/", "unit": 4,
    "senses": [
      { "pos": "adv.", "zh": "（用于否定句）还；（用于疑问句）已经" },
      { "pos": "conj.", "zh": "然而，但是" }
    ]
  },
  {
    "id": "mine", "word": "mine", "phonetic": "/maɪn/", "unit": 4,
    "senses": [
      { "pos": "pron.", "zh": "我的（东西）" },
      { "pos": "n.", "zh": "矿，矿山；地雷" }
    ]
  },
  {
    "id": "anybody", "word": "anybody", "phonetic": "/ˈeniˌbɒdi/", "unit": 4,
    "senses": [
      { "pos": "pron.", "zh": "任何人（同 anyone）" }
    ]
  },
  {
    "id": "everything", "word": "everything", "phonetic": "/ˈevriθɪŋ/", "unit": 4,
    "senses": [
      { "pos": "pron.", "zh": "每件事，事事" }
    ]
  },
  {
    "id": "key", "word": "key", "phonetic": "/kiː/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "钥匙；答案；关键；（键盘、钢琴等的）键" },
      { "pos": "adj.", "zh": "关键的" }
    ]
  },
  {
    "id": "suspect", "word": "suspect", "phonetic": "v. /səˈspekt/；n. /ˈsʌspekt/；adj. /ˈsʌspekt/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "怀疑；猜想" },
      { "pos": "n.", "zh": "嫌疑犯" },
      { "pos": "adj.", "zh": "可疑的" }
    ]
  },
  {
    "id": "veto", "word": "veto", "phonetic": "/ˈviːtoʊ/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "否决权，否决" },
      { "pos": "v.", "zh": "否决，拒绝" }
    ]
  },
  {
    "id": "worth", "word": "worth", "phonetic": "/wɜːθ/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "值…的；值得…的" },
      { "pos": "n.", "zh": "价值" }
    ]
  },
  {
    "id": "sensitive", "word": "sensitive", "phonetic": "/ˈsensɪtɪv/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "敏感的；灵敏的" }
    ]
  },
  {
    "id": "county", "word": "county", "phonetic": "/ˈkaʊnti/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "英国的郡，美国的县" }
    ]
  },
  {
    "id": "kingdom", "word": "kingdom", "phonetic": "/ˈkɪŋdəm/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "王国；领域，界" }
    ]
  },
  {
    "id": "frustrate", "word": "frustrate", "phonetic": "/ˈfrʌstreɪt/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "使沮丧；使受挫，阻挠" }
    ]
  },
  {
    "id": "foresee", "word": "foresee", "phonetic": "/fɔːrˈsiː/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "预见，预知" }
    ]
  },
  {
    "id": "against", "word": "against", "phonetic": "/əˈɡenst/", "unit": 4,
    "senses": [
      { "pos": "prep.", "zh": "反对；逆，对着；倚，靠着；和…对抗" }
    ]
  },
  {
    "id": "valid", "word": "valid", "phonetic": "/ˈvælɪd/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "有效的；正当的" }
    ]
  },
  {
    "id": "shock", "word": "shock", "phonetic": "/ʃɒk/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "震惊；冲击；电击；休克" },
      { "pos": "v.", "zh": "使震惊" }
    ]
  },
  {
    "id": "should", "word": "should", "phonetic": "/ʃʊd/", "unit": 4,
    "senses": [
      { "pos": "aux.", "zh": "应该；将；万一；就" }
    ]
  },
  {
    "id": "toll", "word": "toll", "phonetic": "/toʊl/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "过路费，过桥费；伤亡人数" }
    ]
  },
  {
    "id": "hat", "word": "hat", "phonetic": "/hæt/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "帽子（一般指有边的）" }
    ]
  },
  {
    "id": "comply", "word": "comply", "phonetic": "/kəmˈplaɪ/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "遵守，服从" }
    ]
  },
  {
    "id": "stress", "word": "stress", "phonetic": "/stres/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "压力；重音；强调" },
      { "pos": "v.", "zh": "强调；重读" }
    ]
  },
  {
    "id": "diameter", "word": "diameter", "phonetic": "/daɪˈæmɪtə/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "直径" }
    ]
  },
  {
    "id": "liar", "word": "liar", "phonetic": "/ˈlaɪə/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "说谎的人" }
    ]
  },
  {
    "id": "sudden", "word": "sudden", "phonetic": "/ˈsʌdn/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "突然的，意外的" }
    ]
  },
  {
    "id": "fence", "word": "fence", "phonetic": "/fens/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "栅栏" }
    ]
  },
  {
    "id": "genetic", "word": "genetic", "phonetic": "/dʒəˈnetɪk/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "基因的，遗传的" }
    ]
  },
  {
    "id": "pursue", "word": "pursue", "phonetic": "/pəˈsjuː/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "追求；追赶；继续进行，从事" }
    ]
  },
  {
    "id": "spirit", "word": "spirit", "phonetic": "/ˈspɪrɪt/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "精神；气魄；情绪" }
    ]
  },
  {
    "id": "left", "word": "left", "phonetic": "/left/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "左边的" },
      { "pos": "adv.", "zh": "在左边" }
    ]
  },
  {
    "id": "sophistication", "word": "sophistication", "phonetic": "/səˌfɪstɪˈkeɪʃn/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "老练，有教养；精密，复杂" }
    ]
  },
  {
    "id": "gang", "word": "gang", "phonetic": "/ɡæŋ/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "一帮，一伙" }
    ]
  },
  {
    "id": "eve", "word": "eve", "phonetic": "/iːv/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "前夜，前夕，前一刻" }
    ]
  },
  {
    "id": "metal", "word": "metal", "phonetic": "/ˈmetl/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "金属，金属制品" }
    ]
  },
  {
    "id": "housewife", "word": "housewife", "phonetic": "/ˈhaʊswaɪf/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "家庭主妇" }
    ]
  },
  {
    "id": "elementary", "word": "elementary", "phonetic": "/ˌelɪˈmentəri/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "基本的；初级的" }
    ]
  },
  {
    "id": "infer", "word": "infer", "phonetic": "/ɪnˈfɜː/", "unit": 4,
    "senses": [
      { "pos": "v.", "zh": "推论，推断；猜想" }
    ]
  },
  {
    "id": "tissue", "word": "tissue", "phonetic": "/ˈtɪʃuː/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "（动植物的）组织；纸巾；薄纸" }
    ]
  },
  {
    "id": "greenhouse", "word": "greenhouse", "phonetic": "/ˈɡriːnhaʊs/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "温室，玻璃暖房" }
    ]
  },
  {
    "id": "date", "word": "date", "phonetic": "/deɪt/", "unit": 4,
    "senses": [
      { "pos": "n.", "zh": "日期；约会；约会对象" },
      { "pos": "v.", "zh": "注明日期；和…约会" }
    ]
  },
  {
    "id": "constant", "word": "constant", "phonetic": "/ˈkɒnstənt/", "unit": 4,
    "senses": [
      { "pos": "adj.", "zh": "经常的；永恒的" }
    ]
  },
  // ==================== List 5 ====================
  {
    "id": "bid", "word": "bid", "phonetic": "/bɪd/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "出价，投标" },
      { "pos": "n.", "zh": "出价；努力争取" }
    ]
  },
  {
    "id": "dependent", "word": "dependent", "phonetic": "/dɪˈpendənt/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "依靠的，依赖的" }
    ]
  },
  {
    "id": "fascinate", "word": "fascinate", "phonetic": "/ˈfæsɪneɪt/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "深深吸引，使着迷" }
    ]
  },
  {
    "id": "coordinate", "word": "coordinate", "phonetic": "/kəʊˈɔːdɪneɪt/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "使协调，调节" }
    ]
  },
  {
    "id": "supreme", "word": "supreme", "phonetic": "/sjuːˈpriːm/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "最高的；最大的" }
    ]
  },
  {
    "id": "freeway", "word": "freeway", "phonetic": "/ˈfriːweɪ/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "（美国的）高速公路" }
    ]
  },
  {
    "id": "asset", "word": "asset", "phonetic": "/ˈæset/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "资产；有价值的人或物" }
    ]
  },
  {
    "id": "statesman", "word": "statesman", "phonetic": "/ˈsteɪtsmən/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "政治家，国务活动家" }
    ]
  },
  {
    "id": "monitor", "word": "monitor", "phonetic": "/ˈmɒnɪtə/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "监控，监测" },
      { "pos": "n.", "zh": "监视器，显示器；班长" }
    ]
  },
  {
    "id": "mirror", "word": "mirror", "phonetic": "/ˈmɪrə/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "镜子" },
      { "pos": "v.", "zh": "反映，反射" }
    ]
  },
  {
    "id": "opportunity", "word": "opportunity", "phonetic": "/ˌɒpəˈtjuːnɪti/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "机会，良机" }
    ]
  },
  {
    "id": "attract", "word": "attract", "phonetic": "/əˈtrækt/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "吸引；引起，诱惑" }
    ]
  },
  {
    "id": "lion", "word": "lion", "phonetic": "/ˈlaɪən/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "狮子；勇猛的人" }
    ]
  },
  {
    "id": "vacation", "word": "vacation", "phonetic": "/veɪˈkeɪʃən/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "假期，休假" }
    ]
  },
  {
    "id": "rebel", "word": "rebel", "phonetic": "v. /rɪˈbel/；n. /ˈrebəl/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "造反" },
      { "pos": "n.", "zh": "造反者" }
    ]
  },
  {
    "id": "equality", "word": "equality", "phonetic": "/iˈkwɒlɪti/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "等同，平等；相等" }
    ]
  },
  {
    "id": "concrete", "word": "concrete", "phonetic": "/ˈkɒŋkriːt/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "具体的；混凝土制的" },
      { "pos": "n.", "zh": "混凝土" }
    ]
  },
  {
    "id": "comma", "word": "comma", "phonetic": "/ˈkɑːmə/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "逗号" }
    ]
  },
  {
    "id": "tail", "word": "tail", "phonetic": "/teɪl/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "尾巴；末尾部分" }
    ]
  },
  {
    "id": "coin", "word": "coin", "phonetic": "/kɔɪn/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "硬币" },
      { "pos": "v.", "zh": "创造（新词语）；铸造（硬币）" }
    ]
  },
  {
    "id": "ounce", "word": "ounce", "phonetic": "/aʊns/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "盎司" }
    ]
  },
  {
    "id": "bacon", "word": "bacon", "phonetic": "/ˈbeɪkən/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "培根，咸猪肉" }
    ]
  },
  {
    "id": "really", "word": "really", "phonetic": "/ˈrɪəli/", "unit": 5,
    "senses": [
      { "pos": "adv.", "zh": "真正地；实在" }
    ]
  },
  {
    "id": "civilization", "word": "civilization", "phonetic": "/sɪvəlɪˈzeɪʃən/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "文明，文化；开化" }
    ]
  },
  {
    "id": "post", "word": "post", "phonetic": "/pəʊst/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "邮政，邮寄；邮件" },
      { "pos": "n.", "zh": "岗位，哨所；职位" },
      { "pos": "n.", "zh": "柱，桩，杆" },
      { "pos": "v.", "zh": "贴出；邮寄" }
    ]
  },
  {
    "id": "yes", "word": "yes", "phonetic": "/jes/", "unit": 5,
    "senses": [
      { "pos": "adv.", "zh": "是，是的" }
    ]
  },
  {
    "id": "conduct", "word": "conduct", "phonetic": "v. /kənˈdʌkt/；n. /ˈkɒndʌkt/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "进行；指挥；引导" },
      { "pos": "n.", "zh": "举止，行为；指导" }
    ]
  },
  {
    "id": "favorable", "word": "favorable", "phonetic": "/ˈfeɪvərəbl/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "有利的；赞成的" }
    ]
  },
  {
    "id": "loss", "word": "loss", "phonetic": "/lɒs/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "遗失；损失；失败" }
    ]
  },
  {
    "id": "curve", "word": "curve", "phonetic": "/kɜːv/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "曲线；弯" },
      { "pos": "v.", "zh": "弄弯" }
    ]
  },
  {
    "id": "seventeen", "word": "seventeen", "phonetic": "/ˌsevənˈtiːn/", "unit": 5,
    "senses": [
      { "pos": "num.", "zh": "十七，十七个" }
    ]
  },
  {
    "id": "lucky", "word": "lucky", "phonetic": "/ˈlʌki/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "幸运的；吉祥的" }
    ]
  },
  {
    "id": "recruit", "word": "recruit", "phonetic": "/rɪˈkruːt/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "招聘，招募" },
      { "pos": "n.", "zh": "新兵，新成员" }
    ]
  },
  {
    "id": "repeat", "word": "repeat", "phonetic": "/rɪˈpiːt/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "重说，重做" },
      { "pos": "n.", "zh": "重复" }
    ]
  },
  {
    "id": "drop", "word": "drop", "phonetic": "/drɒp/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "（使）落下；下降；放弃；顺便送到" },
      { "pos": "n.", "zh": "滴；下降" }
    ]
  },
  {
    "id": "approach", "word": "approach", "phonetic": "/əˈprəʊtʃ/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "靠近，接近；着手处理" },
      { "pos": "n.", "zh": "方法，途径；靠近" }
    ]
  },
  {
    "id": "zero", "word": "zero", "phonetic": "/ˈzɪərəʊ/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "零；零点，零度" }
    ]
  },
  {
    "id": "issue", "word": "issue", "phonetic": "/ˈɪʃuː/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "问题，议题；（报刊的）一期" },
      { "pos": "v.", "zh": "发行；发布" }
    ]
  },
  {
    "id": "questionnaire", "word": "questionnaire", "phonetic": "/ˌkwestʃəˈner/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "调查问卷，调查表" }
    ]
  },
  {
    "id": "pitch", "word": "pitch", "phonetic": "/pɪtʃ/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "音高；程度；（足球等的）球场；沥青" },
      { "pos": "v.", "zh": "投，掷" }
    ]
  },
  {
    "id": "frighten", "word": "frighten", "phonetic": "/ˈfraɪtn/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "使惊恐，吓唬" }
    ]
  },
  {
    "id": "expect", "word": "expect", "phonetic": "/ɪksˈpekt/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "期待；预料，预期；要求，指望" }
    ]
  },
  {
    "id": "some", "word": "some", "phonetic": "/sʌm/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "一些，若干" },
      { "pos": "pron.", "zh": "一些，若干" }
    ]
  },
  {
    "id": "quit", "word": "quit", "phonetic": "/kwɪt/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "离开，退出；停止" }
    ]
  },
  {
    "id": "commence", "word": "commence", "phonetic": "/kəˈmens/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "开始（正式用语，同 begin）" }
    ]
  },
  {
    "id": "faint", "word": "faint", "phonetic": "/feɪnt/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "微弱的；头晕的，虚弱的" },
      { "pos": "v.", "zh": "昏倒" }
    ]
  },
  {
    "id": "family", "word": "family", "phonetic": "/ˈfæmɪli/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "家，家庭；家族" }
    ]
  },
  {
    "id": "ally", "word": "ally", "phonetic": "n. /ˈælaɪ/；v. /əˈlaɪ/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "同盟国，盟友" },
      { "pos": "v.", "zh": "结盟" }
    ]
  },
  {
    "id": "glad", "word": "glad", "phonetic": "/ɡlæd/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "高兴的；乐意的" }
    ]
  },
  {
    "id": "nut", "word": "nut", "phonetic": "/nʌt/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "坚果，干果；螺母" }
    ]
  },
  {
    "id": "insane", "word": "insane", "phonetic": "/ɪnˈseɪn/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "疯狂的，精神失常的" }
    ]
  },
  {
    "id": "engage", "word": "engage", "phonetic": "/ɪnˈɡeɪdʒ/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "（使）从事，参加；聘用；吸引（注意力）；（使）订婚" }
    ]
  },
  {
    "id": "donate", "word": "donate", "phonetic": "/ˈdoʊneɪt/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "捐赠，捐献" }
    ]
  },
  {
    "id": "underground", "word": "underground", "phonetic": "/ˈʌndəɡraʊnd/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "地下的；秘密的" },
      { "pos": "n.", "zh": "地铁" }
    ]
  },
  {
    "id": "rocket", "word": "rocket", "phonetic": "/ˈrɒkɪt/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "火箭，火箭发动机" }
    ]
  },
  {
    "id": "percent", "word": "percent", "phonetic": "/pəˈsent/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "百分之…" }
    ]
  },
  {
    "id": "help", "word": "help", "phonetic": "/help/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "帮助；（和 cannot 连用）忍住，避免" },
      { "pos": "n.", "zh": "帮助；帮手" }
    ]
  },
  {
    "id": "recent", "word": "recent", "phonetic": "/ˈriːsnt/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "新近的，最近的" }
    ]
  },
  {
    "id": "technician", "word": "technician", "phonetic": "/tekˈnɪʃən/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "技术员，技师" }
    ]
  },
  {
    "id": "honesty", "word": "honesty", "phonetic": "/ˈɒnɪsti/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "诚实，正直" }
    ]
  },
  {
    "id": "everywhere", "word": "everywhere", "phonetic": "/ˈevriweə/", "unit": 5,
    "senses": [
      { "pos": "adv.", "zh": "到处，处处" }
    ]
  },
  {
    "id": "poet", "word": "poet", "phonetic": "/ˈpəʊɪt/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "诗人" }
    ]
  },
  {
    "id": "news", "word": "news", "phonetic": "/njuːz/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "新闻，消息" }
    ]
  },
  {
    "id": "grateful", "word": "grateful", "phonetic": "/ˈɡreɪtfʊl/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "感激的，感谢的" }
    ]
  },
  {
    "id": "overnight", "word": "overnight", "phonetic": "/ˌəʊvəˈnaɪt/", "unit": 5,
    "senses": [
      { "pos": "adv.", "zh": "在夜间，一整夜；突然" },
      { "pos": "adj.", "zh": "一夜之间的" }
    ]
  },
  {
    "id": "guilty", "word": "guilty", "phonetic": "/ˈɡɪlti/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "内疚的；有罪的" }
    ]
  },
  {
    "id": "do", "word": "do", "phonetic": "/duː/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "做，干，办" },
      { "pos": "aux.", "zh": "（用来构成疑问句和否定句）" }
    ]
  },
  {
    "id": "ash", "word": "ash", "phonetic": "/æʃ/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "灰，灰末；骨灰" }
    ]
  },
  {
    "id": "deputy", "word": "deputy", "phonetic": "/ˈdepjuti/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "副手；代理人" }
    ]
  },
  {
    "id": "economical", "word": "economical", "phonetic": "/ˌiːkəˈnɒmɪkəl/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "节约的，省钱的；经济实惠的" }
    ]
  },
  {
    "id": "grave", "word": "grave", "phonetic": "/ɡreɪv/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "坟墓" },
      { "pos": "adj.", "zh": "严重的" }
    ]
  },
  {
    "id": "scare", "word": "scare", "phonetic": "/skeə/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "使害怕，惊吓；受惊" },
      { "pos": "n.", "zh": "惊吓，惊恐" }
    ]
  },
  {
    "id": "upset", "word": "upset", "phonetic": "/ʌpˈset/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "心烦的，苦恼的" },
      { "pos": "v.", "zh": "使心烦；弄翻，打翻" }
    ]
  },
  {
    "id": "propose", "word": "propose", "phonetic": "/prəˈpəʊz/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "提议；求婚" }
    ]
  },
  {
    "id": "roar", "word": "roar", "phonetic": "/rɔː/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "吼叫；呼喊" },
      { "pos": "n.", "zh": "吼" }
    ]
  },
  {
    "id": "tobacco", "word": "tobacco", "phonetic": "/təˈbækəʊ/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "烟草，烟叶" }
    ]
  },
  {
    "id": "critic", "word": "critic", "phonetic": "/ˈkrɪtɪk/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "评论家；批评者，挑剔的人" }
    ]
  },
  {
    "id": "fundamental", "word": "fundamental", "phonetic": "/ˌfʌndəˈmentl/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "根本的，十分重要的；基本的" }
    ]
  },
  {
    "id": "manage", "word": "manage", "phonetic": "/ˈmænɪdʒ/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "管理；设法；对付" }
    ]
  },
  {
    "id": "confuse", "word": "confuse", "phonetic": "/kənˈfjuːz/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "使混乱，混淆；使困惑" }
    ]
  },
  {
    "id": "spring", "word": "spring", "phonetic": "/sprɪŋ/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "春天，春季" },
      { "pos": "n.", "zh": "泉；弹簧" },
      { "pos": "v.", "zh": "跳，跃" }
    ]
  },
  {
    "id": "ox", "word": "ox", "phonetic": "/ɒks/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "牛；公牛，阉牛" }
    ]
  },
  {
    "id": "alternative", "word": "alternative", "phonetic": "/ɔːlˈtɜːnətɪv/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "可供选择的办法，替代物" },
      { "pos": "adj.", "zh": "可供选择的，替代的；另类的" }
    ]
  },
  {
    "id": "acquaintance", "word": "acquaintance", "phonetic": "/əˈkweɪntəns/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "认识；了解；熟人" }
    ]
  },
  {
    "id": "aggression", "word": "aggression", "phonetic": "/əˈɡreʃn/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "侵略；攻击性" }
    ]
  },
  {
    "id": "monetary", "word": "monetary", "phonetic": "/ˈmɑːnɪteri/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "货币的，金融的" }
    ]
  },
  {
    "id": "induce", "word": "induce", "phonetic": "/ɪnˈduːs/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "引起，导致；劝诱" }
    ]
  },
  {
    "id": "lamb", "word": "lamb", "phonetic": "/læm/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "羔羊，小羊；羔羊肉" }
    ]
  },
  {
    "id": "aptitude", "word": "aptitude", "phonetic": "/ˈæptɪtuːd/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "天资，才能" }
    ]
  },
  {
    "id": "bitter", "word": "bitter", "phonetic": "/ˈbɪtə/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "苦的；痛苦的；激烈的；严寒的" }
    ]
  },
  {
    "id": "validate", "word": "validate", "phonetic": "/ˈvælɪdeɪt/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "证实，确认；使生效" }
    ]
  },
  {
    "id": "preliminary", "word": "preliminary", "phonetic": "/prɪˈlɪmɪnəri/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "预备的，初步的" }
    ]
  },
  {
    "id": "scale", "word": "scale", "phonetic": "/skeɪl/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "规模；等级，标度；比例（尺）" },
      { "pos": "n.", "zh": "天平，磅秤" }
    ]
  },
  {
    "id": "infant", "word": "infant", "phonetic": "/ˈɪnfənt/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "婴儿" },
      { "pos": "adj.", "zh": "婴儿的" }
    ]
  },
  {
    "id": "mighty", "word": "mighty", "phonetic": "/ˈmaɪti/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "强大的；巨大的" }
    ]
  },
  {
    "id": "humorous", "word": "humorous", "phonetic": "/ˈhjuːmərəs/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "富于幽默的，诙谐的" }
    ]
  },
  {
    "id": "article", "word": "article", "phonetic": "/ˈɑːtɪkl/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "文章；（协议的）条款；物品；冠词" }
    ]
  },
  {
    "id": "corridor", "word": "corridor", "phonetic": "/ˈkɒrɪdɔː/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "走廊，回廊，通路" }
    ]
  },
  {
    "id": "under", "word": "under", "phonetic": "/ˈʌndə/", "unit": 5,
    "senses": [
      { "pos": "prep.", "zh": "在…下面；低于，少于；在…（情况）下" }
    ]
  },
  {
    "id": "splash", "word": "splash", "phonetic": "/splæʃ/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "溅，泼，飞溅" },
      { "pos": "n.", "zh": "溅，泼，飞溅" }
    ]
  },
  {
    "id": "dominance", "word": "dominance", "phonetic": "/ˈdɑːmɪnəns/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "支配地位，优势" }
    ]
  },
  {
    "id": "team", "word": "team", "phonetic": "/tiːm/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "队，组" }
    ]
  },
  {
    "id": "every", "word": "every", "phonetic": "/ˈevri/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "每一的；每隔…的" }
    ]
  },
  {
    "id": "advisable", "word": "advisable", "phonetic": "/ədˈvaɪzəbl/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "明智的；可取的" }
    ]
  },
  {
    "id": "aerial", "word": "aerial", "phonetic": "/ˈeriəl/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "空中的，航空的" },
      { "pos": "n.", "zh": "天线" }
    ]
  },
  {
    "id": "complicated", "word": "complicated", "phonetic": "/ˈkɒmplɪkeɪtɪd/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "复杂的，难懂的" }
    ]
  },
  {
    "id": "square", "word": "square", "phonetic": "/skweə/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "正方形；广场；平方" },
      { "pos": "adj.", "zh": "正方形的；平方的" }
    ]
  },
  {
    "id": "foot", "word": "foot", "phonetic": "/fʊt/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "脚；最下部；英尺" }
    ]
  },
  {
    "id": "lorry", "word": "lorry", "phonetic": "/ˈlɒri/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "运货汽车，卡车" }
    ]
  },
  {
    "id": "cater", "word": "cater", "phonetic": "/ˈkeɪtər/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "承办酒席；满足需要，迎合" }
    ]
  },
  {
    "id": "speculate", "word": "speculate", "phonetic": "/ˈspekjuleɪt/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "推测，猜想；投机" }
    ]
  },
  {
    "id": "sway", "word": "sway", "phonetic": "/sweɪ/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "摇动；摇" }
    ]
  },
  {
    "id": "dusk", "word": "dusk", "phonetic": "/dʌsk/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "薄暮，黄昏，幽暗" }
    ]
  },
  {
    "id": "haze", "word": "haze", "phonetic": "/heɪz/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "薄雾，霾；迷糊" }
    ]
  },
  {
    "id": "since", "word": "since", "phonetic": "/sɪns/", "unit": 5,
    "senses": [
      { "pos": "conj.", "zh": "自从；因为，既然" },
      { "pos": "prep.", "zh": "自从" },
      { "pos": "adv.", "zh": "从那以后" }
    ]
  },
  {
    "id": "literature", "word": "literature", "phonetic": "/ˈlɪtərɪtʃə/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "文学；文献" }
    ]
  },
  {
    "id": "mess", "word": "mess", "phonetic": "/mes/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "混乱，混杂，肮脏" }
    ]
  },
  {
    "id": "bite", "word": "bite", "phonetic": "/baɪt/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "咬；（虫等）叮，蜇" },
      { "pos": "n.", "zh": "咬；一口（食物）" }
    ]
  },
  {
    "id": "teacher", "word": "teacher", "phonetic": "/ˈtiːtʃə/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "教师，老师，先生" }
    ]
  },
  {
    "id": "bang", "word": "bang", "phonetic": "/bæŋ/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "猛击，砰地撞上" },
      { "pos": "n.", "zh": "巨响；猛击" }
    ]
  },
  {
    "id": "pain", "word": "pain", "phonetic": "/peɪn/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "痛，疼痛；辛苦" }
    ]
  },
  {
    "id": "kneel", "word": "kneel", "phonetic": "/niːl/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "跪，跪下，跪着" }
    ]
  },
  {
    "id": "holiday", "word": "holiday", "phonetic": "/ˈhɒlɪdeɪ/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "假日，节日；假期" }
    ]
  },
  {
    "id": "these", "word": "these", "phonetic": "/ðiːz/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "这些" },
      { "pos": "pron.", "zh": "这些" }
    ]
  },
  {
    "id": "core", "word": "core", "phonetic": "/kɔː/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "果实的心，核心" }
    ]
  },
  {
    "id": "elegant", "word": "elegant", "phonetic": "/ˈelɪɡənt/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "优雅的，精美的" }
    ]
  },
  {
    "id": "if", "word": "if", "phonetic": "/ɪf/", "unit": 5,
    "senses": [
      { "pos": "conj.", "zh": "假如，如果；是否；即使" }
    ]
  },
  {
    "id": "hurt", "word": "hurt", "phonetic": "/hɜːt/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "使受伤；使伤心；疼痛" },
      { "pos": "adj.", "zh": "受伤的" }
    ]
  },
  {
    "id": "somewhere", "word": "somewhere", "phonetic": "/ˈsʌmweə/", "unit": 5,
    "senses": [
      { "pos": "adv.", "zh": "在某处" },
      { "pos": "n.", "zh": "某地" }
    ]
  },
  {
    "id": "commune", "word": "commune", "phonetic": "/ˈkɑːmjuːn/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "公社，群居团体" }
    ]
  },
  {
    "id": "anchor", "word": "anchor", "phonetic": "/ˈæŋkə/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "锚" },
      { "pos": "v.", "zh": "抛锚，停泊" }
    ]
  },
  {
    "id": "guitar", "word": "guitar", "phonetic": "/ɡɪˈtɑːr/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "吉他" }
    ]
  },
  {
    "id": "explode", "word": "explode", "phonetic": "/ɪksˈpləʊd/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "使爆炸；爆炸" }
    ]
  },
  {
    "id": "tendency", "word": "tendency", "phonetic": "/ˈtendənsi/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "趋向，趋势，倾向" }
    ]
  },
  {
    "id": "theoretical", "word": "theoretical", "phonetic": "/ˌθɪəˈretɪkəl/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "理论（上）的" }
    ]
  },
  {
    "id": "struggle", "word": "struggle", "phonetic": "/ˈstrʌɡl/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "斗争，奋斗" },
      { "pos": "v.", "zh": "斗争，奋斗" }
    ]
  },
  {
    "id": "judge", "word": "judge", "phonetic": "/dʒʌdʒ/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "法官；裁判员" },
      { "pos": "v.", "zh": "判断；审判；评判" }
    ]
  },
  {
    "id": "machine", "word": "machine", "phonetic": "/məˈʃiːn/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "机器；机械" }
    ]
  },
  {
    "id": "physician", "word": "physician", "phonetic": "/fɪˈzɪʃən/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "医生，内科医生" }
    ]
  },
  {
    "id": "interrupt", "word": "interrupt", "phonetic": "/ˌɪntəˈrʌpt/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "打断，打扰；中止" }
    ]
  },
  {
    "id": "both", "word": "both", "phonetic": "/bəʊθ/", "unit": 5,
    "senses": [
      { "pos": "pron.", "zh": "两者（都）" },
      { "pos": "adj.", "zh": "两个…（都）的" },
      { "pos": "conj.", "zh": "（和 and 连用）既…又…" }
    ]
  },
  {
    "id": "him", "word": "him", "phonetic": "/hɪm/", "unit": 5,
    "senses": [
      { "pos": "pron.", "zh": "他（作宾语）" }
    ]
  },
  {
    "id": "soft", "word": "soft", "phonetic": "/sɒft/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "软的；柔和的" }
    ]
  },
  {
    "id": "air conditioner", "word": "air conditioner", "phonetic": "/ˈer kəndɪʃənər/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "空调机" }
    ]
  },
  {
    "id": "await", "word": "await", "phonetic": "/əˈweɪt/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "等候，期待" }
    ]
  },
  {
    "id": "trigger", "word": "trigger", "phonetic": "/ˈtrɪɡər/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "引发，触发" },
      { "pos": "n.", "zh": "扳机；起因" }
    ]
  },
  {
    "id": "treatment", "word": "treatment", "phonetic": "/ˈtriːtmənt/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "待遇；治疗，疗法" }
    ]
  },
  {
    "id": "ditch", "word": "ditch", "phonetic": "/dɪtʃ/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "沟，沟渠，渠道" }
    ]
  },
  {
    "id": "liberal", "word": "liberal", "phonetic": "/ˈlɪbərəl/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "开明的，思想开放的；（政治上）自由主义的；慷慨的" }
    ]
  },
  {
    "id": "biology", "word": "biology", "phonetic": "/baɪˈɒlədʒi/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "生物学" }
    ]
  },
  {
    "id": "symbol", "word": "symbol", "phonetic": "/ˈsɪmbəl/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "象征；符号，记号" }
    ]
  },
  {
    "id": "garage", "word": "garage", "phonetic": "/ˈɡærɑːʒ/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "车库；汽车修理厂" }
    ]
  },
  {
    "id": "worst", "word": "worst", "phonetic": "/wɜːst/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "最坏的" },
      { "pos": "adv.", "zh": "最坏地" }
    ]
  },
  {
    "id": "sketch", "word": "sketch", "phonetic": "/sketʃ/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "速写，素描；概述" },
      { "pos": "v.", "zh": "画速写" }
    ]
  },
  {
    "id": "invaluable", "word": "invaluable", "phonetic": "/ɪnˈvæljuəbl/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "极宝贵的，非常有用的" }
    ]
  },
  {
    "id": "accurate", "word": "accurate", "phonetic": "/ˈækjərət/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "准确的；精确的" }
    ]
  },
  {
    "id": "friend", "word": "friend", "phonetic": "/frend/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "朋友，友人" }
    ]
  },
  {
    "id": "incredible", "word": "incredible", "phonetic": "/ɪnˈkredəbl/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "难以置信的；极好的" }
    ]
  },
  {
    "id": "inside", "word": "inside", "phonetic": "/ˌɪnˈsaɪd/", "unit": 5,
    "senses": [
      { "pos": "prep.", "zh": "在…里面" },
      { "pos": "adv.", "zh": "在里面" },
      { "pos": "n.", "zh": "内部，里面" },
      { "pos": "adj.", "zh": "里面的" }
    ]
  },
  {
    "id": "literate", "word": "literate", "phonetic": "/ˈlɪtərət/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "有读写能力的，识字的" }
    ]
  },
  {
    "id": "resource", "word": "resource", "phonetic": "/rɪˈsɔːs/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "资源，物力；办法" }
    ]
  },
  {
    "id": "comment", "word": "comment", "phonetic": "/ˈkɒment/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "评论，意见" },
      { "pos": "v.", "zh": "评论，发表意见" }
    ]
  },
  {
    "id": "network", "word": "network", "phonetic": "/ˈnetwɜːk/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "网状物；网络" }
    ]
  },
  {
    "id": "balloon", "word": "balloon", "phonetic": "/bəˈluːn/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "气球，玩具气球" }
    ]
  },
  {
    "id": "panda", "word": "panda", "phonetic": "/ˈpændə/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "熊猫" }
    ]
  },
  {
    "id": "goods", "word": "goods", "phonetic": "/ɡʊdz/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "货物，商品" }
    ]
  },
  {
    "id": "immediate", "word": "immediate", "phonetic": "/ɪˈmiːdjət/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "立即的；直接的" }
    ]
  },
  {
    "id": "four", "word": "four", "phonetic": "/fɔː/", "unit": 5,
    "senses": [
      { "pos": "num.", "zh": "四，四个" }
    ]
  },
  {
    "id": "purify", "word": "purify", "phonetic": "/ˈpjʊərɪfaɪ/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "使纯净，使洁净" }
    ]
  },
  {
    "id": "psychological", "word": "psychological", "phonetic": "/ˌsaɪkəˈlɒdʒɪkəl/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "心理（学）的" }
    ]
  },
  {
    "id": "pretty", "word": "pretty", "phonetic": "/ˈprɪti/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "漂亮的，标致的" },
      { "pos": "adv.", "zh": "相当，很" }
    ]
  },
  {
    "id": "thief", "word": "thief", "phonetic": "/θiːf/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "窃贼，偷窃犯" }
    ]
  },
  {
    "id": "shame", "word": "shame", "phonetic": "/ʃeɪm/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "羞耻，羞愧；羞辱；遗憾的事" }
    ]
  },
  {
    "id": "weird", "word": "weird", "phonetic": "/wɪrd/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "怪异的，离奇的" }
    ]
  },
  {
    "id": "morning", "word": "morning", "phonetic": "/ˈmɔːnɪŋ/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "早晨，上午" }
    ]
  },
  {
    "id": "launch", "word": "launch", "phonetic": "/lɔːntʃ/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "发射；发起，发动；推出（新产品）" },
      { "pos": "n.", "zh": "发射；（新产品）发布" }
    ]
  },
  {
    "id": "call", "word": "call", "phonetic": "/kɔːl/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "把…叫做；叫，喊；打电话；召集" },
      { "pos": "n.", "zh": "电话；呼叫；拜访" }
    ]
  },
  {
    "id": "medical", "word": "medical", "phonetic": "/ˈmedɪkəl/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "医学的，医疗的" }
    ]
  },
  {
    "id": "singular", "word": "singular", "phonetic": "/ˈsɪŋɡjʊlə/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "（语法）单数的；非凡的" },
      { "pos": "n.", "zh": "单数" }
    ]
  },
  {
    "id": "external", "word": "external", "phonetic": "/eksˈtɜːnl/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "外部的，外来的；对外的" }
    ]
  },
  {
    "id": "film", "word": "film", "phonetic": "/fɪlm/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "电影，影片；胶卷；薄膜" },
      { "pos": "v.", "zh": "拍摄" }
    ]
  },
  {
    "id": "marathon", "word": "marathon", "phonetic": "/ˈmærəθɑːn/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "马拉松赛跑；漫长而艰巨的事" }
    ]
  },
  {
    "id": "split", "word": "split", "phonetic": "/splɪt/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "（使）裂开；分裂；分担，平分" },
      { "pos": "n.", "zh": "裂口；分裂" }
    ]
  },
  {
    "id": "awkward", "word": "awkward", "phonetic": "/ˈɔːkwəd/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "笨拙的；尴尬的" }
    ]
  },
  {
    "id": "identification", "word": "identification", "phonetic": "/aɪˌdentɪfɪˈkeɪʃn/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "识别，鉴定；身份证明" }
    ]
  },
  {
    "id": "infect", "word": "infect", "phonetic": "/ɪnˈfekt/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "传染；感染" }
    ]
  },
  {
    "id": "blue", "word": "blue", "phonetic": "/bluː/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "蓝色的；忧郁的，沮丧的" },
      { "pos": "n.", "zh": "蓝色" }
    ]
  },
  {
    "id": "information", "word": "information", "phonetic": "/ˌɪnfəˈmeɪʃən/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "消息，信息；通知" }
    ]
  },
  {
    "id": "officer", "word": "officer", "phonetic": "/ˈɒfɪsə/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "军官；官员；警官" }
    ]
  },
  {
    "id": "height", "word": "height", "phonetic": "/haɪt/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "高，高度；身高；高处" }
    ]
  },
  {
    "id": "register", "word": "register", "phonetic": "/ˈredʒɪstə/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "登记，注册" },
      { "pos": "v.", "zh": "登记，注册" }
    ]
  },
  {
    "id": "demand", "word": "demand", "phonetic": "/dɪˈmɑːnd/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "要求；需要" },
      { "pos": "n.", "zh": "要求；需求" }
    ]
  },
  {
    "id": "splendor", "word": "splendor", "phonetic": "/ˈsplendər/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "壮丽，辉煌" }
    ]
  },
  {
    "id": "model", "word": "model", "phonetic": "/ˈmɒdl/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "模型；模范，榜样；模特儿；（产品的）型号" }
    ]
  },
  {
    "id": "cell", "word": "cell", "phonetic": "/sel/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "细胞；单人牢房，小房间；电池" }
    ]
  },
  {
    "id": "mat", "word": "mat", "phonetic": "/mæt/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "席子；草席；垫子" }
    ]
  },
  {
    "id": "disco", "word": "disco", "phonetic": "/ˈdɪskoʊ/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "迪斯科舞厅，迪斯科舞会" }
    ]
  },
  {
    "id": "clothing", "word": "clothing", "phonetic": "/ˈkləʊðɪŋ/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "（统称）衣服，服装" }
    ]
  },
  {
    "id": "virtually", "word": "virtually", "phonetic": "/ˈvɜːtjuəli/", "unit": 5,
    "senses": [
      { "pos": "adv.", "zh": "几乎；实际上，事实上" }
    ]
  },
  {
    "id": "slight", "word": "slight", "phonetic": "/slaɪt/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "轻微的；瘦小的" }
    ]
  },
  {
    "id": "pulse", "word": "pulse", "phonetic": "/pʌls/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "脉搏；脉冲，脉动" }
    ]
  },
  {
    "id": "peasant", "word": "peasant", "phonetic": "/ˈpezənt/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "农民" }
    ]
  },
  {
    "id": "along", "word": "along", "phonetic": "/əˈlɒŋ/", "unit": 5,
    "senses": [
      { "pos": "prep.", "zh": "沿着" },
      { "pos": "adv.", "zh": "向前" }
    ]
  },
  {
    "id": "specimen", "word": "specimen", "phonetic": "/ˈspesɪmɪn/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "样本，标本，样品" }
    ]
  },
  {
    "id": "catalog", "word": "catalog", "phonetic": "/ˈkætəlɒɡ/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "目录，目录册" }
    ]
  },
  {
    "id": "admire", "word": "admire", "phonetic": "/ədˈmaɪə/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "钦佩，羡慕，赞赏" }
    ]
  },
  {
    "id": "weight", "word": "weight", "phonetic": "/weɪt/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "重量；体重；重物；重担" }
    ]
  },
  {
    "id": "anyhow", "word": "anyhow", "phonetic": "/ˈenihaʊ/", "unit": 5,
    "senses": [
      { "pos": "adv.", "zh": "无论如何，不管怎样（同 anyway）" }
    ]
  },
  {
    "id": "middle-class", "word": "middle-class", "phonetic": "/ˌmɪdl ˈklæs/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "中产阶级的" }
    ]
  },
  {
    "id": "industry", "word": "industry", "phonetic": "/ˈɪndəstri/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "工业，产业；勤劳" }
    ]
  },
  {
    "id": "browser", "word": "browser", "phonetic": "/ˈbraʊzər/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "浏览器" }
    ]
  },
  {
    "id": "breakthrough", "word": "breakthrough", "phonetic": "/ˈbreɪkθruː/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "突破，重大进展" }
    ]
  },
  {
    "id": "deceit", "word": "deceit", "phonetic": "/dɪˈsiːt/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "欺骗，欺诈" }
    ]
  },
  {
    "id": "classify", "word": "classify", "phonetic": "/ˈklæsɪfaɪ/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "把…分类" }
    ]
  },
  {
    "id": "lack", "word": "lack", "phonetic": "/læk/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "缺乏，不足" },
      { "pos": "n.", "zh": "缺乏，不足" }
    ]
  },
  {
    "id": "boost", "word": "boost", "phonetic": "/buːst/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "促进，提高" },
      { "pos": "n.", "zh": "促进，推动" }
    ]
  },
  {
    "id": "awful", "word": "awful", "phonetic": "/ˈɔːfʊl/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "糟糕的，可怕的；令人不愉快的" }
    ]
  },
  {
    "id": "number", "word": "number", "phonetic": "/ˈnʌmbə/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "数，数字；号码" }
    ]
  },
  {
    "id": "stage", "word": "stage", "phonetic": "/steɪdʒ/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "阶段，时期；舞台" },
      { "pos": "v.", "zh": "上演；举办，组织" }
    ]
  },
  {
    "id": "kin", "word": "kin", "phonetic": "/kɪn/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "（总称）亲属，家族" }
    ]
  },
  {
    "id": "workout", "word": "workout", "phonetic": "/ˈwɜːrkaʊt/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "锻炼，健身" }
    ]
  },
  {
    "id": "travel", "word": "travel", "phonetic": "/ˈtrævl/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "旅行" },
      { "pos": "n.", "zh": "旅行" }
    ]
  },
  {
    "id": "midnight", "word": "midnight", "phonetic": "/ˈmɪdˌnaɪt/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "午夜，子夜，夜半" }
    ]
  },
  {
    "id": "atom", "word": "atom", "phonetic": "/ˈætəm/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "原子；微粒；微量" }
    ]
  },
  {
    "id": "conventional", "word": "conventional", "phonetic": "/kənˈvenʃənl/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "传统的，常规的；普通的；习惯的" }
    ]
  },
  {
    "id": "satellite", "word": "satellite", "phonetic": "/ˈsætəlaɪt/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "卫星；人造卫星" }
    ]
  },
  {
    "id": "think", "word": "think", "phonetic": "/θɪŋk/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "想；想要；认为" }
    ]
  },
  {
    "id": "delegate", "word": "delegate", "phonetic": "n. /ˈdelɪɡət/；v. /ˈdelɪɡeɪt/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "代表" },
      { "pos": "v.", "zh": "委派；授（权）" }
    ]
  },
  {
    "id": "transport", "word": "transport", "phonetic": "v. /trænsˈpɔːt/；n. /ˈtrænspɔːt/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "运输" },
      { "pos": "n.", "zh": "运输" }
    ]
  },
  {
    "id": "mud", "word": "mud", "phonetic": "/mʌd/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "软泥，泥浆" }
    ]
  },
  {
    "id": "visual", "word": "visual", "phonetic": "/ˈvɪʒuəl/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "视觉的；看的；看得见的" }
    ]
  },
  {
    "id": "privilege", "word": "privilege", "phonetic": "/ˈprɪvɪlɪdʒ/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "特权，优惠" }
    ]
  },
  {
    "id": "idiomatic", "word": "idiomatic", "phonetic": "/ˌɪdiəˈmætɪk/", "unit": 5,
    "senses": [
      { "pos": "adj.", "zh": "符合语言习惯的；惯用的" }
    ]
  },
  {
    "id": "rod", "word": "rod", "phonetic": "/rɒd/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "杆，竿，棒" }
    ]
  },
  {
    "id": "pronoun", "word": "pronoun", "phonetic": "/ˈprəʊnaʊn/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "代名词" }
    ]
  },
  {
    "id": "formula", "word": "formula", "phonetic": "/ˈfɔːmjʊlə/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "公式；配方；方案" }
    ]
  },
  {
    "id": "burden", "word": "burden", "phonetic": "/ˈbɜːdn/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "负担；重担" },
      { "pos": "v.", "zh": "使负担" }
    ]
  },
  {
    "id": "staple", "word": "staple", "phonetic": "/ˈsteɪpl/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "主食，主要产品；订书钉" },
      { "pos": "adj.", "zh": "主要的，基本的" },
      { "pos": "v.", "zh": "用订书机订" }
    ]
  },
  {
    "id": "detail", "word": "detail", "phonetic": "/ˈdiːteɪl/", "unit": 5,
    "senses": [
      { "pos": "n.", "zh": "细节；详情" },
      { "pos": "v.", "zh": "详细说明" }
    ]
  },
  {
    "id": "prepare", "word": "prepare", "phonetic": "/prɪˈpeə/", "unit": 5,
    "senses": [
      { "pos": "v.", "zh": "准备，预备" }
    ]
  },
  // ==================== List 6 ====================
  {
    "id": "quick", "word": "quick", "phonetic": "/kwɪk/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "快的；敏捷的" }
    ]
  },
  {
    "id": "for", "word": "for", "phonetic": "/fɔː/", "unit": 6,
    "senses": [
      { "pos": "prep.", "zh": "为，为了；给；（时间、距离）长达；支持" },
      { "pos": "conj.", "zh": "因为" }
    ]
  },
  {
    "id": "distribute", "word": "distribute", "phonetic": "/dɪˈstrɪbjuːt/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "分发，分送；分布" }
    ]
  },
  {
    "id": "lemon", "word": "lemon", "phonetic": "/ˈlemən/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "柠檬，柠檬树" }
    ]
  },
  {
    "id": "treat", "word": "treat", "phonetic": "/triːt/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "对待；处理；治疗" },
      { "pos": "n.", "zh": "款待" }
    ]
  },
  {
    "id": "distress", "word": "distress", "phonetic": "/dɪsˈtres/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "忧虑，悲伤；危难，贫困" },
      { "pos": "v.", "zh": "使忧虑，使悲伤" }
    ]
  },
  {
    "id": "mouse", "word": "mouse", "phonetic": "/maʊs/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "老鼠；鼠标" }
    ]
  },
  {
    "id": "belly", "word": "belly", "phonetic": "/ˈbeli/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "肚子，腹部" }
    ]
  },
  {
    "id": "cooperation", "word": "cooperation", "phonetic": "/koʊˌɑːpəˈreɪʃn/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "合作，协作" }
    ]
  },
  {
    "id": "confusion", "word": "confusion", "phonetic": "/kənˈfjuːʒən/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "混乱；骚乱；混淆" }
    ]
  },
  {
    "id": "gray", "word": "gray", "phonetic": "/ɡreɪ/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "灰色的" },
      { "pos": "n.", "zh": "灰色" }
    ]
  },
  {
    "id": "attain", "word": "attain", "phonetic": "/əˈteɪn/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "达到，获得，完成" }
    ]
  },
  {
    "id": "fertile", "word": "fertile", "phonetic": "/ˈfɜːtaɪl/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "肥沃的；多产的" }
    ]
  },
  {
    "id": "light", "word": "light", "phonetic": "/laɪt/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "光，光线；灯" },
      { "pos": "adj.", "zh": "轻的；浅色的；明亮的" },
      { "pos": "v.", "zh": "点燃；照亮" }
    ]
  },
  {
    "id": "blanket", "word": "blanket", "phonetic": "/ˈblæŋkɪt/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "毛毯，毯子，羊毛毯" }
    ]
  },
  {
    "id": "barber", "word": "barber", "phonetic": "/ˈbɑːbə/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "理发师" }
    ]
  },
  {
    "id": "explore", "word": "explore", "phonetic": "/ɪksˈplɔː/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "探险，探索" }
    ]
  },
  {
    "id": "picture", "word": "picture", "phonetic": "/ˈpɪktʃə/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "画，图片；照片；情景" },
      { "pos": "v.", "zh": "想象；描绘" }
    ]
  },
  {
    "id": "hospitality", "word": "hospitality", "phonetic": "/ˌhɑːspɪˈtæləti/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "好客，殷勤款待" }
    ]
  },
  {
    "id": "cohesion", "word": "cohesion", "phonetic": "/koʊˈhiːʒn/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "凝聚力，团结" }
    ]
  },
  {
    "id": "cruel", "word": "cruel", "phonetic": "/ˈkrʊəl/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "残忍的，残酷的" }
    ]
  },
  {
    "id": "exception", "word": "exception", "phonetic": "/ɪkˈsepʃən/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "例外，除外" }
    ]
  },
  {
    "id": "green", "word": "green", "phonetic": "/ɡriːn/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "绿色的" },
      { "pos": "n.", "zh": "绿色" }
    ]
  },
  {
    "id": "result", "word": "result", "phonetic": "/rɪˈzʌlt/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "结果；成绩，成果" },
      { "pos": "v.", "zh": "（和 from 连用）由…引起；（和 in 连用）导致" }
    ]
  },
  {
    "id": "trip", "word": "trip", "phonetic": "/trɪp/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "旅行，行程" },
      { "pos": "v.", "zh": "绊倒；失足" }
    ]
  },
  {
    "id": "personnel", "word": "personnel", "phonetic": "/ˌpɜːsəˈnel/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "全体人员，全体职员" }
    ]
  },
  {
    "id": "livelihood", "word": "livelihood", "phonetic": "/ˈlaɪvlihʊd/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "生计，谋生手段" }
    ]
  },
  {
    "id": "apparent", "word": "apparent", "phonetic": "/əˈpærənt/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "表面上的；明显的" }
    ]
  },
  {
    "id": "brass", "word": "brass", "phonetic": "/brɑːs/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "黄铜；黄铜器" }
    ]
  },
  {
    "id": "forbid", "word": "forbid", "phonetic": "/fəˈbɪd/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "禁止，不许；阻止" }
    ]
  },
  {
    "id": "drug", "word": "drug", "phonetic": "/drʌɡ/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "药，药物；毒品" }
    ]
  },
  {
    "id": "cousin", "word": "cousin", "phonetic": "/ˈkʌzn/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "堂（或表）兄弟（姐妹）" }
    ]
  },
  {
    "id": "intend", "word": "intend", "phonetic": "/ɪnˈtend/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "想要，打算；意指" }
    ]
  },
  {
    "id": "heartfelt", "word": "heartfelt", "phonetic": "/ˈhɑːrtfelt/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "衷心的，真诚的" }
    ]
  },
  {
    "id": "afraid", "word": "afraid", "phonetic": "/əˈfreɪd/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "害怕的；担心的" }
    ]
  },
  {
    "id": "gene", "word": "gene", "phonetic": "/dʒiːn/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "基因" }
    ]
  },
  {
    "id": "narrative", "word": "narrative", "phonetic": "/ˈnærətɪv/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "叙述，故事" },
      { "pos": "adj.", "zh": "叙述的" }
    ]
  },
  {
    "id": "game", "word": "game", "phonetic": "/ɡeɪm/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "游戏；比赛；猎物" }
    ]
  },
  {
    "id": "measure", "word": "measure", "phonetic": "/ˈmeʒə/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "测量；衡量" },
      { "pos": "n.", "zh": "措施，办法；度量单位" }
    ]
  },
  {
    "id": "park", "word": "park", "phonetic": "/pɑːk/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "公园；停车场" },
      { "pos": "v.", "zh": "停（车）" }
    ]
  },
  {
    "id": "melon", "word": "melon", "phonetic": "/ˈmelən/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "瓜，甜瓜" }
    ]
  },
  {
    "id": "project", "word": "project", "phonetic": "n. /ˈprɒdʒekt/；v. /prəˈdʒekt/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "方案，工程，项目" },
      { "pos": "v.", "zh": "伸出；投射" }
    ]
  },
  {
    "id": "sophisticated", "word": "sophisticated", "phonetic": "/səˈfɪstɪkeɪtɪd/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "老练的，见多识广的；复杂精密的" }
    ]
  },
  {
    "id": "peculiar", "word": "peculiar", "phonetic": "/pɪˈkjuːljə/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "奇怪的；特有的" }
    ]
  },
  {
    "id": "rifle", "word": "rifle", "phonetic": "/ˈraɪfl/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "步枪，来复枪" }
    ]
  },
  {
    "id": "master", "word": "master", "phonetic": "/ˈmɑːstə/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "主人；大师，能手；硕士" },
      { "pos": "v.", "zh": "掌握，精通" }
    ]
  },
  {
    "id": "sour", "word": "sour", "phonetic": "/ˈsaʊə/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "酸的；脾气坏的" }
    ]
  },
  {
    "id": "asleep", "word": "asleep", "phonetic": "/əˈsliːp/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "睡着的，睡熟的" }
    ]
  },
  {
    "id": "automatic", "word": "automatic", "phonetic": "/ˌɔːtəˈmætɪk/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "自动的；机械的" }
    ]
  },
  {
    "id": "cucumber", "word": "cucumber", "phonetic": "/ˈkjuːkʌmbə/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "黄瓜" }
    ]
  },
  {
    "id": "fixture", "word": "fixture", "phonetic": "/ˈfɪkstʃər/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "（房屋内的）固定装置" }
    ]
  },
  {
    "id": "robot", "word": "robot", "phonetic": "/ˈrəʊbɒt/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "机器人；自动机" }
    ]
  },
  {
    "id": "paradox", "word": "paradox", "phonetic": "/ˈpærədɑːks/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "自相矛盾的事（或人）；悖论" }
    ]
  },
  {
    "id": "shut", "word": "shut", "phonetic": "/ʃʌt/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "关上，闭上，关闭" }
    ]
  },
  {
    "id": "impression", "word": "impression", "phonetic": "/ɪmˈpreʃən/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "印象；感想；印记" }
    ]
  },
  {
    "id": "annual", "word": "annual", "phonetic": "/ˈænjuəl/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "每年的" },
      { "pos": "n.", "zh": "年报" }
    ]
  },
  {
    "id": "acute", "word": "acute", "phonetic": "/əˈkjuːt/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "尖的，锐的；敏锐的；严重的，急性的" }
    ]
  },
  {
    "id": "gamble", "word": "gamble", "phonetic": "/ˈɡæmbl/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "赌博，冒险" },
      { "pos": "n.", "zh": "冒险" }
    ]
  },
  {
    "id": "fragment", "word": "fragment", "phonetic": "/ˈfræɡmənt/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "碎片，破片，碎块" }
    ]
  },
  {
    "id": "coast", "word": "coast", "phonetic": "/kəʊst/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "海岸，海滨（地区）" }
    ]
  },
  {
    "id": "interior", "word": "interior", "phonetic": "/ɪnˈtɪəriə/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "内的；内地的" },
      { "pos": "n.", "zh": "内部" }
    ]
  },
  {
    "id": "assist", "word": "assist", "phonetic": "/əˈsɪst/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "援助，帮助；搀扶" }
    ]
  },
  {
    "id": "stamp", "word": "stamp", "phonetic": "/stæmp/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "邮票；印章，戳" },
      { "pos": "v.", "zh": "盖章于；跺（脚）" }
    ]
  },
  {
    "id": "orient", "word": "orient", "phonetic": "/ˈɔːrient/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "使适应；使朝向" },
      { "pos": "n.", "zh": "（首字母大写）东方" }
    ]
  },
  {
    "id": "span", "word": "span", "phonetic": "/spæn/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "跨距；一段时间" }
    ]
  },
  {
    "id": "humor", "word": "humor", "phonetic": "/ˈhjuːmə/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "幽默，诙谐，幽默感" }
    ]
  },
  {
    "id": "twelve", "word": "twelve", "phonetic": "/twelv/", "unit": 6,
    "senses": [
      { "pos": "num.", "zh": "十二，十二个" }
    ]
  },
  {
    "id": "afterward", "word": "afterward", "phonetic": "/ˈɑːftəwəd/", "unit": 6,
    "senses": [
      { "pos": "adv.", "zh": "后来，以后" }
    ]
  },
  {
    "id": "mule", "word": "mule", "phonetic": "/mjuːl/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "骡子" }
    ]
  },
  {
    "id": "dew", "word": "dew", "phonetic": "/djuː/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "露，露水" }
    ]
  },
  {
    "id": "briefing", "word": "briefing", "phonetic": "/ˈbriːfɪŋ/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "简报，情况介绍" }
    ]
  },
  {
    "id": "exclamation", "word": "exclamation", "phonetic": "/ˌekskləˈmeɪʃn/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "感叹，惊叫" }
    ]
  },
  {
    "id": "twin", "word": "twin", "phonetic": "/twɪn/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "孪生的" },
      { "pos": "n.", "zh": "孪生儿" }
    ]
  },
  {
    "id": "liquid", "word": "liquid", "phonetic": "/ˈlɪkwɪd/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "液体" },
      { "pos": "adj.", "zh": "液体的" }
    ]
  },
  {
    "id": "bundle", "word": "bundle", "phonetic": "/ˈbʌndl/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "捆，包，束；包袱" }
    ]
  },
  {
    "id": "worship", "word": "worship", "phonetic": "/ˈwɜːʃɪp/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "礼拜；崇拜" },
      { "pos": "v.", "zh": "崇拜" }
    ]
  },
  {
    "id": "given", "word": "given", "phonetic": "/ˈɡɪvn/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "特定的，指定的" },
      { "pos": "prep.", "zh": "考虑到，鉴于" }
    ]
  },
  {
    "id": "behave", "word": "behave", "phonetic": "/bɪˈheɪv/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "表现，举止；运转" }
    ]
  },
  {
    "id": "cigarette", "word": "cigarette", "phonetic": "/sɪɡəˈret/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "香烟，纸烟，卷烟" }
    ]
  },
  {
    "id": "transform", "word": "transform", "phonetic": "/trænsˈfɔːm/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "改变，改造；变换" }
    ]
  },
  {
    "id": "water", "word": "water", "phonetic": "/ˈwɔːtə/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "水" },
      { "pos": "v.", "zh": "使湿，灌溉" }
    ]
  },
  {
    "id": "obtain", "word": "obtain", "phonetic": "/əbˈteɪn/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "获得，得到，买到" }
    ]
  },
  {
    "id": "package", "word": "package", "phonetic": "/ˈpækɪdʒ/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "包裹；包装；一揽子（计划等）" },
      { "pos": "v.", "zh": "包装" }
    ]
  },
  {
    "id": "trend", "word": "trend", "phonetic": "/trend/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "趋势，倾向；时尚" },
      { "pos": "v.", "zh": "趋向；（在网上）成为热门" }
    ]
  },
  {
    "id": "proposal", "word": "proposal", "phonetic": "/prəˈpəʊzəl/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "提议，建议；求婚" }
    ]
  },
  {
    "id": "exclusive", "word": "exclusive", "phonetic": "/ɪkˈskluːsɪv/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "独有的，专用的；高档的" }
    ]
  },
  {
    "id": "media", "word": "media", "phonetic": "/ˈmiːdiə/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "媒体，传播媒介" }
    ]
  },
  {
    "id": "work", "word": "work", "phonetic": "/wɜːk/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "工作；著作，作品" },
      { "pos": "v.", "zh": "工作；（机器等）运转；起作用" }
    ]
  },
  {
    "id": "spacecraft", "word": "spacecraft", "phonetic": "/ˈspeɪskrɑːft/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "航天器，宇宙飞船" }
    ]
  },
  {
    "id": "sand", "word": "sand", "phonetic": "/sænd/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "沙，沙子；沙滩" }
    ]
  },
  {
    "id": "terminal", "word": "terminal", "phonetic": "/ˈtɜːmɪnl/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "末端的" },
      { "pos": "n.", "zh": "末端；终点站，航站楼" }
    ]
  },
  {
    "id": "spend", "word": "spend", "phonetic": "/spend/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "用钱，花费；度过" }
    ]
  },
  {
    "id": "flow", "word": "flow", "phonetic": "/fləʊ/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "流动" },
      { "pos": "n.", "zh": "流动，流量" }
    ]
  },
  {
    "id": "handicap", "word": "handicap", "phonetic": "/ˈhændikæp/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "障碍，不利条件；残疾" },
      { "pos": "v.", "zh": "妨碍" }
    ]
  },
  {
    "id": "somebody", "word": "somebody", "phonetic": "/ˈsʌmbədi/", "unit": 6,
    "senses": [
      { "pos": "pron.", "zh": "某人，有人（同 someone）" }
    ]
  },
  {
    "id": "blame", "word": "blame", "phonetic": "/bleɪm/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "责备，把…归咎于" },
      { "pos": "n.", "zh": "（过错的）责任；责怪" }
    ]
  },
  {
    "id": "leader", "word": "leader", "phonetic": "/ˈliːdə/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "领袖，领导人；首领" }
    ]
  },
  {
    "id": "absorb", "word": "absorb", "phonetic": "/əbˈzɔːrb/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "吸收（液体、热量等）" },
      { "pos": "v.", "zh": "使全神贯注" }
    ]
  },
  {
    "id": "status", "word": "status", "phonetic": "/ˈsteɪtəs/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "地位，身份；状况" }
    ]
  },
  {
    "id": "term", "word": "term", "phonetic": "/tɜːm/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "学期；期限；词语，术语；（常用复数）条件，条款" }
    ]
  },
  {
    "id": "petty", "word": "petty", "phonetic": "/ˈpeti/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "琐碎的，次要的；小气的" }
    ]
  },
  {
    "id": "trunk", "word": "trunk", "phonetic": "/trʌŋk/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "树干；大衣箱；（汽车的）后备箱；象鼻" }
    ]
  },
  {
    "id": "skin", "word": "skin", "phonetic": "/skɪn/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "皮；兽皮；外皮" }
    ]
  },
  {
    "id": "trust", "word": "trust", "phonetic": "/trʌst/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "信任" },
      { "pos": "v.", "zh": "相信；委托" }
    ]
  },
  {
    "id": "effective", "word": "effective", "phonetic": "/ɪˈfektɪv/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "有效的；有影响的" }
    ]
  },
  {
    "id": "corporation", "word": "corporation", "phonetic": "/ˌkɔːpəˈreɪʃən/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "公司，企业；社团" }
    ]
  },
  {
    "id": "ground", "word": "ground", "phonetic": "/ɡraʊnd/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "地面；场地；（常用复数）理由，根据" }
    ]
  },
  {
    "id": "principal", "word": "principal", "phonetic": "/ˈprɪnsɪpəl/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "主要的" },
      { "pos": "n.", "zh": "（中小学）校长；本金" }
    ]
  },
  {
    "id": "strength", "word": "strength", "phonetic": "/streŋθ/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "力，力量，力气" }
    ]
  },
  {
    "id": "double", "word": "double", "phonetic": "/ˈdʌbl/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "两倍的；双的，双人的" },
      { "pos": "n.", "zh": "两倍" },
      { "pos": "v.", "zh": "（使）加倍" }
    ]
  },
  {
    "id": "public", "word": "public", "phonetic": "/ˈpʌblɪk/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "公共的；公众的；公开的" },
      { "pos": "n.", "zh": "公众" }
    ]
  },
  {
    "id": "vanity", "word": "vanity", "phonetic": "/ˈvænɪti/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "虚荣心，虚夸" }
    ]
  },
  {
    "id": "musician", "word": "musician", "phonetic": "/mjuːˈzɪʃən/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "音乐家；作曲家" }
    ]
  },
  {
    "id": "king", "word": "king", "phonetic": "/kɪŋ/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "国王，君主" }
    ]
  },
  {
    "id": "workforce", "word": "workforce", "phonetic": "/ˈwɜːrkfɔːrs/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "劳动力；全体员工" }
    ]
  },
  {
    "id": "century", "word": "century", "phonetic": "/ˈsentʃʊri/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "世纪，百年" }
    ]
  },
  {
    "id": "scheme", "word": "scheme", "phonetic": "/skiːm/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "计划，规划；诡计" }
    ]
  },
  {
    "id": "federation", "word": "federation", "phonetic": "/ˌfedəˈreɪʃn/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "联邦；联合会" }
    ]
  },
  {
    "id": "hold", "word": "hold", "phonetic": "/həʊld/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "拿住，抱住；举行；容纳；拥有，持有" },
      { "pos": "n.", "zh": "抓住；控制" }
    ]
  },
  {
    "id": "hydrogen", "word": "hydrogen", "phonetic": "/ˈhaɪdrəʊdʒən/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "氢" }
    ]
  },
  {
    "id": "largely", "word": "largely", "phonetic": "/ˈlɑːdʒli/", "unit": 6,
    "senses": [
      { "pos": "adv.", "zh": "大部分；大量地" }
    ]
  },
  {
    "id": "juice", "word": "juice", "phonetic": "/dʒuːs/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "（水果等）汁，液" }
    ]
  },
  {
    "id": "lean", "word": "lean", "phonetic": "/liːn/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "倾斜，屈身；靠" },
      { "pos": "adj.", "zh": "（人或肉）瘦的" }
    ]
  },
  {
    "id": "communicate", "word": "communicate", "phonetic": "/kəˈmjuːnɪkeɪt/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "交流，沟通；通讯；传达；传播" }
    ]
  },
  {
    "id": "present", "word": "present", "phonetic": "adj. /ˈpreznt/；n. /ˈpreznt/；v. /prɪˈzent/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "现在的；出席的" },
      { "pos": "n.", "zh": "礼物，赠送物" },
      { "pos": "n.", "zh": "现在，目前" },
      { "pos": "v.", "zh": "赠送；介绍；提出" }
    ]
  },
  {
    "id": "standard", "word": "standard", "phonetic": "/ˈstændəd/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "标准" },
      { "pos": "adj.", "zh": "标准的" }
    ]
  },
  {
    "id": "intact", "word": "intact", "phonetic": "/ɪnˈtækt/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "完好无损的，完整的" }
    ]
  },
  {
    "id": "instantaneous", "word": "instantaneous", "phonetic": "/ˌɪnstənˈteɪniəs/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "瞬间的，即刻的" }
    ]
  },
  {
    "id": "appointment", "word": "appointment", "phonetic": "/əˈpɔɪntmənt/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "任命；约定，约会" }
    ]
  },
  {
    "id": "compose", "word": "compose", "phonetic": "/kəmˈpəʊz/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "组成，构成；创作" }
    ]
  },
  {
    "id": "consequence", "word": "consequence", "phonetic": "/ˈkɒnsɪkwəns/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "结果，后果" }
    ]
  },
  {
    "id": "update", "word": "update", "phonetic": "v. /ˌʌpˈdeɪt/；n. /ˈʌpdeɪt/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "更新，使现代化" },
      { "pos": "n.", "zh": "更新；最新消息" }
    ]
  },
  {
    "id": "acquisition", "word": "acquisition", "phonetic": "/ˌækwɪˈzɪʃn/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "获得，习得；收购" }
    ]
  },
  {
    "id": "avenue", "word": "avenue", "phonetic": "/ˈævɪnjuː/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "林荫道，道路；大街" }
    ]
  },
  {
    "id": "throat", "word": "throat", "phonetic": "/θrəʊt/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "咽喉，喉咙；嗓音" }
    ]
  },
  {
    "id": "remarkable", "word": "remarkable", "phonetic": "/rɪˈmɑːkəbl/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "异常的，非凡的" }
    ]
  },
  {
    "id": "tragedy", "word": "tragedy", "phonetic": "/ˈtrædʒɪdi/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "悲剧；惨事，惨案" }
    ]
  },
  {
    "id": "further", "word": "further", "phonetic": "/ˈfɜːðə/", "unit": 6,
    "senses": [
      { "pos": "adv.", "zh": "更进一步地；更远地" },
      { "pos": "adj.", "zh": "更进一步的；更远的" }
    ]
  },
  {
    "id": "nonsense", "word": "nonsense", "phonetic": "/ˈnɒnsəns/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "胡说，废话" }
    ]
  },
  {
    "id": "series", "word": "series", "phonetic": "/ˈsɪəriːz/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "连续，系列；丛书" }
    ]
  },
  {
    "id": "sea", "word": "sea", "phonetic": "/siː/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "海，海洋" }
    ]
  },
  {
    "id": "agree", "word": "agree", "phonetic": "/əˈɡriː/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "同意；持相同意见" }
    ]
  },
  {
    "id": "essential", "word": "essential", "phonetic": "/ɪˈsenʃəl/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "必要的，本质的" }
    ]
  },
  {
    "id": "betray", "word": "betray", "phonetic": "/bɪˈtreɪ/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "背叛；辜负；泄漏" }
    ]
  },
  {
    "id": "philosophy", "word": "philosophy", "phonetic": "/fɪˈlɒsəfi/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "哲学；哲理；人生观" }
    ]
  },
  {
    "id": "mill", "word": "mill", "phonetic": "/mɪl/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "磨坊；制造厂" }
    ]
  },
  {
    "id": "gear", "word": "gear", "phonetic": "/ɡɪr/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "排挡，齿轮；装备" },
      { "pos": "v.", "zh": "使适合" }
    ]
  },
  {
    "id": "precaution", "word": "precaution", "phonetic": "/prɪˈkɔːʃən/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "预防；警惕" }
    ]
  },
  {
    "id": "satisfactory", "word": "satisfactory", "phonetic": "/ˌsætɪsˈfæktəri/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "令人满意的，良好的" }
    ]
  },
  {
    "id": "combine", "word": "combine", "phonetic": "/kəmˈbaɪn/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "使结合；兼有" }
    ]
  },
  {
    "id": "owing to", "word": "owing to", "phonetic": "/ˈoʊɪŋ tə/", "unit": 6,
    "senses": [
      { "pos": "prep.", "zh": "由于，因为" }
    ]
  },
  {
    "id": "profound", "word": "profound", "phonetic": "/prəˈfaʊnd/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "深刻的，深远的；渊博的" }
    ]
  },
  {
    "id": "rude", "word": "rude", "phonetic": "/ruːd/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "粗鲁的，无礼的；粗糙的" }
    ]
  },
  {
    "id": "stationary", "word": "stationary", "phonetic": "/ˈsteɪʃəneri/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "静止的，不动的；不变的" }
    ]
  },
  {
    "id": "parent", "word": "parent", "phonetic": "/ˈpeərənt/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "父亲，母亲；家长" }
    ]
  },
  {
    "id": "retail", "word": "retail", "phonetic": "/ˈriːteɪl/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "零售" },
      { "pos": "v.", "zh": "零售" }
    ]
  },
  {
    "id": "camp", "word": "camp", "phonetic": "/kæmp/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "营地；野营" },
      { "pos": "v.", "zh": "露营，宿营" }
    ]
  },
  {
    "id": "shrimp", "word": "shrimp", "phonetic": "/ʃrɪmp/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "虾，小虾" }
    ]
  },
  {
    "id": "though", "word": "though", "phonetic": "/ðəʊ/", "unit": 6,
    "senses": [
      { "pos": "conj.", "zh": "虽然，尽管" },
      { "pos": "adv.", "zh": "（放在句末）不过，可是" }
    ]
  },
  {
    "id": "wrist", "word": "wrist", "phonetic": "/rɪst/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "腕，腕关节" }
    ]
  },
  {
    "id": "cost", "word": "cost", "phonetic": "/kɒst/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "费用，价格；成本；代价" },
      { "pos": "v.", "zh": "花费；使付出（代价）" }
    ]
  },
  {
    "id": "bounce", "word": "bounce", "phonetic": "/baʊns/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "反跳，弹起；跳起" }
    ]
  },
  {
    "id": "supplement", "word": "supplement", "phonetic": "/ˈsʌplɪmənt/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "增补，补充" },
      { "pos": "v.", "zh": "增补，补充" }
    ]
  },
  {
    "id": "frontier", "word": "frontier", "phonetic": "/ˈfrʌntjə/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "边境；边疆；新领域" }
    ]
  },
  {
    "id": "interpreter", "word": "interpreter", "phonetic": "/ɪnˈtɜːprɪtə/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "译员，口译者" }
    ]
  },
  {
    "id": "fellow", "word": "fellow", "phonetic": "/ˈfeləʊ/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "家伙，人；伙伴，同伴" },
      { "pos": "adj.", "zh": "同伴的，同类的" }
    ]
  },
  {
    "id": "lily", "word": "lily", "phonetic": "/ˈlɪli/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "百合花" }
    ]
  },
  {
    "id": "waiter", "word": "waiter", "phonetic": "/ˈweɪtə/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "侍者，服务员" }
    ]
  },
  {
    "id": "horizontal", "word": "horizontal", "phonetic": "/ˌhɒrɪˈzɒntl/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "地平的；水平的" }
    ]
  },
  {
    "id": "top", "word": "top", "phonetic": "/tɒp/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "顶部；首位" },
      { "pos": "adj.", "zh": "最高的；顶级的" }
    ]
  },
  {
    "id": "bait", "word": "bait", "phonetic": "/beɪt/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "诱饵" },
      { "pos": "v.", "zh": "引诱" }
    ]
  },
  {
    "id": "badly", "word": "badly", "phonetic": "/ˈbædli/", "unit": 6,
    "senses": [
      { "pos": "adv.", "zh": "坏，差；严重地；非常，极其" }
    ]
  },
  {
    "id": "here", "word": "here", "phonetic": "/hɪə/", "unit": 6,
    "senses": [
      { "pos": "adv.", "zh": "这里；向这里" }
    ]
  },
  {
    "id": "generous", "word": "generous", "phonetic": "/ˈdʒenərəs/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "慷慨的；宽厚的" }
    ]
  },
  {
    "id": "cement", "word": "cement", "phonetic": "/sɪˈment/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "水泥；胶泥" },
      { "pos": "v.", "zh": "粘结" }
    ]
  },
  {
    "id": "continent", "word": "continent", "phonetic": "/ˈkɒntɪnənt/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "大陆；陆地；洲" }
    ]
  },
  {
    "id": "backup", "word": "backup", "phonetic": "/ˈbækʌp/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "备份；后援" }
    ]
  },
  {
    "id": "recycle", "word": "recycle", "phonetic": "/ˌriːˈsaɪkl/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "回收利用，再利用" }
    ]
  },
  {
    "id": "art", "word": "art", "phonetic": "/ɑːt/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "艺术，美术；技术" }
    ]
  },
  {
    "id": "wonder", "word": "wonder", "phonetic": "/ˈwʌndə/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "想知道；感到惊奇" },
      { "pos": "n.", "zh": "惊奇；奇迹" }
    ]
  },
  {
    "id": "cute", "word": "cute", "phonetic": "/kjuːt/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "可爱的，漂亮的；机灵的" }
    ]
  },
  {
    "id": "reveal", "word": "reveal", "phonetic": "/rɪˈviːl/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "展现；揭示，揭露" }
    ]
  },
  {
    "id": "tackle", "word": "tackle", "phonetic": "/ˈtækl/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "应付，处理；（足球等）抢断" },
      { "pos": "n.", "zh": "用具；抢断" }
    ]
  },
  {
    "id": "appropriate", "word": "appropriate", "phonetic": "/əˈprəʊpriɪt/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "适当的，恰当的" }
    ]
  },
  {
    "id": "bread", "word": "bread", "phonetic": "/bred/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "面包；食物，粮食" }
    ]
  },
  {
    "id": "reside", "word": "reside", "phonetic": "/rɪˈzaɪd/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "居住，定居；在于" }
    ]
  },
  {
    "id": "shot", "word": "shot", "phonetic": "/ʃɒt/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "射击，开枪；射门，投篮；照片，镜头；（打）针" }
    ]
  },
  {
    "id": "punch", "word": "punch", "phonetic": "/pʌntʃ/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "用拳猛击；打（孔）" },
      { "pos": "n.", "zh": "拳打；冲压机" }
    ]
  },
  {
    "id": "last", "word": "last", "phonetic": "/lɑːst/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "最后的；上一个的，刚过去的" },
      { "pos": "adv.", "zh": "最后；上一次" },
      { "pos": "v.", "zh": "持续" }
    ]
  },
  {
    "id": "jet", "word": "jet", "phonetic": "/dʒet/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "喷气式飞机；喷嘴" }
    ]
  },
  {
    "id": "direct", "word": "direct", "phonetic": "/dɪˈrekt/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "直接的；直率的" },
      { "pos": "v.", "zh": "指导；指挥；指路；导演" }
    ]
  },
  {
    "id": "sensible", "word": "sensible", "phonetic": "/ˈsensəbl/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "明智的，合情合理的；实用的" }
    ]
  },
  {
    "id": "hut", "word": "hut", "phonetic": "/hʌt/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "小屋，棚屋" }
    ]
  },
  {
    "id": "email", "word": "email", "phonetic": "/ˈiːmeɪl/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "电子邮件" },
      { "pos": "v.", "zh": "发电子邮件" }
    ]
  },
  {
    "id": "warrior", "word": "warrior", "phonetic": "/ˈwɔːriər/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "武士，战士" }
    ]
  },
  {
    "id": "ray", "word": "ray", "phonetic": "/reɪ/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "光线，射线，辐射线" }
    ]
  },
  {
    "id": "variety", "word": "variety", "phonetic": "/vəˈraɪəti/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "多样化；种类；变种" }
    ]
  },
  {
    "id": "chart", "word": "chart", "phonetic": "/tʃɑːt/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "图，图表；海图" }
    ]
  },
  {
    "id": "legislation", "word": "legislation", "phonetic": "/ˌledʒɪsˈleɪʃn/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "立法；（总称）法律，法规" }
    ]
  },
  {
    "id": "density", "word": "density", "phonetic": "/ˈdensɪti/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "密集，稠密；密度" }
    ]
  },
  {
    "id": "brush", "word": "brush", "phonetic": "/brʌʃ/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "刷子；画笔" },
      { "pos": "v.", "zh": "刷" }
    ]
  },
  {
    "id": "hesitant", "word": "hesitant", "phonetic": "/ˈhezɪtənt/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "犹豫的，迟疑的" }
    ]
  },
  {
    "id": "forehead", "word": "forehead", "phonetic": "/ˈfɔːhed/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "额头，前额" }
    ]
  },
  {
    "id": "merry", "word": "merry", "phonetic": "/ˈmeri/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "欢乐的，愉快的" }
    ]
  },
  {
    "id": "assess", "word": "assess", "phonetic": "/əˈses/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "评估，评价；估价" }
    ]
  },
  {
    "id": "primarily", "word": "primarily", "phonetic": "/ˈpraɪmərɪli/", "unit": 6,
    "senses": [
      { "pos": "adv.", "zh": "首先；主要地" }
    ]
  },
  {
    "id": "apologetic", "word": "apologetic", "phonetic": "/əˌpɑːləˈdʒetɪk/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "道歉的，歉意的" }
    ]
  },
  {
    "id": "sort", "word": "sort", "phonetic": "/sɔːt/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "种类；类别" },
      { "pos": "v.", "zh": "整理" }
    ]
  },
  {
    "id": "upright", "word": "upright", "phonetic": "/ˌʌpˈraɪt/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "垂直的；正直的" }
    ]
  },
  {
    "id": "well-being", "word": "well-being", "phonetic": "/ˈwel biːɪŋ/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "健康，幸福" }
    ]
  },
  {
    "id": "confidential", "word": "confidential", "phonetic": "/ˌkɑːnfɪˈdenʃl/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "机密的，保密的" }
    ]
  },
  {
    "id": "define", "word": "define", "phonetic": "/dɪˈfaɪn/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "给…下定义；限定" }
    ]
  },
  {
    "id": "numerous", "word": "numerous", "phonetic": "/ˈnjuːmərəs/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "为数众多的；许多" }
    ]
  },
  {
    "id": "submissive", "word": "submissive", "phonetic": "/səbˈmɪsɪv/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "顺从的，听话的" }
    ]
  },
  {
    "id": "skip", "word": "skip", "phonetic": "/skɪp/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "跳过，略过；逃（课）；蹦跳" }
    ]
  },
  {
    "id": "sociology", "word": "sociology", "phonetic": "/ˌsoʊsiˈɑːlədʒi/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "社会学" }
    ]
  },
  {
    "id": "crane", "word": "crane", "phonetic": "/kreɪn/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "起重机；鹤" }
    ]
  },
  {
    "id": "flag", "word": "flag", "phonetic": "/flæɡ/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "旗，旗帜" }
    ]
  },
  {
    "id": "even", "word": "even", "phonetic": "/ˈiːvən/", "unit": 6,
    "senses": [
      { "pos": "adv.", "zh": "甚至；更加" },
      { "pos": "adj.", "zh": "均匀的；平坦的；相等的；偶数的" }
    ]
  },
  {
    "id": "increase", "word": "increase", "phonetic": "v. /ɪnˈkriːs/；n. /ˈɪŋkriːs/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "增加" },
      { "pos": "n.", "zh": "增加" }
    ]
  },
  {
    "id": "army", "word": "army", "phonetic": "/ˈɑːmi/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "军队；陆军" }
    ]
  },
  {
    "id": "read", "word": "read", "phonetic": "/riːd/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "读，看懂" }
    ]
  },
  {
    "id": "strengthen", "word": "strengthen", "phonetic": "/ˈstreŋθən/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "加强，巩固" }
    ]
  },
  {
    "id": "desirable", "word": "desirable", "phonetic": "/dɪˈzaɪərəbl/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "令人向往的；可取的" }
    ]
  },
  {
    "id": "clothes", "word": "clothes", "phonetic": "/kləʊðz/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "（复数）衣服，服装" }
    ]
  },
  {
    "id": "wear", "word": "wear", "phonetic": "/weə/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "穿着，戴；磨损" }
    ]
  },
  {
    "id": "Medicare", "word": "Medicare", "phonetic": "/ˈmedɪker/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "（美国的）老年医疗保险" }
    ]
  },
  {
    "id": "comparison", "word": "comparison", "phonetic": "/kəmˈpærɪsn/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "比较，对照；比拟" }
    ]
  },
  {
    "id": "grip", "word": "grip", "phonetic": "/ɡrɪp/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "握紧，抓牢" },
      { "pos": "n.", "zh": "紧握" }
    ]
  },
  {
    "id": "hasten", "word": "hasten", "phonetic": "/ˈheɪsn/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "加速，促进；赶紧" }
    ]
  },
  {
    "id": "comfort", "word": "comfort", "phonetic": "/ˈkʌmfət/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "舒适；安慰" },
      { "pos": "v.", "zh": "安慰" }
    ]
  },
  {
    "id": "faculty", "word": "faculty", "phonetic": "/ˈfækəlti/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "（大学的）系，院；全体教师；才能，天赋" }
    ]
  },
  {
    "id": "fly", "word": "fly", "phonetic": "/flaɪ/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "蝇，苍蝇" },
      { "pos": "v.", "zh": "飞行" }
    ]
  },
  {
    "id": "tolerant", "word": "tolerant", "phonetic": "/ˈtɑːlərənt/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "宽容的，容忍的；耐受的" }
    ]
  },
  {
    "id": "stir", "word": "stir", "phonetic": "/stɜː/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "搅拌；（使）微动；激起" }
    ]
  },
  {
    "id": "collaborate", "word": "collaborate", "phonetic": "/kəˈlæbəreɪt/", "unit": 6,
    "senses": [
      { "pos": "v.", "zh": "合作，协作" }
    ]
  },
  {
    "id": "cyberspace", "word": "cyberspace", "phonetic": "/ˈsaɪbərspeɪs/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "网络空间" }
    ]
  },
  {
    "id": "critical", "word": "critical", "phonetic": "/ˈkrɪtɪkəl/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "批评的；关键的；危急的" }
    ]
  },
  {
    "id": "atomic", "word": "atomic", "phonetic": "/əˈtɒmɪk/", "unit": 6,
    "senses": [
      { "pos": "adj.", "zh": "原子的；原子能的" }
    ]
  },
  {
    "id": "deficiency", "word": "deficiency", "phonetic": "/dɪˈfɪʃnsi/", "unit": 6,
    "senses": [
      { "pos": "n.", "zh": "缺乏，不足；缺陷" }
    ]
  },
  // ==================== List 7 ====================
  {
    "id": "program", "word": "program", "phonetic": "/ˈprəʊɡræm/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "节目；计划，方案；课程；（电脑）程序" },
      { "pos": "v.", "zh": "编写程序" }
    ]
  },
  {
    "id": "rich", "word": "rich", "phonetic": "/rɪtʃ/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "富有的；丰富的；肥沃的" }
    ]
  },
  {
    "id": "accommodation", "word": "accommodation", "phonetic": "/əˌkɒməˈdeɪʃən/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "住处，膳宿" }
    ]
  },
  {
    "id": "drain", "word": "drain", "phonetic": "/dreɪn/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "排水；（使）流干；使精疲力竭" },
      { "pos": "n.", "zh": "下水道，排水管" }
    ]
  },
  {
    "id": "luck", "word": "luck", "phonetic": "/lʌk/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "运气；好运，幸运" }
    ]
  },
  {
    "id": "normal", "word": "normal", "phonetic": "/ˈnɔːməl/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "正常的，普通的" }
    ]
  },
  {
    "id": "anything", "word": "anything", "phonetic": "/ˈeniθɪŋ/", "unit": 7,
    "senses": [
      { "pos": "pron.", "zh": "任何事物；一切" }
    ]
  },
  {
    "id": "crucial", "word": "crucial", "phonetic": "/ˈkruːʃl/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "至关重要的，决定性的" }
    ]
  },
  {
    "id": "buy", "word": "buy", "phonetic": "/baɪ/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "买，购买" }
    ]
  },
  {
    "id": "skate", "word": "skate", "phonetic": "/skeɪt/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "冰鞋；滑冰" },
      { "pos": "v.", "zh": "滑冰" }
    ]
  },
  {
    "id": "assistant", "word": "assistant", "phonetic": "/əˈsɪstənt/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "助手，助理；助教" }
    ]
  },
  {
    "id": "furthermore", "word": "furthermore", "phonetic": "/ˌfɜːðəˈmɔː/", "unit": 7,
    "senses": [
      { "pos": "adv.", "zh": "而且，此外" }
    ]
  },
  {
    "id": "fossil", "word": "fossil", "phonetic": "/ˈfɑːsl/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "化石" }
    ]
  },
  {
    "id": "daily", "word": "daily", "phonetic": "/ˈdeɪli/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "每日的；日常的" },
      { "pos": "adv.", "zh": "每天" },
      { "pos": "n.", "zh": "日报" }
    ]
  },
  {
    "id": "govern", "word": "govern", "phonetic": "/ˈɡʌvən/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "统治，治理；支配" }
    ]
  },
  {
    "id": "downtown", "word": "downtown", "phonetic": "/ˌdaʊnˈtaʊn/", "unit": 7,
    "senses": [
      { "pos": "adv.", "zh": "在市中心，往市中心" },
      { "pos": "n.", "zh": "市中心" }
    ]
  },
  {
    "id": "abroad", "word": "abroad", "phonetic": "/əˈbrɔːd/", "unit": 7,
    "senses": [
      { "pos": "adv.", "zh": "在国外，到国外" }
    ]
  },
  {
    "id": "reckon", "word": "reckon", "phonetic": "/ˈrekən/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "认为，估计；计算" }
    ]
  },
  {
    "id": "pause", "word": "pause", "phonetic": "/pɔːz/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "中止，暂停" },
      { "pos": "v.", "zh": "中止，暂停" }
    ]
  },
  {
    "id": "table", "word": "table", "phonetic": "/ˈteɪbl/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "桌子，餐桌；表格" }
    ]
  },
  {
    "id": "animal", "word": "animal", "phonetic": "/ˈænɪməl/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "动物，兽" },
      { "pos": "adj.", "zh": "动物的" }
    ]
  },
  {
    "id": "fault", "word": "fault", "phonetic": "/fɔːlt/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "缺点；过失；故障" }
    ]
  },
  {
    "id": "swing", "word": "swing", "phonetic": "/swɪŋ/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "摇摆，摆动；（使）旋转" },
      { "pos": "n.", "zh": "摇摆；秋千" }
    ]
  },
  {
    "id": "resign", "word": "resign", "phonetic": "/rɪˈzaɪn/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "辞职；放弃" }
    ]
  },
  {
    "id": "bail", "word": "bail", "phonetic": "/beɪl/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "保释（金）" },
      { "pos": "v.", "zh": "保释；帮助摆脱困境" }
    ]
  },
  {
    "id": "sunshine", "word": "sunshine", "phonetic": "/ˈsʌnʃaɪn/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "（直射）日光，阳光" }
    ]
  },
  {
    "id": "up-to-date", "word": "up-to-date", "phonetic": "/ˌʌptəˈdeɪt/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "最新的；现代的" }
    ]
  },
  {
    "id": "grant", "word": "grant", "phonetic": "/ɡrɑːnt/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "同意，准许；授予" },
      { "pos": "n.", "zh": "拨款，补助金" }
    ]
  },
  {
    "id": "supper", "word": "supper", "phonetic": "/ˈsʌpə/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "晚饭，晚餐" }
    ]
  },
  {
    "id": "upstairs", "word": "upstairs", "phonetic": "/ˌʌpˈsteəz/", "unit": 7,
    "senses": [
      { "pos": "adv.", "zh": "在楼上" },
      { "pos": "adj.", "zh": "楼上的" }
    ]
  },
  {
    "id": "clever", "word": "clever", "phonetic": "/ˈklevə/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "聪明的；机敏的" }
    ]
  },
  {
    "id": "disaster", "word": "disaster", "phonetic": "/dɪˈzɑːstə/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "灾难，灾祸；天灾" }
    ]
  },
  {
    "id": "framework", "word": "framework", "phonetic": "/ˈfreɪmwɜːk/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "框架，构架，结构" }
    ]
  },
  {
    "id": "oral", "word": "oral", "phonetic": "/ˈɔːrəl/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "口头的；口腔的" }
    ]
  },
  {
    "id": "discipline", "word": "discipline", "phonetic": "/ˈdɪsɪplɪn/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "纪律；训练；学科" },
      { "pos": "v.", "zh": "训练；惩罚" }
    ]
  },
  {
    "id": "extend", "word": "extend", "phonetic": "/ɪksˈtend/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "延长，延伸；扩大；伸出；给予" }
    ]
  },
  {
    "id": "transformation", "word": "transformation", "phonetic": "/ˌtrænsfəˈmeɪʃən/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "变化；改造；转变" }
    ]
  },
  {
    "id": "biscuit", "word": "biscuit", "phonetic": "/ˈbɪskɪt/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "（英）饼干；（美）软饼" }
    ]
  },
  {
    "id": "attentive", "word": "attentive", "phonetic": "/əˈtentɪv/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "专心的，注意的；体贴的" }
    ]
  },
  {
    "id": "resolve", "word": "resolve", "phonetic": "/rɪˈzɒlv/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "解决；决心" },
      { "pos": "n.", "zh": "决心" }
    ]
  },
  {
    "id": "interpret", "word": "interpret", "phonetic": "/ɪnˈtɜːprɪt/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "解释，说明；口译" }
    ]
  },
  {
    "id": "envy", "word": "envy", "phonetic": "/ˈenvi/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "妒忌；羡慕" },
      { "pos": "n.", "zh": "妒忌；羡慕" }
    ]
  },
  {
    "id": "science", "word": "science", "phonetic": "/ˈsaɪəns/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "科学，科学研究" }
    ]
  },
  {
    "id": "haul", "word": "haul", "phonetic": "/hɔːl/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "拖，拉；运送" }
    ]
  },
  {
    "id": "attitude", "word": "attitude", "phonetic": "/ˈætɪtjuːd/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "态度，看法；姿势" }
    ]
  },
  {
    "id": "content", "word": "content", "phonetic": "n. /ˈkɒntent/；adj. /kənˈtent/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "内容，目录；容量" },
      { "pos": "adj.", "zh": "满意的，满足的" }
    ]
  },
  {
    "id": "ballot", "word": "ballot", "phonetic": "/ˈbælət/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "投票；选票" }
    ]
  },
  {
    "id": "fluent", "word": "fluent", "phonetic": "/ˈfluːənt/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "流利的，流畅的" }
    ]
  },
  {
    "id": "correspondent", "word": "correspondent", "phonetic": "/ˌkɒrɪsˈpɒndənt/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "记者，通讯员；通信的人" }
    ]
  },
  {
    "id": "relieve", "word": "relieve", "phonetic": "/rɪˈliːv/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "减轻，解除；救济" }
    ]
  },
  {
    "id": "procedure", "word": "procedure", "phonetic": "/prəˈsiːdʒə/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "程序；手续；过程" }
    ]
  },
  {
    "id": "bitch", "word": "bitch", "phonetic": "/bɪtʃ/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "母狗；（粗话，骂女人）贱人" }
    ]
  },
  {
    "id": "uncle", "word": "uncle", "phonetic": "/ˈʌŋkl/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "伯父，叔父，舅父" }
    ]
  },
  {
    "id": "kitchen", "word": "kitchen", "phonetic": "/ˈkɪtʃɪn/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "厨房，灶间" }
    ]
  },
  {
    "id": "forecast", "word": "forecast", "phonetic": "/ˈfɔːkɑːst/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "预测，预报" },
      { "pos": "v.", "zh": "预测，预报" }
    ]
  },
  {
    "id": "nine", "word": "nine", "phonetic": "/naɪn/", "unit": 7,
    "senses": [
      { "pos": "num.", "zh": "九，九个" }
    ]
  },
  {
    "id": "populate", "word": "populate", "phonetic": "/ˈpɑːpjuleɪt/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "居住于，构成…的人口" }
    ]
  },
  {
    "id": "enter", "word": "enter", "phonetic": "/ˈentə/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "进入；参加，加入；输入" }
    ]
  },
  {
    "id": "grain", "word": "grain", "phonetic": "/ɡreɪn/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "谷物，谷粒；颗粒" }
    ]
  },
  {
    "id": "first", "word": "first", "phonetic": "/fɜːst/", "unit": 7,
    "senses": [
      { "pos": "num.", "zh": "第一" },
      { "pos": "adj.", "zh": "第一的，最初的" },
      { "pos": "adv.", "zh": "首先；第一次" }
    ]
  },
  {
    "id": "vital", "word": "vital", "phonetic": "/ˈvaɪtl/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "极其重要的；生命的；有生命力的" }
    ]
  },
  {
    "id": "scream", "word": "scream", "phonetic": "/skriːm/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "尖叫；呼啸" },
      { "pos": "n.", "zh": "尖叫声" }
    ]
  },
  {
    "id": "applicable", "word": "applicable", "phonetic": "/ˈæplɪkəbl/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "能应用的；适当的" }
    ]
  },
  {
    "id": "surround", "word": "surround", "phonetic": "/səˈraʊnd/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "围，围绕，圈住" }
    ]
  },
  {
    "id": "father", "word": "father", "phonetic": "/ˈfɑːðə/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "父亲；神父；创始人" }
    ]
  },
  {
    "id": "carry", "word": "carry", "phonetic": "/ˈkæri/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "携带；运载；传送" }
    ]
  },
  {
    "id": "spontaneous", "word": "spontaneous", "phonetic": "/spɒnˈteɪniəs/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "自发的，本能的" }
    ]
  },
  {
    "id": "fashion", "word": "fashion", "phonetic": "/ˈfæʃən/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "流行，时尚；时装；方式，样子" }
    ]
  },
  {
    "id": "entertain", "word": "entertain", "phonetic": "/ˌentəˈteɪn/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "使欢乐；招待" }
    ]
  },
  {
    "id": "wherever", "word": "wherever", "phonetic": "/weərˈevə/", "unit": 7,
    "senses": [
      { "pos": "conj.", "zh": "无论在哪里" },
      { "pos": "adv.", "zh": "究竟在哪里" }
    ]
  },
  {
    "id": "pump", "word": "pump", "phonetic": "/pʌmp/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "泵" },
      { "pos": "v.", "zh": "用泵抽；打（气）" }
    ]
  },
  {
    "id": "workshop", "word": "workshop", "phonetic": "/ˈwɜːkʃɒp/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "车间，工场；研讨会，讲习班" }
    ]
  },
  {
    "id": "necessitate", "word": "necessitate", "phonetic": "/nəˈsesɪteɪt/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "使成为必要" }
    ]
  },
  {
    "id": "relate", "word": "relate", "phonetic": "/rɪˈleɪt/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "（使）有联系；（和 to 连用）涉及；讲述" }
    ]
  },
  {
    "id": "accomplish", "word": "accomplish", "phonetic": "/əˈkɒmplɪʃ/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "达到（目的）；完成" }
    ]
  },
  {
    "id": "tend", "word": "tend", "phonetic": "/tend/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "（和 to 连用）往往会，倾向于" },
      { "pos": "v.", "zh": "照料，护理" }
    ]
  },
  {
    "id": "description", "word": "description", "phonetic": "/dɪsˈkrɪpʃən/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "描写，形容；种类" }
    ]
  },
  {
    "id": "teenager", "word": "teenager", "phonetic": "/ˈtiːnˌeɪdʒə/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "青少年（8 个字母）" }
    ]
  },
  {
    "id": "implement", "word": "implement", "phonetic": "v. /ˈɪmplɪment/；n. /ˈɪmplɪmənt/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "实施，执行" },
      { "pos": "n.", "zh": "工具，器具" }
    ]
  },
  {
    "id": "multiply", "word": "multiply", "phonetic": "/ˈmʌltɪplaɪ/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "乘；（使）大大增加；繁殖" }
    ]
  },
  {
    "id": "drunk", "word": "drunk", "phonetic": "/drʌŋk/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "醉的；陶醉的" }
    ]
  },
  {
    "id": "preach", "word": "preach", "phonetic": "/priːtʃ/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "布道，说教；宣扬" }
    ]
  },
  {
    "id": "inhabit", "word": "inhabit", "phonetic": "/ɪnˈhæbɪt/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "居住于，栖息于" }
    ]
  },
  {
    "id": "badminton", "word": "badminton", "phonetic": "/ˈbædmɪntən/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "羽毛球" }
    ]
  },
  {
    "id": "craze", "word": "craze", "phonetic": "/kreɪz/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "一时的狂热，风尚" }
    ]
  },
  {
    "id": "distribution", "word": "distribution", "phonetic": "/ˌdɪstrɪˈbjuːʃən/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "分发，分配；分布" }
    ]
  },
  {
    "id": "event", "word": "event", "phonetic": "/ɪˈvent/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "事件，大事；（体育）比赛项目" }
    ]
  },
  {
    "id": "section", "word": "section", "phonetic": "/ˈsekʃən/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "部分；部门；（报纸的）版，栏" }
    ]
  },
  {
    "id": "strange", "word": "strange", "phonetic": "/streɪndʒ/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "陌生的；奇怪的" }
    ]
  },
  {
    "id": "coach", "word": "coach", "phonetic": "/kəʊtʃ/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "教练；长途汽车" },
      { "pos": "v.", "zh": "训练，辅导" }
    ]
  },
  {
    "id": "leak", "word": "leak", "phonetic": "/liːk/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "漏；泄露" },
      { "pos": "n.", "zh": "漏洞" }
    ]
  },
  {
    "id": "pencil", "word": "pencil", "phonetic": "/ˈpensl/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "铅笔" }
    ]
  },
  {
    "id": "messenger", "word": "messenger", "phonetic": "/ˈmesɪndʒə/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "送信者，信使" }
    ]
  },
  {
    "id": "virus", "word": "virus", "phonetic": "/ˈvaɪrəs/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "病毒" }
    ]
  },
  {
    "id": "rush", "word": "rush", "phonetic": "/rʌʃ/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "冲，奔；匆忙；催促" },
      { "pos": "n.", "zh": "匆忙；冲；（交通等的）高峰" }
    ]
  },
  {
    "id": "answer", "word": "answer", "phonetic": "/ˈɑːnsə/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "回答；接（电话），应（门）" },
      { "pos": "n.", "zh": "回答；答案" }
    ]
  },
  {
    "id": "can", "word": "can", "phonetic": "/kæn/", "unit": 7,
    "senses": [
      { "pos": "aux.", "zh": "能，会；可以" },
      { "pos": "n.", "zh": "罐头；容器" }
    ]
  },
  {
    "id": "alive", "word": "alive", "phonetic": "/əˈlaɪv/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "活着的；活跃的" }
    ]
  },
  {
    "id": "stretch", "word": "stretch", "phonetic": "/stretʃ/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "伸展；拉长" },
      { "pos": "n.", "zh": "伸展；一段（路、时间）" }
    ]
  },
  {
    "id": "sheer", "word": "sheer", "phonetic": "/ʃɪr/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "纯粹的，十足的；陡峭的" }
    ]
  },
  {
    "id": "pine", "word": "pine", "phonetic": "/paɪn/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "松树，松木" }
    ]
  },
  {
    "id": "sequential", "word": "sequential", "phonetic": "/sɪˈkwenʃl/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "按顺序的，连续的" }
    ]
  },
  {
    "id": "form", "word": "form", "phonetic": "/fɔːm/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "形式；形状；表格" },
      { "pos": "v.", "zh": "形成；组成" }
    ]
  },
  {
    "id": "temporary", "word": "temporary", "phonetic": "/ˈtempərəri/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "暂时的，临时的" }
    ]
  },
  {
    "id": "helicopter", "word": "helicopter", "phonetic": "/ˈhelɪkɒptə/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "直升机" }
    ]
  },
  {
    "id": "reverse", "word": "reverse", "phonetic": "/rɪˈvɜːs/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "颠倒，翻转；倒车" },
      { "pos": "n.", "zh": "相反；背面" },
      { "pos": "adj.", "zh": "相反的" }
    ]
  },
  {
    "id": "international", "word": "international", "phonetic": "/ˌɪntəˈnæʃənəl/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "国际的，世界（性）的" }
    ]
  },
  {
    "id": "carriage", "word": "carriage", "phonetic": "/ˈkærɪdʒ/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "客车厢；四轮马车" }
    ]
  },
  {
    "id": "knock", "word": "knock", "phonetic": "/nɒk/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "敲，击，打" },
      { "pos": "n.", "zh": "敲，击，打" }
    ]
  },
  {
    "id": "brown", "word": "brown", "phonetic": "/braʊn/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "褐色的，棕色的" },
      { "pos": "n.", "zh": "褐色，棕色" }
    ]
  },
  {
    "id": "connect", "word": "connect", "phonetic": "/kəˈnekt/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "连接，连结；联系" }
    ]
  },
  {
    "id": "extra", "word": "extra", "phonetic": "/ˈekstrə/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "额外的" },
      { "pos": "adv.", "zh": "特别地" }
    ]
  },
  {
    "id": "laser", "word": "laser", "phonetic": "/ˈleɪzə/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "激光" }
    ]
  },
  {
    "id": "tongue", "word": "tongue", "phonetic": "/tʌŋ/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "舌，舌头；语言" }
    ]
  },
  {
    "id": "except", "word": "except", "phonetic": "/ɪkˈsept/", "unit": 7,
    "senses": [
      { "pos": "prep.", "zh": "除…之外" }
    ]
  },
  {
    "id": "powder", "word": "powder", "phonetic": "/ˈpaʊdə/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "粉末；药粉；火药" }
    ]
  },
  {
    "id": "dense", "word": "dense", "phonetic": "/dens/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "密集的；浓厚的" }
    ]
  },
  {
    "id": "company", "word": "company", "phonetic": "/ˈkʌmpəni/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "公司；陪伴；同伴" }
    ]
  },
  {
    "id": "band", "word": "band", "phonetic": "/bænd/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "乐队；带；波段" }
    ]
  },
  {
    "id": "chest", "word": "chest", "phonetic": "/tʃest/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "胸腔，胸膛；箱子" }
    ]
  },
  {
    "id": "noble", "word": "noble", "phonetic": "/ˈnəʊbəl/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "贵族的；高尚的" }
    ]
  },
  {
    "id": "sweater", "word": "sweater", "phonetic": "/ˈswetə/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "厚运动衫，毛线衫" }
    ]
  },
  {
    "id": "flame", "word": "flame", "phonetic": "/fleɪm/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "火焰；光辉；热情" }
    ]
  },
  {
    "id": "advantage", "word": "advantage", "phonetic": "/ədˈvæntɪdʒ/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "优势；有利条件" }
    ]
  },
  {
    "id": "ballet", "word": "ballet", "phonetic": "/bæˈleɪ/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "芭蕾舞" }
    ]
  },
  {
    "id": "airport", "word": "airport", "phonetic": "/ˈeəpɔːt/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "机场，航空站" }
    ]
  },
  {
    "id": "famine", "word": "famine", "phonetic": "/ˈfæmɪn/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "饥荒；严重的缺乏" }
    ]
  },
  {
    "id": "whatever", "word": "whatever", "phonetic": "/wɒtˈevə/", "unit": 7,
    "senses": [
      { "pos": "pron.", "zh": "无论什么" }
    ]
  },
  {
    "id": "enforce", "word": "enforce", "phonetic": "/ɪnˈfɔːs/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "实施，执行；强制" }
    ]
  },
  {
    "id": "angry", "word": "angry", "phonetic": "/ˈæŋɡri/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "愤怒的，生气的" }
    ]
  },
  {
    "id": "magnet", "word": "magnet", "phonetic": "/ˈmæɡnɪt/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "磁铁，磁石，磁体" }
    ]
  },
  {
    "id": "depend", "word": "depend", "phonetic": "/dɪˈpend/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "依靠，依赖；相信；取决于" }
    ]
  },
  {
    "id": "tomato", "word": "tomato", "phonetic": "/təˈmɑːtəʊ/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "番茄，西红柿" }
    ]
  },
  {
    "id": "fill", "word": "fill", "phonetic": "/fɪl/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "装满，盛满；占满" }
    ]
  },
  {
    "id": "lest", "word": "lest", "phonetic": "/lest/", "unit": 7,
    "senses": [
      { "pos": "conj.", "zh": "惟恐，以免" }
    ]
  },
  {
    "id": "telephone", "word": "telephone", "phonetic": "/ˈtelɪfəʊn/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "电话" },
      { "pos": "v.", "zh": "打电话" }
    ]
  },
  {
    "id": "intimate", "word": "intimate", "phonetic": "/ˈɪntɪmɪt/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "亲密的；个人的" }
    ]
  },
  {
    "id": "urge", "word": "urge", "phonetic": "/ɜːdʒ/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "推进；催促；力劝，敦促" },
      { "pos": "n.", "zh": "冲动" }
    ]
  },
  {
    "id": "diplomatic", "word": "diplomatic", "phonetic": "/ˌdɪpləˈmætɪk/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "外交的；有策略的" }
    ]
  },
  {
    "id": "bleed", "word": "bleed", "phonetic": "/bliːd/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "出血，流血；泌脂" }
    ]
  },
  {
    "id": "corps", "word": "corps", "phonetic": "/kɔːr/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "军团，兵团；（从事某种工作的）一群人" }
    ]
  },
  {
    "id": "friendly", "word": "friendly", "phonetic": "/ˈfrendli/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "友好的，友谊的" }
    ]
  },
  {
    "id": "scholastic", "word": "scholastic", "phonetic": "/skəˈlæstɪk/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "学校的，学业的" }
    ]
  },
  {
    "id": "reinforce", "word": "reinforce", "phonetic": "/ˌriːɪnˈfɔːs/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "增援，支援；加强" }
    ]
  },
  {
    "id": "shorts", "word": "shorts", "phonetic": "/ʃɔːrts/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "短裤" }
    ]
  },
  {
    "id": "lake", "word": "lake", "phonetic": "/leɪk/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "湖" }
    ]
  },
  {
    "id": "lead", "word": "lead", "phonetic": "/liːd/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "带领；领导；导致；领先" },
      { "pos": "n.", "zh": "领先；榜样" },
      { "pos": "n.", "zh": "铅（这个意思读 /led/）" }
    ]
  },
  {
    "id": "flour", "word": "flour", "phonetic": "/ˈflaʊə/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "面粉，粉；粉状物质" }
    ]
  },
  {
    "id": "mission", "word": "mission", "phonetic": "/ˈmɪʃən/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "使命，任务；使团" }
    ]
  },
  {
    "id": "senate", "word": "senate", "phonetic": "/ˈsenɪt/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "参议院，上院" }
    ]
  },
  {
    "id": "rope", "word": "rope", "phonetic": "/rəʊp/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "绳，索" }
    ]
  },
  {
    "id": "dot", "word": "dot", "phonetic": "/dɒt/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "点，圆点" },
      { "pos": "v.", "zh": "打点于" }
    ]
  },
  {
    "id": "herd", "word": "herd", "phonetic": "/hɜːd/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "兽群，牧群" },
      { "pos": "v.", "zh": "放牧" }
    ]
  },
  {
    "id": "own", "word": "own", "phonetic": "/əʊn/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "自己的" },
      { "pos": "v.", "zh": "有，拥有" }
    ]
  },
  {
    "id": "altitude", "word": "altitude", "phonetic": "/ˈæltɪtjuːd/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "海拔，高度；高处" }
    ]
  },
  {
    "id": "agreement", "word": "agreement", "phonetic": "/əˈɡriːmənt/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "协定，协议；同意" }
    ]
  },
  {
    "id": "path", "word": "path", "phonetic": "/pɑːθ/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "路，小道；道路" }
    ]
  },
  {
    "id": "wind", "word": "wind", "phonetic": "n. /wɪnd/；v. /waɪnd/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "风；气息，呼吸" },
      { "pos": "v.", "zh": "绕，缠绕；卷曲" }
    ]
  },
  {
    "id": "dispose", "word": "dispose", "phonetic": "/dɪsˈpəʊz/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "去掉，丢掉；销毁；处理" }
    ]
  },
  {
    "id": "represent", "word": "represent", "phonetic": "/ˌreprɪˈzent/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "描绘；代表；象征" }
    ]
  },
  {
    "id": "nail", "word": "nail", "phonetic": "/neɪl/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "钉；指甲" },
      { "pos": "v.", "zh": "钉" }
    ]
  },
  {
    "id": "spite", "word": "spite", "phonetic": "/spaɪt/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "（与 in、of 连用）不顾，尽管；恶意，怨恨" }
    ]
  },
  {
    "id": "eagle", "word": "eagle", "phonetic": "/ˈiːɡl/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "鹰" }
    ]
  },
  {
    "id": "suggest", "word": "suggest", "phonetic": "/səˈdʒest/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "建议；暗示，启发" }
    ]
  },
  {
    "id": "effort", "word": "effort", "phonetic": "/ˈefət/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "努力；努力的成果" }
    ]
  },
  {
    "id": "dimension", "word": "dimension", "phonetic": "/dɪˈmenʃən/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "尺寸，大小；方面；维度" }
    ]
  },
  {
    "id": "genius", "word": "genius", "phonetic": "/ˈdʒiːnjəs/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "天才，天赋，天资" }
    ]
  },
  {
    "id": "skilled", "word": "skilled", "phonetic": "/skɪld/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "有技能的，熟练的" }
    ]
  },
  {
    "id": "mineral", "word": "mineral", "phonetic": "/ˈmɪnərəl/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "矿物" },
      { "pos": "adj.", "zh": "矿物的" }
    ]
  },
  {
    "id": "concentration", "word": "concentration", "phonetic": "/ˌkɒnsenˈtreɪʃən/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "集中；专注；浓缩" }
    ]
  },
  {
    "id": "history", "word": "history", "phonetic": "/ˈhɪstəri/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "历史；个人经历" }
    ]
  },
  {
    "id": "deaf", "word": "deaf", "phonetic": "/def/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "聋的；不愿听的" }
    ]
  },
  {
    "id": "anew", "word": "anew", "phonetic": "/əˈnuː/", "unit": 7,
    "senses": [
      { "pos": "adv.", "zh": "重新，再" }
    ]
  },
  {
    "id": "assign", "word": "assign", "phonetic": "/əˈsaɪn/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "指派；分配；指定" }
    ]
  },
  {
    "id": "affluence", "word": "affluence", "phonetic": "/ˈæfluəns/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "富裕，富足" }
    ]
  },
  {
    "id": "obligation", "word": "obligation", "phonetic": "/ˌɑːblɪˈɡeɪʃn/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "义务，责任" }
    ]
  },
  {
    "id": "confess", "word": "confess", "phonetic": "/kənˈfes/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "供认，承认；坦白" }
    ]
  },
  {
    "id": "indoor", "word": "indoor", "phonetic": "/ˈɪndɔːr/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "室内的" }
    ]
  },
  {
    "id": "chance", "word": "chance", "phonetic": "/tʃɑːns/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "机会，机遇；可能性" }
    ]
  },
  {
    "id": "phenomenon", "word": "phenomenon", "phonetic": "/fɪˈnɒmɪnən/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "现象" }
    ]
  },
  {
    "id": "recommendation", "word": "recommendation", "phonetic": "/ˌrekəmenˈdeɪʃən/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "推荐，介绍；劝告" }
    ]
  },
  {
    "id": "ahead", "word": "ahead", "phonetic": "/əˈhed/", "unit": 7,
    "senses": [
      { "pos": "adv.", "zh": "在前；向前；提前" }
    ]
  },
  {
    "id": "anyone", "word": "anyone", "phonetic": "/ˈeniwʌn/", "unit": 7,
    "senses": [
      { "pos": "pron.", "zh": "任何人（同 anybody）" }
    ]
  },
  {
    "id": "declare", "word": "declare", "phonetic": "/dɪˈkleə/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "宣布，宣告；断言；声明；表明" }
    ]
  },
  {
    "id": "miss", "word": "miss", "phonetic": "/mɪs/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "错过；未击中；想念" },
      { "pos": "n.", "zh": "小姐，女士（称呼）" }
    ]
  },
  {
    "id": "merely", "word": "merely", "phonetic": "/ˈmɪəli/", "unit": 7,
    "senses": [
      { "pos": "adv.", "zh": "仅仅，只不过" }
    ]
  },
  {
    "id": "microwave", "word": "microwave", "phonetic": "/ˈmaɪkrəweɪv/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "微波炉；微波" },
      { "pos": "v.", "zh": "用微波炉加热" }
    ]
  },
  {
    "id": "confident", "word": "confident", "phonetic": "/ˈkɒnfɪdənt/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "确信的，自信的" }
    ]
  },
  {
    "id": "species", "word": "species", "phonetic": "/ˈspiːʃiːz/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "（生物的）物种，种类" }
    ]
  },
  {
    "id": "break", "word": "break", "phonetic": "/breɪk/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "打破；损坏；破坏" },
      { "pos": "n.", "zh": "休息" }
    ]
  },
  {
    "id": "door", "word": "door", "phonetic": "/dɔː/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "门，通道；一家" }
    ]
  },
  {
    "id": "acknowledge", "word": "acknowledge", "phonetic": "/əkˈnɑːlɪdʒ/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "承认；感谢；告知收到" }
    ]
  },
  {
    "id": "receipt", "word": "receipt", "phonetic": "/rɪˈsiːt/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "收到；收条，收据" }
    ]
  },
  {
    "id": "honor", "word": "honor", "phonetic": "/ˈɒnə/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "荣誉，光荣；尊敬，敬意" },
      { "pos": "v.", "zh": "尊敬；给…荣誉" }
    ]
  },
  {
    "id": "die", "word": "die", "phonetic": "/daɪ/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "死，死亡；灭亡" }
    ]
  },
  {
    "id": "across", "word": "across", "phonetic": "/əˈkrɒs/", "unit": 7,
    "senses": [
      { "pos": "prep.", "zh": "横过；在…对面" }
    ]
  },
  {
    "id": "applause", "word": "applause", "phonetic": "/əˈplɔːz/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "鼓掌，掌声" }
    ]
  },
  {
    "id": "fund", "word": "fund", "phonetic": "/fʌnd/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "资金；基金" },
      { "pos": "v.", "zh": "资助，给…拨款" }
    ]
  },
  {
    "id": "attachment", "word": "attachment", "phonetic": "/əˈtætʃmənt/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "附件；依恋" }
    ]
  },
  {
    "id": "accessible", "word": "accessible", "phonetic": "/əkˈsesəbl/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "可进入的；易得到的；易懂的" }
    ]
  },
  {
    "id": "situate", "word": "situate", "phonetic": "/ˈsɪtʃueɪt/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "使位于，使坐落在" }
    ]
  },
  {
    "id": "rumor", "word": "rumor", "phonetic": "/ˈruːmə/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "谣言，谣传，传闻" }
    ]
  },
  {
    "id": "legend", "word": "legend", "phonetic": "/ˈledʒənd/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "传说，传奇" }
    ]
  },
  {
    "id": "rug", "word": "rug", "phonetic": "/rʌɡ/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "小地毯；毛毯" }
    ]
  },
  {
    "id": "record", "word": "record", "phonetic": "n. /ˈrekɔːd/；v. /rɪˈkɔːd/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "记录；履历；唱片" },
      { "pos": "v.", "zh": "记录；录制" }
    ]
  },
  {
    "id": "electron", "word": "electron", "phonetic": "/ɪˈlektrɒn/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "电子" }
    ]
  },
  {
    "id": "appear", "word": "appear", "phonetic": "/əˈpɪə/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "出现；来到；似乎" }
    ]
  },
  {
    "id": "democratic", "word": "democratic", "phonetic": "/ˌdeməˈkrætɪk/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "民主的，民主政体的" }
    ]
  },
  {
    "id": "sparkle", "word": "sparkle", "phonetic": "/ˈspɑːkl/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "发火花；使闪耀" }
    ]
  },
  {
    "id": "yours", "word": "yours", "phonetic": "/jɔːz/", "unit": 7,
    "senses": [
      { "pos": "pron.", "zh": "你的（东西），你们的（东西）" }
    ]
  },
  {
    "id": "governor", "word": "governor", "phonetic": "/ˈɡʌvənə/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "州长；主管人员" }
    ]
  },
  {
    "id": "frank", "word": "frank", "phonetic": "/fræŋk/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "坦白的，直率的" }
    ]
  },
  {
    "id": "discard", "word": "discard", "phonetic": "/dɪsˈkɑːd/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "丢弃，抛弃，遗弃" }
    ]
  },
  {
    "id": "palm", "word": "palm", "phonetic": "/pɑːm/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "手掌，手心；棕榈树" }
    ]
  },
  {
    "id": "exam", "word": "exam", "phonetic": "/ɪɡˈzæm/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "考试；（身体）检查" }
    ]
  },
  {
    "id": "floor", "word": "floor", "phonetic": "/flɔː/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "地板；楼层" }
    ]
  },
  {
    "id": "autumn", "word": "autumn", "phonetic": "/ˈɔːtəm/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "秋，秋季" }
    ]
  },
  {
    "id": "name", "word": "name", "phonetic": "/neɪm/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "名字；名声" },
      { "pos": "v.", "zh": "给…取名；说出…的名字" }
    ]
  },
  {
    "id": "intelligence", "word": "intelligence", "phonetic": "/ɪnˈtelɪdʒəns/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "智力；理解力；情报" }
    ]
  },
  {
    "id": "lay", "word": "lay", "phonetic": "/leɪ/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "放置；铺设；产（卵），下（蛋）" }
    ]
  },
  {
    "id": "regret", "word": "regret", "phonetic": "/rɪˈɡret/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "懊悔；抱歉；感到遗憾" },
      { "pos": "n.", "zh": "懊悔" }
    ]
  },
  {
    "id": "faith", "word": "faith", "phonetic": "/feɪθ/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "信任，信心；信仰" }
    ]
  },
  {
    "id": "bright", "word": "bright", "phonetic": "/braɪt/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "明亮的；聪明的" }
    ]
  },
  {
    "id": "surf", "word": "surf", "phonetic": "/sɜːrf/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "冲浪；上网浏览" },
      { "pos": "n.", "zh": "拍岸浪花" }
    ]
  },
  {
    "id": "sexual", "word": "sexual", "phonetic": "/ˈsekʃuəl/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "性的，两性的" }
    ]
  },
  {
    "id": "noodle", "word": "noodle", "phonetic": "/ˈnuːdl/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "面条" }
    ]
  },
  {
    "id": "typewriter", "word": "typewriter", "phonetic": "/ˈtaɪpraɪtə/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "打字机" }
    ]
  },
  {
    "id": "care", "word": "care", "phonetic": "/keə/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "关心，介意" },
      { "pos": "n.", "zh": "小心；照顾，照料" }
    ]
  },
  {
    "id": "electricity", "word": "electricity", "phonetic": "/ɪlekˈtrɪsɪti/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "电，电学；电流" }
    ]
  },
  {
    "id": "persist", "word": "persist", "phonetic": "/pəˈsɪst/", "unit": 7,
    "senses": [
      { "pos": "v.", "zh": "坚持，固执；持续" }
    ]
  },
  {
    "id": "good", "word": "good", "phonetic": "/ɡʊd/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "好的；有益的；擅长的" },
      { "pos": "n.", "zh": "好处，利益" }
    ]
  },
  {
    "id": "success", "word": "success", "phonetic": "/səkˈses/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "成功，成就，胜利" }
    ]
  },
  {
    "id": "tunnel", "word": "tunnel", "phonetic": "/ˈtʌnl/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "隧道，坑道，地道" }
    ]
  },
  {
    "id": "hole", "word": "hole", "phonetic": "/həʊl/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "洞；孔眼，裂开处" }
    ]
  },
  {
    "id": "headquarters", "word": "headquarters", "phonetic": "/ˈhedˌkwɔːtəz/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "司令部；总部" }
    ]
  },
  {
    "id": "goodbye", "word": "goodbye", "phonetic": "/ˌɡʊdˈbaɪ/", "unit": 7,
    "senses": [
      { "pos": "int.", "zh": "再见，再会" }
    ]
  },
  {
    "id": "together", "word": "together", "phonetic": "/təˈɡeðə/", "unit": 7,
    "senses": [
      { "pos": "adv.", "zh": "共同，一起" }
    ]
  },
  {
    "id": "born", "word": "born", "phonetic": "/bɔːn/", "unit": 7,
    "senses": [
      { "pos": "adj.", "zh": "天生的；出生的" }
    ]
  },
  {
    "id": "motion", "word": "motion", "phonetic": "/ˈməʊʃən/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "运动；手势；提议" }
    ]
  },
  {
    "id": "collar", "word": "collar", "phonetic": "/ˈkɒlə/", "unit": 7,
    "senses": [
      { "pos": "n.", "zh": "衣领，项圈" }
    ]
  },
  // ==================== List 8 ====================
  {
    "id": "dictionary", "word": "dictionary", "phonetic": "/ˈdɪkʃənəri/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "词典，字典" }
    ]
  },
  {
    "id": "champagne", "word": "champagne", "phonetic": "/ʃæmˈpeɪn/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "香槟酒" }
    ]
  },
  {
    "id": "whale", "word": "whale", "phonetic": "/weɪl/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "鲸" }
    ]
  },
  {
    "id": "hospitable", "word": "hospitable", "phonetic": "/hɑːˈspɪtəbl/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "热情好客的；（环境）舒适的" }
    ]
  },
  {
    "id": "inflate", "word": "inflate", "phonetic": "/ɪnˈfleɪt/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "使充气；使通货膨胀；抬高（价格）" }
    ]
  },
  {
    "id": "professor", "word": "professor", "phonetic": "/prəˈfesə/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "教授" }
    ]
  },
  {
    "id": "shelter", "word": "shelter", "phonetic": "/ˈʃeltə/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "躲避处，住处；掩蔽，庇护" },
      { "pos": "v.", "zh": "躲避；庇护" }
    ]
  },
  {
    "id": "restrain", "word": "restrain", "phonetic": "/rɪsˈtreɪn/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "抑制，遏制；限制" }
    ]
  },
  {
    "id": "mild", "word": "mild", "phonetic": "/maɪld/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "温和的；（病等）轻微的；味淡的" }
    ]
  },
  {
    "id": "somehow", "word": "somehow", "phonetic": "/ˈsʌmhaʊ/", "unit": 8,
    "senses": [
      { "pos": "adv.", "zh": "由于某种原因；不知怎么地" }
    ]
  },
  {
    "id": "persevere", "word": "persevere", "phonetic": "/ˌpɜːrsəˈvɪr/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "坚持不懈，锲而不舍" }
    ]
  },
  {
    "id": "pit", "word": "pit", "phonetic": "/pɪt/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "坑，地坑；煤矿" }
    ]
  },
  {
    "id": "jar", "word": "jar", "phonetic": "/dʒɑː/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "罐子，坛子，广口瓶" }
    ]
  },
  {
    "id": "civilian", "word": "civilian", "phonetic": "/səˈvɪliən/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "平民，百姓" },
      { "pos": "adj.", "zh": "平民的，民用的" }
    ]
  },
  {
    "id": "still", "word": "still", "phonetic": "/stɪl/", "unit": 8,
    "senses": [
      { "pos": "adv.", "zh": "仍然，还" },
      { "pos": "adj.", "zh": "静止的" },
      { "pos": "n.", "zh": "寂静" }
    ]
  },
  {
    "id": "collapse", "word": "collapse", "phonetic": "/kəˈlæps/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "倒坍；崩溃，瓦解" }
    ]
  },
  {
    "id": "possession", "word": "possession", "phonetic": "/pəˈzeʃən/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "拥有，占有；（常用复数）财产，所有物" }
    ]
  },
  {
    "id": "accent", "word": "accent", "phonetic": "/ˈæksənt/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "口音，腔调；重音" }
    ]
  },
  {
    "id": "farther", "word": "farther", "phonetic": "/ˈfɑːðə/", "unit": 8,
    "senses": [
      { "pos": "adv.", "zh": "更远地（指距离）" },
      { "pos": "adj.", "zh": "更远的（指距离）" }
    ]
  },
  {
    "id": "Bible", "word": "Bible", "phonetic": "/ˈbaɪbl/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "基督教《圣经》" }
    ]
  },
  {
    "id": "stop", "word": "stop", "phonetic": "/stɒp/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "停止；阻止" },
      { "pos": "n.", "zh": "停止；车站" }
    ]
  },
  {
    "id": "mental", "word": "mental", "phonetic": "/ˈmentl/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "智力的；精神的" }
    ]
  },
  {
    "id": "found", "word": "found", "phonetic": "/faʊnd/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "创立，创办；建立" }
    ]
  },
  {
    "id": "simple", "word": "simple", "phonetic": "/ˈsɪmpl/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "简单的；朴素的" }
    ]
  },
  {
    "id": "compete", "word": "compete", "phonetic": "/kəmˈpiːt/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "比赛；竞争；对抗" }
    ]
  },
  {
    "id": "lesson", "word": "lesson", "phonetic": "/ˈlesn/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "功课，课；课程；教训" }
    ]
  },
  {
    "id": "ridicule", "word": "ridicule", "phonetic": "/ˈrɪdɪkjuːl/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "嘲笑，讥讽" },
      { "pos": "v.", "zh": "嘲笑，讥讽" }
    ]
  },
  {
    "id": "gentleman", "word": "gentleman", "phonetic": "/ˈdʒentlmən/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "绅士；有教养的人；先生" }
    ]
  },
  {
    "id": "penny", "word": "penny", "phonetic": "/ˈpeni/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "（英）便士；（美）分" }
    ]
  },
  {
    "id": "onto", "word": "onto", "phonetic": "/ˈɒntu/", "unit": 8,
    "senses": [
      { "pos": "prep.", "zh": "到…上" }
    ]
  },
  {
    "id": "strive", "word": "strive", "phonetic": "/straɪv/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "努力，奋斗，力争" }
    ]
  },
  {
    "id": "beer", "word": "beer", "phonetic": "/bɪə/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "啤酒" }
    ]
  },
  {
    "id": "music", "word": "music", "phonetic": "/ˈmjuːzɪk/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "音乐，乐曲，乐谱" }
    ]
  },
  {
    "id": "ornament", "word": "ornament", "phonetic": "/ˈɔːnəmənt/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "装饰物；装饰" }
    ]
  },
  {
    "id": "wed", "word": "wed", "phonetic": "/wed/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "结婚，娶，嫁（3 个字母，同 marry）" }
    ]
  },
  {
    "id": "sink", "word": "sink", "phonetic": "/sɪŋk/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "下沉；（使）沉没；降低" },
      { "pos": "n.", "zh": "水槽，洗涤池" }
    ]
  },
  {
    "id": "document", "word": "document", "phonetic": "n. /ˈdɒkjʊmənt/；v. /ˈdɒkjʊment/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "文件，公文；证件" },
      { "pos": "v.", "zh": "记录，记载" }
    ]
  },
  {
    "id": "atop", "word": "atop", "phonetic": "/əˈtɑːp/", "unit": 8,
    "senses": [
      { "pos": "prep.", "zh": "在…顶上" }
    ]
  },
  {
    "id": "addict", "word": "addict", "phonetic": "/ˈædɪkt/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "上瘾的人；入迷的人" }
    ]
  },
  {
    "id": "chin", "word": "chin", "phonetic": "/tʃɪn/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "颏，下巴" }
    ]
  },
  {
    "id": "librarian", "word": "librarian", "phonetic": "/laɪˈbreəriən/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "图书馆管理员" }
    ]
  },
  {
    "id": "method", "word": "method", "phonetic": "/ˈmeθəd/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "方法，办法；教学法" }
    ]
  },
  {
    "id": "taxi", "word": "taxi", "phonetic": "/ˈtæksi/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "出租汽车" }
    ]
  },
  {
    "id": "cap", "word": "cap", "phonetic": "/kæp/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "帽子，便帽；（瓶、笔等的）盖" }
    ]
  },
  {
    "id": "blackboard", "word": "blackboard", "phonetic": "/ˈblækbɔːd/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "黑板" }
    ]
  },
  {
    "id": "supply", "word": "supply", "phonetic": "/səˈplaɪ/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "供给，供应" },
      { "pos": "n.", "zh": "供给，供应" }
    ]
  },
  {
    "id": "iron", "word": "iron", "phonetic": "/ˈaɪən/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "铁；烙铁" },
      { "pos": "v.", "zh": "烫（衣）" }
    ]
  },
  {
    "id": "equip", "word": "equip", "phonetic": "/ɪˈkwɪp/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "装备，配备" }
    ]
  },
  {
    "id": "excite", "word": "excite", "phonetic": "/ɪkˈsaɪt/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "使激动；引起" }
    ]
  },
  {
    "id": "smart", "word": "smart", "phonetic": "/smɑːt/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "聪明的；时髦漂亮的；智能的" }
    ]
  },
  {
    "id": "fire", "word": "fire", "phonetic": "/ˈfaɪə/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "火；火灾" },
      { "pos": "v.", "zh": "开火，射击；解雇" }
    ]
  },
  {
    "id": "the", "word": "the", "phonetic": "/ðə/", "unit": 8,
    "senses": [
      { "pos": "art.", "zh": "（定冠词）这，那" }
    ]
  },
  {
    "id": "crab", "word": "crab", "phonetic": "/kræb/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "螃蟹，蟹肉" }
    ]
  },
  {
    "id": "accountant", "word": "accountant", "phonetic": "/əˈkaʊntənt/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "会计，会计师" }
    ]
  },
  {
    "id": "agenda", "word": "agenda", "phonetic": "/əˈdʒendə/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "议程；待办事项" }
    ]
  },
  {
    "id": "jewelry", "word": "jewelry", "phonetic": "/ˈdʒuːəlri/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "（总称）珠宝，首饰" }
    ]
  },
  {
    "id": "wrong", "word": "wrong", "phonetic": "/rɒŋ/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "错误的" },
      { "pos": "adv.", "zh": "错，不对" }
    ]
  },
  {
    "id": "health", "word": "health", "phonetic": "/helθ/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "健康，健康状况" }
    ]
  },
  {
    "id": "mass", "word": "mass", "phonetic": "/mæs/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "大量；团，块；群众；（物理）质量" },
      { "pos": "adj.", "zh": "大规模的" }
    ]
  },
  {
    "id": "miserable", "word": "miserable", "phonetic": "/ˈmɪzərəbl/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "痛苦的，悲惨的" }
    ]
  },
  {
    "id": "withdraw", "word": "withdraw", "phonetic": "/wɪðˈdrɔː/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "撤回；撤退；退出；取（钱）" }
    ]
  },
  {
    "id": "neighbor", "word": "neighbor", "phonetic": "/ˈneɪbə/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "邻居，邻国，邻人" }
    ]
  },
  {
    "id": "passive", "word": "passive", "phonetic": "/ˈpæsɪv/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "被动的；消极的" }
    ]
  },
  {
    "id": "trafficking", "word": "trafficking", "phonetic": "/ˈtræfɪkɪŋ/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "非法买卖，贩卖（毒品、人口等）" }
    ]
  },
  {
    "id": "rock", "word": "rock", "phonetic": "/rɒk/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "岩石，石头；摇滚乐" },
      { "pos": "v.", "zh": "摇动，使摇晃" }
    ]
  },
  {
    "id": "ensure", "word": "ensure", "phonetic": "/ɪnˈʃʊə/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "保证，确保" }
    ]
  },
  {
    "id": "systematic", "word": "systematic", "phonetic": "/ˌsɪstəˈmætɪk/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "系统的，有条理的" }
    ]
  },
  {
    "id": "dime", "word": "dime", "phonetic": "/daɪm/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "（美国、加拿大的）一角硬币" }
    ]
  },
  {
    "id": "dissolve", "word": "dissolve", "phonetic": "/dɪˈzɒlv/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "使溶解；解散" }
    ]
  },
  {
    "id": "little", "word": "little", "phonetic": "/ˈlɪtl/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "小的；年幼的；少，几乎没有的" },
      { "pos": "adv.", "zh": "很少，几乎不" },
      { "pos": "pron.", "zh": "没有多少" }
    ]
  },
  {
    "id": "drift", "word": "drift", "phonetic": "/drɪft/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "漂流，漂泊" },
      { "pos": "n.", "zh": "漂流" }
    ]
  },
  {
    "id": "suspicious", "word": "suspicious", "phonetic": "/səˈspɪʃəs/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "可疑的；猜疑的，怀疑的" }
    ]
  },
  {
    "id": "skirt", "word": "skirt", "phonetic": "/skɜːt/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "女裙；边缘；郊区" }
    ]
  },
  {
    "id": "shelf", "word": "shelf", "phonetic": "/ʃelf/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "搁板，架子" }
    ]
  },
  {
    "id": "apply", "word": "apply", "phonetic": "/əˈplaɪ/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "应用，实施，使用；申请" }
    ]
  },
  {
    "id": "chaotic", "word": "chaotic", "phonetic": "/keɪˈɑːtɪk/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "混乱的，无秩序的" }
    ]
  },
  {
    "id": "relationship", "word": "relationship", "phonetic": "/rɪˈleɪʃənʃɪp/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "关系，联系" }
    ]
  },
  {
    "id": "massage", "word": "massage", "phonetic": "/məˈsɑːʒ/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "按摩" },
      { "pos": "v.", "zh": "给…按摩" }
    ]
  },
  {
    "id": "spoon", "word": "spoon", "phonetic": "/spuːn/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "匙，调羹" }
    ]
  },
  {
    "id": "Sunday", "word": "Sunday", "phonetic": "/ˈsʌndeɪ/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "星期日，礼拜日" }
    ]
  },
  {
    "id": "amateur", "word": "amateur", "phonetic": "/ˈæmətər/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "业余爱好者" },
      { "pos": "adj.", "zh": "业余的" }
    ]
  },
  {
    "id": "fierce", "word": "fierce", "phonetic": "/fɪəs/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "凶猛的；激烈的" }
    ]
  },
  {
    "id": "by", "word": "by", "phonetic": "/baɪ/", "unit": 8,
    "senses": [
      { "pos": "prep.", "zh": "在…旁；被，由；用，靠；不迟于" }
    ]
  },
  {
    "id": "balance", "word": "balance", "phonetic": "/ˈbæləns/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "平衡；余额；天平" },
      { "pos": "v.", "zh": "使平衡；权衡" }
    ]
  },
  {
    "id": "fear", "word": "fear", "phonetic": "/fɪə/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "害怕；担心" },
      { "pos": "v.", "zh": "害怕" }
    ]
  },
  {
    "id": "his", "word": "his", "phonetic": "/hɪz/", "unit": 8,
    "senses": [
      { "pos": "pron.", "zh": "他的，他的东西" }
    ]
  },
  {
    "id": "homework", "word": "homework", "phonetic": "/ˈhoʊmwɜːrk/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "家庭作业；准备工作" }
    ]
  },
  {
    "id": "offend", "word": "offend", "phonetic": "/əˈfend/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "冒犯；犯过错" }
    ]
  },
  {
    "id": "dizzy", "word": "dizzy", "phonetic": "/ˈdɪzi/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "头晕的，眩晕的" }
    ]
  },
  {
    "id": "foremost", "word": "foremost", "phonetic": "/ˈfɔːməʊst/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "最初的；第一流的" }
    ]
  },
  {
    "id": "haste", "word": "haste", "phonetic": "/heɪst/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "急速，急忙；草率" }
    ]
  },
  {
    "id": "murder", "word": "murder", "phonetic": "/ˈmɜːdə/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "谋杀，凶杀" },
      { "pos": "v.", "zh": "谋杀，凶杀" }
    ]
  },
  {
    "id": "soon", "word": "soon", "phonetic": "/suːn/", "unit": 8,
    "senses": [
      { "pos": "adv.", "zh": "不久；早，快" }
    ]
  },
  {
    "id": "shrug", "word": "shrug", "phonetic": "/ʃrʌɡ/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "耸肩" },
      { "pos": "n.", "zh": "耸肩" }
    ]
  },
  {
    "id": "noticeable", "word": "noticeable", "phonetic": "/ˈnəʊtɪsəbl/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "显而易见的；重要的" }
    ]
  },
  {
    "id": "sequence", "word": "sequence", "phonetic": "/ˈsiːkwəns/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "连续，继续；次序" }
    ]
  },
  {
    "id": "harness", "word": "harness", "phonetic": "/ˈhɑːnɪs/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "利用（自然力等）；给（马）上挽具" },
      { "pos": "n.", "zh": "马具，挽具" }
    ]
  },
  {
    "id": "guideline", "word": "guideline", "phonetic": "/ˈɡaɪdlaɪn/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "指导方针，准则" }
    ]
  },
  {
    "id": "pupil", "word": "pupil", "phonetic": "/ˈpjuːpɪl/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "学生，小学生" },
      { "pos": "n.", "zh": "瞳孔" }
    ]
  },
  {
    "id": "nation", "word": "nation", "phonetic": "/ˈneɪʃən/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "民族；国家" }
    ]
  },
  {
    "id": "physical", "word": "physical", "phonetic": "/ˈfɪzɪkəl/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "身体的；物质的；物理的" }
    ]
  },
  {
    "id": "alcohol", "word": "alcohol", "phonetic": "/ˈælkəhɒl/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "酒精，乙醇" }
    ]
  },
  {
    "id": "pass", "word": "pass", "phonetic": "/pɑːs/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "经过；通过；及格；传递；（时间）过去" },
      { "pos": "n.", "zh": "及格；通行证" }
    ]
  },
  {
    "id": "decay", "word": "decay", "phonetic": "/dɪˈkeɪ/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "腐烂；衰败" },
      { "pos": "n.", "zh": "腐烂" }
    ]
  },
  {
    "id": "beard", "word": "beard", "phonetic": "/bɪəd/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "胡须，络腮胡子" }
    ]
  },
  {
    "id": "custom", "word": "custom", "phonetic": "/ˈkʌstəm/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "习惯，风俗；海关" }
    ]
  },
  {
    "id": "curb", "word": "curb", "phonetic": "/kɜːrb/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "控制，抑制" },
      { "pos": "n.", "zh": "限制；路缘" }
    ]
  },
  {
    "id": "keep", "word": "keep", "phonetic": "/kiːp/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "保持；保留；继续，不断；饲养；遵守" }
    ]
  },
  {
    "id": "entrance", "word": "entrance", "phonetic": "/ˈentrəns/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "入口，门口；进入" }
    ]
  },
  {
    "id": "willpower", "word": "willpower", "phonetic": "/ˈwɪlpaʊər/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "意志力" }
    ]
  },
  {
    "id": "tool", "word": "tool", "phonetic": "/tuːl/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "工具，器具，用具" }
    ]
  },
  {
    "id": "market", "word": "market", "phonetic": "/ˈmɑːkɪt/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "市场；集市；销路" },
      { "pos": "v.", "zh": "推销，营销" }
    ]
  },
  {
    "id": "but", "word": "but", "phonetic": "/bʌt/", "unit": 8,
    "senses": [
      { "pos": "conj.", "zh": "但是，可是" },
      { "pos": "prep.", "zh": "除…之外" }
    ]
  },
  {
    "id": "prince", "word": "prince", "phonetic": "/prɪns/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "王子，亲王" }
    ]
  },
  {
    "id": "actress", "word": "actress", "phonetic": "/ˈæktrɪs/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "女演员" }
    ]
  },
  {
    "id": "astronaut", "word": "astronaut", "phonetic": "/ˈæstrənɔːt/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "宇宙航行员，宇航员" }
    ]
  },
  {
    "id": "purple", "word": "purple", "phonetic": "/ˈpɜːpl/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "紫色" },
      { "pos": "adj.", "zh": "紫的" }
    ]
  },
  {
    "id": "decisive", "word": "decisive", "phonetic": "/dɪˈsaɪsɪv/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "决定性的；果断的" }
    ]
  },
  {
    "id": "desktop", "word": "desktop", "phonetic": "/ˈdesktɑːp/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "桌面；台式电脑" }
    ]
  },
  {
    "id": "via", "word": "via", "phonetic": "/ˈvaɪə/", "unit": 8,
    "senses": [
      { "pos": "prep.", "zh": "经过；通过" }
    ]
  },
  {
    "id": "approve", "word": "approve", "phonetic": "/əˈpruːv/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "赞成，称许；批准" }
    ]
  },
  {
    "id": "dish", "word": "dish", "phonetic": "/dɪʃ/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "碟，盘子；菜肴" }
    ]
  },
  {
    "id": "best-seller", "word": "best-seller", "phonetic": "/ˌbest ˈselər/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "畅销书，畅销品" }
    ]
  },
  {
    "id": "summarize", "word": "summarize", "phonetic": "/ˈsʌməraɪz/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "概括，概述，总结" }
    ]
  },
  {
    "id": "prompt", "word": "prompt", "phonetic": "/prɒmpt/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "及时的；迅速的" },
      { "pos": "v.", "zh": "敦促" }
    ]
  },
  {
    "id": "diet", "word": "diet", "phonetic": "/ˈdaɪət/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "日常饮食；节食" },
      { "pos": "v.", "zh": "节食" }
    ]
  },
  {
    "id": "counterpart", "word": "counterpart", "phonetic": "/ˈkaʊntərpɑːrt/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "职位（或作用）相当的人或物" }
    ]
  },
  {
    "id": "kind", "word": "kind", "phonetic": "/kaɪnd/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "种类" },
      { "pos": "adj.", "zh": "友好的；和蔼的" }
    ]
  },
  {
    "id": "host", "word": "host", "phonetic": "/həʊst/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "主人，东道主；主持人" },
      { "pos": "v.", "zh": "主办；主持" }
    ]
  },
  {
    "id": "manner", "word": "manner", "phonetic": "/ˈmænə/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "方式；态度；礼貌" }
    ]
  },
  {
    "id": "rescue", "word": "rescue", "phonetic": "/ˈreskjuː/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "援救，营救" },
      { "pos": "n.", "zh": "援救，营救" }
    ]
  },
  {
    "id": "headache", "word": "headache", "phonetic": "/ˈhedeɪk/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "头痛；头痛的事" }
    ]
  },
  {
    "id": "locker", "word": "locker", "phonetic": "/ˈlɑːkər/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "（公共场所带锁的）储物柜" }
    ]
  },
  {
    "id": "seedling", "word": "seedling", "phonetic": "/ˈsiːdlɪŋ/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "秧苗，幼苗" }
    ]
  },
  {
    "id": "institution", "word": "institution", "phonetic": "/ˌɪnstɪˈtjuːʃən/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "机构；协会；制度，习俗" }
    ]
  },
  {
    "id": "voyage", "word": "voyage", "phonetic": "/ˈvɔɪɪdʒ/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "航海，航空" },
      { "pos": "v.", "zh": "航海，航空" }
    ]
  },
  {
    "id": "Christmas", "word": "Christmas", "phonetic": "/ˈkrɪsməs/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "圣诞节" }
    ]
  },
  {
    "id": "although", "word": "although", "phonetic": "/ɔːlˈðəʊ/", "unit": 8,
    "senses": [
      { "pos": "conj.", "zh": "尽管，虽然" }
    ]
  },
  {
    "id": "recite", "word": "recite", "phonetic": "/rɪˈsaɪt/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "背诵，朗诵" }
    ]
  },
  {
    "id": "token", "word": "token", "phonetic": "/ˈtoʊkən/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "象征，标志；代币；代金券" },
      { "pos": "adj.", "zh": "象征性的" }
    ]
  },
  {
    "id": "hour", "word": "hour", "phonetic": "/ˈaʊə/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "小时；时间，时刻" }
    ]
  },
  {
    "id": "false", "word": "false", "phonetic": "/fɔːls/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "不真实的；伪造的；假的，错误的" }
    ]
  },
  {
    "id": "field", "word": "field", "phonetic": "/fiːld/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "田，田野；领域，方面；运动场" }
    ]
  },
  {
    "id": "specific", "word": "specific", "phonetic": "/spɪˈsɪfɪk/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "特有的；具体的" }
    ]
  },
  {
    "id": "store", "word": "store", "phonetic": "/stɔː/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "商店；贮存品" },
      { "pos": "v.", "zh": "贮藏，储存" }
    ]
  },
  {
    "id": "pledge", "word": "pledge", "phonetic": "/pledʒ/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "保证，誓言；抵押品" },
      { "pos": "v.", "zh": "保证，承诺" }
    ]
  },
  {
    "id": "mug", "word": "mug", "phonetic": "/mʌɡ/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "大杯" }
    ]
  },
  {
    "id": "gown", "word": "gown", "phonetic": "/ɡaʊn/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "长袍，长外衣" }
    ]
  },
  {
    "id": "food", "word": "food", "phonetic": "/fuːd/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "食物，食品，养料" }
    ]
  },
  {
    "id": "roughly", "word": "roughly", "phonetic": "/ˈrʌfli/", "unit": 8,
    "senses": [
      { "pos": "adv.", "zh": "大约，大致；粗糙地；粗暴地" }
    ]
  },
  {
    "id": "frame", "word": "frame", "phonetic": "/freɪm/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "框架，框子；构架" }
    ]
  },
  {
    "id": "deep", "word": "deep", "phonetic": "/diːp/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "深的；深刻的" },
      { "pos": "adv.", "zh": "深深地" }
    ]
  },
  {
    "id": "constitution", "word": "constitution", "phonetic": "/ˌkɒnstɪˈtjuːʃən/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "宪法；章程；体质；构造" }
    ]
  },
  {
    "id": "gift", "word": "gift", "phonetic": "/ɡɪft/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "礼物，赠品；天赋" }
    ]
  },
  {
    "id": "butterfly", "word": "butterfly", "phonetic": "/ˈbʌtəflaɪ/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "蝴蝶" }
    ]
  },
  {
    "id": "detective", "word": "detective", "phonetic": "/dɪˈtektɪv/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "侦探" }
    ]
  },
  {
    "id": "so-called", "word": "so-called", "phonetic": "/ˌsoʊ ˈkɔːld/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "所谓的，号称的" }
    ]
  },
  {
    "id": "rebellion", "word": "rebellion", "phonetic": "/rɪˈbeljən/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "造反；叛乱；反抗" }
    ]
  },
  {
    "id": "scholar", "word": "scholar", "phonetic": "/ˈskɒlə/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "学者（尤指文学方面）" }
    ]
  },
  {
    "id": "sake", "word": "sake", "phonetic": "/seɪk/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "缘故，理由" }
    ]
  },
  {
    "id": "escape", "word": "escape", "phonetic": "/ɪsˈkeɪp/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "逃跑；逸出" },
      { "pos": "n.", "zh": "逃跑" }
    ]
  },
  {
    "id": "diploma", "word": "diploma", "phonetic": "/dɪˈploʊmə/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "文凭，毕业证书" }
    ]
  },
  {
    "id": "pocket", "word": "pocket", "phonetic": "/ˈpɒkɪt/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "衣袋，口袋" },
      { "pos": "adj.", "zh": "袖珍的" }
    ]
  },
  {
    "id": "grocer", "word": "grocer", "phonetic": "/ˈɡrəʊsə/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "食品商；杂货商" }
    ]
  },
  {
    "id": "structure", "word": "structure", "phonetic": "/ˈstrʌktʃə/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "结构；构造" },
      { "pos": "v.", "zh": "组织，安排（文章、计划等）" }
    ]
  },
  {
    "id": "mechanism", "word": "mechanism", "phonetic": "/ˈmekənɪzəm/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "机制；机械装置" }
    ]
  },
  {
    "id": "narrow", "word": "narrow", "phonetic": "/ˈnærəʊ/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "狭窄的；勉强的" },
      { "pos": "v.", "zh": "（使）变窄；缩小" }
    ]
  },
  {
    "id": "cough", "word": "cough", "phonetic": "/kɔːf/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "咳，咳嗽" },
      { "pos": "n.", "zh": "咳嗽" }
    ]
  },
  {
    "id": "chicken", "word": "chicken", "phonetic": "/ˈtʃɪkɪn/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "鸡；鸡肉" }
    ]
  },
  {
    "id": "couch", "word": "couch", "phonetic": "/kaʊtʃ/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "长沙发" }
    ]
  },
  {
    "id": "sick", "word": "sick", "phonetic": "/sɪk/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "有病的；恶心的" }
    ]
  },
  {
    "id": "maximum", "word": "maximum", "phonetic": "/ˈmæksɪməm/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "最大量" },
      { "pos": "adj.", "zh": "最大的" }
    ]
  },
  {
    "id": "career", "word": "career", "phonetic": "/kəˈrɪə/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "生涯，职业，经历" }
    ]
  },
  {
    "id": "substance", "word": "substance", "phonetic": "/ˈsʌbstəns/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "物质；实质；本旨" }
    ]
  },
  {
    "id": "prevent", "word": "prevent", "phonetic": "/prɪˈvent/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "预防，防止；阻止" }
    ]
  },
  {
    "id": "feedback", "word": "feedback", "phonetic": "/ˈfiːdbæk/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "反馈，反馈意见" }
    ]
  },
  {
    "id": "way", "word": "way", "phonetic": "/weɪ/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "方法，方式；路，路线；方面" }
    ]
  },
  {
    "id": "slipper", "word": "slipper", "phonetic": "/ˈslɪpə/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "拖鞋，便鞋" }
    ]
  },
  {
    "id": "child", "word": "child", "phonetic": "/tʃaɪld/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "孩子，儿童；子女" }
    ]
  },
  {
    "id": "cash", "word": "cash", "phonetic": "/kæʃ/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "现金" },
      { "pos": "v.", "zh": "把（支票等）兑现" }
    ]
  },
  {
    "id": "September", "word": "September", "phonetic": "/sepˈtembə/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "九月" }
    ]
  },
  {
    "id": "party", "word": "party", "phonetic": "/ˈpɑːti/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "聚会；党，党派；（合同等的）一方" }
    ]
  },
  {
    "id": "yeah", "word": "yeah", "phonetic": "/jeə/", "unit": 8,
    "senses": [
      { "pos": "int.", "zh": "是，对" }
    ]
  },
  {
    "id": "chew", "word": "chew", "phonetic": "/tʃuː/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "咀嚼，嚼碎" }
    ]
  },
  {
    "id": "certificate", "word": "certificate", "phonetic": "/səˈtɪfɪkɪt/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "证书，证件，执照" }
    ]
  },
  {
    "id": "stranger", "word": "stranger", "phonetic": "/ˈstreɪndʒə/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "陌生人；新来者" }
    ]
  },
  {
    "id": "litter", "word": "litter", "phonetic": "/ˈlɪtər/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "（乱扔的）垃圾" },
      { "pos": "v.", "zh": "乱扔，弄乱" }
    ]
  },
  {
    "id": "contest", "word": "contest", "phonetic": "n. /ˈkɒntest/；v. /kənˈtest/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "比赛，竞赛" },
      { "pos": "v.", "zh": "争夺，争取；辩驳" }
    ]
  },
  {
    "id": "authority", "word": "authority", "phonetic": "/ɔːˈθɒrɪti/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "权力；（常用复数）当局；权威，专家" }
    ]
  },
  {
    "id": "energy", "word": "energy", "phonetic": "/ˈenədʒi/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "精力，活力；能量，能源" }
    ]
  },
  {
    "id": "deadline", "word": "deadline", "phonetic": "/ˈdedlaɪn/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "截止日期，最后期限" }
    ]
  },
  {
    "id": "peach", "word": "peach", "phonetic": "/piːtʃ/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "桃子，桃树" }
    ]
  },
  {
    "id": "statistic", "word": "statistic", "phonetic": "/stəˈtɪstɪk/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "统计数据；（复数）统计学" }
    ]
  },
  {
    "id": "lemonade", "word": "lemonade", "phonetic": "/ˌleməˈneɪd/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "柠檬汁，柠檬水" }
    ]
  },
  {
    "id": "cake", "word": "cake", "phonetic": "/keɪk/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "饼，糕，蛋糕" }
    ]
  },
  {
    "id": "clash", "word": "clash", "phonetic": "/klæʃ/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "冲突，争论" },
      { "pos": "v.", "zh": "发生冲突；不协调" }
    ]
  },
  {
    "id": "role", "word": "role", "phonetic": "/rəʊl/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "角色，作用，任务" }
    ]
  },
  {
    "id": "economy", "word": "economy", "phonetic": "/iˈkɒnəmi/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "经济；节约，节省" }
    ]
  },
  {
    "id": "pale", "word": "pale", "phonetic": "/peɪl/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "苍白的；浅的" }
    ]
  },
  {
    "id": "swim", "word": "swim", "phonetic": "/swɪm/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "游泳" },
      { "pos": "n.", "zh": "游泳" }
    ]
  },
  {
    "id": "publication", "word": "publication", "phonetic": "/ˌpʌblɪˈkeɪʃən/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "公布；出版（物）" }
    ]
  },
  {
    "id": "cold", "word": "cold", "phonetic": "/kəʊld/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "冷的；冷淡的" },
      { "pos": "n.", "zh": "冷；感冒" }
    ]
  },
  {
    "id": "spatial", "word": "spatial", "phonetic": "/ˈspeɪʃl/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "空间的" }
    ]
  },
  {
    "id": "capitalism", "word": "capitalism", "phonetic": "/ˈkæpɪtəlɪzəm/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "资本主义" }
    ]
  },
  {
    "id": "exchange", "word": "exchange", "phonetic": "/ɪksˈtʃeɪndʒ/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "交换；交流" },
      { "pos": "n.", "zh": "交换" }
    ]
  },
  {
    "id": "picturesque", "word": "picturesque", "phonetic": "/ˌpɪktʃəˈresk/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "风景如画的；（语言）生动的" }
    ]
  },
  {
    "id": "generator", "word": "generator", "phonetic": "/ˈdʒenəreɪtə/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "发电机；发生器" }
    ]
  },
  {
    "id": "tricky", "word": "tricky", "phonetic": "/ˈtrɪki/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "棘手的，难对付的；狡猾的" }
    ]
  },
  {
    "id": "accord", "word": "accord", "phonetic": "/əˈkɔːd/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "一致；协议" },
      { "pos": "v.", "zh": "（使）一致" }
    ]
  },
  {
    "id": "offer", "word": "offer", "phonetic": "/ˈɒfə/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "提供；主动提出" },
      { "pos": "n.", "zh": "提议；报价" }
    ]
  },
  {
    "id": "instrumental", "word": "instrumental", "phonetic": "/ˌɪnstrəˈmentl/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "起重要作用的；用乐器演奏的" }
    ]
  },
  {
    "id": "elegance", "word": "elegance", "phonetic": "/ˈelɪɡəns/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "优雅，高雅" }
    ]
  },
  {
    "id": "police", "word": "police", "phonetic": "/pəˈliːs/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "警察；警察当局" }
    ]
  },
  {
    "id": "ski", "word": "ski", "phonetic": "/skiː/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "滑雪板" },
      { "pos": "v.", "zh": "滑雪" }
    ]
  },
  {
    "id": "baby", "word": "baby", "phonetic": "/ˈbeɪbi/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "婴儿；孩子气的人" }
    ]
  },
  {
    "id": "widespread", "word": "widespread", "phonetic": "/ˈwaɪdspred/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "分布广的，普遍的" }
    ]
  },
  {
    "id": "impose", "word": "impose", "phonetic": "/ɪmˈpəʊz/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "把…强加；征（税）" }
    ]
  },
  {
    "id": "logic", "word": "logic", "phonetic": "/ˈlɒdʒɪk/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "逻辑，推理；逻辑性" }
    ]
  },
  {
    "id": "garbage", "word": "garbage", "phonetic": "/ˈɡɑːbɪdʒ/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "垃圾，污物，废料" }
    ]
  },
  {
    "id": "apparatus", "word": "apparatus", "phonetic": "/ˌæpəˈreɪtəs/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "器械，仪器；器官" }
    ]
  },
  {
    "id": "classification", "word": "classification", "phonetic": "/ˌklæsɪfɪˈkeɪʃən/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "分类，分级；分类法" }
    ]
  },
  {
    "id": "lobby", "word": "lobby", "phonetic": "/ˈlɑːbi/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "大厅，门厅；游说团体" },
      { "pos": "v.", "zh": "游说" }
    ]
  },
  {
    "id": "agent", "word": "agent", "phonetic": "/ˈeɪdʒənt/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "代理人，代理商" }
    ]
  },
  {
    "id": "brand", "word": "brand", "phonetic": "/brænd/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "品牌，商标；烙印" },
      { "pos": "v.", "zh": "给…打上烙印" }
    ]
  },
  {
    "id": "bargain", "word": "bargain", "phonetic": "/ˈbɑːɡɪn/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "交易；便宜货" },
      { "pos": "v.", "zh": "议价；成交" }
    ]
  },
  {
    "id": "muscular", "word": "muscular", "phonetic": "/ˈmʌskjələr/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "肌肉的；肌肉发达的" }
    ]
  },
  {
    "id": "ethnic", "word": "ethnic", "phonetic": "/ˈeθnɪk/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "种族的，民族的" }
    ]
  },
  {
    "id": "used", "word": "used", "phonetic": "v. /juːst/；adj. /juːzd/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "过去常常" },
      { "pos": "adj.", "zh": "旧的，用过的" },
      { "pos": "adj.", "zh": "习惯于…的（这个意思读 /juːst/）" }
    ]
  },
  {
    "id": "ripen", "word": "ripen", "phonetic": "/ˈraɪpən/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "使熟；成熟" }
    ]
  },
  {
    "id": "internal", "word": "internal", "phonetic": "/ɪnˈtɜːnl/", "unit": 8,
    "senses": [
      { "pos": "adj.", "zh": "内的；国内的" }
    ]
  },
  {
    "id": "chore", "word": "chore", "phonetic": "/tʃɔːr/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "家务杂事；烦人的工作" }
    ]
  },
  {
    "id": "thermometer", "word": "thermometer", "phonetic": "/θəˈmɒmɪtə/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "温度计，寒暑表" }
    ]
  },
  {
    "id": "rob", "word": "rob", "phonetic": "/rɒb/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "抢劫；劫掠" }
    ]
  },
  {
    "id": "emerge", "word": "emerge", "phonetic": "/ɪˈmɜːdʒ/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "出现，涌现；冒出" }
    ]
  },
  {
    "id": "upon", "word": "upon", "phonetic": "/əˈpɒn/", "unit": 8,
    "senses": [
      { "pos": "prep.", "zh": "在…上；在…旁" }
    ]
  },
  {
    "id": "suffer", "word": "suffer", "phonetic": "/ˈsʌfə/", "unit": 8,
    "senses": [
      { "pos": "v.", "zh": "遭受；受苦；（和 from 连用）患（病）" }
    ]
  },
  {
    "id": "beginning", "word": "beginning", "phonetic": "/bɪˈɡɪnɪŋ/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "开始，开端；起源" }
    ]
  },
  {
    "id": "without", "word": "without", "phonetic": "/wɪðˈaʊt/", "unit": 8,
    "senses": [
      { "pos": "prep.", "zh": "无，没有，不" }
    ]
  },
  {
    "id": "hatred", "word": "hatred", "phonetic": "/ˈheɪtrɪd/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "憎恶，憎恨，仇恨" }
    ]
  },
  {
    "id": "enthusiasm", "word": "enthusiasm", "phonetic": "/ɪnˈθjuːziæzəm/", "unit": 8,
    "senses": [
      { "pos": "n.", "zh": "热情，热心，热忱" }
    ]
  },
  // ==================== List 9 ====================
  {
    "id": "distract", "word": "distract", "phonetic": "/dɪˈstrækt/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "使分心，转移注意力" }
    ]
  },
  {
    "id": "train", "word": "train", "phonetic": "/treɪn/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "训练；培养" },
      { "pos": "n.", "zh": "火车，列车；一系列" }
    ]
  },
  {
    "id": "chop", "word": "chop", "phonetic": "/tʃɒp/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "砍，劈；切细" }
    ]
  },
  {
    "id": "presentation", "word": "presentation", "phonetic": "/ˌpriːzenˈteɪʃn/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "报告，演示；提交，颁发；呈现" }
    ]
  },
  {
    "id": "knit", "word": "knit", "phonetic": "/nɪt/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "把…编结；编织" }
    ]
  },
  {
    "id": "space", "word": "space", "phonetic": "/speɪs/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "空间；太空；空白，空地" }
    ]
  },
  {
    "id": "spade", "word": "spade", "phonetic": "/speɪd/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "铲，铁锹" }
    ]
  },
  {
    "id": "guidance", "word": "guidance", "phonetic": "/ˈɡaɪdəns/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "引导，指导，领导" }
    ]
  },
  {
    "id": "souvenir", "word": "souvenir", "phonetic": "/ˌsuːvəˈnɪr/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "纪念品" }
    ]
  },
  {
    "id": "load", "word": "load", "phonetic": "/ləʊd/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "装；装满" },
      { "pos": "n.", "zh": "负载" }
    ]
  },
  {
    "id": "accept", "word": "accept", "phonetic": "/əkˈsept/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "接受；同意" }
    ]
  },
  {
    "id": "through", "word": "through", "phonetic": "/θruː/", "unit": 9,
    "senses": [
      { "pos": "prep.", "zh": "穿过；通过，凭借；从…开始到结束" },
      { "pos": "adv.", "zh": "从头到尾；直达地" }
    ]
  },
  {
    "id": "nice", "word": "nice", "phonetic": "/naɪs/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "美好的，令人愉快的；友好的" }
    ]
  },
  {
    "id": "diversity", "word": "diversity", "phonetic": "/daɪˈvɜːrsəti/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "多样性；差异" }
    ]
  },
  {
    "id": "emission", "word": "emission", "phonetic": "/ɪˈmɪʃn/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "排放（物），散发" }
    ]
  },
  {
    "id": "scientist", "word": "scientist", "phonetic": "/ˈsaɪəntɪst/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "（自然）科学家" }
    ]
  },
  {
    "id": "third", "word": "third", "phonetic": "/θɜːd/", "unit": 9,
    "senses": [
      { "pos": "num.", "zh": "第三；三分之一" }
    ]
  },
  {
    "id": "bias", "word": "bias", "phonetic": "/ˈbaɪəs/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "偏见，偏心" },
      { "pos": "v.", "zh": "使有偏见" }
    ]
  },
  {
    "id": "ass", "word": "ass", "phonetic": "/æs/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "笨蛋；驴；（粗话）屁股" }
    ]
  },
  {
    "id": "danger", "word": "danger", "phonetic": "/ˈdeɪndʒə/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "危险；危险事物" }
    ]
  },
  {
    "id": "Celsius", "word": "Celsius", "phonetic": "/ˈselsiəs/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "摄氏的" },
      { "pos": "n.", "zh": "摄氏度" }
    ]
  },
  {
    "id": "novelty", "word": "novelty", "phonetic": "/ˈnɑːvlti/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "新奇，新颖；新奇的事物" }
    ]
  },
  {
    "id": "compel", "word": "compel", "phonetic": "/kəmˈpel/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "强迫，迫使屈服" }
    ]
  },
  {
    "id": "proud", "word": "proud", "phonetic": "/praʊd/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "骄傲的；自豪的" }
    ]
  },
  {
    "id": "orientation", "word": "orientation", "phonetic": "/ˌɔːriənˈteɪʃn/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "（给新生、新员工的）情况介绍；方向，取向" }
    ]
  },
  {
    "id": "Tuesday", "word": "Tuesday", "phonetic": "/ˈtjuːzdeɪ/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "星期二" }
    ]
  },
  {
    "id": "restrict", "word": "restrict", "phonetic": "/rɪˈstrɪkt/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "限制，限定，约束" }
    ]
  },
  {
    "id": "fraction", "word": "fraction", "phonetic": "/ˈfrækʃən/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "小部分；片断；分数" }
    ]
  },
  {
    "id": "tolerate", "word": "tolerate", "phonetic": "/ˈtɒləreɪt/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "忍受，容忍，宽恕" }
    ]
  },
  {
    "id": "high-tech", "word": "high-tech", "phonetic": "/ˌhaɪ ˈtek/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "高科技的" }
    ]
  },
  {
    "id": "amount", "word": "amount", "phonetic": "/əˈmaʊnt/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "数量；总数" },
      { "pos": "v.", "zh": "（和 to 连用）总计，等于" }
    ]
  },
  {
    "id": "tired", "word": "tired", "phonetic": "/ˈtaɪəd/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "疲劳的；厌倦的" }
    ]
  },
  {
    "id": "lazy", "word": "lazy", "phonetic": "/ˈleɪzi/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "懒惰的，懒散的" }
    ]
  },
  {
    "id": "dollar", "word": "dollar", "phonetic": "/ˈdɒlə/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "元（货币单位）" }
    ]
  },
  {
    "id": "heel", "word": "heel", "phonetic": "/hiːl/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "脚后跟，踵，后跟" }
    ]
  },
  {
    "id": "one", "word": "one", "phonetic": "/wʌn/", "unit": 9,
    "senses": [
      { "pos": "num.", "zh": "一" },
      { "pos": "pron.", "zh": "一个人" }
    ]
  },
  {
    "id": "loan", "word": "loan", "phonetic": "/ləʊn/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "贷款；暂借" },
      { "pos": "v.", "zh": "借出" }
    ]
  },
  {
    "id": "belongings", "word": "belongings", "phonetic": "/bɪˈlɔːŋɪŋz/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "财物，（随身）物品" }
    ]
  },
  {
    "id": "July", "word": "July", "phonetic": "/dʒuˈlaɪ/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "七月" }
    ]
  },
  {
    "id": "forever", "word": "forever", "phonetic": "/fəˈrevə/", "unit": 9,
    "senses": [
      { "pos": "adv.", "zh": "永远，总是，老是" }
    ]
  },
  {
    "id": "cue", "word": "cue", "phonetic": "/kjuː/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "提示，暗示" }
    ]
  },
  {
    "id": "beloved", "word": "beloved", "phonetic": "/bɪˈlʌvɪd/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "心爱的，深爱的" },
      { "pos": "n.", "zh": "心爱的人" }
    ]
  },
  {
    "id": "begin", "word": "begin", "phonetic": "/bɪˈɡɪn/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "开始（过去式是 began）" }
    ]
  },
  {
    "id": "able", "word": "able", "phonetic": "/ˈeɪbl/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "有能力的；出色的" }
    ]
  },
  {
    "id": "relief", "word": "relief", "phonetic": "/rɪˈliːf/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "（痛苦等的）减轻；宽慰；救济" }
    ]
  },
  {
    "id": "earn", "word": "earn", "phonetic": "/ɜːn/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "赚得，挣得；获得" }
    ]
  },
  {
    "id": "repetitive", "word": "repetitive", "phonetic": "/rɪˈpetətɪv/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "重复的，反复的" }
    ]
  },
  {
    "id": "bath", "word": "bath", "phonetic": "/bɑːθ/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "浴，洗澡；浴缸" }
    ]
  },
  {
    "id": "laptop", "word": "laptop", "phonetic": "/ˈlæptɑːp/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "笔记本电脑" }
    ]
  },
  {
    "id": "dictate", "word": "dictate", "phonetic": "/dɪkˈteɪt/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "口授；命令" }
    ]
  },
  {
    "id": "ton", "word": "ton", "phonetic": "/tʌn/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "吨；大量" }
    ]
  },
  {
    "id": "minimum", "word": "minimum", "phonetic": "/ˈmɪnɪməm/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "最小量" },
      { "pos": "adj.", "zh": "最小的" }
    ]
  },
  {
    "id": "lung", "word": "lung", "phonetic": "/lʌŋ/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "肺脏，肺" }
    ]
  },
  {
    "id": "excel", "word": "excel", "phonetic": "/ɪkˈsel/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "擅长，突出；胜过" }
    ]
  },
  {
    "id": "comprehend", "word": "comprehend", "phonetic": "/ˌkɑːmprɪˈhend/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "理解，领会" }
    ]
  },
  {
    "id": "poverty", "word": "poverty", "phonetic": "/ˈpɒvəti/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "贫穷，贫困" }
    ]
  },
  {
    "id": "expend", "word": "expend", "phonetic": "/ɪkˈspend/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "花费，耗费" }
    ]
  },
  {
    "id": "resumption", "word": "resumption", "phonetic": "/rɪˈzʌmpʃn/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "（中断后的）重新开始，恢复" }
    ]
  },
  {
    "id": "boss", "word": "boss", "phonetic": "/bɒs/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "老板，上司" },
      { "pos": "v.", "zh": "指挥" }
    ]
  },
  {
    "id": "exile", "word": "exile", "phonetic": "/ˈeksaɪl/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "流放，流亡；流亡者" },
      { "pos": "v.", "zh": "流放，放逐" }
    ]
  },
  {
    "id": "nutrient", "word": "nutrient", "phonetic": "/ˈnuːtriənt/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "营养物，养分" }
    ]
  },
  {
    "id": "become", "word": "become", "phonetic": "/bɪˈkʌm/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "变成；成为，变得" }
    ]
  },
  {
    "id": "solve", "word": "solve", "phonetic": "/sɒlv/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "解答，解释，解决" }
    ]
  },
  {
    "id": "how", "word": "how", "phonetic": "/haʊ/", "unit": 9,
    "senses": [
      { "pos": "adv.", "zh": "怎么；怎样；多少" }
    ]
  },
  {
    "id": "mainstream", "word": "mainstream", "phonetic": "/ˈmeɪnstriːm/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "主流" },
      { "pos": "adj.", "zh": "主流的" }
    ]
  },
  {
    "id": "radar", "word": "radar", "phonetic": "/ˈreɪdɑː/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "雷达，无线电探测器" }
    ]
  },
  {
    "id": "fax", "word": "fax", "phonetic": "/fæks/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "传真（机）" },
      { "pos": "v.", "zh": "发传真" }
    ]
  },
  {
    "id": "conference", "word": "conference", "phonetic": "/ˈkɒnfərəns/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "会议，讨论会" }
    ]
  },
  {
    "id": "neglect", "word": "neglect", "phonetic": "/nɪˈɡlekt/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "忽视，忽略；疏于照管" },
      { "pos": "n.", "zh": "忽视，疏忽" }
    ]
  },
  {
    "id": "territory", "word": "territory", "phonetic": "/ˈterɪtəri/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "领土，版图；领域" }
    ]
  },
  {
    "id": "accumulate", "word": "accumulate", "phonetic": "/əˈkjuːmjʊleɪt/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "积累；堆积" }
    ]
  },
  {
    "id": "sideways", "word": "sideways", "phonetic": "/ˈsaɪdweɪz/", "unit": 9,
    "senses": [
      { "pos": "adv.", "zh": "斜着，斜向一边地" }
    ]
  },
  {
    "id": "minimal", "word": "minimal", "phonetic": "/ˈmɪnɪməl/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "最小的，极少的" }
    ]
  },
  {
    "id": "director", "word": "director", "phonetic": "/dɪˈrektə/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "主任，负责人；董事；导演" }
    ]
  },
  {
    "id": "clause", "word": "clause", "phonetic": "/klɔːz/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "从句，分句；（法律文件的）条款" }
    ]
  },
  {
    "id": "inspire", "word": "inspire", "phonetic": "/ɪnˈspaɪə/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "鼓舞；给…以灵感" }
    ]
  },
  {
    "id": "sentence", "word": "sentence", "phonetic": "/ˈsentəns/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "判决；句子" },
      { "pos": "v.", "zh": "宣判" }
    ]
  },
  {
    "id": "rub", "word": "rub", "phonetic": "/rʌb/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "摩擦，擦" }
    ]
  },
  {
    "id": "actual", "word": "actual", "phonetic": "/ˈæktjuəl/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "实际的；现行的" }
    ]
  },
  {
    "id": "massive", "word": "massive", "phonetic": "/ˈmæsɪv/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "巨大的，大规模的" }
    ]
  },
  {
    "id": "survey", "word": "survey", "phonetic": "n. /ˈsɜːveɪ/；v. /səˈveɪ/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "调查；测量" },
      { "pos": "v.", "zh": "俯瞰；检查；测量" }
    ]
  },
  {
    "id": "cow", "word": "cow", "phonetic": "/kaʊ/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "母牛，奶牛；母兽" }
    ]
  },
  {
    "id": "enjoy", "word": "enjoy", "phonetic": "/ɪnˈdʒɔɪ/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "享受；欣赏，喜爱" }
    ]
  },
  {
    "id": "salad", "word": "salad", "phonetic": "/ˈsæləd/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "沙拉，色拉" }
    ]
  },
  {
    "id": "successful", "word": "successful", "phonetic": "/səkˈsesfʊl/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "成功的，结果良好的" }
    ]
  },
  {
    "id": "subway", "word": "subway", "phonetic": "/ˈsʌbweɪ/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "（美）地铁；（英）地下通道" }
    ]
  },
  {
    "id": "vocational", "word": "vocational", "phonetic": "/voʊˈkeɪʃənl/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "职业的，职业技术的" }
    ]
  },
  {
    "id": "enhance", "word": "enhance", "phonetic": "/ɪnˈhæns/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "提高，增强" }
    ]
  },
  {
    "id": "keyboard", "word": "keyboard", "phonetic": "/ˈkiːbɔːd/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "键盘" }
    ]
  },
  {
    "id": "exaggerate", "word": "exaggerate", "phonetic": "/ɪɡˈzædʒəreɪt/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "夸大，夸张" }
    ]
  },
  {
    "id": "chaos", "word": "chaos", "phonetic": "/ˈkeɪɑːs/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "混乱，无秩序" }
    ]
  },
  {
    "id": "notion", "word": "notion", "phonetic": "/ˈnoʊʃn/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "概念，看法，想法" }
    ]
  },
  {
    "id": "erroneous", "word": "erroneous", "phonetic": "/ɪˈroʊniəs/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "错误的" }
    ]
  },
  {
    "id": "willing", "word": "willing", "phonetic": "/ˈwɪlɪŋ/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "愿意的，心甘情愿的" }
    ]
  },
  {
    "id": "okay", "word": "okay", "phonetic": "/ˌəʊˈkeɪ/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "对，好（缩写为 OK）" },
      { "pos": "adv.", "zh": "对，好" }
    ]
  },
  {
    "id": "honey", "word": "honey", "phonetic": "/ˈhʌni/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "蜂蜜；（称呼）亲爱的" }
    ]
  },
  {
    "id": "smoke", "word": "smoke", "phonetic": "/sməʊk/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "烟；抽烟" },
      { "pos": "v.", "zh": "抽烟，吸烟；冒烟" }
    ]
  },
  {
    "id": "eliminate", "word": "eliminate", "phonetic": "/ɪˈlɪmɪneɪt/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "消灭，消除，排除" }
    ]
  },
  {
    "id": "test", "word": "test", "phonetic": "/test/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "测验，考试；试验；检验" },
      { "pos": "v.", "zh": "测验；试验；检验" }
    ]
  },
  {
    "id": "clarity", "word": "clarity", "phonetic": "/ˈklærəti/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "清楚，清晰" }
    ]
  },
  {
    "id": "kit", "word": "kit", "phonetic": "/kɪt/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "成套工具，成套用品" }
    ]
  },
  {
    "id": "exposure", "word": "exposure", "phonetic": "/ɪksˈpəʊʒə/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "暴露；揭露；曝光" }
    ]
  },
  {
    "id": "bolt", "word": "bolt", "phonetic": "/bəʊlt/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "螺栓；插销" },
      { "pos": "v.", "zh": "闩门" }
    ]
  },
  {
    "id": "petroleum", "word": "petroleum", "phonetic": "/pɪˈtrəʊliəm/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "石油" }
    ]
  },
  {
    "id": "kilometer", "word": "kilometer", "phonetic": "/ˈkɪləmiːtə/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "千米，公里" }
    ]
  },
  {
    "id": "gay", "word": "gay", "phonetic": "/ɡeɪ/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "（男）同性恋的；（旧用法）快乐的" },
      { "pos": "n.", "zh": "（男）同性恋者" }
    ]
  },
  {
    "id": "repair", "word": "repair", "phonetic": "/rɪˈpeə/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "修理，修补" },
      { "pos": "n.", "zh": "修理，修补" }
    ]
  },
  {
    "id": "whip", "word": "whip", "phonetic": "/wɪp/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "鞭笞；搅打" },
      { "pos": "n.", "zh": "鞭子" }
    ]
  },
  {
    "id": "birth", "word": "birth", "phonetic": "/bɜːθ/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "分娩，出生；出身" }
    ]
  },
  {
    "id": "irony", "word": "irony", "phonetic": "/ˈaɪrəni/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "讽刺；反语" }
    ]
  },
  {
    "id": "back", "word": "back", "phonetic": "/bæk/", "unit": 9,
    "senses": [
      { "pos": "adv.", "zh": "回原处；向后；以前" },
      { "pos": "n.", "zh": "背，背部；后面" },
      { "pos": "adj.", "zh": "后面的" },
      { "pos": "v.", "zh": "支持；（使）后退" }
    ]
  },
  {
    "id": "explosive", "word": "explosive", "phonetic": "/ɪksˈpləʊsɪv/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "炸药" },
      { "pos": "adj.", "zh": "爆炸的" }
    ]
  },
  {
    "id": "forthcoming", "word": "forthcoming", "phonetic": "/ˌfɔːrθˈkʌmɪŋ/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "即将到来的；乐意提供信息的" }
    ]
  },
  {
    "id": "consolidate", "word": "consolidate", "phonetic": "/kənˈsɑːlɪdeɪt/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "巩固，加强；合并" }
    ]
  },
  {
    "id": "corrupt", "word": "corrupt", "phonetic": "/kəˈrʌpt/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "腐败的，贪污的" },
      { "pos": "v.", "zh": "使腐败，使堕落" }
    ]
  },
  {
    "id": "develop", "word": "develop", "phonetic": "/dɪˈveləp/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "发展；形成；开发" }
    ]
  },
  {
    "id": "tale", "word": "tale", "phonetic": "/teɪl/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "故事，传说" }
    ]
  },
  {
    "id": "patch", "word": "patch", "phonetic": "/pætʃ/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "补丁；碎片" },
      { "pos": "v.", "zh": "补缀" }
    ]
  },
  {
    "id": "perspective", "word": "perspective", "phonetic": "/pəˈspektɪv/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "观点，看法；（看问题的）角度；透视法" }
    ]
  },
  {
    "id": "astronomy", "word": "astronomy", "phonetic": "/əˈstrɑːnəmi/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "天文学" }
    ]
  },
  {
    "id": "file", "word": "file", "phonetic": "/faɪl/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "档案；（电脑）文件" },
      { "pos": "v.", "zh": "把…归档；提出（申请、诉讼）" }
    ]
  },
  {
    "id": "pistol", "word": "pistol", "phonetic": "/ˈpɪstl/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "手枪" }
    ]
  },
  {
    "id": "likewise", "word": "likewise", "phonetic": "/ˈlaɪkˌwaɪz/", "unit": 9,
    "senses": [
      { "pos": "adv.", "zh": "同样地；也，又" }
    ]
  },
  {
    "id": "retire", "word": "retire", "phonetic": "/rɪˈtaɪə/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "退休；退下；就寝" }
    ]
  },
  {
    "id": "receptive", "word": "receptive", "phonetic": "/rɪˈseptɪv/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "愿意接受（新观点等）的" }
    ]
  },
  {
    "id": "podcast", "word": "podcast", "phonetic": "/ˈpɑːdkæst/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "播客" }
    ]
  },
  {
    "id": "ecology", "word": "ecology", "phonetic": "/iˈkɑːlədʒi/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "生态（学）" }
    ]
  },
  {
    "id": "pound", "word": "pound", "phonetic": "/paʊnd/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "磅；英镑" },
      { "pos": "v.", "zh": "捣碎；舂烂；猛击" }
    ]
  },
  {
    "id": "tell", "word": "tell", "phonetic": "/tel/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "告诉；讲述；吩咐；辨别" }
    ]
  },
  {
    "id": "quota", "word": "quota", "phonetic": "/ˈkwoʊtə/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "定额，配额，限额" }
    ]
  },
  {
    "id": "representative", "word": "representative", "phonetic": "/ˌreprɪˈzentətɪv/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "代表性的" },
      { "pos": "n.", "zh": "代表" }
    ]
  },
  {
    "id": "skill", "word": "skill", "phonetic": "/skɪl/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "技能，技巧；熟练" }
    ]
  },
  {
    "id": "prominence", "word": "prominence", "phonetic": "/ˈprɑːmɪnəns/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "重要，杰出，著名" }
    ]
  },
  {
    "id": "envelope", "word": "envelope", "phonetic": "/ˈenvɪləʊp/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "信封；封套；封皮" }
    ]
  },
  {
    "id": "my", "word": "my", "phonetic": "/maɪ/", "unit": 9,
    "senses": [
      { "pos": "pron.", "zh": "我的" }
    ]
  },
  {
    "id": "bug", "word": "bug", "phonetic": "/bʌɡ/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "小虫；（程序的）错误" },
      { "pos": "v.", "zh": "烦扰；窃听" }
    ]
  },
  {
    "id": "stabilize", "word": "stabilize", "phonetic": "/ˈsteɪbəlaɪz/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "使稳定，稳固" }
    ]
  },
  {
    "id": "drought", "word": "drought", "phonetic": "/draʊt/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "旱灾，干旱" }
    ]
  },
  {
    "id": "steal", "word": "steal", "phonetic": "/stiːl/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "偷，窃取" }
    ]
  },
  {
    "id": "geography", "word": "geography", "phonetic": "/dʒɪˈɒɡrəfi/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "地理，地理学" }
    ]
  },
  {
    "id": "west", "word": "west", "phonetic": "/west/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "西，西方；西部" },
      { "pos": "adj.", "zh": "西方的，西部的" },
      { "pos": "adv.", "zh": "向西" }
    ]
  },
  {
    "id": "reunification", "word": "reunification", "phonetic": "/ˌriːˌjuːnɪfɪˈkeɪʃn/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "重新统一" }
    ]
  },
  {
    "id": "fiction", "word": "fiction", "phonetic": "/ˈfɪkʃən/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "小说；虚构，杜撰" }
    ]
  },
  {
    "id": "alone", "word": "alone", "phonetic": "/əˈləʊn/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "单独的" },
      { "pos": "adv.", "zh": "单独地" }
    ]
  },
  {
    "id": "variation", "word": "variation", "phonetic": "/ˌveərɪˈeɪʃən/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "变化，变动；变异" }
    ]
  },
  {
    "id": "nest", "word": "nest", "phonetic": "/nest/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "巢，窝，穴" }
    ]
  },
  {
    "id": "each", "word": "each", "phonetic": "/iːtʃ/", "unit": 9,
    "senses": [
      { "pos": "pron.", "zh": "各，各自" },
      { "pos": "adj.", "zh": "各" }
    ]
  },
  {
    "id": "final", "word": "final", "phonetic": "/ˈfaɪnəl/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "最后的；决定性的" },
      { "pos": "n.", "zh": "决赛；（常用复数）期末考试" }
    ]
  },
  {
    "id": "reputation", "word": "reputation", "phonetic": "/ˌrepjuˈteɪʃən/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "名誉，名声；好名声" }
    ]
  },
  {
    "id": "keen", "word": "keen", "phonetic": "/kiːn/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "热衷的，渴望的；敏锐的；激烈的" }
    ]
  },
  {
    "id": "Wednesday", "word": "Wednesday", "phonetic": "/ˈwenzdeɪ/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "星期三" }
    ]
  },
  {
    "id": "talent", "word": "talent", "phonetic": "/ˈtælənt/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "天才；才能；人才" }
    ]
  },
  {
    "id": "laundry", "word": "laundry", "phonetic": "/ˈlɔːndri/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "要洗（或刚洗好）的衣服；洗衣店，洗衣房" }
    ]
  },
  {
    "id": "lift", "word": "lift", "phonetic": "/lɪft/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "提起，提高" },
      { "pos": "n.", "zh": "电梯；搭便车" }
    ]
  },
  {
    "id": "fertilizer", "word": "fertilizer", "phonetic": "/ˈfɜːtɪˌlaɪzə/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "肥料" }
    ]
  },
  {
    "id": "capture", "word": "capture", "phonetic": "/ˈkæptʃə/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "捕获，俘获；夺得" }
    ]
  },
  {
    "id": "decide", "word": "decide", "phonetic": "/dɪˈsaɪd/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "决定，决心；解决" }
    ]
  },
  {
    "id": "presently", "word": "presently", "phonetic": "/ˈprezəntli/", "unit": 9,
    "senses": [
      { "pos": "adv.", "zh": "一会儿；目前" }
    ]
  },
  {
    "id": "warehouse", "word": "warehouse", "phonetic": "/ˈwerhaʊs/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "仓库，货栈" }
    ]
  },
  {
    "id": "coward", "word": "coward", "phonetic": "/ˈkaʊəd/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "懦夫；胆怯者" }
    ]
  },
  {
    "id": "yoga", "word": "yoga", "phonetic": "/ˈjoʊɡə/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "瑜伽" }
    ]
  },
  {
    "id": "otherwise", "word": "otherwise", "phonetic": "/ˈʌðəwaɪz/", "unit": 9,
    "senses": [
      { "pos": "adv.", "zh": "否则，要不然；在其他方面；以别的方式" }
    ]
  },
  {
    "id": "superb", "word": "superb", "phonetic": "/suːˈpɜːrb/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "极好的，一流的" }
    ]
  },
  {
    "id": "curse", "word": "curse", "phonetic": "/kɜːs/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "诅咒；咒骂" },
      { "pos": "n.", "zh": "诅咒；咒骂；祸根" }
    ]
  },
  {
    "id": "proficient", "word": "proficient", "phonetic": "/prəˈfɪʃnt/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "熟练的，精通的" }
    ]
  },
  {
    "id": "berry", "word": "berry", "phonetic": "/ˈberi/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "浆果（如草莓等）" }
    ]
  },
  {
    "id": "condense", "word": "condense", "phonetic": "/kənˈdens/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "压缩，使缩短" }
    ]
  },
  {
    "id": "depress", "word": "depress", "phonetic": "/dɪˈpres/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "使沮丧；按下" }
    ]
  },
  {
    "id": "pole", "word": "pole", "phonetic": "/pəʊl/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "杆，柱" },
      { "pos": "n.", "zh": "极（点），磁极，电极" }
    ]
  },
  {
    "id": "mate", "word": "mate", "phonetic": "/meɪt/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "伙伴，同事；配偶" }
    ]
  },
  {
    "id": "produce", "word": "produce", "phonetic": "v. /prəˈdjuːs/；n. /ˈprɒdjuːs/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "生产；产生；引起" },
      { "pos": "n.", "zh": "（尤指新鲜的）农产品" }
    ]
  },
  {
    "id": "cracker", "word": "cracker", "phonetic": "/ˈkrækər/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "薄脆饼干；爆竹" }
    ]
  },
  {
    "id": "straight", "word": "straight", "phonetic": "/streɪt/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "直的；正直的" },
      { "pos": "adv.", "zh": "直" }
    ]
  },
  {
    "id": "early", "word": "early", "phonetic": "/ˈɜːli/", "unit": 9,
    "senses": [
      { "pos": "adv.", "zh": "早" },
      { "pos": "adj.", "zh": "早的，早期的" }
    ]
  },
  {
    "id": "instinct", "word": "instinct", "phonetic": "/ˈɪnstɪŋkt/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "本能；直觉；生性" }
    ]
  },
  {
    "id": "conductor", "word": "conductor", "phonetic": "/kənˈdʌktə/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "（乐队）指挥；售票员；（电、热的）导体" }
    ]
  },
  {
    "id": "wound", "word": "wound", "phonetic": "/wuːnd/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "创伤，伤" },
      { "pos": "v.", "zh": "使受伤" }
    ]
  },
  {
    "id": "contention", "word": "contention", "phonetic": "/kənˈtenʃn/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "争论；观点，论点" }
    ]
  },
  {
    "id": "surname", "word": "surname", "phonetic": "/ˈsɜːneɪm/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "姓" }
    ]
  },
  {
    "id": "tire", "word": "tire", "phonetic": "/ˈtaɪə/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "使疲劳；厌倦" },
      { "pos": "n.", "zh": "轮胎，车胎" }
    ]
  },
  {
    "id": "consumption", "word": "consumption", "phonetic": "/kənˈsʌmpʃən/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "消费；消耗，消耗量" }
    ]
  },
  {
    "id": "restaurant", "word": "restaurant", "phonetic": "/ˈrestərənt/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "餐馆，饭店，菜馆" }
    ]
  },
  {
    "id": "charity", "word": "charity", "phonetic": "/ˈtʃærɪti/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "慈善事业；慈善机构；施舍" }
    ]
  },
  {
    "id": "outwards", "word": "outwards", "phonetic": "/ˈaʊtwədz/", "unit": 9,
    "senses": [
      { "pos": "adv.", "zh": "向外" }
    ]
  },
  {
    "id": "shirt", "word": "shirt", "phonetic": "/ʃɜːt/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "（男式）衬衫" }
    ]
  },
  {
    "id": "troop", "word": "troop", "phonetic": "/truːp/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "军队；一群，大量" }
    ]
  },
  {
    "id": "actor", "word": "actor", "phonetic": "/ˈæktə/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "男演员；演剧的人" }
    ]
  },
  {
    "id": "below", "word": "below", "phonetic": "/bɪˈləʊ/", "unit": 9,
    "senses": [
      { "pos": "prep.", "zh": "在…下面；低于" },
      { "pos": "adv.", "zh": "在下面；下文" }
    ]
  },
  {
    "id": "pessimistic", "word": "pessimistic", "phonetic": "/ˌpesɪˈmɪstɪk/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "悲观的；厌世的" }
    ]
  },
  {
    "id": "descriptive", "word": "descriptive", "phonetic": "/dɪˈskrɪptɪv/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "描写的，叙述的" }
    ]
  },
  {
    "id": "am", "word": "am", "phonetic": "/æm/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "是（be 的第一人称单数）" }
    ]
  },
  {
    "id": "identity", "word": "identity", "phonetic": "/aɪˈdentəti/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "身份；个性，特征" }
    ]
  },
  {
    "id": "genuine", "word": "genuine", "phonetic": "/ˈdʒenjuɪn/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "真正的；真诚的" }
    ]
  },
  {
    "id": "invasion", "word": "invasion", "phonetic": "/ɪnˈveɪʒən/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "入侵，侵略；侵犯" }
    ]
  },
  {
    "id": "bystander", "word": "bystander", "phonetic": "/ˈbaɪstændər/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "旁观者" }
    ]
  },
  {
    "id": "weave", "word": "weave", "phonetic": "/wiːv/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "织，编；纺织" }
    ]
  },
  {
    "id": "opposite", "word": "opposite", "phonetic": "/ˈɒpəzɪt/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "对面的；相反的" },
      { "pos": "n.", "zh": "对立面，反义词" },
      { "pos": "prep.", "zh": "在…对面" }
    ]
  },
  {
    "id": "aggressive", "word": "aggressive", "phonetic": "/əˈɡresɪv/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "好斗的，侵略性的；有进取心的" }
    ]
  },
  {
    "id": "shallow", "word": "shallow", "phonetic": "/ˈʃæləʊ/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "浅的；浅薄的" }
    ]
  },
  {
    "id": "shoe", "word": "shoe", "phonetic": "/ʃuː/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "鞋" }
    ]
  },
  {
    "id": "expenditure", "word": "expenditure", "phonetic": "/ɪkˈspendɪtʃər/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "花费，支出" }
    ]
  },
  {
    "id": "front", "word": "front", "phonetic": "/frʌnt/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "前面的" },
      { "pos": "n.", "zh": "前部" }
    ]
  },
  {
    "id": "nature", "word": "nature", "phonetic": "/ˈneɪtʃə/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "大自然；本性；性质" }
    ]
  },
  {
    "id": "tuition", "word": "tuition", "phonetic": "/tjuːˈɪʃən/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "学费；教学" }
    ]
  },
  {
    "id": "now", "word": "now", "phonetic": "/naʊ/", "unit": 9,
    "senses": [
      { "pos": "adv.", "zh": "现在；立刻；于是" }
    ]
  },
  {
    "id": "subjective", "word": "subjective", "phonetic": "/səbˈdʒektɪv/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "主观的" }
    ]
  },
  {
    "id": "address", "word": "address", "phonetic": "/əˈdres/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "地址" },
      { "pos": "v.", "zh": "处理，设法解决（问题）" }
    ]
  },
  {
    "id": "cook", "word": "cook", "phonetic": "/kʊk/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "烹调，煮；烧菜" },
      { "pos": "n.", "zh": "厨师" }
    ]
  },
  {
    "id": "they", "word": "they", "phonetic": "/ðeɪ/", "unit": 9,
    "senses": [
      { "pos": "pron.", "zh": "他们，她们，它们（作主语）" }
    ]
  },
  {
    "id": "diligence", "word": "diligence", "phonetic": "/ˈdɪlɪdʒəns/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "勤奋，用功" }
    ]
  },
  {
    "id": "derive", "word": "derive", "phonetic": "/dɪˈraɪv/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "（和 from 连用）源于；获得，得到" }
    ]
  },
  {
    "id": "float", "word": "float", "phonetic": "/fləʊt/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "漂浮；使漂浮" }
    ]
  },
  {
    "id": "grade", "word": "grade", "phonetic": "/ɡreɪd/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "给…分等级" },
      { "pos": "n.", "zh": "等级；成绩；年级" }
    ]
  },
  {
    "id": "transfer", "word": "transfer", "phonetic": "v. /trænsˈfɜː/；n. /ˈtrænsfɜː/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "转移；调动；转学；换乘" },
      { "pos": "n.", "zh": "转移；调动" }
    ]
  },
  {
    "id": "conjunction", "word": "conjunction", "phonetic": "/kənˈdʒʌŋkʃən/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "接合，连接（词）" }
    ]
  },
  {
    "id": "dive", "word": "dive", "phonetic": "/daɪv/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "跳水；潜水；俯冲" }
    ]
  },
  {
    "id": "empty", "word": "empty", "phonetic": "/ˈempti/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "空的；空洞的" },
      { "pos": "v.", "zh": "倒空" }
    ]
  },
  {
    "id": "quality", "word": "quality", "phonetic": "/ˈkwɒlɪti/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "质量；品质，特性" }
    ]
  },
  {
    "id": "act", "word": "act", "phonetic": "/ækt/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "行动；表现；扮演；起作用" },
      { "pos": "n.", "zh": "行为；（戏剧的）一幕；法案" }
    ]
  },
  {
    "id": "leaf", "word": "leaf", "phonetic": "/liːf/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "叶，叶子" }
    ]
  },
  {
    "id": "retreat", "word": "retreat", "phonetic": "/rɪˈtriːt/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "撤退；后退" },
      { "pos": "n.", "zh": "撤退；静居处" }
    ]
  },
  {
    "id": "clumsy", "word": "clumsy", "phonetic": "/ˈklʌmzi/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "笨拙的；愚笨的" }
    ]
  },
  {
    "id": "jog", "word": "jog", "phonetic": "/dʒɑːɡ/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "慢跑" },
      { "pos": "n.", "zh": "慢跑" }
    ]
  },
  {
    "id": "cattle", "word": "cattle", "phonetic": "/ˈkætl/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "牛；牲口，家畜" }
    ]
  },
  {
    "id": "several", "word": "several", "phonetic": "/ˈsevərəl/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "几个，数个" }
    ]
  },
  {
    "id": "matter", "word": "matter", "phonetic": "/ˈmætə/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "事情；物质；问题，麻烦" },
      { "pos": "v.", "zh": "要紧" }
    ]
  },
  {
    "id": "recall", "word": "recall", "phonetic": "/rɪˈkɔːl/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "回想；叫回；收回" }
    ]
  },
  {
    "id": "glass", "word": "glass", "phonetic": "/ɡlɑːs/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "玻璃；玻璃杯；（复数）眼镜" }
    ]
  },
  {
    "id": "necessary", "word": "necessary", "phonetic": "/ˈnesəseri/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "必要的；必然的" }
    ]
  },
  {
    "id": "rise", "word": "rise", "phonetic": "/raɪz/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "上升；上涨；起立，起床；升起" },
      { "pos": "n.", "zh": "上升；增加；兴起" }
    ]
  },
  {
    "id": "tin", "word": "tin", "phonetic": "/tɪn/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "锡；罐头" }
    ]
  },
  {
    "id": "sensor", "word": "sensor", "phonetic": "/ˈsensər/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "传感器" }
    ]
  },
  {
    "id": "rate", "word": "rate", "phonetic": "/reɪt/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "比率；速度；价格" },
      { "pos": "v.", "zh": "评价，把…评为" }
    ]
  },
  {
    "id": "academy", "word": "academy", "phonetic": "/əˈkædəmi/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "（专科）学院；研究院，学会" }
    ]
  },
  {
    "id": "undergo", "word": "undergo", "phonetic": "/ˌʌndəˈɡəʊ/", "unit": 9,
    "senses": [
      { "pos": "v.", "zh": "经历，经受，忍受" }
    ]
  },
  {
    "id": "player", "word": "player", "phonetic": "/ˈpleɪə/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "运动员，选手；演奏者；播放器" }
    ]
  },
  {
    "id": "ambitious", "word": "ambitious", "phonetic": "/æmˈbɪʃəs/", "unit": 9,
    "senses": [
      { "pos": "adj.", "zh": "有抱负的，雄心勃勃的" }
    ]
  },
  {
    "id": "website", "word": "website", "phonetic": "/ˈwebsaɪt/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "网站" }
    ]
  },
  {
    "id": "convenience", "word": "convenience", "phonetic": "/kənˈviːnjəns/", "unit": 9,
    "senses": [
      { "pos": "n.", "zh": "便利，方便；（常用复数）便利设施" }
    ]
  },
  {
    "id": "which", "word": "which", "phonetic": "/wɪtʃ/", "unit": 9,
    "senses": [
      { "pos": "pron.", "zh": "哪一个，哪些；（引导从句）那个，那些" },
      { "pos": "adj.", "zh": "哪一个，哪些" }
    ]
  },
  // ==================== List 10 ====================
  {
    "id": "agency", "word": "agency", "phonetic": "/ˈeɪdʒənsi/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "代理机构，服务社；（政府的）专门机构" }
    ]
  },
  {
    "id": "vast", "word": "vast", "phonetic": "/vɑːst/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "巨大的；大量的" }
    ]
  },
  {
    "id": "potential", "word": "potential", "phonetic": "/pəˈtenʃəl/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "潜在的" },
      { "pos": "n.", "zh": "潜力" }
    ]
  },
  {
    "id": "appoint", "word": "appoint", "phonetic": "/əˈpɔɪnt/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "任命，委任；约定" }
    ]
  },
  {
    "id": "wish", "word": "wish", "phonetic": "/wɪʃ/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "希望，但愿；祝；想要" },
      { "pos": "n.", "zh": "愿望；（常用复数）祝福" }
    ]
  },
  {
    "id": "pillar", "word": "pillar", "phonetic": "/ˈpɪlə/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "柱，柱子；栋梁" }
    ]
  },
  {
    "id": "firm", "word": "firm", "phonetic": "/fɜːm/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "商行，商号，公司" },
      { "pos": "adj.", "zh": "坚固的；坚定的" }
    ]
  },
  {
    "id": "depart", "word": "depart", "phonetic": "/dɪˈpɑːt/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "离开，起程；出发" }
    ]
  },
  {
    "id": "goat", "word": "goat", "phonetic": "/ɡəʊt/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "山羊" }
    ]
  },
  {
    "id": "house", "word": "house", "phonetic": "/haʊs/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "房屋，住宅；商号" }
    ]
  },
  {
    "id": "solemn", "word": "solemn", "phonetic": "/ˈsɒləm/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "庄严的；隆重的" }
    ]
  },
  {
    "id": "those", "word": "those", "phonetic": "/ðəʊz/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "那些" },
      { "pos": "pron.", "zh": "那些" }
    ]
  },
  {
    "id": "village", "word": "village", "phonetic": "/ˈvɪlɪdʒ/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "乡村，村庄" }
    ]
  },
  {
    "id": "cable", "word": "cable", "phonetic": "/ˈkeɪbl/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "缆绳；电缆；有线电视" }
    ]
  },
  {
    "id": "contempt", "word": "contempt", "phonetic": "/kənˈtempt/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "轻蔑；藐视；受辱" }
    ]
  },
  {
    "id": "list", "word": "list", "phonetic": "/lɪst/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "清单，名单，目录" },
      { "pos": "v.", "zh": "列出，列举" }
    ]
  },
  {
    "id": "soccer", "word": "soccer", "phonetic": "/ˈsɒkə/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "英式足球" }
    ]
  },
  {
    "id": "inquisitive", "word": "inquisitive", "phonetic": "/ɪnˈkwɪzətɪv/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "好奇的，爱打听的" }
    ]
  },
  {
    "id": "usage", "word": "usage", "phonetic": "/ˈjuːsɪdʒ/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "使用，对待；惯用法" }
    ]
  },
  {
    "id": "appeal", "word": "appeal", "phonetic": "/əˈpiːl/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "呼吁；有吸引力；上诉" },
      { "pos": "n.", "zh": "呼吁；吸引力；上诉" }
    ]
  },
  {
    "id": "likely", "word": "likely", "phonetic": "/ˈlaɪkli/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "可能的" },
      { "pos": "adv.", "zh": "很可能" }
    ]
  },
  {
    "id": "repetition", "word": "repetition", "phonetic": "/ˌrepɪˈtɪʃən/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "重复，反复" }
    ]
  },
  {
    "id": "me", "word": "me", "phonetic": "/miː/", "unit": 10,
    "senses": [
      { "pos": "pron.", "zh": "我（作宾语）" }
    ]
  },
  {
    "id": "religious", "word": "religious", "phonetic": "/rɪˈlɪdʒəs/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "宗教的；虔诚的" }
    ]
  },
  {
    "id": "rouse", "word": "rouse", "phonetic": "/raʊz/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "唤醒，唤起；惊起" }
    ]
  },
  {
    "id": "wake", "word": "wake", "phonetic": "/weɪk/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "醒，醒来；唤醒" }
    ]
  },
  {
    "id": "security", "word": "security", "phonetic": "/sɪˈkjʊərɪti/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "安全，安全感" }
    ]
  },
  {
    "id": "insight", "word": "insight", "phonetic": "/ˈɪnsaɪt/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "洞察力；深刻见解" }
    ]
  },
  {
    "id": "queen", "word": "queen", "phonetic": "/kwiːn/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "王后；女王" }
    ]
  },
  {
    "id": "service", "word": "service", "phonetic": "/ˈsɜːvɪs/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "服务；公共服务系统；（车辆等的）检修" }
    ]
  },
  {
    "id": "swell", "word": "swell", "phonetic": "/swel/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "膨胀；隆起；增长" }
    ]
  },
  {
    "id": "bicycle", "word": "bicycle", "phonetic": "/ˈbaɪsɪkl/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "自行车，脚踏车" }
    ]
  },
  {
    "id": "while", "word": "while", "phonetic": "/waɪl/", "unit": 10,
    "senses": [
      { "pos": "conj.", "zh": "当…的时候；而；虽然" },
      { "pos": "n.", "zh": "一会儿" }
    ]
  },
  {
    "id": "muscle", "word": "muscle", "phonetic": "/ˈmʌsl/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "肌肉，肌；体力" }
    ]
  },
  {
    "id": "policy", "word": "policy", "phonetic": "/ˈpɒlɪsi/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "政策，方针" }
    ]
  },
  {
    "id": "reflection", "word": "reflection", "phonetic": "/rɪˈflekʃən/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "反射；倒影，映像；反映；深思" }
    ]
  },
  {
    "id": "alike", "word": "alike", "phonetic": "/əˈlaɪk/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "同样的，相同的" }
    ]
  },
  {
    "id": "discount", "word": "discount", "phonetic": "n. /ˈdɪskaʊnt/；v. /dɪsˈkaʊnt/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "折扣" },
      { "pos": "v.", "zh": "打折；低估，不重视" }
    ]
  },
  {
    "id": "necessity", "word": "necessity", "phonetic": "/nɪˈsesɪti/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "必要性；必需品" }
    ]
  },
  {
    "id": "dragon", "word": "dragon", "phonetic": "/ˈdræɡən/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "龙；凶暴的人" }
    ]
  },
  {
    "id": "praise", "word": "praise", "phonetic": "/preɪz/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "赞扬，赞美" },
      { "pos": "v.", "zh": "赞扬" }
    ]
  },
  {
    "id": "thunder", "word": "thunder", "phonetic": "/ˈθʌndə/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "雷" },
      { "pos": "v.", "zh": "打雷；吼出" }
    ]
  },
  {
    "id": "acid", "word": "acid", "phonetic": "/ˈæsɪd/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "酸" },
      { "pos": "adj.", "zh": "酸的，酸性的" }
    ]
  },
  {
    "id": "consequent", "word": "consequent", "phonetic": "/ˈkɑːnsɪkwənt/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "随之发生的，因此而来的" }
    ]
  },
  {
    "id": "quiz", "word": "quiz", "phonetic": "/kwɪz/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "小型考试，测验" }
    ]
  },
  {
    "id": "perhaps", "word": "perhaps", "phonetic": "/pəˈhæps/", "unit": 10,
    "senses": [
      { "pos": "adv.", "zh": "也许，可能，多半" }
    ]
  },
  {
    "id": "plan", "word": "plan", "phonetic": "/plæn/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "计划，打算" },
      { "pos": "v.", "zh": "计划，打算" }
    ]
  },
  {
    "id": "hand", "word": "hand", "phonetic": "/hænd/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "手；人手；（钟表的）指针" },
      { "pos": "v.", "zh": "递，交给" }
    ]
  },
  {
    "id": "consideration", "word": "consideration", "phonetic": "/kənsɪdəˈreɪʃən/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "考虑，思考；体贴" }
    ]
  },
  {
    "id": "pleasant", "word": "pleasant", "phonetic": "/ˈplezənt/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "令人愉快的，舒适的" }
    ]
  },
  {
    "id": "shave", "word": "shave", "phonetic": "/ʃeɪv/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "剃，刮；修面" }
    ]
  },
  {
    "id": "premier", "word": "premier", "phonetic": "/ˈpremiə/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "总理，首相" }
    ]
  },
  {
    "id": "room", "word": "room", "phonetic": "/ruːm/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "房间；空间；余地" }
    ]
  },
  {
    "id": "skyline", "word": "skyline", "phonetic": "/ˈskaɪlaɪn/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "天际线，（天空映衬下的）建筑物轮廓" }
    ]
  },
  {
    "id": "mood", "word": "mood", "phonetic": "/muːd/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "心情，情绪；语气" }
    ]
  },
  {
    "id": "ban", "word": "ban", "phonetic": "/bæn/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "禁止，取缔" },
      { "pos": "n.", "zh": "禁令" }
    ]
  },
  {
    "id": "roller", "word": "roller", "phonetic": "/ˈrəʊlə/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "滚柱，滚筒，滚轴" }
    ]
  },
  {
    "id": "message", "word": "message", "phonetic": "/ˈmesɪdʒ/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "信息，消息；启示" }
    ]
  },
  {
    "id": "version", "word": "version", "phonetic": "/ˈvɜːʃən/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "版本；说法，描述；译文" }
    ]
  },
  {
    "id": "fluid", "word": "fluid", "phonetic": "/ˈfluːɪd/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "流体，液体" }
    ]
  },
  {
    "id": "retell", "word": "retell", "phonetic": "/ˌriːˈtel/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "再讲，重述，复述" }
    ]
  },
  {
    "id": "mostly", "word": "mostly", "phonetic": "/ˈməʊstli/", "unit": 10,
    "senses": [
      { "pos": "adv.", "zh": "主要地，大部分" }
    ]
  },
  {
    "id": "box", "word": "box", "phonetic": "/bɒks/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "箱，盒；包厢" },
      { "pos": "v.", "zh": "拳击，打拳" }
    ]
  },
  {
    "id": "society", "word": "society", "phonetic": "/səˈsaɪəti/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "社会；团体；社交界" }
    ]
  },
  {
    "id": "six", "word": "six", "phonetic": "/sɪks/", "unit": 10,
    "senses": [
      { "pos": "num.", "zh": "六，六个" }
    ]
  },
  {
    "id": "hotel", "word": "hotel", "phonetic": "/həʊˈtel/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "旅馆" }
    ]
  },
  {
    "id": "mistress", "word": "mistress", "phonetic": "/ˈmɪstrɪs/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "女主人；情妇" }
    ]
  },
  {
    "id": "shell", "word": "shell", "phonetic": "/ʃel/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "壳；贝壳；炮弹" }
    ]
  },
  {
    "id": "silk", "word": "silk", "phonetic": "/sɪlk/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "蚕丝，丝，丝织品" }
    ]
  },
  {
    "id": "abuse", "word": "abuse", "phonetic": "v. /əˈbjuːz/；n. /əˈbjuːs/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "滥用；虐待" },
      { "pos": "n.", "zh": "滥用；虐待" }
    ]
  },
  {
    "id": "fame", "word": "fame", "phonetic": "/feɪm/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "名声，名望" }
    ]
  },
  {
    "id": "clothe", "word": "clothe", "phonetic": "/kləʊð/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "给…穿衣服" }
    ]
  },
  {
    "id": "island", "word": "island", "phonetic": "/ˈaɪlənd/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "岛，岛屿" }
    ]
  },
  {
    "id": "abandon", "word": "abandon", "phonetic": "/əˈbændən/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "放弃；抛弃" }
    ]
  },
  {
    "id": "dessert", "word": "dessert", "phonetic": "/dɪˈzɜːrt/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "（餐后）甜点" }
    ]
  },
  {
    "id": "manager", "word": "manager", "phonetic": "/ˈmænɪdʒə/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "经理，管理人" }
    ]
  },
  {
    "id": "according to", "word": "according to", "phonetic": "/əˈkɔːrdɪŋ tə/", "unit": 10,
    "senses": [
      { "pos": "prep.", "zh": "根据，按照" }
    ]
  },
  {
    "id": "elsewhere", "word": "elsewhere", "phonetic": "/ˌelsˈweə/", "unit": 10,
    "senses": [
      { "pos": "adv.", "zh": "在别处，向别处" }
    ]
  },
  {
    "id": "acquaint", "word": "acquaint", "phonetic": "/əˈkweɪnt/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "使熟悉，使认识" }
    ]
  },
  {
    "id": "ink", "word": "ink", "phonetic": "/ɪŋk/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "墨水，油墨" }
    ]
  },
  {
    "id": "Thursday", "word": "Thursday", "phonetic": "/ˈθɜːzdeɪ/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "星期四" }
    ]
  },
  {
    "id": "joint", "word": "joint", "phonetic": "/dʒɔɪnt/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "共同的，联合的" },
      { "pos": "n.", "zh": "关节；接头，接缝" }
    ]
  },
  {
    "id": "shit", "word": "shit", "phonetic": "/ʃɪt/", "unit": 10,
    "senses": [
      { "pos": "int.", "zh": "（粗话）该死，糟了" },
      { "pos": "n.", "zh": "（粗话）屎；废话" }
    ]
  },
  {
    "id": "penalty", "word": "penalty", "phonetic": "/ˈpenəlti/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "处罚，罚款；点球" }
    ]
  },
  {
    "id": "exert", "word": "exert", "phonetic": "/ɪɡˈzɜːt/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "尽（力），运用" }
    ]
  },
  {
    "id": "tangible", "word": "tangible", "phonetic": "/ˈtændʒəbl/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "有形的，可触摸的；明确的" }
    ]
  },
  {
    "id": "customer", "word": "customer", "phonetic": "/ˈkʌstəmə/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "顾客，主顾" }
    ]
  },
  {
    "id": "barrier", "word": "barrier", "phonetic": "/ˈbæriə/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "栅栏，屏障；障碍" }
    ]
  },
  {
    "id": "hardly", "word": "hardly", "phonetic": "/ˈhɑːdli/", "unit": 10,
    "senses": [
      { "pos": "adv.", "zh": "几乎不，简直不" }
    ]
  },
  {
    "id": "process", "word": "process", "phonetic": "/ˈprəʊses/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "过程；工序" },
      { "pos": "v.", "zh": "加工" }
    ]
  },
  {
    "id": "characterize", "word": "characterize", "phonetic": "/ˈkærəktəraɪz/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "是…的特征；描述…的特性" }
    ]
  },
  {
    "id": "worse", "word": "worse", "phonetic": "/wɜːs/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "更坏的" },
      { "pos": "adv.", "zh": "更坏" }
    ]
  },
  {
    "id": "capacity", "word": "capacity", "phonetic": "/kəˈpæsɪti/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "容量；能力；能量" }
    ]
  },
  {
    "id": "haunt", "word": "haunt", "phonetic": "/hɔːnt/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "（鬼魂）常出没于；萦绕心头" }
    ]
  },
  {
    "id": "shore", "word": "shore", "phonetic": "/ʃɔː/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "滨，岸" }
    ]
  },
  {
    "id": "digit", "word": "digit", "phonetic": "/ˈdɪdʒɪt/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "（0 到 9 的）数字；手指，脚趾" }
    ]
  },
  {
    "id": "equivalent", "word": "equivalent", "phonetic": "/ɪˈkwɪvələnt/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "相等的，等价的" },
      { "pos": "n.", "zh": "等同物，对应词" }
    ]
  },
  {
    "id": "canal", "word": "canal", "phonetic": "/kəˈnæl/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "运河；沟渠；管" }
    ]
  },
  {
    "id": "cardboard", "word": "cardboard", "phonetic": "/ˈkɑːrdbɔːrd/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "硬纸板" }
    ]
  },
  {
    "id": "liter", "word": "liter", "phonetic": "/ˈliːtə/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "升（容量单位）" }
    ]
  },
  {
    "id": "sheep", "word": "sheep", "phonetic": "/ʃiːp/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "羊，绵羊" }
    ]
  },
  {
    "id": "prominent", "word": "prominent", "phonetic": "/ˈprɒmɪnənt/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "突出的；重要的，著名的" }
    ]
  },
  {
    "id": "moderate", "word": "moderate", "phonetic": "/ˈmɒdərɪt/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "适度的，中等的；温和的" }
    ]
  },
  {
    "id": "depth", "word": "depth", "phonetic": "/depθ/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "深度；深厚；深处" }
    ]
  },
  {
    "id": "around", "word": "around", "phonetic": "/əˈraʊnd/", "unit": 10,
    "senses": [
      { "pos": "prep.", "zh": "在…周围" },
      { "pos": "adv.", "zh": "到处；大约" }
    ]
  },
  {
    "id": "system", "word": "system", "phonetic": "/ˈsɪstəm/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "系统，体系；制度" }
    ]
  },
  {
    "id": "many", "word": "many", "phonetic": "/ˈmeni/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "许多的" },
      { "pos": "pron.", "zh": "许多人" }
    ]
  },
  {
    "id": "primitive", "word": "primitive", "phonetic": "/ˈprɪmɪtɪv/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "原始的；粗糙的" }
    ]
  },
  {
    "id": "fulfill", "word": "fulfill", "phonetic": "/fʊlˈfɪl/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "履行；满足；完成" }
    ]
  },
  {
    "id": "living room", "word": "living room", "phonetic": "/ˈlɪvɪŋ ruːm/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "客厅，起居室" }
    ]
  },
  {
    "id": "research", "word": "research", "phonetic": "/rɪˈsɜːtʃ/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "研究，调查" },
      { "pos": "v.", "zh": "研究，调查" }
    ]
  },
  {
    "id": "controversy", "word": "controversy", "phonetic": "/ˈkɑːntrəvɜːrsi/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "争论，争议" }
    ]
  },
  {
    "id": "sandwich", "word": "sandwich", "phonetic": "/ˈsænwɪdʒ/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "三明治" },
      { "pos": "v.", "zh": "夹入" }
    ]
  },
  {
    "id": "know", "word": "know", "phonetic": "/nəʊ/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "知道；认识；通晓" }
    ]
  },
  {
    "id": "factual", "word": "factual", "phonetic": "/ˈfæktʃuəl/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "事实的，真实的" }
    ]
  },
  {
    "id": "either", "word": "either", "phonetic": "/ˈaɪðə/", "unit": 10,
    "senses": [
      { "pos": "pron.", "zh": "（两者中）任何一个" },
      { "pos": "conj.", "zh": "（和 or 连用）或者…或者…" },
      { "pos": "adv.", "zh": "（用于否定句）也" }
    ]
  },
  {
    "id": "pregnant", "word": "pregnant", "phonetic": "/ˈpreɡnənt/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "怀孕的" }
    ]
  },
  {
    "id": "aircraft", "word": "aircraft", "phonetic": "/ˈeəkrɑːft/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "飞机，飞行器" }
    ]
  },
  {
    "id": "theft", "word": "theft", "phonetic": "/θeft/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "偷窃，盗窃" }
    ]
  },
  {
    "id": "dine", "word": "dine", "phonetic": "/daɪn/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "吃饭，进餐" }
    ]
  },
  {
    "id": "audience", "word": "audience", "phonetic": "/ˈɔːdjəns/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "听众，观众，读者" }
    ]
  },
  {
    "id": "slavery", "word": "slavery", "phonetic": "/ˈsleɪvəri/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "奴隶制度；苦役" }
    ]
  },
  {
    "id": "costume", "word": "costume", "phonetic": "/ˈkɑːstuːm/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "服装；戏服" }
    ]
  },
  {
    "id": "elevator", "word": "elevator", "phonetic": "/ˈelɪveɪtə/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "电梯；升降机" }
    ]
  },
  {
    "id": "habit", "word": "habit", "phonetic": "/ˈhæbɪt/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "习惯；习性" }
    ]
  },
  {
    "id": "pie", "word": "pie", "phonetic": "/paɪ/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "（西点）馅饼" }
    ]
  },
  {
    "id": "admit", "word": "admit", "phonetic": "/ədˈmɪt/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "承认；准许…进入；录取" }
    ]
  },
  {
    "id": "compelling", "word": "compelling", "phonetic": "/kəmˈpelɪŋ/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "令人信服的；非常吸引人的" }
    ]
  },
  {
    "id": "dangerous", "word": "dangerous", "phonetic": "/ˈdeɪndʒrəs/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "危险的，不安全的" }
    ]
  },
  {
    "id": "rubbish", "word": "rubbish", "phonetic": "/ˈrʌbɪʃ/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "垃圾，废物；废话" }
    ]
  },
  {
    "id": "experience", "word": "experience", "phonetic": "/ɪksˈpɪəriəns/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "经验；经历" },
      { "pos": "v.", "zh": "经历，体验" }
    ]
  },
  {
    "id": "tender", "word": "tender", "phonetic": "/ˈtendə/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "嫩的；温柔的；脆弱的" }
    ]
  },
  {
    "id": "simplify", "word": "simplify", "phonetic": "/ˈsɪmplɪfaɪ/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "简化，使单纯" }
    ]
  },
  {
    "id": "contain", "word": "contain", "phonetic": "/kənˈteɪn/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "包含，容纳；控制（感情）" }
    ]
  },
  {
    "id": "domestic", "word": "domestic", "phonetic": "/dəˈmestɪk/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "本国的；家庭的" }
    ]
  },
  {
    "id": "mount", "word": "mount", "phonetic": "/maʊnt/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "登上，骑上；增加；组织，发起" },
      { "pos": "n.", "zh": "…山（用在山名前）" }
    ]
  },
  {
    "id": "sing", "word": "sing", "phonetic": "/sɪŋ/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "唱，演唱" }
    ]
  },
  {
    "id": "suppose", "word": "suppose", "phonetic": "/səˈpəʊz/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "猜想，认为；假定；（用被动语态）应该" }
    ]
  },
  {
    "id": "glance", "word": "glance", "phonetic": "/ɡlɑːns/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "看一下" },
      { "pos": "n.", "zh": "一瞥" }
    ]
  },
  {
    "id": "naughty", "word": "naughty", "phonetic": "/ˈnɔːti/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "顽皮的，淘气的" }
    ]
  },
  {
    "id": "request", "word": "request", "phonetic": "/rɪˈkwest/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "请求，要求" },
      { "pos": "v.", "zh": "请求，要求" }
    ]
  },
  {
    "id": "label", "word": "label", "phonetic": "/ˈleɪbl/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "标签；标记" },
      { "pos": "v.", "zh": "贴标签于" }
    ]
  },
  {
    "id": "electric", "word": "electric", "phonetic": "/ɪˈlektrɪk/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "电的，电动的" }
    ]
  },
  {
    "id": "sweat", "word": "sweat", "phonetic": "/swet/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "汗" },
      { "pos": "v.", "zh": "出汗" }
    ]
  },
  {
    "id": "episode", "word": "episode", "phonetic": "/ˈepɪsoʊd/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "（电视剧的）一集；（一段）经历" }
    ]
  },
  {
    "id": "prior", "word": "prior", "phonetic": "/ˈpraɪə/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "在先的；优先的" }
    ]
  },
  {
    "id": "secret", "word": "secret", "phonetic": "/ˈsiːkrɪt/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "秘密的" },
      { "pos": "n.", "zh": "秘密；秘诀" }
    ]
  },
  {
    "id": "know-how", "word": "know-how", "phonetic": "/ˈnoʊ haʊ/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "专门技能，实际经验" }
    ]
  },
  {
    "id": "buddy", "word": "buddy", "phonetic": "/ˈbʌdi/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "好朋友，伙伴" }
    ]
  },
  {
    "id": "horror", "word": "horror", "phonetic": "/ˈhɒrə/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "恐怖；战栗；憎恶" }
    ]
  },
  {
    "id": "soap", "word": "soap", "phonetic": "/səʊp/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "肥皂" }
    ]
  },
  {
    "id": "airplane", "word": "airplane", "phonetic": "/ˈeəˌpleɪn/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "飞机" }
    ]
  },
  {
    "id": "intake", "word": "intake", "phonetic": "/ˈɪnteɪk/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "摄入（量）；（一批）新成员" }
    ]
  },
  {
    "id": "minister", "word": "minister", "phonetic": "/ˈmɪnɪstə/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "部长，大臣；公使" }
    ]
  },
  {
    "id": "dairy", "word": "dairy", "phonetic": "/ˈdeəri/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "牛奶场；乳制品" }
    ]
  },
  {
    "id": "summit", "word": "summit", "phonetic": "/ˈsʌmɪt/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "山顶，顶点；峰会" }
    ]
  },
  {
    "id": "well-off", "word": "well-off", "phonetic": "/ˌwel ˈɔːf/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "富裕的，有钱的" }
    ]
  },
  {
    "id": "liberate", "word": "liberate", "phonetic": "/ˈlɪbəreɪt/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "解放；释放" }
    ]
  },
  {
    "id": "nursery", "word": "nursery", "phonetic": "/ˈnɜːsəri/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "托儿所；苗圃" }
    ]
  },
  {
    "id": "net", "word": "net", "phonetic": "/net/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "网；网状物" },
      { "pos": "adj.", "zh": "（数量、重量）净的，纯的" }
    ]
  },
  {
    "id": "today", "word": "today", "phonetic": "/təˈdeɪ/", "unit": 10,
    "senses": [
      { "pos": "adv.", "zh": "在今天；现今" },
      { "pos": "n.", "zh": "今天；现在" }
    ]
  },
  {
    "id": "yesterday", "word": "yesterday", "phonetic": "/ˈjestədi/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "昨天，昨日" },
      { "pos": "adv.", "zh": "昨天，昨日" }
    ]
  },
  {
    "id": "herself", "word": "herself", "phonetic": "/hɜːˈself/", "unit": 10,
    "senses": [
      { "pos": "pron.", "zh": "她自己；她亲自" }
    ]
  },
  {
    "id": "input", "word": "input", "phonetic": "/ˈɪnpʊt/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "输入；投入（的资金等）" },
      { "pos": "v.", "zh": "把…输入（电脑）" }
    ]
  },
  {
    "id": "bench", "word": "bench", "phonetic": "/bentʃ/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "长凳，条凳；工作台" }
    ]
  },
  {
    "id": "compensation", "word": "compensation", "phonetic": "/ˌkɑːmpenˈseɪʃn/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "补偿，赔偿（金）" }
    ]
  },
  {
    "id": "our", "word": "our", "phonetic": "/ˈaʊə/", "unit": 10,
    "senses": [
      { "pos": "pron.", "zh": "我们的（后面接名词）" }
    ]
  },
  {
    "id": "nerve", "word": "nerve", "phonetic": "/nɜːv/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "神经；勇敢，胆量" }
    ]
  },
  {
    "id": "common", "word": "common", "phonetic": "/ˈkɒmən/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "普通的；共同的" }
    ]
  },
  {
    "id": "set", "word": "set", "phonetic": "/set/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "放，安置；设定；（太阳）落下" },
      { "pos": "n.", "zh": "（一）套，（一）副" },
      { "pos": "adj.", "zh": "固定的" }
    ]
  },
  {
    "id": "occupy", "word": "occupy", "phonetic": "/ˈɒkjʊpaɪ/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "占领；占，占有" }
    ]
  },
  {
    "id": "calendar", "word": "calendar", "phonetic": "/ˈkælɪndə/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "日历，历书；历法" }
    ]
  },
  {
    "id": "therapy", "word": "therapy", "phonetic": "/ˈθerəpi/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "治疗，疗法" }
    ]
  },
  {
    "id": "prisoner", "word": "prisoner", "phonetic": "/ˈprɪznə/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "囚犯" }
    ]
  },
  {
    "id": "pad", "word": "pad", "phonetic": "/pæd/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "垫；本子" },
      { "pos": "v.", "zh": "填塞" }
    ]
  },
  {
    "id": "live", "word": "live", "phonetic": "v. /lɪv/；adj. /laɪv/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "居住；活" },
      { "pos": "adj.", "zh": "活的；现场直播的" }
    ]
  },
  {
    "id": "alley", "word": "alley", "phonetic": "/ˈæli/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "小巷，胡同" }
    ]
  },
  {
    "id": "guide", "word": "guide", "phonetic": "/ɡaɪd/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "导游；指南；指导者" },
      { "pos": "v.", "zh": "指导，带领" }
    ]
  },
  {
    "id": "paste", "word": "paste", "phonetic": "/peɪst/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "糊，酱；糨糊" },
      { "pos": "v.", "zh": "粘贴" }
    ]
  },
  {
    "id": "touch", "word": "touch", "phonetic": "/tʌtʃ/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "触摸；触动，感动" },
      { "pos": "n.", "zh": "触摸；联系；少许" }
    ]
  },
  {
    "id": "run", "word": "run", "phonetic": "/rʌn/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "跑；经营，管理；（机器）运转；行驶；流" },
      { "pos": "n.", "zh": "跑步" }
    ]
  },
  {
    "id": "ripe", "word": "ripe", "phonetic": "/raɪp/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "熟的；时机成熟的" }
    ]
  },
  {
    "id": "aid", "word": "aid", "phonetic": "/eɪd/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "帮助，援助；辅助工具" },
      { "pos": "v.", "zh": "帮助，援助" }
    ]
  },
  {
    "id": "complex", "word": "complex", "phonetic": "/ˈkɒmpleks/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "复杂的；复合的" },
      { "pos": "n.", "zh": "建筑群；情结" }
    ]
  },
  {
    "id": "gum", "word": "gum", "phonetic": "/ɡʌm/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "口香糖；（常用复数）牙龈；树胶" }
    ]
  },
  {
    "id": "donor", "word": "donor", "phonetic": "/ˈdoʊnər/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "捐赠者；献血者" }
    ]
  },
  {
    "id": "rank", "word": "rank", "phonetic": "/ræŋk/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "等级，军衔；排，行列" },
      { "pos": "v.", "zh": "把…分等级；（在名次中）位居" }
    ]
  },
  {
    "id": "old", "word": "old", "phonetic": "/əʊld/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "老的；…岁的" }
    ]
  },
  {
    "id": "Monday", "word": "Monday", "phonetic": "/ˈmʌndeɪ/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "星期一" }
    ]
  },
  {
    "id": "lid", "word": "lid", "phonetic": "/lɪd/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "盖子" }
    ]
  },
  {
    "id": "modern", "word": "modern", "phonetic": "/ˈmɒdən/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "现代的，近代的" }
    ]
  },
  {
    "id": "cabin", "word": "cabin", "phonetic": "/ˈkæbɪn/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "小屋；船舱，机舱" }
    ]
  },
  {
    "id": "turn", "word": "turn", "phonetic": "/tɜːn/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "转；翻；转动" },
      { "pos": "n.", "zh": "（依次轮到的）机会；转弯" }
    ]
  },
  {
    "id": "prayer", "word": "prayer", "phonetic": "/preə/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "祈祷，祈求" }
    ]
  },
  {
    "id": "famous", "word": "famous", "phonetic": "/ˈfeɪməs/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "著名的，出名的" }
    ]
  },
  {
    "id": "wilderness", "word": "wilderness", "phonetic": "/ˈwɪldərnəs/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "荒野，荒地" }
    ]
  },
  {
    "id": "microphone", "word": "microphone", "phonetic": "/ˈmaɪkrəfəʊn/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "话筒，麦克风" }
    ]
  },
  {
    "id": "sphere", "word": "sphere", "phonetic": "/sfɪə/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "球，圆体；范围" }
    ]
  },
  {
    "id": "industrious", "word": "industrious", "phonetic": "/ɪnˈdʌstriəs/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "勤劳的，勤奋的" }
    ]
  },
  {
    "id": "compound", "word": "compound", "phonetic": "/ˈkɒmpaʊnd/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "化合物；复合词" },
      { "pos": "adj.", "zh": "复合的" }
    ]
  },
  {
    "id": "mist", "word": "mist", "phonetic": "/mɪst/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "薄雾" }
    ]
  },
  {
    "id": "realm", "word": "realm", "phonetic": "/relm/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "王国，国土；领域" }
    ]
  },
  {
    "id": "rice", "word": "rice", "phonetic": "/raɪs/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "稻，米，饭" }
    ]
  },
  {
    "id": "appearance", "word": "appearance", "phonetic": "/əˈpɪərəns/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "外貌，外观；出现" }
    ]
  },
  {
    "id": "oxygen", "word": "oxygen", "phonetic": "/ˈɑːksɪdʒən/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "氧气" }
    ]
  },
  {
    "id": "acceleration", "word": "acceleration", "phonetic": "/ækˌseləˈreɪʃən/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "加速（度）" }
    ]
  },
  {
    "id": "pilot", "word": "pilot", "phonetic": "/ˈpaɪlət/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "飞行员；领航员" },
      { "pos": "adj.", "zh": "试点的，试验性的" }
    ]
  },
  {
    "id": "accident", "word": "accident", "phonetic": "/ˈæksɪdənt/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "意外；事故" }
    ]
  },
  {
    "id": "discriminate", "word": "discriminate", "phonetic": "/dɪˈskrɪmɪneɪt/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "歧视，区别对待；辨别" }
    ]
  },
  {
    "id": "creature", "word": "creature", "phonetic": "/ˈkriːtʃə/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "生物，动物" }
    ]
  },
  {
    "id": "map", "word": "map", "phonetic": "/mæp/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "地图；图；天体图" }
    ]
  },
  {
    "id": "turkey", "word": "turkey", "phonetic": "/ˈtɜːki/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "火鸡；火鸡肉" }
    ]
  },
  {
    "id": "comprehension", "word": "comprehension", "phonetic": "/ˌkɒmprɪˈhenʃən/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "理解，理解力；领悟" }
    ]
  },
  {
    "id": "antique", "word": "antique", "phonetic": "/ænˈtiːk/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "古董，古玩" },
      { "pos": "adj.", "zh": "古老的，古董的" }
    ]
  },
  {
    "id": "precise", "word": "precise", "phonetic": "/prɪˈsaɪs/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "精确的；明确的，严谨的" }
    ]
  },
  {
    "id": "axe", "word": "axe", "phonetic": "/æks/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "斧子" }
    ]
  },
  {
    "id": "son", "word": "son", "phonetic": "/sʌn/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "儿子" }
    ]
  },
  {
    "id": "minimize", "word": "minimize", "phonetic": "/ˈmɪnɪmaɪz/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "使减到最少；贬低" }
    ]
  },
  {
    "id": "liver", "word": "liver", "phonetic": "/ˈlɪvə/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "肝；肝脏" }
    ]
  },
  {
    "id": "dent", "word": "dent", "phonetic": "/dent/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "凹痕" },
      { "pos": "v.", "zh": "使凹陷；损害" }
    ]
  },
  {
    "id": "verify", "word": "verify", "phonetic": "/ˈverɪfaɪ/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "证实，查证；证明" }
    ]
  },
  {
    "id": "sunset", "word": "sunset", "phonetic": "/ˈsʌnset/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "日落（时分）" }
    ]
  },
  {
    "id": "reflect", "word": "reflect", "phonetic": "/rɪˈflekt/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "反射；反映；思考" }
    ]
  },
  {
    "id": "someone", "word": "someone", "phonetic": "/ˈsʌmwʌn/", "unit": 10,
    "senses": [
      { "pos": "pron.", "zh": "某人，有人（同 somebody）" }
    ]
  },
  {
    "id": "narrate", "word": "narrate", "phonetic": "/ˈnæreɪt/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "叙述；给…作解说" }
    ]
  },
  {
    "id": "scratch", "word": "scratch", "phonetic": "/skrætʃ/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "抓，搔（痒）；划破，划伤" },
      { "pos": "n.", "zh": "抓痕，划痕" }
    ]
  },
  {
    "id": "passion", "word": "passion", "phonetic": "/ˈpæʃən/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "激情，热情；爱好" }
    ]
  },
  {
    "id": "clear", "word": "clear", "phonetic": "/klɪə/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "清晰的；明白的；晴朗的" },
      { "pos": "v.", "zh": "清除" }
    ]
  },
  {
    "id": "bud", "word": "bud", "phonetic": "/bʌd/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "芽，萌芽；蓓蕾" }
    ]
  },
  {
    "id": "disability", "word": "disability", "phonetic": "/ˌdɪsəˈbɪləti/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "残疾；无能力" }
    ]
  },
  {
    "id": "verbal", "word": "verbal", "phonetic": "/ˈvɜːrbl/", "unit": 10,
    "senses": [
      { "pos": "adj.", "zh": "口头的；言语的；动词的" }
    ]
  },
  {
    "id": "express", "word": "express", "phonetic": "/ɪksˈpres/", "unit": 10,
    "senses": [
      { "pos": "v.", "zh": "表达，表示" },
      { "pos": "n.", "zh": "快车；快递" },
      { "pos": "adj.", "zh": "特快的" }
    ]
  },
  {
    "id": "efficiency", "word": "efficiency", "phonetic": "/ɪˈfɪʃənsi/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "效率；功效，效能" }
    ]
  },
  {
    "id": "shoulder", "word": "shoulder", "phonetic": "/ˈʃəʊldə/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "肩，肩膀" },
      { "pos": "v.", "zh": "承担（责任等）" }
    ]
  },
  {
    "id": "too", "word": "too", "phonetic": "/tuː/", "unit": 10,
    "senses": [
      { "pos": "adv.", "zh": "也，还；太，过分" }
    ]
  },
  {
    "id": "warfare", "word": "warfare", "phonetic": "/ˈwɔːrfer/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "战争，作战" }
    ]
  },
  {
    "id": "blog", "word": "blog", "phonetic": "/blɑːɡ/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "博客" },
      { "pos": "v.", "zh": "写博客" }
    ]
  },
  {
    "id": "advice", "word": "advice", "phonetic": "/ədˈvaɪs/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "劝告；忠告；意见" }
    ]
  },
  {
    "id": "cause", "word": "cause", "phonetic": "/kɔːz/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "原因，理由；事业" },
      { "pos": "v.", "zh": "引起，造成" }
    ]
  },
  {
    "id": "viewpoint", "word": "viewpoint", "phonetic": "/ˈvjuːˌpɔɪnt/", "unit": 10,
    "senses": [
      { "pos": "n.", "zh": "观点，看法，见解" }
    ]
  },
  // ==================== List 11 ====================
  {
    "id": "switch", "word": "switch", "phonetic": "/swɪtʃ/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "开关；转换" },
      { "pos": "v.", "zh": "转换，改变；（和 on 或 off 连用）开，关" }
    ]
  },
  {
    "id": "shy", "word": "shy", "phonetic": "/ʃaɪ/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "害羞的；（动物）易受惊的" }
    ]
  },
  {
    "id": "active", "word": "active", "phonetic": "/ˈæktɪv/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "活跃的；积极的" }
    ]
  },
  {
    "id": "opponent", "word": "opponent", "phonetic": "/əˈpəʊnənt/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "对手，敌手；对抗者" }
    ]
  },
  {
    "id": "fail", "word": "fail", "phonetic": "/feɪl/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "失败；不及格；未能（做某事）；失灵" }
    ]
  },
  {
    "id": "drum", "word": "drum", "phonetic": "/drʌm/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "鼓；鼓状物，圆桶" }
    ]
  },
  {
    "id": "analysis", "word": "analysis", "phonetic": "/əˈnælɪsɪs/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "分析，分解，解析" }
    ]
  },
  {
    "id": "portion", "word": "portion", "phonetic": "/ˈpɔːʃən/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "一部分；一分" }
    ]
  },
  {
    "id": "primary", "word": "primary", "phonetic": "/ˈpraɪməri/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "主要的；最初的；（教育）初级的，小学的" }
    ]
  },
  {
    "id": "alliance", "word": "alliance", "phonetic": "/əˈlaɪəns/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "联盟，同盟" }
    ]
  },
  {
    "id": "deceive", "word": "deceive", "phonetic": "/dɪˈsiːv/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "欺骗，蒙蔽，行骗" }
    ]
  },
  {
    "id": "mouthful", "word": "mouthful", "phonetic": "/ˈmaʊθˌfʊl/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "满口，一口，少量" }
    ]
  },
  {
    "id": "secure", "word": "secure", "phonetic": "/sɪˈkjʊə/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "安心的；安全的" },
      { "pos": "v.", "zh": "获得；使安全" }
    ]
  },
  {
    "id": "unit", "word": "unit", "phonetic": "/ˈjuːnɪt/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "单位；单元；部件" }
    ]
  },
  {
    "id": "sympathy", "word": "sympathy", "phonetic": "/ˈsɪmpəθi/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "同情；一致，同感" }
    ]
  },
  {
    "id": "create", "word": "create", "phonetic": "/krɪˈeɪt/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "创造；引起，产生" }
    ]
  },
  {
    "id": "consist", "word": "consist", "phonetic": "/kənˈsɪst/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "（和 of 连用）由…组成；（和 in 连用）在于" }
    ]
  },
  {
    "id": "glove", "word": "glove", "phonetic": "/ɡlʌv/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "手套" }
    ]
  },
  {
    "id": "personality", "word": "personality", "phonetic": "/ˌpɜːrsəˈnæləti/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "个性，性格；名人" }
    ]
  },
  {
    "id": "adapt", "word": "adapt", "phonetic": "/əˈdæpt/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "（使）适应" },
      { "pos": "v.", "zh": "改编；改写" }
    ]
  },
  {
    "id": "grieve", "word": "grieve", "phonetic": "/ɡriːv/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "使悲痛；悲痛" }
    ]
  },
  {
    "id": "concept", "word": "concept", "phonetic": "/ˈkɒnsept/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "概念，观念，设想" }
    ]
  },
  {
    "id": "fable", "word": "fable", "phonetic": "/ˈfeɪbl/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "寓言；虚构的故事" }
    ]
  },
  {
    "id": "cupboard", "word": "cupboard", "phonetic": "/ˈkʌbəd/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "碗柜，碗碟橱；食橱" }
    ]
  },
  {
    "id": "bark", "word": "bark", "phonetic": "/bɑːk/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "吠叫声" },
      { "pos": "v.", "zh": "吠，叫" }
    ]
  },
  {
    "id": "commission", "word": "commission", "phonetic": "/kəˈmɪʃən/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "委员会；佣金，回扣" },
      { "pos": "v.", "zh": "委托（做某事）" }
    ]
  },
  {
    "id": "oven", "word": "oven", "phonetic": "/ˈʌvən/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "炉，灶；烘箱" }
    ]
  },
  {
    "id": "extensive", "word": "extensive", "phonetic": "/ɪksˈtensɪv/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "广阔的；广泛的" }
    ]
  },
  {
    "id": "grace", "word": "grace", "phonetic": "/ɡreɪs/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "优美，文雅；雅致" }
    ]
  },
  {
    "id": "spray", "word": "spray", "phonetic": "/spreɪ/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "浪花；喷雾" },
      { "pos": "v.", "zh": "喷" }
    ]
  },
  {
    "id": "fantastic", "word": "fantastic", "phonetic": "/fænˈtæstɪk/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "极好的；奇异的，幻想的" }
    ]
  },
  {
    "id": "absent", "word": "absent", "phonetic": "/ˈæbsənt/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "缺席的，不在场的；缺乏的" }
    ]
  },
  {
    "id": "curious", "word": "curious", "phonetic": "/ˈkjʊəriəs/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "好奇的；稀奇古怪的" }
    ]
  },
  {
    "id": "harbor", "word": "harbor", "phonetic": "/ˈhɑːbə/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "海港，港口" },
      { "pos": "v.", "zh": "庇护" }
    ]
  },
  {
    "id": "furnish", "word": "furnish", "phonetic": "/ˈfɜːnɪʃ/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "为…配备家具；提供" }
    ]
  },
  {
    "id": "dust", "word": "dust", "phonetic": "/dʌst/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "灰尘，尘土" },
      { "pos": "v.", "zh": "擦去…的灰尘" }
    ]
  },
  {
    "id": "describe", "word": "describe", "phonetic": "/dɪsˈkraɪb/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "形容；描写，描绘" }
    ]
  },
  {
    "id": "edge", "word": "edge", "phonetic": "/edʒ/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "边缘，边；刀口；优势" }
    ]
  },
  {
    "id": "postpone", "word": "postpone", "phonetic": "/pəʊstˈpəʊn/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "延迟，推迟，延缓" }
    ]
  },
  {
    "id": "special", "word": "special", "phonetic": "/ˈspeʃəl/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "特殊的；专门的" }
    ]
  },
  {
    "id": "tiny", "word": "tiny", "phonetic": "/ˈtaɪni/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "微小的，极小的" }
    ]
  },
  {
    "id": "regular", "word": "regular", "phonetic": "/ˈreɡjʊlə/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "有规律的；定期的；经常的；普通的" }
    ]
  },
  {
    "id": "obey", "word": "obey", "phonetic": "/əˈbeɪ/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "顺从；服从" }
    ]
  },
  {
    "id": "data", "word": "data", "phonetic": "/ˈdeɪtə/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "数据；资料" }
    ]
  },
  {
    "id": "correction", "word": "correction", "phonetic": "/kəˈrekʃən/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "改正，纠正，修改" }
    ]
  },
  {
    "id": "traditional", "word": "traditional", "phonetic": "/trəˈdɪʃənəl/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "传统的，惯例的" }
    ]
  },
  {
    "id": "rack", "word": "rack", "phonetic": "/ræk/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "搁物架；行李架" },
      { "pos": "v.", "zh": "使苦痛，折磨" }
    ]
  },
  {
    "id": "barrel", "word": "barrel", "phonetic": "/ˈbærəl/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "桶；圆筒；枪管" }
    ]
  },
  {
    "id": "fuel", "word": "fuel", "phonetic": "/fjʊəl/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "燃料" },
      { "pos": "v.", "zh": "给…加燃料" }
    ]
  },
  {
    "id": "worldwide", "word": "worldwide", "phonetic": "/ˌwɜːrldˈwaɪd/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "全世界的" },
      { "pos": "adv.", "zh": "在全世界" }
    ]
  },
  {
    "id": "significance", "word": "significance", "phonetic": "/sɪɡˈnɪfɪkəns/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "意义，意味；重要性" }
    ]
  },
  {
    "id": "poem", "word": "poem", "phonetic": "/ˈpəʊɪm/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "诗，韵文，诗体文" }
    ]
  },
  {
    "id": "stripe", "word": "stripe", "phonetic": "/straɪp/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "条纹，条子" }
    ]
  },
  {
    "id": "racism", "word": "racism", "phonetic": "/ˈreɪsɪzəm/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "种族主义，种族歧视" }
    ]
  },
  {
    "id": "basketball", "word": "basketball", "phonetic": "/ˈbɑːskɪtbɔːl/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "篮球；篮球运动" }
    ]
  },
  {
    "id": "gasoline", "word": "gasoline", "phonetic": "/ˈɡæsəliːn/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "（美）汽油" }
    ]
  },
  {
    "id": "accustomed", "word": "accustomed", "phonetic": "/əˈkʌstəmd/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "惯常的；习惯的" }
    ]
  },
  {
    "id": "uneasy", "word": "uneasy", "phonetic": "/ʌnˈiːzi/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "心神不安的，忧虑的" }
    ]
  },
  {
    "id": "boast", "word": "boast", "phonetic": "/bəʊst/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "自夸，吹嘘；（地方）以拥有…而自豪" }
    ]
  },
  {
    "id": "mask", "word": "mask", "phonetic": "/mɑːsk/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "面具；伪装" },
      { "pos": "v.", "zh": "掩饰" }
    ]
  },
  {
    "id": "kettle", "word": "kettle", "phonetic": "/ˈketl/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "水壶，水锅" }
    ]
  },
  {
    "id": "remember", "word": "remember", "phonetic": "/rɪˈmembə/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "记得，想起；记住" }
    ]
  },
  {
    "id": "paper", "word": "paper", "phonetic": "/ˈpeɪpə/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "纸；报纸；论文；试卷；（复数）文件" }
    ]
  },
  {
    "id": "manufacture", "word": "manufacture", "phonetic": "/ˌmænjʊˈfæktʃə/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "制造" },
      { "pos": "n.", "zh": "制造；产品" }
    ]
  },
  {
    "id": "pleasure", "word": "pleasure", "phonetic": "/ˈpleʒə/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "愉快，快乐；乐事" }
    ]
  },
  {
    "id": "countdown", "word": "countdown", "phonetic": "/ˈkaʊntdaʊn/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "倒计时" }
    ]
  },
  {
    "id": "riddle", "word": "riddle", "phonetic": "/ˈrɪdl/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "谜，谜语" }
    ]
  },
  {
    "id": "junk", "word": "junk", "phonetic": "/dʒʌŋk/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "废旧物品，垃圾" }
    ]
  },
  {
    "id": "strategy", "word": "strategy", "phonetic": "/ˈstrætɪdʒi/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "战略；策略" }
    ]
  },
  {
    "id": "raise", "word": "raise", "phonetic": "/reɪz/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "举起；提高；筹集；抚养；提出（问题等）" },
      { "pos": "n.", "zh": "（美）加薪" }
    ]
  },
  {
    "id": "member", "word": "member", "phonetic": "/ˈmembə/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "成员，会员" }
    ]
  },
  {
    "id": "solar", "word": "solar", "phonetic": "/ˈsəʊlə/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "太阳的，日光的" }
    ]
  },
  {
    "id": "ocean", "word": "ocean", "phonetic": "/ˈəʊʃən/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "海洋；洋" }
    ]
  },
  {
    "id": "cop", "word": "cop", "phonetic": "/kɑːp/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "警察" }
    ]
  },
  {
    "id": "halt", "word": "halt", "phonetic": "/hɔːlt/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "停止；立定" },
      { "pos": "n.", "zh": "停住" }
    ]
  },
  {
    "id": "plague", "word": "plague", "phonetic": "/pleɪɡ/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "瘟疫，鼠疫；灾害" },
      { "pos": "v.", "zh": "不断困扰，折磨" }
    ]
  },
  {
    "id": "priest", "word": "priest", "phonetic": "/priːst/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "教士，牧师，神父" }
    ]
  },
  {
    "id": "shape", "word": "shape", "phonetic": "/ʃeɪp/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "形状；（健康等的）状况" },
      { "pos": "v.", "zh": "塑造，使成形" }
    ]
  },
  {
    "id": "their", "word": "their", "phonetic": "/ðeə/", "unit": 11,
    "senses": [
      { "pos": "pron.", "zh": "他（她、它）们的" }
    ]
  },
  {
    "id": "whom", "word": "whom", "phonetic": "/huːm/", "unit": 11,
    "senses": [
      { "pos": "pron.", "zh": "谁（作宾语）" }
    ]
  },
  {
    "id": "ourselves", "word": "ourselves", "phonetic": "/ˌaʊəˈselvz/", "unit": 11,
    "senses": [
      { "pos": "pron.", "zh": "我们自己" }
    ]
  },
  {
    "id": "cottage", "word": "cottage", "phonetic": "/ˈkɒtɪdʒ/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "村舍，小屋" }
    ]
  },
  {
    "id": "former", "word": "former", "phonetic": "/ˈfɔːmə/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "以前的，前任的" },
      { "pos": "n.", "zh": "（两者中的）前者" }
    ]
  },
  {
    "id": "cheese", "word": "cheese", "phonetic": "/tʃiːz/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "乳酪，干酪" }
    ]
  },
  {
    "id": "fourteen", "word": "fourteen", "phonetic": "/ˌfɔːˈtiːn/", "unit": 11,
    "senses": [
      { "pos": "num.", "zh": "十四，十四个" }
    ]
  },
  {
    "id": "layer", "word": "layer", "phonetic": "/ˈleɪə/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "层，层次；铺设者" }
    ]
  },
  {
    "id": "actually", "word": "actually", "phonetic": "/ˈæktʃuəli/", "unit": 11,
    "senses": [
      { "pos": "adv.", "zh": "实际上；竟然" }
    ]
  },
  {
    "id": "discourage", "word": "discourage", "phonetic": "/dɪsˈkʌrɪdʒ/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "使泄气，使灰心" }
    ]
  },
  {
    "id": "individual", "word": "individual", "phonetic": "/ˌɪndɪˈvɪdjuəl/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "个别的；个人的；独特的" },
      { "pos": "n.", "zh": "个人，个体" }
    ]
  },
  {
    "id": "racial", "word": "racial", "phonetic": "/ˈreɪʃəl/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "种族的，人种的" }
    ]
  },
  {
    "id": "chair", "word": "chair", "phonetic": "/tʃeə/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "椅子；主席" }
    ]
  },
  {
    "id": "screen", "word": "screen", "phonetic": "/skriːn/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "屏幕；屏风" },
      { "pos": "v.", "zh": "筛查，筛选；遮蔽；放映" }
    ]
  },
  {
    "id": "subsequent", "word": "subsequent", "phonetic": "/ˈsʌbsɪkwənt/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "随后的，后来的" }
    ]
  },
  {
    "id": "image", "word": "image", "phonetic": "/ˈɪmɪdʒ/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "形象；图像，影像" }
    ]
  },
  {
    "id": "activity", "word": "activity", "phonetic": "/ækˈtɪvɪti/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "活动；活力；行动" }
    ]
  },
  {
    "id": "climb", "word": "climb", "phonetic": "/klaɪm/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "攀登，爬" }
    ]
  },
  {
    "id": "saint", "word": "saint", "phonetic": "/seɪnt/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "圣徒，圣人" }
    ]
  },
  {
    "id": "proportional", "word": "proportional", "phonetic": "/prəˈpɔːʃənl/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "成比例的，相称的" }
    ]
  },
  {
    "id": "pray", "word": "pray", "phonetic": "/preɪ/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "祈祷；恳求" }
    ]
  },
  {
    "id": "intensity", "word": "intensity", "phonetic": "/ɪnˈtensɪti/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "强烈，剧烈；强度" }
    ]
  },
  {
    "id": "sole", "word": "sole", "phonetic": "/səʊl/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "单独的，唯一的" },
      { "pos": "n.", "zh": "脚底，鞋底，袜底" }
    ]
  },
  {
    "id": "hedge", "word": "hedge", "phonetic": "/hedʒ/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "篱笆，树篱；障碍物" }
    ]
  },
  {
    "id": "commonplace", "word": "commonplace", "phonetic": "/ˈkɑːmənpleɪs/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "平凡的，普遍的" },
      { "pos": "n.", "zh": "平常的事" }
    ]
  },
  {
    "id": "loosen", "word": "loosen", "phonetic": "/ˈluːsn/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "解开；使松弛" }
    ]
  },
  {
    "id": "maiden", "word": "maiden", "phonetic": "/ˈmeɪdn/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "少女，未婚女子" },
      { "pos": "adj.", "zh": "首次的" }
    ]
  },
  {
    "id": "tea", "word": "tea", "phonetic": "/tiː/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "茶；茶叶；茶树" }
    ]
  },
  {
    "id": "ill", "word": "ill", "phonetic": "/ɪl/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "有病的；坏的" },
      { "pos": "adv.", "zh": "坏" }
    ]
  },
  {
    "id": "location", "word": "location", "phonetic": "/ləʊˈkeɪʃən/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "位置，场所" }
    ]
  },
  {
    "id": "versus", "word": "versus", "phonetic": "/ˈvɜːrsəs/", "unit": 11,
    "senses": [
      { "pos": "prep.", "zh": "（比赛、诉讼中）对，对抗；与…相比" }
    ]
  },
  {
    "id": "agriculture", "word": "agriculture", "phonetic": "/ˈæɡrɪkʌltʃə/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "农业，农艺；农学" }
    ]
  },
  {
    "id": "reproduce", "word": "reproduce", "phonetic": "/ˌriːprəˈdjuːs/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "繁殖，生殖；复制" }
    ]
  },
  {
    "id": "knee", "word": "knee", "phonetic": "/niː/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "膝，膝盖，膝关节" }
    ]
  },
  {
    "id": "car", "word": "car", "phonetic": "/kɑː/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "汽车，小汽车，轿车" }
    ]
  },
  {
    "id": "senior", "word": "senior", "phonetic": "/ˈsiːnjə/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "地位较高的；年长的；（大学）四年级的" },
      { "pos": "n.", "zh": "上级；年长者；（大学）四年级学生" }
    ]
  },
  {
    "id": "wary", "word": "wary", "phonetic": "/ˈweri/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "小心的，谨慎的，提防的" }
    ]
  },
  {
    "id": "suspicion", "word": "suspicion", "phonetic": "/səsˈpɪʃən/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "怀疑，疑心，猜疑" }
    ]
  },
  {
    "id": "donkey", "word": "donkey", "phonetic": "/ˈdɒŋki/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "驴；笨蛋" }
    ]
  },
  {
    "id": "soldier", "word": "soldier", "phonetic": "/ˈsəʊldʒə/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "（陆军）士兵，军人" }
    ]
  },
  {
    "id": "wide", "word": "wide", "phonetic": "/waɪd/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "宽的，宽阔的；广泛的" },
      { "pos": "adv.", "zh": "充分地，张得很大地" }
    ]
  },
  {
    "id": "breakdown", "word": "breakdown", "phonetic": "/ˈbreɪkdaʊn/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "故障；崩溃；分类" }
    ]
  },
  {
    "id": "surface", "word": "surface", "phonetic": "/ˈsɜːfɪs/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "地面，表面；外表" }
    ]
  },
  {
    "id": "waste", "word": "waste", "phonetic": "/weɪst/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "浪费" },
      { "pos": "n.", "zh": "浪费；废物，垃圾" },
      { "pos": "adj.", "zh": "废弃的" }
    ]
  },
  {
    "id": "crash", "word": "crash", "phonetic": "/kræʃ/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "碰撞，坠落" },
      { "pos": "n.", "zh": "碰撞" }
    ]
  },
  {
    "id": "mark", "word": "mark", "phonetic": "/mɑːk/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "记号；痕迹，斑点；分数" },
      { "pos": "v.", "zh": "做标记；标志着；给…打分" }
    ]
  },
  {
    "id": "bottle", "word": "bottle", "phonetic": "/ˈbɒtl/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "瓶，酒瓶；一瓶" }
    ]
  },
  {
    "id": "June", "word": "June", "phonetic": "/dʒuːn/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "六月" }
    ]
  },
  {
    "id": "suspense", "word": "suspense", "phonetic": "/səˈspens/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "悬念；焦虑，担心" }
    ]
  },
  {
    "id": "substantial", "word": "substantial", "phonetic": "/səbˈstænʃəl/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "大量的，可观的；重大的；坚固的" }
    ]
  },
  {
    "id": "worthy", "word": "worthy", "phonetic": "/ˈwɜːði/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "有价值的；值得的" }
    ]
  },
  {
    "id": "deem", "word": "deem", "phonetic": "/diːm/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "认为，视为" }
    ]
  },
  {
    "id": "cart", "word": "cart", "phonetic": "/kɑːt/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "手推车；（运货的）马车" }
    ]
  },
  {
    "id": "coupon", "word": "coupon", "phonetic": "/ˈkuːpɑːn/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "优惠券，配给券" }
    ]
  },
  {
    "id": "visit", "word": "visit", "phonetic": "/ˈvɪzɪt/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "访问，参观" },
      { "pos": "n.", "zh": "访问，参观" }
    ]
  },
  {
    "id": "rid", "word": "rid", "phonetic": "/rɪd/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "使摆脱，使去掉" }
    ]
  },
  {
    "id": "lock", "word": "lock", "phonetic": "/lɒk/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "锁" },
      { "pos": "v.", "zh": "锁上，锁住" }
    ]
  },
  {
    "id": "supervise", "word": "supervise", "phonetic": "/ˈsuːpərvaɪz/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "监督，管理，指导" }
    ]
  },
  {
    "id": "remain", "word": "remain", "phonetic": "/rɪˈmeɪn/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "剩下，余留；保持" }
    ]
  },
  {
    "id": "immigrant", "word": "immigrant", "phonetic": "/ˈɪmɪɡrənt/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "移民" },
      { "pos": "adj.", "zh": "移民的" }
    ]
  },
  {
    "id": "jewel", "word": "jewel", "phonetic": "/ˈdʒuːəl/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "宝石；宝石饰物" }
    ]
  },
  {
    "id": "relay", "word": "relay", "phonetic": "/ˈriːleɪ/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "接力赛；中继设备" },
      { "pos": "v.", "zh": "转达；转播" }
    ]
  },
  {
    "id": "heading", "word": "heading", "phonetic": "/ˈhedɪŋ/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "标题，题词，题名" }
    ]
  },
  {
    "id": "overall", "word": "overall", "phonetic": "/ˈəʊvərɔːl/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "全面的，总的" },
      { "pos": "adv.", "zh": "总的来说" },
      { "pos": "n.", "zh": "（复数）工装裤" }
    ]
  },
  {
    "id": "verb", "word": "verb", "phonetic": "/vɜːb/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "动词" }
    ]
  },
  {
    "id": "dialect", "word": "dialect", "phonetic": "/ˈdaɪəlekt/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "方言，土语，地方话" }
    ]
  },
  {
    "id": "circumstance", "word": "circumstance", "phonetic": "/ˈsɜːkəmstəns/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "情况，条件；境遇" }
    ]
  },
  {
    "id": "resume", "word": "resume", "phonetic": "v. /rɪˈzjuːm/；n. /ˈrezjumeɪ/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "重新开始，恢复" },
      { "pos": "n.", "zh": "简历，履历" }
    ]
  },
  {
    "id": "nude", "word": "nude", "phonetic": "/nuːd/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "裸体的" },
      { "pos": "n.", "zh": "裸体画" }
    ]
  },
  {
    "id": "distant", "word": "distant", "phonetic": "/ˈdɪstənt/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "在远处的，疏远的" }
    ]
  },
  {
    "id": "nearly", "word": "nearly", "phonetic": "/ˈnɪəli/", "unit": 11,
    "senses": [
      { "pos": "adv.", "zh": "几乎，差不多（同 almost）" }
    ]
  },
  {
    "id": "butcher", "word": "butcher", "phonetic": "/ˈbʊtʃə/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "屠夫；屠杀者" }
    ]
  },
  {
    "id": "horsepower", "word": "horsepower", "phonetic": "/ˈhɔːsˌpaʊə/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "马力" }
    ]
  },
  {
    "id": "arise", "word": "arise", "phonetic": "/əˈraɪz/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "出现；由…引起" }
    ]
  },
  {
    "id": "initial", "word": "initial", "phonetic": "/ɪˈnɪʃəl/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "最初的，开始的" },
      { "pos": "n.", "zh": "（姓名的）首字母" }
    ]
  },
  {
    "id": "million", "word": "million", "phonetic": "/ˈmɪljən/", "unit": 11,
    "senses": [
      { "pos": "num.", "zh": "百万" },
      { "pos": "n.", "zh": "许多" }
    ]
  },
  {
    "id": "initiate", "word": "initiate", "phonetic": "/ɪˈnɪʃieɪt/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "开始，发起；使入门" }
    ]
  },
  {
    "id": "consultant", "word": "consultant", "phonetic": "/kənˈsʌltənt/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "顾问" }
    ]
  },
  {
    "id": "wage", "word": "wage", "phonetic": "/weɪdʒ/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "工资，报酬" },
      { "pos": "v.", "zh": "开展（运动），发动（战争）" }
    ]
  },
  {
    "id": "bamboo", "word": "bamboo", "phonetic": "/ˌbæmˈbuː/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "竹子" }
    ]
  },
  {
    "id": "theirs", "word": "theirs", "phonetic": "/ðeəz/", "unit": 11,
    "senses": [
      { "pos": "pron.", "zh": "他（她）们的东西" }
    ]
  },
  {
    "id": "sharp", "word": "sharp", "phonetic": "/ʃɑːp/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "锋利的；敏锐的；急剧的；清晰的" },
      { "pos": "adv.", "zh": "（时刻）正，准" }
    ]
  },
  {
    "id": "resist", "word": "resist", "phonetic": "/rɪˈzɪst/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "抵抗，抵制" }
    ]
  },
  {
    "id": "broadcast", "word": "broadcast", "phonetic": "/ˈbrɔːdkɑːst/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "广播；播放" },
      { "pos": "n.", "zh": "广播节目" }
    ]
  },
  {
    "id": "kindergarten", "word": "kindergarten", "phonetic": "/ˈkɪndərɡɑːrtn/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "幼儿园" }
    ]
  },
  {
    "id": "breakfast", "word": "breakfast", "phonetic": "/ˈbrekfəst/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "早饭，早餐" }
    ]
  },
  {
    "id": "lass", "word": "lass", "phonetic": "/læs/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "少女，小姑娘" }
    ]
  },
  {
    "id": "fine", "word": "fine", "phonetic": "/faɪn/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "美好的；健康的；晴朗的；纤细的" },
      { "pos": "n.", "zh": "罚款" },
      { "pos": "v.", "zh": "处…以罚款" }
    ]
  },
  {
    "id": "among", "word": "among", "phonetic": "/əˈmʌŋ/", "unit": 11,
    "senses": [
      { "pos": "prep.", "zh": "在（三者或更多）之中" }
    ]
  },
  {
    "id": "only", "word": "only", "phonetic": "/ˈəʊnli/", "unit": 11,
    "senses": [
      { "pos": "adv.", "zh": "只，仅仅" },
      { "pos": "adj.", "zh": "唯一的" }
    ]
  },
  {
    "id": "passenger", "word": "passenger", "phonetic": "/ˈpæsɪndʒə/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "乘客，旅客，过路人" }
    ]
  },
  {
    "id": "sister", "word": "sister", "phonetic": "/ˈsɪstə/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "姐妹，姐，妹" }
    ]
  },
  {
    "id": "funny", "word": "funny", "phonetic": "/ˈfʌni/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "好笑的，有趣的；古怪的；滑稽的" }
    ]
  },
  {
    "id": "course", "word": "course", "phonetic": "/kɔːs/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "课程；过程；一道菜" }
    ]
  },
  {
    "id": "cry", "word": "cry", "phonetic": "/kraɪ/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "哭，哭泣；叫喊" },
      { "pos": "n.", "zh": "叫喊（声）；哭" }
    ]
  },
  {
    "id": "ice cream", "word": "ice cream", "phonetic": "/ˈaɪs kriːm/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "冰淇淋" }
    ]
  },
  {
    "id": "proficiency", "word": "proficiency", "phonetic": "/prəˈfɪʃnsi/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "熟练，精通" }
    ]
  },
  {
    "id": "natural", "word": "natural", "phonetic": "/ˈnætʃərəl/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "自然的，天然的；正常的；天生的" }
    ]
  },
  {
    "id": "successor", "word": "successor", "phonetic": "/səkˈsesər/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "继任者，接替的人或事物" }
    ]
  },
  {
    "id": "joy", "word": "joy", "phonetic": "/dʒɔɪ/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "欢乐，喜悦；乐事" }
    ]
  },
  {
    "id": "vulnerable", "word": "vulnerable", "phonetic": "/ˈvʌlnərəbl/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "脆弱的，易受伤害的" }
    ]
  },
  {
    "id": "mend", "word": "mend", "phonetic": "/mend/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "修理，修补，缝补" }
    ]
  },
  {
    "id": "telecommunications", "word": "telecommunications", "phonetic": "/ˌtelikəˌmjuːnɪˈkeɪʃnz/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "电信，通信技术" }
    ]
  },
  {
    "id": "pure", "word": "pure", "phonetic": "/pjʊə/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "纯粹的；纯洁的" }
    ]
  },
  {
    "id": "click", "word": "click", "phonetic": "/klɪk/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "点击（鼠标）；发出咔嗒声" },
      { "pos": "n.", "zh": "点击；咔嗒声" }
    ]
  },
  {
    "id": "scissors", "word": "scissors", "phonetic": "/ˈsɪzəz/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "剪刀，剪子" }
    ]
  },
  {
    "id": "preparation", "word": "preparation", "phonetic": "/ˌprepəˈreɪʃən/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "准备，预备；制备" }
    ]
  },
  {
    "id": "trolley", "word": "trolley", "phonetic": "/ˈtrɑːli/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "手推车；（美）有轨电车" }
    ]
  },
  {
    "id": "season", "word": "season", "phonetic": "/ˈsiːzn/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "季，季节，时节" }
    ]
  },
  {
    "id": "lately", "word": "lately", "phonetic": "/ˈleɪtli/", "unit": 11,
    "senses": [
      { "pos": "adv.", "zh": "最近，不久前" }
    ]
  },
  {
    "id": "kiss", "word": "kiss", "phonetic": "/kɪs/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "吻；接吻" },
      { "pos": "n.", "zh": "吻" }
    ]
  },
  {
    "id": "stuffy", "word": "stuffy", "phonetic": "/ˈstʌfi/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "（空气）不新鲜的，闷热的；古板的" }
    ]
  },
  {
    "id": "dentist", "word": "dentist", "phonetic": "/ˈdentɪst/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "牙科医生" }
    ]
  },
  {
    "id": "climate", "word": "climate", "phonetic": "/ˈklaɪmɪt/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "气候；风土，地带" }
    ]
  },
  {
    "id": "ridiculous", "word": "ridiculous", "phonetic": "/rɪˈdɪkjʊləs/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "荒谬的，可笑的" }
    ]
  },
  {
    "id": "administration", "word": "administration", "phonetic": "/ədmɪnɪsˈtreɪʃən/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "管理，行政；管理部门；（美国总统领导的）政府" }
    ]
  },
  {
    "id": "dam", "word": "dam", "phonetic": "/dæm/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "水坝，水堤；障碍物" }
    ]
  },
  {
    "id": "X-ray", "word": "X-ray", "phonetic": "/ˈeksreɪ/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "X 射线，X 光" }
    ]
  },
  {
    "id": "employ", "word": "employ", "phonetic": "/ɪmˈplɔɪ/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "雇用；用；使忙于" }
    ]
  },
  {
    "id": "drive", "word": "drive", "phonetic": "/draɪv/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "驾驶；开车送；驱使，迫使" },
      { "pos": "n.", "zh": "驱车旅行；动力，干劲" }
    ]
  },
  {
    "id": "buck", "word": "buck", "phonetic": "/bʌk/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "（美）一美元；雄鹿" }
    ]
  },
  {
    "id": "hundred", "word": "hundred", "phonetic": "/ˈhʌndrəd/", "unit": 11,
    "senses": [
      { "pos": "num.", "zh": "百，百个" },
      { "pos": "n.", "zh": "许多" }
    ]
  },
  {
    "id": "blond", "word": "blond", "phonetic": "/blɑːnd/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "（头发）金黄色的" },
      { "pos": "n.", "zh": "金发的人" }
    ]
  },
  {
    "id": "zone", "word": "zone", "phonetic": "/zəʊn/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "地区，区域，范围" }
    ]
  },
  {
    "id": "loyal", "word": "loyal", "phonetic": "/ˈlɔɪəl/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "忠诚的，忠心的" }
    ]
  },
  {
    "id": "tear", "word": "tear", "phonetic": "v. /teə/；n. /tɪə/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "撕开，撕裂" },
      { "pos": "n.", "zh": "眼泪，泪珠" }
    ]
  },
  {
    "id": "idealistic", "word": "idealistic", "phonetic": "/ˌaɪdiəˈlɪstɪk/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "理想主义的" }
    ]
  },
  {
    "id": "youngster", "word": "youngster", "phonetic": "/ˈjʌŋstər/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "年轻人，少年，孩子" }
    ]
  },
  {
    "id": "power", "word": "power", "phonetic": "/ˈpaʊə/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "力量；权力；能力；电力" }
    ]
  },
  {
    "id": "excellent", "word": "excellent", "phonetic": "/ˈeksələnt/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "优秀的，杰出的" }
    ]
  },
  {
    "id": "orderly", "word": "orderly", "phonetic": "/ˈɔːdəli/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "整洁的；有秩序的" }
    ]
  },
  {
    "id": "proceedings", "word": "proceedings", "phonetic": "/prəˈsiːdɪŋz/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "诉讼（程序）；会议记录" }
    ]
  },
  {
    "id": "certain", "word": "certain", "phonetic": "/ˈsɜːtən/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "确信的，肯定的；某，某个" }
    ]
  },
  {
    "id": "blur", "word": "blur", "phonetic": "/blɜːr/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "使模糊" },
      { "pos": "n.", "zh": "模糊不清的东西" }
    ]
  },
  {
    "id": "disease", "word": "disease", "phonetic": "/dɪˈziːz/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "病，疾病；病害" }
    ]
  },
  {
    "id": "smash", "word": "smash", "phonetic": "/smæʃ/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "打碎，粉碎；猛撞" },
      { "pos": "n.", "zh": "破碎（声）" }
    ]
  },
  {
    "id": "chip", "word": "chip", "phonetic": "/tʃɪp/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "芯片；薯片；碎片" }
    ]
  },
  {
    "id": "voluntary", "word": "voluntary", "phonetic": "/ˈvɒləntəri/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "自愿的，志愿的" }
    ]
  },
  {
    "id": "real", "word": "real", "phonetic": "/ˈriːəl/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "真的；现实的" }
    ]
  },
  {
    "id": "stare", "word": "stare", "phonetic": "/steə/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "盯着看" },
      { "pos": "n.", "zh": "凝视，盯" }
    ]
  },
  {
    "id": "pastime", "word": "pastime", "phonetic": "/ˈpɑːstaɪm/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "消遣，业余爱好" }
    ]
  },
  {
    "id": "fifty", "word": "fifty", "phonetic": "/ˈfɪfti/", "unit": 11,
    "senses": [
      { "pos": "num.", "zh": "五十，五十个" }
    ]
  },
  {
    "id": "install", "word": "install", "phonetic": "/ɪnˈstɔːl/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "安装，设置" }
    ]
  },
  {
    "id": "furnace", "word": "furnace", "phonetic": "/ˈfɜːnɪs/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "炉子，熔炉；鼓风炉" }
    ]
  },
  {
    "id": "utter", "word": "utter", "phonetic": "/ˈʌtə/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "发出，说，讲" },
      { "pos": "adj.", "zh": "完全的，彻底的" }
    ]
  },
  {
    "id": "outlet", "word": "outlet", "phonetic": "/ˈaʊtlet/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "出口；（情感的）发泄途径；专卖店，经销店；电源插座" }
    ]
  },
  {
    "id": "preference", "word": "preference", "phonetic": "/ˈprefərəns/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "偏爱，优先（权）" }
    ]
  },
  {
    "id": "pull", "word": "pull", "phonetic": "/pʊl/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "拉，拖" },
      { "pos": "n.", "zh": "拉，拉力" }
    ]
  },
  {
    "id": "come", "word": "come", "phonetic": "/kʌm/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "来，来到；出现" }
    ]
  },
  {
    "id": "embarrass", "word": "embarrass", "phonetic": "/ɪmˈbærəs/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "使窘迫，使为难" }
    ]
  },
  {
    "id": "accordance", "word": "accordance", "phonetic": "/əˈkɔːdəns/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "一致，符合（in … with 表示“按照”）" }
    ]
  },
  {
    "id": "no", "word": "no", "phonetic": "/nəʊ/", "unit": 11,
    "senses": [
      { "pos": "adv.", "zh": "不；并不" },
      { "pos": "adj.", "zh": "没有" }
    ]
  },
  {
    "id": "confine", "word": "confine", "phonetic": "/kənˈfaɪn/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "限制；禁闭" }
    ]
  },
  {
    "id": "size", "word": "size", "phonetic": "/saɪz/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "大小；体积；尺码" }
    ]
  },
  {
    "id": "bond", "word": "bond", "phonetic": "/bɒnd/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "纽带，联系；债券" }
    ]
  },
  {
    "id": "goal", "word": "goal", "phonetic": "/ɡəʊl/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "目标，目的；球门；进球得分" }
    ]
  },
  {
    "id": "hair", "word": "hair", "phonetic": "/heə/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "头发，毛发；毛" }
    ]
  },
  {
    "id": "lick", "word": "lick", "phonetic": "/lɪk/", "unit": 11,
    "senses": [
      { "pos": "v.", "zh": "舔；舔吃" }
    ]
  },
  {
    "id": "stock", "word": "stock", "phonetic": "/stɒk/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "库存，存货；股票，股份" },
      { "pos": "v.", "zh": "储备，备有" }
    ]
  },
  {
    "id": "financial", "word": "financial", "phonetic": "/faɪˈnænʃəl/", "unit": 11,
    "senses": [
      { "pos": "adj.", "zh": "财政的，金融的" }
    ]
  },
  {
    "id": "broker", "word": "broker", "phonetic": "/ˈbroʊkər/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "经纪人，中间人" }
    ]
  },
  {
    "id": "hail", "word": "hail", "phonetic": "/heɪl/", "unit": 11,
    "senses": [
      { "pos": "n.", "zh": "冰雹" },
      { "pos": "v.", "zh": "赞扬；招呼；下冰雹" }
    ]
  },
  // ==================== List 12 ====================
  {
    "id": "interfere", "word": "interfere", "phonetic": "/ˌɪntəˈfɪə/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "干涉，干预；妨碍" }
    ]
  },
  {
    "id": "expense", "word": "expense", "phonetic": "/ɪkˈspens/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "花费，消费；费用" }
    ]
  },
  {
    "id": "desert", "word": "desert", "phonetic": "n. /ˈdezət/；v. /dɪˈzɜːt/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "沙漠" },
      { "pos": "v.", "zh": "离弃；擅离" }
    ]
  },
  {
    "id": "glimpse", "word": "glimpse", "phonetic": "/ɡlɪmps/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "瞥见" },
      { "pos": "n.", "zh": "一瞥，一看" }
    ]
  },
  {
    "id": "television", "word": "television", "phonetic": "/ˈtelɪvɪʒən/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "电视；电视机" }
    ]
  },
  {
    "id": "greet", "word": "greet", "phonetic": "/ɡriːt/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "问候，招呼；反应" }
    ]
  },
  {
    "id": "opt", "word": "opt", "phonetic": "/ɑːpt/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "选择" }
    ]
  },
  {
    "id": "pile", "word": "pile", "phonetic": "/paɪl/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "堆" },
      { "pos": "v.", "zh": "堆叠，累积" }
    ]
  },
  {
    "id": "catch", "word": "catch", "phonetic": "/kætʃ/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "抓住，接住；赶上（车等）；染上（疾病）；听清，领会" },
      { "pos": "n.", "zh": "抓，接" }
    ]
  },
  {
    "id": "proportion", "word": "proportion", "phonetic": "/prəˈpɔːʃən/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "比，比率，部分" }
    ]
  },
  {
    "id": "defend", "word": "defend", "phonetic": "/dɪˈfend/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "保卫，防守" }
    ]
  },
  {
    "id": "aloud", "word": "aloud", "phonetic": "/əˈlaʊd/", "unit": 12,
    "senses": [
      { "pos": "adv.", "zh": "出声地，大声地" }
    ]
  },
  {
    "id": "student", "word": "student", "phonetic": "/ˈstjuːdənt/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "学生；研究生，学者" }
    ]
  },
  {
    "id": "block", "word": "block", "phonetic": "/blɒk/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "街区；大块；障碍物" },
      { "pos": "v.", "zh": "堵塞，阻挡" }
    ]
  },
  {
    "id": "curiosity", "word": "curiosity", "phonetic": "/ˌkjʊərɪˈɒsɪti/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "好奇，好奇心；珍品" }
    ]
  },
  {
    "id": "league", "word": "league", "phonetic": "/liːɡ/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "同盟，联盟；联合会" }
    ]
  },
  {
    "id": "advanced", "word": "advanced", "phonetic": "/ədˈvɑːnst/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "先进的；高级的" }
    ]
  },
  {
    "id": "dilemma", "word": "dilemma", "phonetic": "/dɪˈlemə/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "（进退两难的）困境" }
    ]
  },
  {
    "id": "second-hand", "word": "second-hand", "phonetic": "/ˌsekənd ˈhænd/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "二手的，用过的；间接的" },
      { "pos": "adv.", "zh": "间接地" }
    ]
  },
  {
    "id": "apple", "word": "apple", "phonetic": "/ˈæpl/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "苹果，苹果树" }
    ]
  },
  {
    "id": "chase", "word": "chase", "phonetic": "/tʃeɪs/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "追逐，追赶；追求" },
      { "pos": "n.", "zh": "追逐，追赶" }
    ]
  },
  {
    "id": "standpoint", "word": "standpoint", "phonetic": "/ˈstændpɔɪnt/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "立场，观点" }
    ]
  },
  {
    "id": "bearing", "word": "bearing", "phonetic": "/ˈberɪŋ/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "关系，影响；举止；轴承" }
    ]
  },
  {
    "id": "whisky", "word": "whisky", "phonetic": "/ˈwɪski/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "威士忌酒" }
    ]
  },
  {
    "id": "copyright", "word": "copyright", "phonetic": "/ˈkɑːpiraɪt/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "版权，著作权" }
    ]
  },
  {
    "id": "palace", "word": "palace", "phonetic": "/ˈpælɪs/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "宫，宫殿" }
    ]
  },
  {
    "id": "balcony", "word": "balcony", "phonetic": "/ˈbælkəni/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "阳台；（剧院的）楼座" }
    ]
  },
  {
    "id": "cashier", "word": "cashier", "phonetic": "/kæˈʃɪr/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "收银员，出纳" }
    ]
  },
  {
    "id": "exhibition", "word": "exhibition", "phonetic": "/ˌeksɪˈbɪʃən/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "展览，陈列；展览会" }
    ]
  },
  {
    "id": "straightforward", "word": "straightforward", "phonetic": "/ˌstreɪtˈfɔːrwərd/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "简单的，易懂的；坦率的" }
    ]
  },
  {
    "id": "separate", "word": "separate", "phonetic": "adj. /ˈseprət/；v. /ˈsepəreɪt/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "分离的；个别的" },
      { "pos": "v.", "zh": "使分开；区分" }
    ]
  },
  {
    "id": "soul", "word": "soul", "phonetic": "/səʊl/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "灵魂；精神；人" }
    ]
  },
  {
    "id": "problem", "word": "problem", "phonetic": "/ˈprɒbləm/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "问题，难题；（数理）习题" }
    ]
  },
  {
    "id": "pearl", "word": "pearl", "phonetic": "/pɜːl/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "珍珠；珍珠母" }
    ]
  },
  {
    "id": "bully", "word": "bully", "phonetic": "/ˈbʊli/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "欺负，霸凌" },
      { "pos": "n.", "zh": "欺凌弱小者" }
    ]
  },
  {
    "id": "target", "word": "target", "phonetic": "/ˈtɑːɡɪt/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "目标；靶子" },
      { "pos": "v.", "zh": "把…作为目标" }
    ]
  },
  {
    "id": "forward", "word": "forward", "phonetic": "/ˈfɔːwəd/", "unit": 12,
    "senses": [
      { "pos": "adv.", "zh": "向前；今后" },
      { "pos": "adj.", "zh": "向前的；前部的" },
      { "pos": "v.", "zh": "转交，转寄" }
    ]
  },
  {
    "id": "diagram", "word": "diagram", "phonetic": "/ˈdaɪəɡræm/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "图解，图表，简图" }
    ]
  },
  {
    "id": "corresponding", "word": "corresponding", "phonetic": "/ˌkɒrɪsˈpɒndɪŋ/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "相应的；符合的" }
    ]
  },
  {
    "id": "frequent", "word": "frequent", "phonetic": "/ˈfriːkwənt/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "时常发生的；经常的" }
    ]
  },
  {
    "id": "home", "word": "home", "phonetic": "/həʊm/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "家；家乡" },
      { "pos": "adv.", "zh": "在家，回家" },
      { "pos": "adj.", "zh": "家庭的；国内的" }
    ]
  },
  {
    "id": "rail", "word": "rail", "phonetic": "/reɪl/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "横条，横杆；铁轨" }
    ]
  },
  {
    "id": "boundary", "word": "boundary", "phonetic": "/ˈbaʊndəri/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "分界线，边界" }
    ]
  },
  {
    "id": "vinegar", "word": "vinegar", "phonetic": "/ˈvɪnɪɡə/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "醋" }
    ]
  },
  {
    "id": "wild", "word": "wild", "phonetic": "/waɪld/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "野生的；野蛮的" }
    ]
  },
  {
    "id": "settle", "word": "settle", "phonetic": "/ˈsetl/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "安排；安放；调停；解决；定居" }
    ]
  },
  {
    "id": "response", "word": "response", "phonetic": "/rɪsˈpɒns/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "作答，回答；响应" }
    ]
  },
  {
    "id": "excuse", "word": "excuse", "phonetic": "v. /ɪkˈskjuːz/；n. /ɪkˈskjuːs/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "原谅；免除" },
      { "pos": "n.", "zh": "借口" }
    ]
  },
  {
    "id": "whereas", "word": "whereas", "phonetic": "/ˌwerˈæz/", "unit": 12,
    "senses": [
      { "pos": "conj.", "zh": "然而，而；鉴于" }
    ]
  },
  {
    "id": "dock", "word": "dock", "phonetic": "/dɒk/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "码头；船坞" },
      { "pos": "v.", "zh": "（使）靠码头" }
    ]
  },
  {
    "id": "trial", "word": "trial", "phonetic": "/ˈtraɪəl/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "审判；试验，试用" }
    ]
  },
  {
    "id": "teller", "word": "teller", "phonetic": "/ˈtelər/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "（银行的）出纳员；讲述者" }
    ]
  },
  {
    "id": "penalize", "word": "penalize", "phonetic": "/ˈpiːnəlaɪz/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "处罚；使处于不利地位" }
    ]
  },
  {
    "id": "drip", "word": "drip", "phonetic": "/drɪp/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "滴下；漏水" },
      { "pos": "n.", "zh": "水滴" }
    ]
  },
  {
    "id": "violin", "word": "violin", "phonetic": "/ˌvaɪəˈlɪn/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "小提琴" }
    ]
  },
  {
    "id": "ordinary", "word": "ordinary", "phonetic": "/ˈɔːdɪnəri/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "平常的；平凡的" }
    ]
  },
  {
    "id": "overcoat", "word": "overcoat", "phonetic": "/ˈəʊvəkəʊt/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "外衣，大衣" }
    ]
  },
  {
    "id": "contrary", "word": "contrary", "phonetic": "/ˈkɒntrəri/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "相反的" },
      { "pos": "n.", "zh": "相反" }
    ]
  },
  {
    "id": "performance", "word": "performance", "phonetic": "/pəˈfɔːməns/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "表演，演出；表现，业绩；（机器的）性能" }
    ]
  },
  {
    "id": "late", "word": "late", "phonetic": "/leɪt/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "迟的，晚的；晚期的；已故的" },
      { "pos": "adv.", "zh": "迟，晚" }
    ]
  },
  {
    "id": "torture", "word": "torture", "phonetic": "/ˈtɔːtʃə/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "酷刑；折磨" },
      { "pos": "v.", "zh": "拷打；折磨" }
    ]
  },
  {
    "id": "outcome", "word": "outcome", "phonetic": "/ˈaʊtkʌm/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "结果，后果，成果" }
    ]
  },
  {
    "id": "during", "word": "during", "phonetic": "/ˈdjʊərɪŋ/", "unit": 12,
    "senses": [
      { "pos": "prep.", "zh": "在…期间" }
    ]
  },
  {
    "id": "property", "word": "property", "phonetic": "/ˈprɒpəti/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "财产，资产；性质" }
    ]
  },
  {
    "id": "privacy", "word": "privacy", "phonetic": "/ˈpraɪvəsi/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "隐私，私生活；清静" }
    ]
  },
  {
    "id": "marital", "word": "marital", "phonetic": "/ˈmærɪtl/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "婚姻的" }
    ]
  },
  {
    "id": "above", "word": "above", "phonetic": "/əˈbʌv/", "unit": 12,
    "senses": [
      { "pos": "prep.", "zh": "在…上面；高于，超过" },
      { "pos": "adv.", "zh": "在上面；上文" }
    ]
  },
  {
    "id": "canteen", "word": "canteen", "phonetic": "/kænˈtiːn/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "（工厂、学校等的）食堂" }
    ]
  },
  {
    "id": "big", "word": "big", "phonetic": "/bɪɡ/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "大的，巨大的（3 个字母）" }
    ]
  },
  {
    "id": "provision", "word": "provision", "phonetic": "/prəˈvɪʒən/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "供应，提供；（法律、协议等的）规定；（复数）给养，粮食" }
    ]
  },
  {
    "id": "round", "word": "round", "phonetic": "/raʊnd/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "圆的" },
      { "pos": "n.", "zh": "一轮；（比赛的）回合；一圈" },
      { "pos": "prep.", "zh": "围绕" },
      { "pos": "adv.", "zh": "环绕地；转过来" }
    ]
  },
  {
    "id": "knot", "word": "knot", "phonetic": "/nɒt/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "（绳的）结，（树的）节" }
    ]
  },
  {
    "id": "count", "word": "count", "phonetic": "/kaʊnt/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "计算，数；算在内；有重要意义" },
      { "pos": "n.", "zh": "计数，总数" }
    ]
  },
  {
    "id": "awesome", "word": "awesome", "phonetic": "/ˈɔːsəm/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "极好的；令人惊叹的" }
    ]
  },
  {
    "id": "wedding", "word": "wedding", "phonetic": "/ˈwedɪŋ/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "婚礼" }
    ]
  },
  {
    "id": "ugly", "word": "ugly", "phonetic": "/ˈʌɡli/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "丑陋的；可怕的" }
    ]
  },
  {
    "id": "habitat", "word": "habitat", "phonetic": "/ˈhæbɪtæt/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "（动植物的）栖息地" }
    ]
  },
  {
    "id": "ongoing", "word": "ongoing", "phonetic": "/ˈɑːnɡoʊɪŋ/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "正在进行的，持续的" }
    ]
  },
  {
    "id": "noise", "word": "noise", "phonetic": "/nɔɪz/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "喧闹声；响声；噪声" }
    ]
  },
  {
    "id": "objective", "word": "objective", "phonetic": "/əbˈdʒektɪv/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "客观的，无偏见的" },
      { "pos": "n.", "zh": "目标，目的" }
    ]
  },
  {
    "id": "exploit", "word": "exploit", "phonetic": "/ɪksˈplɔɪt/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "剥削；利用；开拓" }
    ]
  },
  {
    "id": "hug", "word": "hug", "phonetic": "/hʌɡ/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "拥抱，抱住" },
      { "pos": "n.", "zh": "拥抱" }
    ]
  },
  {
    "id": "seal", "word": "seal", "phonetic": "/siːl/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "封，密封" },
      { "pos": "n.", "zh": "封蜡；印记" },
      { "pos": "n.", "zh": "海豹" }
    ]
  },
  {
    "id": "coverage", "word": "coverage", "phonetic": "/ˈkʌvərɪdʒ/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "新闻报道；覆盖范围" }
    ]
  },
  {
    "id": "unique", "word": "unique", "phonetic": "/juːˈniːk/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "唯一的，独一无二的" }
    ]
  },
  {
    "id": "add", "word": "add", "phonetic": "/æd/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "加，增加；补充说" }
    ]
  },
  {
    "id": "inherit", "word": "inherit", "phonetic": "/ɪnˈherɪt/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "继承（传统等）" }
    ]
  },
  {
    "id": "sugar", "word": "sugar", "phonetic": "/ˈʃʊɡə/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "糖" }
    ]
  },
  {
    "id": "adventure", "word": "adventure", "phonetic": "/ədˈventʃə/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "冒险；惊险活动" }
    ]
  },
  {
    "id": "brain", "word": "brain", "phonetic": "/breɪn/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "大脑；智力，头脑" }
    ]
  },
  {
    "id": "outer", "word": "outer", "phonetic": "/ˈaʊtə/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "外面的，外层的" }
    ]
  },
  {
    "id": "leg", "word": "leg", "phonetic": "/leɡ/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "腿，腿部" }
    ]
  },
  {
    "id": "tolerance", "word": "tolerance", "phonetic": "/ˈtɒlərəns/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "忍受，容忍；公差" }
    ]
  },
  {
    "id": "brunch", "word": "brunch", "phonetic": "/brʌntʃ/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "早午餐" }
    ]
  },
  {
    "id": "coil", "word": "coil", "phonetic": "/kɔɪl/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "（一）卷；线圈" },
      { "pos": "v.", "zh": "卷" }
    ]
  },
  {
    "id": "banner", "word": "banner", "phonetic": "/ˈbænə/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "旗，旗帜，横幅" }
    ]
  },
  {
    "id": "panel", "word": "panel", "phonetic": "/ˈpænl/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "专门小组；面，板" }
    ]
  },
  {
    "id": "neither", "word": "neither", "phonetic": "/ˈniːðə/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "（两者）都不的" },
      { "pos": "pron.", "zh": "（两者）都不" },
      { "pos": "adv.", "zh": "也不；（和 nor 连用）既不…也不…" }
    ]
  },
  {
    "id": "daughter", "word": "daughter", "phonetic": "/ˈdɔːtə/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "女儿" }
    ]
  },
  {
    "id": "omission", "word": "omission", "phonetic": "/əˈmɪʃn/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "省略，遗漏" }
    ]
  },
  {
    "id": "weather", "word": "weather", "phonetic": "/ˈweðə/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "天气" }
    ]
  },
  {
    "id": "intellectual", "word": "intellectual", "phonetic": "/ˌɪntɪˈlektjuəl/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "知识分子" },
      { "pos": "adj.", "zh": "智力的" }
    ]
  },
  {
    "id": "abolition", "word": "abolition", "phonetic": "/ˌæbəˈlɪʃn/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "废除，废止" }
    ]
  },
  {
    "id": "victim", "word": "victim", "phonetic": "/ˈvɪktɪm/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "牺牲者，受害者" }
    ]
  },
  {
    "id": "underwear", "word": "underwear", "phonetic": "/ˈʌndərwer/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "内衣" }
    ]
  },
  {
    "id": "sin", "word": "sin", "phonetic": "/sɪn/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "罪，罪孽" },
      { "pos": "v.", "zh": "犯罪" }
    ]
  },
  {
    "id": "drown", "word": "drown", "phonetic": "/draʊn/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "淹死，溺死" }
    ]
  },
  {
    "id": "violence", "word": "violence", "phonetic": "/ˈvaɪələns/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "猛烈，激烈；暴力" }
    ]
  },
  {
    "id": "moreover", "word": "moreover", "phonetic": "/mɔːˈrəʊvə/", "unit": 12,
    "senses": [
      { "pos": "adv.", "zh": "再者，加之，此外" }
    ]
  },
  {
    "id": "ticket", "word": "ticket", "phonetic": "/ˈtɪkɪt/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "票，券；（交通违规的）罚单" }
    ]
  },
  {
    "id": "claw", "word": "claw", "phonetic": "/klɔː/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "爪，脚爪，螯" }
    ]
  },
  {
    "id": "congratulate", "word": "congratulate", "phonetic": "/kənˈɡrætjʊleɪt/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "祝贺，向…道喜" }
    ]
  },
  {
    "id": "freshman", "word": "freshman", "phonetic": "/ˈfreʃmən/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "（大学）一年级学生，新生" }
    ]
  },
  {
    "id": "hear", "word": "hear", "phonetic": "/hɪə/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "听见；审讯；听说" }
    ]
  },
  {
    "id": "dim", "word": "dim", "phonetic": "/dɪm/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "昏暗的；朦胧的" }
    ]
  },
  {
    "id": "skyscraper", "word": "skyscraper", "phonetic": "/ˈskaɪskreɪpər/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "摩天大楼" }
    ]
  },
  {
    "id": "ceiling", "word": "ceiling", "phonetic": "/ˈsiːlɪŋ/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "天花板，顶棚；（规定的）上限" }
    ]
  },
  {
    "id": "giant", "word": "giant", "phonetic": "/ˈdʒaɪənt/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "巨人；巨头，大公司" },
      { "pos": "adj.", "zh": "巨大的" }
    ]
  },
  {
    "id": "inch", "word": "inch", "phonetic": "/ɪntʃ/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "英寸" }
    ]
  },
  {
    "id": "slip", "word": "slip", "phonetic": "/slɪp/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "滑倒；滑落；溜走" },
      { "pos": "n.", "zh": "小纸条；小错误，疏漏" }
    ]
  },
  {
    "id": "tap", "word": "tap", "phonetic": "/tæp/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "水龙头；塞子" },
      { "pos": "v.", "zh": "轻叩，轻敲；开发" },
      { "pos": "n.", "zh": "轻叩" }
    ]
  },
  {
    "id": "particular", "word": "particular", "phonetic": "/pəˈtɪkjʊlə/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "特定的；特别的；（和 about 连用）挑剔的" }
    ]
  },
  {
    "id": "duty", "word": "duty", "phonetic": "/ˈdjuːti/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "职责；责任；税" }
    ]
  },
  {
    "id": "fetch", "word": "fetch", "phonetic": "/fetʃ/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "拿来；请来，接去" }
    ]
  },
  {
    "id": "yourselves", "word": "yourselves", "phonetic": "/jɔːrˈselvz/", "unit": 12,
    "senses": [
      { "pos": "pron.", "zh": "你们自己" }
    ]
  },
  {
    "id": "attractive", "word": "attractive", "phonetic": "/əˈtræktɪv/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "有吸引力的" }
    ]
  },
  {
    "id": "enough", "word": "enough", "phonetic": "/ɪˈnʌf/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "足够的" },
      { "pos": "adv.", "zh": "足够地" }
    ]
  },
  {
    "id": "instruct", "word": "instruct", "phonetic": "/ɪnˈstrʌkt/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "教；指示；通知" }
    ]
  },
  {
    "id": "order", "word": "order", "phonetic": "/ˈɔːdə/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "次序；命令；订单；点菜" },
      { "pos": "v.", "zh": "命令；订购；点（菜）" }
    ]
  },
  {
    "id": "vary", "word": "vary", "phonetic": "/ˈveəri/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "改变；使多样化" }
    ]
  },
  {
    "id": "sow", "word": "sow", "phonetic": "/səʊ/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "播（种）；播种" }
    ]
  },
  {
    "id": "weaken", "word": "weaken", "phonetic": "/ˈwiːkən/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "削弱；变弱" }
    ]
  },
  {
    "id": "close", "word": "close", "phonetic": "v. /kləʊz/；adj. /kləʊs/；adv. /kləʊs/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "关，闭；结束" },
      { "pos": "adj.", "zh": "近的；亲密的；仔细的" },
      { "pos": "adv.", "zh": "接近，靠近" }
    ]
  },
  {
    "id": "rally", "word": "rally", "phonetic": "/ˈræli/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "集会；（汽车）拉力赛" },
      { "pos": "v.", "zh": "集合，团结；恢复，振作" }
    ]
  },
  {
    "id": "hospital", "word": "hospital", "phonetic": "/ˈhɒspɪtl/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "医院" }
    ]
  },
  {
    "id": "conquest", "word": "conquest", "phonetic": "/ˈkɒŋkwest/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "攻取，征服；克服" }
    ]
  },
  {
    "id": "arithmetic", "word": "arithmetic", "phonetic": "/əˈrɪθmətɪk/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "算术，四则运算" }
    ]
  },
  {
    "id": "webcast", "word": "webcast", "phonetic": "/ˈwebkæst/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "网络直播，网络播放" }
    ]
  },
  {
    "id": "hay", "word": "hay", "phonetic": "/heɪ/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "干草" }
    ]
  },
  {
    "id": "button", "word": "button", "phonetic": "/ˈbʌtn/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "扣子；按钮" },
      { "pos": "v.", "zh": "扣紧" }
    ]
  },
  {
    "id": "seek", "word": "seek", "phonetic": "/siːk/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "寻找，探索；试图" }
    ]
  },
  {
    "id": "hammer", "word": "hammer", "phonetic": "/ˈhæmə/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "锤，榔头" },
      { "pos": "v.", "zh": "锤击" }
    ]
  },
  {
    "id": "courage", "word": "courage", "phonetic": "/ˈkʌrɪdʒ/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "勇气，胆量，胆识" }
    ]
  },
  {
    "id": "conscientious", "word": "conscientious", "phonetic": "/ˌkɑːnʃiˈenʃəs/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "认真的，尽责的" }
    ]
  },
  {
    "id": "refreshment", "word": "refreshment", "phonetic": "/rɪˈfreʃmənt/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "茶点，点心，便餐" }
    ]
  },
  {
    "id": "garment", "word": "garment", "phonetic": "/ˈɡɑːrmənt/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "（一件）衣服" }
    ]
  },
  {
    "id": "heavy", "word": "heavy", "phonetic": "/ˈhevi/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "重的；大量的；（程度）严重的" }
    ]
  },
  {
    "id": "err", "word": "err", "phonetic": "/er/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "犯错，出差错" }
    ]
  },
  {
    "id": "force", "word": "force", "phonetic": "/fɔːs/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "强迫，迫使" },
      { "pos": "n.", "zh": "力，力量；武力；（常用复数）部队" }
    ]
  },
  {
    "id": "example", "word": "example", "phonetic": "/ɪɡˈzɑːmpl/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "例子，实例；模范" }
    ]
  },
  {
    "id": "vapor", "word": "vapor", "phonetic": "/ˈveɪpə/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "汽，蒸气" }
    ]
  },
  {
    "id": "destroy", "word": "destroy", "phonetic": "/dɪsˈtrɔɪ/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "破坏；消灭；打破" }
    ]
  },
  {
    "id": "cloud", "word": "cloud", "phonetic": "/klaʊd/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "云；云状物；阴影" }
    ]
  },
  {
    "id": "elimination", "word": "elimination", "phonetic": "/ɪˌlɪmɪˈneɪʃən/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "消灭，排除，消除" }
    ]
  },
  {
    "id": "attendant", "word": "attendant", "phonetic": "/əˈtendənt/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "服务员；随从" }
    ]
  },
  {
    "id": "positive", "word": "positive", "phonetic": "/ˈpɒzətɪv/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "积极的，乐观的；肯定的；（检测）阳性的" }
    ]
  },
  {
    "id": "candidate", "word": "candidate", "phonetic": "/ˈkændɪdɪt/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "候选人；求职者；考生" }
    ]
  },
  {
    "id": "surge", "word": "surge", "phonetic": "/sɜːrdʒ/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "激增，猛涨；汹涌" },
      { "pos": "v.", "zh": "激增；汹涌，蜂拥" }
    ]
  },
  {
    "id": "specify", "word": "specify", "phonetic": "/ˈspesɪfaɪ/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "指定，详细说明" }
    ]
  },
  {
    "id": "she", "word": "she", "phonetic": "/ʃiː/", "unit": 12,
    "senses": [
      { "pos": "pron.", "zh": "她（作主语）" }
    ]
  },
  {
    "id": "newspaper", "word": "newspaper", "phonetic": "/ˈnjuːspeɪpə/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "报纸，报" }
    ]
  },
  {
    "id": "blast", "word": "blast", "phonetic": "/blɑːst/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "爆炸，冲击波" },
      { "pos": "v.", "zh": "炸" }
    ]
  },
  {
    "id": "materialism", "word": "materialism", "phonetic": "/məˈtɪəriəlɪzəm/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "唯物主义" }
    ]
  },
  {
    "id": "hurry", "word": "hurry", "phonetic": "/ˈhʌri/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "赶紧，匆忙；催促" },
      { "pos": "n.", "zh": "匆忙" }
    ]
  },
  {
    "id": "diary", "word": "diary", "phonetic": "/ˈdaɪəri/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "日记，日记簿" }
    ]
  },
  {
    "id": "thing", "word": "thing", "phonetic": "/θɪŋ/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "物；用品；事；情况" }
    ]
  },
  {
    "id": "succession", "word": "succession", "phonetic": "/səkˈseʃən/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "连续；继任，继承" }
    ]
  },
  {
    "id": "posture", "word": "posture", "phonetic": "/ˈpɑːstʃər/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "姿势，体态；态度" }
    ]
  },
  {
    "id": "breathe", "word": "breathe", "phonetic": "/briːð/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "呼吸" }
    ]
  },
  {
    "id": "vessel", "word": "vessel", "phonetic": "/ˈvesl/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "容器；船，飞船；管" }
    ]
  },
  {
    "id": "preferable", "word": "preferable", "phonetic": "/ˈprefərəbl/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "更可取的，更好的" }
    ]
  },
  {
    "id": "respond", "word": "respond", "phonetic": "/rɪsˈpɒnd/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "作答；响应" }
    ]
  },
  {
    "id": "two", "word": "two", "phonetic": "/tuː/", "unit": 12,
    "senses": [
      { "pos": "num.", "zh": "二，两个" }
    ]
  },
  {
    "id": "radical", "word": "radical", "phonetic": "/ˈrædɪkl/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "根本的，彻底的；激进的" },
      { "pos": "n.", "zh": "激进分子" }
    ]
  },
  {
    "id": "absolute", "word": "absolute", "phonetic": "/ˈæbsəluːt/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "绝对的；纯粹的" }
    ]
  },
  {
    "id": "rhythm", "word": "rhythm", "phonetic": "/ˈrɪðəm/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "韵律，格律；节奏" }
    ]
  },
  {
    "id": "intense", "word": "intense", "phonetic": "/ɪnˈtens/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "强烈的；紧张的" }
    ]
  },
  {
    "id": "forum", "word": "forum", "phonetic": "/ˈfɔːrəm/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "论坛，讨论会" }
    ]
  },
  {
    "id": "triangle", "word": "triangle", "phonetic": "/ˈtraɪæŋɡl/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "三角（形）" }
    ]
  },
  {
    "id": "group", "word": "group", "phonetic": "/ɡruːp/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "小组，群" },
      { "pos": "v.", "zh": "聚集" }
    ]
  },
  {
    "id": "ceremony", "word": "ceremony", "phonetic": "/ˈserɪməni/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "典礼，仪式；礼节" }
    ]
  },
  {
    "id": "class", "word": "class", "phonetic": "/klɑːs/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "班级；（一节）课；等级；阶级" }
    ]
  },
  {
    "id": "bowl", "word": "bowl", "phonetic": "/bəʊl/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "碗，钵；碗状物" }
    ]
  },
  {
    "id": "moist", "word": "moist", "phonetic": "/mɔɪst/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "湿润的；多雨的" }
    ]
  },
  {
    "id": "locate", "word": "locate", "phonetic": "/ləʊˈkeɪt/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "探明，找出，查出；（be located）位于" }
    ]
  },
  {
    "id": "Confucian", "word": "Confucian", "phonetic": "/kənˈfjuːʃn/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "孔子的，儒家的" },
      { "pos": "n.", "zh": "儒家学者" }
    ]
  },
  {
    "id": "take", "word": "take", "phonetic": "/teɪk/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "拿；抓；拿走；吃；花费（时间）；乘坐" }
    ]
  },
  {
    "id": "evolve", "word": "evolve", "phonetic": "/ɪˈvɒlv/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "使进化；使发展" }
    ]
  },
  {
    "id": "superficial", "word": "superficial", "phonetic": "/sjuːpəˈfɪʃəl/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "表面的；肤浅的" }
    ]
  },
  {
    "id": "conquer", "word": "conquer", "phonetic": "/ˈkɒŋkə/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "征服，战胜；破除" }
    ]
  },
  {
    "id": "probable", "word": "probable", "phonetic": "/ˈprɒbəbl/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "很可能的，大概的" }
    ]
  },
  {
    "id": "heat", "word": "heat", "phonetic": "/hiːt/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "热，炎热" },
      { "pos": "v.", "zh": "变热" }
    ]
  },
  {
    "id": "subject", "word": "subject", "phonetic": "/ˈsʌbdʒɪkt/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "学科，科目；主题；（实验）对象；主语" },
      { "pos": "adj.", "zh": "（和 to 连用）易受…影响的" }
    ]
  },
  {
    "id": "pour", "word": "pour", "phonetic": "/pɔː/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "灌，倒；倾泻" }
    ]
  },
  {
    "id": "blade", "word": "blade", "phonetic": "/bleɪd/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "刀刃，刀片；叶片" }
    ]
  },
  {
    "id": "fur", "word": "fur", "phonetic": "/fɜː/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "软毛；毛皮，裘皮" }
    ]
  },
  {
    "id": "extent", "word": "extent", "phonetic": "/ɪksˈtent/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "广度；范围；程度" }
    ]
  },
  {
    "id": "folk", "word": "folk", "phonetic": "/fəʊk/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "人们，家属，亲属" },
      { "pos": "adj.", "zh": "民间的" }
    ]
  },
  {
    "id": "object", "word": "object", "phonetic": "n. /ˈɒbdʒɪkt/；v. /əbˈdʒekt/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "物，物体；目的" },
      { "pos": "v.", "zh": "反对；抱反感" }
    ]
  },
  {
    "id": "transparent", "word": "transparent", "phonetic": "/trænsˈpærənt/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "透明的；易识破的" }
    ]
  },
  {
    "id": "niece", "word": "niece", "phonetic": "/niːs/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "侄女，外甥女" }
    ]
  },
  {
    "id": "damp", "word": "damp", "phonetic": "/dæmp/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "潮湿的，有湿气的" }
    ]
  },
  {
    "id": "January", "word": "January", "phonetic": "/ˈdʒænjuəri/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "一月" }
    ]
  },
  {
    "id": "magazine", "word": "magazine", "phonetic": "/ˌmæɡəˈziːn/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "杂志，期刊" }
    ]
  },
  {
    "id": "afford", "word": "afford", "phonetic": "/əˈfɔːrd/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "买得起；负担得起" }
    ]
  },
  {
    "id": "rational", "word": "rational", "phonetic": "/ˈræʃənl/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "理性的；出于理性的" }
    ]
  },
  {
    "id": "eternal", "word": "eternal", "phonetic": "/ɪˈtɜːrnl/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "永恒的，永久的" }
    ]
  },
  {
    "id": "official", "word": "official", "phonetic": "/əˈfɪʃəl/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "官方的，正式的" },
      { "pos": "n.", "zh": "官员" }
    ]
  },
  {
    "id": "salary", "word": "salary", "phonetic": "/ˈsæləri/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "薪金，薪水" }
    ]
  },
  {
    "id": "tip", "word": "tip", "phonetic": "/tɪp/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "梢，末端，尖端" },
      { "pos": "n.", "zh": "小费；提示" },
      { "pos": "v.", "zh": "给小费；轻击" }
    ]
  },
  {
    "id": "brick", "word": "brick", "phonetic": "/brɪk/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "砖，砖块；砖状物" }
    ]
  },
  {
    "id": "swipe", "word": "swipe", "phonetic": "/swaɪp/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "刷（卡）；（在屏幕上）滑动；挥打" }
    ]
  },
  {
    "id": "socialism", "word": "socialism", "phonetic": "/ˈsəʊʃəlɪzəm/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "社会主义" }
    ]
  },
  {
    "id": "provided", "word": "provided", "phonetic": "/prɜːˈvaɪdɪd/", "unit": 12,
    "senses": [
      { "pos": "conj.", "zh": "以…为条件" }
    ]
  },
  {
    "id": "household", "word": "household", "phonetic": "/ˈhaʊshəʊld/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "家庭，户" },
      { "pos": "adj.", "zh": "家用的；家喻户晓的" }
    ]
  },
  {
    "id": "sting", "word": "sting", "phonetic": "/stɪŋ/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "刺；刺痛" },
      { "pos": "n.", "zh": "刺" }
    ]
  },
  {
    "id": "extension", "word": "extension", "phonetic": "/ɪksˈtenʃən/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "延长，扩大；扩建部分；电话分机" }
    ]
  },
  {
    "id": "dormitory", "word": "dormitory", "phonetic": "/ˈdɔːmɪtri/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "集体寝室；宿舍" }
    ]
  },
  {
    "id": "hollow", "word": "hollow", "phonetic": "/ˈhɒləʊ/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "空心的，中空的；空洞的" }
    ]
  },
  {
    "id": "incentive", "word": "incentive", "phonetic": "/ɪnˈsentɪv/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "激励，鼓励，动力" }
    ]
  },
  {
    "id": "generation", "word": "generation", "phonetic": "/ˌdʒenəˈreɪʃən/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "一代（人）；产生" }
    ]
  },
  {
    "id": "commitment", "word": "commitment", "phonetic": "/kəˈmɪtmənt/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "承诺，保证；投入，奉献" }
    ]
  },
  {
    "id": "headline", "word": "headline", "phonetic": "/ˈhedlaɪn/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "大字标题；新闻提要" }
    ]
  },
  {
    "id": "literacy", "word": "literacy", "phonetic": "/ˈlɪtərəsi/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "读写能力，识字" }
    ]
  },
  {
    "id": "innocent", "word": "innocent", "phonetic": "/ˈɪnəsnt/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "无罪的，清白的；天真的" }
    ]
  },
  {
    "id": "volcanic", "word": "volcanic", "phonetic": "/vɑːlˈkænɪk/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "火山的" }
    ]
  },
  {
    "id": "wine", "word": "wine", "phonetic": "/waɪn/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "葡萄酒，果酒" }
    ]
  },
  {
    "id": "ashore", "word": "ashore", "phonetic": "/əˈʃɔːr/", "unit": 12,
    "senses": [
      { "pos": "adv.", "zh": "上岸，在岸上" }
    ]
  },
  {
    "id": "cooperate", "word": "cooperate", "phonetic": "/kəʊˈɒpəreɪt/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "合作，协作；配合" }
    ]
  },
  {
    "id": "dull", "word": "dull", "phonetic": "/dʌl/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "枯燥的；（颜色、天气）阴暗的；迟钝的" }
    ]
  },
  {
    "id": "contract", "word": "contract", "phonetic": "n. /ˈkɒntrækt/；v. /kənˈtrækt/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "合同，契约" },
      { "pos": "v.", "zh": "收缩；订合同；感染（疾病）" }
    ]
  },
  {
    "id": "life", "word": "life", "phonetic": "/laɪf/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "生命；一生；寿命" }
    ]
  },
  {
    "id": "sympathetic", "word": "sympathetic", "phonetic": "/ˌsɪmpəˈθetɪk/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "同情的；赞同的，支持的" }
    ]
  },
  {
    "id": "tidy", "word": "tidy", "phonetic": "/ˈtaɪdi/", "unit": 12,
    "senses": [
      { "pos": "adj.", "zh": "整洁的，整齐的" },
      { "pos": "v.", "zh": "整理，收拾" }
    ]
  },
  {
    "id": "fork", "word": "fork", "phonetic": "/fɔːk/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "餐叉；叉；分叉" }
    ]
  },
  {
    "id": "brag", "word": "brag", "phonetic": "/bræɡ/", "unit": 12,
    "senses": [
      { "pos": "v.", "zh": "吹嘘，夸耀" }
    ]
  },
  {
    "id": "recreation", "word": "recreation", "phonetic": "/ˌrekriˈeɪʃn/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "娱乐，消遣" }
    ]
  },
  {
    "id": "language", "word": "language", "phonetic": "/ˈlæŋɡwɪdʒ/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "语言，语言课程" }
    ]
  },
  {
    "id": "jaw", "word": "jaw", "phonetic": "/dʒɔː/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "颌，颚" }
    ]
  },
  {
    "id": "wave", "word": "wave", "phonetic": "/weɪv/", "unit": 12,
    "senses": [
      { "pos": "n.", "zh": "波；波涛" },
      { "pos": "v.", "zh": "波动；挥手，招手" }
    ]
  },
  // ==================== List 13 ====================
  {
    "id": "highly", "word": "highly", "phonetic": "/ˈhaɪli/", "unit": 13,
    "senses": [
      { "pos": "adv.", "zh": "高度地，很，非常" }
    ]
  },
  {
    "id": "mop", "word": "mop", "phonetic": "/mɑːp/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "拖把" },
      { "pos": "v.", "zh": "用拖把拖；擦干" }
    ]
  },
  {
    "id": "world", "word": "world", "phonetic": "/wɜːld/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "世界；世人；世间" }
    ]
  },
  {
    "id": "view", "word": "view", "phonetic": "/vjuː/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "观点，看法；风景；视野" },
      { "pos": "v.", "zh": "看待；观看" }
    ]
  },
  {
    "id": "scarcely", "word": "scarcely", "phonetic": "/ˈskeəsli/", "unit": 13,
    "senses": [
      { "pos": "adv.", "zh": "几乎不；刚刚，才" }
    ]
  },
  {
    "id": "a", "word": "a", "phonetic": "/ə/", "unit": 13,
    "senses": [
      { "pos": "art.", "zh": "一（个）；每一（个）" }
    ]
  },
  {
    "id": "underneath", "word": "underneath", "phonetic": "/ˌʌndəˈniːθ/", "unit": 13,
    "senses": [
      { "pos": "prep.", "zh": "在…下面" },
      { "pos": "adv.", "zh": "在下面，在底下" }
    ]
  },
  {
    "id": "brandy", "word": "brandy", "phonetic": "/ˈbrændi/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "白兰地酒" }
    ]
  },
  {
    "id": "cookie", "word": "cookie", "phonetic": "/ˈkʊki/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "曲奇饼干" }
    ]
  },
  {
    "id": "implicit", "word": "implicit", "phonetic": "/ɪmˈplɪsɪt/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "含蓄的，暗含的；绝对的" }
    ]
  },
  {
    "id": "rat", "word": "rat", "phonetic": "/ræt/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "老鼠，耗子" }
    ]
  },
  {
    "id": "misery", "word": "misery", "phonetic": "/ˈmɪzəri/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "痛苦，苦难；穷困" }
    ]
  },
  {
    "id": "indeed", "word": "indeed", "phonetic": "/ɪnˈdiːd/", "unit": 13,
    "senses": [
      { "pos": "adv.", "zh": "真正地；确实" }
    ]
  },
  {
    "id": "resemble", "word": "resemble", "phonetic": "/rɪˈzembl/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "像，类似" }
    ]
  },
  {
    "id": "worm", "word": "worm", "phonetic": "/wɜːm/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "虫，蠕虫" }
    ]
  },
  {
    "id": "insurance", "word": "insurance", "phonetic": "/ɪnˈʃʊərəns/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "保险；保险费" }
    ]
  },
  {
    "id": "criminal", "word": "criminal", "phonetic": "/ˈkrɪmɪnl/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "罪犯" },
      { "pos": "adj.", "zh": "犯罪的；刑事的" }
    ]
  },
  {
    "id": "seed", "word": "seed", "phonetic": "/siːd/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "种（子），籽，萌芽" }
    ]
  },
  {
    "id": "neck", "word": "neck", "phonetic": "/nek/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "颈，脖子" }
    ]
  },
  {
    "id": "gallon", "word": "gallon", "phonetic": "/ˈɡælən/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "加仑" }
    ]
  },
  {
    "id": "this", "word": "this", "phonetic": "/ðɪs/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "这，这个" },
      { "pos": "pron.", "zh": "这，这个" }
    ]
  },
  {
    "id": "sun", "word": "sun", "phonetic": "/sʌn/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "太阳，日" }
    ]
  },
  {
    "id": "customs", "word": "customs", "phonetic": "/ˈkʌstəmz/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "海关；关税" }
    ]
  },
  {
    "id": "conversation", "word": "conversation", "phonetic": "/ˌkɒnvəˈseɪʃən/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "会话，非正式会谈" }
    ]
  },
  {
    "id": "dad", "word": "dad", "phonetic": "/dæd/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "爸爸" }
    ]
  },
  {
    "id": "porter", "word": "porter", "phonetic": "/ˈpɔːtə/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "搬运工人" }
    ]
  },
  {
    "id": "shrink", "word": "shrink", "phonetic": "/ʃrɪŋk/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "收缩；缩小；退缩" }
    ]
  },
  {
    "id": "penetrate", "word": "penetrate", "phonetic": "/ˈpenɪtreɪt/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "穿过；穿入" }
    ]
  },
  {
    "id": "fast", "word": "fast", "phonetic": "/fɑːst/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "快的；偏快的" },
      { "pos": "adv.", "zh": "快" }
    ]
  },
  {
    "id": "playground", "word": "playground", "phonetic": "/ˈpleɪɡraʊnd/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "操场，运动场" }
    ]
  },
  {
    "id": "sore", "word": "sore", "phonetic": "/sɒ/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "痛的；恼火的" },
      { "pos": "n.", "zh": "疮" }
    ]
  },
  {
    "id": "have", "word": "have", "phonetic": "/hæv/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "有；吃，喝；（和 to 连用）必须" },
      { "pos": "aux.", "zh": "（用来构成完成时）已经" }
    ]
  },
  {
    "id": "high", "word": "high", "phonetic": "/haɪ/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "高的；高级的" },
      { "pos": "adv.", "zh": "高" }
    ]
  },
  {
    "id": "cancer", "word": "cancer", "phonetic": "/ˈkænsə/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "癌，癌症，肿瘤" }
    ]
  },
  {
    "id": "layoff", "word": "layoff", "phonetic": "/ˈleɪɔːf/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "裁员，（临时）解雇" }
    ]
  },
  {
    "id": "retain", "word": "retain", "phonetic": "/rɪˈteɪn/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "保持，保留，保有" }
    ]
  },
  {
    "id": "lunar", "word": "lunar", "phonetic": "/ˈluːnər/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "月球的，月亮的；阴历的" }
    ]
  },
  {
    "id": "cave", "word": "cave", "phonetic": "/keɪv/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "山洞，洞穴，窑洞" }
    ]
  },
  {
    "id": "beauty", "word": "beauty", "phonetic": "/ˈbjuːti/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "美，美丽；美人" }
    ]
  },
  {
    "id": "night", "word": "night", "phonetic": "/naɪt/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "夜，夜间" }
    ]
  },
  {
    "id": "cushion", "word": "cushion", "phonetic": "/ˈkʊʃən/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "垫子，坐垫，靠垫" }
    ]
  },
  {
    "id": "inclusive", "word": "inclusive", "phonetic": "/ɪnˈkluːsɪv/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "包括在内的；包容的" }
    ]
  },
  {
    "id": "down", "word": "down", "phonetic": "/daʊn/", "unit": 13,
    "senses": [
      { "pos": "adv.", "zh": "向下，在下面" },
      { "pos": "prep.", "zh": "沿着…（往下）" },
      { "pos": "adj.", "zh": "沮丧的；（电脑等）停机的" }
    ]
  },
  {
    "id": "ore", "word": "ore", "phonetic": "/ɔː/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "矿，矿石，矿砂" }
    ]
  },
  {
    "id": "classroom", "word": "classroom", "phonetic": "/ˈklɑːsrʊm/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "教室，课堂" }
    ]
  },
  {
    "id": "ninth", "word": "ninth", "phonetic": "/naɪnθ/", "unit": 13,
    "senses": [
      { "pos": "num.", "zh": "第九；九分之一" }
    ]
  },
  {
    "id": "departure", "word": "departure", "phonetic": "/dɪˈpɑːtʃə/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "离开，出发，起程" }
    ]
  },
  {
    "id": "pepper", "word": "pepper", "phonetic": "/ˈpepə/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "胡椒，胡椒粉" }
    ]
  },
  {
    "id": "creep", "word": "creep", "phonetic": "/kriːp/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "爬行；缓慢地行进" }
    ]
  },
  {
    "id": "adjust", "word": "adjust", "phonetic": "/əˈdʒʌst/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "调整，调节；校正" }
    ]
  },
  {
    "id": "minus", "word": "minus", "phonetic": "/ˈmaɪnəs/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "负的" },
      { "pos": "prep.", "zh": "减（去）" }
    ]
  },
  {
    "id": "option", "word": "option", "phonetic": "/ˈɒpʃən/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "选择，选择权" }
    ]
  },
  {
    "id": "rib", "word": "rib", "phonetic": "/rɪb/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "肋，肋骨" }
    ]
  },
  {
    "id": "corn", "word": "corn", "phonetic": "/kɔːn/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "玉米；谷物；（英）小麦" }
    ]
  },
  {
    "id": "best-selling", "word": "best-selling", "phonetic": "/ˌbest ˈselɪŋ/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "畅销的" }
    ]
  },
  {
    "id": "general", "word": "general", "phonetic": "/ˈdʒenərəl/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "总的；一般的" },
      { "pos": "n.", "zh": "将军" }
    ]
  },
  {
    "id": "negotiate", "word": "negotiate", "phonetic": "/nɪˈɡoʊʃieɪt/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "谈判，协商" }
    ]
  },
  {
    "id": "scientific", "word": "scientific", "phonetic": "/ˌsaɪənˈtɪfɪk/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "科学（上）的" }
    ]
  },
  {
    "id": "behavior", "word": "behavior", "phonetic": "/bɪˈheɪvjə/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "行为，举止，态度" }
    ]
  },
  {
    "id": "operation", "word": "operation", "phonetic": "/ˌɒpəˈreɪʃən/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "操作；手术；运算" }
    ]
  },
  {
    "id": "curtain", "word": "curtain", "phonetic": "/ˈkɜːtən/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "帘，窗帘；幕（布）" }
    ]
  },
  {
    "id": "tense", "word": "tense", "phonetic": "/tens/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "拉紧的，绷紧的；紧张的" },
      { "pos": "n.", "zh": "（动词的）时态，时" }
    ]
  },
  {
    "id": "fist", "word": "fist", "phonetic": "/fɪst/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "拳（头）" }
    ]
  },
  {
    "id": "delicious", "word": "delicious", "phonetic": "/dɪˈlɪʃəs/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "美味的，怡人的" }
    ]
  },
  {
    "id": "pin", "word": "pin", "phonetic": "/pɪn/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "大头针；别针" },
      { "pos": "v.", "zh": "（用针）别住，钉住" }
    ]
  },
  {
    "id": "mom", "word": "mom", "phonetic": "/mɑːm/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "妈妈" }
    ]
  },
  {
    "id": "schedule", "word": "schedule", "phonetic": "/ˈskedʒuːl/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "时间表；计划表" },
      { "pos": "v.", "zh": "安排，预定" }
    ]
  },
  {
    "id": "attention", "word": "attention", "phonetic": "/əˈtenʃən/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "注意，留心；注意力" }
    ]
  },
  {
    "id": "until", "word": "until", "phonetic": "/ənˈtɪl/", "unit": 13,
    "senses": [
      { "pos": "prep.", "zh": "直到…为止（同 till）" },
      { "pos": "conj.", "zh": "直到…为止（同 till）" }
    ]
  },
  {
    "id": "educate", "word": "educate", "phonetic": "/ˈedjukeɪt/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "教育；培养；训练" }
    ]
  },
  {
    "id": "dig", "word": "dig", "phonetic": "/dɪɡ/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "掘，挖；采掘" }
    ]
  },
  {
    "id": "enroll", "word": "enroll", "phonetic": "/ɪnˈroʊl/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "注册，登记入学；招收" }
    ]
  },
  {
    "id": "accuracy", "word": "accuracy", "phonetic": "/ˈækjʊrəsi/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "准确（性）；准确度" }
    ]
  },
  {
    "id": "visible", "word": "visible", "phonetic": "/ˈvɪzəbl/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "可见的，看得见的" }
    ]
  },
  {
    "id": "three", "word": "three", "phonetic": "/θriː/", "unit": 13,
    "senses": [
      { "pos": "num.", "zh": "三，三个" }
    ]
  },
  {
    "id": "ignorant", "word": "ignorant", "phonetic": "/ˈɪɡnərənt/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "不知道的；无知的" }
    ]
  },
  {
    "id": "plunge", "word": "plunge", "phonetic": "/plʌndʒ/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "突然跌落；纵身跳入；（使）陷入" },
      { "pos": "n.", "zh": "暴跌；跳水" }
    ]
  },
  {
    "id": "heap", "word": "heap", "phonetic": "/hiːp/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "（一）堆；大量" }
    ]
  },
  {
    "id": "star", "word": "star", "phonetic": "/stɑː/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "星；恒星；明星" }
    ]
  },
  {
    "id": "dove", "word": "dove", "phonetic": "/dʌv/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "鸽子，和平鸽" }
    ]
  },
  {
    "id": "currency", "word": "currency", "phonetic": "/ˈkɜːrənsi/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "货币；流通" }
    ]
  },
  {
    "id": "industrialize", "word": "industrialize", "phonetic": "/ɪnˈdʌstriəlaɪz/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "使工业化" }
    ]
  },
  {
    "id": "headmaster", "word": "headmaster", "phonetic": "/ˌhedˈmɑːstə/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "校长" }
    ]
  },
  {
    "id": "rain", "word": "rain", "phonetic": "/reɪn/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "雨，雨水" },
      { "pos": "v.", "zh": "下雨" }
    ]
  },
  {
    "id": "mystery", "word": "mystery", "phonetic": "/ˈmɪstəri/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "神秘；神秘的事物" }
    ]
  },
  {
    "id": "fleet", "word": "fleet", "phonetic": "/fliːt/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "舰队；船队，机群" }
    ]
  },
  {
    "id": "attach", "word": "attach", "phonetic": "/əˈtætʃ/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "缚，系，贴；附加" }
    ]
  },
  {
    "id": "billion", "word": "billion", "phonetic": "/ˈbɪljən/", "unit": 13,
    "senses": [
      { "pos": "num.", "zh": "十亿" }
    ]
  },
  {
    "id": "local", "word": "local", "phonetic": "/ˈləʊkəl/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "当地的，地方的；局部的" },
      { "pos": "n.", "zh": "（常用复数）当地人" }
    ]
  },
  {
    "id": "tractor", "word": "tractor", "phonetic": "/ˈtræktə/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "拖拉机；牵引车" }
    ]
  },
  {
    "id": "attraction", "word": "attraction", "phonetic": "/əˈtrækʃən/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "吸引；吸引力；引力" }
    ]
  },
  {
    "id": "insist", "word": "insist", "phonetic": "/ɪnˈsɪst/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "坚持；坚持要求" }
    ]
  },
  {
    "id": "chemistry", "word": "chemistry", "phonetic": "/ˈkemɪstri/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "化学" }
    ]
  },
  {
    "id": "focus", "word": "focus", "phonetic": "/ˈfəʊkəs/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "（使）集中（注意力等）；（使）聚焦" },
      { "pos": "n.", "zh": "焦点，重点" }
    ]
  },
  {
    "id": "contend", "word": "contend", "phonetic": "/kənˈtend/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "竞争；声称，主张；应付" }
    ]
  },
  {
    "id": "biography", "word": "biography", "phonetic": "/baɪˈɑːɡrəfi/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "传记" }
    ]
  },
  {
    "id": "professional", "word": "professional", "phonetic": "/prəˈfeʃənl/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "职业的" },
      { "pos": "n.", "zh": "专业人员" }
    ]
  },
  {
    "id": "affect", "word": "affect", "phonetic": "/əˈfekt/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "影响" }
    ]
  },
  {
    "id": "uniform", "word": "uniform", "phonetic": "/ˈjuːnɪfɔːm/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "一样的" },
      { "pos": "n.", "zh": "制服" }
    ]
  },
  {
    "id": "transmission", "word": "transmission", "phonetic": "/trænzˈmɪʃən/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "传送；传动；发射" }
    ]
  },
  {
    "id": "gross", "word": "gross", "phonetic": "/ɡrəʊs/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "总的；严重的" }
    ]
  },
  {
    "id": "sociable", "word": "sociable", "phonetic": "/ˈsoʊʃəbl/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "好交际的，合群的" }
    ]
  },
  {
    "id": "dispute", "word": "dispute", "phonetic": "/dɪsˈpjuːt/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "争论，争执" },
      { "pos": "n.", "zh": "争论" }
    ]
  },
  {
    "id": "quotation", "word": "quotation", "phonetic": "/kwəʊˈteɪʃən/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "引用；引文；报价单" }
    ]
  },
  {
    "id": "justify", "word": "justify", "phonetic": "/ˈdʒʌstɪfaɪ/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "证明…是正当的" }
    ]
  },
  {
    "id": "bare", "word": "bare", "phonetic": "/beə/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "赤裸的；仅仅的" }
    ]
  },
  {
    "id": "millimeter", "word": "millimeter", "phonetic": "/ˈmɪlɪˌmiːtə/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "毫米" }
    ]
  },
  {
    "id": "microscope", "word": "microscope", "phonetic": "/ˈmaɪkrəskəʊp/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "显微镜" }
    ]
  },
  {
    "id": "freight", "word": "freight", "phonetic": "/freɪt/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "货运；货物；运费" }
    ]
  },
  {
    "id": "survive", "word": "survive", "phonetic": "/səˈvaɪv/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "幸免于；活下来" }
    ]
  },
  {
    "id": "dare", "word": "dare", "phonetic": "/deə/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "敢；竟敢" },
      { "pos": "aux.", "zh": "敢；竟敢" }
    ]
  },
  {
    "id": "sorrow", "word": "sorrow", "phonetic": "/ˈsɒrəʊ/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "悲痛，悲哀，悲伤" }
    ]
  },
  {
    "id": "flavor", "word": "flavor", "phonetic": "/ˈfleɪvə/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "味，味道；风味" }
    ]
  },
  {
    "id": "gloomy", "word": "gloomy", "phonetic": "/ˈɡluːmi/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "黑暗的；令人沮丧的" }
    ]
  },
  {
    "id": "fifth", "word": "fifth", "phonetic": "/fɪfθ/", "unit": 13,
    "senses": [
      { "pos": "num.", "zh": "第五" },
      { "pos": "n.", "zh": "五分之一" }
    ]
  },
  {
    "id": "seventy", "word": "seventy", "phonetic": "/ˈsevənti/", "unit": 13,
    "senses": [
      { "pos": "num.", "zh": "七十，七十个" }
    ]
  },
  {
    "id": "length", "word": "length", "phonetic": "/leŋθ/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "长，长度；一段" }
    ]
  },
  {
    "id": "exhaust", "word": "exhaust", "phonetic": "/ɪɡˈzɔːst/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "使筋疲力尽；用尽" },
      { "pos": "n.", "zh": "（汽车等的）废气" }
    ]
  },
  {
    "id": "comfortable", "word": "comfortable", "phonetic": "/ˈkʌmfətəbl/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "舒适的；自在的；（收入）宽裕的" }
    ]
  },
  {
    "id": "magnificence", "word": "magnificence", "phonetic": "/mæɡˈnɪfɪsns/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "壮丽，宏伟" }
    ]
  },
  {
    "id": "action", "word": "action", "phonetic": "/ˈækʃən/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "行动；作用；功能" }
    ]
  },
  {
    "id": "choice", "word": "choice", "phonetic": "/tʃɔɪs/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "选择，抉择" }
    ]
  },
  {
    "id": "liability", "word": "liability", "phonetic": "/ˌlaɪəˈbɪləti/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "（法律上的）责任；负债；累赘" }
    ]
  },
  {
    "id": "away", "word": "away", "phonetic": "/əˈweɪ/", "unit": 13,
    "senses": [
      { "pos": "adv.", "zh": "离开，远离；…去" }
    ]
  },
  {
    "id": "rip", "word": "rip", "phonetic": "/rɪp/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "撕裂，扯破" },
      { "pos": "n.", "zh": "裂口" }
    ]
  },
  {
    "id": "experimental", "word": "experimental", "phonetic": "/ɪkˌsperɪˈmentl/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "实验的，试验的" }
    ]
  },
  {
    "id": "bet", "word": "bet", "phonetic": "/bet/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "打赌" },
      { "pos": "n.", "zh": "打赌" }
    ]
  },
  {
    "id": "liberation", "word": "liberation", "phonetic": "/ˌlɪbəˈreɪʃən/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "解放" }
    ]
  },
  {
    "id": "nineteen", "word": "nineteen", "phonetic": "/ˌnaɪnˈtiːn/", "unit": 13,
    "senses": [
      { "pos": "num.", "zh": "十九，十九个" }
    ]
  },
  {
    "id": "patent", "word": "patent", "phonetic": "/ˈpætnt/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "专利（权）" },
      { "pos": "v.", "zh": "获得…的专利" }
    ]
  },
  {
    "id": "native", "word": "native", "phonetic": "/ˈneɪtɪv/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "本土的" },
      { "pos": "n.", "zh": "本地人" }
    ]
  },
  {
    "id": "fair", "word": "fair", "phonetic": "/feə/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "公平的；相当的" },
      { "pos": "n.", "zh": "定期集市；博览会" }
    ]
  },
  {
    "id": "missing", "word": "missing", "phonetic": "/ˈmɪsɪŋ/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "失踪的，找不到的；缺少的" }
    ]
  },
  {
    "id": "buffet", "word": "buffet", "phonetic": "/bəˈfeɪ/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "自助餐" }
    ]
  },
  {
    "id": "cornerstone", "word": "cornerstone", "phonetic": "/ˈkɔːrnərstoʊn/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "基石，基础" }
    ]
  },
  {
    "id": "downstairs", "word": "downstairs", "phonetic": "/daʊnˈsteəz/", "unit": 13,
    "senses": [
      { "pos": "adv.", "zh": "在楼下" },
      { "pos": "adj.", "zh": "楼下的" }
    ]
  },
  {
    "id": "documentary", "word": "documentary", "phonetic": "/ˌdɑːkjuˈmentri/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "纪录片" },
      { "pos": "adj.", "zh": "文件的，纪实的" }
    ]
  },
  {
    "id": "shout", "word": "shout", "phonetic": "/ʃaʊt/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "呼喊，喊叫" },
      { "pos": "v.", "zh": "呼喊，喊叫" }
    ]
  },
  {
    "id": "fit", "word": "fit", "phonetic": "/fɪt/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "适合；安装" },
      { "pos": "adj.", "zh": "健康的；合适的" }
    ]
  },
  {
    "id": "complain", "word": "complain", "phonetic": "/kəmˈpleɪn/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "抱怨，诉苦；控告" }
    ]
  },
  {
    "id": "strict", "word": "strict", "phonetic": "/strɪkt/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "严格的；严谨的" }
    ]
  },
  {
    "id": "summer", "word": "summer", "phonetic": "/ˈsʌmə/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "夏，夏季" }
    ]
  },
  {
    "id": "trap", "word": "trap", "phonetic": "/træp/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "陷阱；诡计" },
      { "pos": "v.", "zh": "诱骗；使困住" }
    ]
  },
  {
    "id": "gender", "word": "gender", "phonetic": "/ˈdʒendər/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "性别" }
    ]
  },
  {
    "id": "fan", "word": "fan", "phonetic": "/fæn/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "扇子，风扇" },
      { "pos": "n.", "zh": "（运动等）狂热爱好者" },
      { "pos": "v.", "zh": "扇" }
    ]
  },
  {
    "id": "blossom", "word": "blossom", "phonetic": "/ˈblɒsəm/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "花，开花" },
      { "pos": "v.", "zh": "开花" }
    ]
  },
  {
    "id": "center", "word": "center", "phonetic": "/ˈsentə/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "中心；中枢" },
      { "pos": "v.", "zh": "集中" }
    ]
  },
  {
    "id": "internet", "word": "internet", "phonetic": "/ˈɪntərnet/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "互联网，因特网" }
    ]
  },
  {
    "id": "dear", "word": "dear", "phonetic": "/dɪə/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "亲爱的；（英）昂贵的" },
      { "pos": "int.", "zh": "啊，哎呀" }
    ]
  },
  {
    "id": "bake", "word": "bake", "phonetic": "/beɪk/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "烤，烘，焙；烧硬" }
    ]
  },
  {
    "id": "lunch", "word": "lunch", "phonetic": "/lʌntʃ/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "午餐，（美）便餐" }
    ]
  },
  {
    "id": "voltage", "word": "voltage", "phonetic": "/ˈvəʊltɪdʒ/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "电压" }
    ]
  },
  {
    "id": "nod", "word": "nod", "phonetic": "/nɒd/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "点头；点头表示；打盹" },
      { "pos": "n.", "zh": "点头" }
    ]
  },
  {
    "id": "incident", "word": "incident", "phonetic": "/ˈɪnsɪdənt/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "发生的事；事件" }
    ]
  },
  {
    "id": "comrade", "word": "comrade", "phonetic": "/ˈkɒmreɪd/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "同志，亲密的同伴" }
    ]
  },
  {
    "id": "hunt", "word": "hunt", "phonetic": "/hʌnt/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "打猎；搜寻" },
      { "pos": "v.", "zh": "追猎" }
    ]
  },
  {
    "id": "bomb", "word": "bomb", "phonetic": "/bɒm/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "炸弹" },
      { "pos": "v.", "zh": "轰炸" }
    ]
  },
  {
    "id": "flower", "word": "flower", "phonetic": "/ˈflaʊə/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "花，花卉" },
      { "pos": "v.", "zh": "开花" }
    ]
  },
  {
    "id": "few", "word": "few", "phonetic": "/fjuː/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "很少的；（前面加 a）几个" },
      { "pos": "pron.", "zh": "很少人（或事物）" }
    ]
  },
  {
    "id": "August", "word": "August", "phonetic": "/ˈɔːɡəst/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "八月" }
    ]
  },
  {
    "id": "club", "word": "club", "phonetic": "/klʌb/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "俱乐部，夜总会" }
    ]
  },
  {
    "id": "place", "word": "place", "phonetic": "/pleɪs/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "地方，地点；住所" },
      { "pos": "v.", "zh": "放置" }
    ]
  },
  {
    "id": "receive", "word": "receive", "phonetic": "/rɪˈsiːv/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "收到；得到；接待" }
    ]
  },
  {
    "id": "story", "word": "story", "phonetic": "/ˈstɔːri/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "故事，小说，传说" },
      { "pos": "n.", "zh": "（房屋的）楼层" }
    ]
  },
  {
    "id": "emotional", "word": "emotional", "phonetic": "/ɪˈməʊʃənl/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "感情的，情绪的" }
    ]
  },
  {
    "id": "ache", "word": "ache", "phonetic": "/eɪk/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "痛；想念" },
      { "pos": "n.", "zh": "疼痛" }
    ]
  },
  {
    "id": "oil", "word": "oil", "phonetic": "/ɔɪl/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "油；石油" },
      { "pos": "v.", "zh": "加油于" }
    ]
  },
  {
    "id": "period", "word": "period", "phonetic": "/ˈpɪəriəd/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "时期；学时；句号" }
    ]
  },
  {
    "id": "password", "word": "password", "phonetic": "/ˈpæswɜːrd/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "密码，口令" }
    ]
  },
  {
    "id": "business", "word": "business", "phonetic": "/ˈbɪznɪs/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "商业，生意；事务" }
    ]
  },
  {
    "id": "doctorate", "word": "doctorate", "phonetic": "/ˈdɑːktərət/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "博士学位" }
    ]
  },
  {
    "id": "craft", "word": "craft", "phonetic": "/krɑːft/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "工艺；手艺，行业" }
    ]
  },
  {
    "id": "earnest", "word": "earnest", "phonetic": "/ˈɜːnɪst/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "认真的，诚恳的" }
    ]
  },
  {
    "id": "negate", "word": "negate", "phonetic": "/nɪˈɡeɪt/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "否定；使无效" }
    ]
  },
  {
    "id": "tooth", "word": "tooth", "phonetic": "/tuːθ/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "牙齿" }
    ]
  },
  {
    "id": "fright", "word": "fright", "phonetic": "/fraɪt/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "惊吓，恐怖" }
    ]
  },
  {
    "id": "compensate", "word": "compensate", "phonetic": "/ˈkɑːmpenseɪt/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "补偿，赔偿" }
    ]
  },
  {
    "id": "arouse", "word": "arouse", "phonetic": "/əˈraʊz/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "引起，唤起；唤醒" }
    ]
  },
  {
    "id": "interact", "word": "interact", "phonetic": "/ˌɪntərˈækt/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "互相作用；互动，交流" }
    ]
  },
  {
    "id": "devil", "word": "devil", "phonetic": "/ˈdevl/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "魔鬼，恶魔" }
    ]
  },
  {
    "id": "strap", "word": "strap", "phonetic": "/stræp/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "带子" },
      { "pos": "v.", "zh": "捆扎" }
    ]
  },
  {
    "id": "decorate", "word": "decorate", "phonetic": "/ˈdekəreɪt/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "装饰，装潢，修饰" }
    ]
  },
  {
    "id": "reception", "word": "reception", "phonetic": "/rɪˈsepʃən/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "接待；招待会；接受" }
    ]
  },
  {
    "id": "web", "word": "web", "phonetic": "/web/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "（万维）网；蜘蛛网" }
    ]
  },
  {
    "id": "metric", "word": "metric", "phonetic": "/ˈmetrɪk/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "公制的，米制的" }
    ]
  },
  {
    "id": "theory", "word": "theory", "phonetic": "/ˈθɪəri/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "理论；学说；意见" }
    ]
  },
  {
    "id": "birthday", "word": "birthday", "phonetic": "/ˈbɜːθdeɪ/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "生日，诞生的日期" }
    ]
  },
  {
    "id": "cabinet", "word": "cabinet", "phonetic": "/ˈkæbɪnɪt/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "橱，柜；内阁" }
    ]
  },
  {
    "id": "pay", "word": "pay", "phonetic": "/peɪ/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "支付；给予（注意等）；值得，有好处" },
      { "pos": "n.", "zh": "工资，薪水" }
    ]
  },
  {
    "id": "end", "word": "end", "phonetic": "/end/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "末尾，末端；结束；目的" },
      { "pos": "v.", "zh": "结束" }
    ]
  },
  {
    "id": "girl", "word": "girl", "phonetic": "/ɡɜːl/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "女孩子，姑娘；女儿" }
    ]
  },
  {
    "id": "send", "word": "send", "phonetic": "/send/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "送，寄发；派遣" }
    ]
  },
  {
    "id": "scent", "word": "scent", "phonetic": "/sent/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "气味，香味；香水" }
    ]
  },
  {
    "id": "factor", "word": "factor", "phonetic": "/ˈfæktə/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "因素；因子，系数" }
    ]
  },
  {
    "id": "industrial", "word": "industrial", "phonetic": "/ɪnˈdʌstriəl/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "工业的；产业的" }
    ]
  },
  {
    "id": "drill", "word": "drill", "phonetic": "/drɪl/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "钻头；操练" },
      { "pos": "v.", "zh": "钻孔" }
    ]
  },
  {
    "id": "clarification", "word": "clarification", "phonetic": "/ˌklærəfɪˈkeɪʃn/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "澄清，说明" }
    ]
  },
  {
    "id": "unity", "word": "unity", "phonetic": "/ˈjuːnɪti/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "单一；统一；团结" }
    ]
  },
  {
    "id": "grammar", "word": "grammar", "phonetic": "/ˈɡræmə/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "语法；语法书" }
    ]
  },
  {
    "id": "despite", "word": "despite", "phonetic": "/dɪsˈpaɪt/", "unit": 13,
    "senses": [
      { "pos": "prep.", "zh": "不管，不顾" }
    ]
  },
  {
    "id": "mercy", "word": "mercy", "phonetic": "/ˈmɜːsi/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "仁慈，慈悲，恩惠" }
    ]
  },
  {
    "id": "witness", "word": "witness", "phonetic": "/ˈwɪtnɪs/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "目击者，证人" },
      { "pos": "v.", "zh": "目击，见证" }
    ]
  },
  {
    "id": "bind", "word": "bind", "phonetic": "/baɪnd/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "捆绑；包扎；装订" }
    ]
  },
  {
    "id": "fingerprint", "word": "fingerprint", "phonetic": "/ˈfɪŋɡərprɪnt/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "指纹" }
    ]
  },
  {
    "id": "crowd", "word": "crowd", "phonetic": "/kraʊd/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "人群；大众" },
      { "pos": "v.", "zh": "挤满；聚集" }
    ]
  },
  {
    "id": "mind", "word": "mind", "phonetic": "/maɪnd/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "头脑，思想；主意" },
      { "pos": "v.", "zh": "介意，在乎；当心" }
    ]
  },
  {
    "id": "empress", "word": "empress", "phonetic": "/ˈemprəs/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "皇后，女皇" }
    ]
  },
  {
    "id": "quite", "word": "quite", "phonetic": "/kwaɪt/", "unit": 13,
    "senses": [
      { "pos": "adv.", "zh": "完全；相当；的确" }
    ]
  },
  {
    "id": "nurse", "word": "nurse", "phonetic": "/nɜːs/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "护士；保姆" },
      { "pos": "v.", "zh": "护理，看护" }
    ]
  },
  {
    "id": "cast", "word": "cast", "phonetic": "/kɑːst/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "投，扔；投射（光、影等）；选派（演员）" },
      { "pos": "n.", "zh": "全体演员" }
    ]
  },
  {
    "id": "overseas", "word": "overseas", "phonetic": "/ˌəʊvəˈsiːz/", "unit": 13,
    "senses": [
      { "pos": "adv.", "zh": "海外" },
      { "pos": "adj.", "zh": "在海外的" }
    ]
  },
  {
    "id": "choose", "word": "choose", "phonetic": "/tʃuːz/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "选择，挑选；情愿" }
    ]
  },
  {
    "id": "dioxide", "word": "dioxide", "phonetic": "/daɪˈɑːksaɪd/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "二氧化物" }
    ]
  },
  {
    "id": "minority", "word": "minority", "phonetic": "/maɪˈnɒrɪti/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "少数；少数民族" }
    ]
  },
  {
    "id": "refine", "word": "refine", "phonetic": "/rɪˈfaɪn/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "精炼，提纯" }
    ]
  },
  {
    "id": "ace", "word": "ace", "phonetic": "/eɪs/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "高手，能手；（纸牌的）A" }
    ]
  },
  {
    "id": "lovely", "word": "lovely", "phonetic": "/ˈlʌvli/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "可爱的；令人愉快的" }
    ]
  },
  {
    "id": "classmate", "word": "classmate", "phonetic": "/ˈklɑːsmeɪt/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "同班同学" }
    ]
  },
  {
    "id": "stiff", "word": "stiff", "phonetic": "/stɪf/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "硬的；僵直的" }
    ]
  },
  {
    "id": "mechanical", "word": "mechanical", "phonetic": "/mɪˈkænɪkl/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "机械的；力学的" }
    ]
  },
  {
    "id": "magnificent", "word": "magnificent", "phonetic": "/mæɡˈnɪfɪsnt/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "壮丽的；华丽的" }
    ]
  },
  {
    "id": "violent", "word": "violent", "phonetic": "/ˈvaɪələnt/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "猛烈的；狂暴的" }
    ]
  },
  {
    "id": "chimney", "word": "chimney", "phonetic": "/ˈtʃɪmni/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "烟囱，烟筒；玻璃罩" }
    ]
  },
  {
    "id": "protest", "word": "protest", "phonetic": "v. /prəˈtest/；n. /ˈprəʊtest/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "抗议" },
      { "pos": "n.", "zh": "抗议" }
    ]
  },
  {
    "id": "funeral", "word": "funeral", "phonetic": "/ˈfjuːnərəl/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "葬礼，丧礼，丧葬" }
    ]
  },
  {
    "id": "transplant", "word": "transplant", "phonetic": "v. /trænsˈplænt/；n. /ˈtrænsplænt/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "移植，移栽" },
      { "pos": "n.", "zh": "（器官的）移植" }
    ]
  },
  {
    "id": "reference", "word": "reference", "phonetic": "/ˈrefrəns/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "参考；提及；推荐信；参考文献" }
    ]
  },
  {
    "id": "advance", "word": "advance", "phonetic": "/ədˈvɑːns/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "前进；提高" },
      { "pos": "n.", "zh": "进展" }
    ]
  },
  {
    "id": "cure", "word": "cure", "phonetic": "/kjʊə/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "治愈；消除（弊病）" },
      { "pos": "n.", "zh": "治疗方法；治愈" }
    ]
  },
  {
    "id": "brilliance", "word": "brilliance", "phonetic": "/ˈbrɪliəns/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "光辉；卓越的才华" }
    ]
  },
  {
    "id": "sound", "word": "sound", "phonetic": "/saʊnd/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "声音" },
      { "pos": "v.", "zh": "响，发声；听起来" },
      { "pos": "adj.", "zh": "健康的；完好的" }
    ]
  },
  {
    "id": "could", "word": "could", "phonetic": "/kʊd/", "unit": 13,
    "senses": [
      { "pos": "aux.", "zh": "能，可以（can 的过去式）" }
    ]
  },
  {
    "id": "storm", "word": "storm", "phonetic": "/stɔːm/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "风暴；暴（风）雨" }
    ]
  },
  {
    "id": "consult", "word": "consult", "phonetic": "/kənˈsʌlt/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "请教，查阅" }
    ]
  },
  {
    "id": "woman", "word": "woman", "phonetic": "/ˈwʊmən/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "妇女，女人，女性" }
    ]
  },
  {
    "id": "congress", "word": "congress", "phonetic": "/ˈkɒŋɡres/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "大会；国会，议会" }
    ]
  },
  {
    "id": "embassy", "word": "embassy", "phonetic": "/ˈembəsi/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "大使馆" }
    ]
  },
  {
    "id": "cheap", "word": "cheap", "phonetic": "/tʃiːp/", "unit": 13,
    "senses": [
      { "pos": "adj.", "zh": "廉价的；劣质的" }
    ]
  },
  {
    "id": "identify", "word": "identify", "phonetic": "/aɪˈdentɪfaɪ/", "unit": 13,
    "senses": [
      { "pos": "v.", "zh": "认出，识别，鉴定" }
    ]
  },
  {
    "id": "environment", "word": "environment", "phonetic": "/ɪnˈvaɪərənmənt/", "unit": 13,
    "senses": [
      { "pos": "n.", "zh": "环境，外界；围绕" }
    ]
  },
  // ==================== List 14 ====================
  {
    "id": "hi", "word": "hi", "phonetic": "/haɪ/", "unit": 14,
    "senses": [
      { "pos": "int.", "zh": "嗨（表示问候等）" }
    ]
  },
  {
    "id": "emphasize", "word": "emphasize", "phonetic": "/ˈemfəsaɪz/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "强调，着重" }
    ]
  },
  {
    "id": "nevertheless", "word": "nevertheless", "phonetic": "/ˌnevəðəˈles/", "unit": 14,
    "senses": [
      { "pos": "conj.", "zh": "然而" },
      { "pos": "adv.", "zh": "仍然" }
    ]
  },
  {
    "id": "somewhat", "word": "somewhat", "phonetic": "/ˈsʌmwɒt/", "unit": 14,
    "senses": [
      { "pos": "pron.", "zh": "一点儿" },
      { "pos": "adv.", "zh": "有点" }
    ]
  },
  {
    "id": "shine", "word": "shine", "phonetic": "/ʃaɪn/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "照耀，发光" },
      { "pos": "n.", "zh": "光" }
    ]
  },
  {
    "id": "maybe", "word": "maybe", "phonetic": "/ˈmeɪbi/", "unit": 14,
    "senses": [
      { "pos": "adv.", "zh": "大概，或许；也许" }
    ]
  },
  {
    "id": "anniversary", "word": "anniversary", "phonetic": "/ˌænɪˈvɜːrsəri/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "周年纪念日" }
    ]
  },
  {
    "id": "deliver", "word": "deliver", "phonetic": "/dɪˈlɪvə/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "投递，送交；发表" }
    ]
  },
  {
    "id": "comparable", "word": "comparable", "phonetic": "/ˈkɑːmpərəbl/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "类似的，可比较的" }
    ]
  },
  {
    "id": "bird", "word": "bird", "phonetic": "/bɜːd/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "鸟，禽" }
    ]
  },
  {
    "id": "resent", "word": "resent", "phonetic": "/rɪˈzent/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "怨恨，对…感到气愤" }
    ]
  },
  {
    "id": "castle", "word": "castle", "phonetic": "/ˈkæsl/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "城堡；巨大建筑物" }
    ]
  },
  {
    "id": "trifle", "word": "trifle", "phonetic": "/ˈtraɪfl/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "小事，琐事；少许" }
    ]
  },
  {
    "id": "like", "word": "like", "phonetic": "/laɪk/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "喜欢；喜爱；希望" },
      { "pos": "prep.", "zh": "像，如；像要" }
    ]
  },
  {
    "id": "pub", "word": "pub", "phonetic": "/pʌb/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "（英国的）酒吧，酒馆" }
    ]
  },
  {
    "id": "proclaim", "word": "proclaim", "phonetic": "/prəˈkleɪm/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "宣告，宣布；表明" }
    ]
  },
  {
    "id": "fold", "word": "fold", "phonetic": "/fəʊld/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "折叠；合拢" },
      { "pos": "n.", "zh": "褶" }
    ]
  },
  {
    "id": "find", "word": "find", "phonetic": "/faɪnd/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "找到；发现；觉得，认为" }
    ]
  },
  {
    "id": "hell", "word": "hell", "phonetic": "/hel/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "地狱；极大的痛苦" }
    ]
  },
  {
    "id": "armament", "word": "armament", "phonetic": "/ˈɑːrməmənt/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "军备，武器" }
    ]
  },
  {
    "id": "attic", "word": "attic", "phonetic": "/ˈætɪk/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "阁楼" }
    ]
  },
  {
    "id": "dance", "word": "dance", "phonetic": "/ˈdɑːns/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "跳舞；摇晃" },
      { "pos": "n.", "zh": "舞" }
    ]
  },
  {
    "id": "abstract", "word": "abstract", "phonetic": "/ˈæbstrækt/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "抽象的" },
      { "pos": "n.", "zh": "（论文等的）摘要" }
    ]
  },
  {
    "id": "divide", "word": "divide", "phonetic": "/dɪˈvaɪd/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "分；分配；分开" }
    ]
  },
  {
    "id": "religion", "word": "religion", "phonetic": "/rɪˈlɪdʒən/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "宗教；宗教信仰" }
    ]
  },
  {
    "id": "fabric", "word": "fabric", "phonetic": "/ˈfæbrɪk/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "织物，纺织品；结构" }
    ]
  },
  {
    "id": "plural", "word": "plural", "phonetic": "/ˈplʊərəl/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "复数的" },
      { "pos": "n.", "zh": "复数" }
    ]
  },
  {
    "id": "reserve", "word": "reserve", "phonetic": "/rɪˈzɜːv/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "预订；保留" },
      { "pos": "n.", "zh": "储备；（动植物）保护区" }
    ]
  },
  {
    "id": "alter", "word": "alter", "phonetic": "/ˈɔːltə/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "改变，变更；改做" }
    ]
  },
  {
    "id": "recommend", "word": "recommend", "phonetic": "/rekəˈmend/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "推荐，介绍；劝告" }
    ]
  },
  {
    "id": "solution", "word": "solution", "phonetic": "/səˈljuːʃən/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "解决办法；答案；溶液" }
    ]
  },
  {
    "id": "possibility", "word": "possibility", "phonetic": "/ˌpɒsɪˈbɪlɪti/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "可能；可能的事" }
    ]
  },
  {
    "id": "downward", "word": "downward", "phonetic": "/ˈdaʊnwəd/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "向下的" },
      { "pos": "adv.", "zh": "向下地" }
    ]
  },
  {
    "id": "outside", "word": "outside", "phonetic": "/ˌaʊtˈsaɪd/", "unit": 14,
    "senses": [
      { "pos": "prep.", "zh": "在…外面" },
      { "pos": "adv.", "zh": "在外面，向外面" },
      { "pos": "n.", "zh": "外部；外表" },
      { "pos": "adj.", "zh": "外部的" }
    ]
  },
  {
    "id": "bin", "word": "bin", "phonetic": "/bɪn/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "箱子；垃圾箱" }
    ]
  },
  {
    "id": "contact", "word": "contact", "phonetic": "/ˈkɒntækt/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "接触；联系；人脉" },
      { "pos": "v.", "zh": "与…联系" }
    ]
  },
  {
    "id": "handwriting", "word": "handwriting", "phonetic": "/ˈhændˌraɪtɪŋ/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "笔迹，手迹，书法" }
    ]
  },
  {
    "id": "area", "word": "area", "phonetic": "/ˈeəriə/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "面积；地区；领域" }
    ]
  },
  {
    "id": "equipment", "word": "equipment", "phonetic": "/ɪˈkwɪpmənt/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "装备，设备，配备" }
    ]
  },
  {
    "id": "improve", "word": "improve", "phonetic": "/ɪmˈpruːv/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "使更好；改善" }
    ]
  },
  {
    "id": "pipe", "word": "pipe", "phonetic": "/paɪp/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "管子，导管；烟斗" }
    ]
  },
  {
    "id": "finally", "word": "finally", "phonetic": "/ˈfaɪnəli/", "unit": 14,
    "senses": [
      { "pos": "adv.", "zh": "最后，终于；（列举时）最后一点" }
    ]
  },
  {
    "id": "interval", "word": "interval", "phonetic": "/ˈɪntəvəl/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "间隔；休息；间距" }
    ]
  },
  {
    "id": "man", "word": "man", "phonetic": "/mæn/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "男人；人；人类" }
    ]
  },
  {
    "id": "pace", "word": "pace", "phonetic": "/peɪs/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "步，步速" },
      { "pos": "v.", "zh": "踱步" }
    ]
  },
  {
    "id": "start", "word": "start", "phonetic": "/stɑːt/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "开始；出发；跳起" },
      { "pos": "n.", "zh": "开始" }
    ]
  },
  {
    "id": "knowledge", "word": "knowledge", "phonetic": "/ˈnɒlɪdʒ/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "知识，学识；知道" }
    ]
  },
  {
    "id": "estate", "word": "estate", "phonetic": "/ɪˈsteɪt/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "房地产；庄园；遗产" }
    ]
  },
  {
    "id": "imply", "word": "imply", "phonetic": "/ɪmˈplaɪ/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "暗示，意指" }
    ]
  },
  {
    "id": "accountable", "word": "accountable", "phonetic": "/əˈkaʊntəbl/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "负有责任的" }
    ]
  },
  {
    "id": "regardless", "word": "regardless", "phonetic": "/rɪˈɡɑːdlɪs/", "unit": 14,
    "senses": [
      { "pos": "adv.", "zh": "不顾一切地" }
    ]
  },
  {
    "id": "pat", "word": "pat", "phonetic": "/pæt/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "轻拍" },
      { "pos": "v.", "zh": "轻拍" }
    ]
  },
  {
    "id": "gallery", "word": "gallery", "phonetic": "/ˈɡæləri/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "长廊，游廊；画廊" }
    ]
  },
  {
    "id": "layout", "word": "layout", "phonetic": "/ˈleɪˌaʊt/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "布局，安排，设计" }
    ]
  },
  {
    "id": "incidence", "word": "incidence", "phonetic": "/ˈɪnsɪdəns/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "发生率" }
    ]
  },
  {
    "id": "wrap", "word": "wrap", "phonetic": "/ræp/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "裹，包，捆" },
      { "pos": "n.", "zh": "披肩" }
    ]
  },
  {
    "id": "sail", "word": "sail", "phonetic": "/seɪl/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "帆；船" },
      { "pos": "v.", "zh": "航行" }
    ]
  },
  {
    "id": "commit", "word": "commit", "phonetic": "/kəˈmɪt/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "犯（错误）；干（坏事）；承诺；投入" }
    ]
  },
  {
    "id": "December", "word": "December", "phonetic": "/dɪˈsembə/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "十二月" }
    ]
  },
  {
    "id": "hot", "word": "hot", "phonetic": "/hɒt/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "热的；刺激的；辣的" }
    ]
  },
  {
    "id": "venture", "word": "venture", "phonetic": "/ˈventʃə/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "冒险" },
      { "pos": "v.", "zh": "冒险；敢于" }
    ]
  },
  {
    "id": "bend", "word": "bend", "phonetic": "/bend/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "（使）弯曲；弯腰" },
      { "pos": "n.", "zh": "（道路等的）拐弯处" }
    ]
  },
  {
    "id": "cowardice", "word": "cowardice", "phonetic": "/ˈkaʊərdɪs/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "胆小，懦弱" }
    ]
  },
  {
    "id": "echo", "word": "echo", "phonetic": "/ˈekəʊ/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "回声，反响" },
      { "pos": "v.", "zh": "重复" }
    ]
  },
  {
    "id": "copy", "word": "copy", "phonetic": "/ˈkɒpi/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "抄件；（一）本，（一）份" },
      { "pos": "v.", "zh": "抄写，复制" }
    ]
  },
  {
    "id": "tree", "word": "tree", "phonetic": "/triː/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "树" }
    ]
  },
  {
    "id": "column", "word": "column", "phonetic": "/ˈkɒləm/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "柱，圆柱；（报刊的）专栏；纵行，列" }
    ]
  },
  {
    "id": "parade", "word": "parade", "phonetic": "/pəˈreɪd/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "游行；检阅" },
      { "pos": "v.", "zh": "游行" }
    ]
  },
  {
    "id": "play", "word": "play", "phonetic": "/pleɪ/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "玩；演奏；参加（比赛）；扮演" },
      { "pos": "n.", "zh": "戏剧，剧本；玩耍" }
    ]
  },
  {
    "id": "jazz", "word": "jazz", "phonetic": "/dʒæz/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "爵士音乐，爵士舞曲" }
    ]
  },
  {
    "id": "devote", "word": "devote", "phonetic": "/dɪˈvəʊt/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "将…奉献，致力于" }
    ]
  },
  {
    "id": "midday", "word": "midday", "phonetic": "/ˌmɪdˈdeɪ/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "正午，中午（同 noon）" }
    ]
  },
  {
    "id": "cigar", "word": "cigar", "phonetic": "/sɪˈɡɑːr/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "雪茄烟" }
    ]
  },
  {
    "id": "surprise", "word": "surprise", "phonetic": "/səˈpraɪz/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "使惊奇" },
      { "pos": "n.", "zh": "惊奇；意想不到的事" }
    ]
  },
  {
    "id": "responsibility", "word": "responsibility", "phonetic": "/rɪsˌpɒnsəˈbɪlɪti/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "责任（心）；职责" }
    ]
  },
  {
    "id": "card", "word": "card", "phonetic": "/kɑːd/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "卡，卡片，名片" }
    ]
  },
  {
    "id": "learned", "word": "learned", "phonetic": "/ˈlɜːnɪd/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "有学问的；学术上的" }
    ]
  },
  {
    "id": "jet lag", "word": "jet lag", "phonetic": "/ˈdʒet læɡ/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "时差反应" }
    ]
  },
  {
    "id": "innovate", "word": "innovate", "phonetic": "/ˈɪnəveɪt/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "创新，改革" }
    ]
  },
  {
    "id": "behind", "word": "behind", "phonetic": "/bɪˈhaɪnd/", "unit": 14,
    "senses": [
      { "pos": "prep.", "zh": "在…后面；落后于" },
      { "pos": "adv.", "zh": "在后面；落后" }
    ]
  },
  {
    "id": "dye", "word": "dye", "phonetic": "/daɪ/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "染" },
      { "pos": "n.", "zh": "染料；染色" }
    ]
  },
  {
    "id": "delicate", "word": "delicate", "phonetic": "/ˈdelɪkɪt/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "纤细的；易碎的；精致的；微妙的" }
    ]
  },
  {
    "id": "signal", "word": "signal", "phonetic": "/ˈsɪɡnl/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "信号" },
      { "pos": "v.", "zh": "发信号" }
    ]
  },
  {
    "id": "due", "word": "due", "phonetic": "/djuː/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "预期的；到期的；应付的；（和 to 连用）由于" }
    ]
  },
  {
    "id": "meantime", "word": "meantime", "phonetic": "/ˌmiːnˈtaɪm/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "其时，其间" }
    ]
  },
  {
    "id": "van", "word": "van", "phonetic": "/væn/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "厢式货车，面包车" }
    ]
  },
  {
    "id": "monument", "word": "monument", "phonetic": "/ˈmɒnjʊmənt/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "纪念碑；纪念馆" }
    ]
  },
  {
    "id": "occupation", "word": "occupation", "phonetic": "/ˌɒkjʊˈpeɪʃən/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "占领，占据；职业" }
    ]
  },
  {
    "id": "prevail", "word": "prevail", "phonetic": "/prɪˈveɪl/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "胜，优胜；流行" }
    ]
  },
  {
    "id": "us", "word": "us", "phonetic": "/ʌs/", "unit": 14,
    "senses": [
      { "pos": "pron.", "zh": "我们（作宾语）" }
    ]
  },
  {
    "id": "countryside", "word": "countryside", "phonetic": "/ˈkʌntrisaɪd/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "乡下，农村" }
    ]
  },
  {
    "id": "piano", "word": "piano", "phonetic": "/pɪˈænəʊ/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "钢琴" }
    ]
  },
  {
    "id": "worry", "word": "worry", "phonetic": "/ˈwʌri/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "（使）担心，（使）发愁" },
      { "pos": "n.", "zh": "担心；令人担忧的事" }
    ]
  },
  {
    "id": "almost", "word": "almost", "phonetic": "/ˈɔːlməʊst/", "unit": 14,
    "senses": [
      { "pos": "adv.", "zh": "几乎，差不多（同 nearly）" }
    ]
  },
  {
    "id": "super", "word": "super", "phonetic": "/ˈsjuːpə/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "极好的，超级的" }
    ]
  },
  {
    "id": "affair", "word": "affair", "phonetic": "/əˈfeə/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "事情，事件；事务" }
    ]
  },
  {
    "id": "classical", "word": "classical", "phonetic": "/ˈklæsɪkəl/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "古典的；经典的" }
    ]
  },
  {
    "id": "previous", "word": "previous", "phonetic": "/ˈpriːviəs/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "以前的，先前的" }
    ]
  },
  {
    "id": "belief", "word": "belief", "phonetic": "/bɪˈliːf/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "信任，相信；信念" }
    ]
  },
  {
    "id": "sportsman", "word": "sportsman", "phonetic": "/ˈspɔːtsmən/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "运动员" }
    ]
  },
  {
    "id": "nationwide", "word": "nationwide", "phonetic": "/ˌneɪʃnˈwaɪd/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "全国范围的" },
      { "pos": "adv.", "zh": "在全国" }
    ]
  },
  {
    "id": "integrity", "word": "integrity", "phonetic": "/ɪnˈteɡrəti/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "正直，诚实；完整" }
    ]
  },
  {
    "id": "visa", "word": "visa", "phonetic": "/ˈviːzə/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "签证" }
    ]
  },
  {
    "id": "eggplant", "word": "eggplant", "phonetic": "/ˈeɡplænt/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "茄子" }
    ]
  },
  {
    "id": "fight", "word": "fight", "phonetic": "/faɪt/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "打架；打仗；与…作斗争" },
      { "pos": "n.", "zh": "打架；战斗；斗争" }
    ]
  },
  {
    "id": "recognition", "word": "recognition", "phonetic": "/ˌrekəɡˈnɪʃən/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "认出，识别；承认" }
    ]
  },
  {
    "id": "anger", "word": "anger", "phonetic": "/ˈæŋɡə/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "怒，愤怒" },
      { "pos": "v.", "zh": "使发怒" }
    ]
  },
  {
    "id": "china", "word": "china", "phonetic": "/ˈtʃaɪnə/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "瓷器，瓷料" },
      { "pos": "n.", "zh": "（首字母大写）中国" }
    ]
  },
  {
    "id": "allow", "word": "allow", "phonetic": "/əˈlaʊ/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "允许，准许" }
    ]
  },
  {
    "id": "inland", "word": "inland", "phonetic": "/ˈɪnlænd/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "内陆的，内地的" },
      { "pos": "adv.", "zh": "在内陆，向内陆" }
    ]
  },
  {
    "id": "practice", "word": "practice", "phonetic": "/ˈpræktɪs/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "实践；练习；业务" },
      { "pos": "v.", "zh": "练习，实习，训练" }
    ]
  },
  {
    "id": "sight", "word": "sight", "phonetic": "/saɪt/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "视力；看见；景象；（复数）名胜" }
    ]
  },
  {
    "id": "review", "word": "review", "phonetic": "/rɪˈvjuː/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "复习；回顾；评论" },
      { "pos": "n.", "zh": "复习；回顾；评论" }
    ]
  },
  {
    "id": "harsh", "word": "harsh", "phonetic": "/hɑːʃ/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "严厉的；刺耳的" }
    ]
  },
  {
    "id": "organ", "word": "organ", "phonetic": "/ˈɔːɡən/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "器官；机构；管风琴" }
    ]
  },
  {
    "id": "essay", "word": "essay", "phonetic": "/ˈeseɪ/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "短文，散文，小品文" }
    ]
  },
  {
    "id": "partner", "word": "partner", "phonetic": "/ˈpɑːtnə/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "伙伴；搭档；配偶" }
    ]
  },
  {
    "id": "safety", "word": "safety", "phonetic": "/ˈseɪfti/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "安全，保险" }
    ]
  },
  {
    "id": "basement", "word": "basement", "phonetic": "/ˈbeɪsmənt/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "地下室" }
    ]
  },
  {
    "id": "important", "word": "important", "phonetic": "/ɪmˈpɔːtənt/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "重要的；有势力的" }
    ]
  },
  {
    "id": "particle", "word": "particle", "phonetic": "/ˈpɑːtɪkl/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "粒子，微粒" }
    ]
  },
  {
    "id": "bureau", "word": "bureau", "phonetic": "/ˈbjʊərəʊ/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "局，司，处；社，所" }
    ]
  },
  {
    "id": "carrier", "word": "carrier", "phonetic": "/ˈkæriə/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "运输公司；运载工具；（疾病）携带者" }
    ]
  },
  {
    "id": "clarify", "word": "clarify", "phonetic": "/ˈklærɪfaɪ/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "澄清，阐明" }
    ]
  },
  {
    "id": "unless", "word": "unless", "phonetic": "/ʌnˈles/", "unit": 14,
    "senses": [
      { "pos": "conj.", "zh": "除非，如果不" }
    ]
  },
  {
    "id": "guarantee", "word": "guarantee", "phonetic": "/ˌɡærənˈtiː/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "保证，担保" },
      { "pos": "n.", "zh": "保证；保修单" }
    ]
  },
  {
    "id": "horn", "word": "horn", "phonetic": "/hɔːn/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "号角；警报器；角" }
    ]
  },
  {
    "id": "aunt", "word": "aunt", "phonetic": "/ɑːnt/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "伯母，婶母，姑母" }
    ]
  },
  {
    "id": "sense", "word": "sense", "phonetic": "/sens/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "感官；感觉；见识；意义，道理" },
      { "pos": "v.", "zh": "感觉到，意识到" }
    ]
  },
  {
    "id": "south", "word": "south", "phonetic": "/saʊθ/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "南，南方；南部" },
      { "pos": "adj.", "zh": "南方的，南部的" },
      { "pos": "adv.", "zh": "向南" }
    ]
  },
  {
    "id": "age", "word": "age", "phonetic": "/eɪdʒ/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "年龄；时代" },
      { "pos": "v.", "zh": "变老" }
    ]
  },
  {
    "id": "rather", "word": "rather", "phonetic": "/ˈrɑːðə/", "unit": 14,
    "senses": [
      { "pos": "adv.", "zh": "宁可，宁愿；相当" }
    ]
  },
  {
    "id": "reject", "word": "reject", "phonetic": "/rɪˈdʒekt/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "拒绝；丢掉；驳回" }
    ]
  },
  {
    "id": "football", "word": "football", "phonetic": "/ˈfʊtbɔːl/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "足球比赛；足球" }
    ]
  },
  {
    "id": "memorial", "word": "memorial", "phonetic": "/mɪˈmɔːriəl/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "纪念碑，纪念馆" },
      { "pos": "adj.", "zh": "纪念的" }
    ]
  },
  {
    "id": "thrive", "word": "thrive", "phonetic": "/θraɪv/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "兴旺，繁荣，旺盛" }
    ]
  },
  {
    "id": "clerical", "word": "clerical", "phonetic": "/ˈklerɪkl/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "办公室工作的，文书的" }
    ]
  },
  {
    "id": "precious", "word": "precious", "phonetic": "/ˈpreʃəs/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "珍贵的，宝贵的" }
    ]
  },
  {
    "id": "negotiable", "word": "negotiable", "phonetic": "/nɪˈɡoʊʃiəbl/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "可协商的；可转让的" }
    ]
  },
  {
    "id": "warn", "word": "warn", "phonetic": "/wɔːn/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "警告，提醒" }
    ]
  },
  {
    "id": "medicine", "word": "medicine", "phonetic": "/ˈmedɪsn/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "药；医学" }
    ]
  },
  {
    "id": "instance", "word": "instance", "phonetic": "/ˈɪnstəns/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "例子，实例，事例" }
    ]
  },
  {
    "id": "injury", "word": "injury", "phonetic": "/ˈɪndʒəri/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "损害，伤害；受伤处" }
    ]
  },
  {
    "id": "government", "word": "government", "phonetic": "/ˈɡʌvənmənt/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "政府；治理；政治" }
    ]
  },
  {
    "id": "candle", "word": "candle", "phonetic": "/ˈkændl/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "蜡烛；烛形物；烛光" }
    ]
  },
  {
    "id": "plant", "word": "plant", "phonetic": "/plɑːnt/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "植物；工厂" },
      { "pos": "v.", "zh": "栽种" }
    ]
  },
  {
    "id": "withstand", "word": "withstand", "phonetic": "/wɪðˈstænd/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "抵挡，反抗" }
    ]
  },
  {
    "id": "scripture", "word": "scripture", "phonetic": "/ˈskrɪptʃər/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "（宗教的）经文，圣典" }
    ]
  },
  {
    "id": "look", "word": "look", "phonetic": "/lʊk/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "看；看起来" },
      { "pos": "n.", "zh": "看；外表，神情" }
    ]
  },
  {
    "id": "threaten", "word": "threaten", "phonetic": "/ˈθretn/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "威胁，恐吓" }
    ]
  },
  {
    "id": "hit", "word": "hit", "phonetic": "/hɪt/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "打；碰撞" },
      { "pos": "n.", "zh": "打击；风行一时的事物" }
    ]
  },
  {
    "id": "petrol", "word": "petrol", "phonetic": "/ˈpetrəl/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "（英）汽油" }
    ]
  },
  {
    "id": "bachelor", "word": "bachelor", "phonetic": "/ˈbætʃələr/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "学士；单身汉" }
    ]
  },
  {
    "id": "character", "word": "character", "phonetic": "/ˈkærɪktə/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "性格；特性；角色；人物；（汉）字" }
    ]
  },
  {
    "id": "phrase", "word": "phrase", "phonetic": "/freɪz/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "短语；习惯用语" }
    ]
  },
  {
    "id": "nasty", "word": "nasty", "phonetic": "/ˈnæsti/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "令人讨厌的；恶劣的；（伤病）严重的" }
    ]
  },
  {
    "id": "ancient", "word": "ancient", "phonetic": "/ˈeɪnʃənt/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "古代的，古老的" }
    ]
  },
  {
    "id": "mixture", "word": "mixture", "phonetic": "/ˈmɪkstʃə/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "混合；混合物" }
    ]
  },
  {
    "id": "command", "word": "command", "phonetic": "/kəˈmɑːnd/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "命令，指挥" },
      { "pos": "n.", "zh": "命令；掌握，运用能力" }
    ]
  },
  {
    "id": "perfect", "word": "perfect", "phonetic": "/ˈpɜːfɪkt/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "完美的；完全的" }
    ]
  },
  {
    "id": "whisper", "word": "whisper", "phonetic": "/ˈwɪspə/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "低声说" },
      { "pos": "n.", "zh": "低语，耳语" }
    ]
  },
  {
    "id": "anxiety", "word": "anxiety", "phonetic": "/æŋˈzaɪəti/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "焦虑，忧虑；渴望" }
    ]
  },
  {
    "id": "level", "word": "level", "phonetic": "/ˈlevəl/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "水平，水准；级别；水平面" },
      { "pos": "adj.", "zh": "水平的，平坦的" }
    ]
  },
  {
    "id": "stability", "word": "stability", "phonetic": "/stəˈbɪlɪti/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "稳定，稳定性，巩固" }
    ]
  },
  {
    "id": "crawl", "word": "crawl", "phonetic": "/krɔːl/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "爬，爬行" }
    ]
  },
  {
    "id": "slogan", "word": "slogan", "phonetic": "/ˈsləʊɡən/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "标语，口号" }
    ]
  },
  {
    "id": "logo", "word": "logo", "phonetic": "/ˈloʊɡoʊ/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "标志，徽标" }
    ]
  },
  {
    "id": "notify", "word": "notify", "phonetic": "/ˈnoʊtɪfaɪ/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "通知，告知" }
    ]
  },
  {
    "id": "stiffen", "word": "stiffen", "phonetic": "/ˈstɪfn/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "使硬；使僵硬" }
    ]
  },
  {
    "id": "maintenance", "word": "maintenance", "phonetic": "/ˈmeɪntɪnəns/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "维持，保持；维修" }
    ]
  },
  {
    "id": "athlete", "word": "athlete", "phonetic": "/ˈæθliːt/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "运动员；田径运动员" }
    ]
  },
  {
    "id": "adult", "word": "adult", "phonetic": "/ˈædʌlt/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "成年人" },
      { "pos": "adj.", "zh": "成年的" }
    ]
  },
  {
    "id": "occasional", "word": "occasional", "phonetic": "/əˈkeɪʒənəl/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "偶尔的，不经常的" }
    ]
  },
  {
    "id": "happy", "word": "happy", "phonetic": "/ˈhæpi/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "快乐的；幸福的" }
    ]
  },
  {
    "id": "slice", "word": "slice", "phonetic": "/slaɪs/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "薄片，切片；部分" },
      { "pos": "v.", "zh": "把…切成片" }
    ]
  },
  {
    "id": "figure", "word": "figure", "phonetic": "/ˈfɪɡə/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "数字；人物；体形；图形" },
      { "pos": "v.", "zh": "认为；（和 out 连用）弄明白" }
    ]
  },
  {
    "id": "waitress", "word": "waitress", "phonetic": "/ˈweɪtrəs/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "女服务员，女侍者" }
    ]
  },
  {
    "id": "blouse", "word": "blouse", "phonetic": "/blaʊs/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "女衬衫" }
    ]
  },
  {
    "id": "eye", "word": "eye", "phonetic": "/aɪ/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "眼睛；眼力；鉴赏力" }
    ]
  },
  {
    "id": "fun", "word": "fun", "phonetic": "/fʌn/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "乐趣，娱乐；玩笑" }
    ]
  },
  {
    "id": "surroundings", "word": "surroundings", "phonetic": "/səˈraʊndɪŋz/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "周围的事物，环境" }
    ]
  },
  {
    "id": "restore", "word": "restore", "phonetic": "/rɪsˈtɔː/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "恢复；归还；修补" }
    ]
  },
  {
    "id": "detect", "word": "detect", "phonetic": "/dɪˈtekt/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "察觉，发觉；侦察" }
    ]
  },
  {
    "id": "liable", "word": "liable", "phonetic": "/ˈlaɪəbl/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "易于…的；负有法律责任的" }
    ]
  },
  {
    "id": "assumption", "word": "assumption", "phonetic": "/əˈsʌmpʃn/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "假定，设想；承担" }
    ]
  },
  {
    "id": "gain", "word": "gain", "phonetic": "/ɡeɪn/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "获得；增加" },
      { "pos": "n.", "zh": "增加；收益" }
    ]
  },
  {
    "id": "rubber", "word": "rubber", "phonetic": "/ˈrʌbə/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "橡皮（擦子）；橡胶" }
    ]
  },
  {
    "id": "basis", "word": "basis", "phonetic": "/ˈbeɪsɪs/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "基础，根据" }
    ]
  },
  {
    "id": "admission", "word": "admission", "phonetic": "/ədˈmɪʃən/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "准许进入；录取；入场费；承认" }
    ]
  },
  {
    "id": "conform", "word": "conform", "phonetic": "/kənˈfɔːrm/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "遵守，符合；顺从" }
    ]
  },
  {
    "id": "navy", "word": "navy", "phonetic": "/ˈneɪvi/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "海军" }
    ]
  },
  {
    "id": "compatible", "word": "compatible", "phonetic": "/kəmˈpætəbl/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "兼容的；能和睦相处的" }
    ]
  },
  {
    "id": "meter", "word": "meter", "phonetic": "/ˈmiːtə/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "米；计量器，计，表" }
    ]
  },
  {
    "id": "theater", "word": "theater", "phonetic": "/ˈθɪətə/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "剧院；戏剧；（美）电影院" }
    ]
  },
  {
    "id": "hostile", "word": "hostile", "phonetic": "/ˈhɒstaɪl/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "敌方的；不友善的" }
    ]
  },
  {
    "id": "transit", "word": "transit", "phonetic": "/ˈtrænzɪt/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "运输，运送；中转，过境" }
    ]
  },
  {
    "id": "safe", "word": "safe", "phonetic": "/seɪf/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "安全的；谨慎的" },
      { "pos": "n.", "zh": "保险箱" }
    ]
  },
  {
    "id": "isolate", "word": "isolate", "phonetic": "/ˈaɪsəleɪt/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "使隔离，使孤立" }
    ]
  },
  {
    "id": "startle", "word": "startle", "phonetic": "/ˈstɑːtl/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "使大吃一惊" },
      { "pos": "n.", "zh": "吃惊" }
    ]
  },
  {
    "id": "veteran", "word": "veteran", "phonetic": "/ˈvetərən/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "老兵，老手" }
    ]
  },
  {
    "id": "opera", "word": "opera", "phonetic": "/ˈɒpərə/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "歌剧" }
    ]
  },
  {
    "id": "central", "word": "central", "phonetic": "/ˈsentrəl/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "中心的；主要的" }
    ]
  },
  {
    "id": "revenue", "word": "revenue", "phonetic": "/ˈrevənuː/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "收入；税收" }
    ]
  },
  {
    "id": "habitual", "word": "habitual", "phonetic": "/həˈbɪtjuəl/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "习惯性的，惯常的" }
    ]
  },
  {
    "id": "paperback", "word": "paperback", "phonetic": "/ˈpeɪpərbæk/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "平装书" }
    ]
  },
  {
    "id": "scold", "word": "scold", "phonetic": "/skəʊld/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "责骂；申斥" }
    ]
  },
  {
    "id": "beverage", "word": "beverage", "phonetic": "/ˈbevərɪdʒ/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "饮料" }
    ]
  },
  {
    "id": "durable", "word": "durable", "phonetic": "/ˈdjʊərəbl/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "耐久的，耐用的" }
    ]
  },
  {
    "id": "after", "word": "after", "phonetic": "/ˈɑːftə/", "unit": 14,
    "senses": [
      { "pos": "prep.", "zh": "在…以后；（次序）在…后面；追赶" },
      { "pos": "conj.", "zh": "在…以后" },
      { "pos": "adv.", "zh": "后来" }
    ]
  },
  {
    "id": "speech", "word": "speech", "phonetic": "/spiːtʃ/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "演讲，演说；说话（能力）" }
    ]
  },
  {
    "id": "major", "word": "major", "phonetic": "/ˈmeɪdʒə/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "主要的；较大的" },
      { "pos": "n.", "zh": "专业" },
      { "pos": "v.", "zh": "（和 in 连用）主修" }
    ]
  },
  {
    "id": "undertaking", "word": "undertaking", "phonetic": "/ˌʌndəˈteɪkɪŋ/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "任务，事业；许诺" }
    ]
  },
  {
    "id": "easy-going", "word": "easy-going", "phonetic": "/ˌiːzi ˈɡoʊɪŋ/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "随和的，脾气好的" }
    ]
  },
  {
    "id": "criterion", "word": "criterion", "phonetic": "/kraɪˈtɪriən/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "标准，准则" }
    ]
  },
  {
    "id": "prison", "word": "prison", "phonetic": "/ˈprɪzn/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "监狱，监禁" }
    ]
  },
  {
    "id": "expectation", "word": "expectation", "phonetic": "/ˌekspekˈteɪʃən/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "期待，期望，预期" }
    ]
  },
  {
    "id": "architect", "word": "architect", "phonetic": "/ˈɑːrkɪtekt/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "建筑师" }
    ]
  },
  {
    "id": "converse", "word": "converse", "phonetic": "v. /kənˈvɜːrs/；adj. /ˈkɑːnvɜːrs/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "交谈，谈话" },
      { "pos": "adj.", "zh": "相反的，颠倒的" }
    ]
  },
  {
    "id": "bridegroom", "word": "bridegroom", "phonetic": "/ˈbraɪdɡruːm/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "新郎" }
    ]
  },
  {
    "id": "easy", "word": "easy", "phonetic": "/ˈiːzi/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "容易的；安逸的" }
    ]
  },
  {
    "id": "partial", "word": "partial", "phonetic": "/ˈpɑːʃəl/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "部分的；不公平的" }
    ]
  },
  {
    "id": "drama", "word": "drama", "phonetic": "/ˈdrɑːmə/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "戏剧，剧本；戏剧性的事件" }
    ]
  },
  {
    "id": "product", "word": "product", "phonetic": "/ˈprɒdəkt/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "产品，产物；（乘）积" }
    ]
  },
  {
    "id": "implication", "word": "implication", "phonetic": "/ˌɪmplɪˈkeɪʃən/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "含义，暗示，暗指" }
    ]
  },
  {
    "id": "preserve", "word": "preserve", "phonetic": "/prɪˈzɜːv/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "保护；保存；腌渍" }
    ]
  },
  {
    "id": "determination", "word": "determination", "phonetic": "/dɪˌtɜːmɪˈneɪʃən/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "决心，决定；确定" }
    ]
  },
  {
    "id": "responsible", "word": "responsible", "phonetic": "/rɪsˈpɒnsəbl/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "有责任的；尽责的" }
    ]
  },
  {
    "id": "tragic", "word": "tragic", "phonetic": "/ˈtrædʒɪk/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "悲惨的；悲剧的" }
    ]
  },
  {
    "id": "outdoors", "word": "outdoors", "phonetic": "/aʊtˈdɔːz/", "unit": 14,
    "senses": [
      { "pos": "adv.", "zh": "在户外，在野外" }
    ]
  },
  {
    "id": "into", "word": "into", "phonetic": "/ˈɪntu/", "unit": 14,
    "senses": [
      { "pos": "prep.", "zh": "进，入；进入到" }
    ]
  },
  {
    "id": "least", "word": "least", "phonetic": "/liːst/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "最少的" },
      { "pos": "adv.", "zh": "最少" }
    ]
  },
  {
    "id": "urgent", "word": "urgent", "phonetic": "/ˈɜːdʒənt/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "紧急的；强求的" }
    ]
  },
  {
    "id": "selfish", "word": "selfish", "phonetic": "/ˈselfɪʃ/", "unit": 14,
    "senses": [
      { "pos": "adj.", "zh": "自私的，利己的" }
    ]
  },
  {
    "id": "volume", "word": "volume", "phonetic": "/ˈvɒljuːm/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "卷，册；容积；音量" }
    ]
  },
  {
    "id": "throw", "word": "throw", "phonetic": "/θrəʊ/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "投，掷，抛，扔" }
    ]
  },
  {
    "id": "because", "word": "because", "phonetic": "/bɪˈkɒz/", "unit": 14,
    "senses": [
      { "pos": "conj.", "zh": "由于，因为" }
    ]
  },
  {
    "id": "February", "word": "February", "phonetic": "/ˈfebruəri/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "二月" }
    ]
  },
  {
    "id": "ago", "word": "ago", "phonetic": "/əˈɡəʊ/", "unit": 14,
    "senses": [
      { "pos": "adv.", "zh": "以前" }
    ]
  },
  {
    "id": "operate", "word": "operate", "phonetic": "/ˈɒpəreɪt/", "unit": 14,
    "senses": [
      { "pos": "v.", "zh": "操作；运转；经营；动手术" }
    ]
  },
  {
    "id": "stuff", "word": "stuff", "phonetic": "/stʌf/", "unit": 14,
    "senses": [
      { "pos": "n.", "zh": "东西，物品；材料" },
      { "pos": "v.", "zh": "装满，塞满" }
    ]
  },
  // ==================== List 15 ====================
  {
    "id": "university", "word": "university", "phonetic": "/ˌjuːnɪˈvɜːsɪti/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "大学，综合性大学" }
    ]
  },
  {
    "id": "baby boom", "word": "baby boom", "phonetic": "/ˈbeɪbi buːm/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "生育高峰，婴儿潮" }
    ]
  },
  {
    "id": "optimism", "word": "optimism", "phonetic": "/ˈɑːptɪmɪzəm/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "乐观，乐观主义" }
    ]
  },
  {
    "id": "clue", "word": "clue", "phonetic": "/kluː/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "线索，暗示，提示" }
    ]
  },
  {
    "id": "assume", "word": "assume", "phonetic": "/əˈsjuːm/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "假定；承担；呈现" }
    ]
  },
  {
    "id": "bill", "word": "bill", "phonetic": "/bɪl/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "账单；法案，议案；（美）钞票" }
    ]
  },
  {
    "id": "pair", "word": "pair", "phonetic": "/peə/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "一对" },
      { "pos": "v.", "zh": "成对，配对" }
    ]
  },
  {
    "id": "ever", "word": "ever", "phonetic": "/ˈevə/", "unit": 15,
    "senses": [
      { "pos": "adv.", "zh": "在任何时候；曾经" }
    ]
  },
  {
    "id": "circular", "word": "circular", "phonetic": "/ˈsɜːkjʊlə/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "圆的；循环的" }
    ]
  },
  {
    "id": "twentieth", "word": "twentieth", "phonetic": "/ˈtwentiɪθ/", "unit": 15,
    "senses": [
      { "pos": "num.", "zh": "第二十" }
    ]
  },
  {
    "id": "invest", "word": "invest", "phonetic": "/ɪnˈvest/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "投资；投入" }
    ]
  },
  {
    "id": "deed", "word": "deed", "phonetic": "/diːd/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "行为；功绩；契约" }
    ]
  },
  {
    "id": "refuse", "word": "refuse", "phonetic": "/rɪˈfjuːz/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "拒绝" }
    ]
  },
  {
    "id": "I", "word": "I", "phonetic": "/aɪ/", "unit": 15,
    "senses": [
      { "pos": "pron.", "zh": "我（作主语）" }
    ]
  },
  {
    "id": "fruit", "word": "fruit", "phonetic": "/fruːt/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "水果；果实；成果" }
    ]
  },
  {
    "id": "also", "word": "also", "phonetic": "/ˈɔːlsəʊ/", "unit": 15,
    "senses": [
      { "pos": "adv.", "zh": "亦，也；而且，还" }
    ]
  },
  {
    "id": "pessimism", "word": "pessimism", "phonetic": "/ˈpesɪmɪzəm/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "悲观，悲观主义" }
    ]
  },
  {
    "id": "interview", "word": "interview", "phonetic": "/ˈɪntəvjuː/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "面试；采访" },
      { "pos": "v.", "zh": "面试；采访" }
    ]
  },
  {
    "id": "blood", "word": "blood", "phonetic": "/blʌd/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "血，血液；血统" }
    ]
  },
  {
    "id": "very", "word": "very", "phonetic": "/ˈveri/", "unit": 15,
    "senses": [
      { "pos": "adv.", "zh": "很，非常" },
      { "pos": "adj.", "zh": "正是的，恰好的" }
    ]
  },
  {
    "id": "bridge", "word": "bridge", "phonetic": "/brɪdʒ/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "桥，桥梁；桥牌" },
      { "pos": "v.", "zh": "消除（差距、分歧等）" }
    ]
  },
  {
    "id": "competent", "word": "competent", "phonetic": "/ˈkɒmpɪtənt/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "有能力的，能胜任的" }
    ]
  },
  {
    "id": "monster", "word": "monster", "phonetic": "/ˈmɑːnstər/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "怪物，妖怪；巨大的东西" }
    ]
  },
  {
    "id": "insect", "word": "insect", "phonetic": "/ˈɪnsekt/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "昆虫，虫" }
    ]
  },
  {
    "id": "loyalty", "word": "loyalty", "phonetic": "/ˈlɔɪəlti/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "忠诚，忠心" }
    ]
  },
  {
    "id": "saving", "word": "saving", "phonetic": "/ˈseɪvɪŋ/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "节省，节约；（复数）存款，积蓄" }
    ]
  },
  {
    "id": "overhear", "word": "overhear", "phonetic": "/ˌoʊvərˈhɪr/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "无意中听到，偷听到" }
    ]
  },
  {
    "id": "occur", "word": "occur", "phonetic": "/əˈkɜː/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "发生；出现；（和 to 连用）突然想到" }
    ]
  },
  {
    "id": "hatch", "word": "hatch", "phonetic": "/hætʃ/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "孵出；（蛋）孵化" }
    ]
  },
  {
    "id": "luncheon", "word": "luncheon", "phonetic": "/ˈlʌntʃən/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "午宴，正式的午餐" }
    ]
  },
  {
    "id": "convention", "word": "convention", "phonetic": "/kənˈvenʃən/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "大会；习俗，惯例；公约" }
    ]
  },
  {
    "id": "portable", "word": "portable", "phonetic": "/ˈpɔːtəbl/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "轻便的；手提的" }
    ]
  },
  {
    "id": "single", "word": "single", "phonetic": "/ˈsɪŋɡl/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "单个的，唯一的；单身的；（房间等）单人的" }
    ]
  },
  {
    "id": "mode", "word": "mode", "phonetic": "/məʊd/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "方式，样式" }
    ]
  },
  {
    "id": "something", "word": "something", "phonetic": "/ˈsʌmθɪŋ/", "unit": 15,
    "senses": [
      { "pos": "pron.", "zh": "某事，某物" }
    ]
  },
  {
    "id": "clip", "word": "clip", "phonetic": "/klɪp/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "夹子；（视频）片段" },
      { "pos": "v.", "zh": "夹住；修剪" }
    ]
  },
  {
    "id": "within", "word": "within", "phonetic": "/wɪˈðɪn/", "unit": 15,
    "senses": [
      { "pos": "prep.", "zh": "在（某段时间、距离或范围）之内" }
    ]
  },
  {
    "id": "stride", "word": "stride", "phonetic": "/straɪd/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "大步走" },
      { "pos": "n.", "zh": "大步；进展，进步" }
    ]
  },
  {
    "id": "staircase", "word": "staircase", "phonetic": "/ˈsteəkeɪs/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "楼梯，楼梯间" }
    ]
  },
  {
    "id": "troublesome", "word": "troublesome", "phonetic": "/ˈtrʌblsəm/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "令人烦恼的；麻烦的" }
    ]
  },
  {
    "id": "absorption", "word": "absorption", "phonetic": "/əbˈzɔːrpʃn/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "吸收；专注" }
    ]
  },
  {
    "id": "cease", "word": "cease", "phonetic": "/siːs/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "停止，停息" },
      { "pos": "n.", "zh": "停止，停息" }
    ]
  },
  {
    "id": "broke", "word": "broke", "phonetic": "/broʊk/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "身无分文的，破产的" },
      { "pos": "v.", "zh": "打破（break 的过去式）" }
    ]
  },
  {
    "id": "immigrate", "word": "immigrate", "phonetic": "/ˈɪmɪɡreɪt/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "（从国外）移民，移居入境" }
    ]
  },
  {
    "id": "terrorist", "word": "terrorist", "phonetic": "/ˈterərɪst/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "恐怖分子" }
    ]
  },
  {
    "id": "typical", "word": "typical", "phonetic": "/ˈtɪpɪkəl/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "典型的，代表性的" }
    ]
  },
  {
    "id": "male", "word": "male", "phonetic": "/meɪl/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "男的，雄的" },
      { "pos": "n.", "zh": "男子" }
    ]
  },
  {
    "id": "wait", "word": "wait", "phonetic": "/weɪt/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "等，等候" },
      { "pos": "n.", "zh": "等待" }
    ]
  },
  {
    "id": "dirty", "word": "dirty", "phonetic": "/ˈdɜːti/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "脏的；下流的" }
    ]
  },
  {
    "id": "o'clock", "word": "o'clock", "phonetic": "/əˈklɑːk/", "unit": 15,
    "senses": [
      { "pos": "adv.", "zh": "…点钟" }
    ]
  },
  {
    "id": "gorgeous", "word": "gorgeous", "phonetic": "/ˈɡɔːrdʒəs/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "非常漂亮的，极好的" }
    ]
  },
  {
    "id": "mushroom", "word": "mushroom", "phonetic": "/ˈmʌʃrʊm/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "蘑菇，菌类植物" }
    ]
  },
  {
    "id": "gradual", "word": "gradual", "phonetic": "/ˈɡrædjuəl/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "逐渐的；渐进的" }
    ]
  },
  {
    "id": "mobile", "word": "mobile", "phonetic": "/ˈməʊbaɪl/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "可移动的；流动的" },
      { "pos": "n.", "zh": "（英）手机" }
    ]
  },
  {
    "id": "federal", "word": "federal", "phonetic": "/ˈfedərəl/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "联邦的；联盟的" }
    ]
  },
  {
    "id": "impressive", "word": "impressive", "phonetic": "/ɪmˈpresɪv/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "给人印象深刻的" }
    ]
  },
  {
    "id": "shop", "word": "shop", "phonetic": "/ʃɒp/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "商店，店铺；车间" },
      { "pos": "v.", "zh": "购物" }
    ]
  },
  {
    "id": "deliberate", "word": "deliberate", "phonetic": "adj. /dɪˈlɪbərət/；v. /dɪˈlɪbəreɪt/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "故意的；深思熟虑的" },
      { "pos": "v.", "zh": "仔细考虑" }
    ]
  },
  {
    "id": "feasible", "word": "feasible", "phonetic": "/ˈfiːzəbl/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "可行的；可能的" }
    ]
  },
  {
    "id": "continue", "word": "continue", "phonetic": "/kənˈtɪnjuː/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "继续，连续；延伸" }
    ]
  },
  {
    "id": "any", "word": "any", "phonetic": "/ˈeni/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "任何的；（用于疑问句、否定句）一些" },
      { "pos": "pron.", "zh": "任何一个；一些" }
    ]
  },
  {
    "id": "pill", "word": "pill", "phonetic": "/pɪl/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "药丸，丸剂" }
    ]
  },
  {
    "id": "brother", "word": "brother", "phonetic": "/ˈbrʌðə/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "兄弟；同事，同胞" }
    ]
  },
  {
    "id": "ten", "word": "ten", "phonetic": "/ten/", "unit": 15,
    "senses": [
      { "pos": "num.", "zh": "十，十个" }
    ]
  },
  {
    "id": "continual", "word": "continual", "phonetic": "/kənˈtɪnjuəl/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "不断的；连续的" }
    ]
  },
  {
    "id": "yellow", "word": "yellow", "phonetic": "/ˈjeləʊ/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "黄（色）的" },
      { "pos": "n.", "zh": "黄（色）" }
    ]
  },
  {
    "id": "her", "word": "her", "phonetic": "/hɜː/", "unit": 15,
    "senses": [
      { "pos": "pron.", "zh": "她（作宾语）；她的" }
    ]
  },
  {
    "id": "province", "word": "province", "phonetic": "/ˈprɒvɪns/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "省；领域，部门" }
    ]
  },
  {
    "id": "tape", "word": "tape", "phonetic": "/teɪp/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "胶带；磁带，录音带" },
      { "pos": "v.", "zh": "给…录音（录像）；用胶带粘" }
    ]
  },
  {
    "id": "ambassador", "word": "ambassador", "phonetic": "/æmˈbæsədər/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "大使" }
    ]
  },
  {
    "id": "nourish", "word": "nourish", "phonetic": "/ˈnɜːrɪʃ/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "滋养，养育；培养（感情等）" }
    ]
  },
  {
    "id": "upwards", "word": "upwards", "phonetic": "/ˈʌpwədz/", "unit": 15,
    "senses": [
      { "pos": "adv.", "zh": "向上；（数量）以上" }
    ]
  },
  {
    "id": "serious", "word": "serious", "phonetic": "/ˈsɪəriəs/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "严重的；严肃的；认真的" }
    ]
  },
  {
    "id": "discharge", "word": "discharge", "phonetic": "v. /dɪsˈtʃɑːdʒ/；n. /ˈdɪstʃɑːdʒ/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "排出；准许（病人）出院；释放" },
      { "pos": "n.", "zh": "排出；释放" }
    ]
  },
  {
    "id": "poetry", "word": "poetry", "phonetic": "/ˈpəʊɪtri/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "诗，诗歌，诗作" }
    ]
  },
  {
    "id": "desire", "word": "desire", "phonetic": "/dɪˈzaɪə/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "渴望，想要" },
      { "pos": "n.", "zh": "愿望，欲望" }
    ]
  },
  {
    "id": "truth", "word": "truth", "phonetic": "/truːθ/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "真理；真实；真实性" }
    ]
  },
  {
    "id": "medium", "word": "medium", "phonetic": "/ˈmiːdjəm/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "媒介，手段；中间状态" },
      { "pos": "adj.", "zh": "中等的" }
    ]
  },
  {
    "id": "lease", "word": "lease", "phonetic": "/liːs/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "租约，租契" },
      { "pos": "v.", "zh": "租用，出租" }
    ]
  },
  {
    "id": "noon", "word": "noon", "phonetic": "/nuːn/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "正午，中午（同 midday）" }
    ]
  },
  {
    "id": "more", "word": "more", "phonetic": "/mɔː/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "更多的" },
      { "pos": "pron.", "zh": "更多的人（或事物）" },
      { "pos": "adv.", "zh": "更，更加；再" }
    ]
  },
  {
    "id": "regarding", "word": "regarding", "phonetic": "/rɪˈɡɑːdɪŋ/", "unit": 15,
    "senses": [
      { "pos": "prep.", "zh": "关于（同 concerning）" }
    ]
  },
  {
    "id": "neutral", "word": "neutral", "phonetic": "/ˈnjuːtrəl/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "中立的；中性的" }
    ]
  },
  {
    "id": "borrow", "word": "borrow", "phonetic": "/ˈbɒrəʊ/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "借，借用，借入" }
    ]
  },
  {
    "id": "mean", "word": "mean", "phonetic": "/miːn/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "意思是；意味着；打算" },
      { "pos": "adj.", "zh": "吝啬的；刻薄的" },
      { "pos": "adj.", "zh": "平均的" },
      { "pos": "n.", "zh": "平均值" }
    ]
  },
  {
    "id": "entrepreneur", "word": "entrepreneur", "phonetic": "/ˌɑːntrəprəˈnɜːr/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "企业家，创业者" }
    ]
  },
  {
    "id": "realistic", "word": "realistic", "phonetic": "/ˌriːəˈlɪstɪk/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "现实的，实际的；逼真的" }
    ]
  },
  {
    "id": "deficit", "word": "deficit", "phonetic": "/ˈdefɪsɪt/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "赤字，逆差；不足额" }
    ]
  },
  {
    "id": "plenty", "word": "plenty", "phonetic": "/ˈplenti/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "丰富，充足，大量" }
    ]
  },
  {
    "id": "speak", "word": "speak", "phonetic": "/spiːk/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "说话；说（某种语言）；发言" }
    ]
  },
  {
    "id": "punctual", "word": "punctual", "phonetic": "/ˈpʌŋktjuəl/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "严守时刻的；准时的" }
    ]
  },
  {
    "id": "stick", "word": "stick", "phonetic": "/stɪk/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "粘贴，粘住；卡住；刺；（和 to 连用）坚持" },
      { "pos": "n.", "zh": "棍，棒；手杖" }
    ]
  },
  {
    "id": "at", "word": "at", "phonetic": "/æt/", "unit": 15,
    "senses": [
      { "pos": "prep.", "zh": "在（某处、某时）；朝，向；以（价格、速度等）" }
    ]
  },
  {
    "id": "lace", "word": "lace", "phonetic": "/leɪs/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "鞋带，系带；花边" }
    ]
  },
  {
    "id": "emotion", "word": "emotion", "phonetic": "/ɪˈməʊʃən/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "情感，感情；激动" }
    ]
  },
  {
    "id": "base", "word": "base", "phonetic": "/beɪs/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "基础，底层；基地" },
      { "pos": "v.", "zh": "以…为根据" }
    ]
  },
  {
    "id": "originate", "word": "originate", "phonetic": "/əˈrɪdʒɪneɪt/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "起源于，发源；创始" }
    ]
  },
  {
    "id": "may", "word": "may", "phonetic": "/meɪ/", "unit": 15,
    "senses": [
      { "pos": "aux.", "zh": "可能；可以；祝" },
      { "pos": "n.", "zh": "（首字母大写）五月" }
    ]
  },
  {
    "id": "interpretation", "word": "interpretation", "phonetic": "/ɪnˌtɜːprɪˈteɪʃən/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "解释；口译" }
    ]
  },
  {
    "id": "apologize", "word": "apologize", "phonetic": "/əˈpɒlədʒaɪz/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "道歉，谢罪，认错" }
    ]
  },
  {
    "id": "root", "word": "root", "phonetic": "/ruːt/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "根；根源" },
      { "pos": "v.", "zh": "（使）生根" }
    ]
  },
  {
    "id": "permissive", "word": "permissive", "phonetic": "/pərˈmɪsɪv/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "纵容的，宽容的" }
    ]
  },
  {
    "id": "bulletin", "word": "bulletin", "phonetic": "/ˈbʊlətɪn/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "公告；新闻简报" }
    ]
  },
  {
    "id": "rough", "word": "rough", "phonetic": "/rʌf/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "粗糙的；粗略的；粗暴的；艰难的" }
    ]
  },
  {
    "id": "statement", "word": "statement", "phonetic": "/ˈsteɪtmənt/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "陈述，声明" }
    ]
  },
  {
    "id": "manipulate", "word": "manipulate", "phonetic": "/məˈnɪpjuleɪt/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "操纵，控制；熟练地使用" }
    ]
  },
  {
    "id": "reach", "word": "reach", "phonetic": "/riːtʃ/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "到达；达到；伸手够到；与…取得联系" },
      { "pos": "n.", "zh": "可及的范围" }
    ]
  },
  {
    "id": "museum", "word": "museum", "phonetic": "/mjuˈziːəm/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "博物馆；展览馆" }
    ]
  },
  {
    "id": "veil", "word": "veil", "phonetic": "/veɪl/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "面纱，面罩；遮蔽物" }
    ]
  },
  {
    "id": "sock", "word": "sock", "phonetic": "/sɒk/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "短袜" }
    ]
  },
  {
    "id": "refrain", "word": "refrain", "phonetic": "/rɪˈfreɪn/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "克制，忍住" },
      { "pos": "n.", "zh": "（歌曲的）副歌" }
    ]
  },
  {
    "id": "lodge", "word": "lodge", "phonetic": "/lɒdʒ/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "借宿，寄宿；正式提出（投诉等）" },
      { "pos": "n.", "zh": "（供外出游玩者住的）小屋" }
    ]
  },
  {
    "id": "assemble", "word": "assemble", "phonetic": "/əˈsembl/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "集合，召集；装配" }
    ]
  },
  {
    "id": "fantasy", "word": "fantasy", "phonetic": "/ˈfæntəsi/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "幻想，想象" }
    ]
  },
  {
    "id": "roof", "word": "roof", "phonetic": "/ruːf/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "屋顶，车顶；顶" }
    ]
  },
  {
    "id": "hijack", "word": "hijack", "phonetic": "/ˈhaɪdʒæk/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "劫持（飞机等）" },
      { "pos": "n.", "zh": "劫持" }
    ]
  },
  {
    "id": "sigh", "word": "sigh", "phonetic": "/saɪ/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "叹气，叹息" },
      { "pos": "v.", "zh": "叹气，叹息" }
    ]
  },
  {
    "id": "estimate", "word": "estimate", "phonetic": "v. /ˈestɪmeɪt/；n. /ˈestɪmət/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "估计，评价" },
      { "pos": "n.", "zh": "估计" }
    ]
  },
  {
    "id": "contrast", "word": "contrast", "phonetic": "n. /ˈkɒntrɑːst/；v. /kənˈtrɑːst/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "对比，对照" },
      { "pos": "v.", "zh": "对比；形成对照" }
    ]
  },
  {
    "id": "boil", "word": "boil", "phonetic": "/bɔɪl/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "（使）沸腾；煮" }
    ]
  },
  {
    "id": "thirst", "word": "thirst", "phonetic": "/θɜːst/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "渴，口渴；渴望" }
    ]
  },
  {
    "id": "favorite", "word": "favorite", "phonetic": "/ˈfeɪvərɪt/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "最喜爱的" },
      { "pos": "n.", "zh": "最喜爱的人（或事物）" }
    ]
  },
  {
    "id": "inward", "word": "inward", "phonetic": "/ˈɪnwəd/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "里面的" },
      { "pos": "adv.", "zh": "向内" }
    ]
  },
  {
    "id": "municipal", "word": "municipal", "phonetic": "/mjuːˈnɪsɪpl/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "市政的，市的" }
    ]
  },
  {
    "id": "instant", "word": "instant", "phonetic": "/ˈɪnstənt/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "瞬间" },
      { "pos": "adj.", "zh": "立即的；（食品）速溶的，即食的" }
    ]
  },
  {
    "id": "citizen", "word": "citizen", "phonetic": "/ˈsɪtɪzn/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "公民；市民，居民" }
    ]
  },
  {
    "id": "glory", "word": "glory", "phonetic": "/ˈɡlɔːri/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "光荣；荣誉的事" }
    ]
  },
  {
    "id": "musical", "word": "musical", "phonetic": "/ˈmjuːzɪkəl/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "音乐的；有音乐天赋的" },
      { "pos": "n.", "zh": "音乐剧" }
    ]
  },
  {
    "id": "tube", "word": "tube", "phonetic": "/ˈtjuːb/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "管；电子管，显像管；（英国的）地铁" }
    ]
  },
  {
    "id": "entitle", "word": "entitle", "phonetic": "/ɪnˈtaɪtl/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "给…权利（或资格）；给（书等）题名" }
    ]
  },
  {
    "id": "believe", "word": "believe", "phonetic": "/bɪˈliːv/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "相信；认为" }
    ]
  },
  {
    "id": "deserve", "word": "deserve", "phonetic": "/dɪˈzɜːv/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "应受，值得" }
    ]
  },
  {
    "id": "bore", "word": "bore", "phonetic": "/bɔː/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "使厌烦；钻孔" },
      { "pos": "n.", "zh": "令人厌烦的人（或事）" }
    ]
  },
  {
    "id": "gentle", "word": "gentle", "phonetic": "/ˈdʒentl/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "和蔼的；轻柔的" }
    ]
  },
  {
    "id": "solely", "word": "solely", "phonetic": "/ˈsəʊlli/", "unit": 15,
    "senses": [
      { "pos": "adv.", "zh": "单独地，唯一地" }
    ]
  },
  {
    "id": "condemn", "word": "condemn", "phonetic": "/kənˈdem/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "谴责，指责；判刑" }
    ]
  },
  {
    "id": "want", "word": "want", "phonetic": "/wɒnt/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "想要；需要" },
      { "pos": "n.", "zh": "需要；缺乏" }
    ]
  },
  {
    "id": "imperial", "word": "imperial", "phonetic": "/ɪmˈpɪriəl/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "帝国的，皇帝的" }
    ]
  },
  {
    "id": "kilogram", "word": "kilogram", "phonetic": "/ˈkɪləɡræm/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "千克，公斤" }
    ]
  },
  {
    "id": "council", "word": "council", "phonetic": "/ˈkaʊnsɪl/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "理事会，委员会" }
    ]
  },
  {
    "id": "commercial", "word": "commercial", "phonetic": "/kəˈmɜːʃəl/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "商业的；商品化的" },
      { "pos": "n.", "zh": "商业广告" }
    ]
  },
  {
    "id": "motive", "word": "motive", "phonetic": "/ˈməʊtɪv/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "动机，目的" }
    ]
  },
  {
    "id": "gratitude", "word": "gratitude", "phonetic": "/ˈɡrætɪtjuːd/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "感激，感谢，感恩" }
    ]
  },
  {
    "id": "effect", "word": "effect", "phonetic": "/ɪˈfekt/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "影响；效果；结果" }
    ]
  },
  {
    "id": "elder", "word": "elder", "phonetic": "/ˈeldə/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "年龄较大的" },
      { "pos": "n.", "zh": "长者" }
    ]
  },
  {
    "id": "nucleus", "word": "nucleus", "phonetic": "/ˈnjuːkliəs/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "核心；（原子）核" }
    ]
  },
  {
    "id": "doubt", "word": "doubt", "phonetic": "/daʊt/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "怀疑；疑虑" },
      { "pos": "v.", "zh": "怀疑" }
    ]
  },
  {
    "id": "diabetes", "word": "diabetes", "phonetic": "/ˌdaɪəˈbiːtiːz/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "糖尿病" }
    ]
  },
  {
    "id": "merchant", "word": "merchant", "phonetic": "/ˈmɜːtʃənt/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "商人；零售商" }
    ]
  },
  {
    "id": "zoo", "word": "zoo", "phonetic": "/zuː/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "动物园" }
    ]
  },
  {
    "id": "tradition", "word": "tradition", "phonetic": "/trəˈdɪʃən/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "传统，惯例" }
    ]
  },
  {
    "id": "drastic", "word": "drastic", "phonetic": "/ˈdræstɪk/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "剧烈的，极端的" }
    ]
  },
  {
    "id": "slap", "word": "slap", "phonetic": "/slæp/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "用手掌打，掴" },
      { "pos": "n.", "zh": "一巴掌，一记耳光" }
    ]
  },
  {
    "id": "setback", "word": "setback", "phonetic": "/ˈsetbæk/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "挫折，阻碍" }
    ]
  },
  {
    "id": "sweet", "word": "sweet", "phonetic": "/swiːt/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "甜的；芳香的；讨人喜欢的" },
      { "pos": "n.", "zh": "（英）糖果" }
    ]
  },
  {
    "id": "bull", "word": "bull", "phonetic": "/bʊl/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "公牛；（象、鲸等的）雄兽" }
    ]
  },
  {
    "id": "part", "word": "part", "phonetic": "/pɑːt/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "部分；零件；角色；作用" },
      { "pos": "v.", "zh": "分开，分别" }
    ]
  },
  {
    "id": "tumor", "word": "tumor", "phonetic": "/ˈtuːmər/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "肿瘤" }
    ]
  },
  {
    "id": "sad", "word": "sad", "phonetic": "/sæd/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "悲哀的，令人悲痛的" }
    ]
  },
  {
    "id": "calculate", "word": "calculate", "phonetic": "/ˈkælkjʊleɪt/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "计算；估计；计划" }
    ]
  },
  {
    "id": "fish", "word": "fish", "phonetic": "/fɪʃ/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "鱼，鱼肉" },
      { "pos": "v.", "zh": "钓鱼" }
    ]
  },
  {
    "id": "stair", "word": "stair", "phonetic": "/steə/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "楼梯" }
    ]
  },
  {
    "id": "underline", "word": "underline", "phonetic": "/ˌʌndəˈlaɪn/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "划线于…之下；强调" }
    ]
  },
  {
    "id": "historical", "word": "historical", "phonetic": "/hɪsˈtɒrɪkəl/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "历史的，有关历史的" }
    ]
  },
  {
    "id": "steel", "word": "steel", "phonetic": "/stiːl/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "钢，钢铁" }
    ]
  },
  {
    "id": "clinic", "word": "clinic", "phonetic": "/ˈklɪnɪk/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "诊所，门诊部" }
    ]
  },
  {
    "id": "cab", "word": "cab", "phonetic": "/kæb/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "出租车；驾驶室" }
    ]
  },
  {
    "id": "atmosphere", "word": "atmosphere", "phonetic": "/ˈætməsfɪə/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "大气；空气；气氛" }
    ]
  },
  {
    "id": "beam", "word": "beam", "phonetic": "/biːm/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "（一）束，（一）道（光）；横梁" },
      { "pos": "v.", "zh": "面带笑容" }
    ]
  },
  {
    "id": "charter", "word": "charter", "phonetic": "/ˈtʃɑːrtər/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "宪章，章程；包租" },
      { "pos": "v.", "zh": "包租（飞机、船等）" }
    ]
  },
  {
    "id": "camera", "word": "camera", "phonetic": "/ˈkæmərə/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "照相机，摄影机" }
    ]
  },
  {
    "id": "hostess", "word": "hostess", "phonetic": "/ˈhəʊstɪs/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "女主人；空姐" }
    ]
  },
  {
    "id": "skillful", "word": "skillful", "phonetic": "/ˈskɪlfʊl/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "灵巧的，娴熟的" }
    ]
  },
  {
    "id": "complete", "word": "complete", "phonetic": "/kəmˈpliːt/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "完整的；完全的，彻底的；完成的" },
      { "pos": "v.", "zh": "完成；填写（表格）" }
    ]
  },
  {
    "id": "lame", "word": "lame", "phonetic": "/leɪm/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "跛的，瘸的；（借口等）站不住脚的" }
    ]
  },
  {
    "id": "astonish", "word": "astonish", "phonetic": "/əsˈtɒnɪʃ/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "使惊讶，使吃惊" }
    ]
  },
  {
    "id": "bonus", "word": "bonus", "phonetic": "/ˈboʊnəs/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "奖金，红利；额外的好处" }
    ]
  },
  {
    "id": "thousand", "word": "thousand", "phonetic": "/ˈθaʊzənd/", "unit": 15,
    "senses": [
      { "pos": "num.", "zh": "千，千个" },
      { "pos": "n.", "zh": "无数" }
    ]
  },
  {
    "id": "retention", "word": "retention", "phonetic": "/rɪˈtenʃn/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "保持，保留；记忆力" }
    ]
  },
  {
    "id": "utmost", "word": "utmost", "phonetic": "/ˈʌtməʊst/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "极度的，最大的" },
      { "pos": "n.", "zh": "极限，最大努力" }
    ]
  },
  {
    "id": "exterior", "word": "exterior", "phonetic": "/eksˈtɪəriə/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "外部的" },
      { "pos": "n.", "zh": "外部，外表" }
    ]
  },
  {
    "id": "owe", "word": "owe", "phonetic": "/əʊ/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "欠；应把…归功于" }
    ]
  },
  {
    "id": "anxious", "word": "anxious", "phonetic": "/ˈæŋkʃəs/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "忧虑的；渴望的" }
    ]
  },
  {
    "id": "east", "word": "east", "phonetic": "/iːst/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "东，东方；东部" },
      { "pos": "adj.", "zh": "东方的，东部的" },
      { "pos": "adv.", "zh": "向东" }
    ]
  },
  {
    "id": "cover", "word": "cover", "phonetic": "/ˈkʌvə/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "覆盖；包括；报道；（钱）够付" },
      { "pos": "n.", "zh": "盖子；（书的）封面" }
    ]
  },
  {
    "id": "conversion", "word": "conversion", "phonetic": "/kənˈvɜːʃən/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "转变，转化；改变" }
    ]
  },
  {
    "id": "mathematics", "word": "mathematics", "phonetic": "/ˌmæθɪˈmætɪks/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "数学" }
    ]
  },
  {
    "id": "awake", "word": "awake", "phonetic": "/əˈweɪk/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "醒着的" },
      { "pos": "v.", "zh": "唤醒" }
    ]
  },
  {
    "id": "payroll", "word": "payroll", "phonetic": "/ˈpeɪroʊl/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "（公司的）工资名单；工资总额" }
    ]
  },
  {
    "id": "contaminate", "word": "contaminate", "phonetic": "/kənˈtæmɪneɪt/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "污染，弄脏" }
    ]
  },
  {
    "id": "dignity", "word": "dignity", "phonetic": "/ˈdɪɡnəti/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "尊严；庄重" }
    ]
  },
  {
    "id": "infinite", "word": "infinite", "phonetic": "/ˈɪnfɪnɪt/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "无限的；无数的" }
    ]
  },
  {
    "id": "achieve", "word": "achieve", "phonetic": "/əˈtʃiːv/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "实现；取得" }
    ]
  },
  {
    "id": "memo", "word": "memo", "phonetic": "/ˈmemoʊ/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "备忘录，便条" }
    ]
  },
  {
    "id": "low", "word": "low", "phonetic": "/ləʊ/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "低的，矮的；低下的" }
    ]
  },
  {
    "id": "long", "word": "long", "phonetic": "/lɒŋ/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "长的；远的" },
      { "pos": "adv.", "zh": "长久" },
      { "pos": "v.", "zh": "渴望，极想念" }
    ]
  },
  {
    "id": "prove", "word": "prove", "phonetic": "/pruːv/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "证明；结果是" }
    ]
  },
  {
    "id": "what", "word": "what", "phonetic": "/wɒt/", "unit": 15,
    "senses": [
      { "pos": "pron.", "zh": "什么；…的事物" },
      { "pos": "adj.", "zh": "什么；多么" }
    ]
  },
  {
    "id": "thereby", "word": "thereby", "phonetic": "/ˌðeəˈbaɪ/", "unit": 15,
    "senses": [
      { "pos": "adv.", "zh": "因此，从而，由此" }
    ]
  },
  {
    "id": "need", "word": "need", "phonetic": "/niːd/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "需要" },
      { "pos": "aux.", "zh": "需要，必须" },
      { "pos": "n.", "zh": "需要；（常用复数）需求" }
    ]
  },
  {
    "id": "brutal", "word": "brutal", "phonetic": "/ˈbruːtl/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "残忍的，野蛮的；严酷的" }
    ]
  },
  {
    "id": "pirate", "word": "pirate", "phonetic": "/ˈpaɪrət/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "海盗；盗版者" },
      { "pos": "v.", "zh": "盗版，盗印" }
    ]
  },
  {
    "id": "exhibit", "word": "exhibit", "phonetic": "/ɪɡˈzɪbɪt/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "展出，展览；表现出" },
      { "pos": "n.", "zh": "展览品" }
    ]
  },
  {
    "id": "oneself", "word": "oneself", "phonetic": "/wʌnˈself/", "unit": 15,
    "senses": [
      { "pos": "pron.", "zh": "自己；亲自" }
    ]
  },
  {
    "id": "before", "word": "before", "phonetic": "/bɪˈfɔː/", "unit": 15,
    "senses": [
      { "pos": "prep.", "zh": "在…以前；在…前面" },
      { "pos": "conj.", "zh": "在…以前" },
      { "pos": "adv.", "zh": "以前" }
    ]
  },
  {
    "id": "basin", "word": "basin", "phonetic": "/ˈbeɪsn/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "盆，洗脸盆；盆地" }
    ]
  },
  {
    "id": "hence", "word": "hence", "phonetic": "/hens/", "unit": 15,
    "senses": [
      { "pos": "adv.", "zh": "因此，所以；今后" }
    ]
  },
  {
    "id": "crop", "word": "crop", "phonetic": "/krɒp/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "农作物，庄稼；（一季的）收成" }
    ]
  },
  {
    "id": "watch", "word": "watch", "phonetic": "/wɒtʃ/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "观看；注意，当心" },
      { "pos": "n.", "zh": "手表" }
    ]
  },
  {
    "id": "exemplify", "word": "exemplify", "phonetic": "/ɪɡˈzemplɪfaɪ/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "是…的典范；举例说明" }
    ]
  },
  {
    "id": "golden", "word": "golden", "phonetic": "/ˈɡəʊldən/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "金色的；极好的" }
    ]
  },
  {
    "id": "speed", "word": "speed", "phonetic": "/spiːd/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "速度" },
      { "pos": "v.", "zh": "加速；超速行驶" }
    ]
  },
  {
    "id": "weigh", "word": "weigh", "phonetic": "/weɪ/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "称…的重量；有…重；权衡" }
    ]
  },
  {
    "id": "democracy", "word": "democracy", "phonetic": "/dɪˈmɒkrəsi/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "民主，民主制" }
    ]
  },
  {
    "id": "author", "word": "author", "phonetic": "/ˈɔːθə/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "作者，作家" }
    ]
  },
  {
    "id": "shortcoming", "word": "shortcoming", "phonetic": "/ˈʃɔːtkʌmɪŋ/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "短处，缺点" }
    ]
  },
  {
    "id": "smile", "word": "smile", "phonetic": "/smaɪl/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "微笑" },
      { "pos": "n.", "zh": "微笑，笑容" }
    ]
  },
  {
    "id": "liberty", "word": "liberty", "phonetic": "/ˈlɪbəti/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "自由；释放；许可" }
    ]
  },
  {
    "id": "attend", "word": "attend", "phonetic": "/əˈtend/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "出席，参加；上（学、教堂等）；照料" }
    ]
  },
  {
    "id": "silence", "word": "silence", "phonetic": "/ˈsaɪləns/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "沉默；寂静" },
      { "pos": "v.", "zh": "使沉默" }
    ]
  },
  {
    "id": "cross", "word": "cross", "phonetic": "/krɒs/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "穿过，越过；（使）交叉" },
      { "pos": "n.", "zh": "叉号，十字形；十字架" }
    ]
  },
  {
    "id": "relation", "word": "relation", "phonetic": "/rɪˈleɪʃən/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "关系，联系；家属" }
    ]
  },
  {
    "id": "ear", "word": "ear", "phonetic": "/ɪə/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "耳朵；听力，听觉" }
    ]
  },
  {
    "id": "trick", "word": "trick", "phonetic": "/trɪk/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "诡计；恶作剧；窍门；戏法" },
      { "pos": "v.", "zh": "哄骗" }
    ]
  },
  {
    "id": "marry", "word": "marry", "phonetic": "/ˈmæri/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "娶，嫁；结婚" }
    ]
  },
  {
    "id": "code", "word": "code", "phonetic": "/kəʊd/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "代码；密码；准则，法典" }
    ]
  },
  {
    "id": "shade", "word": "shade", "phonetic": "/ʃeɪd/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "阴凉处；（灯）罩；（颜色的）深浅" },
      { "pos": "v.", "zh": "遮挡（光线）" }
    ]
  },
  {
    "id": "permission", "word": "permission", "phonetic": "/pəˈmɪʃən/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "允许，许可，同意" }
    ]
  },
  {
    "id": "inspect", "word": "inspect", "phonetic": "/ɪnˈspekt/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "检查，审查；检阅" }
    ]
  },
  {
    "id": "overthrow", "word": "overthrow", "phonetic": "v. /ˌoʊvərˈθroʊ/；n. /ˈoʊvərθroʊ/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "推翻，打倒" },
      { "pos": "n.", "zh": "推翻" }
    ]
  },
  {
    "id": "sit", "word": "sit", "phonetic": "/sɪt/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "坐，就坐；使坐" }
    ]
  },
  {
    "id": "crime", "word": "crime", "phonetic": "/kraɪm/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "罪，罪行；犯罪" }
    ]
  },
  {
    "id": "backyard", "word": "backyard", "phonetic": "/ˌbækˈjɑːrd/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "后院" }
    ]
  },
  {
    "id": "vivid", "word": "vivid", "phonetic": "/ˈvɪvɪd/", "unit": 15,
    "senses": [
      { "pos": "adj.", "zh": "鲜艳的；生动的" }
    ]
  },
  {
    "id": "mall", "word": "mall", "phonetic": "/mɔːl/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "购物中心" }
    ]
  },
  {
    "id": "seat", "word": "seat", "phonetic": "/siːt/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "座；座部" },
      { "pos": "v.", "zh": "使坐下" }
    ]
  },
  {
    "id": "oversight", "word": "oversight", "phonetic": "/ˈoʊvərsaɪt/", "unit": 15,
    "senses": [
      { "pos": "n.", "zh": "疏忽，失察；监督" }
    ]
  },
  {
    "id": "incidentally", "word": "incidentally", "phonetic": "/ˌɪnsɪˈdentli/", "unit": 15,
    "senses": [
      { "pos": "adv.", "zh": "顺便说一句；附带地" }
    ]
  },
  {
    "id": "bother", "word": "bother", "phonetic": "/ˈbɒðə/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "打扰，使烦恼；费心（去做）" },
      { "pos": "n.", "zh": "麻烦" }
    ]
  },
  {
    "id": "make", "word": "make", "phonetic": "/meɪk/", "unit": 15,
    "senses": [
      { "pos": "v.", "zh": "做，制造；使，让；挣（钱）" },
      { "pos": "n.", "zh": "（产品的）牌子" }
    ]
  },
  // ==================== List 16 ====================
  {
    "id": "death", "word": "death", "phonetic": "/deθ/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "死，死亡；灭亡" }
    ]
  },
  {
    "id": "itself", "word": "itself", "phonetic": "/ɪtˈself/", "unit": 16,
    "senses": [
      { "pos": "pron.", "zh": "它自己；自身" }
    ]
  },
  {
    "id": "cell phone", "word": "cell phone", "phonetic": "/ˈsel foʊn/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "手机" }
    ]
  },
  {
    "id": "marriage", "word": "marriage", "phonetic": "/ˈmærɪdʒ/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "结婚，婚姻；婚礼" }
    ]
  },
  {
    "id": "thirteen", "word": "thirteen", "phonetic": "/ˌθɜːˈtiːn/", "unit": 16,
    "senses": [
      { "pos": "num.", "zh": "十三，十三个" }
    ]
  },
  {
    "id": "volunteer", "word": "volunteer", "phonetic": "/ˌvɑːlənˈtɪr/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "志愿者" },
      { "pos": "v.", "zh": "自愿做，主动提供" }
    ]
  },
  {
    "id": "euro", "word": "euro", "phonetic": "/ˈjʊroʊ/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "欧元" }
    ]
  },
  {
    "id": "wallet", "word": "wallet", "phonetic": "/ˈwɒlɪt/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "钱包，皮夹子" }
    ]
  },
  {
    "id": "illustrate", "word": "illustrate", "phonetic": "/ˈɪləstreɪt/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "（用例子、图等）说明；给…加插图" }
    ]
  },
  {
    "id": "vertical", "word": "vertical", "phonetic": "/ˈvɜːtɪkəl/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "垂直的，竖式的" }
    ]
  },
  {
    "id": "batch", "word": "batch", "phonetic": "/bætʃ/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "一批，一组" }
    ]
  },
  {
    "id": "priceless", "word": "priceless", "phonetic": "/ˈpraɪsləs/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "无价的，极贵重的" }
    ]
  },
  {
    "id": "acquire", "word": "acquire", "phonetic": "/əˈkwaɪər/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "获得；学到" }
    ]
  },
  {
    "id": "coherent", "word": "coherent", "phonetic": "/koʊˈhɪrənt/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "连贯的，有条理的" }
    ]
  },
  {
    "id": "political", "word": "political", "phonetic": "/pəˈlɪtɪkəl/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "政治的，政治上的" }
    ]
  },
  {
    "id": "protein", "word": "protein", "phonetic": "/ˈprəʊtiːn/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "蛋白质" }
    ]
  },
  {
    "id": "calf", "word": "calf", "phonetic": "/kæf/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "小牛；小腿肚" }
    ]
  },
  {
    "id": "to", "word": "to", "phonetic": "/tuː/", "unit": 16,
    "senses": [
      { "pos": "prep.", "zh": "到，向；给，对；直到；（加动词原形）构成不定式" }
    ]
  },
  {
    "id": "missile", "word": "missile", "phonetic": "/ˈmɪsaɪl/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "发射物；导弹" }
    ]
  },
  {
    "id": "applicant", "word": "applicant", "phonetic": "/ˈæplɪkənt/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "申请人" }
    ]
  },
  {
    "id": "exist", "word": "exist", "phonetic": "/ɪɡˈzɪst/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "存在；生存，生活" }
    ]
  },
  {
    "id": "pardon", "word": "pardon", "phonetic": "/ˈpɑːdn/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "原谅；赦免" },
      { "pos": "v.", "zh": "原谅" },
      { "pos": "int.", "zh": "对不起，请再说一遍" }
    ]
  },
  {
    "id": "ease", "word": "ease", "phonetic": "/iːz/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "容易，舒适" },
      { "pos": "v.", "zh": "缓和" }
    ]
  },
  {
    "id": "marsh", "word": "marsh", "phonetic": "/mɑːrʃ/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "沼泽，湿地" }
    ]
  },
  {
    "id": "towel", "word": "towel", "phonetic": "/ˈtaʊəl/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "毛巾，手巾" }
    ]
  },
  {
    "id": "limited", "word": "limited", "phonetic": "/ˈlɪmɪtɪd/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "有限的" }
    ]
  },
  {
    "id": "creative", "word": "creative", "phonetic": "/kriˈeɪtɪv/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "创造性的，创作的" }
    ]
  },
  {
    "id": "plastic", "word": "plastic", "phonetic": "/ˈplæstɪk/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "塑料" },
      { "pos": "adj.", "zh": "塑料的；可塑的" }
    ]
  },
  {
    "id": "evidence", "word": "evidence", "phonetic": "/ˈevɪdəns/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "证据；迹象" }
    ]
  },
  {
    "id": "vanish", "word": "vanish", "phonetic": "/ˈvænɪʃ/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "突然不见，消失" }
    ]
  },
  {
    "id": "copper", "word": "copper", "phonetic": "/ˈkɒpə/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "铜；铜币，铜制器" }
    ]
  },
  {
    "id": "hesitate", "word": "hesitate", "phonetic": "/ˈhezɪteɪt/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "犹豫，踌躇；含糊" }
    ]
  },
  {
    "id": "alongside", "word": "alongside", "phonetic": "/əˌlɔːŋˈsaɪd/", "unit": 16,
    "senses": [
      { "pos": "prep.", "zh": "在…旁边；与…一起" }
    ]
  },
  {
    "id": "claim", "word": "claim", "phonetic": "/kleɪm/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "声称；要求得到，索取；夺去（生命）" },
      { "pos": "n.", "zh": "声称；索赔" }
    ]
  },
  {
    "id": "shortage", "word": "shortage", "phonetic": "/ˈʃɔːtɪdʒ/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "不足，缺少，不足额" }
    ]
  },
  {
    "id": "string", "word": "string", "phonetic": "/strɪŋ/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "线，细绳；一串" }
    ]
  },
  {
    "id": "remind", "word": "remind", "phonetic": "/rɪˈmaɪnd/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "提醒，使想起" }
    ]
  },
  {
    "id": "hot dog", "word": "hot dog", "phonetic": "/ˈhɑːt dɔːɡ/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "热狗（香肠面包）" }
    ]
  },
  {
    "id": "huge", "word": "huge", "phonetic": "/hjuːdʒ/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "巨大的，庞大的（同 enormous）" }
    ]
  },
  {
    "id": "tent", "word": "tent", "phonetic": "/tent/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "帐篷" }
    ]
  },
  {
    "id": "idle", "word": "idle", "phonetic": "/ˈaɪdl/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "空闲的；懒散的" }
    ]
  },
  {
    "id": "competition", "word": "competition", "phonetic": "/kɒmpɪˈtɪʃən/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "竞争，比赛" }
    ]
  },
  {
    "id": "delivery", "word": "delivery", "phonetic": "/dɪˈlɪvəri/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "投递；交付；分娩" }
    ]
  },
  {
    "id": "collective", "word": "collective", "phonetic": "/kəˈlektɪv/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "集体的；集合性的" }
    ]
  },
  {
    "id": "concerted", "word": "concerted", "phonetic": "/kənˈsɜːrtɪd/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "共同的，协力的" }
    ]
  },
  {
    "id": "sheet", "word": "sheet", "phonetic": "/ʃiːt/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "床单；（一）张（纸）；薄板" }
    ]
  },
  {
    "id": "persuasive", "word": "persuasive", "phonetic": "/pərˈsweɪsɪv/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "有说服力的" }
    ]
  },
  {
    "id": "overdue", "word": "overdue", "phonetic": "/ˌoʊvərˈduː/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "过期的，迟到的；早该有的" }
    ]
  },
  {
    "id": "impress", "word": "impress", "phonetic": "/ɪmˈpres/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "给…深刻印象" }
    ]
  },
  {
    "id": "electronic", "word": "electronic", "phonetic": "/ɪlekˈtrɒnɪk/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "电子的" }
    ]
  },
  {
    "id": "remote", "word": "remote", "phonetic": "/rɪˈməʊt/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "遥远的；偏僻的；远程的；（可能性）很小的" }
    ]
  },
  {
    "id": "steady", "word": "steady", "phonetic": "/ˈstedi/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "稳定的，持续的；稳固的" },
      { "pos": "v.", "zh": "（使）稳定" }
    ]
  },
  {
    "id": "toss", "word": "toss", "phonetic": "/tɔːs/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "扔，抛，掷" }
    ]
  },
  {
    "id": "elevate", "word": "elevate", "phonetic": "/ˈelɪveɪt/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "提升，提高；举起" }
    ]
  },
  {
    "id": "maximize", "word": "maximize", "phonetic": "/ˈmæksɪmaɪz/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "使最大化，充分利用" }
    ]
  },
  {
    "id": "time", "word": "time", "phonetic": "/taɪm/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "时间；时代；次，回；（复数）倍" }
    ]
  },
  {
    "id": "establishment", "word": "establishment", "phonetic": "/ɪsˈtæblɪʃmənt/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "建立，设立；机构，企业" }
    ]
  },
  {
    "id": "figurative", "word": "figurative", "phonetic": "/ˈfɪɡjərətɪv/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "比喻的，形象的" }
    ]
  },
  {
    "id": "concerning", "word": "concerning", "phonetic": "/kənˈsɜːnɪŋ/", "unit": 16,
    "senses": [
      { "pos": "prep.", "zh": "关于（同 regarding）" }
    ]
  },
  {
    "id": "institute", "word": "institute", "phonetic": "/ˈɪnstɪtjuːt/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "研究所；学院" }
    ]
  },
  {
    "id": "refresh", "word": "refresh", "phonetic": "/rɪˈfreʃ/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "使清新；恢复精神" }
    ]
  },
  {
    "id": "control", "word": "control", "phonetic": "/kənˈtrəʊl/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "控制，克制" },
      { "pos": "n.", "zh": "控制" }
    ]
  },
  {
    "id": "disguise", "word": "disguise", "phonetic": "/dɪsˈɡaɪz/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "伪装；掩饰" },
      { "pos": "n.", "zh": "伪装" }
    ]
  },
  {
    "id": "decision", "word": "decision", "phonetic": "/dɪˈsɪʒən/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "决定，决心；果断" }
    ]
  },
  {
    "id": "military", "word": "military", "phonetic": "/ˈmɪlɪtəri/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "军事的；军人的" }
    ]
  },
  {
    "id": "conflict", "word": "conflict", "phonetic": "n. /ˈkɒnflɪkt/；v. /kənˈflɪkt/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "冲突；争论；斗争" },
      { "pos": "v.", "zh": "（和 with 连用）与…相抵触" }
    ]
  },
  {
    "id": "motel", "word": "motel", "phonetic": "/moʊˈtel/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "汽车旅馆" }
    ]
  },
  {
    "id": "forth", "word": "forth", "phonetic": "/fɔːθ/", "unit": 16,
    "senses": [
      { "pos": "adv.", "zh": "向前；向外，往外" }
    ]
  },
  {
    "id": "decrease", "word": "decrease", "phonetic": "v. /dɪˈkriːs/；n. /ˈdiːkriːs/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "减少，减小" },
      { "pos": "n.", "zh": "减少，减小" }
    ]
  },
  {
    "id": "about", "word": "about", "phonetic": "/əˈbaʊt/", "unit": 16,
    "senses": [
      { "pos": "prep.", "zh": "关于；在…周围" },
      { "pos": "adv.", "zh": "大约" }
    ]
  },
  {
    "id": "battery", "word": "battery", "phonetic": "/ˈbætəri/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "电池；一套，一组" }
    ]
  },
  {
    "id": "tide", "word": "tide", "phonetic": "/taɪd/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "潮，潮汐；潮流" }
    ]
  },
  {
    "id": "cowboy", "word": "cowboy", "phonetic": "/ˈkaʊbɔɪ/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "牛仔" }
    ]
  },
  {
    "id": "prize", "word": "prize", "phonetic": "/praɪz/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "奖赏，奖金" },
      { "pos": "v.", "zh": "珍视" }
    ]
  },
  {
    "id": "context", "word": "context", "phonetic": "/ˈkɑːntekst/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "上下文，语境；背景" }
    ]
  },
  {
    "id": "princess", "word": "princess", "phonetic": "/prɪnˈses/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "公主，王妃" }
    ]
  },
  {
    "id": "memory", "word": "memory", "phonetic": "/ˈmeməri/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "记忆；回忆；存储" }
    ]
  },
  {
    "id": "handsome", "word": "handsome", "phonetic": "/ˈhænsəm/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "英俊的；相当大的" }
    ]
  },
  {
    "id": "yield", "word": "yield", "phonetic": "/jiːld/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "出产，产生；屈服，让步" },
      { "pos": "n.", "zh": "产量" }
    ]
  },
  {
    "id": "tremble", "word": "tremble", "phonetic": "/ˈtrembl/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "发抖，哆嗦；摇动" }
    ]
  },
  {
    "id": "tremendous", "word": "tremendous", "phonetic": "/trɪˈmendəs/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "极大的，非常的" }
    ]
  },
  {
    "id": "apology", "word": "apology", "phonetic": "/əˈpɒlədʒi/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "道歉，认错，谢罪" }
    ]
  },
  {
    "id": "welcome", "word": "welcome", "phonetic": "/ˈwelkəm/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "欢迎" },
      { "pos": "n.", "zh": "欢迎" },
      { "pos": "adj.", "zh": "受欢迎的" },
      { "pos": "int.", "zh": "欢迎" }
    ]
  },
  {
    "id": "case", "word": "case", "phonetic": "/keɪs/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "情况，事例；案件；病例" },
      { "pos": "n.", "zh": "箱（子），盒（子），套" }
    ]
  },
  {
    "id": "appetite", "word": "appetite", "phonetic": "/ˈæpɪtaɪt/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "食欲，胃口；欲望" }
    ]
  },
  {
    "id": "volt", "word": "volt", "phonetic": "/vəʊlt/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "伏特，伏" }
    ]
  },
  {
    "id": "foolish", "word": "foolish", "phonetic": "/ˈfuːlɪʃ/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "愚蠢的；鲁莽的" }
    ]
  },
  {
    "id": "carpenter", "word": "carpenter", "phonetic": "/ˈkɑːpɪntə/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "木工，木匠" }
    ]
  },
  {
    "id": "parallel", "word": "parallel", "phonetic": "/ˈpærəlel/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "平行的；类似的" },
      { "pos": "n.", "zh": "相似之处；平行线" }
    ]
  },
  {
    "id": "perception", "word": "perception", "phonetic": "/pərˈsepʃn/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "看法，认识；感知，洞察力" }
    ]
  },
  {
    "id": "crew", "word": "crew", "phonetic": "/kruː/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "全体船员，全体机组人员；（一起工作的）一组人" }
    ]
  },
  {
    "id": "successive", "word": "successive", "phonetic": "/səkˈsesɪv/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "连续的；接连的" }
    ]
  },
  {
    "id": "score", "word": "score", "phonetic": "/skɔː/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "得分，比分；成绩" },
      { "pos": "v.", "zh": "得分" }
    ]
  },
  {
    "id": "icy", "word": "icy", "phonetic": "/ˈaɪsi/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "冰冷的；结冰的；冷淡的" }
    ]
  },
  {
    "id": "sector", "word": "sector", "phonetic": "/ˈsektər/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "部门，行业；区域；扇形" }
    ]
  },
  {
    "id": "amid", "word": "amid", "phonetic": "/əˈmɪd/", "unit": 16,
    "senses": [
      { "pos": "prep.", "zh": "在…之中，在…期间" }
    ]
  },
  {
    "id": "leisure", "word": "leisure", "phonetic": "/ˈliːʒə/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "空闲时间；悠闲" }
    ]
  },
  {
    "id": "grasp", "word": "grasp", "phonetic": "/ɡrɑːsp/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "抓紧；理解，掌握" },
      { "pos": "n.", "zh": "抓紧；理解" }
    ]
  },
  {
    "id": "renovate", "word": "renovate", "phonetic": "/ˈrenəveɪt/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "翻新，修复（建筑物）" }
    ]
  },
  {
    "id": "cling", "word": "cling", "phonetic": "/klɪŋ/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "紧抓，紧贴；坚持" }
    ]
  },
  {
    "id": "dose", "word": "dose", "phonetic": "/dəʊs/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "剂量，用量；一剂" }
    ]
  },
  {
    "id": "terrible", "word": "terrible", "phonetic": "/ˈterəbl/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "糟糕的；可怕的；严重的" }
    ]
  },
  {
    "id": "railway", "word": "railway", "phonetic": "/ˈreɪlweɪ/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "铁路，铁道" }
    ]
  },
  {
    "id": "ask", "word": "ask", "phonetic": "/ɑːsk/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "问；要求；邀请" }
    ]
  },
  {
    "id": "female", "word": "female", "phonetic": "/ˈfiːmeɪl/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "女性的；雌性的" },
      { "pos": "n.", "zh": "女子；雌性动物" }
    ]
  },
  {
    "id": "duration", "word": "duration", "phonetic": "/djuˈreɪʃən/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "持续，持久" }
    ]
  },
  {
    "id": "drink", "word": "drink", "phonetic": "/drɪŋk/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "喝；喝酒" },
      { "pos": "n.", "zh": "饮料；酒" }
    ]
  },
  {
    "id": "chess", "word": "chess", "phonetic": "/tʃes/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "棋；国际象棋" }
    ]
  },
  {
    "id": "vegetable", "word": "vegetable", "phonetic": "/ˈvedʒɪtəbl/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "蔬菜" }
    ]
  },
  {
    "id": "wool", "word": "wool", "phonetic": "/wʊl/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "羊毛；毛线，绒线" }
    ]
  },
  {
    "id": "napkin", "word": "napkin", "phonetic": "/ˈnæpkɪn/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "餐巾，餐巾纸" }
    ]
  },
  {
    "id": "cruise", "word": "cruise", "phonetic": "/kruːz/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "乘船游览，巡航" },
      { "pos": "v.", "zh": "乘船游览；巡航" }
    ]
  },
  {
    "id": "ninety", "word": "ninety", "phonetic": "/ˈnaɪnti/", "unit": 16,
    "senses": [
      { "pos": "num.", "zh": "九十，九十个" }
    ]
  },
  {
    "id": "regulate", "word": "regulate", "phonetic": "/ˈreɡjʊleɪt/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "管理，控制；调整" }
    ]
  },
  {
    "id": "tour", "word": "tour", "phonetic": "/tʊə/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "旅行，游历" },
      { "pos": "v.", "zh": "旅行，游历" }
    ]
  },
  {
    "id": "small", "word": "small", "phonetic": "/smɔːl/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "小的，少的；小型的" }
    ]
  },
  {
    "id": "grand", "word": "grand", "phonetic": "/ɡrænd/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "宏伟的；重大的" }
    ]
  },
  {
    "id": "tick", "word": "tick", "phonetic": "/tɪk/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "（表示正确的）勾号；滴答声" },
      { "pos": "v.", "zh": "打勾；滴答地响" }
    ]
  },
  {
    "id": "where", "word": "where", "phonetic": "/weə/", "unit": 16,
    "senses": [
      { "pos": "adv.", "zh": "在哪里，到哪里" },
      { "pos": "conj.", "zh": "在…的地方" }
    ]
  },
  {
    "id": "silicon", "word": "silicon", "phonetic": "/ˈsɪlɪkən/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "硅" }
    ]
  },
  {
    "id": "scholarship", "word": "scholarship", "phonetic": "/ˈskɒləʃɪp/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "奖学金；学问，学术成就" }
    ]
  },
  {
    "id": "kill", "word": "kill", "phonetic": "/kɪl/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "杀死；扼杀；消磨" }
    ]
  },
  {
    "id": "elderly", "word": "elderly", "phonetic": "/ˈeldərli/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "年长的，上了年纪的" }
    ]
  },
  {
    "id": "we", "word": "we", "phonetic": "/wiː/", "unit": 16,
    "senses": [
      { "pos": "pron.", "zh": "我们（作主语）" }
    ]
  },
  {
    "id": "original", "word": "original", "phonetic": "/əˈrɪdʒənəl/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "最初的；原作的；有独创性的" },
      { "pos": "n.", "zh": "原作，原件" }
    ]
  },
  {
    "id": "thought", "word": "thought", "phonetic": "/θɔːt/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "思想；思维；想法" }
    ]
  },
  {
    "id": "angle", "word": "angle", "phonetic": "/ˈæŋɡl/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "角，角度" }
    ]
  },
  {
    "id": "monkey", "word": "monkey", "phonetic": "/ˈmʌŋki/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "猴子，猿" }
    ]
  },
  {
    "id": "ribbon", "word": "ribbon", "phonetic": "/ˈrɪbən/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "缎带，丝带；带" }
    ]
  },
  {
    "id": "wife", "word": "wife", "phonetic": "/waɪf/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "妻子" }
    ]
  },
  {
    "id": "ownership", "word": "ownership", "phonetic": "/ˈəʊnəʃɪp/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "所有（权），所有制" }
    ]
  },
  {
    "id": "optimistic", "word": "optimistic", "phonetic": "/ˌɒptɪˈmɪstɪk/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "乐观的，乐观主义的" }
    ]
  },
  {
    "id": "squeeze", "word": "squeeze", "phonetic": "/skwiːz/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "榨，挤；压榨" }
    ]
  },
  {
    "id": "cancel", "word": "cancel", "phonetic": "/ˈkænsəl/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "取消，撤消；删去" }
    ]
  },
  {
    "id": "committee", "word": "committee", "phonetic": "/kəˈmɪti/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "委员会；全体委员" }
    ]
  },
  {
    "id": "different", "word": "different", "phonetic": "/ˈdɪfrənt/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "不同的；差异的；各种的" }
    ]
  },
  {
    "id": "deprive", "word": "deprive", "phonetic": "/dɪˈpraɪv/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "剥夺，使丧失" }
    ]
  },
  {
    "id": "textile", "word": "textile", "phonetic": "/ˈtekstaɪl/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "纺织品" },
      { "pos": "adj.", "zh": "纺织的" }
    ]
  },
  {
    "id": "jam", "word": "jam", "phonetic": "/dʒæm/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "果酱" },
      { "pos": "v.", "zh": "使塞满；使堵塞" },
      { "pos": "n.", "zh": "堵塞，拥挤" }
    ]
  },
  {
    "id": "fatigue", "word": "fatigue", "phonetic": "/fəˈtiːɡ/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "疲劳，劳累" }
    ]
  },
  {
    "id": "lawyer", "word": "lawyer", "phonetic": "/ˈlɔːjə/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "律师；法学家" }
    ]
  },
  {
    "id": "migrate", "word": "migrate", "phonetic": "/ˈmaɪɡreɪt/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "迁移，迁徙；移居" }
    ]
  },
  {
    "id": "check", "word": "check", "phonetic": "/tʃek/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "检查；制止" },
      { "pos": "n.", "zh": "检查" },
      { "pos": "n.", "zh": "支票" }
    ]
  },
  {
    "id": "full", "word": "full", "phonetic": "/fʊl/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "满的；完全的" }
    ]
  },
  {
    "id": "mechanize", "word": "mechanize", "phonetic": "/ˈmekənaɪz/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "使机械化" }
    ]
  },
  {
    "id": "revise", "word": "revise", "phonetic": "/rɪˈvaɪz/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "修订，校订；修改；复习" }
    ]
  },
  {
    "id": "require", "word": "require", "phonetic": "/rɪˈkwaɪə/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "需要；要求，命令" }
    ]
  },
  {
    "id": "hardship", "word": "hardship", "phonetic": "/ˈhɑːdˌʃɪp/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "艰难，困苦" }
    ]
  },
  {
    "id": "search", "word": "search", "phonetic": "/sɜːtʃ/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "搜寻，搜查" },
      { "pos": "n.", "zh": "搜寻，搜索" }
    ]
  },
  {
    "id": "second", "word": "second", "phonetic": "/ˈsekənd/", "unit": 16,
    "senses": [
      { "pos": "num.", "zh": "第二" },
      { "pos": "adj.", "zh": "二等的" },
      { "pos": "n.", "zh": "秒" }
    ]
  },
  {
    "id": "announce", "word": "announce", "phonetic": "/əˈnaʊns/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "宣布，宣告，发表" }
    ]
  },
  {
    "id": "pension", "word": "pension", "phonetic": "/ˈpenʃən/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "养老金，退休金；抚恤金" }
    ]
  },
  {
    "id": "as", "word": "as", "phonetic": "/æz/", "unit": 16,
    "senses": [
      { "pos": "conj.", "zh": "当…的时候；像…一样；因为" },
      { "pos": "prep.", "zh": "作为" }
    ]
  },
  {
    "id": "fairy", "word": "fairy", "phonetic": "/ˈferi/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "仙女，小精灵" }
    ]
  },
  {
    "id": "elephant", "word": "elephant", "phonetic": "/ˈelɪfənt/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "象" }
    ]
  },
  {
    "id": "soar", "word": "soar", "phonetic": "/sɔːr/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "猛增；高飞，翱翔" }
    ]
  },
  {
    "id": "limit", "word": "limit", "phonetic": "/ˈlɪmɪt/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "限度，限制；范围" },
      { "pos": "v.", "zh": "限制" }
    ]
  },
  {
    "id": "spell", "word": "spell", "phonetic": "/spel/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "拼写" },
      { "pos": "n.", "zh": "（持续的）一段时间；咒语" }
    ]
  },
  {
    "id": "terror", "word": "terror", "phonetic": "/ˈterə/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "恐怖，惊骇" }
    ]
  },
  {
    "id": "strong", "word": "strong", "phonetic": "/strɒŋ/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "强壮的；坚固的；强烈的；（茶、咖啡等）浓的" }
    ]
  },
  {
    "id": "commute", "word": "commute", "phonetic": "/kəˈmjuːt/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "（上下班）通勤" },
      { "pos": "n.", "zh": "通勤（路程）" }
    ]
  },
  {
    "id": "executive", "word": "executive", "phonetic": "/ɪɡˈzekjʊtɪv/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "（公司的）主管，高管" },
      { "pos": "adj.", "zh": "执行的；行政的" }
    ]
  },
  {
    "id": "riot", "word": "riot", "phonetic": "/ˈraɪət/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "暴乱，骚乱" },
      { "pos": "v.", "zh": "聚众闹事" }
    ]
  },
  {
    "id": "sauce", "word": "sauce", "phonetic": "/sɔːs/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "调味汁，酱汁" }
    ]
  },
  {
    "id": "background", "word": "background", "phonetic": "/ˈbækɡraʊnd/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "背景，后景，经历" }
    ]
  },
  {
    "id": "indispensable", "word": "indispensable", "phonetic": "/ˌɪndɪsˈpensəbl/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "必不可少的，必需的" }
    ]
  },
  {
    "id": "arm", "word": "arm", "phonetic": "/ɑːm/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "手臂；（复数）武器" },
      { "pos": "v.", "zh": "武装" }
    ]
  },
  {
    "id": "inevitable", "word": "inevitable", "phonetic": "/ɪnˈevɪtəbl/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "不可避免的，必然的" }
    ]
  },
  {
    "id": "mechanics", "word": "mechanics", "phonetic": "/mɪˈkænɪks/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "力学；技术性细节" }
    ]
  },
  {
    "id": "ring", "word": "ring", "phonetic": "/rɪŋ/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "戒指；环，圈" },
      { "pos": "v.", "zh": "（铃）响；按铃；（英）打电话" },
      { "pos": "n.", "zh": "铃声" }
    ]
  },
  {
    "id": "literal", "word": "literal", "phonetic": "/ˈlɪtərəl/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "字面的；逐字的" }
    ]
  },
  {
    "id": "widow", "word": "widow", "phonetic": "/ˈwɪdəʊ/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "寡妇" }
    ]
  },
  {
    "id": "hero", "word": "hero", "phonetic": "/ˈhɪərəʊ/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "男主角；英雄；勇士" }
    ]
  },
  {
    "id": "Saturday", "word": "Saturday", "phonetic": "/ˈsætədeɪ/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "星期六" }
    ]
  },
  {
    "id": "roast", "word": "roast", "phonetic": "/rəʊst/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "烤，炙，烘" }
    ]
  },
  {
    "id": "poll", "word": "poll", "phonetic": "/poʊl/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "民意调查；选举投票" },
      { "pos": "v.", "zh": "对…进行民意调查" }
    ]
  },
  {
    "id": "contradict", "word": "contradict", "phonetic": "/ˌkɑːntrəˈdɪkt/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "反驳；与…矛盾" }
    ]
  },
  {
    "id": "calm", "word": "calm", "phonetic": "/kɑːm/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "平静的；镇静的" },
      { "pos": "v.", "zh": "（使）平静下来" },
      { "pos": "n.", "zh": "平静" }
    ]
  },
  {
    "id": "whatsoever", "word": "whatsoever", "phonetic": "/ˌwɑːtsoʊˈevər/", "unit": 16,
    "senses": [
      { "pos": "adv.", "zh": "（用于否定句）任何，丝毫" }
    ]
  },
  {
    "id": "spur", "word": "spur", "phonetic": "/spɜː/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "激励，刺激" },
      { "pos": "v.", "zh": "激励，促进" }
    ]
  },
  {
    "id": "overlook", "word": "overlook", "phonetic": "/ˌəʊvəˈlʊk/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "忽视，看漏；俯瞰，眺望" }
    ]
  },
  {
    "id": "feather", "word": "feather", "phonetic": "/ˈfeðə/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "羽毛；翎毛；羽状物" }
    ]
  },
  {
    "id": "temper", "word": "temper", "phonetic": "/ˈtempə/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "脾气；心情，情绪" }
    ]
  },
  {
    "id": "novel", "word": "novel", "phonetic": "/ˈnɒvəl/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "小说" },
      { "pos": "adj.", "zh": "新颖的" }
    ]
  },
  {
    "id": "commodity", "word": "commodity", "phonetic": "/kəˈmɑːdəti/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "商品，日用品" }
    ]
  },
  {
    "id": "smog", "word": "smog", "phonetic": "/smɒɡ/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "烟雾" }
    ]
  },
  {
    "id": "revolve", "word": "revolve", "phonetic": "/rɪˈvɑːlv/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "旋转，绕转；以…为中心" }
    ]
  },
  {
    "id": "component", "word": "component", "phonetic": "/kəmˈpəʊnənt/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "组成部分；分；组件" }
    ]
  },
  {
    "id": "past", "word": "past", "phonetic": "/pɑːst/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "过去" },
      { "pos": "adj.", "zh": "过去的" },
      { "pos": "prep.", "zh": "经过；超过，晚于" }
    ]
  },
  {
    "id": "plow", "word": "plow", "phonetic": "/plaʊ/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "犁" },
      { "pos": "v.", "zh": "犁，耕" }
    ]
  },
  {
    "id": "ethic", "word": "ethic", "phonetic": "/ˈeθɪk/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "道德准则，伦理标准" }
    ]
  },
  {
    "id": "bloom", "word": "bloom", "phonetic": "/bluːm/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "花；开花期" },
      { "pos": "v.", "zh": "开花" }
    ]
  },
  {
    "id": "sport", "word": "sport", "phonetic": "/spɔːt/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "运动；运动会" }
    ]
  },
  {
    "id": "descend", "word": "descend", "phonetic": "/dɪˈsend/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "下来，下降；下倾" }
    ]
  },
  {
    "id": "badge", "word": "badge", "phonetic": "/bædʒ/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "徽章；标志" }
    ]
  },
  {
    "id": "economic", "word": "economic", "phonetic": "/ˌiːkəˈnɒmɪk/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "经济的，经济学的" }
    ]
  },
  {
    "id": "discovery", "word": "discovery", "phonetic": "/dɪsˈkʌvəri/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "发现；被发现的事物" }
    ]
  },
  {
    "id": "give", "word": "give", "phonetic": "/ɡɪv/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "给，送给；作（演讲等），举办" }
    ]
  },
  {
    "id": "bandage", "word": "bandage", "phonetic": "/ˈbændɪdʒ/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "绷带" },
      { "pos": "v.", "zh": "用绷带包扎" }
    ]
  },
  {
    "id": "smooth", "word": "smooth", "phonetic": "/smuːð/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "光滑的；平稳的；顺利的" }
    ]
  },
  {
    "id": "lap", "word": "lap", "phonetic": "/læp/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "膝部；一圈" }
    ]
  },
  {
    "id": "passport", "word": "passport", "phonetic": "/ˈpɑːspɔːt/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "护照" }
    ]
  },
  {
    "id": "peer", "word": "peer", "phonetic": "/pɪr/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "同龄人，同辈" },
      { "pos": "v.", "zh": "仔细看，凝视" }
    ]
  },
  {
    "id": "beforehand", "word": "beforehand", "phonetic": "/bɪˈfɔːrhænd/", "unit": 16,
    "senses": [
      { "pos": "adv.", "zh": "预先，事先" }
    ]
  },
  {
    "id": "imposing", "word": "imposing", "phonetic": "/ɪmˈpoʊzɪŋ/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "壮观的，气势宏伟的" }
    ]
  },
  {
    "id": "flee", "word": "flee", "phonetic": "/fliː/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "逃跑，逃离" }
    ]
  },
  {
    "id": "wet", "word": "wet", "phonetic": "/wet/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "湿的；下雨的" }
    ]
  },
  {
    "id": "session", "word": "session", "phonetic": "/ˈseʃən/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "（进行某活动的）一段时间，一场；会议" }
    ]
  },
  {
    "id": "disgust", "word": "disgust", "phonetic": "/dɪsˈɡʌst/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "厌恶，反感" },
      { "pos": "v.", "zh": "使厌恶" }
    ]
  },
  {
    "id": "orange", "word": "orange", "phonetic": "/ˈɒrɪndʒ/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "橙子；橙色" },
      { "pos": "adj.", "zh": "橙色的" }
    ]
  },
  {
    "id": "severe", "word": "severe", "phonetic": "/sɪˈvɪə/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "严重的；严厉的；（天气）恶劣的" }
    ]
  },
  {
    "id": "eventually", "word": "eventually", "phonetic": "/ɪˈventjuəli/", "unit": 16,
    "senses": [
      { "pos": "adv.", "zh": "（经过一段时间后）终于，最终" }
    ]
  },
  {
    "id": "glow", "word": "glow", "phonetic": "/ɡləʊ/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "发光，发热；（脸）发红" },
      { "pos": "n.", "zh": "光亮；红润" }
    ]
  },
  {
    "id": "dual", "word": "dual", "phonetic": "/ˈduːəl/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "双的，双重的" }
    ]
  },
  {
    "id": "additional", "word": "additional", "phonetic": "/əˈdɪʃənl/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "附加的，追加的" }
    ]
  },
  {
    "id": "remove", "word": "remove", "phonetic": "/rɪˈmuːv/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "移开，去除；脱掉；免去…的职务" }
    ]
  },
  {
    "id": "letter", "word": "letter", "phonetic": "/ˈletə/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "信；字母" }
    ]
  },
  {
    "id": "maid", "word": "maid", "phonetic": "/meɪd/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "女佣，女仆；少女" }
    ]
  },
  {
    "id": "romance", "word": "romance", "phonetic": "/ˈroʊmæns/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "浪漫史，爱情；爱情故事" }
    ]
  },
  {
    "id": "weapon", "word": "weapon", "phonetic": "/ˈwepən/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "武器，兵器" }
    ]
  },
  {
    "id": "ingredient", "word": "ingredient", "phonetic": "/ɪnˈɡriːdiənt/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "（食品的）原料，配料；要素" }
    ]
  },
  {
    "id": "mammal", "word": "mammal", "phonetic": "/ˈmæml/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "哺乳动物" }
    ]
  },
  {
    "id": "germ", "word": "germ", "phonetic": "/dʒɜːm/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "微生物，细菌，幼芽" }
    ]
  },
  {
    "id": "exclaim", "word": "exclaim", "phonetic": "/ɪksˈkleɪm/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "呼喊；惊叫" }
    ]
  },
  {
    "id": "gradually", "word": "gradually", "phonetic": "/ˈɡrædjuəli/", "unit": 16,
    "senses": [
      { "pos": "adv.", "zh": "逐渐地，逐步地" }
    ]
  },
  {
    "id": "incline", "word": "incline", "phonetic": "v. /ɪnˈklaɪn/；n. /ˈɪnklaɪn/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "使倾斜；使倾向于" },
      { "pos": "n.", "zh": "斜坡" }
    ]
  },
  {
    "id": "costly", "word": "costly", "phonetic": "/ˈkɒstli/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "昂贵的；价值高的" }
    ]
  },
  {
    "id": "defendant", "word": "defendant", "phonetic": "/dɪˈfendənt/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "被告" }
    ]
  },
  {
    "id": "furniture", "word": "furniture", "phonetic": "/ˈfɜːnɪtʃə/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "家具" }
    ]
  },
  {
    "id": "tennis", "word": "tennis", "phonetic": "/ˈtenɪs/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "网球，网球运动" }
    ]
  },
  {
    "id": "moon", "word": "moon", "phonetic": "/muːn/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "月球，月亮；卫星" }
    ]
  },
  {
    "id": "conscious", "word": "conscious", "phonetic": "/ˈkɒnʃəs/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "意识到的；有意的；神志清醒的" }
    ]
  },
  {
    "id": "naked", "word": "naked", "phonetic": "/ˈneɪkɪd/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "裸体的；无遮蔽的" }
    ]
  },
  {
    "id": "punish", "word": "punish", "phonetic": "/ˈpʌnɪʃ/", "unit": 16,
    "senses": [
      { "pos": "v.", "zh": "罚，惩罚，处罚" }
    ]
  },
  {
    "id": "experiment", "word": "experiment", "phonetic": "/ɪksˈperɪmənt/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "实验，试验" },
      { "pos": "v.", "zh": "做实验；尝试" }
    ]
  },
  {
    "id": "abundant", "word": "abundant", "phonetic": "/əˈbʌndənt/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "丰富的；大量的" }
    ]
  },
  {
    "id": "hunger", "word": "hunger", "phonetic": "/ˈhʌŋɡə/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "饿，饥饿；渴望" }
    ]
  },
  {
    "id": "jungle", "word": "jungle", "phonetic": "/ˈdʒʌŋɡl/", "unit": 16,
    "senses": [
      { "pos": "n.", "zh": "丛林，密林，莽丛" }
    ]
  },
  {
    "id": "victorious", "word": "victorious", "phonetic": "/vɪkˈtɔːriəs/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "胜利的，得胜的" }
    ]
  },
  {
    "id": "dynamic", "word": "dynamic", "phonetic": "/daɪˈnæmɪk/", "unit": 16,
    "senses": [
      { "pos": "adj.", "zh": "有活力的；动力的" }
    ]
  },
  // ==================== List 17 ====================
  {
    "id": "globe", "word": "globe", "phonetic": "/ɡləʊb/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "地球，世界；地球仪" }
    ]
  },
  {
    "id": "earthquake", "word": "earthquake", "phonetic": "/ˈɜːθkweɪk/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "地震；大震荡" }
    ]
  },
  {
    "id": "October", "word": "October", "phonetic": "/ɒkˈtəʊbə/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "十月" }
    ]
  },
  {
    "id": "probability", "word": "probability", "phonetic": "/ˌprɒbəˈbɪlɪti/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "可能性；概率" }
    ]
  },
  {
    "id": "crown", "word": "crown", "phonetic": "/kraʊn/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "王冠，冕；花冠" }
    ]
  },
  {
    "id": "myself", "word": "myself", "phonetic": "/maɪˈself/", "unit": 17,
    "senses": [
      { "pos": "pron.", "zh": "我自己；我亲自" }
    ]
  },
  {
    "id": "print", "word": "print", "phonetic": "/prɪnt/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "打印；印刷" },
      { "pos": "n.", "zh": "印出的文字，印刷字体" }
    ]
  },
  {
    "id": "god", "word": "god", "phonetic": "/ɡɒd/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "神，神像；上帝" }
    ]
  },
  {
    "id": "empire", "word": "empire", "phonetic": "/ˈempaɪə/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "帝国" }
    ]
  },
  {
    "id": "average", "word": "average", "phonetic": "/ˈævərɪdʒ/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "平均数" },
      { "pos": "adj.", "zh": "平均的" }
    ]
  },
  {
    "id": "dinner", "word": "dinner", "phonetic": "/ˈdɪnə/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "晚餐，正餐；宴会" }
    ]
  },
  {
    "id": "solid", "word": "solid", "phonetic": "/ˈsɒlɪd/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "固体的；结实的；可靠的" },
      { "pos": "n.", "zh": "固体" }
    ]
  },
  {
    "id": "sustain", "word": "sustain", "phonetic": "/səsˈteɪn/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "支撑；供养；忍受；保持，维持" }
    ]
  },
  {
    "id": "tram", "word": "tram", "phonetic": "/træm/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "（有轨）电车" }
    ]
  },
  {
    "id": "reap", "word": "reap", "phonetic": "/riːp/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "收割，收获" }
    ]
  },
  {
    "id": "era", "word": "era", "phonetic": "/ˈɪərə/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "时代，年代；纪元" }
    ]
  },
  {
    "id": "breast", "word": "breast", "phonetic": "/brest/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "乳房；胸脯，胸膛" }
    ]
  },
  {
    "id": "stool", "word": "stool", "phonetic": "/stuːl/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "凳子" }
    ]
  },
  {
    "id": "digest", "word": "digest", "phonetic": "v. /daɪˈdʒest/；n. /ˈdaɪdʒest/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "消化；领会" },
      { "pos": "n.", "zh": "文摘" }
    ]
  },
  {
    "id": "style", "word": "style", "phonetic": "/staɪl/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "风格；文体；式样" }
    ]
  },
  {
    "id": "grind", "word": "grind", "phonetic": "/ɡraɪnd/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "磨（碎）；磨快" }
    ]
  },
  {
    "id": "automobile", "word": "automobile", "phonetic": "/ˈɔːtəməbiːl/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "汽车，机动车" }
    ]
  },
  {
    "id": "oriental", "word": "oriental", "phonetic": "/ˌɔːriˈentl/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "东方的；东方国家的" }
    ]
  },
  {
    "id": "reply", "word": "reply", "phonetic": "/rɪˈplaɪ/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "回答，答复" },
      { "pos": "n.", "zh": "回答，答复" }
    ]
  },
  {
    "id": "gravity", "word": "gravity", "phonetic": "/ˈɡrævɪti/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "重力，引力；严重性" }
    ]
  },
  {
    "id": "formulate", "word": "formulate", "phonetic": "/ˈfɔːrmjuleɪt/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "制定，规划；阐述" }
    ]
  },
  {
    "id": "migrant", "word": "migrant", "phonetic": "/ˈmaɪɡrənt/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "移民，（外来）务工者；候鸟" },
      { "pos": "adj.", "zh": "迁移的" }
    ]
  },
  {
    "id": "preposition", "word": "preposition", "phonetic": "/ˌprepəˈzɪʃən/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "前置词，介词" }
    ]
  },
  {
    "id": "tailor", "word": "tailor", "phonetic": "/ˈteɪlə/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "裁缝" },
      { "pos": "v.", "zh": "裁制衣服" }
    ]
  },
  {
    "id": "hamburger", "word": "hamburger", "phonetic": "/ˈhæmbɜːɡə/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "汉堡包，牛肉饼" }
    ]
  },
  {
    "id": "historic", "word": "historic", "phonetic": "/hɪˈstɔːrɪk/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "有历史意义的，历史性的" }
    ]
  },
  {
    "id": "cereal", "word": "cereal", "phonetic": "/ˈsɪriəl/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "谷物；（早餐）麦片" }
    ]
  },
  {
    "id": "fiber", "word": "fiber", "phonetic": "/ˈfaɪbə/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "纤维，纤维质" }
    ]
  },
  {
    "id": "gut", "word": "gut", "phonetic": "/ɡʌt/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "肠子，内脏；勇气；直觉" }
    ]
  },
  {
    "id": "communism", "word": "communism", "phonetic": "/ˈkɒmjʊnɪzəm/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "共产主义" }
    ]
  },
  {
    "id": "orchestra", "word": "orchestra", "phonetic": "/ˈɔːkɪstrə/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "管弦乐队" }
    ]
  },
  {
    "id": "tax", "word": "tax", "phonetic": "/tæks/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "税，税款" },
      { "pos": "v.", "zh": "对…征税" }
    ]
  },
  {
    "id": "odds", "word": "odds", "phonetic": "/ɑːdz/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "可能性，机会；不利条件" }
    ]
  },
  {
    "id": "quarrel", "word": "quarrel", "phonetic": "/ˈkwɒrəl/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "争吵，吵架" },
      { "pos": "v.", "zh": "争吵，吵架" }
    ]
  },
  {
    "id": "cafeteria", "word": "cafeteria", "phonetic": "/ˌkæfɪˈtɪəriə/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "自助食堂" }
    ]
  },
  {
    "id": "stadium", "word": "stadium", "phonetic": "/ˈsteɪdiəm/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "体育场，体育馆" }
    ]
  },
  {
    "id": "guardian", "word": "guardian", "phonetic": "/ˈɡɑːrdiən/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "监护人；保护者" }
    ]
  },
  {
    "id": "patient", "word": "patient", "phonetic": "/ˈpeɪʃənt/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "有耐心的" },
      { "pos": "n.", "zh": "病人" }
    ]
  },
  {
    "id": "everyday", "word": "everyday", "phonetic": "/ˈevrideɪ/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "每天的，日常的" }
    ]
  },
  {
    "id": "carrot", "word": "carrot", "phonetic": "/ˈkærət/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "胡萝卜" }
    ]
  },
  {
    "id": "hard", "word": "hard", "phonetic": "/hɑːd/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "硬的；困难的；努力的" },
      { "pos": "adv.", "zh": "努力地；猛烈地" }
    ]
  },
  {
    "id": "tough", "word": "tough", "phonetic": "/tʌf/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "坚韧的；健壮的；困难的；强硬的" }
    ]
  },
  {
    "id": "parcel", "word": "parcel", "phonetic": "/ˈpɑːsl/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "包裹，小包，邮包" }
    ]
  },
  {
    "id": "pot", "word": "pot", "phonetic": "/pɒt/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "锅，壶，罐，盆" }
    ]
  },
  {
    "id": "entire", "word": "entire", "phonetic": "/ɪnˈtaɪə/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "全部的，整个的" }
    ]
  },
  {
    "id": "electronics", "word": "electronics", "phonetic": "/ɪlekˈtrɒnɪks/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "电子学；电子产品" }
    ]
  },
  {
    "id": "paw", "word": "paw", "phonetic": "/pɔː/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "脚爪，爪子" }
    ]
  },
  {
    "id": "moisture", "word": "moisture", "phonetic": "/ˈmɔɪstʃə/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "水分，湿气" }
    ]
  },
  {
    "id": "colleague", "word": "colleague", "phonetic": "/ˈkɒliːɡ/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "同事，同僚" }
    ]
  },
  {
    "id": "paint", "word": "paint", "phonetic": "/peɪnt/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "（用颜料）画；刷油漆" },
      { "pos": "n.", "zh": "油漆；颜料" }
    ]
  },
  {
    "id": "contradiction", "word": "contradiction", "phonetic": "/ˌkɒntrəˈdɪkʃən/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "矛盾，不一致；否认" }
    ]
  },
  {
    "id": "pillow", "word": "pillow", "phonetic": "/ˈpɪləʊ/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "枕头" }
    ]
  },
  {
    "id": "applaud", "word": "applaud", "phonetic": "/əˈplɔːd/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "鼓掌；称赞" }
    ]
  },
  {
    "id": "heaven", "word": "heaven", "phonetic": "/ˈhevn/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "天堂；天，天空" }
    ]
  },
  {
    "id": "satisfy", "word": "satisfy", "phonetic": "/ˈsætɪsfaɪ/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "满足；使满意" }
    ]
  },
  {
    "id": "living", "word": "living", "phonetic": "/ˈlɪvɪŋ/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "活的" },
      { "pos": "n.", "zh": "生活，生计" }
    ]
  },
  {
    "id": "loaf", "word": "loaf", "phonetic": "/ləʊf/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "一条面包，一个面包" }
    ]
  },
  {
    "id": "constitute", "word": "constitute", "phonetic": "/ˈkɑːnstətuːt/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "构成，组成；设立" }
    ]
  },
  {
    "id": "billionaire", "word": "billionaire", "phonetic": "/ˌbɪljəˈner/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "亿万富翁" }
    ]
  },
  {
    "id": "would", "word": "would", "phonetic": "/wʊd/", "unit": 17,
    "senses": [
      { "pos": "aux.", "zh": "将，会（will 的过去式）；愿意；（过去）总是" }
    ]
  },
  {
    "id": "sample", "word": "sample", "phonetic": "/ˈsæmpl/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "样品；样本" },
      { "pos": "v.", "zh": "品尝；抽样调查" }
    ]
  },
  {
    "id": "structural", "word": "structural", "phonetic": "/ˈstrʌktʃərəl/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "结构的，构造的" }
    ]
  },
  {
    "id": "legal", "word": "legal", "phonetic": "/ˈliːɡəl/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "法律的；合法的" }
    ]
  },
  {
    "id": "authentic", "word": "authentic", "phonetic": "/ɔːˈθentɪk/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "真正的，真实的；可靠的" }
    ]
  },
  {
    "id": "tutor", "word": "tutor", "phonetic": "/ˈtjuːtə/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "家庭教师；导师" }
    ]
  },
  {
    "id": "runway", "word": "runway", "phonetic": "/ˈrʌnweɪ/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "（机场的）跑道；（时装表演的）T 型台" }
    ]
  },
  {
    "id": "booth", "word": "booth", "phonetic": "/buːð/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "货摊；公用电话亭" }
    ]
  },
  {
    "id": "authorize", "word": "authorize", "phonetic": "/ˈɔːθəraɪz/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "授权，批准" }
    ]
  },
  {
    "id": "woolen", "word": "woolen", "phonetic": "/ˈwʊlɪn/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "羊毛制的，毛线的" }
    ]
  },
  {
    "id": "half", "word": "half", "phonetic": "/hɑːf/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "半，一半" },
      { "pos": "adj.", "zh": "一半的" }
    ]
  },
  {
    "id": "lively", "word": "lively", "phonetic": "/ˈlaɪvli/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "活泼的；逼真的" }
    ]
  },
  {
    "id": "facility", "word": "facility", "phonetic": "/fəˈsɪlɪti/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "（常用复数）设施，设备；（学习等的）天赋" }
    ]
  },
  {
    "id": "strain", "word": "strain", "phonetic": "/streɪn/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "压力，紧张；拉伤" },
      { "pos": "v.", "zh": "拉伤；尽力；拉紧" }
    ]
  },
  {
    "id": "blueprint", "word": "blueprint", "phonetic": "/ˈbluːprɪnt/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "蓝图，计划" }
    ]
  },
  {
    "id": "economics", "word": "economics", "phonetic": "/ˌiːkəˈnɑːmɪks/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "经济学；经济情况" }
    ]
  },
  {
    "id": "elbow", "word": "elbow", "phonetic": "/ˈelbəʊ/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "肘，肘部；弯管" }
    ]
  },
  {
    "id": "build", "word": "build", "phonetic": "/bɪld/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "建筑；建立；创立" }
    ]
  },
  {
    "id": "warmth", "word": "warmth", "phonetic": "/wɔːmθ/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "暖和，温暖；热烈" }
    ]
  },
  {
    "id": "feel", "word": "feel", "phonetic": "/fiːl/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "感到，觉得；摸，触；认为" },
      { "pos": "n.", "zh": "感觉；手感" }
    ]
  },
  {
    "id": "Olympic", "word": "Olympic", "phonetic": "/əˈlɪmpɪk/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "奥林匹克的，奥运会的" }
    ]
  },
  {
    "id": "urban", "word": "urban", "phonetic": "/ˈɜːrbən/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "城市的，都市的" }
    ]
  },
  {
    "id": "precision", "word": "precision", "phonetic": "/prɪˈsɪʒən/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "精确，精密，精密度" }
    ]
  },
  {
    "id": "cargo", "word": "cargo", "phonetic": "/ˈkɑːɡəʊ/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "船货，货物" }
    ]
  },
  {
    "id": "siege", "word": "siege", "phonetic": "/siːdʒ/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "包围，围攻" }
    ]
  },
  {
    "id": "captain", "word": "captain", "phonetic": "/ˈkæptɪn/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "船长，机长；队长；（陆军）上尉" }
    ]
  },
  {
    "id": "bold", "word": "bold", "phonetic": "/bəʊld/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "大胆的；冒失的" }
    ]
  },
  {
    "id": "treaty", "word": "treaty", "phonetic": "/ˈtriːti/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "条约；协议，协定" }
    ]
  },
  {
    "id": "barbecue", "word": "barbecue", "phonetic": "/ˈbɑːrbɪkjuː/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "烧烤（野餐）" },
      { "pos": "v.", "zh": "烧烤" }
    ]
  },
  {
    "id": "error", "word": "error", "phonetic": "/ˈerə/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "错误，谬误；差错" }
    ]
  },
  {
    "id": "border", "word": "border", "phonetic": "/ˈbɔːdə/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "边界，国界；边缘" },
      { "pos": "v.", "zh": "与…接壤" }
    ]
  },
  {
    "id": "suspend", "word": "suspend", "phonetic": "/səsˈpend/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "暂停，中止；使停学（或停职）；悬挂" }
    ]
  },
  {
    "id": "provide", "word": "provide", "phonetic": "/prəˈvaɪd/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "提供；装备，供给" }
    ]
  },
  {
    "id": "specialize", "word": "specialize", "phonetic": "/ˈspeʃəlaɪz/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "（和 in 连用）专攻，专门从事" }
    ]
  },
  {
    "id": "addiction", "word": "addiction", "phonetic": "/əˈdɪkʃn/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "上瘾，沉迷" }
    ]
  },
  {
    "id": "cinema", "word": "cinema", "phonetic": "/ˈsɪnɪmə/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "电影院；电影，影片" }
    ]
  },
  {
    "id": "road", "word": "road", "phonetic": "/rəʊd/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "路，道路，公路" }
    ]
  },
  {
    "id": "gaze", "word": "gaze", "phonetic": "/ɡeɪz/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "凝视，注视" },
      { "pos": "n.", "zh": "凝视，注视" }
    ]
  },
  {
    "id": "undoubtedly", "word": "undoubtedly", "phonetic": "/ʌnˈdaʊtɪdli/", "unit": 17,
    "senses": [
      { "pos": "adv.", "zh": "毋庸置疑地，肯定地" }
    ]
  },
  {
    "id": "pigeon", "word": "pigeon", "phonetic": "/ˈpɪdʒɪn/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "鸽子，信鸽" }
    ]
  },
  {
    "id": "imagine", "word": "imagine", "phonetic": "/ɪˈmædʒɪn/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "想象，设想；料想" }
    ]
  },
  {
    "id": "symptom", "word": "symptom", "phonetic": "/ˈsɪmptəm/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "症状；征兆" }
    ]
  },
  {
    "id": "logical", "word": "logical", "phonetic": "/ˈlɒdʒɪkəl/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "逻辑的；符合逻辑的" }
    ]
  },
  {
    "id": "accidental", "word": "accidental", "phonetic": "/ˌæksɪˈdentl/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "意外的，偶然的" }
    ]
  },
  {
    "id": "notice", "word": "notice", "phonetic": "/ˈnəʊtɪs/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "注意到" },
      { "pos": "n.", "zh": "通知，布告；注意" }
    ]
  },
  {
    "id": "opening", "word": "opening", "phonetic": "/ˈəʊpnɪŋ/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "开始的" },
      { "pos": "n.", "zh": "开始；空缺；开口" }
    ]
  },
  {
    "id": "type", "word": "type", "phonetic": "/taɪp/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "型，类型" },
      { "pos": "v.", "zh": "打字" }
    ]
  },
  {
    "id": "platform", "word": "platform", "phonetic": "/ˈplætfɔːm/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "平台；站台；讲台" }
    ]
  },
  {
    "id": "permit", "word": "permit", "phonetic": "v. /pəˈmɪt/；n. /ˈpɜːmɪt/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "允许" },
      { "pos": "n.", "zh": "执照，许可证" }
    ]
  },
  {
    "id": "leadership", "word": "leadership", "phonetic": "/ˈliːdəʃɪp/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "领导地位；领导能力；领导层" }
    ]
  },
  {
    "id": "flesh", "word": "flesh", "phonetic": "/fleʃ/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "肉，肌肉；肉体" }
    ]
  },
  {
    "id": "eighth", "word": "eighth", "phonetic": "/eɪtθ/", "unit": 17,
    "senses": [
      { "pos": "num.", "zh": "第八" },
      { "pos": "n.", "zh": "八分之一" }
    ]
  },
  {
    "id": "satisfaction", "word": "satisfaction", "phonetic": "/ˌsætɪsˈfækʃən/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "满意，满足" }
    ]
  },
  {
    "id": "orbit", "word": "orbit", "phonetic": "/ˈɔːbɪt/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "运行轨道" },
      { "pos": "v.", "zh": "环绕" }
    ]
  },
  {
    "id": "protective", "word": "protective", "phonetic": "/prəˈtektɪv/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "保护的，防护的" }
    ]
  },
  {
    "id": "elite", "word": "elite", "phonetic": "/eɪˈliːt/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "精英，杰出人物" },
      { "pos": "adj.", "zh": "精英的" }
    ]
  },
  {
    "id": "just", "word": "just", "phonetic": "/dʒʌst/", "unit": 17,
    "senses": [
      { "pos": "adv.", "zh": "刚刚；只是，仅仅；正好" },
      { "pos": "adj.", "zh": "公正的，正义的" }
    ]
  },
  {
    "id": "gap", "word": "gap", "phonetic": "/ɡæp/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "缺口；间隔；差距" }
    ]
  },
  {
    "id": "expression", "word": "expression", "phonetic": "/ɪksˈpreʃən/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "词句；表达；表情" }
    ]
  },
  {
    "id": "republic", "word": "republic", "phonetic": "/rɪˈpʌblɪk/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "共和国，共和政体" }
    ]
  },
  {
    "id": "intensive", "word": "intensive", "phonetic": "/ɪnˈtensɪv/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "密集的，强化的；（农业）精耕细作的" }
    ]
  },
  {
    "id": "proceed", "word": "proceed", "phonetic": "/prəˈsiːd/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "进行；继续进行" }
    ]
  },
  {
    "id": "go", "word": "go", "phonetic": "/ɡəʊ/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "去；走，离开；变得；进行" },
      { "pos": "n.", "zh": "尝试；轮到的机会" }
    ]
  },
  {
    "id": "pinch", "word": "pinch", "phonetic": "/pɪntʃ/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "捏，拧，掐掉" }
    ]
  },
  {
    "id": "nutrition", "word": "nutrition", "phonetic": "/nuˈtrɪʃn/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "营养（学）" }
    ]
  },
  {
    "id": "intent", "word": "intent", "phonetic": "/ɪnˈtent/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "意图，目的" },
      { "pos": "adj.", "zh": "专注的；坚决要做的" }
    ]
  },
  {
    "id": "crystal", "word": "crystal", "phonetic": "/ˈkrɪstl/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "水晶，结晶体；晶粒" }
    ]
  },
  {
    "id": "dead", "word": "dead", "phonetic": "/ded/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "死的，无生命的" }
    ]
  },
  {
    "id": "mislead", "word": "mislead", "phonetic": "/mɪsˈliːd/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "误导，使误解" }
    ]
  },
  {
    "id": "cord", "word": "cord", "phonetic": "/kɔːd/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "细绳，粗线，索" }
    ]
  },
  {
    "id": "detection", "word": "detection", "phonetic": "/dɪˈtekʃən/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "察觉，发觉；侦察" }
    ]
  },
  {
    "id": "dirt", "word": "dirt", "phonetic": "/dɜːt/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "尘，土；污物，污垢" }
    ]
  },
  {
    "id": "clock", "word": "clock", "phonetic": "/klɒk/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "钟，仪表" }
    ]
  },
  {
    "id": "ready", "word": "ready", "phonetic": "/ˈredi/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "准备好的；愿意的" }
    ]
  },
  {
    "id": "adequate", "word": "adequate", "phonetic": "/ˈædɪkwɪt/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "足够的；可以胜任的" }
    ]
  },
  {
    "id": "notebook", "word": "notebook", "phonetic": "/ˈnəʊtbʊk/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "笔记本；笔记本电脑" }
    ]
  },
  {
    "id": "Thanksgiving", "word": "Thanksgiving", "phonetic": "/ˌθæŋksˈɡɪvɪŋ/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "感恩节" }
    ]
  },
  {
    "id": "render", "word": "render", "phonetic": "/ˈrendə/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "表示，给予；使得" }
    ]
  },
  {
    "id": "proper", "word": "proper", "phonetic": "/ˈprɒpə/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "适当的，恰当的；正式的；得体的" }
    ]
  },
  {
    "id": "truck", "word": "truck", "phonetic": "/trʌk/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "卡车，载重汽车" }
    ]
  },
  {
    "id": "knife", "word": "knife", "phonetic": "/naɪf/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "小刀，刀，餐刀" }
    ]
  },
  {
    "id": "optional", "word": "optional", "phonetic": "/ˈɒpʃənəl/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "可以任意选择的" }
    ]
  },
  {
    "id": "will", "word": "will", "phonetic": "/wɪl/", "unit": 17,
    "senses": [
      { "pos": "aux.", "zh": "将要，会；愿" },
      { "pos": "n.", "zh": "意志；遗嘱" }
    ]
  },
  {
    "id": "onion", "word": "onion", "phonetic": "/ˈʌnjən/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "洋葱，洋葱头" }
    ]
  },
  {
    "id": "observe", "word": "observe", "phonetic": "/əbˈzɜːv/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "观察；遵守；看到；说" }
    ]
  },
  {
    "id": "purse", "word": "purse", "phonetic": "/pɜːs/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "钱包，小钱袋，手袋" }
    ]
  },
  {
    "id": "lens", "word": "lens", "phonetic": "/lenz/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "透镜，镜片；镜头" }
    ]
  },
  {
    "id": "obedience", "word": "obedience", "phonetic": "/əˈbiːdiəns/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "服从，顺从" }
    ]
  },
  {
    "id": "tame", "word": "tame", "phonetic": "/teɪm/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "驯服的；顺从的" },
      { "pos": "v.", "zh": "驯服" }
    ]
  },
  {
    "id": "trouble", "word": "trouble", "phonetic": "/ˈtrʌbl/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "麻烦，困难；烦恼" },
      { "pos": "v.", "zh": "使烦恼；麻烦（某人）" }
    ]
  },
  {
    "id": "hire", "word": "hire", "phonetic": "/ˈhaɪə/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "雇用；租用" },
      { "pos": "n.", "zh": "租用；新雇员" }
    ]
  },
  {
    "id": "flaw", "word": "flaw", "phonetic": "/flɔː/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "缺点，瑕疵" }
    ]
  },
  {
    "id": "oblige", "word": "oblige", "phonetic": "/əˈblaɪdʒ/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "迫使；（用被动语态）使感激" }
    ]
  },
  {
    "id": "traffic", "word": "traffic", "phonetic": "/ˈtræfɪk/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "交通，通行；交通量" }
    ]
  },
  {
    "id": "vegetarian", "word": "vegetarian", "phonetic": "/ˌvedʒəˈteriən/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "素食者" },
      { "pos": "adj.", "zh": "素食的" }
    ]
  },
  {
    "id": "obese", "word": "obese", "phonetic": "/oʊˈbiːs/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "过度肥胖的" }
    ]
  },
  {
    "id": "hectare", "word": "hectare", "phonetic": "/ˈhekter/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "公顷" }
    ]
  },
  {
    "id": "objection", "word": "objection", "phonetic": "/əbˈdʒekʃən/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "反对，异议；不喜欢" }
    ]
  },
  {
    "id": "basically", "word": "basically", "phonetic": "/ˈbeɪsɪkəli/", "unit": 17,
    "senses": [
      { "pos": "adv.", "zh": "基本上" }
    ]
  },
  {
    "id": "cooker", "word": "cooker", "phonetic": "/ˈkʊkər/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "炊具，炉灶" }
    ]
  },
  {
    "id": "study", "word": "study", "phonetic": "/ˈstʌdi/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "学习；研究" },
      { "pos": "n.", "zh": "研究；学习；书房" }
    ]
  },
  {
    "id": "facilitate", "word": "facilitate", "phonetic": "/fəˈsɪlɪteɪt/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "使便利，促进" }
    ]
  },
  {
    "id": "cent", "word": "cent", "phonetic": "/sent/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "分（货币单位）；一分钱硬币" }
    ]
  },
  {
    "id": "probably", "word": "probably", "phonetic": "/ˈprɒbəbəli/", "unit": 17,
    "senses": [
      { "pos": "adv.", "zh": "很可能，大概" }
    ]
  },
  {
    "id": "smell", "word": "smell", "phonetic": "/smel/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "闻，闻到；闻起来" },
      { "pos": "n.", "zh": "气味；嗅觉" }
    ]
  },
  {
    "id": "enthusiastic", "word": "enthusiastic", "phonetic": "/ɪnθjuːzɪˈæstɪk/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "热情的，热心的" }
    ]
  },
  {
    "id": "spot", "word": "spot", "phonetic": "/spɒt/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "点，斑点；地点" },
      { "pos": "v.", "zh": "认出，发现" }
    ]
  },
  {
    "id": "boxing", "word": "boxing", "phonetic": "/ˈbɑːksɪŋ/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "拳击" }
    ]
  },
  {
    "id": "less", "word": "less", "phonetic": "/les/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "更少的" },
      { "pos": "adv.", "zh": "更少地" }
    ]
  },
  {
    "id": "emphatic", "word": "emphatic", "phonetic": "/ɪmˈfætɪk/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "强调的；断然的" }
    ]
  },
  {
    "id": "preview", "word": "preview", "phonetic": "/ˈpriːvjuː/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "预演，预映；预告片" },
      { "pos": "v.", "zh": "预先查看；预习" }
    ]
  },
  {
    "id": "range", "word": "range", "phonetic": "/reɪndʒ/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "范围；一系列；山脉" },
      { "pos": "v.", "zh": "（在一定范围内）变化" }
    ]
  },
  {
    "id": "monstrous", "word": "monstrous", "phonetic": "/ˈmɑːnstrəs/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "骇人听闻的，丑恶的；巨大的" }
    ]
  },
  {
    "id": "weak", "word": "weak", "phonetic": "/wiːk/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "弱的；软弱的" }
    ]
  },
  {
    "id": "themselves", "word": "themselves", "phonetic": "/ðəmˈselvz/", "unit": 17,
    "senses": [
      { "pos": "pron.", "zh": "他们（她们、它们）自己" }
    ]
  },
  {
    "id": "intelligent", "word": "intelligent", "phonetic": "/ɪnˈtelɪdʒənt/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "聪明的，有才智的；（机器等）智能的" }
    ]
  },
  {
    "id": "miracle", "word": "miracle", "phonetic": "/ˈmɪrəkl/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "奇迹，令人惊奇的人" }
    ]
  },
  {
    "id": "Friday", "word": "Friday", "phonetic": "/ˈfraɪdeɪ/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "星期五" }
    ]
  },
  {
    "id": "wash", "word": "wash", "phonetic": "/wɒʃ/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "洗，洗涤；（水流）冲走" },
      { "pos": "n.", "zh": "洗；要洗的衣物" }
    ]
  },
  {
    "id": "oppose", "word": "oppose", "phonetic": "/əˈpəʊz/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "反对；反抗" }
    ]
  },
  {
    "id": "prevalence", "word": "prevalence", "phonetic": "/ˈprevələns/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "流行，普遍" }
    ]
  },
  {
    "id": "occurrence", "word": "occurrence", "phonetic": "/əˈkʌrəns/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "发生，出现；事件" }
    ]
  },
  {
    "id": "react", "word": "react", "phonetic": "/rɪˈækt/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "作出反应，回应；起（化学）反应" }
    ]
  },
  {
    "id": "Marxism", "word": "Marxism", "phonetic": "/ˈmɑːksɪzəm/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "马克思主义" }
    ]
  },
  {
    "id": "shadow", "word": "shadow", "phonetic": "/ˈʃædəʊ/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "阴影，阴，影子" }
    ]
  },
  {
    "id": "statistical", "word": "statistical", "phonetic": "/stəˈtɪstɪkəl/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "统计的，统计学的" }
    ]
  },
  {
    "id": "cholesterol", "word": "cholesterol", "phonetic": "/kəˈlestərɔːl/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "胆固醇" }
    ]
  },
  {
    "id": "steamer", "word": "steamer", "phonetic": "/ˈstiːmə/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "轮船，汽船" }
    ]
  },
  {
    "id": "grab", "word": "grab", "phonetic": "/ɡræb/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "抓住，抢夺" }
    ]
  },
  {
    "id": "artistic", "word": "artistic", "phonetic": "/ɑːˈtɪstɪk/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "艺术的；艺术家的" }
    ]
  },
  {
    "id": "influence", "word": "influence", "phonetic": "/ˈɪnfluəns/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "影响；势力" },
      { "pos": "v.", "zh": "影响" }
    ]
  },
  {
    "id": "out", "word": "out", "phonetic": "/aʊt/", "unit": 17,
    "senses": [
      { "pos": "adv.", "zh": "出，向外；不在家；（灯、火）熄灭" }
    ]
  },
  {
    "id": "thesis", "word": "thesis", "phonetic": "/ˈθiːsɪs/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "论文，毕业论文；论点" }
    ]
  },
  {
    "id": "sixteen", "word": "sixteen", "phonetic": "/ˌsɪksˈtiːn/", "unit": 17,
    "senses": [
      { "pos": "num.", "zh": "十六，十六个" }
    ]
  },
  {
    "id": "attempt", "word": "attempt", "phonetic": "/əˈtempt/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "尝试，试图" },
      { "pos": "n.", "zh": "企图" }
    ]
  },
  {
    "id": "calculation", "word": "calculation", "phonetic": "/ˌkælkjʊˈleɪʃən/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "计算，计算结果" }
    ]
  },
  {
    "id": "limb", "word": "limb", "phonetic": "/lɪm/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "肢，臂，翼；树枝" }
    ]
  },
  {
    "id": "most", "word": "most", "phonetic": "/məʊst/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "大多数的；最多的" },
      { "pos": "pron.", "zh": "大多数；最大量" },
      { "pos": "adv.", "zh": "最；很" }
    ]
  },
  {
    "id": "reluctance", "word": "reluctance", "phonetic": "/rɪˈlʌktəns/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "不情愿，勉强" }
    ]
  },
  {
    "id": "sacrifice", "word": "sacrifice", "phonetic": "/ˈsækrɪfaɪs/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "牺牲；献祭" },
      { "pos": "v.", "zh": "牺牲；献祭" }
    ]
  },
  {
    "id": "triple", "word": "triple", "phonetic": "/ˈtrɪpl/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "三倍的；三部分的" },
      { "pos": "v.", "zh": "使增至三倍" }
    ]
  },
  {
    "id": "bathe", "word": "bathe", "phonetic": "/beɪð/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "给…洗澡；弄湿" }
    ]
  },
  {
    "id": "ship", "word": "ship", "phonetic": "/ʃɪp/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "（大）船，舰" },
      { "pos": "v.", "zh": "运送，发货" }
    ]
  },
  {
    "id": "curl", "word": "curl", "phonetic": "/kɜːl/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "（使）卷曲；蜷缩" },
      { "pos": "n.", "zh": "卷发" }
    ]
  },
  {
    "id": "establish", "word": "establish", "phonetic": "/ɪsˈtæblɪʃ/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "建立，设立；确立" }
    ]
  },
  {
    "id": "delight", "word": "delight", "phonetic": "/dɪˈlaɪt/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "快乐" },
      { "pos": "v.", "zh": "使高兴" }
    ]
  },
  {
    "id": "nowhere", "word": "nowhere", "phonetic": "/ˈnəʊhweə/", "unit": 17,
    "senses": [
      { "pos": "adv.", "zh": "任何地方都不" }
    ]
  },
  {
    "id": "prose", "word": "prose", "phonetic": "/proʊz/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "散文" }
    ]
  },
  {
    "id": "sew", "word": "sew", "phonetic": "/səʊ/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "缝制；缝纫" }
    ]
  },
  {
    "id": "fog", "word": "fog", "phonetic": "/fɒɡ/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "雾；烟雾，尘雾" }
    ]
  },
  {
    "id": "flood", "word": "flood", "phonetic": "/flʌd/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "洪水" },
      { "pos": "v.", "zh": "淹没" }
    ]
  },
  {
    "id": "row", "word": "row", "phonetic": "/rəʊ/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "（一）排，（一）行" },
      { "pos": "v.", "zh": "划（船等）" }
    ]
  },
  {
    "id": "engineer", "word": "engineer", "phonetic": "/ˌendʒɪˈnɪə/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "工程师，技师" }
    ]
  },
  {
    "id": "mainland", "word": "mainland", "phonetic": "/ˈmeɪnlənd/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "大陆" }
    ]
  },
  {
    "id": "adverb", "word": "adverb", "phonetic": "/ˈædvɜːb/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "副词" }
    ]
  },
  {
    "id": "pioneer", "word": "pioneer", "phonetic": "/ˌpaɪəˈnɪə/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "先驱，先锋；拓荒者" },
      { "pos": "v.", "zh": "开创，倡导" }
    ]
  },
  {
    "id": "sack", "word": "sack", "phonetic": "/sæk/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "麻袋，大口袋" },
      { "pos": "v.", "zh": "解雇，开除" }
    ]
  },
  {
    "id": "circle", "word": "circle", "phonetic": "/ˈsɜːkl/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "圆，圆圈；圈子" },
      { "pos": "v.", "zh": "圈出；环绕" }
    ]
  },
  {
    "id": "defense", "word": "defense", "phonetic": "/dɪˈfens/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "防御；防务；辩护" }
    ]
  },
  {
    "id": "investigation", "word": "investigation", "phonetic": "/ɪnˌvestɪˈɡeɪʃən/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "调查，调查研究" }
    ]
  },
  {
    "id": "slow", "word": "slow", "phonetic": "/sləʊ/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "慢的；迟钝的" },
      { "pos": "v.", "zh": "（使）减速，（使）放慢" }
    ]
  },
  {
    "id": "crack", "word": "crack", "phonetic": "/kræk/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "裂缝，裂纹" },
      { "pos": "v.", "zh": "爆裂" }
    ]
  },
  {
    "id": "differ", "word": "differ", "phonetic": "/ˈdɪfə/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "不同，相异" }
    ]
  },
  {
    "id": "problematic", "word": "problematic", "phonetic": "/ˌprɑːbləˈmætɪk/", "unit": 17,
    "senses": [
      { "pos": "adj.", "zh": "成问题的，有疑问的" }
    ]
  },
  {
    "id": "civilize", "word": "civilize", "phonetic": "/ˈsɪvɪlaɪz/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "使文明；教育" }
    ]
  },
  {
    "id": "chalk", "word": "chalk", "phonetic": "/tʃɔːk/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "粉笔；白垩" }
    ]
  },
  {
    "id": "storage", "word": "storage", "phonetic": "/ˈstɒrɪdʒ/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "贮藏；贮藏量" }
    ]
  },
  {
    "id": "limitation", "word": "limitation", "phonetic": "/ˌlɪmɪˈteɪʃən/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "限制；限度，局限" }
    ]
  },
  {
    "id": "paragraph", "word": "paragraph", "phonetic": "/ˈpærəɡrɑːf/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "（文章的）段，节" }
    ]
  },
  {
    "id": "swear", "word": "swear", "phonetic": "/sweə/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "发誓，宣誓；咒骂，说脏话" }
    ]
  },
  {
    "id": "rear", "word": "rear", "phonetic": "/rɪə/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "后部，后面" },
      { "pos": "adj.", "zh": "后部的" },
      { "pos": "v.", "zh": "抚养，培养" }
    ]
  },
  {
    "id": "expertise", "word": "expertise", "phonetic": "/ˌekspɜːrˈtiːz/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "专门知识，专长" }
    ]
  },
  {
    "id": "tower", "word": "tower", "phonetic": "/ˈtaʊə/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "塔" },
      { "pos": "v.", "zh": "屹立，高耸" }
    ]
  },
  {
    "id": "when", "word": "when", "phonetic": "/wen/", "unit": 17,
    "senses": [
      { "pos": "adv.", "zh": "什么时候" },
      { "pos": "conj.", "zh": "当…的时候" }
    ]
  },
  {
    "id": "sip", "word": "sip", "phonetic": "/sɪp/", "unit": 17,
    "senses": [
      { "pos": "v.", "zh": "小口地喝" },
      { "pos": "n.", "zh": "一小口（饮料）" }
    ]
  },
  {
    "id": "surplus", "word": "surplus", "phonetic": "/ˈsɜːrpləs/", "unit": 17,
    "senses": [
      { "pos": "n.", "zh": "过剩，剩余；顺差" },
      { "pos": "adj.", "zh": "过剩的，剩余的" }
    ]
  },
  // ==================== List 18 ====================
  {
    "id": "perform", "word": "perform", "phonetic": "/pəˈfɔːm/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "表演，演出；执行，履行；（机器等）运转" }
    ]
  },
  {
    "id": "nightmare", "word": "nightmare", "phonetic": "/ˈnaɪtmer/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "噩梦；可怕的经历" }
    ]
  },
  {
    "id": "reason", "word": "reason", "phonetic": "/ˈriːzn/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "理由；理性" },
      { "pos": "v.", "zh": "推理" }
    ]
  },
  {
    "id": "accordingly", "word": "accordingly", "phonetic": "/əˈkɔːdɪŋli/", "unit": 18,
    "senses": [
      { "pos": "adv.", "zh": "因此，所以；照着" }
    ]
  },
  {
    "id": "war", "word": "war", "phonetic": "/wɔː/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "战争；冲突，斗争" }
    ]
  },
  {
    "id": "shift", "word": "shift", "phonetic": "/ʃɪft/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "转移；改变" },
      { "pos": "n.", "zh": "转变；轮班" }
    ]
  },
  {
    "id": "slim", "word": "slim", "phonetic": "/slɪm/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "苗条的；微小的，不足的" },
      { "pos": "v.", "zh": "减肥，变苗条" }
    ]
  },
  {
    "id": "dawn", "word": "dawn", "phonetic": "/dɔːn/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "黎明；开端" },
      { "pos": "v.", "zh": "破晓" }
    ]
  },
  {
    "id": "raid", "word": "raid", "phonetic": "/reɪd/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "袭击；突然搜查" }
    ]
  },
  {
    "id": "he", "word": "he", "phonetic": "/hiː/", "unit": 18,
    "senses": [
      { "pos": "pron.", "zh": "他（作主语）" }
    ]
  },
  {
    "id": "temperature", "word": "temperature", "phonetic": "/ˈtemprɪtʃə/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "温度；体温" }
    ]
  },
  {
    "id": "national", "word": "national", "phonetic": "/ˈnæʃənəl/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "民族的；国家的" }
    ]
  },
  {
    "id": "accustom", "word": "accustom", "phonetic": "/əˈkʌstəm/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "使习惯" }
    ]
  },
  {
    "id": "accuse", "word": "accuse", "phonetic": "/əˈkjuːz/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "指控，控告；指责" }
    ]
  },
  {
    "id": "port", "word": "port", "phonetic": "/pɔːt/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "港，港口" }
    ]
  },
  {
    "id": "millionaire", "word": "millionaire", "phonetic": "/ˌmɪljəˈner/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "百万富翁" }
    ]
  },
  {
    "id": "republican", "word": "republican", "phonetic": "/rɪˈpʌblɪkən/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "共和国的" }
    ]
  },
  {
    "id": "equivalence", "word": "equivalence", "phonetic": "/ɪˈkwɪvələns/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "相等，等值" }
    ]
  },
  {
    "id": "wit", "word": "wit", "phonetic": "/wɪt/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "机智，风趣；（常用复数）头脑，智力" }
    ]
  },
  {
    "id": "sofa", "word": "sofa", "phonetic": "/ˈsoʊfə/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "沙发" }
    ]
  },
  {
    "id": "meet", "word": "meet", "phonetic": "/miːt/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "遇见；会面；认识；满足（需要、要求等）" }
    ]
  },
  {
    "id": "chocolate", "word": "chocolate", "phonetic": "/ˈtʃɒkəlɪt/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "巧克力；巧克力糖" }
    ]
  },
  {
    "id": "shower", "word": "shower", "phonetic": "/ˈʃaʊə/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "淋浴；阵雨" },
      { "pos": "v.", "zh": "洗淋浴" }
    ]
  },
  {
    "id": "hook", "word": "hook", "phonetic": "/hʊk/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "钩，挂钩" },
      { "pos": "v.", "zh": "钩住" }
    ]
  },
  {
    "id": "enlighten", "word": "enlighten", "phonetic": "/ɪnˈlaɪtn/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "启发，使明白" }
    ]
  },
  {
    "id": "destructive", "word": "destructive", "phonetic": "/dɪˈstrʌktɪv/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "破坏性的，毁灭性的" }
    ]
  },
  {
    "id": "signature", "word": "signature", "phonetic": "/ˈsɪɡnɪtʃə/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "署名，签字，签名" }
    ]
  },
  {
    "id": "stay", "word": "stay", "phonetic": "/steɪ/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "停留；住" },
      { "pos": "n.", "zh": "逗留" }
    ]
  },
  {
    "id": "surgeon", "word": "surgeon", "phonetic": "/ˈsɜːdʒən/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "外科医师；军医" }
    ]
  },
  {
    "id": "descendant", "word": "descendant", "phonetic": "/dɪˈsendənt/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "后代，后裔" }
    ]
  },
  {
    "id": "leap", "word": "leap", "phonetic": "/liːp/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "跳，跃" },
      { "pos": "n.", "zh": "跳跃" }
    ]
  },
  {
    "id": "capital", "word": "capital", "phonetic": "/ˈkæpɪtəl/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "首都；资本，资金；大写字母" }
    ]
  },
  {
    "id": "possess", "word": "possess", "phonetic": "/pəˈzes/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "占用，拥有（财产）" }
    ]
  },
  {
    "id": "building", "word": "building", "phonetic": "/ˈbɪldɪŋ/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "建筑物，大楼；建筑" }
    ]
  },
  {
    "id": "twenty", "word": "twenty", "phonetic": "/ˈtwenti/", "unit": 18,
    "senses": [
      { "pos": "num.", "zh": "二十，二十个" }
    ]
  },
  {
    "id": "predict", "word": "predict", "phonetic": "/prɪˈdɪkt/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "预言，预告，预测" }
    ]
  },
  {
    "id": "desperate", "word": "desperate", "phonetic": "/ˈdespərɪt/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "绝望的；不顾一切的；极度渴望的" }
    ]
  },
  {
    "id": "tension", "word": "tension", "phonetic": "/ˈtenʃn/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "紧张（局势、气氛）；拉力" }
    ]
  },
  {
    "id": "stable", "word": "stable", "phonetic": "/ˈsteɪbl/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "稳定的，不变的" },
      { "pos": "n.", "zh": "厩，马厩，牛棚" }
    ]
  },
  {
    "id": "fade", "word": "fade", "phonetic": "/feɪd/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "褪色；逐渐消失" }
    ]
  },
  {
    "id": "scene", "word": "scene", "phonetic": "/siːn/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "场面，景色；（戏剧的）一场；发生地点" }
    ]
  },
  {
    "id": "examine", "word": "examine", "phonetic": "/ɪɡˈzæmɪn/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "检查，仔细观察" }
    ]
  },
  {
    "id": "mistake", "word": "mistake", "phonetic": "/mɪsˈteɪk/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "错误" },
      { "pos": "v.", "zh": "误解，弄错" }
    ]
  },
  {
    "id": "drag", "word": "drag", "phonetic": "/dræɡ/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "拖，拉；拖曳" }
    ]
  },
  {
    "id": "burn", "word": "burn", "phonetic": "/bɜːn/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "烧，燃烧" },
      { "pos": "n.", "zh": "烧伤" }
    ]
  },
  {
    "id": "resolution", "word": "resolution", "phonetic": "/ˌrezəˈljuːʃən/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "决心；决议；（问题的）解决；（屏幕等的）清晰度" }
    ]
  },
  {
    "id": "red", "word": "red", "phonetic": "/red/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "红色的" },
      { "pos": "n.", "zh": "红色" }
    ]
  },
  {
    "id": "poisonous", "word": "poisonous", "phonetic": "/ˈpɔɪznəs/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "有毒的，有害的" }
    ]
  },
  {
    "id": "introduce", "word": "introduce", "phonetic": "/ˌɪntrəˈdjuːs/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "介绍；引进，传入" }
    ]
  },
  {
    "id": "accompany", "word": "accompany", "phonetic": "/əˈkʌmpəni/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "陪伴，陪同；伴随" }
    ]
  },
  {
    "id": "department", "word": "department", "phonetic": "/dɪˈpɑːtmənt/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "部，司，局，处，系" }
    ]
  },
  {
    "id": "crocodile", "word": "crocodile", "phonetic": "/ˈkrɑːkədaɪl/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "鳄鱼" }
    ]
  },
  {
    "id": "characteristic", "word": "characteristic", "phonetic": "/ˌkærɪktəˈrɪstɪk/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "特有的" },
      { "pos": "n.", "zh": "特性" }
    ]
  },
  {
    "id": "secondary", "word": "secondary", "phonetic": "/ˈsekəndəri/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "次要的；（教育）中等的，中学的" }
    ]
  },
  {
    "id": "trailer", "word": "trailer", "phonetic": "/ˈtreɪlər/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "拖车；（电影等的）预告片" }
    ]
  },
  {
    "id": "counter", "word": "counter", "phonetic": "/ˈkaʊntə/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "柜台；计数器" }
    ]
  },
  {
    "id": "pretend", "word": "pretend", "phonetic": "/prɪˈtend/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "假装，装作" }
    ]
  },
  {
    "id": "diplomat", "word": "diplomat", "phonetic": "/ˈdɪpləmæt/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "外交官" }
    ]
  },
  {
    "id": "moment", "word": "moment", "phonetic": "/ˈməʊmənt/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "片刻，瞬间，时刻" }
    ]
  },
  {
    "id": "eyesight", "word": "eyesight", "phonetic": "/ˈaɪsaɪt/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "视力，目力" }
    ]
  },
  {
    "id": "liquor", "word": "liquor", "phonetic": "/ˈlɪkə/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "（美）烈性酒" }
    ]
  },
  {
    "id": "fancy", "word": "fancy", "phonetic": "/ˈfænsi/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "花哨的；昂贵的，高档的" },
      { "pos": "v.", "zh": "（英）想要；喜欢" },
      { "pos": "n.", "zh": "想象力；爱好" }
    ]
  },
  {
    "id": "substitute", "word": "substitute", "phonetic": "/ˈsʌbstɪtjuːt/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "代替人" },
      { "pos": "v.", "zh": "用…代替" }
    ]
  },
  {
    "id": "useful", "word": "useful", "phonetic": "/ˈjuːsfʊl/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "有用的，有益的" }
    ]
  },
  {
    "id": "illusion", "word": "illusion", "phonetic": "/ɪˈluːʒn/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "幻觉，错觉；幻想" }
    ]
  },
  {
    "id": "script", "word": "script", "phonetic": "/skrɪpt/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "剧本，脚本；笔迹" }
    ]
  },
  {
    "id": "proof", "word": "proof", "phonetic": "/pruːf/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "证据；证明；校样" }
    ]
  },
  {
    "id": "race", "word": "race", "phonetic": "/reɪs/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "比赛，竞赛；竞争" },
      { "pos": "v.", "zh": "参加比赛；疾走" },
      { "pos": "n.", "zh": "人种，种族" }
    ]
  },
  {
    "id": "beneficial", "word": "beneficial", "phonetic": "/benɪˈfɪʃəl/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "有利的，有益的" }
    ]
  },
  {
    "id": "melt", "word": "melt", "phonetic": "/melt/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "融化；使融化" }
    ]
  },
  {
    "id": "horrible", "word": "horrible", "phonetic": "/ˈhɔːrəbl/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "可怕的；糟糕的" }
    ]
  },
  {
    "id": "finance", "word": "finance", "phonetic": "/faɪˈnæns/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "财政，金融；资金" },
      { "pos": "v.", "zh": "为…提供资金" }
    ]
  },
  {
    "id": "gigantic", "word": "gigantic", "phonetic": "/dʒaɪˈɡæntɪk/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "巨人般的，极其巨大的" }
    ]
  },
  {
    "id": "publish", "word": "publish", "phonetic": "/ˈpʌblɪʃ/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "公布；发表；出版" }
    ]
  },
  {
    "id": "theme", "word": "theme", "phonetic": "/θiːm/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "主题，题目" }
    ]
  },
  {
    "id": "far", "word": "far", "phonetic": "/fɑː/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "远的" },
      { "pos": "adv.", "zh": "远，遥远" }
    ]
  },
  {
    "id": "understand", "word": "understand", "phonetic": "/ˌʌndəˈstænd/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "理解，懂，明白；得知" }
    ]
  },
  {
    "id": "arrow", "word": "arrow", "phonetic": "/ˈærəʊ/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "箭；箭状物" }
    ]
  },
  {
    "id": "risk", "word": "risk", "phonetic": "/rɪsk/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "风险，危险" },
      { "pos": "v.", "zh": "冒…的危险" }
    ]
  },
  {
    "id": "multiplication", "word": "multiplication", "phonetic": "/ˌmʌltɪplɪˈkeɪʃn/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "乘法；增加，繁殖" }
    ]
  },
  {
    "id": "division", "word": "division", "phonetic": "/dɪˈvɪʒən/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "分开，分配；分歧；部门；除法" }
    ]
  },
  {
    "id": "remedy", "word": "remedy", "phonetic": "/ˈremɪdi/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "治疗；补救" },
      { "pos": "v.", "zh": "治疗；补救" }
    ]
  },
  {
    "id": "exclude", "word": "exclude", "phonetic": "/ɪksˈkluːd/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "把…排除在外" }
    ]
  },
  {
    "id": "outgoing", "word": "outgoing", "phonetic": "/ˈaʊtɡoʊɪŋ/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "外向的，友好的；即将离职的" }
    ]
  },
  {
    "id": "marine", "word": "marine", "phonetic": "/məˈriːn/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "海的；海上的" }
    ]
  },
  {
    "id": "than", "word": "than", "phonetic": "/ðæn/", "unit": 18,
    "senses": [
      { "pos": "conj.", "zh": "（比较级）比" }
    ]
  },
  {
    "id": "quake", "word": "quake", "phonetic": "/kweɪk/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "地震" },
      { "pos": "v.", "zh": "发抖，颤抖" }
    ]
  },
  {
    "id": "indication", "word": "indication", "phonetic": "/ˌɪndɪˈkeɪʃən/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "指示；表示；表明" }
    ]
  },
  {
    "id": "greeting", "word": "greeting", "phonetic": "/ˈɡriːtɪŋ/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "问候，招呼，致敬" }
    ]
  },
  {
    "id": "inferior", "word": "inferior", "phonetic": "/ɪnˈfɪəriə/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "（质量等）较差的；地位较低的" }
    ]
  },
  {
    "id": "bee", "word": "bee", "phonetic": "/biː/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "蜂，蜜蜂；忙碌的人" }
    ]
  },
  {
    "id": "might", "word": "might", "phonetic": "/maɪt/", "unit": 18,
    "senses": [
      { "pos": "aux.", "zh": "可能，会，也许" },
      { "pos": "n.", "zh": "力量，威力，能力" }
    ]
  },
  {
    "id": "white", "word": "white", "phonetic": "/waɪt/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "白的" },
      { "pos": "n.", "zh": "白色" }
    ]
  },
  {
    "id": "journal", "word": "journal", "phonetic": "/ˈdʒɜːnl/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "（学术）期刊，杂志；日记" }
    ]
  },
  {
    "id": "maintain", "word": "maintain", "phonetic": "/meɪnˈteɪn/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "维持，保持；维修，保养；坚持认为" }
    ]
  },
  {
    "id": "color", "word": "color", "phonetic": "/ˈkʌlə/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "颜色，彩色" },
      { "pos": "v.", "zh": "给…着色" }
    ]
  },
  {
    "id": "toast", "word": "toast", "phonetic": "/təʊst/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "烤面包" },
      { "pos": "v.", "zh": "烘，烤" },
      { "pos": "n.", "zh": "祝酒；祝酒词" }
    ]
  },
  {
    "id": "eleven", "word": "eleven", "phonetic": "/ɪˈlevən/", "unit": 18,
    "senses": [
      { "pos": "num.", "zh": "十一，十一个" }
    ]
  },
  {
    "id": "ashamed", "word": "ashamed", "phonetic": "/əˈʃeɪmd/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "惭愧（的）；羞耻（的）" }
    ]
  },
  {
    "id": "between", "word": "between", "phonetic": "/bɪˈtwiːn/", "unit": 18,
    "senses": [
      { "pos": "prep.", "zh": "在（两者）之间" }
    ]
  },
  {
    "id": "horse", "word": "horse", "phonetic": "/hɔːs/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "马；马科动物" }
    ]
  },
  {
    "id": "progressive", "word": "progressive", "phonetic": "/prəˈɡresɪv/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "进步的，向前进的" }
    ]
  },
  {
    "id": "advertise", "word": "advertise", "phonetic": "/ˈædvərtaɪz/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "做广告，宣传" }
    ]
  },
  {
    "id": "heal", "word": "heal", "phonetic": "/hiːl/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "（伤口）愈合；治愈" }
    ]
  },
  {
    "id": "cut", "word": "cut", "phonetic": "/kʌt/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "切，割，剪；减少" },
      { "pos": "n.", "zh": "伤口；削减" }
    ]
  },
  {
    "id": "qualify", "word": "qualify", "phonetic": "/ˈkwɒlɪfaɪ/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "（使）有资格，（使）合格" }
    ]
  },
  {
    "id": "assembly", "word": "assembly", "phonetic": "/əˈsembli/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "集合；集会；装配" }
    ]
  },
  {
    "id": "hungry", "word": "hungry", "phonetic": "/ˈhʌŋɡri/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "饥饿的；渴望的" }
    ]
  },
  {
    "id": "dream", "word": "dream", "phonetic": "/driːm/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "梦；梦想" },
      { "pos": "v.", "zh": "做梦" }
    ]
  },
  {
    "id": "roll", "word": "roll", "phonetic": "/rəʊl/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "滚动；转动；卷起" },
      { "pos": "n.", "zh": "（一）卷；小面包卷" }
    ]
  },
  {
    "id": "fatal", "word": "fatal", "phonetic": "/ˈfeɪtl/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "致命的；命运的" }
    ]
  },
  {
    "id": "client", "word": "client", "phonetic": "/ˈklaɪənt/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "客户，委托人" }
    ]
  },
  {
    "id": "defect", "word": "defect", "phonetic": "/ˈdiːfekt/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "缺点，缺陷，欠缺" }
    ]
  },
  {
    "id": "grammatical", "word": "grammatical", "phonetic": "/ɡrəˈmætɪkəl/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "语法上的" }
    ]
  },
  {
    "id": "pen", "word": "pen", "phonetic": "/pen/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "钢笔，笔" }
    ]
  },
  {
    "id": "medal", "word": "medal", "phonetic": "/ˈmedl/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "奖章，勋章，纪念章" }
    ]
  },
  {
    "id": "match", "word": "match", "phonetic": "/mætʃ/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "比赛，竞赛；对手" },
      { "pos": "v.", "zh": "和…相配" },
      { "pos": "n.", "zh": "（一根）火柴" }
    ]
  },
  {
    "id": "app", "word": "app", "phonetic": "/æp/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "（手机等的）应用程序" }
    ]
  },
  {
    "id": "resistant", "word": "resistant", "phonetic": "/rɪˈzɪstənt/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "抵抗的，反抗的" }
    ]
  },
  {
    "id": "elective", "word": "elective", "phonetic": "/ɪˈlektɪv/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "选修的；选举的" },
      { "pos": "n.", "zh": "选修课" }
    ]
  },
  {
    "id": "himself", "word": "himself", "phonetic": "/hɪmˈself/", "unit": 18,
    "senses": [
      { "pos": "pron.", "zh": "他自己；他亲自" }
    ]
  },
  {
    "id": "packet", "word": "packet", "phonetic": "/ˈpækɪt/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "小包（裹），小捆" }
    ]
  },
  {
    "id": "blow", "word": "blow", "phonetic": "/bləʊ/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "吹；吹动；（和 up 连用）爆炸" },
      { "pos": "n.", "zh": "打击；重击" }
    ]
  },
  {
    "id": "participate", "word": "participate", "phonetic": "/pɑːˈtɪsɪpeɪt/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "参与，参加；分享" }
    ]
  },
  {
    "id": "snack", "word": "snack", "phonetic": "/snæk/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "小吃，点心" },
      { "pos": "v.", "zh": "吃零食" }
    ]
  },
  {
    "id": "prospect", "word": "prospect", "phonetic": "/ˈprɒspekt/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "展望；前景，前程" }
    ]
  },
  {
    "id": "publicity", "word": "publicity", "phonetic": "/pʌbˈlɪsəti/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "宣传，推广；公众的关注" }
    ]
  },
  {
    "id": "shuttle", "word": "shuttle", "phonetic": "/ˈʃʌtl/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "（往返两地的）班车，班机；航天飞机" },
      { "pos": "v.", "zh": "往返，穿梭" }
    ]
  },
  {
    "id": "drawer", "word": "drawer", "phonetic": "/ˈdrɔːə/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "抽屉" }
    ]
  },
  {
    "id": "battle", "word": "battle", "phonetic": "/ˈbætl/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "战役；斗争" },
      { "pos": "v.", "zh": "作战" }
    ]
  },
  {
    "id": "arrival", "word": "arrival", "phonetic": "/əˈraɪvəl/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "到达；到来；到达者" }
    ]
  },
  {
    "id": "civil", "word": "civil", "phonetic": "/ˈsɪvl/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "公民的；民用的；有礼貌的" }
    ]
  },
  {
    "id": "it", "word": "it", "phonetic": "/ɪt/", "unit": 18,
    "senses": [
      { "pos": "pron.", "zh": "它；这，那" }
    ]
  },
  {
    "id": "fix", "word": "fix", "phonetic": "/fɪks/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "修理；固定；确定（日期、价格等）" }
    ]
  },
  {
    "id": "diagnosis", "word": "diagnosis", "phonetic": "/ˌdaɪəɡˈnoʊsɪs/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "诊断" }
    ]
  },
  {
    "id": "ruin", "word": "ruin", "phonetic": "/ˈruːɪn/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "毁灭；废墟" },
      { "pos": "v.", "zh": "毁坏" }
    ]
  },
  {
    "id": "soda", "word": "soda", "phonetic": "/ˈsəʊdə/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "汽水，苏打水；纯碱" }
    ]
  },
  {
    "id": "transaction", "word": "transaction", "phonetic": "/trænˈzækʃn/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "交易，业务；办理" }
    ]
  },
  {
    "id": "insult", "word": "insult", "phonetic": "v. /ɪnˈsʌlt/；n. /ˈɪnsʌlt/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "侮辱，凌辱" },
      { "pos": "n.", "zh": "侮辱，凌辱" }
    ]
  },
  {
    "id": "tedious", "word": "tedious", "phonetic": "/ˈtiːdiəs/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "冗长乏味的，沉闷的" }
    ]
  },
  {
    "id": "head", "word": "head", "phonetic": "/hed/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "头；头脑；负责人；顶端" },
      { "pos": "v.", "zh": "（朝…）前进；率领" }
    ]
  },
  {
    "id": "crazy", "word": "crazy", "phonetic": "/ˈkreɪzi/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "疯狂的；荒唐的；（和 about 连用）着迷的" }
    ]
  },
  {
    "id": "delete", "word": "delete", "phonetic": "/dɪˈliːt/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "删除，删去（文件、文字等）" }
    ]
  },
  {
    "id": "couple", "word": "couple", "phonetic": "/ˈkʌpl/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "夫妇；（一）对；几个" }
    ]
  },
  {
    "id": "cheer", "word": "cheer", "phonetic": "/tʃɪə/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "欢呼，喝彩；（和 up 连用）使高兴起来" },
      { "pos": "n.", "zh": "欢呼声" }
    ]
  },
  {
    "id": "dip", "word": "dip", "phonetic": "/dɪp/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "浸，蘸；浸一浸" }
    ]
  },
  {
    "id": "enterprise", "word": "enterprise", "phonetic": "/ˈentərpraɪz/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "企业，公司；事业；进取心" }
    ]
  },
  {
    "id": "guess", "word": "guess", "phonetic": "/ɡes/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "猜测，推测" },
      { "pos": "n.", "zh": "猜测，推测" }
    ]
  },
  {
    "id": "necklace", "word": "necklace", "phonetic": "/ˈneklɪs/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "项链，项圈" }
    ]
  },
  {
    "id": "scan", "word": "scan", "phonetic": "/skæn/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "细看；浏览；扫描" }
    ]
  },
  {
    "id": "readily", "word": "readily", "phonetic": "/ˈredɪli/", "unit": 18,
    "senses": [
      { "pos": "adv.", "zh": "乐意地；无困难地" }
    ]
  },
  {
    "id": "dumb", "word": "dumb", "phonetic": "/dʌm/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "哑的；说不出话的；（美）愚蠢的" }
    ]
  },
  {
    "id": "sailor", "word": "sailor", "phonetic": "/ˈseɪlə/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "水手，海员，水兵" }
    ]
  },
  {
    "id": "charm", "word": "charm", "phonetic": "/tʃɑːrm/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "魅力；护身符" },
      { "pos": "v.", "zh": "迷住，吸引" }
    ]
  },
  {
    "id": "finish", "word": "finish", "phonetic": "/ˈfɪnɪʃ/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "完成，结束" },
      { "pos": "n.", "zh": "结束" }
    ]
  },
  {
    "id": "sometimes", "word": "sometimes", "phonetic": "/ˈsʌmtaɪmz/", "unit": 18,
    "senses": [
      { "pos": "adv.", "zh": "不时，有时" }
    ]
  },
  {
    "id": "near", "word": "near", "phonetic": "/nɪə/", "unit": 18,
    "senses": [
      { "pos": "prep.", "zh": "在…附近" },
      { "pos": "adj.", "zh": "近的" },
      { "pos": "adv.", "zh": "近，接近" }
    ]
  },
  {
    "id": "gossip", "word": "gossip", "phonetic": "/ˈɡɑːsɪp/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "流言，闲话" },
      { "pos": "v.", "zh": "说长道短" }
    ]
  },
  {
    "id": "outward", "word": "outward", "phonetic": "/ˈaʊtwəd/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "向外的；外表的" }
    ]
  },
  {
    "id": "indoors", "word": "indoors", "phonetic": "/ˌɪnˈdɔːz/", "unit": 18,
    "senses": [
      { "pos": "adv.", "zh": "在室内，在屋里" }
    ]
  },
  {
    "id": "corner", "word": "corner", "phonetic": "/ˈkɔːnə/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "角，角落；拐角处" }
    ]
  },
  {
    "id": "bribe", "word": "bribe", "phonetic": "/braɪb/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "贿赂" },
      { "pos": "v.", "zh": "行贿，收买" }
    ]
  },
  {
    "id": "fuck", "word": "fuck", "phonetic": "/fʌk/", "unit": 18,
    "senses": [
      { "pos": "int.", "zh": "（粗话）他妈的" },
      { "pos": "v.", "zh": "（粗话）与…性交" }
    ]
  },
  {
    "id": "edit", "word": "edit", "phonetic": "/ˈedɪt/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "编辑，校订；剪辑" }
    ]
  },
  {
    "id": "tie", "word": "tie", "phonetic": "/taɪ/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "系，捆；（比赛）打成平局" },
      { "pos": "n.", "zh": "领带；（常用复数）联系；平局" }
    ]
  },
  {
    "id": "who", "word": "who", "phonetic": "/huː/", "unit": 18,
    "senses": [
      { "pos": "pron.", "zh": "谁；…的人" }
    ]
  },
  {
    "id": "dolphin", "word": "dolphin", "phonetic": "/ˈdɑːlfɪn/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "海豚" }
    ]
  },
  {
    "id": "open", "word": "open", "phonetic": "/ˈəʊpən/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "打开；开始营业" },
      { "pos": "adj.", "zh": "开着的；营业的；开放的" }
    ]
  },
  {
    "id": "upper", "word": "upper", "phonetic": "/ˈʌpə/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "上面的；地位较高的" }
    ]
  },
  {
    "id": "say", "word": "say", "phonetic": "/seɪ/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "说；（书、钟等）写着，显示" }
    ]
  },
  {
    "id": "bone", "word": "bone", "phonetic": "/bəʊn/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "骨，骨骼" }
    ]
  },
  {
    "id": "endure", "word": "endure", "phonetic": "/ɪnˈdjʊə/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "忍受；容忍" }
    ]
  },
  {
    "id": "motor", "word": "motor", "phonetic": "/ˈməʊtə/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "发动机；机动车" }
    ]
  },
  {
    "id": "simply", "word": "simply", "phonetic": "/ˈsɪmpli/", "unit": 18,
    "senses": [
      { "pos": "adv.", "zh": "简单地；朴素地；仅仅；简直" }
    ]
  },
  {
    "id": "chorus", "word": "chorus", "phonetic": "/ˈkɔːrəs/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "合唱队；副歌" },
      { "pos": "v.", "zh": "异口同声地说" }
    ]
  },
  {
    "id": "consensus", "word": "consensus", "phonetic": "/kənˈsensəs/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "一致意见，共识" }
    ]
  },
  {
    "id": "kick", "word": "kick", "phonetic": "/kɪk/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "踢" },
      { "pos": "n.", "zh": "踢" }
    ]
  },
  {
    "id": "breath", "word": "breath", "phonetic": "/breθ/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "气息，呼吸；气味" }
    ]
  },
  {
    "id": "cane", "word": "cane", "phonetic": "/keɪn/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "手杖；（植物的）茎，藤条" }
    ]
  },
  {
    "id": "try", "word": "try", "phonetic": "/traɪ/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "努力，试图；尝试；审判" },
      { "pos": "n.", "zh": "尝试" }
    ]
  },
  {
    "id": "be", "word": "be", "phonetic": "/biː/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "是；在" },
      { "pos": "aux.", "zh": "（用来构成进行时和被动语态）" }
    ]
  },
  {
    "id": "assignment", "word": "assignment", "phonetic": "/əˈsaɪnmənt/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "任务，指定的作业" }
    ]
  },
  {
    "id": "beneath", "word": "beneath", "phonetic": "/bɪˈniːθ/", "unit": 18,
    "senses": [
      { "pos": "prep.", "zh": "在…下方" }
    ]
  },
  {
    "id": "renew", "word": "renew", "phonetic": "/rɪˈnjuː/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "更新；续签，续借；重新开始" }
    ]
  },
  {
    "id": "encounter", "word": "encounter", "phonetic": "/ɪnˈkaʊntə/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "遭遇，遇到" },
      { "pos": "n.", "zh": "遭遇" }
    ]
  },
  {
    "id": "bless", "word": "bless", "phonetic": "/bles/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "为…祝福" }
    ]
  },
  {
    "id": "pose", "word": "pose", "phonetic": "/poʊz/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "造成，提出；摆姿势" },
      { "pos": "n.", "zh": "姿势" }
    ]
  },
  {
    "id": "contemporary", "word": "contemporary", "phonetic": "/kənˈtempərəri/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "当代的，同时代的" }
    ]
  },
  {
    "id": "motivate", "word": "motivate", "phonetic": "/ˈməʊtɪveɪt/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "促动；激励，激发" }
    ]
  },
  {
    "id": "favor", "word": "favor", "phonetic": "/ˈfeɪvə/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "帮忙，恩惠；赞同" },
      { "pos": "v.", "zh": "偏爱；赞成" }
    ]
  },
  {
    "id": "stroke", "word": "stroke", "phonetic": "/strəʊk/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "打，击；鸣声；中风" },
      { "pos": "v.", "zh": "抚，摩，捋" }
    ]
  },
  {
    "id": "especially", "word": "especially", "phonetic": "/ɪsˈpeʃəli/", "unit": 18,
    "senses": [
      { "pos": "adv.", "zh": "特别，尤其，格外" }
    ]
  },
  {
    "id": "ratio", "word": "ratio", "phonetic": "/ˈreɪʃiəʊ/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "比，比率" }
    ]
  },
  {
    "id": "consistent", "word": "consistent", "phonetic": "/kənˈsɪstənt/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "坚持的，一贯的；一致的" }
    ]
  },
  {
    "id": "sleeve", "word": "sleeve", "phonetic": "/sliːv/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "袖子，袖套" }
    ]
  },
  {
    "id": "text", "word": "text", "phonetic": "/tekst/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "正文，文本；课文；短信" },
      { "pos": "v.", "zh": "（给…）发短信" }
    ]
  },
  {
    "id": "engine", "word": "engine", "phonetic": "/ˈendʒɪn/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "发动机，引擎；机车" }
    ]
  },
  {
    "id": "board", "word": "board", "phonetic": "/bɔːd/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "木板，板；董事会，委员会" },
      { "pos": "v.", "zh": "上（船、飞机等）" }
    ]
  },
  {
    "id": "makeup", "word": "makeup", "phonetic": "/ˈmeɪkʌp/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "化妆品；构成；补考" }
    ]
  },
  {
    "id": "tone", "word": "tone", "phonetic": "/təʊn/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "音；腔调；声调" }
    ]
  },
  {
    "id": "poster", "word": "poster", "phonetic": "/ˈpoʊstər/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "海报，招贴画" }
    ]
  },
  {
    "id": "please", "word": "please", "phonetic": "/pliːz/", "unit": 18,
    "senses": [
      { "pos": "int.", "zh": "请" },
      { "pos": "v.", "zh": "使高兴，使满意" }
    ]
  },
  {
    "id": "centimeter", "word": "centimeter", "phonetic": "/ˈsentɪˌmiːtə/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "公分，厘米" }
    ]
  },
  {
    "id": "priority", "word": "priority", "phonetic": "/praɪˈɔːrəti/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "优先考虑的事；优先权" }
    ]
  },
  {
    "id": "ball", "word": "ball", "phonetic": "/bɔːl/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "球，球状物；舞会" }
    ]
  },
  {
    "id": "share", "word": "share", "phonetic": "/ʃeə/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "份；份额；股份" },
      { "pos": "v.", "zh": "分享；分担" }
    ]
  },
  {
    "id": "mail", "word": "mail", "phonetic": "/meɪl/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "邮件" },
      { "pos": "v.", "zh": "邮寄" }
    ]
  },
  {
    "id": "finger", "word": "finger", "phonetic": "/ˈfɪŋɡə/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "手指；指状物" }
    ]
  },
  {
    "id": "eventual", "word": "eventual", "phonetic": "/ɪˈventʃuəl/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "最终的，最后的（指结果）" }
    ]
  },
  {
    "id": "nowadays", "word": "nowadays", "phonetic": "/ˈnaʊədeɪz/", "unit": 18,
    "senses": [
      { "pos": "adv.", "zh": "现今，现在" }
    ]
  },
  {
    "id": "best", "word": "best", "phonetic": "/best/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "最好的" },
      { "pos": "adv.", "zh": "最好地；最" },
      { "pos": "n.", "zh": "最好的人（或事物）" }
    ]
  },
  {
    "id": "outstanding", "word": "outstanding", "phonetic": "/aʊtˈstændɪŋ/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "突出的，杰出的" }
    ]
  },
  {
    "id": "ruler", "word": "ruler", "phonetic": "/ˈruːlə/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "统治者；尺，直尺" }
    ]
  },
  {
    "id": "menu", "word": "menu", "phonetic": "/ˈmenjuː/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "菜单；饭菜，菜肴" }
    ]
  },
  {
    "id": "invariably", "word": "invariably", "phonetic": "/ɪnˈveriəbli/", "unit": 18,
    "senses": [
      { "pos": "adv.", "zh": "总是，始终不变地" }
    ]
  },
  {
    "id": "always", "word": "always", "phonetic": "/ˈɔːlweɪz/", "unit": 18,
    "senses": [
      { "pos": "adv.", "zh": "总是，一直；永远" }
    ]
  },
  {
    "id": "lecture", "word": "lecture", "phonetic": "/ˈlektʃə/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "演讲，讲课" },
      { "pos": "v.", "zh": "演讲，讲课" }
    ]
  },
  {
    "id": "robbery", "word": "robbery", "phonetic": "/ˈrɒbəri/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "抢劫，劫掠，盗取" }
    ]
  },
  {
    "id": "exceed", "word": "exceed", "phonetic": "/ɪkˈsiːd/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "超过，胜过；超出" }
    ]
  },
  {
    "id": "till", "word": "till", "phonetic": "/tɪl/", "unit": 18,
    "senses": [
      { "pos": "prep.", "zh": "直到…为止（同 until）" },
      { "pos": "conj.", "zh": "直到…为止（同 until）" }
    ]
  },
  {
    "id": "track", "word": "track", "phonetic": "/træk/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "小路；足迹；（铁路）轨道；跑道" },
      { "pos": "v.", "zh": "跟踪，追踪" }
    ]
  },
  {
    "id": "overtime", "word": "overtime", "phonetic": "/ˈəʊvətaɪm/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "加班；加班费" },
      { "pos": "adv.", "zh": "加班地" },
      { "pos": "adj.", "zh": "加班的" }
    ]
  },
  {
    "id": "weep", "word": "weep", "phonetic": "/wiːp/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "哭泣，流泪" }
    ]
  },
  {
    "id": "magic", "word": "magic", "phonetic": "/ˈmædʒɪk/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "魔法；魔术，戏法" },
      { "pos": "adj.", "zh": "有魔力的，神奇的" }
    ]
  },
  {
    "id": "put", "word": "put", "phonetic": "/pʊt/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "放，摆；使处于（某状态）；表达" }
    ]
  },
  {
    "id": "embrace", "word": "embrace", "phonetic": "/ɪmˈbreɪs/", "unit": 18,
    "senses": [
      { "pos": "v.", "zh": "拥抱；包括；包围" }
    ]
  },
  {
    "id": "online", "word": "online", "phonetic": "/ˌɑːnˈlaɪn/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "在线的，网上的" },
      { "pos": "adv.", "zh": "在线，上网" }
    ]
  },
  {
    "id": "physics", "word": "physics", "phonetic": "/ˈfɪzɪks/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "物理学" }
    ]
  },
  {
    "id": "existence", "word": "existence", "phonetic": "/ɪɡˈzɪstəns/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "存在，实在；生存" }
    ]
  },
  {
    "id": "rose", "word": "rose", "phonetic": "/rəʊz/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "玫瑰，蔷薇" }
    ]
  },
  {
    "id": "nephew", "word": "nephew", "phonetic": "/ˈnefjuː/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "侄子，外甥" }
    ]
  },
  {
    "id": "removal", "word": "removal", "phonetic": "/rɪˈmuːvəl/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "移动；迁移；除掉" }
    ]
  },
  {
    "id": "recession", "word": "recession", "phonetic": "/rɪˈseʃn/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "经济衰退，不景气；后退" }
    ]
  },
  {
    "id": "umbrella", "word": "umbrella", "phonetic": "/ʌmˈbrelə/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "伞，雨伞" }
    ]
  },
  {
    "id": "stimulant", "word": "stimulant", "phonetic": "/ˈstɪmjələnt/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "兴奋剂，刺激物" }
    ]
  },
  {
    "id": "sword", "word": "sword", "phonetic": "/sɔːd/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "剑，刀" }
    ]
  },
  {
    "id": "sir", "word": "sir", "phonetic": "/sɜː/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "先生，阁下；…爵士" }
    ]
  },
  {
    "id": "desk", "word": "desk", "phonetic": "/desk/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "书桌，办公桌" }
    ]
  },
  {
    "id": "bacteria", "word": "bacteria", "phonetic": "/bækˈtɪəriə/", "unit": 18,
    "senses": [
      { "pos": "n.", "zh": "细菌" }
    ]
  },
  {
    "id": "social", "word": "social", "phonetic": "/ˈsəʊʃəl/", "unit": 18,
    "senses": [
      { "pos": "adj.", "zh": "社会的；社交的" }
    ]
  },
  // ==================== List 19 ====================
  {
    "id": "kid", "word": "kid", "phonetic": "/kɪd/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "小孩，少年" },
      { "pos": "v.", "zh": "开玩笑，哄骗" }
    ]
  },
  {
    "id": "fuss", "word": "fuss", "phonetic": "/fʌs/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "大惊小怪，忙乱" },
      { "pos": "v.", "zh": "大惊小怪" }
    ]
  },
  {
    "id": "soil", "word": "soil", "phonetic": "/sɔɪl/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "泥土，土壤，土地" },
      { "pos": "v.", "zh": "弄脏，变脏" }
    ]
  },
  {
    "id": "belong", "word": "belong", "phonetic": "/bɪˈlɒŋ/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "属于，附属" }
    ]
  },
  {
    "id": "tank", "word": "tank", "phonetic": "/tæŋk/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "坦克；大容器，槽" }
    ]
  },
  {
    "id": "difficult", "word": "difficult", "phonetic": "/ˈdɪfɪkəlt/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "困难的；难对付的" }
    ]
  },
  {
    "id": "milk", "word": "milk", "phonetic": "/mɪlk/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "乳，牛奶" },
      { "pos": "v.", "zh": "挤（奶）" }
    ]
  },
  {
    "id": "chain", "word": "chain", "phonetic": "/tʃeɪn/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "链子，链条；一连串；连锁（店）" }
    ]
  },
  {
    "id": "mysterious", "word": "mysterious", "phonetic": "/mɪsˈtɪəriəs/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "神秘的；难以理解的" }
    ]
  },
  {
    "id": "human", "word": "human", "phonetic": "/ˈhjuːmən/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "人的，人类的" },
      { "pos": "n.", "zh": "人" }
    ]
  },
  {
    "id": "beggar", "word": "beggar", "phonetic": "/ˈbeɡə/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "乞丐，穷人" }
    ]
  },
  {
    "id": "bulk", "word": "bulk", "phonetic": "/bʌlk/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "主体，大部分；（大）体积；大量，大批" }
    ]
  },
  {
    "id": "bring", "word": "bring", "phonetic": "/brɪŋ/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "带来，拿来；引起，导致" }
    ]
  },
  {
    "id": "rag", "word": "rag", "phonetic": "/ræɡ/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "破布，碎布，抹布" }
    ]
  },
  {
    "id": "reform", "word": "reform", "phonetic": "/rɪˈfɔːm/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "改革，改良" },
      { "pos": "n.", "zh": "改革，改良" }
    ]
  },
  {
    "id": "loose", "word": "loose", "phonetic": "/luːs/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "松的；宽松的" }
    ]
  },
  {
    "id": "perceive", "word": "perceive", "phonetic": "/pəˈsiːv/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "察觉，注意到；（和 as 连用）认为，看作" }
    ]
  },
  {
    "id": "fry", "word": "fry", "phonetic": "/fraɪ/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "油煎，油炸，油炒" }
    ]
  },
  {
    "id": "question", "word": "question", "phonetic": "/ˈkwestʃən/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "问题；疑问" },
      { "pos": "v.", "zh": "询问；怀疑" }
    ]
  },
  {
    "id": "corporate", "word": "corporate", "phonetic": "/ˈkɔːrpərət/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "公司的，企业的；共同的" }
    ]
  },
  {
    "id": "labor", "word": "labor", "phonetic": "/ˈleɪbə/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "劳动；工作；劳工" }
    ]
  },
  {
    "id": "conscience", "word": "conscience", "phonetic": "/ˈkɒnʃəns/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "良心，道德心" }
    ]
  },
  {
    "id": "tomorrow", "word": "tomorrow", "phonetic": "/təˈmɒrəʊ/", "unit": 19,
    "senses": [
      { "pos": "adv.", "zh": "在明天" },
      { "pos": "n.", "zh": "明天" }
    ]
  },
  {
    "id": "account", "word": "account", "phonetic": "/əˈkaʊnt/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "账户" },
      { "pos": "n.", "zh": "描述；叙述" },
      { "pos": "v.", "zh": "（与 for 连用）占（比例）；解释" }
    ]
  },
  {
    "id": "naval", "word": "naval", "phonetic": "/ˈneɪvəl/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "海军的，军舰的" }
    ]
  },
  {
    "id": "lavatory", "word": "lavatory", "phonetic": "/ˈlævəˌtəri/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "盥洗室，厕所" }
    ]
  },
  {
    "id": "mix", "word": "mix", "phonetic": "/mɪks/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "（使）混合；（和 up 连用）混淆" },
      { "pos": "n.", "zh": "混合（物）" }
    ]
  },
  {
    "id": "tall", "word": "tall", "phonetic": "/tɔːl/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "高的，身材高的" }
    ]
  },
  {
    "id": "AIDS", "word": "AIDS", "phonetic": "/eɪdz/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "艾滋病" }
    ]
  },
  {
    "id": "hyphen", "word": "hyphen", "phonetic": "/ˈhaɪfn/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "连字符" }
    ]
  },
  {
    "id": "surgery", "word": "surgery", "phonetic": "/ˈsɜːdʒəri/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "外科，外科手术" }
    ]
  },
  {
    "id": "timber", "word": "timber", "phonetic": "/ˈtɪmbə/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "木材，木料" }
    ]
  },
  {
    "id": "communication", "word": "communication", "phonetic": "/kəˌmjuːnɪˈkeɪʃn/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "交流，沟通；通信（手段）" }
    ]
  },
  {
    "id": "slender", "word": "slender", "phonetic": "/ˈslendə/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "苗条的，纤细的；微薄的" }
    ]
  },
  {
    "id": "variable", "word": "variable", "phonetic": "/ˈveəriəbl/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "易变的" },
      { "pos": "n.", "zh": "变量" }
    ]
  },
  {
    "id": "court", "word": "court", "phonetic": "/kɔːt/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "法院，法庭；（网球、篮球等的）球场；宫廷" }
    ]
  },
  {
    "id": "idea", "word": "idea", "phonetic": "/aɪˈdɪə/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "想法；思想；意见" }
    ]
  },
  {
    "id": "young", "word": "young", "phonetic": "/jʌŋ/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "年轻的" },
      { "pos": "n.", "zh": "青年们" }
    ]
  },
  {
    "id": "lend", "word": "lend", "phonetic": "/lend/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "把…借给，贷（款）" }
    ]
  },
  {
    "id": "commander", "word": "commander", "phonetic": "/kəˈmɑːndə/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "司令官，指挥员" }
    ]
  },
  {
    "id": "burst", "word": "burst", "phonetic": "/bɜːst/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "（使）爆裂；突然（大哭、大笑等）" },
      { "pos": "n.", "zh": "突发，迸发" }
    ]
  },
  {
    "id": "fireplace", "word": "fireplace", "phonetic": "/ˈfaɪərpleɪs/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "壁炉" }
    ]
  },
  {
    "id": "reduction", "word": "reduction", "phonetic": "/rɪˈdʌkʃən/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "减少，减小，缩减" }
    ]
  },
  {
    "id": "excessive", "word": "excessive", "phonetic": "/ɪkˈsesɪv/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "过多的，极度的" }
    ]
  },
  {
    "id": "pedestrian", "word": "pedestrian", "phonetic": "/pəˈdestriən/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "行人，步行者" },
      { "pos": "adj.", "zh": "行人的；平淡的" }
    ]
  },
  {
    "id": "flourish", "word": "flourish", "phonetic": "/ˈflʌrɪʃ/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "繁荣，茂盛，兴旺" }
    ]
  },
  {
    "id": "neat", "word": "neat", "phonetic": "/niːt/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "整洁的；巧妙的；（美）极好的" }
    ]
  },
  {
    "id": "merit", "word": "merit", "phonetic": "/ˈmerɪt/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "长处，优点；功过" }
    ]
  },
  {
    "id": "organize", "word": "organize", "phonetic": "/ˈɔːɡənaɪz/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "组织，编组" }
    ]
  },
  {
    "id": "mother", "word": "mother", "phonetic": "/ˈmʌðə/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "母亲，妈妈" }
    ]
  },
  {
    "id": "thread", "word": "thread", "phonetic": "/θred/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "线；丝；螺纹；头绪" }
    ]
  },
  {
    "id": "stem", "word": "stem", "phonetic": "/stem/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "茎，（树）干" },
      { "pos": "v.", "zh": "（和 from 连用）起源于" }
    ]
  },
  {
    "id": "laugh", "word": "laugh", "phonetic": "/lɑːf/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "笑，发笑" },
      { "pos": "n.", "zh": "笑" }
    ]
  },
  {
    "id": "enlarge", "word": "enlarge", "phonetic": "/ɪnˈlɑːdʒ/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "扩大，扩展；放大" }
    ]
  },
  {
    "id": "better", "word": "better", "phonetic": "/ˈbetə/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "更好的，较好的" },
      { "pos": "adv.", "zh": "更好地" },
      { "pos": "v.", "zh": "改善" }
    ]
  },
  {
    "id": "rainbow", "word": "rainbow", "phonetic": "/ˈreɪnbəʊ/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "虹，彩虹" }
    ]
  },
  {
    "id": "harden", "word": "harden", "phonetic": "/ˈhɑːdn/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "使变硬；变硬" }
    ]
  },
  {
    "id": "gun", "word": "gun", "phonetic": "/ɡʌn/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "枪，炮，手枪" }
    ]
  },
  {
    "id": "computer", "word": "computer", "phonetic": "/kəmˈpjuːtə/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "计算机，电脑" }
    ]
  },
  {
    "id": "new", "word": "new", "phonetic": "/njuː/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "新的；新近出现的" }
    ]
  },
  {
    "id": "argue", "word": "argue", "phonetic": "/ˈɑːɡjuː/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "争论，争吵；主张，认为" }
    ]
  },
  {
    "id": "sustainable", "word": "sustainable", "phonetic": "/səˈsteɪnəbl/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "可持续的" }
    ]
  },
  {
    "id": "awe", "word": "awe", "phonetic": "/ɔː/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "敬畏" },
      { "pos": "v.", "zh": "使敬畏" }
    ]
  },
  {
    "id": "respective", "word": "respective", "phonetic": "/rɪsˈpektɪv/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "各自的，各个的" }
    ]
  },
  {
    "id": "auditorium", "word": "auditorium", "phonetic": "/ˌɔːdɪˈtɔːriəm/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "礼堂；观众席" }
    ]
  },
  {
    "id": "beef", "word": "beef", "phonetic": "/biːf/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "牛肉；菜牛" }
    ]
  },
  {
    "id": "courtyard", "word": "courtyard", "phonetic": "/ˈkɔːrtjɑːrd/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "庭院，院子" }
    ]
  },
  {
    "id": "combination", "word": "combination", "phonetic": "/ˌkɒmbɪˈneɪʃən/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "结合，联合；化合" }
    ]
  },
  {
    "id": "stale", "word": "stale", "phonetic": "/steɪl/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "陈腐的；不新鲜的" }
    ]
  },
  {
    "id": "voice", "word": "voice", "phonetic": "/vɔɪs/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "说话声，嗓音；意见；（语法）语态" },
      { "pos": "v.", "zh": "表达" }
    ]
  },
  {
    "id": "quantity", "word": "quantity", "phonetic": "/ˈkwɒntɪti/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "量，数量，分量" }
    ]
  },
  {
    "id": "and", "word": "and", "phonetic": "/ænd/", "unit": 19,
    "senses": [
      { "pos": "conj.", "zh": "和，又，并，则" }
    ]
  },
  {
    "id": "November", "word": "November", "phonetic": "/nəʊˈvembə/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "十一月" }
    ]
  },
  {
    "id": "beast", "word": "beast", "phonetic": "/biːst/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "兽，野兽；牲畜" }
    ]
  },
  {
    "id": "respectively", "word": "respectively", "phonetic": "/rɪˈspektɪvli/", "unit": 19,
    "senses": [
      { "pos": "adv.", "zh": "各自地，分别地" }
    ]
  },
  {
    "id": "fortunate", "word": "fortunate", "phonetic": "/ˈfɔːtʃənɪt/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "幸运的，侥幸的" }
    ]
  },
  {
    "id": "conclusive", "word": "conclusive", "phonetic": "/kənˈkluːsɪv/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "决定性的，令人确信的" }
    ]
  },
  {
    "id": "of", "word": "of", "phonetic": "/əv/", "unit": 19,
    "senses": [
      { "pos": "prep.", "zh": "…的；由于" }
    ]
  },
  {
    "id": "population", "word": "population", "phonetic": "/ˌpɒpjʊˈleɪʃən/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "人口；全体居民" }
    ]
  },
  {
    "id": "grin", "word": "grin", "phonetic": "/ɡrɪn/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "咧嘴笑" },
      { "pos": "n.", "zh": "咧嘴的笑" }
    ]
  },
  {
    "id": "being", "word": "being", "phonetic": "/ˈbiːɪŋ/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "存在；生物；生命" }
    ]
  },
  {
    "id": "future", "word": "future", "phonetic": "/ˈfjuːtʃə/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "将来，未来；前途" },
      { "pos": "adj.", "zh": "将来的，未来的" }
    ]
  },
  {
    "id": "landlord", "word": "landlord", "phonetic": "/ˈlændlɔːd/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "地主；房东，店主" }
    ]
  },
  {
    "id": "learn", "word": "learn", "phonetic": "/lɜːn/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "学，学习；得知" }
    ]
  },
  {
    "id": "comedy", "word": "comedy", "phonetic": "/ˈkɑːmədi/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "喜剧" }
    ]
  },
  {
    "id": "note", "word": "note", "phonetic": "/nəʊt/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "笔记；便条；注释；纸币" },
      { "pos": "v.", "zh": "注意到；提到" }
    ]
  },
  {
    "id": "aware", "word": "aware", "phonetic": "/əˈweə/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "知道的，意识到的" }
    ]
  },
  {
    "id": "emperor", "word": "emperor", "phonetic": "/ˈempərə/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "皇帝" }
    ]
  },
  {
    "id": "hello", "word": "hello", "phonetic": "/həˈləʊ/", "unit": 19,
    "senses": [
      { "pos": "int.", "zh": "喂，你好" }
    ]
  },
  {
    "id": "waterproof", "word": "waterproof", "phonetic": "/ˈwɔːtəpruːf/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "不透水的，防水的" }
    ]
  },
  {
    "id": "whose", "word": "whose", "phonetic": "/huːz/", "unit": 19,
    "senses": [
      { "pos": "pron.", "zh": "谁的；哪个人的" }
    ]
  },
  {
    "id": "summary", "word": "summary", "phonetic": "/ˈsʌməri/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "摘要，概要，一览" }
    ]
  },
  {
    "id": "passionate", "word": "passionate", "phonetic": "/ˈpæʃənət/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "热情的，充满激情的" }
    ]
  },
  {
    "id": "however", "word": "however", "phonetic": "/haʊˈevə/", "unit": 19,
    "senses": [
      { "pos": "adv.", "zh": "然而；不管怎样" }
    ]
  },
  {
    "id": "inquiry", "word": "inquiry", "phonetic": "/ɪnˈkwaɪəri/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "询问，打听；调查" }
    ]
  },
  {
    "id": "barely", "word": "barely", "phonetic": "/ˈberli/", "unit": 19,
    "senses": [
      { "pos": "adv.", "zh": "勉强，仅仅；几乎不" }
    ]
  },
  {
    "id": "container", "word": "container", "phonetic": "/kənˈteɪnə/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "容器；集装箱" }
    ]
  },
  {
    "id": "snake", "word": "snake", "phonetic": "/sneɪk/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "蛇" }
    ]
  },
  {
    "id": "suitcase", "word": "suitcase", "phonetic": "/ˈsuːtkeɪs/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "手提箱，行李箱" }
    ]
  },
  {
    "id": "nobody", "word": "nobody", "phonetic": "/ˈnəʊbədi/", "unit": 19,
    "senses": [
      { "pos": "pron.", "zh": "谁也不；无人" }
    ]
  },
  {
    "id": "handy", "word": "handy", "phonetic": "/ˈhændi/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "手边的；便于使用的" }
    ]
  },
  {
    "id": "union", "word": "union", "phonetic": "/ˈjuːnjən/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "工会；联合，联盟；协会" }
    ]
  },
  {
    "id": "spit", "word": "spit", "phonetic": "/spɪt/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "吐；吐唾沫" }
    ]
  },
  {
    "id": "identical", "word": "identical", "phonetic": "/aɪˈdentɪkəl/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "完全相同的；同一的" }
    ]
  },
  {
    "id": "bat", "word": "bat", "phonetic": "/bæt/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "球拍；短棍；蝙蝠" }
    ]
  },
  {
    "id": "undo", "word": "undo", "phonetic": "/ˌʌnˈduː/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "解开，打开；取消" }
    ]
  },
  {
    "id": "periodical", "word": "periodical", "phonetic": "/ˌpɪriˈɑːdɪkl/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "期刊" },
      { "pos": "adj.", "zh": "定期的，周期的" }
    ]
  },
  {
    "id": "hers", "word": "hers", "phonetic": "/hɜːz/", "unit": 19,
    "senses": [
      { "pos": "pron.", "zh": "她的（所有物）" }
    ]
  },
  {
    "id": "shortly", "word": "shortly", "phonetic": "/ˈʃɔːtli/", "unit": 19,
    "senses": [
      { "pos": "adv.", "zh": "不久，很快；简短地" }
    ]
  },
  {
    "id": "nuisance", "word": "nuisance", "phonetic": "/ˈnjuːsns/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "讨厌的人（或事物），麻烦事" }
    ]
  },
  {
    "id": "supermarket", "word": "supermarket", "phonetic": "/ˈsjuːpəˌmɑːkɪt/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "超级市场" }
    ]
  },
  {
    "id": "suck", "word": "suck", "phonetic": "/sʌk/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "吸，吮，啜；吸收" }
    ]
  },
  {
    "id": "transmit", "word": "transmit", "phonetic": "/trænzˈmɪt/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "传送，传达；发射" }
    ]
  },
  {
    "id": "raw", "word": "raw", "phonetic": "/rɔː/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "生的，未煮过的；未加工的" }
    ]
  },
  {
    "id": "decent", "word": "decent", "phonetic": "/ˈdiːsnt/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "像样的，不错的；正派的，体面的" }
    ]
  },
  {
    "id": "dismiss", "word": "dismiss", "phonetic": "/dɪsˈmɪs/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "解雇；不予考虑；让…离开，解散" }
    ]
  },
  {
    "id": "dominate", "word": "dominate", "phonetic": "/ˈdɑːmɪneɪt/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "支配，控制；占主要地位" }
    ]
  },
  {
    "id": "cellar", "word": "cellar", "phonetic": "/ˈselə/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "地窖，地下室" }
    ]
  },
  {
    "id": "pity", "word": "pity", "phonetic": "/ˈpɪti/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "怜悯；遗憾" },
      { "pos": "v.", "zh": "同情" }
    ]
  },
  {
    "id": "instruction", "word": "instruction", "phonetic": "/ɪnˈstrʌkʃən/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "（常用复数）说明，指示；教学，指导" }
    ]
  },
  {
    "id": "chapter", "word": "chapter", "phonetic": "/ˈtʃæptə/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "章，回，篇" }
    ]
  },
  {
    "id": "presence", "word": "presence", "phonetic": "/ˈprezns/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "出席，到场；在" }
    ]
  },
  {
    "id": "alphabet", "word": "alphabet", "phonetic": "/ˈælfəbet/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "字母表，字母系统" }
    ]
  },
  {
    "id": "upward", "word": "upward", "phonetic": "/ˈʌpwəd/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "向上的，上升的" }
    ]
  },
  {
    "id": "gram", "word": "gram", "phonetic": "/ɡræm/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "克（重量单位）" }
    ]
  },
  {
    "id": "handle", "word": "handle", "phonetic": "/ˈhændl/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "柄，把手" },
      { "pos": "v.", "zh": "拿，触；处理" }
    ]
  },
  {
    "id": "legislate", "word": "legislate", "phonetic": "/ˈledʒɪsleɪt/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "立法，制定法律" }
    ]
  },
  {
    "id": "threat", "word": "threat", "phonetic": "/θret/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "威胁，恐吓，凶兆" }
    ]
  },
  {
    "id": "manly", "word": "manly", "phonetic": "/ˈmænli/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "男子气概的，果断的" }
    ]
  },
  {
    "id": "shall", "word": "shall", "phonetic": "/ʃæl/", "unit": 19,
    "senses": [
      { "pos": "aux.", "zh": "将要；必须；应" }
    ]
  },
  {
    "id": "lane", "word": "lane", "phonetic": "/leɪn/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "车道；小路，小巷；（比赛的）跑道" }
    ]
  },
  {
    "id": "movie", "word": "movie", "phonetic": "/ˈmuːvi/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "电影；电影院" }
    ]
  },
  {
    "id": "banana", "word": "banana", "phonetic": "/bəˈnɑːnə/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "香蕉；芭蕉属植物" }
    ]
  },
  {
    "id": "obstacle", "word": "obstacle", "phonetic": "/ˈɒbstəkl/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "障碍，障碍物，妨害" }
    ]
  },
  {
    "id": "translate", "word": "translate", "phonetic": "/trænsˈleɪt/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "翻译，译" }
    ]
  },
  {
    "id": "certainty", "word": "certainty", "phonetic": "/ˈsɜːtənti/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "必然；肯定" }
    ]
  },
  {
    "id": "encourage", "word": "encourage", "phonetic": "/ɪnˈkʌrɪdʒ/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "鼓励，支持，助长" }
    ]
  },
  {
    "id": "universal", "word": "universal", "phonetic": "/ˌjuːnɪˈvɜːsəl/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "宇宙的；普遍的" }
    ]
  },
  {
    "id": "expansion", "word": "expansion", "phonetic": "/ɪksˈpænʃən/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "扩大，扩充；扩张" }
    ]
  },
  {
    "id": "material", "word": "material", "phonetic": "/məˈtɪəriəl/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "材料；素材" },
      { "pos": "adj.", "zh": "物质的" }
    ]
  },
  {
    "id": "proclamation", "word": "proclamation", "phonetic": "/ˌprɑːkləˈmeɪʃn/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "公告，宣言；宣布" }
    ]
  },
  {
    "id": "thank", "word": "thank", "phonetic": "/θæŋk/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "谢谢，感谢" },
      { "pos": "n.", "zh": "感谢" }
    ]
  },
  {
    "id": "sympathize", "word": "sympathize", "phonetic": "/ˈsɪmpəθaɪz/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "同情，同感，共鸣" }
    ]
  },
  {
    "id": "humble", "word": "humble", "phonetic": "/ˈhʌmbl/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "谦逊的；地位低下的" }
    ]
  },
  {
    "id": "deceptive", "word": "deceptive", "phonetic": "/dɪˈseptɪv/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "欺骗性的，误导的" }
    ]
  },
  {
    "id": "sign", "word": "sign", "phonetic": "/saɪn/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "标志，指示牌；迹象；符号" },
      { "pos": "v.", "zh": "签名，签署" }
    ]
  },
  {
    "id": "get", "word": "get", "phonetic": "/ɡet/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "得到；变得；到达；理解；使，让" }
    ]
  },
  {
    "id": "wreck", "word": "wreck", "phonetic": "/rek/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "失事；残骸" },
      { "pos": "v.", "zh": "破坏" }
    ]
  },
  {
    "id": "volcano", "word": "volcano", "phonetic": "/vɒlˈkeɪnəʊ/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "火山" }
    ]
  },
  {
    "id": "twice", "word": "twice", "phonetic": "/twaɪs/", "unit": 19,
    "senses": [
      { "pos": "adv.", "zh": "两次，两倍" }
    ]
  },
  {
    "id": "country", "word": "country", "phonetic": "/ˈkʌntri/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "国家，国土；农村" }
    ]
  },
  {
    "id": "use", "word": "use", "phonetic": "v. /juːz/；n. /juːs/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "用；耗费" },
      { "pos": "n.", "zh": "用，用途" }
    ]
  },
  {
    "id": "banknote", "word": "banknote", "phonetic": "/ˈbæŋknoʊt/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "钞票，纸币" }
    ]
  },
  {
    "id": "purpose", "word": "purpose", "phonetic": "/ˈpɜːpəs/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "目的；意图；效果" }
    ]
  },
  {
    "id": "poison", "word": "poison", "phonetic": "/ˈpɔɪzn/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "毒，毒药" },
      { "pos": "v.", "zh": "毒害" }
    ]
  },
  {
    "id": "gym", "word": "gym", "phonetic": "/dʒɪm/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "体育馆，健身房" }
    ]
  },
  {
    "id": "lie", "word": "lie", "phonetic": "/laɪ/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "躺，平放；位于" },
      { "pos": "v.", "zh": "说谎，欺骗" },
      { "pos": "n.", "zh": "谎话" }
    ]
  },
  {
    "id": "virtue", "word": "virtue", "phonetic": "/ˈvɜːtjuː/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "善；美德；优点" }
    ]
  },
  {
    "id": "pool", "word": "pool", "phonetic": "/puːl/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "水塘，游泳池，水池" },
      { "pos": "n.", "zh": "共用物" },
      { "pos": "v.", "zh": "共有，集中" }
    ]
  },
  {
    "id": "busy", "word": "busy", "phonetic": "/ˈbɪzi/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "忙的，繁忙的；（电话）占线的" }
    ]
  },
  {
    "id": "instrument", "word": "instrument", "phonetic": "/ˈɪnstrʊmənt/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "仪器；工具；乐器" }
    ]
  },
  {
    "id": "guest", "word": "guest", "phonetic": "/ɡest/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "客人，宾客；旅客" }
    ]
  },
  {
    "id": "scenery", "word": "scenery", "phonetic": "/ˈsiːnəri/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "舞台布景；风景" }
    ]
  },
  {
    "id": "grow", "word": "grow", "phonetic": "/ɡrəʊ/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "生长；变得；增长；种植" }
    ]
  },
  {
    "id": "lawn", "word": "lawn", "phonetic": "/lɔːn/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "草地，草坪，草场" }
    ]
  },
  {
    "id": "calorie", "word": "calorie", "phonetic": "/ˈkæləri/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "卡路里（热量单位）" }
    ]
  },
  {
    "id": "acre", "word": "acre", "phonetic": "/ˈeɪkə/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "英亩（约 6.07 亩）" }
    ]
  },
  {
    "id": "homely", "word": "homely", "phonetic": "/ˈhoʊmli/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "家常的，朴素的；（美）相貌平平的" }
    ]
  },
  {
    "id": "refrigerator", "word": "refrigerator", "phonetic": "/rɪˈfrɪdʒəreɪtə/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "冰箱，冷藏库" }
    ]
  },
  {
    "id": "masterpiece", "word": "masterpiece", "phonetic": "/ˈmɑːstəpiːs/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "杰作，名著" }
    ]
  },
  {
    "id": "pave", "word": "pave", "phonetic": "/peɪv/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "铺，筑（路等）" }
    ]
  },
  {
    "id": "farm", "word": "farm", "phonetic": "/fɑːm/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "农场；饲养场" },
      { "pos": "v.", "zh": "种田；养殖" }
    ]
  },
  {
    "id": "dispatch", "word": "dispatch", "phonetic": "/dɪˈspætʃ/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "派遣；发送" },
      { "pos": "n.", "zh": "派遣；急件" }
    ]
  },
  {
    "id": "contribute", "word": "contribute", "phonetic": "/kənˈtrɪbjuːt/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "捐献；作贡献；（和 to 连用）有助于，导致；投稿" }
    ]
  },
  {
    "id": "toy", "word": "toy", "phonetic": "/tɔɪ/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "玩具，玩物" }
    ]
  },
  {
    "id": "slide", "word": "slide", "phonetic": "/slaɪd/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "滑动；下滑" },
      { "pos": "n.", "zh": "滑梯；幻灯片；下滑" }
    ]
  },
  {
    "id": "registration", "word": "registration", "phonetic": "/ˌredʒɪˈstreɪʃn/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "登记，注册；挂号" }
    ]
  },
  {
    "id": "vigor", "word": "vigor", "phonetic": "/ˈvɪɡər/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "活力，精力" }
    ]
  },
  {
    "id": "ignore", "word": "ignore", "phonetic": "/ɪɡˈnɔː/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "不顾，不理，忽视" }
    ]
  },
  {
    "id": "main", "word": "main", "phonetic": "/meɪn/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "主要的，最重要的" }
    ]
  },
  {
    "id": "compare", "word": "compare", "phonetic": "/kəmˈpeə/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "比较，对照；比作" }
    ]
  },
  {
    "id": "mountain", "word": "mountain", "phonetic": "/ˈmaʊntɪn/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "山，山岳；山脉" }
    ]
  },
  {
    "id": "eat", "word": "eat", "phonetic": "/iːt/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "吃，喝；吃饭" }
    ]
  },
  {
    "id": "champion", "word": "champion", "phonetic": "/ˈtʃæmpiən/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "冠军，得胜者" }
    ]
  },
  {
    "id": "price", "word": "price", "phonetic": "/praɪs/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "价格，价钱；代价" },
      { "pos": "v.", "zh": "给…定价" }
    ]
  },
  {
    "id": "sharpen", "word": "sharpen", "phonetic": "/ˈʃɑːpən/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "削尖，使敏锐" }
    ]
  },
  {
    "id": "advertisement", "word": "advertisement", "phonetic": "/ədˈvɜːtɪsmənt/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "广告；启事" }
    ]
  },
  {
    "id": "routine", "word": "routine", "phonetic": "/ruːˈtiːn/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "惯例，常规；例行公事" },
      { "pos": "adj.", "zh": "日常的，例行的" }
    ]
  },
  {
    "id": "refer", "word": "refer", "phonetic": "/rɪˈfɜː/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "（和 to 连用）提到；指的是；参考，查阅" }
    ]
  },
  {
    "id": "elect", "word": "elect", "phonetic": "/ɪˈlekt/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "选举，推选；选择" }
    ]
  },
  {
    "id": "nervous", "word": "nervous", "phonetic": "/ˈnɜːvəs/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "紧张的；神经的；易激动的" }
    ]
  },
  {
    "id": "restriction", "word": "restriction", "phonetic": "/rɪsˈtrɪkʃən/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "限制，限定，约束" }
    ]
  },
  {
    "id": "reunion", "word": "reunion", "phonetic": "/riːˈjuːniən/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "团聚，聚会；重聚" }
    ]
  },
  {
    "id": "sex", "word": "sex", "phonetic": "/seks/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "性别，性" }
    ]
  },
  {
    "id": "execute", "word": "execute", "phonetic": "/ˈeksɪkjuːt/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "将…处死；实施" }
    ]
  },
  {
    "id": "sunrise", "word": "sunrise", "phonetic": "/ˈsʌnraɪz/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "日出（时分）" }
    ]
  },
  {
    "id": "large", "word": "large", "phonetic": "/lɑːdʒ/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "大的；巨大的（5 个字母）" }
    ]
  },
  {
    "id": "impact", "word": "impact", "phonetic": "n. /ˈɪmpækt/；v. /ɪmˈpækt/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "影响，作用；冲击" },
      { "pos": "v.", "zh": "（对…）产生影响" }
    ]
  },
  {
    "id": "dramatic", "word": "dramatic", "phonetic": "/drəˈmætɪk/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "巨大而突然的；引人注目的；戏剧（性）的" }
    ]
  },
  {
    "id": "relevance", "word": "relevance", "phonetic": "/ˈreləvəns/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "相关性，关联" }
    ]
  },
  {
    "id": "throughout", "word": "throughout", "phonetic": "/θruːˈaʊt/", "unit": 19,
    "senses": [
      { "pos": "prep.", "zh": "遍及" },
      { "pos": "adv.", "zh": "到处" }
    ]
  },
  {
    "id": "there", "word": "there", "phonetic": "/ðeə/", "unit": 19,
    "senses": [
      { "pos": "adv.", "zh": "在那里；在那点上" }
    ]
  },
  {
    "id": "stain", "word": "stain", "phonetic": "/steɪn/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "沾污；给…着色" }
    ]
  },
  {
    "id": "diagnose", "word": "diagnose", "phonetic": "/ˌdaɪəɡˈnoʊs/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "诊断，判断" }
    ]
  },
  {
    "id": "clone", "word": "clone", "phonetic": "/kloʊn/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "克隆，复制品" },
      { "pos": "v.", "zh": "克隆" }
    ]
  },
  {
    "id": "practical", "word": "practical", "phonetic": "/ˈpræktɪkəl/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "实际的；实用的；切实可行的" }
    ]
  },
  {
    "id": "lose", "word": "lose", "phonetic": "/luːz/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "失去；迷失；输掉" }
    ]
  },
  {
    "id": "advise", "word": "advise", "phonetic": "/ədˈvaɪz/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "劝告；建议；通知" }
    ]
  },
  {
    "id": "imaginary", "word": "imaginary", "phonetic": "/ɪˈmædʒɪnəri/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "想象中的，假想的" }
    ]
  },
  {
    "id": "nap", "word": "nap", "phonetic": "/næp/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "小睡，打盹，瞌睡" }
    ]
  },
  {
    "id": "gadget", "word": "gadget", "phonetic": "/ˈɡædʒɪt/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "小器具，小装置" }
    ]
  },
  {
    "id": "arbitrary", "word": "arbitrary", "phonetic": "/ˈɑːbɪtrəri/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "随心所欲的；专断的" }
    ]
  },
  {
    "id": "dropout", "word": "dropout", "phonetic": "/ˈdrɑːpaʊt/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "辍学者，退学学生" }
    ]
  },
  {
    "id": "hack", "word": "hack", "phonetic": "/hæk/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "非法侵入（电脑）；砍，劈" }
    ]
  },
  {
    "id": "comparative", "word": "comparative", "phonetic": "/kəmˈpærətɪv/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "比较的，相对的" }
    ]
  },
  {
    "id": "skinny", "word": "skinny", "phonetic": "/ˈskɪni/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "极瘦的，皮包骨的" }
    ]
  },
  {
    "id": "splendid", "word": "splendid", "phonetic": "/ˈsplendɪd/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "极好的；壮丽的" }
    ]
  },
  {
    "id": "never", "word": "never", "phonetic": "/ˈnevə/", "unit": 19,
    "senses": [
      { "pos": "adv.", "zh": "永不，决不；不" }
    ]
  },
  {
    "id": "sleep", "word": "sleep", "phonetic": "/sliːp/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "睡眠" },
      { "pos": "v.", "zh": "睡" }
    ]
  },
  {
    "id": "occasion", "word": "occasion", "phonetic": "/əˈkeɪʒən/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "场合，时刻；时机" }
    ]
  },
  {
    "id": "sincere", "word": "sincere", "phonetic": "/sɪnˈsɪə/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "真诚的；真挚的" }
    ]
  },
  {
    "id": "black", "word": "black", "phonetic": "/blæk/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "黑色的；黑人的；黑暗的" },
      { "pos": "n.", "zh": "黑色" }
    ]
  },
  {
    "id": "already", "word": "already", "phonetic": "/ɔːlˈredi/", "unit": 19,
    "senses": [
      { "pos": "adv.", "zh": "早已，已经" }
    ]
  },
  {
    "id": "five", "word": "five", "phonetic": "/faɪv/", "unit": 19,
    "senses": [
      { "pos": "num.", "zh": "五，五个" }
    ]
  },
  {
    "id": "hen", "word": "hen", "phonetic": "/hen/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "母鸡，雌禽" }
    ]
  },
  {
    "id": "clear-cut", "word": "clear-cut", "phonetic": "/ˌklɪr ˈkʌt/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "明确的，清晰的" }
    ]
  },
  {
    "id": "compromise", "word": "compromise", "phonetic": "/ˈkɒmprəmaɪz/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "妥协，折中（办法）" },
      { "pos": "v.", "zh": "妥协，让步" }
    ]
  },
  {
    "id": "Christian", "word": "Christian", "phonetic": "/ˈkrɪstjən/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "基督教徒；信徒" }
    ]
  },
  {
    "id": "provoke", "word": "provoke", "phonetic": "/prəˈvoʊk/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "激起，引起；激怒" }
    ]
  },
  {
    "id": "latter", "word": "latter", "phonetic": "/ˈlætə/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "（两者中）后者的" }
    ]
  },
  {
    "id": "besides", "word": "besides", "phonetic": "/bɪˈsaɪdz/", "unit": 19,
    "senses": [
      { "pos": "adv.", "zh": "而且" },
      { "pos": "prep.", "zh": "除…之外" }
    ]
  },
  {
    "id": "royal", "word": "royal", "phonetic": "/ˈrɔɪəl/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "王的；皇家的" }
    ]
  },
  {
    "id": "show", "word": "show", "phonetic": "/ʃəʊ/", "unit": 19,
    "senses": [
      { "pos": "v.", "zh": "给…看，出示；表明；带领（参观）" },
      { "pos": "n.", "zh": "演出；节目；展览" }
    ]
  },
  {
    "id": "none", "word": "none", "phonetic": "/nʌn/", "unit": 19,
    "senses": [
      { "pos": "pron.", "zh": "没有人" },
      { "pos": "adv.", "zh": "毫不" }
    ]
  },
  {
    "id": "tiger", "word": "tiger", "phonetic": "/ˈtaɪɡə/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "虎" }
    ]
  },
  {
    "id": "meat", "word": "meat", "phonetic": "/miːt/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "肉" }
    ]
  },
  {
    "id": "seven", "word": "seven", "phonetic": "/ˈsevən/", "unit": 19,
    "senses": [
      { "pos": "num.", "zh": "七，七个" }
    ]
  },
  {
    "id": "organism", "word": "organism", "phonetic": "/ˈɔːɡənɪzəm/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "生物体；有机体" }
    ]
  },
  {
    "id": "thoughtful", "word": "thoughtful", "phonetic": "/ˈθɔːtfʊl/", "unit": 19,
    "senses": [
      { "pos": "adj.", "zh": "沉思的；体贴的" }
    ]
  },
  {
    "id": "emergency", "word": "emergency", "phonetic": "/ɪˈmɜːdʒnsi/", "unit": 19,
    "senses": [
      { "pos": "n.", "zh": "紧急情况，突然事件" }
    ]
  },
  // ==================== List 20 ====================
  {
    "id": "telescope", "word": "telescope", "phonetic": "/ˈtelɪskəʊp/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "望远镜" }
    ]
  },
  {
    "id": "following", "word": "following", "phonetic": "/ˈfɒləʊɪŋ/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "接着的；下列的" },
      { "pos": "prep.", "zh": "在…以后" }
    ]
  },
  {
    "id": "school", "word": "school", "phonetic": "/skuːl/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "学校；学院；学派" }
    ]
  },
  {
    "id": "ample", "word": "ample", "phonetic": "/ˈæmpl/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "充足的，足够的" }
    ]
  },
  {
    "id": "heroic", "word": "heroic", "phonetic": "/hɪˈrəʊɪk/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "英雄的；英勇的" }
    ]
  },
  {
    "id": "bow", "word": "bow", "phonetic": "n. /bəʊ/；v. /baʊ/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "弓；蝴蝶结" },
      { "pos": "v.", "zh": "鞠躬" }
    ]
  },
  {
    "id": "recovery", "word": "recovery", "phonetic": "/rɪˈkʌvəri/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "重获；痊愈，恢复" }
    ]
  },
  {
    "id": "church", "word": "church", "phonetic": "/tʃɜːtʃ/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "教堂，礼拜堂；教会" }
    ]
  },
  {
    "id": "whichever", "word": "whichever", "phonetic": "/wɪtʃˈevə/", "unit": 20,
    "senses": [
      { "pos": "pron.", "zh": "无论哪个" },
      { "pos": "adj.", "zh": "无论哪个，无论哪些" }
    ]
  },
  {
    "id": "flash", "word": "flash", "phonetic": "/flæʃ/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "闪光" },
      { "pos": "v.", "zh": "闪，闪烁" }
    ]
  },
  {
    "id": "independence", "word": "independence", "phonetic": "/ˌɪndɪˈpendəns/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "独立，自主，自立" }
    ]
  },
  {
    "id": "rival", "word": "rival", "phonetic": "/ˈraɪvəl/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "竞争对手" },
      { "pos": "v.", "zh": "与…匹敌" },
      { "pos": "adj.", "zh": "竞争的" }
    ]
  },
  {
    "id": "fortune", "word": "fortune", "phonetic": "/ˈfɔːtʃən/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "一大笔钱，财富；运气，命运" }
    ]
  },
  {
    "id": "push", "word": "push", "phonetic": "/pʊʃ/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "推；催促，逼迫；努力争取" },
      { "pos": "n.", "zh": "推；努力" }
    ]
  },
  {
    "id": "face", "word": "face", "phonetic": "/feɪs/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "脸；表面；外表" },
      { "pos": "v.", "zh": "面对，面临；面向" }
    ]
  },
  {
    "id": "disable", "word": "disable", "phonetic": "/dɪsˈeɪbl/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "使无能，使伤残" }
    ]
  },
  {
    "id": "coal", "word": "coal", "phonetic": "/kəʊl/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "煤，煤块" }
    ]
  },
  {
    "id": "jeans", "word": "jeans", "phonetic": "/dʒiːnz/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "牛仔裤" }
    ]
  },
  {
    "id": "principle", "word": "principle", "phonetic": "/ˈprɪnsəpl/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "原则，原理；主义" }
    ]
  },
  {
    "id": "district", "word": "district", "phonetic": "/ˈdɪstrɪkt/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "区；地区，区域" }
    ]
  },
  {
    "id": "tag", "word": "tag", "phonetic": "/tæɡ/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "标签，标牌" },
      { "pos": "v.", "zh": "给…加标签" }
    ]
  },
  {
    "id": "grape", "word": "grape", "phonetic": "/ɡreɪp/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "葡萄；葡萄藤" }
    ]
  },
  {
    "id": "gesture", "word": "gesture", "phonetic": "/ˈdʒestʃə/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "姿势，手势；姿态" }
    ]
  },
  {
    "id": "brighten", "word": "brighten", "phonetic": "/ˈbraɪtn/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "使发光；使快活" }
    ]
  },
  {
    "id": "various", "word": "various", "phonetic": "/ˈveəriəs/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "各种各样的，不同的" }
    ]
  },
  {
    "id": "exit", "word": "exit", "phonetic": "/ˈeksɪt/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "出口；退场" },
      { "pos": "v.", "zh": "退出" }
    ]
  },
  {
    "id": "avoid", "word": "avoid", "phonetic": "/əˈvɔɪd/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "避免；躲开" }
    ]
  },
  {
    "id": "tight", "word": "tight", "phonetic": "/taɪt/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "紧的；紧身的" }
    ]
  },
  {
    "id": "convert", "word": "convert", "phonetic": "/kənˈvɜːt/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "使转变；使改变" }
    ]
  },
  {
    "id": "editor", "word": "editor", "phonetic": "/ˈedɪtə/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "编辑，编者，校订者" }
    ]
  },
  {
    "id": "dynasty", "word": "dynasty", "phonetic": "/ˈdaɪnəsti/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "朝代，王朝" }
    ]
  },
  {
    "id": "tolerable", "word": "tolerable", "phonetic": "/ˈtɑːlərəbl/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "可忍受的；尚好的" }
    ]
  },
  {
    "id": "starve", "word": "starve", "phonetic": "/stɑːv/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "饿死；使饿死" }
    ]
  },
  {
    "id": "overhead", "word": "overhead", "phonetic": "/ˈəʊvəhed/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "在头顶上的；架空的" }
    ]
  },
  {
    "id": "heritage", "word": "heritage", "phonetic": "/ˈherɪtɪdʒ/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "遗产，传统" }
    ]
  },
  {
    "id": "arrive", "word": "arrive", "phonetic": "/əˈraɪv/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "到达；来临；达到" }
    ]
  },
  {
    "id": "later", "word": "later", "phonetic": "/ˈleɪtə/", "unit": 20,
    "senses": [
      { "pos": "adv.", "zh": "后来；过一会儿" }
    ]
  },
  {
    "id": "emphasis", "word": "emphasis", "phonetic": "/ˈemfəsɪs/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "强调，重点，重要性" }
    ]
  },
  {
    "id": "expose", "word": "expose", "phonetic": "/ɪksˈpəʊz/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "使暴露；揭露" }
    ]
  },
  {
    "id": "reaction", "word": "reaction", "phonetic": "/riˈækʃən/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "反应；反作用" }
    ]
  },
  {
    "id": "stimulus", "word": "stimulus", "phonetic": "/ˈstɪmjələs/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "刺激，激励，促进因素" }
    ]
  },
  {
    "id": "pronunciation", "word": "pronunciation", "phonetic": "/prəˌnʌnsɪˈeɪʃən/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "发音（法）" }
    ]
  },
  {
    "id": "bowel", "word": "bowel", "phonetic": "/ˈbaʊəl/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "肠；内部深处" }
    ]
  },
  {
    "id": "concert", "word": "concert", "phonetic": "/ˈkɒnsət/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "音乐会，演奏会" }
    ]
  },
  {
    "id": "chemist", "word": "chemist", "phonetic": "/ˈkemɪst/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "化学家；药剂师" }
    ]
  },
  {
    "id": "virtual", "word": "virtual", "phonetic": "/ˈvɜːrtʃuəl/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "虚拟的；实质上的，事实上的" }
    ]
  },
  {
    "id": "textbook", "word": "textbook", "phonetic": "/ˈtekstbʊk/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "课本，教科书" }
    ]
  },
  {
    "id": "extinguish", "word": "extinguish", "phonetic": "/ɪkˈstɪŋɡwɪʃ/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "熄灭，扑灭；使破灭" }
    ]
  },
  {
    "id": "wisdom", "word": "wisdom", "phonetic": "/ˈwɪzdəm/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "智慧，才智；名言" }
    ]
  },
  {
    "id": "observation", "word": "observation", "phonetic": "/ˌəbzɜːˈveɪʃən/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "注意；观察（力）" }
    ]
  },
  {
    "id": "radio", "word": "radio", "phonetic": "/ˈreɪdiəʊ/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "无线电；收音机" }
    ]
  },
  {
    "id": "well", "word": "well", "phonetic": "/wel/", "unit": 20,
    "senses": [
      { "pos": "adv.", "zh": "好；完全地，充分地" },
      { "pos": "adj.", "zh": "健康的" },
      { "pos": "n.", "zh": "井" },
      { "pos": "int.", "zh": "好吧；嗯" }
    ]
  },
  {
    "id": "march", "word": "march", "phonetic": "/mɑːtʃ/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "行军；游行示威" },
      { "pos": "n.", "zh": "（首字母大写）三月" }
    ]
  },
  {
    "id": "page", "word": "page", "phonetic": "/peɪdʒ/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "页" }
    ]
  },
  {
    "id": "dry", "word": "dry", "phonetic": "/draɪ/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "干的，干燥的" },
      { "pos": "v.", "zh": "（使）变干，弄干" }
    ]
  },
  {
    "id": "obvious", "word": "obvious", "phonetic": "/ˈɒbviəs/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "明显的，显而易见的" }
    ]
  },
  {
    "id": "promising", "word": "promising", "phonetic": "/ˈprɒmɪsɪŋ/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "有希望的；有前途的" }
    ]
  },
  {
    "id": "position", "word": "position", "phonetic": "/pəˈzɪʃən/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "位置；职位；立场；姿势" }
    ]
  },
  {
    "id": "beat", "word": "beat", "phonetic": "/biːt/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "打，敲；打败；（心脏）跳动" },
      { "pos": "n.", "zh": "节拍" }
    ]
  },
  {
    "id": "slope", "word": "slope", "phonetic": "/sləʊp/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "斜坡，斜面；坡度" },
      { "pos": "v.", "zh": "倾斜" }
    ]
  },
  {
    "id": "transportation", "word": "transportation", "phonetic": "/ˌtrænspɔːˈteɪʃən/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "运输，运送，客运" }
    ]
  },
  {
    "id": "fact", "word": "fact", "phonetic": "/fækt/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "事实；实际，实情" }
    ]
  },
  {
    "id": "bound", "word": "bound", "phonetic": "/baʊnd/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "（和 to 连用）一定会…的；有义务的；（和 for 连用）开往…的" }
    ]
  },
  {
    "id": "pink", "word": "pink", "phonetic": "/pɪŋk/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "粉红色" },
      { "pos": "adj.", "zh": "粉红色的" }
    ]
  },
  {
    "id": "pond", "word": "pond", "phonetic": "/pɒnd/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "池塘" }
    ]
  },
  {
    "id": "outbreak", "word": "outbreak", "phonetic": "/ˈaʊtbreɪk/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "（战争、疾病的）爆发" }
    ]
  },
  {
    "id": "explicit", "word": "explicit", "phonetic": "/ɪkˈsplɪsɪt/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "明确的，清楚的；直率的" }
    ]
  },
  {
    "id": "welfare", "word": "welfare", "phonetic": "/ˈwelfeə/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "幸福，福利" }
    ]
  },
  {
    "id": "norm", "word": "norm", "phonetic": "/nɔːrm/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "标准，规范；常态" }
    ]
  },
  {
    "id": "graph", "word": "graph", "phonetic": "/ɡrɑːf/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "（曲线）图，图表" }
    ]
  },
  {
    "id": "compact", "word": "compact", "phonetic": "/kəmˈpækt/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "紧凑的；小型的；紧密的" }
    ]
  },
  {
    "id": "ankle", "word": "ankle", "phonetic": "/ˈæŋkl/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "踝，踝节部" }
    ]
  },
  {
    "id": "chemical", "word": "chemical", "phonetic": "/ˈkemɪkəl/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "化学的" },
      { "pos": "n.", "zh": "化学制品" }
    ]
  },
  {
    "id": "explosion", "word": "explosion", "phonetic": "/ɪksˈpləʊʒən/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "爆炸，爆发，炸裂" }
    ]
  },
  {
    "id": "wood", "word": "wood", "phonetic": "/wʊd/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "木头，木材；（常用复数）树林" }
    ]
  },
  {
    "id": "parliament", "word": "parliament", "phonetic": "/ˈpɑːləmənt/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "议会，国会" }
    ]
  },
  {
    "id": "technique", "word": "technique", "phonetic": "/tekˈniːk/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "技术，技巧；技能" }
    ]
  },
  {
    "id": "steam", "word": "steam", "phonetic": "/stiːm/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "蒸汽" },
      { "pos": "v.", "zh": "蒸发；蒸" }
    ]
  },
  {
    "id": "next", "word": "next", "phonetic": "/nekst/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "下一个的，紧接的；紧邻的" },
      { "pos": "adv.", "zh": "接下来，然后" }
    ]
  },
  {
    "id": "engineering", "word": "engineering", "phonetic": "/ˌendʒɪˈnɪərɪŋ/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "工程，工程学" }
    ]
  },
  {
    "id": "amaze", "word": "amaze", "phonetic": "/əˈmeɪz/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "使惊奇，使惊愕" }
    ]
  },
  {
    "id": "boot", "word": "boot", "phonetic": "/buːt/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "靴子，长统靴" }
    ]
  },
  {
    "id": "pressure", "word": "pressure", "phonetic": "/ˈpreʃə/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "压力；压，按" }
    ]
  },
  {
    "id": "heir", "word": "heir", "phonetic": "/eə/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "后嗣，继承人" }
    ]
  },
  {
    "id": "return", "word": "return", "phonetic": "/rɪˈtɜːn/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "回来，返回；归还" },
      { "pos": "n.", "zh": "返回；归还；回报" }
    ]
  },
  {
    "id": "accommodate", "word": "accommodate", "phonetic": "/əˈkɒmədeɪt/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "容纳；为…提供住宿；迁就，适应" }
    ]
  },
  {
    "id": "comprise", "word": "comprise", "phonetic": "/kəmˈpraɪz/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "包含，包括；构成" }
    ]
  },
  {
    "id": "entry", "word": "entry", "phonetic": "/ˈentri/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "入口处；登记；进入" }
    ]
  },
  {
    "id": "flock", "word": "flock", "phonetic": "/flɒk/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "羊群，群；大量" }
    ]
  },
  {
    "id": "wall", "word": "wall", "phonetic": "/wɔːl/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "墙，壁，围墙，城墙" }
    ]
  },
  {
    "id": "sure", "word": "sure", "phonetic": "/ʃʊə/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "确信的，有把握的；一定的" },
      { "pos": "adv.", "zh": "（口语）当然" }
    ]
  },
  {
    "id": "fellowship", "word": "fellowship", "phonetic": "/ˈfeloʊʃɪp/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "友谊，伙伴关系；（研究生的）奖学金" }
    ]
  },
  {
    "id": "stone", "word": "stone", "phonetic": "/stəʊn/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "石，石头；宝石" }
    ]
  },
  {
    "id": "excess", "word": "excess", "phonetic": "n. /ɪkˈses/；adj. /ˈekses/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "过量，过剩；超过" },
      { "pos": "adj.", "zh": "过量的，额外的" }
    ]
  },
  {
    "id": "college", "word": "college", "phonetic": "/ˈkɒlɪdʒ/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "学院；大学" }
    ]
  },
  {
    "id": "stream", "word": "stream", "phonetic": "/striːm/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "河；流" },
      { "pos": "v.", "zh": "流" }
    ]
  },
  {
    "id": "angel", "word": "angel", "phonetic": "/ˈeɪndʒəl/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "天使，安琪儿" }
    ]
  },
  {
    "id": "waken", "word": "waken", "phonetic": "/ˈweɪkən/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "醒来；弄醒" }
    ]
  },
  {
    "id": "laughter", "word": "laughter", "phonetic": "/ˈlɑːftə/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "笑，笑声" }
    ]
  },
  {
    "id": "staff", "word": "staff", "phonetic": "/stɑːf/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "全体员工，全体工作人员" }
    ]
  },
  {
    "id": "minor", "word": "minor", "phonetic": "/ˈmaɪnə/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "较小的；次要的" },
      { "pos": "n.", "zh": "未成年人；辅修科目" }
    ]
  },
  {
    "id": "people", "word": "people", "phonetic": "/ˈpiːpl/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "人，人们；人民；民族" }
    ]
  },
  {
    "id": "adopt", "word": "adopt", "phonetic": "/əˈdɑːpt/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "采用；采纳" },
      { "pos": "v.", "zh": "收养；领养" }
    ]
  },
  {
    "id": "doctor", "word": "doctor", "phonetic": "/ˈdɒktə/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "医生，医师；博士" }
    ]
  },
  {
    "id": "beyond", "word": "beyond", "phonetic": "/bɪˈjɒnd/", "unit": 20,
    "senses": [
      { "pos": "prep.", "zh": "在…的那边；超出" }
    ]
  },
  {
    "id": "dog", "word": "dog", "phonetic": "/dɒɡ/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "狗，犬，犬科动物" }
    ]
  },
  {
    "id": "cloth", "word": "cloth", "phonetic": "/klɒθ/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "布；衣料；桌布" }
    ]
  },
  {
    "id": "beach", "word": "beach", "phonetic": "/biːtʃ/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "海滩，湖滩，河滩" }
    ]
  },
  {
    "id": "law", "word": "law", "phonetic": "/lɔː/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "法律，法令；法则" }
    ]
  },
  {
    "id": "pierce", "word": "pierce", "phonetic": "/pɪəs/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "刺穿；穿入" }
    ]
  },
  {
    "id": "ours", "word": "ours", "phonetic": "/ˈaʊəz/", "unit": 20,
    "senses": [
      { "pos": "pron.", "zh": "我们的（东西）" }
    ]
  },
  {
    "id": "duck", "word": "duck", "phonetic": "/dʌk/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "鸭，雌鸭；鸭肉" }
    ]
  },
  {
    "id": "plot", "word": "plot", "phonetic": "/plɒt/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "（小说等的）情节；阴谋；小块土地" },
      { "pos": "v.", "zh": "密谋" }
    ]
  },
  {
    "id": "youth", "word": "youth", "phonetic": "/juːθ/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "青春；青年们；青年" }
    ]
  },
  {
    "id": "draft", "word": "draft", "phonetic": "/drɑːft/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "草稿；汇票" },
      { "pos": "v.", "zh": "起草" }
    ]
  },
  {
    "id": "justice", "word": "justice", "phonetic": "/ˈdʒʌstɪs/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "正义，公正；司法" }
    ]
  },
  {
    "id": "wildlife", "word": "wildlife", "phonetic": "/ˈwaɪldlaɪf/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "野生动植物" }
    ]
  },
  {
    "id": "considerable", "word": "considerable", "phonetic": "/kənˈsɪdərəbl/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "相当大的；重要的" }
    ]
  },
  {
    "id": "convenient", "word": "convenient", "phonetic": "/kənˈviːnjənt/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "便利的；近便的" }
    ]
  },
  {
    "id": "mold", "word": "mold", "phonetic": "/məʊld/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "模子，模具；霉，霉菌" },
      { "pos": "v.", "zh": "塑造；浇铸" }
    ]
  },
  {
    "id": "volleyball", "word": "volleyball", "phonetic": "/ˈvɒlɪbɔːl/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "排球，排球运动" }
    ]
  },
  {
    "id": "argument", "word": "argument", "phonetic": "/ˈɑːɡjʊmənt/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "争论，辩论；理由" }
    ]
  },
  {
    "id": "bump", "word": "bump", "phonetic": "/bʌmp/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "碰撞；颠簸" },
      { "pos": "n.", "zh": "碰撞；肿块" }
    ]
  },
  {
    "id": "significant", "word": "significant", "phonetic": "/sɪɡˈnɪfɪkənt/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "重要的；显著的；有意义的" }
    ]
  },
  {
    "id": "usual", "word": "usual", "phonetic": "/ˈjuːʒuəl/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "通常的；平常的" }
    ]
  },
  {
    "id": "damage", "word": "damage", "phonetic": "/ˈdæmɪdʒ/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "损害，毁坏" },
      { "pos": "n.", "zh": "损害" }
    ]
  },
  {
    "id": "disposal", "word": "disposal", "phonetic": "/dɪsˈpəʊzəl/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "丢掉，处理，销毁" }
    ]
  },
  {
    "id": "miraculous", "word": "miraculous", "phonetic": "/mɪˈrækjələs/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "奇迹般的，不可思议的" }
    ]
  },
  {
    "id": "resident", "word": "resident", "phonetic": "/ˈrezɪdənt/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "居住的" },
      { "pos": "n.", "zh": "居民" }
    ]
  },
  {
    "id": "lightning", "word": "lightning", "phonetic": "/ˈlaɪtnɪŋ/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "闪电，闪电放电" }
    ]
  },
  {
    "id": "invent", "word": "invent", "phonetic": "/ɪnˈvent/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "发明，创造；捏造" }
    ]
  },
  {
    "id": "specialist", "word": "specialist", "phonetic": "/ˈspeʃəlɪst/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "专家" }
    ]
  },
  {
    "id": "seem", "word": "seem", "phonetic": "/siːm/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "好像，似乎" }
    ]
  },
  {
    "id": "utility", "word": "utility", "phonetic": "/juːˈtɪlɪti/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "实用，效用；（常用复数）公用事业（如水、电、煤气）" }
    ]
  },
  {
    "id": "spouse", "word": "spouse", "phonetic": "/spaʊs/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "配偶" }
    ]
  },
  {
    "id": "undermine", "word": "undermine", "phonetic": "/ˌʌndərˈmaɪn/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "逐渐削弱，暗中破坏" }
    ]
  },
  {
    "id": "definite", "word": "definite", "phonetic": "/ˈdefɪnɪt/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "明确的；肯定的" }
    ]
  },
  {
    "id": "amuse", "word": "amuse", "phonetic": "/əˈmjuːz/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "逗…乐；给…娱乐" }
    ]
  },
  {
    "id": "influential", "word": "influential", "phonetic": "/ˌɪnflʊˈenʃəl/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "有影响的；有权势的" }
    ]
  },
  {
    "id": "takeoff", "word": "takeoff", "phonetic": "/ˈteɪkɔːf/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "（飞机的）起飞；（经济的）腾飞" }
    ]
  },
  {
    "id": "postage", "word": "postage", "phonetic": "/ˈpəʊstɪdʒ/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "邮费，邮资" }
    ]
  },
  {
    "id": "acceptable", "word": "acceptable", "phonetic": "/əkˈseptəbl/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "可接受的，合意的" }
    ]
  },
  {
    "id": "trash", "word": "trash", "phonetic": "/træʃ/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "垃圾，废物" }
    ]
  },
  {
    "id": "swift", "word": "swift", "phonetic": "/swɪft/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "快的；反应快的" }
    ]
  },
  {
    "id": "organic", "word": "organic", "phonetic": "/ɔːˈɡænɪk/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "有机的，（食品）不用化肥农药的；有机体的" }
    ]
  },
  {
    "id": "save", "word": "save", "phonetic": "/seɪv/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "救；节省；储蓄；（电脑）保存" }
    ]
  },
  {
    "id": "include", "word": "include", "phonetic": "/ɪnˈkluːd/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "包括，包含" }
    ]
  },
  {
    "id": "delegation", "word": "delegation", "phonetic": "/ˌdelɪˈɡeɪʃən/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "代表团" }
    ]
  },
  {
    "id": "depression", "word": "depression", "phonetic": "/dɪˈpreʃn/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "沮丧，抑郁症；萧条（期）" }
    ]
  },
  {
    "id": "chairman", "word": "chairman", "phonetic": "/ˈtʃeəmən/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "主席；议长，会长" }
    ]
  },
  {
    "id": "toilet", "word": "toilet", "phonetic": "/ˈtɔɪlɪt/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "厕所，盥洗室，浴室" }
    ]
  },
  {
    "id": "step", "word": "step", "phonetic": "/step/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "（脚）步；步骤，措施；台阶" },
      { "pos": "v.", "zh": "走，跨步；踩" }
    ]
  },
  {
    "id": "dozen", "word": "dozen", "phonetic": "/ˈdʌzn/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "一打，十二个" }
    ]
  },
  {
    "id": "clown", "word": "clown", "phonetic": "/klaʊn/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "小丑" }
    ]
  },
  {
    "id": "generate", "word": "generate", "phonetic": "/ˈdʒenəˌreɪt/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "产生；引起；发（电）" }
    ]
  },
  {
    "id": "organization", "word": "organization", "phonetic": "/ˌɔːɡənaɪˈzeɪʃən/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "组织；团体，机构" }
    ]
  },
  {
    "id": "relax", "word": "relax", "phonetic": "/rɪˈlæks/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "（使）放松，休息；放宽（限制等）" }
    ]
  },
  {
    "id": "rule", "word": "rule", "phonetic": "/ruːl/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "规则，规定；统治" },
      { "pos": "v.", "zh": "统治；裁定" }
    ]
  },
  {
    "id": "bell", "word": "bell", "phonetic": "/bel/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "钟，铃，门铃；钟声" }
    ]
  },
  {
    "id": "indicate", "word": "indicate", "phonetic": "/ˈɪndɪkeɪt/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "标示，表示；表明" }
    ]
  },
  {
    "id": "channel", "word": "channel", "phonetic": "/ˈtʃænl/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "海峡；渠道；频道" }
    ]
  },
  {
    "id": "mortgage", "word": "mortgage", "phonetic": "/ˈmɔːrɡɪdʒ/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "抵押贷款，按揭" },
      { "pos": "v.", "zh": "抵押" }
    ]
  },
  {
    "id": "chill", "word": "chill", "phonetic": "/tʃɪl/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "使变冷" },
      { "pos": "n.", "zh": "寒冷" }
    ]
  },
  {
    "id": "stand", "word": "stand", "phonetic": "/stænd/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "站；坐落；忍受" },
      { "pos": "n.", "zh": "架，台" }
    ]
  },
  {
    "id": "distance", "word": "distance", "phonetic": "/ˈdɪstəns/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "距离，间距；远处" }
    ]
  },
  {
    "id": "altogether", "word": "altogether", "phonetic": "/ˌɔːltəˈɡeðə/", "unit": 20,
    "senses": [
      { "pos": "adv.", "zh": "完全；总而言之" }
    ]
  },
  {
    "id": "pop", "word": "pop", "phonetic": "/pɒp/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "流行音乐，流行歌曲" },
      { "pos": "n.", "zh": "砰的一声，爆破声" }
    ]
  },
  {
    "id": "allege", "word": "allege", "phonetic": "/əˈledʒ/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "（没有证据地）声称，指控" }
    ]
  },
  {
    "id": "change", "word": "change", "phonetic": "/tʃeɪndʒ/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "改变，变化；零钱" },
      { "pos": "v.", "zh": "改变；更换；换车；兑换" }
    ]
  },
  {
    "id": "approximate", "word": "approximate", "phonetic": "adj. /əˈprɒksɪmət/；v. /əˈprɒksɪmeɪt/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "近似的" },
      { "pos": "v.", "zh": "近似" }
    ]
  },
  {
    "id": "forgive", "word": "forgive", "phonetic": "/fəˈɡɪv/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "原谅，饶恕，宽恕" }
    ]
  },
  {
    "id": "compulsory", "word": "compulsory", "phonetic": "/kəmˈpʌlsəri/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "强制的；必修的" }
    ]
  },
  {
    "id": "everyone", "word": "everyone", "phonetic": "/ˈevriwʌn/", "unit": 20,
    "senses": [
      { "pos": "pron.", "zh": "每人，人人（同 everybody）" }
    ]
  },
  {
    "id": "brake", "word": "brake", "phonetic": "/breɪk/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "闸，刹车" },
      { "pos": "v.", "zh": "制动" }
    ]
  },
  {
    "id": "outdated", "word": "outdated", "phonetic": "/ˌaʊtˈdeɪtɪd/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "过时的，陈旧的" }
    ]
  },
  {
    "id": "collect", "word": "collect", "phonetic": "/kəˈlekt/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "收集；收（款）；接（人），取（物）" }
    ]
  },
  {
    "id": "dial", "word": "dial", "phonetic": "/ˈdaɪəl/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "钟面；拨号盘" },
      { "pos": "v.", "zh": "拨" }
    ]
  },
  {
    "id": "invite", "word": "invite", "phonetic": "/ɪnˈvaɪt/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "邀请，聘请；招待" }
    ]
  },
  {
    "id": "tourist", "word": "tourist", "phonetic": "/ˈtʊərɪst/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "旅游者，观光者" }
    ]
  },
  {
    "id": "jail", "word": "jail", "phonetic": "/dʒeɪl/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "监狱" },
      { "pos": "v.", "zh": "监禁" }
    ]
  },
  {
    "id": "line", "word": "line", "phonetic": "/laɪn/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "线，线条；排，队；路线；（一）行（文字）；台词" }
    ]
  },
  {
    "id": "needle", "word": "needle", "phonetic": "/ˈniːdl/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "针；注射针；（仪表的）指针" }
    ]
  },
  {
    "id": "overcome", "word": "overcome", "phonetic": "/ˌəʊvəˈkʌm/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "战胜，克服" }
    ]
  },
  {
    "id": "hinder", "word": "hinder", "phonetic": "/ˈhɪndər/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "阻碍，妨碍" }
    ]
  },
  {
    "id": "chopstick", "word": "chopstick", "phonetic": "/ˈtʃɑːpstɪk/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "筷子" }
    ]
  },
  {
    "id": "short", "word": "short", "phonetic": "/ʃɔːt/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "短的；矮的；短缺的" }
    ]
  },
  {
    "id": "clap", "word": "clap", "phonetic": "/klæp/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "拍手；拍，轻拍" }
    ]
  },
  {
    "id": "fever", "word": "fever", "phonetic": "/ˈfiːvə/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "发热，发烧；狂热" }
    ]
  },
  {
    "id": "combat", "word": "combat", "phonetic": "/ˈkɑːmbæt/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "战斗，搏斗" },
      { "pos": "v.", "zh": "与…作斗争，防止" }
    ]
  },
  {
    "id": "plantation", "word": "plantation", "phonetic": "/plænˈteɪʃən/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "种植园；栽植" }
    ]
  },
  {
    "id": "street", "word": "street", "phonetic": "/striːt/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "街，街道；行车道" }
    ]
  },
  {
    "id": "debt", "word": "debt", "phonetic": "/det/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "债，债务，欠债" }
    ]
  },
  {
    "id": "queue", "word": "queue", "phonetic": "/kjuː/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "行列" },
      { "pos": "v.", "zh": "排队等候" }
    ]
  },
  {
    "id": "middle", "word": "middle", "phonetic": "/ˈmɪdl/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "中部" },
      { "pos": "adj.", "zh": "中部的" }
    ]
  },
  {
    "id": "triumph", "word": "triumph", "phonetic": "/ˈtraɪəmf/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "凯旋；胜利" },
      { "pos": "v.", "zh": "成功" }
    ]
  },
  {
    "id": "pizza", "word": "pizza", "phonetic": "/ˈpiːtsə/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "比萨饼" }
    ]
  },
  {
    "id": "twist", "word": "twist", "phonetic": "/twɪst/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "扭，拧；扭伤；歪曲" },
      { "pos": "n.", "zh": "扭；（故事等的）转折" }
    ]
  },
  {
    "id": "potato", "word": "potato", "phonetic": "/pəˈteɪtəʊ/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "马铃薯，土豆" }
    ]
  },
  {
    "id": "income", "word": "income", "phonetic": "/ˈɪnkəm/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "收入；收益；进款" }
    ]
  },
  {
    "id": "residence", "word": "residence", "phonetic": "/ˈrezɪdəns/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "住处，住宅；居住" }
    ]
  },
  {
    "id": "ideal", "word": "ideal", "phonetic": "/aɪˈdɪəl/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "理想的" },
      { "pos": "n.", "zh": "理想" }
    ]
  },
  {
    "id": "classic", "word": "classic", "phonetic": "/ˈklæsɪk/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "经典的；典型的" },
      { "pos": "n.", "zh": "经典作品，名著" }
    ]
  },
  {
    "id": "quiet", "word": "quiet", "phonetic": "/ˈkwaɪət/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "寂静的；安静的" }
    ]
  },
  {
    "id": "element", "word": "element", "phonetic": "/ˈelɪmənt/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "成分；要素；元素" }
    ]
  },
  {
    "id": "proverb", "word": "proverb", "phonetic": "/ˈprɑːvɜːrb/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "谚语，格言" }
    ]
  },
  {
    "id": "approximately", "word": "approximately", "phonetic": "/əˈprɒksɪmətli/", "unit": 20,
    "senses": [
      { "pos": "adv.", "zh": "近似地，大约" }
    ]
  },
  {
    "id": "enable", "word": "enable", "phonetic": "/ɪˈneɪbl/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "使能够，使可能" }
    ]
  },
  {
    "id": "progress", "word": "progress", "phonetic": "n. /ˈprəʊɡres/；v. /prəˈɡres/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "进展，进步；前进" },
      { "pos": "v.", "zh": "进展，进步" }
    ]
  },
  {
    "id": "architecture", "word": "architecture", "phonetic": "/ˈɑːkɪtektʃə/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "建筑学；建筑式样" }
    ]
  },
  {
    "id": "over", "word": "over", "phonetic": "/ˈəʊvə/", "unit": 20,
    "senses": [
      { "pos": "prep.", "zh": "在…上方；超过；在…期间；遍及" },
      { "pos": "adv.", "zh": "结束；翻转" }
    ]
  },
  {
    "id": "backward", "word": "backward", "phonetic": "/ˈbækwəd/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "向后的；落后的" },
      { "pos": "adv.", "zh": "向后；倒着" }
    ]
  },
  {
    "id": "administer", "word": "administer", "phonetic": "/ədˈmɪnɪstər/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "管理；执行；给予（药物）" }
    ]
  },
  {
    "id": "nearby", "word": "nearby", "phonetic": "/ˈnɪəbaɪ/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "附近的" },
      { "pos": "adv.", "zh": "在附近" }
    ]
  },
  {
    "id": "confidence", "word": "confidence", "phonetic": "/ˈkɒnfɪdəns/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "信心，自信；信任" }
    ]
  },
  {
    "id": "export", "word": "export", "phonetic": "v. /ɪkˈspɔːt/；n. /ˈekspɔːt/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "输出，出口；运走" },
      { "pos": "n.", "zh": "输出，出口" }
    ]
  },
  {
    "id": "imitate", "word": "imitate", "phonetic": "/ˈɪmɪteɪt/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "模仿，仿效；仿制" }
    ]
  },
  {
    "id": "promote", "word": "promote", "phonetic": "/prəˈməʊt/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "促进；提升；促销，推广" }
    ]
  },
  {
    "id": "expand", "word": "expand", "phonetic": "/ɪksˈpænd/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "扩大；使膨胀" }
    ]
  },
  {
    "id": "task", "word": "task", "phonetic": "/tɑːsk/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "任务，工作，作业" }
    ]
  },
  {
    "id": "pan", "word": "pan", "phonetic": "/pæn/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "平底锅，盘子" }
    ]
  },
  {
    "id": "immune", "word": "immune", "phonetic": "/ɪˈmjuːn/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "免疫的；不受影响的" }
    ]
  },
  {
    "id": "approval", "word": "approval", "phonetic": "/əˈpruːvəl/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "赞成，同意；批准" }
    ]
  },
  {
    "id": "body", "word": "body", "phonetic": "/ˈbɒdi/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "身体；主体；尸体" }
    ]
  },
  {
    "id": "flat", "word": "flat", "phonetic": "/flæt/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "平的，扁平的" },
      { "pos": "n.", "zh": "一套房间；单元住宅" }
    ]
  },
  {
    "id": "rage", "word": "rage", "phonetic": "/reɪdʒ/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "（一阵）狂怒，盛怒" }
    ]
  },
  {
    "id": "paddy", "word": "paddy", "phonetic": "/ˈpædi/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "稻田，水田" }
    ]
  },
  {
    "id": "stove", "word": "stove", "phonetic": "/stəʊv/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "炉，火炉，电炉" }
    ]
  },
  {
    "id": "obedient", "word": "obedient", "phonetic": "/əˈbiːdiənt/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "服从的，听话的" }
    ]
  },
  {
    "id": "bucket", "word": "bucket", "phonetic": "/ˈbʌkɪt/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "水桶；吊桶；铲斗" }
    ]
  },
  {
    "id": "prescription", "word": "prescription", "phonetic": "/prɪˈskrɪpʃn/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "处方，药方；处方药" }
    ]
  },
  {
    "id": "resistance", "word": "resistance", "phonetic": "/rɪˈzɪstəns/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "抵抗，抵制；抵抗力" }
    ]
  },
  {
    "id": "simplicity", "word": "simplicity", "phonetic": "/sɪmˈplɪsɪti/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "简单，简易；朴素" }
    ]
  },
  {
    "id": "polish", "word": "polish", "phonetic": "/ˈpɒlɪʃ/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "擦亮，磨光；润色" },
      { "pos": "n.", "zh": "上光剂" }
    ]
  },
  {
    "id": "bag", "word": "bag", "phonetic": "/bæɡ/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "袋，包，钱包，背包" }
    ]
  },
  {
    "id": "digital", "word": "digital", "phonetic": "/ˈdɪdʒɪtl/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "数字的，数码的" }
    ]
  },
  {
    "id": "grass", "word": "grass", "phonetic": "/ɡrɑːs/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "草；牧草；草地" }
    ]
  },
  {
    "id": "fluctuate", "word": "fluctuate", "phonetic": "/ˈflʌktʃueɪt/", "unit": 20,
    "senses": [
      { "pos": "v.", "zh": "波动，起伏不定" }
    ]
  },
  {
    "id": "revolutionary", "word": "revolutionary", "phonetic": "/ˌrevəˈluːʃənəri/", "unit": 20,
    "senses": [
      { "pos": "adj.", "zh": "革命的" },
      { "pos": "n.", "zh": "革命者" }
    ]
  },
  {
    "id": "victory", "word": "victory", "phonetic": "/ˈvɪktəri/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "胜利，战胜" }
    ]
  },
  {
    "id": "cabbage", "word": "cabbage", "phonetic": "/ˈkæbɪdʒ/", "unit": 20,
    "senses": [
      { "pos": "n.", "zh": "洋白菜，卷心菜" }
    ]
  }
];
