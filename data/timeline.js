/* ============================================
   Macro Compass · 历史时间线
   1264 - 1928，覆盖三节课提到的所有人物 / 事件
   ============================================ */

const TIMELINE = [
  // ---------- Pre-Industrial 时期 ----------
  {
    year: 1264,
    type: 'data',
    icon: '📊',
    title: '伦敦真实工资数据起点',
    desc: '老师 Page 5 用的"七个世纪真实工资图"从 1264 年开始，覆盖 Malthusian trap 时期。',
    unit: 2
  },
  {
    year: 1650,
    type: 'event',
    icon: '🏴󠁧󠁢󠁥󠁮󠁧󠁿',
    title: '英国增长起飞',
    desc: '英国是第一个开始"持续经济增长"的国家。其他国家会在不同时间陆续起飞。',
    unit: 1
  },

  // ---------- Industrial Revolution 工业革命 ----------
  {
    year: 1700,
    type: 'event',
    icon: '🏒',
    title: 'Hockey-stick 起点',
    desc: '人均 GDP / 人口 / 信息流通量 都开始从几千年的水平横线突然向上拐弯。',
    unit: 1
  },
  {
    year: 1723,
    type: 'person',
    icon: '🧑‍🦰',
    title: 'Adam Smith 出生',
    desc: '现代经济学奠基人之一。"Smith 时期"在课本里指代工业革命后人均收入开始增长的时代。',
    unit: 2
  },
  {
    year: 1736,
    type: 'person',
    icon: '🧑‍🔧',
    title: 'James Watt 出生',
    desc: '苏格兰工程师。1781 年改进的回转蒸汽机让能源大规模代替人力。',
    unit: 2
  },
  {
    year: 1760,
    type: 'event',
    icon: '⚙️',
    title: '工业革命开始',
    desc: '英国进入持续的技术变革期，劳动生产率与真实工资同时起飞。',
    unit: 2
  },
  {
    year: 1764,
    type: 'tech',
    icon: '🧵',
    title: 'Spinning Jenny · 珍妮纺纱机',
    desc: 'James Hargreaves 发明（PPT Page 41 标 1764，Page 26 标 1767）。让一个工人能同时纺多根线。',
    unit: 2
  },
  {
    year: 1766,
    type: 'person',
    icon: '🧑‍🦱',
    title: 'Thomas Malthus 出生',
    desc: '英国牧师 + 经济学家。提出 Malthus 模型，预言人口扩张会把人均收入压回生存水平。',
    unit: 2
  },
  {
    year: 1781,
    type: 'tech',
    icon: '🚂',
    title: "Watt's 回转蒸汽机",
    desc: 'James Watt 改进的可旋转式蒸汽机。让能源能驱动各种机械，是工业革命的关键技术。',
    unit: 2
  },
  {
    year: 1798,
    type: 'event',
    icon: '📕',
    title: 'Malthus 发表《人口论》',
    desc: '"An Essay on the Principle of Population" 阐述人口与食物供给的关系。',
    unit: 2,
    optional: true
  },

  // ---------- Factory Acts 工厂法 ----------
  {
    year: 1833,
    type: 'policy',
    icon: '⚖️',
    title: 'Factory Act',
    desc: '禁止 9 岁以下儿童做工。劳动条件开始受法律保护。',
    unit: 2
  },
  {
    year: 1834,
    type: 'person',
    icon: '🕯️',
    title: 'Malthus 逝世',
    desc: '没有亲眼看到工业革命推翻他的预言。',
    unit: 2,
    optional: true
  },
  {
    year: 1844,
    type: 'policy',
    icon: '⚖️',
    title: 'Factory Act',
    desc: '儿童每天最多工作 6.5 小时。',
    unit: 2
  },
  {
    year: 1847,
    type: 'policy',
    icon: '⚖️',
    title: 'Ten Hours Act',
    desc: '限制妇女与儿童工时为每天 10 小时。',
    unit: 2
  },

  // ---------- 后工业革命 ----------
  {
    year: 1870,
    type: 'event',
    icon: '🇯🇵',
    title: '日本增长起飞',
    desc: '约从 1870 年起，明治维新后日本走上工业化道路。',
    unit: 1
  },
  {
    year: 1883,
    type: 'person',
    icon: '🧑‍🎓',
    title: 'Joseph Schumpeter 出生',
    desc: '奥地利-美国经济学家。提出"创新"与"创造性毁灭"。',
    unit: 2
  },
  {
    year: 1891,
    type: 'tech',
    icon: '💧',
    title: 'Fisher 水力经济模型',
    desc: 'Irving Fisher 在博士论文里造的真实液压模型，3 个消费者 + 3 种商品，用液体流动表示经济。',
    unit: 2
  },
  {
    year: 1898,
    type: 'person',
    icon: '🧑‍🎓',
    title: 'Lionel Robbins 出生',
    desc: '英国经济学家。1932 年给经济学下了经典定义："研究人在稀缺、可替代用途的资源中达成目的的行为"。',
    unit: 1
  },

  // ---------- 20 世纪 ----------
  {
    year: 1918,
    type: 'policy',
    icon: '🗳️',
    title: '英国全体男性获选举权',
    desc: '一战后进一步扩大选举权范围。',
    unit: 2
  },
  {
    year: 1928,
    type: 'policy',
    icon: '🗳️',
    title: '英国普选权',
    desc: '女性也获得投票权，民主进入新阶段。',
    unit: 2
  },
  {
    year: 1932,
    type: 'event',
    icon: '📖',
    title: 'Robbins 经济学定义',
    desc: '"Economics is the science which studies human behaviour as a relationship between ends and scarce means which have alternative uses."',
    unit: 1
  },
  {
    year: 1942,
    type: 'event',
    icon: '🌪️',
    title: 'Schumpeter 提出"创造性毁灭"',
    desc: '在《资本主义、社会主义与民主》中阐述：旧技术与不肯适应的企业被新技术从市场上"扫走"。',
    unit: 2,
    optional: true
  },
  {
    year: 1950,
    type: 'person',
    icon: '🕯️',
    title: 'Schumpeter 逝世',
    desc: '"Innovation 是技术或组织新事物的市场引入，而不仅仅是发明。"',
    unit: 2
  },
  {
    year: 1956,
    type: 'tech',
    icon: '💾',
    title: 'IBM Model 350',
    desc: '世界第一台商用磁盘存储器，容量仅 5 MB。今天一张 Micro SD 卡可以存约 4 万倍。',
    unit: 1
  },
  {
    year: 2009,
    type: 'policy',
    icon: '🇩🇪',
    title: '德国 Kurzarbeit (短时工作制)',
    desc: '金融危机期间，政府补贴让员工"少工作但不失业"。成功打断了"冲击放大"的链条。',
    unit: 3
  },
  {
    year: 2020,
    type: 'event',
    icon: '😷',
    title: 'COVID-19 大流行',
    desc: '全球经济范围冲击。德国再次启用 Kurzarbeit；欧元区商业信心断崖式下跌。',
    unit: 3
  },
  {
    year: 2022,
    type: 'event',
    icon: '⚡',
    title: '俄乌战争',
    desc: '叠加 COVID 后又一次冲击欧元区商业信心。',
    unit: 3
  },

  /* ---------- Unit 4 相关 ---------- */
  {
    year: 1929,
    type: 'event',
    icon: '💥',
    title: '大萧条开始 · The Great Depression',
    desc: 'Unit 4 的核心案例。AD 双重下移：(1) 投资 I 崩盘；(2) 自主消费 c₀ 崩盘（股市崩 + 银行危机 + 信贷崩 + 悲观情绪）。GDP 1929-1933 跌约 30%。',
    unit: 4
  },
  {
    year: 1936,
    type: 'event',
    icon: '📕',
    title: 'Keynes 发表《通论》',
    desc: '凯恩斯的《就业、利息和货币通论》提出政府应在衰退时增支减税以稳住总需求。Unit 4 的"乘数 + 财政政策"理论根基。',
    unit: 4
  },
  {
    year: 1945,
    type: 'event',
    icon: '🕊️',
    title: '二战结束',
    desc: '英国 / 美国 政府债务 / GDP 比率均达到史高（英国 ~250%）。但战后 GDP 增长 + 通胀让比率慢慢降下来。',
    unit: 4
  },
  {
    year: 1980,
    type: 'event',
    icon: '🌅',
    title: 'Great Moderation 开始',
    desc: '1980s-2007 发达国家经济波动相对温和的时期。"政府变大"自动平滑波动是一个解释。',
    unit: 4
  },
  {
    year: 2008,
    type: 'event',
    icon: '🏦',
    title: '全球金融危机',
    desc: '雷曼破产引发的全球衰退。各国债务 / GDP 比率大幅上升。一个标志：Great Moderation 终结。',
    unit: 4
  },
  {
    year: 2010,
    type: 'event',
    icon: '🇪🇺',
    title: '欧债危机 (Sovereign Debt Crisis)',
    desc: '爱尔兰 / 希腊 / 西班牙 / 葡萄牙（PIGS）政府债券利率飙升，违约风险大幅重新定价。Unit 4 主权债务危机的经典案例。',
    unit: 4
  },
  {
    year: 2010,
    type: 'policy',
    icon: '✂️',
    title: '欧洲紧缩政策时期',
    desc: '2010-2015 多国实施 Austerity（减支增税）→ 衰退期延长、失业率高。验证了"对个人成立的不对整体成立"。',
    unit: 4
  },
  {
    year: 2020,
    type: 'policy',
    icon: '💸',
    title: 'COVID 财政刺激',
    desc: '美 / 德 / 日等国实施史无前例的财政刺激（直接发钱 + 失业补助 + 工资补贴）。结果恢复比 2008 快得多，但债务大幅上升。',
    unit: 4
  }
];

window.TIMELINE = TIMELINE;
