/* ============================================================
   词境远征 · 内容库
   - 8 个区域 / 写作题库 / 翻译题库 / 模板 / 短语库
   ============================================================ */

window.ZONES = [
  {
    id: 1, name: '晨曦营地', en: 'DAWN CAMP', monster: 'slime',
    color: '#ffce5c', glow: 'rgba(255,206,92,.18)', tier: 1,
    desc: '词境的最外围。篝火还没熄灭，第一只词灵正在雾里醒来。适合热身，也适合把丢掉的信心捡回来。',
    bossName: '黏液史莱姆王',
    stageNames: ['断句初醒', '疾风试炼', '字母裂隙', '回声之耳', '混战前夜', '史莱姆王']
  },
  {
    id: 2, name: '霓虹街市', en: 'NEON BAZAAR', monster: 'bat',
    color: '#ff8ac2', glow: 'rgba(255,138,194,.18)', tier: 1,
    desc: '招牌闪烁，叫卖声混着电流声。这里的词灵靠“快速反应”捕食，慢半拍就会被它绕到身后。',
    bossName: '霓虹蝠王',
    stageNames: ['灯牌之下', '秒选巷口', '拼写摊位', '电流耳语', '夜市追逐', '霓虹蝠王']
  },
  {
    id: 3, name: '回声书塔', en: 'ECHO TOWER', monster: 'book',
    color: '#a78bfa', glow: 'rgba(167,139,250,.2)', tier: 2,
    desc: '一座会自己翻页的高塔。每一层都藏着一个被遗忘的释义，读书声从墙缝里渗出来。',
    bossName: '禁书吞噬者',
    stageNames: ['扉页守卫', '速读回廊', '缺字之页', '朗读密室', '错义迷宫', '禁书吞噬者']
  },
  {
    id: 4, name: '齿轮工坊', en: 'GEARWORKS', monster: 'golem',
    color: '#ffb020', glow: 'rgba(255,176,32,.18)', tier: 2,
    desc: '巨大的齿轮把单词压成零件，再重新组装。这里考的不是蛮力，而是你对词义结构的熟悉程度。',
    bossName: '零号机偶',
    stageNames: ['启动车间', '传动带', '零件拼装', '机械听觉', '过载测试', '零号机偶']
  },
  {
    id: 5, name: '雾语沼泽', en: 'MIST MARSH', monster: 'ghost',
    color: '#4ee1c1', glow: 'rgba(78,225,193,.18)', tier: 2,
    desc: '雾里有人低声念词，走近却什么都没有。这里的词灵最擅长把“好像认识”伪装成“真的认识”。',
    bossName: '沼泽低语者',
    stageNames: ['雾中来客', '低语小径', '拼写泥潭', '听风辨词', '真假之雾', '沼泽低语者']
  },
  {
    id: 6, name: '星辉剧场', en: 'STAR THEATER', monster: 'mask',
    color: '#ff6b9d', glow: 'rgba(255,107,157,.2)', tier: 3,
    desc: '舞台上的灯从未熄灭，观众席却空无一人。面具轮流登场，每一张脸都对应一个更深的词义。',
    bossName: '无面主演',
    stageNames: ['开场铃', '独白时刻', '台词提词', '幕后听音', '即兴演出', '无面主演']
  },
  {
    id: 7, name: '风暴海港', en: 'STORM HARBOR', monster: 'serpent',
    color: '#5aa9ff', glow: 'rgba(90,169,255,.2)', tier: 3,
    desc: '浪把船推上天空，闪电在桅杆间穿行。这里的词又长又急，像是在风里喊出来的。',
    bossName: '风暴海蛇',
    stageNames: ['起锚', '逆风航线', '断裂桅杆', '海雾回声', '暴风眼', '风暴海蛇']
  },
  {
    id: 8, name: '终焉王座', en: 'FINAL THRONE', monster: 'king',
    color: '#ff6b6b', glow: 'rgba(255,107,107,.22)', tier: 3,
    desc: '词境的尽头。王座由无数未记住的词堆成，词王坐在上面，等着你把这趟远征走完。',
    bossName: '词王 · 终焉',
    stageNames: ['王座前厅', '无声审判', '最后的拼写', '万词回响', '终局连击', '词王 · 终焉']
  }
];

