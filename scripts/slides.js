const slides = [
  {
    archive: "COVER",
    chapter: "序章",
    title: "人类最后一次看见自然",
    displayTitle: "人类最后一次<br>看见自然",
    subtitle: "当自然成为影像，我们才学会认真观看",
    body: ["一次关于自然、生命、社会与地球的审美实践"],
    tags: ["自然", "审美", "未来档案馆", "守护"],
    visual: "cover",
    cue: "Future Nature Archive",
    nameLine: true,
    notes: "我的作品叫《人类最后一次看见自然》。它不是单纯想象世界末日，而是借一个未来自然档案馆，反问今天的我们：如果自然正在从日常生活退到影像和数据库里，我们还来得及重新学会观看吗？"
  },
  {
    archive: "INDEX",
    chapter: "目录",
    layout: "toc-slide",
    title: "内容概览",
    body: [
      "<b>序章</b> 欢迎来到未来自然档案馆 <em>01-06</em>",
      "<b>第一章</b> 自然曾经是日常 <em>07-11</em>",
      "<b>第二章</b> 失去不是感觉，是证据 <em>12-19</em>",
      "<b>第三章</b> 自然成为档案 <em>20-26</em>",
      "<b>第四章</b> 重新学会观看 <em>27-30</em>",
      "<b>尾声</b> 不要等自然只剩档案 <em>31-32</em>"
    ],
    tags: ["序章", "第一章", "第二章", "第三章", "第四章", "尾声"],
    visual: "toc",
    cue: "Table of Contents",
    notes: "这版内容把原来的情绪线补上了真实依据：从日常自然，到城市化、物种下降、灭绝风险，再到真实存在的自然数据库和声音档案，最后回到行动。"
  },
  {
    archive: "ENTRANCE",
    chapter: "序章",
    title: "欢迎来到未来自然档案馆",
    body: ["这里收藏的不是珍贵文物，", "而是人类曾经习以为常的东西：", "一片叶子，一阵风，一条河流，一次日落。"],
    tags: ["档案", "未来", "自然", "记忆"],
    visual: "entrance",
    cue: "Museum Entrance",
    notes: "我把整个网页设计成一个“未来自然档案馆”。这个设定的反差在于：最普通的自然，到了未来却变成了必须被编号、保存和解释的展品。"
  },
  {
    archive: "QUESTION",
    chapter: "序章",
    title: "如果自然只剩下影像",
    body: ["如果森林只能在屏幕里被看见，", "如果鸟鸣只能在数据库里被播放，", "如果日落只能由 AI 重新生成，", "我们还会觉得它美吗？"],
    tags: ["影像", "数据", "失去", "追问"],
    visual: "fragments",
    cue: "Image / Data / Memory",
    notes: "这一页提出作品的核心问题：当自然从真实生活变成影像和数据，人类对自然之美的感受会发生什么变化？"
  },
  {
    archive: "THESIS",
    chapter: "序章",
    title: "这不是末日幻想，而是观看实验",
    displayTitle: "这不是末日幻想，<br>而是观看实验",
    body: ["这份作品的立意很明确：", "当自然从生活现场退到屏幕、数据库和博物馆，", "审美就不能只负责“好看”。", "<strong>它必须提醒我们：真实的生命系统不可被替代。</strong>"],
    tags: ["立意", "观看", "证据", "不可替代"],
    visual: "thesis",
    cue: "Position",
    notes: "这里把立意说清楚：作品不是为了制造悲观，而是用“最后一次看见”制造一种观看压力，让观众意识到自然不是素材库，而是真实的生命条件。"
  },
  {
    archive: "AESTHETICS",
    chapter: "序章",
    title: "审美，不只是欣赏美",
    displayTitle: "审美，<br>不只是欣赏美",
    body: ["审美不是把自然当成漂亮的风景。", "它让我们意识到：", "自然不是生活的背景，", "而是生命能够存在的条件。", "<strong>看见美，是守护自然的开始。</strong>"],
    tags: ["审美", "生命", "自然", "守护"],
    visual: "mantra",
    cue: "Aesthetic Position",
    notes: "这个作品的核心不是“做漂亮自然图”，而是把美感变成一种伦理提醒。能被感受到的美，才有可能被人真正珍惜。"
  },
  {
    archive: "CHAPTER 01",
    chapter: "第一章",
    layout: "chapter-slide chapter-soft",
    title: "第一章：自然曾经是日常",
    displayTitle: "第一章：自然曾经<br>是日常",
    body: ["在很长一段时间里，", "自然不是远方的景点，", "而是人类每天生活的一部分。"],
    tags: ["日常", "自然观察", "生活", "回望"],
    visual: "chapterNotebook",
    cue: "Chapter One",
    notes: "第一章先回到日常。只有先说明自然曾经如何贴近生活，后面“失去自然”才会有重量。"
  },
  {
    archive: "LEAF",
    chapter: "第一章",
    title: "一片叶子，曾经只是路边的风景",
    body: ["它在春天发芽，", "在夏天舒展，", "在秋天变黄，", "在冬天回到土地。", "一片叶子的美，是生命循环的美。"],
    tags: ["叶子", "季节", "循环", "生命"],
    visual: "leaf",
    cue: "Observation 001",
    notes: "我用一片叶子作为自然的最小单位。它普通到经常被忽略，但它包含季节、土壤、光照和时间。"
  },
  {
    archive: "WIND",
    chapter: "第一章",
    title: "一阵风，让世界有了呼吸",
    body: ["风看不见，", "却能让树叶摇动，", "让水面起伏，", "让人感到季节的变化。", "自然的美，有时来自看不见的流动。"],
    tags: ["风", "流动", "呼吸", "感知"],
    visual: "wind",
    layout: "flipped",
    cue: "Invisible Movement",
    notes: "这页讲的是感知之美。有些自然之美不是物体，而是风、气味、湿度、声音这些难以被完整保存的东西。"
  },
  {
    archive: "RIVER",
    chapter: "第一章",
    title: "一条河流，连接土地与生命",
    body: ["河流不是单独的水。", "它连接山川、植物、动物、村庄和城市。", "水的美，不只在清澈，", "也在它让万物得以生长。"],
    tags: ["河流", "连接", "生长", "生命系统"],
    visual: "river",
    cue: "Living System",
    notes: "河流之美不是视觉上的清澈而已。它把自然从单个景物扩展成系统：水、土地、动物、人类共同被连接。"
  },
  {
    archive: "SUNSET",
    chapter: "第一章",
    title: "一次日落，让人意识到时间",
    body: ["日落每天发生，", "却从不完全相同。", "它提醒人类：", "美不一定永恒，", "但正因为短暂，才值得观看。"],
    tags: ["日落", "时间", "短暂", "珍惜"],
    visual: "sunset",
    layout: "flipped",
    cue: "Time / Light",
    notes: "日落把自然之美和时间联系起来。很多自然之美无法暂停，所以审美也意味着珍惜还在发生的事物。"
  },
  {
    archive: "CHAPTER 02",
    chapter: "第二章",
    layout: "chapter-slide chapter-gray",
    title: "第二章：失去不是感觉，是证据",
    displayTitle: "第二章：失去不是<br>感觉，是证据",
    body: ["自然并不是突然消失的。", "它先从日常路径中退后，", "再从生态系统中变少。"],
    tags: ["城市", "数据", "物种", "危机"],
    visual: "crack",
    cue: "Chapter Two",
    notes: "第二章把情绪落到证据上：自然的退场不是主观感受，而可以从城市化、野生动物种群下降、灭绝风险和声音遮蔽中看到。"
  },
  {
    archive: "URBAN",
    chapter: "第二章",
    title: "自然先从日常路线中被挤出",
    body: ["UN DESA 的城市化数据提醒我们：", "1950 年，全球约三分之一人口生活在城市地区。", "2018 年，这一比例已超过一半。", "到 2050 年，预计约 68% 的人口会生活在城市地区。"],
    tags: ["UN DESA", "城市化", "生活路径", "2050"],
    visual: "urban-trend",
    cue: "Urbanization Evidence",
    notes: "这里不是反对城市，而是说明生活空间的变化会改变人与自然相遇的频率。自然变远，往往不是因为它完全消失，而是因为它不再出现在我们的日常路径里。"
  },
  {
    archive: "LPI",
    chapter: "第二章",
    title: "失去自然，不是一种感觉",
    body: ["WWF / ZSL 的 Living Planet Index 跟踪约 35,000 个脊椎动物种群。", "1970-2020 年，受监测野生动物种群平均规模下降 73%。", "这不是风景变少的图，", "而是生态系统韧性变弱的证据。"],
    tags: ["WWF", "ZSL", "73%", "1970-2020"],
    visual: "living-index",
    layout: "flipped",
    cue: "Living Planet Index",
    notes: "这一页是第二章最重要的数据锚点。73% 不是说所有动物个体都减少 73%，而是受监测野生动物种群平均规模的下降。"
  },
  {
    archive: "IPBES",
    chapter: "第二章",
    title: "一百万种生命，可能不再有下一页",
    body: ["IPBES 全球评估指出：", "约 100 万种动物和植物面临灭绝风险。", "主要驱动因素包括土地/海洋利用变化、过度利用、气候变化、污染与外来入侵物种。", "未来档案馆收藏的，可能正是今天还活着的生命。"],
    tags: ["IPBES", "灭绝风险", "驱动因素", "生命"],
    visual: "extinction-risk",
    cue: "Extinction Risk",
    notes: "这页把作品设定和现实生态危机连接起来。未来自然档案馆不是凭空想象，它对应的是现实中已经发生的生物多样性风险。"
  },
  {
    archive: "CITY",
    chapter: "第二章",
    title: "城市越来越快，自然越来越慢",
    body: ["我们建造更高的楼，", "更宽的路，", "更亮的屏幕。", "但风变得遥远，", "鸟鸣变得稀少，", "人也越来越少停下来观看。"],
    tags: ["城市", "速度", "忽略", "距离"],
    visual: "city",
    cue: "City / Speed",
    notes: "城市不是问题本身，问题是当生活只追求速度和效率时，人会逐渐失去和自然相处的能力。"
  },
  {
    archive: "SCREEN",
    chapter: "第二章",
    title: "屏幕替代了天空",
    body: ["人类拥有越来越高清的影像，", "却越来越少抬头看真实的云。", "我们保存了自然的图片，", "却失去了与自然相遇的时间。"],
    tags: ["屏幕", "影像", "替代", "真实"],
    visual: "screen",
    layout: "flipped",
    cue: "Screen / Sky",
    notes: "屏幕不是原罪。问题是当影像越来越丰富，真实接触却越来越稀少时，自然会被误认为只是一个可替换的图像主题。"
  },
  {
    archive: "RESOURCE",
    chapter: "第二章",
    title: "当自然只被看作资源",
    body: ["森林变成木材，", "河流变成水源，", "土地变成面积，", "动物变成数据。", "当自然只剩下用途，美也会被慢慢遗忘。"],
    tags: ["资源", "功能", "数据", "遗忘"],
    visual: "resource",
    cue: "Use Value",
    notes: "这一页不是反对利用自然，而是提醒：如果只用功能价值理解自然，人就会忘记自然本身也是生命共同体。"
  },
  {
    archive: "SOUND",
    chapter: "第二章",
    title: "有些消失，是从安静开始的",
    body: ["NPS 指出，噪声会影响游客、野生动物和整个生态系统。", "研究发现，超过 60% 的保护地暴露在噪声中，", "这些噪声会遮蔽一半以上本该听见的自然声音。", "世界不是突然失去自然，而是先失去那些细小的声音。"],
    tags: ["NPS", "声音", "噪声", "生态"],
    visual: "sound",
    layout: "flipped",
    cue: "Vanishing Sound",
    notes: "这一页补强了“声音消失”的真实依据。自然不只是图像，声景也是生态的一部分。鸟鸣、虫声、溪水声的减少，会改变人和动物的感知环境。"
  },
  {
    archive: "CHAPTER 03",
    chapter: "第三章",
    layout: "chapter-slide chapter-archive",
    title: "第三章：自然成为档案",
    displayTitle: "第三章：自然<br>成为档案",
    body: ["当自然从生活中消失，", "人类开始用档案保存它。", "叶子、蝴蝶、河流、日落，", "都变成了可以查询的资料。"],
    tags: ["档案柜", "标本", "数据", "复原"],
    visual: "cabinet",
    cue: "Chapter Three",
    notes: "第三章进入未来自然档案馆的核心：当自然越来越稀缺，人类会把它变成标本、音频、影像、坐标和数据库。"
  },
  {
    archive: "REAL ARCHIVES",
    chapter: "第三章",
    title: "自然档案，已经真实存在",
    body: ["GBIF 提供全球开放的物种出现记录。", "康奈尔 Macaulay Library 从 1929 年开始保存野生动物照片、声音与视频。", "NPS 也把国家公园声景作为需要保护的资源。", "档案不是终点，而是让失去变得可见。"],
    tags: ["GBIF", "Macaulay Library", "NPS", "开放数据"],
    visual: "archive-systems",
    cue: "Existing Archives",
    notes: "这一页说明未来自然档案馆并不是空想：现实里已经有很多机构在保存物种分布、声音、照片和生态证据。作品只是把这些现实系统转译成一个可感知的展览场景。"
  },
  {
    archive: "ARCHIVE 001",
    chapter: "第三章",
    title: "档案 001：飞虫",
    displayTitle: "档案 001：<br>飞虫",
    body: ["名称：飞虫", "保存形式：3D Gaussian Splat 标本", "说明：曾在花丛、窗边与潮湿空气中飞行。", "备注：它微小到常被忽略，却同样属于自然生命的证据。"],
    tags: ["飞虫", "3D 标本", "可旋转查看", "微小生命"],
    visual: "fly-splat",
    cue: "3D Specimen",
    notes: "这一页把档案 001 设计成可旋转查看的飞虫 3D 标本。它不再只是被拍下的图像，而是一个可以被近距离观看的数字生命证据。"
  },
  {
    archive: "ARCHIVE 002",
    chapter: "第三章",
    title: "档案 002：蝴蝶",
    displayTitle: "档案 002：<br>蝴蝶",
    body: ["名称：蝴蝶", "保存形式：3D Gaussian Splat 标本", "说明：曾在花丛、草地与林缘间飞行。", "备注：它不是装饰图案，而是一种真实、轻盈、不可替代的生命。"],
    tags: ["蝴蝶", "3D 标本", "可旋转查看", "脆弱生命"],
    visual: "butterfly-splat",
    layout: "flipped",
    cue: "3D Specimen",
    notes: "这一页把档案 002 设计成可旋转查看的蝴蝶 3D 标本。蝴蝶的意义不只是漂亮，而是提醒观众：有些生命很轻、很小，却不能被轻易失去。"
  },
  {
    archive: "ARCHIVE 003",
    chapter: "第三章",
    title: "档案 003：河流",
    body: ["名称：河流", "保存形式：影像与水样", "说明：曾连接山川、土地、城市与生命。", "备注：它不是风景线，而是生命线。"],
    tags: ["河流", "水样", "生命线", "连接"],
    visual: "water",
    cue: "Water Sample",
    notes: "河流从生活中的自然景观变成了样本。这个转换本身就能让人感受到失去的重量。"
  },
  {
    archive: "AI RESTORE",
    chapter: "第三章",
    title: "AI 可以生成森林，却不能制造森林",
    displayTitle: "AI 可以生成森林，<br>却不能制造森林",
    body: ["技术可以复原一片森林的影像，", "可以模拟鸟鸣、风声和日落。", "但影像不会呼吸，", "数据不会生长，", "模拟不能代替真实生命。"],
    tags: ["AI", "复原", "影像", "真实"],
    visual: "ai",
    cue: "Simulation / Life",
    notes: "这一页是技术边界。AI 可以帮助人们重新看见自然，但不能代替自然系统本身。"
  },
  {
    archive: "BOUNDARY",
    chapter: "第三章",
    title: "真正不能被生成的，是关系",
    body: ["森林不是一张绿色图片。", "它是土壤、真菌、昆虫、鸟类、水循环、时间和扰动共同形成的关系网。", "AI 可以生成外观，", "但不能生成一个会自我维持的生态系统。"],
    tags: ["生态关系", "土壤", "水循环", "AI 边界"],
    visual: "ecology-boundary",
    cue: "What Cannot Be Simulated",
    notes: "这里进一步补强 AI 页的立意：自然的不可替代性不只在于“真实”，更在于它是复杂关系。自然不是图像，而是关系网络。"
  },
  {
    archive: "CHAPTER 04",
    chapter: "第四章",
    layout: "chapter-slide chapter-watch",
    title: "第四章：重新学会观看",
    displayTitle: "第四章：重新<br>学会观看",
    body: ["当自然变得稀少，", "观看才变得认真。", "但真正的问题是：", "我们能不能在失去之前，就学会珍惜？"],
    tags: ["观看", "珍惜", "审美", "守护"],
    visual: "observer",
    cue: "Chapter Four",
    notes: "第四章开始收束：不要等自然消失后才觉得它珍贵。审美真正的意义，是让我们在还拥有的时候就开始珍惜。"
  },
  {
    archive: "ACTION LOOP",
    chapter: "第四章",
    title: "观看，要回到行动",
    body: ["看见一片叶子，不止是拍照。", "它可以变成一次记录、一次辨认、一次理解、一次保护。", "真正的自然档案馆不应该只收藏失去，", "也应该帮助我们把自然重新带回生活。"],
    tags: ["观察", "记录", "理解", "保护"],
    visual: "action-loop",
    cue: "Observe / Record / Protect",
    notes: "这一页把作品从悲观叙事拉回行动：审美不是停在感动，而是从看见出发，走向记录、理解和保护。"
  },
  {
    archive: "FOREST",
    chapter: "第四章",
    title: "最后一次看见森林",
    body: ["如果这是人类最后一次看见森林，", "我们会不会记住风穿过树叶的声音？", "会不会终于明白：", "森林不是背景，", "而是无数生命共同呼吸的地方。"],
    tags: ["森林", "呼吸", "共同生命", "记住"],
    visual: "forest",
    cue: "Last Forest",
    notes: "这一页把观众带入“最后一次”的情绪。森林不只是漂亮的绿色，而是生命共同呼吸的空间。"
  },
  {
    archive: "BUTTERFLY",
    chapter: "第四章",
    title: "最后一次看见蝴蝶",
    body: ["一只蝴蝶的美，", "不只在翅膀的颜色。", "它提醒我们：", "世界上有些生命很轻，", "却不能被轻易失去。"],
    tags: ["蝴蝶", "脆弱", "生命", "轻盈"],
    visual: "butterfly",
    layout: "flipped",
    cue: "Fragile Life",
    notes: "蝴蝶这一页表达脆弱之美。小生命不是装饰，它们让世界变得丰富，也让生态关系更加完整。"
  },
  {
    archive: "VIDEO",
    chapter: "尾声",
    title: "AI 视觉短片：《人类最后一次看见自然》",
    displayTitle: "AI 视觉短片：<br>《人类最后一次<br>看见自然》",
    body: ["这段短片是整个网页长卷的视觉总结：", "从自然的日常，", "到自然的消失，", "再到人类重新学会观看。"],
    tags: ["Image2+Kling3.0", "34 秒", "视觉总结", "视频展示"],
    visual: "video",
    cue: "Visual Summary",
    notes: "接下来这段短片，是这个网页作品的视觉总结。它把前面的故事压缩成一次 30-45 秒的影像旅程。"
  },
  {
    archive: "ENDING",
    chapter: "尾声",
    title: "看见美，是守护世界的开始",
    displayTitle: "看见美，是守护<br>世界的开始",
    body: ["自然之美不是世界的装饰，", "而是生命存在的证明。", "当我们看见一片叶子，", "也看见了季节、土地、水、空气和时间。", "当我们真正看见自然，才会意识到：守护自然，其实也是守护人类自己。"],
    tags: ["结尾", "守护", "地球", "生命"],
    visual: "closing",
    cue: "Do Not Wait",
    nameLine: true,
    notes: "最后我想表达的是：审美不是远离现实，而是让我们重新看见现实中值得珍惜的东西。自然不是背景，也不是资源仓库。看见自然之美，其实是开始理解生命、地球和人类自身的关系。"
  }
].map((slide, index) => ({
  ...slide,
  no: String(index + 1).padStart(2, "0")
}));
