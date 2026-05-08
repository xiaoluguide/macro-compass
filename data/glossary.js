/* ============================================
   Macro Compass · 术语词典
   覆盖 Unit 1-3 全部出现过的术语
   ============================================ */

const GLOSSARY = [
  /* ---------- Unit 1 ---------- */
  {
    en: 'Macroeconomics',
    zh: '宏观经济学',
    def: '研究人们在生产生活资料时如何彼此互动、与自然环境互动，以及这种互动如何随时间变化的学科。看的是"整片森林"，而不是"一棵树"。',
    unit: 1
  },
  {
    en: 'Aggregate demand',
    zh: '总需求',
    def: '一国所有主体（家庭 + 企业 + 政府 + 外国）在一段时期内对最终商品和服务的需求总量。也常用 Y 表示，等于 C + I + G + X − M。',
    unit: 1
  },
  {
    en: 'Business cycle',
    zh: '商业周期',
    def: 'GDP 增长率正负交替出现的现象 — 经济在"好时期"和"坏时期"之间摇摆。',
    unit: 1
  },
  {
    en: 'Inflation',
    zh: '通货膨胀',
    def: '经济中一般价格水平的上升。通常用 CPI 的变化或 GDP deflator 来衡量。',
    unit: 1
  },
  {
    en: 'Employment / Unemployment',
    zh: '就业 / 失业',
    def: '能不能找到工作。失业率是衡量经济健康的重要指标，受商业周期影响很大。',
    unit: 1
  },
  {
    en: 'Fiscal policy',
    zh: '财政政策',
    def: '政府通过"收税"和"花钱"来影响经济的政策工具。',
    unit: 1
  },
  {
    en: 'Monetary policy',
    zh: '货币政策',
    def: '中央银行通过"利率"和"货币供应"来影响经济的政策工具。',
    unit: 1
  },
  {
    en: 'Goods market',
    zh: '商品市场',
    def: '人们买卖商品和服务的市场（如超市、电商平台）。',
    unit: 1
  },
  {
    en: 'Labour market',
    zh: '劳动力市场',
    def: '工人卖时间和技能、企业雇人的市场。',
    unit: 1
  },
  {
    en: 'Financial market',
    zh: '金融市场',
    def: '钱、贷款、股票等金融产品流动的市场。',
    unit: 1
  },
  {
    en: 'Hockey-stick growth',
    zh: '"曲棍球棒"式增长',
    def: '自约 1700 年起，人均 GDP（以及人口、信息流通量）从几千年的水平横线突然向上拐弯的形态，因为像曲棍球的曲柄而得名。',
    unit: 1
  },
  {
    en: 'Industrial Revolution',
    zh: '工业革命',
    def: '约 1760-1840 年发生的技术革命，让生产摆脱"靠人力"的限制，开启了 hockey-stick 增长。',
    unit: 1
  },
  {
    en: 'Zero growth',
    zh: '零增长时代',
    def: '工业革命之前几千年人均 GDP 几乎不增长的时期。',
    unit: 1
  },
  {
    en: 'National accounts',
    zh: '国民账户',
    def: '一个国家用来度量"总产出和总支出"的统计系统。GDP 数据就来源于此。',
    unit: 1
  },
  {
    en: 'GDP (Gross Domestic Product)',
    zh: '国内生产总值',
    def: '一段时期内一个国家"总产出 / 总收入 / 总支出"的度量。三种角度计算结果相同。',
    unit: 1
  },
  {
    en: 'Circular flow model',
    zh: '循环流动模型',
    def: '展示家庭、企业、政府之间收入和支出循环流动的图，用来证明 GDP 三种计算方式的等价性。',
    unit: 1
  },
  {
    en: 'GDP per capita',
    zh: '人均 GDP',
    def: 'GDP 除以人口数。用来跨国 / 跨时比较"平均"经济规模。',
    unit: 1
  },
  {
    en: 'Growth rate',
    zh: '增长率',
    def: '某变量变化的相对幅度 = ΔGDP / 原 GDP。',
    unit: 1
  },
  {
    en: 'Disposable income',
    zh: '可支配收入',
    def: '居民实际可花的钱 = 总收入 − 税 + 政府转移支付（如失业救济、养老金）。注意：≠ GDP per capita。',
    unit: 1
  },
  {
    en: 'Technology',
    zh: '技术',
    def: '把投入 (inputs) 转换为产出 (output) 的过程 — 像做蛋糕的"配方"。',
    unit: 1
  },
  {
    en: 'Demographic transition',
    zh: '人口转型',
    def: '出生率下降速度超过死亡率下降速度的现象，使人口增长放缓。',
    unit: 1
  },
  {
    en: 'Institutions',
    zh: '制度',
    def: '治理产品和服务"生产 / 分配"的法律和社会习俗 — 一套大家默认的游戏规则。',
    unit: 1
  },
  {
    en: 'Capitalism',
    zh: '资本主义',
    def: '主要制度由"私有产权 + 市场 + 企业"三者构成的经济系统。',
    unit: 1
  },
  {
    en: 'Private property',
    zh: '私有产权',
    def: '对自己拥有物品的占有、使用和处置权。注意：不包括"空气、知识"等公共事物。',
    unit: 1
  },
  {
    en: 'Markets',
    zh: '市场',
    def: '人们通过它互利地交换产品和服务的方式。',
    unit: 1
  },
  {
    en: 'Firms',
    zh: '企业',
    def: '一种用投入生产产出、并设置"至少能覆盖成本"价格的商业组织。',
    unit: 1
  },
  {
    en: 'Specialization',
    zh: '专业化 / 分工',
    def: '让每个人或企业专注做有限的几件事。它依靠"市场"才能存在 — 因为你需要交换不生产的其他东西。',
    unit: 1
  },
  {
    en: 'Learning by doing',
    zh: '边做边学',
    def: '专业化提升生产率的原因之一：重复做的事会越来越熟练。',
    unit: 1
  },
  {
    en: 'Economies of scale',
    zh: '规模经济',
    def: '生产规模越大，单件成本越低 — 是专业化提升生产率的另一原因。',
    unit: 1
  },
  {
    en: 'Divergence in growth',
    zh: '增长分化',
    def: '不同国家增长速度差异巨大的现象。原因常常在于"制度的成败"和政治条件。',
    unit: 1
  },
  {
    en: 'Size of government',
    zh: '政府规模',
    def: '政府在经济中的"重要程度" — 通常用政府支出占 GDP 比重来衡量。',
    unit: 1
  },

  /* ---------- Unit 2 ---------- */
  {
    en: 'Economic model',
    zh: '经济模型',
    def: '对真实经济的简化表征，抓住与问题相关的本质特征，忽略不重要的细节。',
    unit: 2
  },
  {
    en: 'Equilibrium',
    zh: '均衡',
    def: '一种"自我维持"的状态：除非有外力推动，否则系统中我们关心的变量不会再变化。',
    unit: 2
  },
  {
    en: 'Ceteris paribus',
    zh: '其他条件不变',
    def: '拉丁文 "all other things being equal"。用于经济分析时把其他变量固定，集中分析一个因素 — 体现"少即是多"。',
    unit: 2
  },
  {
    en: 'Incentives',
    zh: '激励',
    def: '改变行为收益或成本的经济奖励 / 惩罚。',
    unit: 2
  },
  {
    en: 'Relative prices',
    zh: '相对价格',
    def: '一种东西相对于另一种东西的价格比例。它驱动企业的技术选择和家庭的消费决策。',
    unit: 2
  },
  {
    en: 'Economic rent',
    zh: '经济租金',
    def: '当前选择带来的好处 − 次优选择 (reservation option) 带来的好处。是"想要的额外好处"，不是"必须付出的成本"。',
    unit: 2
  },
  {
    en: 'Reservation option',
    zh: '次优 / 保留选项',
    def: '在比较经济租金时所参照的"下一个最好的备选方案"。',
    unit: 2
  },
  {
    en: 'Isocost line',
    zh: '等成本线',
    def: '所有成本相同的"投入组合"集合。在 (劳动, 煤炭) 平面上是一条直线，斜率 = − w/p。',
    unit: 2
  },
  {
    en: 'Isoquant',
    zh: '等产量线',
    def: '所有能产出相同数量的"投入组合"集合。在最优技术选择处，等量线斜率 = 等成本线斜率。',
    unit: 2
  },
  {
    en: 'MRTS (Marginal Rate of Technical Substitution)',
    zh: '边际技术替代率',
    def: '为了维持产出不变，多用 1 单位某投入需少用多少单位另一投入。最优解处 MRTS = 投入的相对价格。',
    unit: 2
  },
  {
    en: 'Innovation rent',
    zh: '创新租金',
    def: 'IR = π_c1 − π_c0。企业切换到新技术后获得的额外利润。',
    unit: 2
  },
  {
    en: 'Schumpeterian rents',
    zh: '熊彼特租金',
    def: '与 innovation rent 同义。第一批采用新技术的企业获得的"暂时性"超额利润。',
    unit: 2
  },
  {
    en: 'Creative destruction',
    zh: '创造性毁灭',
    def: 'Schumpeter 提出。旧技术和不肯适应的企业被新技术从市场上"扫走"的过程。例如柯达 vs 数码相机。',
    unit: 2
  },
  {
    en: 'Process innovation',
    zh: '工艺创新',
    def: '通过改进生产流程让同样投入产出更多 / 同样产出用更少投入。如 A → A′ 的优化。',
    unit: 2
  },
  {
    en: 'Production function',
    zh: '生产函数',
    def: 'Y = f(X)。给定一组投入下能生产的最大产出。',
    unit: 2
  },
  {
    en: 'Average product of labour',
    zh: '劳动平均产品',
    def: '产出 / 劳动 = 每个工人平均能产出多少。也叫劳动生产率。',
    unit: 2
  },
  {
    en: 'Diminishing average product of labour',
    zh: '劳动平均产品递减',
    def: '在土地等其他要素固定时，越多人在固定资源上工作，每人能产的越少。Malthus 模型的核心假设。',
    unit: 2
  },
  {
    en: 'Malthusian trap',
    zh: '马尔萨斯陷阱',
    def: '人口随生活水平上升而增加 + 平均劳动产品递减 + 缺乏抵消性的技术进步 → 人均收入被压回生存水平的长期均衡。',
    unit: 2
  },
  {
    en: 'Subsistence level',
    zh: '生存水平',
    def: '只能勉强维持生命的最低收入水平。Malthus 均衡的归宿。',
    unit: 2
  },
  {
    en: 'Labour productivity',
    zh: '劳动生产率',
    def: '产出 / 劳动。劳动平均产品的别称。',
    unit: 2
  },
  {
    en: 'Spinning Jenny',
    zh: '珍妮纺纱机',
    def: '1764 年（PPT 标 1767 为发明年）由 James Hargreaves 发明的纺纱机，让一个工人能同时纺多根线。',
    unit: 2
  },
  {
    en: 'Rotative steam engine',
    zh: '回转蒸汽机',
    def: '1781 年 James Watt 改进的蒸汽机，使能源能大规模代替人力，是工业革命的关键技术。',
    unit: 2
  },
  {
    en: 'The Great Escape',
    zh: '伟大逃离',
    def: '工业革命后，英国劳动生产率与真实工资同时持续上升，人类首次"逃出" Malthusian trap 的现象。',
    unit: 2
  },

  /* ---------- Unit 3 ---------- */
  {
    en: 'Recession',
    zh: '衰退',
    def: '产出下降，或低于潜在水平的时期。商业周期的下行阶段。',
    unit: 3
  },
  {
    en: 'Aggregate economy',
    zh: '总体经济',
    def: '从"宏观"看的整个经济整体，重点是 GDP 及其组成部分如何随时间变化。',
    unit: 3
  },
  {
    en: 'Consumption (C)',
    zh: '消费',
    def: '家庭对所有消费品和服务的支出。GDP 的最大组成部分。',
    unit: 3
  },
  {
    en: 'Investment (I)',
    zh: '投资',
    def: '企业对新生产的资本品（厂房、设备、住宅）的支出。GDP 中波动最大的部分。',
    unit: 3
  },
  {
    en: 'Government spending (G)',
    zh: '政府支出',
    def: '政府购买商品和服务的支出（不含转移支付）。比投资更平稳。',
    unit: 3
  },
  {
    en: 'Net exports (X − M)',
    zh: '净出口',
    def: '出口 − 进口。反映本国对外贸易顺差或逆差。',
    unit: 3
  },
  {
    en: 'Transfer payments',
    zh: '转移支付',
    def: '政府给居民的"无偿"支付（失业救济、养老金）。它不计入 G，但接受者花掉后会进入 C。',
    unit: 3
  },
  {
    en: 'Exports (X)',
    zh: '出口',
    def: '本国生产、卖给外国的商品和服务。',
    unit: 3
  },
  {
    en: 'Imports (M)',
    zh: '进口',
    def: '外国生产、本国消费的商品和服务。从 GDP 中扣除以保证只统计本国生产。',
    unit: 3
  },
  {
    en: 'CPI (Consumer Price Index)',
    zh: '消费者价格指数',
    def: '基于一篮子代表性消费品（含消费税）的"生活成本"指数。CPI 的变化是最常用的通胀度量。',
    unit: 3
  },
  {
    en: 'GDP deflator',
    zh: 'GDP 平减指数',
    def: '名义 GDP / 实际 GDP。衡量本国生产产出的整体价格水平，跟踪 C / I / G / NX 的价格变化。',
    unit: 3
  },
  {
    en: 'Nominal GDP',
    zh: '名义 GDP',
    def: '以"当期价格"计算的 GDP — 包含了价格变动的影响。',
    unit: 3
  },
  {
    en: 'Real GDP',
    zh: '实际 GDP',
    def: '以"基年价格"计算的 GDP，剥离了价格变动 — 用来真正比较"产量"。',
    unit: 3
  },
  {
    en: 'Shock',
    zh: '冲击',
    def: '引起 GDP 波动的意外事件，如疫情、极端天气、战争。可分为家庭冲击 vs 经济范围冲击。',
    unit: 3
  },
  {
    en: 'Self-insurance',
    zh: '自我保险',
    def: '家庭通过储蓄和借贷应对冲击的方式，不需要其他主体参与。',
    unit: 3
  },
  {
    en: 'Co-insurance',
    zh: '共同保险',
    def: '通过社会网络（亲友）或政府（社保、福利）共同分担冲击的方式。经济范围冲击下效力下降但更必要。',
    unit: 3
  },
  {
    en: 'Smoothing consumption',
    zh: '平滑消费',
    def: '家庭基于一辈子的消费计划来对冲短期收入波动 — 永久冲击调整长期消费，临时冲击不调整。',
    unit: 3
  },
  {
    en: 'Credit constraints',
    zh: '信贷约束',
    def: '能借多少 / 是否能借都受到限制 — 阻碍家庭平滑消费的最重要因素之一。',
    unit: 3
  },
  {
    en: 'Weakness of will',
    zh: '意志薄弱',
    def: '即使知道未来需要钱也无法承诺现在储蓄的现象。导致冲击时没有"缓冲垫"。',
    unit: 3
  },
  {
    en: 'Capacity utilization',
    zh: '产能利用率',
    def: '企业实际产出占其最大可能产出的比例。高利用率 → 鼓励投资。',
    unit: 3
  },
  {
    en: 'Virtuous circle',
    zh: '良性循环',
    def: '高需求 → 高产能利用 → 鼓励投资 → 更多需求 ……，形成上升螺旋。',
    unit: 3
  },
  {
    en: 'Vicious circle',
    zh: '恶性循环',
    def: '低需求 → 低产能利用 → 抑制投资雇佣 → 更少需求 ……，形成下降螺旋。',
    unit: 3
  },
  {
    en: 'Business confidence',
    zh: '商业信心',
    def: '企业对未来经济前景的信心程度。它与投资几乎同步波动。',
    unit: 3
  },
  {
    en: 'Volatility',
    zh: '波动性',
    def: '某经济变量在时间上变化的剧烈程度。低收入国家投资的波动性远高于高收入国家。',
    unit: 3
  },
  {
    en: 'Kurzarbeit',
    zh: '短时工作制',
    def: '德国的政策工具：政府补贴工资让员工"少工作但不失业"。在 2009 金融危机和 COVID-19 期间成功阻止了"冲击放大"链条。',
    unit: 3
  },

  /* ---------- Unit 4 ---------- */
  {
    en: 'Autonomous consumption',
    zh: '自主消费',
    def: '即使收入为 0，家庭也会花的固定金额（房租 / 口粮等基本支出）。消费函数中的常数项 c₀。',
    unit: 4
  },
  {
    en: 'Consumption function',
    zh: '消费函数',
    def: 'C = c₀ + c₁·Y。把家庭消费分成"自主消费 + 依赖收入消费"两部分。',
    unit: 4
  },
  {
    en: 'Marginal propensity to consume (MPC)',
    zh: '边际消费倾向',
    def: '收入每增加 1 元，被消费的部分（c₁）。是消费函数的斜率。MPC < 1 意味着部分新增收入会被储蓄。',
    unit: 4
  },
  {
    en: 'Aggregate Demand function',
    zh: '总需求函数',
    def: 'AD = C + I + G + X − M。表示经济中"想花的总金额"。是 Unit 4 的核心建模工具。',
    unit: 4
  },
  {
    en: 'Goods market equilibrium',
    zh: '商品市场均衡',
    def: 'Y = AD。即"产出 = 总需求"。在 AD–45° 图中是 AD 线和 45° 线的交点。',
    unit: 4
  },
  {
    en: 'Multiplier',
    zh: '乘数',
    def: '总产出变化 / 初始支出变化。衡量"一颗石子激起的所有涟漪加起来有多大"。乘数 > 1 是常态。',
    unit: 4
  },
  {
    en: 'Multiplier process',
    zh: '乘数过程',
    def: '初始支出冲击通过"我的支出 = 你的收入"的循环往复地放大或缩小，最终累积成的总产出变化。',
    unit: 4
  },
  {
    en: 'Precautionary saving',
    zh: '预防性储蓄',
    def: '家庭增加储蓄以恢复财富到目标水平 → 消费下降。当未来收入预期下降或财富缩水时触发。',
    unit: 4
  },
  {
    en: 'Target wealth',
    zh: '目标财富',
    def: '家庭努力维持的财富水平。当实际财富低于目标时，家庭会增加储蓄 / 削减消费。',
    unit: 4
  },
  {
    en: 'Total broad wealth',
    zh: '总广义财富',
    def: '包括 (1) 预期未来工作收入；(2) 金融财富；(3) 房屋净值（home equity）。',
    unit: 4
  },
  {
    en: 'Home equity',
    zh: '房屋净值',
    def: '房屋市价 − 抵押贷款余额。是家庭财富的重要组成，房价波动通过它直接影响消费。',
    unit: 4
  },
  {
    en: "Owner's discount rate (ρ)",
    zh: '所有者折现率',
    def: '"我自己有钱不投这个能赚多少？" 是企业评估自有资金机会成本的利率。',
    unit: 4
  },
  {
    en: 'Net profit rate on investment (p)',
    zh: '投资净利润率',
    def: '投资项目本身能产生的净利润率。当 p > ρ 且 p > r 时企业才会投资。',
    unit: 4
  },
  {
    en: 'Aggregate investment function',
    zh: '总投资函数',
    def: '把所有企业的投资决定加总，显示总投资支出如何依赖 r 和 p。实证上对利率不太敏感。',
    unit: 4
  },
  {
    en: 'Supply effect',
    zh: '供给效应',
    def: '在给定项目集下，预期利润率 p 上升（如成本下降、新技术）。推动总投资增加。',
    unit: 4
  },
  {
    en: 'Demand effect',
    zh: '需求效应',
    def: '每个项目的所需产能（desired capacity）增加（如未来需求被看好）。也会推动总投资增加。',
    unit: 4
  },
  {
    en: 'Fiscal multiplier',
    zh: '财政乘数',
    def: '政府支出初始变化引起的总产出变化（直接 + 间接）。说明"政府花 1 元，GDP 最终涨多少"。',
    unit: 4
  },
  {
    en: 'Marginal propensity to import (m)',
    zh: '边际进口倾向',
    def: '每多 1 元家庭收入中花在进口品上的比例。m 越大，乘数效应越小（漏出更多）。',
    unit: 4
  },
  {
    en: 'Automatic stabilizers',
    zh: '自动稳定器',
    def: '不需要主动决策就能减弱经济波动的工具：累进税、失业救济等。经济好则收紧、经济差则放松。',
    unit: 4
  },
  {
    en: 'Fiscal stimulus',
    zh: '财政刺激',
    def: '政府通过增加支出 / 减税来主动支撑总需求。通常在衰退时使用，效果通过乘数放大。',
    unit: 4
  },
  {
    en: 'Paradox of thrift',
    zh: '节俭悖论',
    def: '当所有家庭同时努力增加储蓄时，总收入反而下降，结果总储蓄并不会增加。是 Unit 4 的标志性概念。',
    unit: 4
  },
  {
    en: 'Fallacy of composition',
    zh: '合成谬误',
    def: '"对一部分（单个家庭）成立的，不一定对整体（经济）成立。" 节俭悖论背后的更普遍逻辑。',
    unit: 4
  },
  {
    en: 'Keynesian policy',
    zh: '凯恩斯政策',
    def: '衰退时政府增加转移、减税、增支，以刺激总需求。预算赤字短期上升，但避免深度衰退。',
    unit: 4
  },
  {
    en: 'Austerity',
    zh: '紧缩政策',
    def: '衰退时政府减支增税。对单个家庭看似"省钱"，但所有人（含政府）一起做时反而加重衰退。',
    unit: 4
  },
  {
    en: 'Crowding out',
    zh: '挤出效应',
    def: '在资源充分就业时，政府支出 1% 上升会挤掉一些私人支出（例：政府多招人，从私营部门挖走工人）。',
    unit: 4
  },
  {
    en: 'Budget balance',
    zh: '预算平衡',
    def: 'BB = T − G。政府收的钱（税收）减去花的钱。BB > 0 盈余 / BB < 0 赤字。',
    unit: 4
  },
  {
    en: 'Budget deficit',
    zh: '预算赤字',
    def: 'G > T，政府花的比收的多。需要发债融资。',
    unit: 4
  },
  {
    en: 'Budget surplus',
    zh: '预算盈余',
    def: 'G < T，政府收的比花的多。可以用来还债、降低债务比率。',
    unit: 4
  },
  {
    en: 'Primary budget deficit',
    zh: '基本预算赤字',
    def: '政府收入 − 支出，但不包括对债务的利息支付。是衡量"新增"财政压力的核心指标。',
    unit: 4
  },
  {
    en: 'Government debt',
    zh: '政府债务',
    def: '至今卖出的所有债券之和 − 已到期债券。可以通过发新债"滚动"，不必一次还清。',
    unit: 4
  },
  {
    en: 'Sovereign debt crisis',
    zh: '主权债务危机',
    def: '政府债券被市场认为有违约风险时发生。利率飙升 → 借新债更贵 → 财政更紧（恶性循环）。2010 欧债危机典型案例。',
    unit: 4
  },
  {
    en: 'Debt-to-GDP ratio',
    zh: '债务 / GDP 比率',
    def: '政府债务相对经济规模的衡量。下降条件：基本盈余 / GDP 增速 > 债务增速 / 高通胀。',
    unit: 4
  },
  {
    en: 'The Great Depression',
    zh: '大萧条',
    def: '1929 起源于美国的全球性深度衰退。投资崩盘 + 自主消费崩盘 → AD 双重下移。Unit 4 的核心案例。',
    unit: 4
  },
  {
    en: 'Great Moderation',
    zh: '大稳定时期',
    def: '约 1980s–2007 期间，发达国家经济波动相对温和的时期。一个解释是"政府变大"自动平滑了波动。',
    unit: 4
  }
];

window.GLOSSARY = GLOSSARY;