window.WRITING_PROMPTS = [
  {
    id: 'w01', theme: '校园', title: '学业与社团，怎么选', en: 'Study or Clubs?',
    cn: '假设你是校学生会学习部部长，受英语社团邀请，就“大学生如何平衡学业与社团活动”写一篇短文，向新同学介绍你的看法。',
    task: 'Write an essay on how college students can balance academic study and club activities. You should write at least 120 words but no more than 180 words.',
    minutes: 30, keywords: ['balance', 'priority', 'schedule', 'club', 'academic'],
    points: ['说明平衡学业与社团的重要性', '给出两到三条具体建议', '总结：规划与自律让两者互相成就'],
    phrases: [
      {en:'strike a balance between ... and ...', cn:'在……与……之间取得平衡'},
      {en:'put ... first', cn:'把……放在首位'},
      {en:'a realistic weekly schedule', cn:'切实可行的周计划'},
      {en:'learn to say no', cn:'学会拒绝'},
      {en:'contribute meaningfully', cn:'做出有意义的贡献'},
      {en:'a well-rounded person', cn:'全面发展的人'}
    ],
    model: `College life is more than classrooms and exams; it is also a time to explore interests and make friends. However, joining too many clubs can leave students exhausted and distracted. The key is to strike a balance between academic study and extracurricular activities.

First, set clear priorities. Study should come first, because academic performance shapes future opportunities. Second, make a realistic weekly schedule that reserves fixed hours for classes, review, and club meetings. Third, learn to say no. It is better to focus on one or two clubs where you can contribute meaningfully than to spread yourself too thin.

In short, clubs enrich college life, but they should not crowd out learning. With good planning and self-discipline, students can enjoy both worlds and grow into well-rounded individuals.`,
    modelCn: `大学生活不只是教室和考试，也是探索兴趣、结交朋友的时光。然而，参加过多社团会让人疲惫、分心，关键在于平衡学业与课外活动。

首先，明确优先级，学业应放在首位，因为它影响未来的机会。其次，制定切实可行的周计划，为上课、复习和社团会议留出固定时间。第三，学会拒绝。专注于一两个能真正贡献力量的社团，比把自己摊得太薄更好。

总之，社团能丰富大学生活，但不该挤占学习。有了良好的规划和自律，学生可以两者兼得，成长为全面发展的人。`
  },
  {
    id: 'w02', theme: '校园', title: '大学生该不该做兼职', en: 'Part-time Jobs',
    cn: '越来越多的学生利用课余时间做兼职。有人支持，有人反对。请你就此写一篇短文，说明兼职的利与弊，并给出你的建议。',
    task: 'Write an essay on the advantages and disadvantages of part-time jobs for college students, and give your advice. You should write at least 120 words but no more than 180 words.',
    minutes: 30, keywords: ['part-time job', 'experience', 'income', 'time', 'study'],
    points: ['描述大学生兼职现象', '分析利（收入、经验、独立）与弊（占用时间、影响学业）', '给出建议：学业优先、控制时长'],
    phrases: [
      {en:'take part-time jobs', cn:'做兼职'},
      {en:'gain practical experience', cn:'获得实践经验'},
      {en:'become more independent', cn:'变得更加独立'},
      {en:'take up too much time', cn:'占用太多时间'},
      {en:'concentrate on one\'s studies', cn:'专心学习'},
      {en:'long-term development', cn:'长期发展'}
    ],
    model: `More and more college students are taking part-time jobs in their spare time. While some people welcome this trend, others worry that it may do harm to students' studies.

Part-time work has obvious benefits. It helps students earn extra income, gain practical experience, and become more independent. By dealing with customers and colleagues, they also learn how to communicate and solve problems. However, a part-time job can take up too much time and energy. Some students become so tired that they cannot concentrate on their classes, and a few may even be exploited by dishonest employers.

In my view, a part-time job is worthwhile if it is carefully chosen and properly managed. Students should put study first, limit working hours, and make sure that the job helps rather than hurts their long-term development.`,
    modelCn: `越来越多的大学生利用课余时间做兼职。有人欢迎这一趋势，也有人担心它会影响学业。

兼职有明显的好处：能赚取额外收入、积累实践经验、变得更加独立；在与顾客和同事打交道的过程中，还能学会沟通和解决问题。但兼职也可能占用太多时间和精力，有些学生累得无法专心上课，甚至可能被不诚实的雇主剥削。

在我看来，只要选择谨慎、安排得当，兼职是值得的。学生应以学业为重，控制工作时长，确保兼职有助于而不是损害自己的长期发展。`
  },
  {
    id: 'w03', theme: '校园', title: '线上学习能取代课堂吗', en: 'Online vs Classroom',
    cn: '在线学习已成为大学教育的重要组成部分。有人认为它会取代传统课堂，也有人不同意。请写一篇短文表达你的观点。',
    task: 'Write an essay on whether online learning can replace traditional classrooms. You should write at least 120 words but no more than 180 words.',
    minutes: 30, keywords: ['online learning', 'classroom', 'flexible', 'interaction', 'self-discipline'],
    points: ['说明线上学习的优势', '指出线上学习的不足', '结论：线上线下结合更合理'],
    phrases: [
      {en:'have access to a wide range of resources', cn:'获得丰富的资源'},
      {en:'require strong self-discipline', cn:'需要很强的自律'},
      {en:'be easily distracted', cn:'容易分心'},
      {en:'respond immediately', cn:'立即回应'},
      {en:'a sense of belonging', cn:'归属感'},
      {en:'a combination of ... and ...', cn:'……与……的结合'}
    ],
    model: `Online learning has developed rapidly in recent years, especially after the pandemic. It allows students to attend classes anytime and anywhere, and gives them access to a wide range of resources. However, I do not think it can completely replace traditional classrooms.

Online courses are convenient and flexible, but they require strong self-discipline. Without face-to-face supervision, students may be easily distracted by games or social media. In a real classroom, teachers can respond to students' questions immediately and encourage discussion, which is important for deep learning. Moreover, studying with classmates creates a sense of belonging and helps students develop teamwork skills.

Therefore, the best model is probably a combination of online and offline learning. We should use technology to support education rather than replace the human connection that makes learning meaningful.`,
    modelCn: `近年来，在线学习发展迅速，尤其在疫情之后。它让学生可以随时随地听课，也能获得丰富的资源。但我认为，它无法完全取代传统课堂。

线上课程方便灵活，却需要很强的自律。没有面对面的监督，学生容易被游戏或社交媒体分心。而在真实课堂里，老师能立即回应学生的问题、鼓励讨论，这对深度学习很重要。此外，和同学一起学习能带来归属感，也有助于培养团队合作能力。

因此，最好的模式可能是线上与线下相结合。我们应该用技术辅助教育，而不是取代那些让学习真正有意义的人际连接。`
  },
  {
    id: 'w04', theme: '科技', title: '手机让人更孤独吗', en: 'Phones and Loneliness',
    cn: '如今人们的联系比以往任何时候都方便，但很多人却觉得更孤独。有人把原因归咎于智能手机。请写一篇短文，谈谈你的看法。',
    task: 'Write an essay on whether smartphones make people lonelier. You should write at least 120 words but no more than 180 words.',
    minutes: 30, keywords: ['smartphone', 'loneliness', 'social media', 'screen time', 'face to face'],
    points: ['承认手机带来的便利', '分析手机可能导致孤独的原因', '提出建议：控制屏幕时间、增加真实交流'],
    phrases: [
      {en:'reach friends at the touch of a button', cn:'一键联系朋友'},
      {en:'scroll through social media', cn:'刷社交媒体'},
      {en:'compare one\'s life with ...', cn:'把自己的生活与……比较'},
      {en:'shallow conversation', cn:'浅层交流'},
      {en:'set limits on screen time', cn:'限制屏幕时间'},
      {en:'connect us rather than isolate us', cn:'连接而非隔离我们'}
    ],
    model: `Smartphones have changed the way we communicate. With a single tap, we can reach friends on the other side of the world. However, many people today complain that they feel lonelier than before, and some blame this on smartphones.

There is some truth in this view. When people spend hours scrolling through social media, they may compare their lives with the perfect images posted by others, which makes them feel inadequate. Online conversations are often shallow, and emojis cannot replace a warm hug or a real conversation. In addition, family members sitting at the same table may ignore each other because everyone is staring at a screen.

Of course, smartphones are not the enemy. The key is to use them wisely. We should set limits on screen time and make a real effort to meet friends face to face. Technology should connect us, not isolate us.`,
    modelCn: `智能手机改变了我们的沟通方式。轻轻一点，就能联系到世界另一端的朋友。但如今很多人却抱怨自己比以前更孤独，有人把原因归咎于手机。

这种说法有一定道理。人们花几个小时刷社交媒体，会把自己的生活和别人发布的完美照片比较，从而感到不足。线上对话往往很浅，表情符号无法替代一个温暖的拥抱或一次真正的交谈。此外，一家人坐在同一张桌子旁，却可能因为各自盯着屏幕而互相忽视。

当然，手机本身不是敌人，关键在于明智地使用。我们应该限制屏幕时间，真正努力去和朋友面对面见面。科技应该连接我们，而不是隔离我们。`
  },
  {
    id: 'w05', theme: '科技', title: 'AI 进课堂：帮手还是拐杖', en: 'AI in Learning',
    cn: '人工智能正走进课堂，越来越多学生用 AI 工具辅助学习。请写一篇短文，谈谈在学习中使用 AI 的好处与风险。',
    task: 'Write an essay on the benefits and risks of using AI tools in learning. You should write at least 120 words but no more than 180 words.',
    minutes: 30, keywords: ['artificial intelligence', 'personalized', 'independent thinking', 'rely on', 'assistant'],
    points: ['说明 AI 在学习中的好处', '指出过度依赖的风险', '结论：AI 是助手，不是替代品'],
    phrases: [
      {en:'provide personalized learning', cn:'提供个性化学习'},
      {en:'give immediate feedback', cn:'给予即时反馈'},
      {en:'weaken independent thinking', cn:'削弱独立思考'},
      {en:'rely too much on ...', cn:'过度依赖……'},
      {en:'academic dishonesty', cn:'学术不诚信'},
      {en:'a substitute for hard work', cn:'努力的替代品'}
    ],
    model: `Artificial intelligence is becoming a common tool in education. It can answer questions, explain difficult concepts, and even grade essays. While AI offers clear benefits, it also raises serious concerns.

On the one hand, AI can provide personalized learning. It can adjust the difficulty of exercises to a student's level and give immediate feedback. For students who are shy or slow, this kind of patient support is valuable. On the other hand, relying too much on AI may weaken independent thinking. If students simply copy answers generated by a machine, they will not develop the ability to analyze and solve problems on their own. There is also the risk of academic dishonesty.

In my opinion, AI should be treated as an assistant, not a substitute for hard work. We should use it to deepen understanding, while keeping our own judgment and curiosity alive.`,
    modelCn: `人工智能正成为教育中的常见工具。它能回答问题、解释难点，甚至批改作文。AI 有显而易见的好处，也带来了严肃的担忧。

一方面，AI 可以提供个性化学习：根据学生水平调整练习难度，并给予即时反馈。对害羞或基础较弱的学生来说，这种耐心的支持很有价值。另一方面，过度依赖 AI 可能削弱独立思考。如果学生只是复制机器生成的答案，就无法培养独立分析和解决问题的能力，还存在学术不诚信的风险。

在我看来，AI 应该被视为助手，而不是努力的替代品。我们应当用它加深理解，同时保持自己的判断力和好奇心。`
  },
  {
    id: 'w06', theme: '科技', title: '假新闻来了，怎么办', en: 'False Information',
    cn: '社交媒体已成为重要的新闻来源，但虚假信息也传播得很快。请写一篇短文，谈谈大学生应如何应对网络上的虚假信息。',
    task: 'Write an essay on how college students can deal with false information online. You should write at least 120 words but no more than 180 words.',
    minutes: 30, keywords: ['false information', 'source', 'critical thinking', 'share', 'responsible'],
    points: ['点明虚假信息的危害', '给出三条具体做法（查来源、读全文、谨慎转发）', '总结：负责任地使用信息'],
    phrases: [
      {en:'spread quickly', cn:'迅速传播'},
      {en:'check the source', cn:'核实来源'},
      {en:'take facts out of context', cn:'断章取义'},
      {en:'judge by a headline', cn:'只看标题就判断'},
      {en:'think critically', cn:'批判性思考'},
      {en:'cause real harm', cn:'造成真实伤害'}
    ],
    model: `Social media has made it easier than ever to get news, but it has also made false information spread faster. A shocking headline can reach millions of people before anyone checks whether it is true. For college students, learning to deal with false information is an essential skill.

First, we should check the source. Reliable news usually comes from professional organizations with clear authorship and evidence. Second, we should read the whole story instead of judging by a headline. Many misleading posts take facts out of context. Third, when we are not sure, we should wait before sharing. Spreading a rumor, even with good intentions, can cause real harm.

In short, a healthy information environment depends on responsible readers. By thinking critically and acting carefully, students can protect themselves and others from the damage of false news.`,
    modelCn: `社交媒体让获取新闻变得前所未有的容易，也让虚假信息传播得更快。一条耸动的标题可能在任何人核实之前就传遍百万人。对大学生来说，学会应对虚假信息是一项必备技能。

首先，要核实来源。可靠新闻通常来自专业机构，有明确的作者和证据。其次，要读完整篇报道，而不是只看标题下判断，许多误导性帖子都断章取义。第三，不确定时先别转发。传播谣言，即使出于好意，也可能造成真实伤害。

总之，健康的信息环境取决于负责任的读者。通过批判性思考和谨慎行动，学生可以保护自己和他人免受假新闻的伤害。`
  },
  {
    id: 'w07', theme: '社会', title: '志愿服务值不值', en: 'Why Volunteer?',
    cn: '有学生认为志愿服务浪费时间，也有人认为它很有价值。请写一篇短文，谈谈志愿服务对大学生的意义。',
    task: 'Write an essay on the benefits of volunteering for college students. You should write at least 120 words but no more than 180 words.',
    minutes: 30, keywords: ['volunteer', 'society', 'responsibility', 'skills', 'community'],
    points: ['提出观点：志愿服务很有价值', '从了解社会、锻炼能力、培养责任感三方面说明', '提醒：不能以志愿活动代替学习'],
    phrases: [
      {en:'take time away from study', cn:'占用学习时间'},
      {en:'understand society', cn:'了解社会'},
      {en:'people from different backgrounds', cn:'来自不同背景的人'},
      {en:'develop practical skills', cn:'培养实践能力'},
      {en:'a sense of responsibility', cn:'责任感'},
      {en:'prepare students for adult life', cn:'让学生为成年生活做准备'}
    ],
    model: `Volunteering is often seen as an extra activity that takes time away from study. However, I believe it is one of the most valuable experiences a college student can have.

First, volunteering helps students understand society. By working in communities, hospitals, or rural schools, they meet people from different backgrounds and learn about problems that textbooks rarely mention. Second, it develops practical skills. Organizing an activity, communicating with strangers, and solving unexpected problems are all abilities that cannot be learned only in a classroom. Third, volunteering builds a sense of responsibility. When students see that their efforts can make someone's life a little better, they become more caring and confident.

Of course, volunteering should not replace study. But when it is well organized, it enriches college life and prepares students for the challenges of adult life.`,
    modelCn: `志愿服务常被视为占用学习时间的额外活动。但我认为，它是大学生能拥有的最有价值的经历之一。

首先，志愿服务帮助学生了解社会。在社区、医院或乡村学校工作，他们会遇到不同背景的人，了解教科书很少提到的问题。其次，它能培养实践能力：组织活动、与陌生人沟通、解决突发问题，这些都不是只在教室里能学会的。第三，志愿服务能培养责任感。当学生看到自己的努力能让别人的生活好一点，他们会更有爱心，也更自信。

当然，志愿服务不应取代学习。但只要组织得当，它就能丰富大学生活，让学生为成年生活的挑战做好准备。`
  },
  {
    id: 'w08', theme: '社会', title: '大城市还是小城市', en: 'Big City or Small Town?',
    cn: '毕业后，有人选择留在大城市工作，有人更愿意回到小城市。请写一篇短文，谈谈年轻人应如何做出选择。',
    task: 'Write an essay on how graduates should choose between working in a big city and a smaller town. You should write at least 120 words but no more than 180 words.',
    minutes: 30, keywords: ['big city', 'small town', 'opportunity', 'cost', 'choice'],
    points: ['说明没有唯一正确答案', '比较大城市与小城市的优势与代价', '建议：根据目标、性格和家庭情况选择'],
    phrases: [
      {en:'face a difficult choice', cn:'面临艰难选择'},
      {en:'job opportunities', cn:'工作机会'},
      {en:'the cost of living', cn:'生活成本'},
      {en:'a slower pace of life', cn:'更慢的生活节奏'},
      {en:'follow the crowd', cn:'随大流'},
      {en:'support the life one wants', cn:'支撑自己想要的生活'}
    ],
    model: `After graduation, many students face a difficult choice: stay in a big city or return to a smaller hometown. There is no single right answer, because each option has its own advantages and costs.

Big cities offer more job opportunities, higher salaries, and a richer cultural life. They attract ambitious young people who want to grow quickly and meet talented peers. However, the cost of living is high, competition is fierce, and many graduates feel exhausted and lonely. Smaller towns, by contrast, offer a slower pace, lower living costs, and closer family ties. Yet career choices may be limited, and some young people worry about missing out on opportunities.

In my view, the decision should be based on one's goals, personality, and family situation. Rather than following the crowd, graduates should ask themselves what kind of life they truly want and choose the place that can support it.`,
    modelCn: `毕业后，许多学生面临艰难选择：留在大城市，还是回到小城市。没有唯一正确的答案，因为每个选项都有自己的优势和代价。

大城市提供更多工作机会、更高薪水和更丰富的文化生活，吸引着想快速成长、结识优秀同龄人的年轻人。但生活成本高、竞争激烈，许多毕业生感到疲惫和孤独。小城市则节奏更慢、生活成本更低、家庭关系更近，但职业选择可能有限，一些年轻人担心错过机会。

在我看来，决定应基于目标、性格和家庭情况。不要随大流，毕业生应该问自己真正想要什么样的生活，再选择能支撑这种生活的地方。`
  },
  {
    id: 'w09', theme: '社会', title: '为什么必须终身学习', en: 'Lifelong Learning',
    cn: '知识更新越来越快。请写一篇短文，谈谈终身学习对年轻人的重要性。',
    task: 'Write an essay on why lifelong learning is important for young people. You should write at least 120 words but no more than 180 words.',
    minutes: 30, keywords: ['lifelong learning', 'adapt', 'knowledge', 'curiosity', 'change'],
    points: ['说明知识快速更新的现实', '论述终身学习的作用（竞争力、乐趣、开放心态）', '总结：学习不限于课堂'],
    phrases: [
      {en:'become outdated', cn:'变得过时'},
      {en:'stay competitive', cn:'保持竞争力'},
      {en:'adapt to change', cn:'适应变化'},
      {en:'keep the mind active', cn:'让头脑保持活跃'},
      {en:'be open-minded', cn:'思想开放'},
      {en:'keep curiosity alive', cn:'保持好奇心'}
    ],
    model: `In the past, people could learn a trade, work for decades, and retire with the same skills. Today, technology and society change so quickly that knowledge learned in school may become outdated within a few years. This is why lifelong learning has become essential.

Lifelong learning helps people stay competitive. When new tools and industries appear, those who continue to learn can adapt and find new opportunities. It also makes life more interesting. Reading, taking online courses, or learning a musical instrument can keep the mind active and bring joy. Moreover, lifelong learners are usually more open-minded. They are willing to listen, question, and change their views.

Of course, lifelong learning does not mean sitting in a classroom forever. It can happen through work, travel, conversation, and daily practice. The most important thing is to keep curiosity alive and never stop growing.`,
    modelCn: `过去，人们可以学一门手艺，工作几十年，然后带着同样的技能退休。如今，技术和社会变化太快，学校里学的知识几年内就可能过时。这就是终身学习变得必不可少的原因。

终身学习帮助人保持竞争力。当新工具和新行业出现时，持续学习的人能够适应并发现新机会。它也让生活更有趣：阅读、上网课、学一门乐器，都能让头脑保持活跃、带来快乐。此外，终身学习者通常更开放，愿意倾听、质疑并改变自己的观点。

当然，终身学习不意味着永远坐在教室里。它可以通过工作、旅行、交谈和日常练习发生。最重要的是保持好奇心，永远不要停止成长。`
  },
  {
    id: 'w10', theme: '环境', title: '低碳校园，从哪一步开始', en: 'A Low-carbon Campus',
    cn: '气候变化是全球性挑战。请写一篇短文，谈谈大学生如何在校园中践行低碳生活。',
    task: 'Write an essay on how college students can live a low-carbon life on campus. You should write at least 120 words but no more than 180 words.',
    minutes: 30, keywords: ['low-carbon', 'energy', 'waste', 'habit', 'campus'],
    points: ['指出大学生也能为气候行动出力', '从节能、减废、传播理念三方面举例', '总结：小行动汇聚成大影响'],
    phrases: [
      {en:'make a difference', cn:'带来改变'},
      {en:'turn off lights when not in use', cn:'不用时关灯'},
      {en:'reduce waste', cn:'减少浪费'},
      {en:'sort rubbish', cn:'垃圾分类'},
      {en:'spread the idea', cn:'传播理念'},
      {en:'the impact is enormous', cn:'影响是巨大的'}
    ],
    model: `Climate change is one of the greatest challenges facing the world today. Although college students may not be able to solve the problem alone, we can still make a difference by living a low-carbon life on campus.

First, we can save energy in our daily habits. Turning off lights and computers when they are not in use, using stairs instead of elevators, and choosing public transport are simple but effective actions. Second, we can reduce waste. Bringing a reusable bottle and bag, printing on both sides of paper, and sorting rubbish can greatly reduce the amount of garbage we produce. Third, we can spread the idea. A small campaign in a dormitory or a club can encourage more people to join.

Small actions may seem insignificant, but when millions of students take them together, the impact is enormous. A green campus begins with each of us.`,
    modelCn: `气候变化是当今世界最大的挑战之一。虽然大学生无法独自解决这个问题，但我们仍然可以通过在校园里过低碳生活带来改变。

首先，在日常习惯中节约能源：不用时关灯关电脑、走楼梯而不是乘电梯、选择公共交通，都是简单而有效的行动。其次，减少浪费：自带水杯和购物袋、双面打印、垃圾分类，都能大幅减少垃圾。第三，传播理念：在宿舍或社团里做一次小活动，就能鼓励更多人加入。

小行动看似微不足道，但当千万学生一起做时，影响是巨大的。绿色校园从我们每个人开始。`
  },
  {
    id: 'w11', theme: '环境', title: '塑料袋收费，有用吗', en: 'Plastic Bag Charge',
    cn: '许多超市开始对塑料袋收费。有人认为这是环保的好办法，也有人反对。请写一篇短文，谈谈你的看法。',
    task: 'Write an essay on whether charging for plastic bags is a good way to protect the environment. You should write at least 120 words but no more than 180 words.',
    minutes: 30, keywords: ['plastic bag', 'charge', 'environment', 'reusable', 'policy'],
    points: ['说明塑料袋的环境问题', '分析收费的作用与局限', '结论：收费应与其他措施配合'],
    phrases: [
      {en:'cause serious environmental problems', cn:'造成严重的环境问题'},
      {en:'remain in nature for hundreds of years', cn:'在自然中存留数百年'},
      {en:'encourage shoppers to ...', cn:'鼓励顾客……'},
      {en:'be combined with other measures', cn:'与其他措施结合'},
      {en:'recycling facilities', cn:'回收设施'},
      {en:'every choice has a cost', cn:'每个选择都有代价'}
    ],
    model: `Plastic bags are convenient, but they cause serious environmental problems. They are used for only a few minutes, yet they can remain in nature for hundreds of years. In response, many supermarkets now charge a small fee for plastic bags. In my opinion, this policy is a step in the right direction.

The charge encourages shoppers to bring their own bags. When people have to pay for something they once got for free, they tend to use it more carefully. As a result, the number of plastic bags can be reduced significantly. The money collected can also be used to support recycling programs. However, the policy should be combined with other measures. Affordable reusable bags, clear information, and convenient recycling facilities are all necessary.

Protecting the environment requires both individual habits and government action. A small charge is not a perfect solution, but it reminds us that every choice has a cost.`,
    modelCn: `塑料袋很方便，却造成严重的环境问题。它们只被使用几分钟，却可能在自然中存留数百年。为此，许多超市开始对塑料袋收取少量费用。在我看来，这一政策方向正确。

收费能鼓励顾客自带购物袋。当人们不得不为曾经免费的东西付钱时，往往会更谨慎地使用它，塑料袋数量因此能显著减少。收取的费用也可以用来支持回收项目。不过，这项政策应与其他措施配合：价格合理的环保袋、清晰的信息、便利的回收设施都必不可少。

保护环境需要个人习惯和政府行动。少量收费不是完美方案，但它提醒我们：每个选择都有代价。`
  },
  {
    id: 'w12', theme: '环境', title: '共享单车的甜与苦', en: 'Shared Bikes',
    cn: '共享单车在许多中国城市流行起来。请写一篇短文，谈谈它的优点与问题，并提出你的建议。',
    task: 'Write an essay on the advantages and problems of shared bikes, and give your suggestions. You should write at least 120 words but no more than 180 words.',
    minutes: 30, keywords: ['shared bike', 'convenient', 'parking', 'damage', 'responsibility'],
    points: ['描述共享单车的便利', '指出乱停乱放、损坏等问题', '建议：企业改进管理、用户遵守规则'],
    phrases: [
      {en:'urban travel', cn:'城市出行'},
      {en:'reduce traffic congestion', cn:'缓解交通拥堵'},
      {en:'park bikes in random places', cn:'乱停乱放'},
      {en:'block sidewalks', cn:'堵塞人行道'},
      {en:'follow the rules', cn:'遵守规则'},
      {en:'a green way to travel', cn:'绿色出行方式'}
    ],
    model: `Shared bikes have changed urban travel in China. With a smartphone, people can unlock a bike and ride to the subway station, the library, or a nearby restaurant. This convenient service has both benefits and problems.

The advantages are clear. Shared bikes are cheap, healthy, and environmentally friendly. They reduce traffic congestion and help people exercise in daily life. However, problems have also appeared. Some users park bikes in random places, blocking sidewalks and entrances. Others damage the bikes or keep them for private use. These behaviors increase costs and make the service less pleasant for everyone.

To solve these problems, companies and users should work together. Companies can improve GPS tracking and parking areas, while users should follow the rules and take care of the bikes. With better management and greater responsibility, shared bikes can truly become a green way to travel.`,
    modelCn: `共享单车改变了中国的城市出行。用手机解锁一辆车，就能骑到地铁站、图书馆或附近的餐馆。这项便利的服务既有优点，也有问题。

优点很明显：共享单车便宜、健康、环保，能缓解交通拥堵，也让人在日常中锻炼身体。但问题也随之出现：一些用户乱停乱放，堵塞人行道和入口；还有人损坏车辆或占为私有。这些行为增加了成本，也让所有人的使用体验变差。

要解决这些问题，企业和用户应共同努力。企业可以改进 GPS 定位和停车区域，用户则应遵守规则、爱护车辆。有了更好的管理和更强的责任感，共享单车才能真正成为绿色出行方式。`
  },
  {
    id: 'w13', theme: '文化', title: '传统文化如何吸引年轻人', en: 'Tradition Meets Youth',
    cn: '传统文化是一个民族的根，但有时会让年轻人觉得遥远。请写一篇短文，谈谈传统文化应如何吸引年轻一代。',
    task: 'Write an essay on how traditional culture can attract young people. You should write at least 120 words but no more than 180 words.',
    minutes: 30, keywords: ['traditional culture', 'young people', 'new media', 'respect', 'creative'],
    points: ['提出：不是改变传统，而是用现代方式呈现', '举例：短视频、汉服、博物馆文创', '提醒：尊重历史，避免只把文化当时尚'],
    phrases: [
      {en:'feel distant from ...', cn:'对……感到遥远'},
      {en:'connect with modern life', cn:'与现代生活连接'},
      {en:'make tradition feel alive', cn:'让传统焕发生机'},
      {en:'creative products', cn:'文创产品'},
      {en:'respect for history', cn:'对历史的尊重'},
      {en:'carry tradition forward', cn:'把传统传承下去'}
    ],
    model: `Traditional culture is the root of a nation, but it can sometimes feel distant from young people. In my opinion, the key to attracting the younger generation is not to change tradition, but to present it in a way that connects with modern life.

New media has made this possible. Short videos, livestreams, and social platforms allow young creators to explain ancient poems, perform traditional music, or show the beauty of hanfu. Museums have also become popular by designing creative products and interactive exhibitions. These efforts make tradition feel alive rather than old-fashioned. At the same time, we should avoid turning culture into a mere fashion. Respect for history and careful research are still necessary.

When young people understand the stories and values behind tradition, they will not see it as something to preserve reluctantly, but as something they can participate in and carry forward.`,
    modelCn: `传统文化是一个民族的根，但有时会让年轻人觉得遥远。在我看来，吸引年轻一代的关键不是改变传统，而是用与现代生活相连的方式呈现它。

新媒体让这成为可能。短视频、直播和社交平台让年轻创作者可以讲解古诗、演奏传统音乐、展示汉服之美。博物馆也通过文创产品和互动展览变得流行。这些努力让传统显得鲜活，而不是过时。同时，我们应避免把文化变成单纯的时尚，对历史的尊重和认真研究仍然必要。

当年轻人理解了传统背后的故事和价值，他们就不会把它看作需要勉强保护的东西，而会看作自己可以参与并传承的东西。`
  },
  {
    id: 'w14', theme: '文化', title: '短视频偷走了阅读吗', en: 'Short Videos and Reading',
    cn: '短视频占用了我们越来越多的时间，有人担心阅读正在衰落。请写一篇短文，谈谈短视频与阅读的关系。',
    task: 'Write an essay on the relationship between short videos and reading. You should write at least 120 words but no more than 180 words.',
    minutes: 30, keywords: ['short video', 'reading', 'attention', 'balance', 'concentration'],
    points: ['承认短视频对注意力的影响', '指出短视频也能推广阅读', '结论：关键在时间管理，让两者互相促进'],
    phrases: [
      {en:'hold our attention', cn:'抓住我们的注意力'},
      {en:'require patience and concentration', cn:'需要耐心和专注'},
      {en:'constant stimulation', cn:'持续的刺激'},
      {en:'recommend books', cn:'推荐书籍'},
      {en:'set aside quiet moments', cn:'留出安静的时间'},
      {en:'support each other', cn:'相互促进'}
    ],
    model: `Short videos are everywhere. They are entertaining, easy to access, and designed to hold our attention. But as we spend more time scrolling, many people worry that reading is declining.

There is reason for concern. Short videos provide quick pleasure, while reading requires patience and concentration. When the brain gets used to constant stimulation, it may become harder to focus on a long article or a book. However, short videos are not necessarily the enemy of reading. Some creators use them to recommend books, explain ideas, and introduce authors. A well-made video can inspire people to pick up a book they would never have noticed.

The real question is how we use our time. We can enjoy short videos, but we should also set aside quiet moments for deep reading. Balance is the key. If we let videos open the door to books, technology and reading can support each other.`,
    modelCn: `短视频无处不在。它们有趣、易得，天生就会抓住我们的注意力。但随着我们花更多时间刷视频，许多人担心阅读正在衰落。

担忧是有理由的。短视频提供快速的快乐，而阅读需要耐心和专注。当大脑习惯了持续刺激，可能就更难专注于一篇长文或一本书。不过，短视频未必是阅读的敌人。一些创作者用它推荐书籍、讲解思想、介绍作者，一个制作精良的视频能让人拿起一本原本不会注意的书。

真正的问题是我们如何使用时间。我们可以享受短视频，但也应该留出安静的时刻进行深度阅读。平衡是关键。如果让视频成为通往书籍的门，技术和阅读就能相互促进。`
  },
  {
    id: 'w15', theme: '文化', title: '跨文化交流，别急着下判断', en: 'Across Cultures',
    cn: '跨文化交流在当今世界十分常见。请写一篇短文，谈谈在与不同文化背景的人交流时，如何避免误解。',
    task: 'Write an essay on how to avoid misunderstandings in cross-cultural communication. You should write at least 120 words but no more than 180 words.',
    minutes: 30, keywords: ['cross-cultural', 'misunderstanding', 'listen', 'respect', 'difference'],
    points: ['说明误解往往来自习惯与价值观差异', '给出建议：倾听观察、耐心解释、真诚道歉', '总结：交流不是变得一样，而是尊重差异'],
    phrases: [
      {en:'lead to misunderstandings', cn:'导致误解'},
      {en:'different habits and values', cn:'不同的习惯与价值观'},
      {en:'observe carefully', cn:'仔细观察'},
      {en:'show curiosity', cn:'表现出好奇心'},
      {en:'when language fails', cn:'当语言不通时'},
      {en:'respect differences', cn:'尊重差异'}
    ],
    model: `Cross-cultural communication has become a daily experience for many people. We study with international students, work with foreign colleagues, and travel to unfamiliar countries. While this exchange is exciting, it can also lead to misunderstandings.

Most conflicts do not come from bad intentions. They come from different habits, values, and ways of expressing ideas. For example, direct speech may be considered honest in one culture but rude in another. To avoid misunderstandings, we should first listen carefully and observe. Instead of assuming that our own way is normal, we should ask questions and show curiosity. Second, we should be patient when language fails. A smile, a clear explanation, or a second attempt can solve many problems. Finally, we should apologize sincerely when we make mistakes.

Cross-cultural communication is not about becoming the same. It is about respecting differences and finding a way to understand each other.`,
    modelCn: `跨文化交流已成为许多人的日常经历。我们和国际学生一起学习，和外国同事一起工作，也去陌生的国家旅行。这种交流令人兴奋，也可能导致误解。

大多数冲突并非出于恶意，而是来自不同的习惯、价值观和表达方式。例如，直接表达在一种文化中可能被视为诚实，在另一种文化中却被视为无礼。为避免误解，我们首先应认真倾听和观察，不要假设自己的方式就是正常的，而应提问并表现出好奇心。其次，当语言不通时要耐心，一个微笑、一次清楚的解释或再试一次，都能解决很多问题。最后，犯错时应真诚道歉。

跨文化交流不是要变得一模一样，而是尊重差异，找到彼此理解的方式。`
  },
  {
    id: 'w16', theme: '成长', title: '失败之后，怎么办', en: 'After Failure',
    cn: '失败是大学生常见的经历。请写一篇短文，谈谈如何以积极的方式面对失败。',
    task: 'Write an essay on how to deal with failure in a positive way. You should write at least 120 words but no more than 180 words.',
    minutes: 30, keywords: ['failure', 'reflect', 'adjust', 'support', 'growth'],
    points: ['承认失败不可避免', '给出三步：接受并反思、调整目标再尝试、寻求支持', '总结：失败是通往成功的一部分'],
    phrases: [
      {en:'be judged by grades', cn:'被成绩衡量'},
      {en:'blame others', cn:'责怪他人'},
      {en:'look at the facts calmly', cn:'冷静地看待事实'},
      {en:'turn failure into information', cn:'把失败变成信息'},
      {en:'seek support from ...', cn:'向……寻求支持'},
      {en:'part of the road to success', cn:'通往成功之路的一部分'}
    ],
    model: `Failure is painful, especially for young people who are used to being judged by grades and achievements. However, no one can avoid failure, and what matters most is how we respond to it.

The first step is to accept it. Pretending that nothing has happened or blaming others will not solve the problem. We should allow ourselves to feel disappointed, but then look at the facts calmly. What went wrong? Was it a lack of preparation, a poor strategy, or simply bad luck? Honest reflection turns failure into information. The second step is to adjust our goals and try again. A failure does not mean we are worthless; it means our current method needs improvement. Finally, we should seek support from friends, teachers, or family. Sharing our feelings can reduce the burden and give us new courage.

Failure is not the opposite of success. It is part of the road that leads to it.`,
    modelCn: `失败是痛苦的，尤其对习惯用成绩和成就衡量自己的年轻人来说。然而，没有人能避免失败，最重要的是我们如何回应它。

第一步是接受。假装什么都没发生或责怪他人都不能解决问题。我们可以允许自己失望，然后冷静地看待事实：哪里出了问题？是准备不足、策略不佳，还是仅仅运气不好？诚实的反思能把失败变成信息。第二步是调整目标、再次尝试。失败不意味着我们没有价值，而意味着当前的方法需要改进。最后，应向朋友、老师或家人寻求支持。分享感受能减轻负担，给我们新的勇气。

失败不是成功的反面，而是通往成功之路的一部分。`
  },
  {
    id: 'w17', theme: '成长', title: '自律是自由的敌人吗', en: 'Discipline and Freedom',
    cn: '有些学生认为自律限制了自由。请写一篇短文，谈谈自律与自由的关系。',
    task: 'Write an essay on the relationship between self-discipline and freedom. You should write at least 120 words but no more than 180 words.',
    minutes: 30, keywords: ['self-discipline', 'freedom', 'habit', 'choice', 'goal'],
    points: ['反驳“自律等于束缚”的观点', '说明自律如何带来更多选择', '提醒：自律也要合理，需要休息与弹性'],
    phrases: [
      {en:'take away fun', cn:'夺走乐趣'},
      {en:'do whatever one wants', cn:'想做什么就做什么'},
      {en:'be controlled by short-term desires', cn:'被短期欲望控制'},
      {en:'focus on what truly matters', cn:'专注于真正重要的事'},
      {en:'build healthy habits', cn:'养成健康习惯'},
      {en:'become the master of one\'s life', cn:'成为自己生活的主人'}
    ],
    model: `Many students see self-discipline as a set of rules that takes away fun. They imagine that freedom means doing whatever they want, whenever they want. In my opinion, this view is misleading. Self-discipline is not the enemy of freedom; it is the foundation of it.

Without discipline, we are easily controlled by short-term desires. A student who cannot resist games may fail an exam and lose the chance to choose a better future. A person who cannot manage time may spend the whole day busy but achieve nothing. Self-discipline gives us the ability to focus on what truly matters. It allows us to finish our work, keep our promises, and build healthy habits. In this sense, discipline creates more choices, not fewer.

Of course, self-discipline should be reasonable. We need rest, play, and flexibility. But when we learn to control our attention and actions, we become the masters of our own lives.`,
    modelCn: `许多学生把自律看作一套夺走乐趣的规则，以为自由就是想做什么就做什么、想什么时候做就什么时候做。在我看来，这种观点具有误导性。自律不是自由的敌人，而是自由的基础。

没有自律，我们很容易被短期欲望控制。一个抵挡不住游戏诱惑的学生可能考试失败，失去选择更好未来的机会；一个不会管理时间的人可能忙了一整天却一事无成。自律让我们有能力专注于真正重要的事，完成工作、信守承诺、养成健康习惯。从这个意义上说，自律带来的是更多选择，而不是更少。

当然，自律也应当合理。我们需要休息、娱乐和弹性。但当我们学会控制自己的注意力和行动，我们就成了自己生活的主人。`
  },
  {
    id: 'w18', theme: '成长', title: '工作，还是继续读书', en: 'Work or Postgraduate Study?',
    cn: '毕业后，有人选择工作，有人选择读研。请写一篇短文，谈谈大学生应如何做出这个决定。',
    task: 'Write an essay on how students should choose between working and pursuing a master\'s degree after graduation. You should write at least 120 words but no more than 180 words.',
    minutes: 30, keywords: ['graduate', 'work', 'master\'s degree', 'career', 'decision'],
    points: ['说明两种选择各有价值', '比较工作与读研的收益与成本', '建议：结合兴趣、职业目标和经济情况'],
    phrases: [
      {en:'pursue a master\'s degree', cn:'攻读硕士学位'},
      {en:'gain practical experience', cn:'获得实践经验'},
      {en:'deepen one\'s knowledge', cn:'深化知识'},
      {en:'take time and money', cn:'需要时间和金钱'},
      {en:'career goals', cn:'职业目标'},
      {en:'avoid following the crowd', cn:'避免随大流'}
    ],
    model: `Every year, millions of college students face the same question: should I start working or continue my studies? Both choices have value, and there is no standard answer.

Working after graduation allows young people to earn an income, gain practical experience, and become independent. It also helps them discover what they really want to do. However, the job market is competitive, and a bachelor's degree may not be enough for some fields. Pursuing a master's degree can deepen knowledge, improve research skills, and open doors to specialized careers. But it takes time and money, and not every student needs it.

The best decision depends on one's interests, career goals, and financial situation. Students should gather information, talk to people in their field, and avoid following the crowd. Whether they choose work or further study, what matters is to keep learning and stay open to change.`,
    modelCn: `每年，数百万大学生面对同一个问题：开始工作，还是继续读书？两种选择都有价值，没有标准答案。

毕业后工作能让人获得收入、积累实践经验、变得独立，也能帮助人发现自己真正想做什么。但就业市场竞争激烈，某些领域仅凭本科学历可能不够。读研可以深化知识、提升研究能力，为专业型职业打开大门。但它需要时间和金钱，并非每个学生都需要。

最好的决定取决于兴趣、职业目标和经济状况。学生应收集信息、与所在领域的人交流，避免随大流。无论选择工作还是深造，重要的是持续学习、对变化保持开放。`
  }
];

