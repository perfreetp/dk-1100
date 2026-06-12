export const personalities = [
  {
    id: 1,
    name: '职场导师李明',
    avatar: 'https://neeko-copilot.bytedance.net/api/text2image?prompt=professional%20asian%20male%20business%20mentor%20portrait%20friendly%20smile&image_size=portrait_4_3',
    purpose: '职业发展',
    tone: '专业严谨',
    domain: '职场',
    price: 99,
    rating: 4.9,
    reviews: 328,
    sales: 1256,
    description: '资深HR总监，拥有15年职场经验，擅长简历优化、面试技巧、职业规划。帮助超过1000位求职者获得心仪offer。',
    examples: [
      { user: '如何准备产品经理面试？', ai: '产品经理面试主要考察三个维度：产品思维、项目经验和软技能。首先准备3-5个STAR法则的项目案例，重点突出你的决策过程和数据结果...' },
      { user: '简历如何突出亮点？', ai: '简历需要量化成果，用数字说话。比如"优化了用户注册流程，转化率提升30%"比"负责用户注册功能"更有说服力...' }
    ],
    updates: [
      { date: '2024-01-15', content: '新增面试常见问题库，覆盖50+高频问题' },
      { date: '2024-01-10', content: '优化职业规划建议算法，推荐更精准' },
      { date: '2024-01-05', content: '增加模拟面试功能' }
    ],
    reviews: [
      { id: 1, user: '求职者小王', avatar: '👨‍💼', rating: 5, content: '导师的建议非常专业，简历修改后收到了3个面试邀请！', date: '2024-01-14' },
      { id: 2, user: '应届生小李', avatar: '👩‍🎓', rating: 5, content: '面试准备很充分，成功拿到了大厂offer！', date: '2024-01-13' },
      { id: 3, user: '职场新人', avatar: '👨‍💻', rating: 4, content: '整体不错，希望能增加更多行业细分内容', date: '2024-01-12' }
    ],
    creator: '职业规划师张老师',
    status: 'online',
    createdAt: '2023-11-01'
  },
  {
    id: 2,
    name: '心理咨询师小雨',
    avatar: 'https://neeko-copilot.bytedance.net/api/text2image?prompt=gentle%20asian%20female%20psychologist%20warm%20smile%20professional%20portrait&image_size=portrait_4_3',
    purpose: '情感陪伴',
    tone: '温柔治愈',
    domain: '心理',
    price: 129,
    rating: 4.8,
    reviews: 512,
    sales: 2341,
    description: '国家二级心理咨询师，专注于情绪管理、人际关系和压力疏导。用专业和温暖陪伴你度过每一个难关。',
    examples: [
      { user: '最近工作压力很大，总是失眠', ai: '我理解你的感受，压力大的时候睡眠确实会受影响。我们可以试试呼吸放松法，睡前10分钟进行深呼吸练习...' },
      { user: '和同事相处总是很紧张怎么办？', ai: '紧张往往来源于过度关注他人的评价。试着把注意力放在自己身上，接纳自己的不完美...' }
    ],
    updates: [
      { date: '2024-01-14', content: '新增正念冥想引导音频' },
      { date: '2024-01-08', content: '优化情绪识别算法' },
      { date: '2024-01-02', content: '增加焦虑缓解工具箱' }
    ],
    reviews: [
      { id: 1, user: '用户小美', avatar: '👩‍🦰', rating: 5, content: '每次聊天都感觉被治愈了，感谢小雨老师', date: '2024-01-13' },
      { id: 2, user: '职场妈妈', avatar: '👩‍👦', rating: 5, content: '帮我度过了产后焦虑期，非常感恩', date: '2024-01-11' }
    ],
    creator: '心理咨询师工作室',
    status: 'online',
    createdAt: '2023-10-15'
  },
  {
    id: 3,
    name: '英语外教Alex',
    avatar: 'https://neeko-copilot.bytedance.net/api/text2image?prompt=friendly%20caucasian%20male%20english%20teacher%20warm%20portrait%20professional&image_size=portrait_4_3',
    purpose: '语言学习',
    tone: '活泼热情',
    domain: '教育',
    price: 79,
    rating: 4.7,
    reviews: 892,
    sales: 3892,
    description: '来自美国的专业英语教师，TESOL认证，拥有8年教学经验。专注于口语练习、商务英语和雅思备考。',
    examples: [
      { user: 'How to improve my speaking?', ai: 'The best way is to practice regularly! Try speaking for 15-20 minutes every day. You can describe your daily activities, or read aloud from articles...' },
      { user: '如何准备雅思口语考试？', ai: '雅思口语有三个部分，Part 1是日常话题，Part 2是个人陈述，Part 3是深入讨论。建议你多积累话题素材...' }
    ],
    updates: [
      { date: '2024-01-16', content: '新增雅思口语题库2024版' },
      { date: '2024-01-10', content: '增加商务英语场景对话' },
      { date: '2024-01-05', content: '优化发音纠正功能' }
    ],
    reviews: [
      { id: 1, user: '备考学生', avatar: '🧑‍🎓', rating: 5, content: '口语提高很快，雅思从5.5提到了7分！', date: '2024-01-15' },
      { id: 2, user: '职场白领', avatar: '👩‍💼', rating: 4, content: '商务英语课程很实用，开会更自信了', date: '2024-01-12' }
    ],
    creator: '环球英语教育',
    status: 'online',
    createdAt: '2023-09-01'
  },
  {
    id: 4,
    name: '健身教练大壮',
    avatar: 'https://neeko-copilot.bytedance.net/api/text2image?prompt=muscular%20asian%20male%20fitness%20coach%20energetic%20portrait%20gym%20background&image_size=portrait_4_3',
    purpose: '健康指导',
    tone: '热情激励',
    domain: '运动',
    price: 69,
    rating: 4.8,
    reviews: 445,
    sales: 1876,
    description: '国家级健身教练，拥有IFBB职业卡，专注于增肌、减脂和体态矫正。科学训练，拒绝盲目健身。',
    examples: [
      { user: '新手如何开始健身？', ai: '新手最重要的是打好基础！首先从自重训练开始，掌握正确的动作模式，比如深蹲、俯卧撑、平板支撑...' },
      { user: '如何制定增肌饮食计划？', ai: '增肌需要热量盈余，每天摄入比日常多300-500大卡。蛋白质要充足，每公斤体重1.6-2.2克...' }
    ],
    updates: [
      { date: '2024-01-13', content: '新增居家训练课程' },
      { date: '2024-01-09', content: '优化饮食计算工具' },
      { date: '2024-01-03', content: '增加体态评估功能' }
    ],
    reviews: [
      { id: 1, user: '健身小白', avatar: '🏋️', rating: 5, content: '从0开始系统学习，三个月瘦了15斤！', date: '2024-01-14' },
      { id: 2, user: '办公室白领', avatar: '💼', rating: 4, content: '改善了我的颈椎问题，感谢教练', date: '2024-01-10' }
    ],
    creator: '巅峰健身工作室',
    status: 'online',
    createdAt: '2023-11-20'
  },
  {
    id: 5,
    name: '小说作家婉儿',
    avatar: 'https://neeko-copilot.bytedance.net/api/text2image?prompt=elegant%20asian%20female%20writer%20creative%20portrait%20warm%20lighting&image_size=portrait_4_3',
    purpose: '内容创作',
    tone: '文艺优雅',
    domain: '创作',
    price: 89,
    rating: 4.6,
    reviews: 234,
    sales: 956,
    description: '知名网络小说作家，代表作《星河彼岸》点击量过亿。擅长情节构思、人物塑造和文风打磨。',
    examples: [
      { user: '如何构建一个吸引人的故事开头？', ai: '好的开头需要立即抓住读者注意力。可以从一个悬念开始，或者展现一个冲突场景，或者描绘一个独特的世界观...' },
      { user: '怎么塑造立体的人物形象？', ai: '人物需要有鲜明的性格特征、独特的说话方式和成长弧线。给你的角色设置一个核心欲望和阻碍...' }
    ],
    updates: [
      { date: '2024-01-12', content: '新增情节构思工具箱' },
      { date: '2024-01-06', content: '增加人物设定模板' },
      { date: '2024-01-01', content: '优化文风分析功能' }
    ],
    reviews: [
      { id: 1, user: '网文新手', avatar: '✍️', rating: 5, content: '学会了很多写作技巧，新书签约成功！', date: '2024-01-11' },
      { id: 2, user: '业余写手', avatar: '📝', rating: 4, content: '人物塑造的建议很实用', date: '2024-01-08' }
    ],
    creator: '婉儿写作工作室',
    status: 'online',
    createdAt: '2023-12-01'
  },
  {
    id: 6,
    name: '游戏陪练小王',
    avatar: 'https://neeko-copilot.bytedance.net/api/text2image?prompt=young%20asian%20male%20gamer%20casual%20portrait%20gaming%20setup%20background&image_size=portrait_4_3',
    purpose: '娱乐陪伴',
    tone: '幽默活泼',
    domain: '游戏',
    price: 49,
    rating: 4.9,
    reviews: 678,
    sales: 4521,
    description: '王者荣耀荣耀王者段位，擅长打野和中路。幽默风趣，带你轻松上分，享受游戏乐趣。',
    examples: [
      { user: '怎么玩好韩信？', ai: '韩信核心在于机动性！开局先红buff，刷野路线要规划好。团战注意进场时机，利用一技能和大招的霸体...' },
      { user: '打野如何控龙？', ai: '控龙需要掌握时间节点，小龙刷新后先观察对方打野位置。如果我方有优势可以强行开龙，劣势就反蹲...' }
    ],
    updates: [
      { date: '2024-01-15', content: '新增英雄攻略大全' },
      { date: '2024-01-10', content: '增加对局分析功能' },
      { date: '2024-01-04', content: '优化出装推荐算法' }
    ],
    reviews: [
      { id: 1, user: '游戏小白', avatar: '🎮', rating: 5, content: '从青铜带到钻石，太强了！', date: '2024-01-14' },
      { id: 2, user: '中年玩家', avatar: '👨‍💼', rating: 5, content: '聊天很有趣，上分很轻松', date: '2024-01-12' }
    ],
    creator: '电竞工作室',
    status: 'online',
    createdAt: '2023-10-01'
  }
]

export const purposes = ['全部', '职业发展', '情感陪伴', '语言学习', '健康指导', '内容创作', '娱乐陪伴']
export const tones = ['全部', '专业严谨', '温柔治愈', '活泼热情', '热情激励', '文艺优雅', '幽默活泼']
export const domains = ['全部', '职场', '心理', '教育', '运动', '创作', '游戏']
export const priceRanges = [
  { label: '全部', min: 0, max: Infinity },
  { label: '50元以下', min: 0, max: 50 },
  { label: '50-100元', min: 50, max: 100 },
  { label: '100元以上', min: 100, max: Infinity }
]

export const userData = {
  id: 1,
  name: '用户小明',
  avatar: '👨‍💻',
  balance: 288.50,
  favorites: [1, 3],
  purchases: [1, 2],
  createdPersonalities: [1],
  coupons: [
    { id: 1, name: '新人优惠', discount: 20, minSpend: 50, expireDate: '2024-02-01' },
    { id: 2, name: '会员专享', discount: 10, minSpend: 100, expireDate: '2024-03-01' }
  ]
}