window.TRANSLATION_DRILLS = [
  {
    id: 't01', theme: '文化', title: '春节', difficulty: 1,
    cn: '春节是中国最重要的传统节日，通常在农历正月初一庆祝。节日期间，人们会回家与家人团聚，吃年夜饭，贴春联，并给孩子们压岁钱。近年来，越来越多的人选择在春节期间外出旅游，但团圆仍然是这个节日的核心。',
    ref: 'The Spring Festival is the most important traditional festival in China and is usually celebrated on the first day of the lunar year. During the festival, people return home to reunite with their families, enjoy a big dinner, put up spring couplets, and give children lucky money. In recent years, more and more people have chosen to travel during the holiday, but family reunion remains the heart of the festival.',
    keys: ['traditional festival', 'lunar year', 'reunite with', 'lucky money', 'spring couplets', 'remains the heart of'],
    notes: ['“农历正月初一”可译为 the first day of the lunar year，不必逐字翻成 the first day of the first lunar month。', '“贴春联”常用 put up spring couplets；“压岁钱”是 lucky money。']
  },
  {
    id: 't02', theme: '文化', title: '茶文化', difficulty: 1,
    cn: '中国是茶的故乡，饮茶的历史已有数千年。茶不仅是一种饮品，也承载着待客之道和修身养性的传统。人们常常在聊天、读书或会客时喝茶。如今，中国茶文化正通过茶馆、短视频和国际交流走向世界。',
    ref: 'China is the hometown of tea, and the history of tea drinking dates back thousands of years. Tea is not only a beverage but also carries the tradition of hospitality and self-cultivation. People often drink tea while chatting, reading, or receiving guests. Today, Chinese tea culture is reaching the world through tea houses, short videos, and international exchanges.',
    keys: ['hometown of tea', 'dates back', 'beverage', 'hospitality', 'self-cultivation', 'international exchanges'],
    notes: ['“已有数千年”用 dates back thousands of years，注意 date back 不用被动。', '“待客之道”可译为 hospitality；“修身养性”可译为 self-cultivation。']
  },
  {
    id: 't03', theme: '文化', title: '长城', difficulty: 1,
    cn: '长城是中国古代伟大的防御工程，全长两万多公里。它始建于两千多年前，历经多个朝代的修建。如今，长城已成为世界著名的旅游景点，也是中华民族坚韧精神的象征。每年都有大量中外游客前来参观。',
    ref: 'The Great Wall is a great defensive project in ancient China, with a total length of more than 20,000 kilometers. Its construction began over 2,000 years ago and continued through several dynasties. Today, it has become a world-famous tourist attraction and a symbol of the perseverance of the Chinese nation. Every year, a large number of Chinese and foreign tourists come to visit it.',
    keys: ['defensive project', 'total length', 'construction began', 'several dynasties', 'tourist attraction', 'perseverance'],
    notes: ['“全长”用 with a total length of，比 the whole length is 更简洁。', '“坚韧精神”可译为 perseverance 或 resilience。']
  },
  {
    id: 't04', theme: '文化', title: '京剧', difficulty: 2,
    cn: '京剧是中国最具代表性的戏曲形式之一，形成于清代。它融合了唱、念、做、打四种表演艺术，角色分为生、旦、净、丑等。京剧的服装和脸谱色彩鲜明，具有很高的艺术价值。如今，越来越多的年轻人开始学习京剧，使这一传统艺术焕发新的活力。',
    ref: 'Peking Opera is one of the most representative forms of Chinese opera, taking shape in the Qing Dynasty. It combines singing, recitation, acting, and martial arts, with roles divided into sheng, dan, jing, and chou. Its costumes and facial makeup are brightly colored and highly artistic. Today, more and more young people are learning Peking Opera, giving this traditional art new vitality.',
    keys: ['representative', 'taking shape', 'recitation', 'martial arts', 'facial makeup', 'new vitality'],
    notes: ['“唱、念、做、打”没有完全对应的英文，可音译加解释或用 singing, recitation, acting, and martial arts。', '“脸谱”常译为 facial makeup；“焕发新的活力”可译为 give ... new vitality。']
  },
  {
    id: 't05', theme: '文化', title: '书法', difficulty: 1,
    cn: '书法是中国特有的艺术形式，以毛笔、墨和宣纸为工具。练习书法不仅能提高书写水平，还能培养耐心和专注力。许多家长让孩子从小学习书法，希望他们从中体会传统文化的魅力。',
    ref: 'Calligraphy is a unique Chinese art form that uses a brush, ink, and rice paper. Practicing calligraphy can not only improve handwriting but also develop patience and concentration. Many parents let their children learn calligraphy from an early age, hoping they will experience the charm of traditional culture.',
    keys: ['calligraphy', 'unique art form', 'rice paper', 'handwriting', 'concentration', 'charm of traditional culture'],
    notes: ['“书法”是 calligraphy；“宣纸”可译为 rice paper。', 'not only ... but also ... 连接两个动词时，注意 improve 和 develop 形式一致。']
  },
  {
    id: 't06', theme: '科技', title: '高铁', difficulty: 1,
    cn: '中国高铁发展迅速，运营里程居世界第一。高铁不仅速度快、舒适度高，而且准点率很高，极大地方便了人们的出行。它缩短了城市之间的距离，促进了区域经济和文化交流。',
    ref: 'China\'s high-speed rail has developed rapidly, and its operating mileage ranks first in the world. High-speed trains are not only fast and comfortable but also highly punctual, making travel much more convenient. They have shortened distances between cities and promoted regional economic and cultural exchanges.',
    keys: ['high-speed rail', 'operating mileage', 'ranks first', 'punctual', 'shortened distances', 'regional exchanges'],
    notes: ['“运营里程”用 operating mileage；“居世界第一”用 ranks first in the world。', '“极大地方便了”可用 making travel much more convenient 这一结果状语。']
  },
  {
    id: 't07', theme: '科技', title: '移动支付', difficulty: 1,
    cn: '移动支付在中国已经非常普及。人们只需用手机扫一扫二维码，就可以购物、乘车、缴费，甚至买菜。移动支付提高了生活效率，减少了现金使用，但也带来了个人信息安全等问题。',
    ref: 'Mobile payment is already very popular in China. People can shop, take public transport, pay bills, and even buy vegetables simply by scanning a QR code with their phones. Mobile payment has improved efficiency and reduced the use of cash, but it has also brought problems such as personal information security.',
    keys: ['mobile payment', 'popular', 'scan a QR code', 'pay bills', 'efficiency', 'personal information security'],
    notes: ['“扫一扫二维码”用 scan a QR code；“缴费”可译为 pay bills。', '“带来了……等问题”用 bring problems such as ...，such as 后接名词。']
  },
  {
    id: 't08', theme: '科技', title: '共享单车', difficulty: 1,
    cn: '共享单车作为一种绿色出行方式，受到许多城市居民的欢迎。它方便快捷，价格低廉，有助于缓解交通拥堵和减少污染。然而，乱停乱放和车辆损坏等问题也日益突出，需要政府、企业和用户共同努力解决。',
    ref: 'As a green way of travel, shared bikes are popular among many city residents. They are convenient, inexpensive, and help ease traffic congestion and reduce pollution. However, problems such as random parking and damaged bicycles have become increasingly serious, requiring joint efforts from the government, companies, and users.',
    keys: ['green way of travel', 'city residents', 'ease traffic congestion', 'random parking', 'damaged bicycles', 'joint efforts'],
    notes: ['“受到……欢迎”用 be popular among ...。', '“需要……共同努力解决”可用 requiring joint efforts from ... 这一分词结构。']
  },
  {
    id: 't09', theme: '环境', title: '垃圾分类', difficulty: 1,
    cn: '垃圾分类是保护环境的重要措施。通过将垃圾分为可回收物、有害垃圾、厨余垃圾和其他垃圾，可以提高资源利用率，减少污染。垃圾分类需要每个人的参与，也需要长期的宣传和教育。',
    ref: 'Waste sorting is an important measure to protect the environment. By dividing waste into recyclables, hazardous waste, kitchen waste, and other waste, we can improve resource utilization and reduce pollution. Waste sorting requires everyone\'s participation as well as long-term publicity and education.',
    keys: ['waste sorting', 'recyclables', 'hazardous waste', 'kitchen waste', 'resource utilization', 'publicity and education'],
    notes: ['“垃圾分类”常译为 waste sorting 或 garbage classification。', '“可回收物”用 recyclables；“有害垃圾”用 hazardous waste。']
  },
  {
    id: 't10', theme: '环境', title: '低碳生活', difficulty: 1,
    cn: '低碳生活意味着在日常生活中减少能源消耗和碳排放。我们可以从身边的小事做起，比如随手关灯、少用一次性用品、多乘坐公共交通、购买本地产品。每个人的小小行动，汇聚起来就能产生巨大的力量。',
    ref: 'A low-carbon life means reducing energy consumption and carbon emissions in daily life. We can start with small things around us, such as turning off lights, using fewer disposable products, taking public transport more often, and buying local products. The small actions of each person, when combined, can create great power.',
    keys: ['low-carbon life', 'energy consumption', 'carbon emissions', 'disposable products', 'public transport', 'when combined'],
    notes: ['“一次性用品”是 disposable products。', '“汇聚起来”可用 when combined，使句子更紧凑。']
  },
  {
    id: 't11', theme: '科技', title: '在线教育', difficulty: 2,
    cn: '在线教育打破了时间和空间的限制，让学生可以随时随地学习。它提供了丰富的课程资源，也方便了师生之间的交流。然而，在线学习需要较强的自律能力，否则容易分心。未来，线上与线下相结合的教学模式可能会更加普遍。',
    ref: 'Online education breaks the limits of time and space, allowing students to learn anytime and anywhere. It provides rich course resources and facilitates communication between teachers and students. However, online learning requires strong self-discipline; otherwise, students are easily distracted. In the future, a teaching model combining online and offline learning may become more common.',
    keys: ['breaks the limits', 'anytime and anywhere', 'course resources', 'facilitates communication', 'self-discipline', 'combining online and offline'],
    notes: ['“打破了……限制”用 break the limits of ...。', '“方便了交流”可用 facilitate communication，比 make ... convenient 更正式。']
  },
  {
    id: 't12', theme: '科技', title: '人工智能', difficulty: 2,
    cn: '人工智能正在改变人们的生活和工作方式。它在医疗、交通、教育等领域发挥着重要作用，提高了效率，也创造了新的机会。与此同时，人们担心人工智能可能取代部分工作，并带来隐私和伦理问题。因此，我们需要在发展和规范之间找到平衡。',
    ref: 'Artificial intelligence is changing the way people live and work. It plays an important role in fields such as healthcare, transportation, and education, improving efficiency and creating new opportunities. At the same time, people worry that AI may replace some jobs and bring privacy and ethical problems. Therefore, we need to find a balance between development and regulation.',
    keys: ['artificial intelligence', 'plays an important role', 'healthcare', 'replace some jobs', 'privacy and ethical problems', 'development and regulation'],
    notes: ['“在……领域”用 in fields such as ...；“发挥重要作用”用 play an important role in ...。', '“规范”在此处可译为 regulation，不要用 rule。']
  },
  {
    id: 't13', theme: '环境', title: '新能源汽车', difficulty: 2,
    cn: '随着环保意识的提高，新能源汽车越来越受到消费者的欢迎。电动汽车不排放尾气，使用成本较低，因此有助于改善空气质量。不过，充电设施不足和续航里程有限仍然是需要解决的问题。',
    ref: 'With growing environmental awareness, new energy vehicles are becoming increasingly popular among consumers. Electric cars do not emit exhaust and have lower operating costs, so they help improve air quality. However, insufficient charging facilities and limited driving range remain problems to be solved.',
    keys: ['environmental awareness', 'new energy vehicles', 'emit exhaust', 'operating costs', 'charging facilities', 'driving range'],
    notes: ['“尾气”用 exhaust 或 exhaust fumes；“续航里程”用 driving range。', '“随着……提高”用 With growing ...，介词短语作状语。']
  },
  {
    id: 't14', theme: '社会', title: '志愿服务', difficulty: 1,
    cn: '志愿服务是大学生了解社会、服务他人的重要途径。通过参加志愿活动，学生可以锻炼沟通能力和团队合作能力，也能增强社会责任感。许多高校鼓励学生利用假期参加支教、环保和社区服务等活动。',
    ref: 'Volunteering is an important way for college students to learn about society and serve others. By taking part in volunteer activities, students can improve their communication and teamwork skills and strengthen their sense of social responsibility. Many universities encourage students to use their holidays to teach in rural areas, protect the environment, and serve communities.',
    keys: ['volunteering', 'serve others', 'teamwork skills', 'sense of social responsibility', 'teach in rural areas', 'serve communities'],
    notes: ['“支教”可译为 teach in rural areas，必要时补充 as volunteers。', '“锻炼能力”用 improve/develop skills，避免用 exercise。']
  },
  {
    id: 't15', theme: '社会', title: '大学生兼职', difficulty: 1,
    cn: '越来越多的大学生利用课余时间做兼职。兼职可以帮助学生赚取生活费，积累工作经验，提高独立能力。但过度兼职可能影响学业，因此学生应该合理安排时间，分清主次。',
    ref: 'More and more college students take part-time jobs in their spare time. Part-time work can help students earn living expenses, gain work experience, and become more independent. However, working too much may affect their studies, so students should manage their time properly and distinguish what is most important.',
    keys: ['part-time jobs', 'living expenses', 'work experience', 'independent', 'affect their studies', 'distinguish what is most important'],
    notes: ['“生活费”用 living expenses；“积累工作经验”用 gain work experience。', '“分清主次”可意译为 distinguish what is most important，比分字直译更自然。']
  },
  {
    id: 't16', theme: '校园', title: '图书馆', difficulty: 1,
    cn: '图书馆是大学的重要组成部分，为学生提供了安静的学习环境和丰富的资源。除了借阅纸质书籍，学生还可以使用电子数据库和自习空间。图书馆还经常举办讲座和读书活动，帮助学生拓宽视野。',
    ref: 'The library is an important part of a university, providing students with a quiet study environment and abundant resources. In addition to borrowing printed books, students can use electronic databases and study spaces. The library also regularly holds lectures and reading activities to help students broaden their horizons.',
    keys: ['important part', 'quiet study environment', 'abundant resources', 'electronic databases', 'study spaces', 'broaden their horizons'],
    notes: ['“丰富的资源”用 abundant/rich resources；“自习空间”用 study spaces。', '“拓宽视野”是 broaden one\'s horizons，注意 horizon 常用复数。']
  },
  {
    id: 't17', theme: '社会', title: '乡村旅游', difficulty: 2,
    cn: '近年来，乡村旅游越来越受欢迎。游客可以欣赏自然风光，体验农耕文化，品尝地方美食。乡村旅游的发展为当地居民创造了就业机会，也促进了农村基础设施的改善。但在开发过程中，需要注意保护环境和传统文化。',
    ref: 'In recent years, rural tourism has become increasingly popular. Visitors can enjoy natural scenery, experience farming culture, and taste local food. The development of rural tourism has created jobs for local residents and improved rural infrastructure. However, environmental protection and traditional culture need to be taken into account during development.',
    keys: ['rural tourism', 'natural scenery', 'farming culture', 'local food', 'rural infrastructure', 'taken into account'],
    notes: ['“农耕文化”用 farming culture；“地方美食”用 local food。', '“注意保护”可用 take ... into account，避免逐字译成 pay attention to protect。']
  },
  {
    id: 't18', theme: '成长', title: '体育精神', difficulty: 1,
    cn: '体育不仅是比赛和奖牌，更是一种精神。它教会我们坚持、合作和尊重对手。无论是在赛场上还是生活中，面对困难和失败，我们都应该保持积极的态度，永不放弃。',
    ref: 'Sports are not only about competitions and medals but also about a spirit. They teach us perseverance, cooperation, and respect for our opponents. Whether on the field or in daily life, we should maintain a positive attitude and never give up when facing difficulties and failure.',
    keys: ['competitions and medals', 'perseverance', 'cooperation', 'respect for opponents', 'positive attitude', 'never give up'],
    notes: ['“体育精神”可译为 sportsmanship 或 the spirit of sports。', '“无论……还是……”用 Whether ... or ...；注意 on the field 与 in daily life 的介词搭配。']
  }
];

window.WRITING_TEMPLATES = [
  {
    id: 'tpl1', name: '现象解释型', desc: '适合“某现象越来越普遍，你如何看待”的题目。三段：描述现象 → 分析原因/影响 → 总结观点。',
    structure: [
      {label: '开头 · 描述现象', lines: [
        'In recent years, ... has become increasingly common among ...',
        'While some people welcome this trend, others are concerned about ...',
        'From my perspective, ...'
      ]},
      {label: '主体 · 分析原因/影响', lines: [
        'There are several reasons behind this phenomenon. First, ... Second, ...',
        'This trend has both positive and negative effects. On the one hand, ... On the other hand, ...',
        'A typical example is that ...'
      ]},
      {label: '结尾 · 总结观点', lines: [
        'In conclusion, ... is not a simple matter of ...',
        'What we should do is to ... rather than ...',
        'Only in this way can we ...'
      ]}
    ]
  },
  {
    id: 'tpl2', name: '观点选择型', desc: '适合“有人支持 A，有人支持 B，你的观点”的题目。三段：引出争议 → 对比双方 → 明确立场。',
    structure: [
      {label: '开头 · 引出争议', lines: [
        'When it comes to ..., opinions vary from person to person.',
        'Some people believe that ..., while others argue that ...',
        'As for me, I am in favor of ...'
      ]},
      {label: '主体 · 对比论证', lines: [
        'Those who support ... may argue that ...',
        'However, this view ignores ...',
        'My choice is based on two reasons. First, ... Second, ...'
      ]},
      {label: '结尾 · 重申立场', lines: [
        'Taking all these factors into consideration, I firmly believe that ...',
        'It is true that ..., but ...',
        'Therefore, ... deserves our attention and support.'
      ]}
    ]
  },
  {
    id: 'tpl3', name: '问题解决型', desc: '适合“某问题日益严重，请提出建议”的题目。三段：指出问题 → 分析原因 → 给出方案。',
    structure: [
      {label: '开头 · 指出问题', lines: [
        '... has become a serious problem that cannot be ignored.',
        'It not only affects ... but also ...',
        'Therefore, it is high time that we took effective measures.'
      ]},
      {label: '主体 · 原因与方案', lines: [
        'The causes of this problem are complex. One is ..., another is ...',
        'To solve it, the government should ...',
        'Meanwhile, individuals can ... and ...'
      ]},
      {label: '结尾 · 展望', lines: [
        'Only through joint efforts can we ...',
        'If everyone takes action, ... will become a better place.',
        'A small change today may lead to a big difference tomorrow.'
      ]}
    ]
  }
];

window.PHRASE_BANK = [
  {group: '开头 · 引出话题', items: [
    {en:'In recent years, ... has become increasingly popular.', cn:'近年来，……变得越来越流行。'},
    {en:'When it comes to ..., opinions vary from person to person.', cn:'谈到……，人们看法不一。'},
    {en:'It is widely acknowledged that ...', cn:'人们普遍认为……'},
    {en:'With the development of ..., ... has drawn much attention.', cn:'随着……的发展，……引起了广泛关注。'},
    {en:'Nowadays, more and more people are aware of ...', cn:'如今，越来越多的人意识到……'},
    {en:'There is a growing concern over ...', cn:'人们对……越来越担忧。'},
    {en:'As is often the case, ...', cn:'正如常见的情况，……'},
    {en:'Whether ... has become a heated topic.', cn:'……是否……已成为热门话题。'}
  ]},
  {group: '表达观点', items: [
    {en:'From my perspective, ...', cn:'在我看来，……'},
    {en:'I am firmly convinced that ...', cn:'我坚信……'},
    {en:'Personally, I believe that ...', cn:'就个人而言，我认为……'},
    {en:'It seems to me that ...', cn:'我觉得……'},
    {en:'I would argue that ...', cn:'我认为……'},
    {en:'As far as I am concerned, ...', cn:'就我而言，……'},
    {en:'There is no denying that ...', cn:'不可否认……'},
    {en:'I tend to agree with the view that ...', cn:'我倾向于同意……的观点。'}
  ]},
  {group: '原因 · 结果', items: [
    {en:'The main reason for this is that ...', cn:'主要原因是……'},
    {en:'This can be attributed to ...', cn:'这可以归因于……'},
    {en:'As a result, ...', cn:'因此，……'},
    {en:'Consequently, ...', cn:'因此，……'},
    {en:'Therefore, ...', cn:'因此，……'},
    {en:'This leads to ...', cn:'这导致……'},
    {en:'... is closely related to ...', cn:'……与……密切相关。'},
    {en:'... contributes to ...', cn:'……有助于/导致……'}
  ]},
  {group: '举例 · 论证', items: [
    {en:'For example, ...', cn:'例如，……'},
    {en:'For instance, ...', cn:'比如，……'},
    {en:'A typical example is that ...', cn:'一个典型的例子是……'},
    {en:'Take ... as an example.', cn:'以……为例。'},
    {en:'This is well illustrated by ...', cn:'……很好地说明了这一点。'},
    {en:'According to a recent survey, ...', cn:'根据最近的一项调查，……'},
    {en:'Evidence suggests that ...', cn:'证据表明……'},
    {en:'It is worth noting that ...', cn:'值得注意的是……'}
  ]},
  {group: '对比 · 让步', items: [
    {en:'On the one hand, ... On the other hand, ...', cn:'一方面，……另一方面，……'},
    {en:'In contrast, ...', cn:'相比之下，……'},
    {en:'However, ...', cn:'然而，……'},
    {en:'Although ..., ...', cn:'尽管……，……'},
    {en:'While it is true that ..., ...', cn:'诚然……，但……'},
    {en:'Compared with ..., ...', cn:'与……相比，……'},
    {en:'Despite ..., ...', cn:'尽管……，……'},
    {en:'Rather than ..., we should ...', cn:'与其……，我们不如……'}
  ]},
  {group: '建议 · 措施', items: [
    {en:'It is high time that we took action.', cn:'我们该采取行动了。'},
    {en:'The government should take effective measures to ...', cn:'政府应采取有效措施……'},
    {en:'We can start with small things such as ...', cn:'我们可以从……这样的小事做起。'},
    {en:'It is advisable for students to ...', cn:'学生最好……'},
    {en:'Only in this way can we ...', cn:'只有这样我们才能……'},
    {en:'More attention should be paid to ...', cn:'应更多关注……'},
    {en:'... plays a key role in solving the problem.', cn:'……在解决问题中起关键作用。'},
    {en:'Joint efforts are needed to ...', cn:'需要共同努力来……'}
  ]},
  {group: '结论 · 展望', items: [
    {en:'In conclusion, ...', cn:'总之，……'},
    {en:'To sum up, ...', cn:'总而言之，……'},
    {en:'Taking all these factors into consideration, ...', cn:'综合考虑这些因素，……'},
    {en:'As long as we ..., ... will be ...', cn:'只要我们……，……就会……'},
    {en:'I am confident that ...', cn:'我相信……'},
    {en:'It is everyone\'s responsibility to ...', cn:'每个人都有责任……'},
    {en:'A small change today may lead to a big difference tomorrow.', cn:'今天的小改变可能带来明天的大不同。'},
    {en:'Let us work together to ...', cn:'让我们共同努力……'}
  ]},
  {group: '常用高级替换', items: [
    {en:'important → essential / vital / crucial', cn:'重要的'},
    {en:'good → beneficial / favorable / rewarding', cn:'好的'},
    {en:'bad → harmful / damaging / negative', cn:'坏的'},
    {en:'many → a large number of / numerous', cn:'许多'},
    {en:'think → believe / argue / maintain', cn:'认为'},
    {en:'show → demonstrate / indicate / reveal', cn:'表明'},
    {en:'help → contribute to / facilitate / promote', cn:'帮助/促进'},
    {en:'problem → challenge / issue / obstacle', cn:'问题'}
  ]}
];

window.QUOTES = [
  '每一个记不住的词，都是还没被你打败的小怪。',
  '背单词不是苦修，是一场可以存档的冒险。',
  '今天多认识一个词，明天就少一次“这个词我见过”。',
  '连击会断，手感会凉，但词库不会背叛你。',
  '别怕忘。忘记是系统在提醒你：该复习了。',
  '你不是记性差，你只是还没遇到合适的出题方式。',
  '把“我不认识”变成“我打过”，只需要一次正确。',
  '四级不是终点，是你词境地图上的第一张通行证。',
  '慢慢来，比较快。每天 20 个，一年就是 7300 次相遇。',
  '屏幕会暗，存档还在。明天继续。'
];
