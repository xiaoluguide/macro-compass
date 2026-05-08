/* ============================================
   Macro Compass · 公式手册
   ============================================ */

const FORMULAS = [
  /* ---------- Unit 1 ---------- */
  {
    id: 'f1-1',
    unit: 1,
    name: 'GDP 增长率',
    nameEn: 'GDP Growth Rate',
    tex: 'g = \\dfrac{\\Delta \\text{GDP}}{\\text{GDP}_{\\text{原}}}',
    meaning: 'GDP 在两个时点之间相对变化了多少。',
    symbols: [
      { sym: 'g', desc: '增长率（百分比）' },
      { sym: 'ΔGDP', desc: '新 GDP − 旧 GDP（变化量）' },
      { sym: 'GDP_原', desc: '基期（旧）的 GDP 水平' }
    ],
    when: '比较经济增长速度时；衡量国家"长大"的快慢。',
    example: '若 2024 年 GDP 是 100，2025 年 GDP 是 103，则 g = 3 / 100 = 3%。'
  },
  {
    id: 'f1-2',
    unit: 1,
    name: '可支配收入',
    nameEn: 'Disposable Income',
    tex: '\\text{Disposable Income} = \\text{Total Income} - \\text{Taxes} + \\text{Government Transfers}',
    meaning: '居民"实际能花"的钱。',
    symbols: [
      { sym: 'Total Income', desc: '总收入（工资 + 投资收益等）' },
      { sym: 'Taxes', desc: '需要交的税' },
      { sym: 'Government Transfers', desc: '政府转移支付（失业救济、养老金等）' }
    ],
    when: '衡量"个人手里实际有多少钱可花" — 注意 ≠ GDP per capita！',
    example: '工资 5000 + 福利 200 − 税 800 = 4400 元的可支配收入。'
  },

  /* ---------- Unit 2 ---------- */
  {
    id: 'f2-1',
    unit: 2,
    name: '企业利润',
    nameEn: 'Profit',
    tex: '\\pi = \\text{Revenue} - \\text{Cost}',
    meaning: '企业的利润等于收入减成本 — 最朴素的公式。',
    symbols: [
      { sym: 'π', desc: '利润 (profit)' },
      { sym: 'Revenue', desc: '销售收入' },
      { sym: 'Cost', desc: '所有生产成本' }
    ],
    when: '当我们假设企业"利润最大化"，等价于"成本最小化"。',
    example: '某企业卖布得 200 英镑，成本 80 英镑 → 利润 120 英镑。'
  },
  {
    id: 'f2-2',
    unit: 2,
    name: '生产成本',
    nameEn: 'Cost Function',
    tex: 'c = wL + pR',
    meaning: '总成本 = 工资 × 工人数 + 煤价 × 煤炭吨数。',
    symbols: [
      { sym: 'c', desc: '总成本' },
      { sym: 'w', desc: '工资 (wage)' },
      { sym: 'L', desc: '工人数 (labour)' },
      { sym: 'p', desc: '煤炭单价 (price of coal per tonne)' },
      { sym: 'R', desc: '煤炭使用量（吨）' }
    ],
    when: '分析企业用什么"技术配方"生产时。是 isocost 线方程的来源。',
    example: '若 w=£10、p=£20、L=4、R=2，则 c = 4×10 + 2×20 = £80。'
  },
  {
    id: 'f2-3',
    unit: 2,
    name: '等成本线斜率',
    nameEn: 'Slope of Isocost',
    tex: '\\text{slope of isocost} = -\\dfrac{w}{p}',
    meaning: '在"工人 × 煤"平面上，等成本线的斜率等于"负的相对价格"。',
    symbols: [
      { sym: 'w', desc: '工资' },
      { sym: 'p', desc: '煤价' }
    ],
    when: '当相对价格 (w/p) 改变，斜率变化 → 企业可能切换最优技术。',
    example: 'w=10、p=20 → 斜率 -1/2（线平）；w=10、p=5 → 斜率 -2（线陡）。'
  },
  {
    id: 'f2-4',
    unit: 2,
    name: '经济租金',
    nameEn: 'Economic Rent',
    tex: '\\text{Economic Rent} = \\text{Benefit (chosen)} - \\text{Benefit (next best)}',
    meaning: '当前选择带来的好处 减去 次优选择带来的好处。',
    symbols: [
      { sym: 'Benefit (chosen)', desc: '当前选项的收益' },
      { sym: 'Benefit (next best)', desc: '"reservation option"（次优选项）的收益' }
    ],
    when: '衡量"选 A 而不是 B 多赚了多少"。区别于沉没成本与机会成本。',
    example: '选 A 技术成本 £40，选 B 技术成本 £50，则切换 A → B 的经济租金 = 10。'
  },
  {
    id: 'f2-5',
    unit: 2,
    name: '创新租金 / 熊彼特租金',
    nameEn: 'Innovation Rent (Schumpeterian)',
    tex: 'IR = \\pi_{c_1} - \\pi_{c_0}',
    meaning: '采用新技术后利润 减 用旧技术利润 = 创新带来的额外利润。',
    symbols: [
      { sym: 'IR', desc: '创新租金 (Innovation Rent)' },
      { sym: 'π_c1', desc: '使用新成本 c1 时的利润' },
      { sym: 'π_c0', desc: '使用旧成本 c0 时的利润' }
    ],
    when: '解释为什么企业有动力采用新技术；解释 Schumpeter "创造性毁灭" 背后的激励。',
    example: '若新技术让成本从 £80 降到 £40，多出来的 £40 就是创新租金。'
  },
  {
    id: 'f2-6',
    unit: 2,
    name: '生产函数',
    nameEn: 'Production Function',
    tex: 'Y = f(X)',
    meaning: '给定一组输入 X，能生产出的最大产出 Y。',
    symbols: [
      { sym: 'Y', desc: '产出 (output)' },
      { sym: 'X', desc: '所有投入 (inputs)' },
      { sym: 'f(·)', desc: '描述"投入→产出"关系的函数' }
    ],
    when: 'Malthus 模型的核心工具。曲线的斜率 = 平均劳动产品。',
    example: '若 1 个工人能产 10 单位粮食，2 个工人产 18 单位 — 斜率从 10 降到 9（递减）。'
  },
  {
    id: 'f2-7',
    unit: 2,
    name: '劳动生产率',
    nameEn: 'Labour Productivity',
    tex: '\\text{Labour Productivity} = \\dfrac{\\text{Output}}{\\text{Labour}}',
    meaning: '每个工人平均能生产多少 — 即"劳动平均产品"。',
    symbols: [
      { sym: 'Output', desc: '总产出' },
      { sym: 'Labour', desc: '总劳动投入' }
    ],
    when: 'Malthus 模型中描述"为什么人多了反而每人变穷"。',
    example: '100 单位粮食给 10 个人种 → 生产率 = 10；给 20 个人种 → 生产率 = 5。'
  },

  /* ---------- Unit 3 ---------- */
  {
    id: 'f3-1',
    unit: 3,
    name: 'GDP 公式（最重要！）',
    nameEn: 'GDP Identity',
    tex: '\\text{GDP} = Y = C + I + G + X - M',
    meaning: 'GDP 等于消费 + 投资 + 政府支出 + 净出口。也叫"总需求 (Aggregate Demand)"。',
    symbols: [
      { sym: 'Y', desc: 'GDP / 总需求' },
      { sym: 'C', desc: 'Consumption（消费）' },
      { sym: 'I', desc: 'Investment（投资 — 资本品支出）' },
      { sym: 'G', desc: 'Government spending（政府支出，不含转移支付）' },
      { sym: 'X', desc: 'Exports（出口）' },
      { sym: 'M', desc: 'Imports（进口）' }
    ],
    when: '一切宏观分析的起点。考试必考。',
    example: '某国 C=600、I=200、G=150、X=100、M=80 → GDP = 600+200+150+100−80 = 970。'
  },
  {
    id: 'f3-2',
    unit: 3,
    name: 'GDP 平减指数',
    nameEn: 'GDP Deflator',
    tex: '\\text{GDP Deflator} = \\dfrac{\\text{Nominal GDP}}{\\text{Real GDP}}',
    meaning: '反映本国生产产出的"整体价格水平"。',
    symbols: [
      { sym: 'Nominal GDP', desc: '名义 GDP — 用当期价格计算' },
      { sym: 'Real GDP', desc: '实际 GDP — 用基年价格计算' }
    ],
    when: '需要比较"真实产量"vs"价格上涨"时；跨国 / 跨时比较 GDP。',
    example: '名义 GDP=110，实际 GDP=100 → deflator = 1.10，意味着平均价格上涨了 10%。'
  },

  /* ---------- Unit 4 ---------- */
  {
    id: 'f4-1',
    unit: 4,
    name: '消费函数',
    nameEn: 'Consumption Function',
    tex: 'C = c_0 + c_1 \\cdot Y',
    meaning: '把家庭消费拆成"自主消费 + 依赖收入消费"两部分。',
    symbols: [
      { sym: 'C', desc: '总消费' },
      { sym: 'c₀', desc: '自主消费 (autonomous consumption) — 收入为 0 也会花' },
      { sym: 'c₁', desc: '边际消费倾向 MPC — 多 1 元收入花掉的比例 (0 < c₁ < 1)' },
      { sym: 'Y', desc: '收入' }
    ],
    when: '建立 AD 模型的第一步。也是分析"消费如何对冲击反应"的工具。',
    example: '若 c₀ = 200, c₁ = 0.7, Y = 1000 → C = 200 + 0.7 × 1000 = 900。'
  },
  {
    id: 'f4-2',
    unit: 4,
    name: '商品市场均衡',
    nameEn: 'Goods Market Equilibrium',
    tex: 'Y = AD',
    meaning: '产出等于总需求 — 当 AD 模型达到稳定状态时的条件。',
    symbols: [
      { sym: 'Y', desc: '产出（也是 GDP / 总收入）' },
      { sym: 'AD', desc: '总需求 = C + I (+ G + X − M)' }
    ],
    when: '画 AD 图时，均衡点是 AD 曲线与 45° 线的交点。',
    example: '若 AD = 200 + 0.7Y → 均衡 Y* = 200 + 0.7Y* → Y* ≈ 666.67。'
  },
  {
    id: 'f4-3',
    unit: 4,
    name: '简单乘数',
    nameEn: 'Simple Multiplier',
    tex: 'k = \\dfrac{1}{1 - c_1}',
    meaning: '在最简单的封闭无政府模型里，乘数 = 1 / (1 − MPC)。',
    symbols: [
      { sym: 'k', desc: '乘数' },
      { sym: 'c₁', desc: '边际消费倾向 MPC' }
    ],
    when: '估算"投资 / 政府支出冲击"会让 GDP 总变化多少。',
    example: 'MPC = 0.7 → k = 1/(1−0.7) = 1/0.3 ≈ 3.33。即政府花 1 元，GDP 最终涨约 3.33 元。'
  },
  {
    id: 'f4-4',
    unit: 4,
    name: '预算平衡',
    nameEn: 'Budget Balance',
    tex: 'BB = T - G',
    meaning: '政府收的钱（税收）减去花的钱（支出）。',
    symbols: [
      { sym: 'BB', desc: '预算平衡 (Budget Balance)' },
      { sym: 'T', desc: '总税收 (含转移支付的净税)' },
      { sym: 'G', desc: '政府购买商品和服务的支出（不含转移）' }
    ],
    when: '判断财政状态：BB > 0 盈余 / BB = 0 平衡 / BB < 0 赤字。',
    example: 'T = 800、G = 950 → BB = −150（赤字）。需要发 150 元债券融资。'
  },
  {
    id: 'f4-5',
    unit: 4,
    name: '基本预算赤字',
    nameEn: 'Primary Budget Deficit',
    tex: '\\text{Primary Deficit} = G - T \\quad (\\text{when } G > T)',
    meaning: '不包括对债务利息支付的"纯"赤字 — 衡量新增财政压力。',
    symbols: [
      { sym: 'G', desc: '政府支出' },
      { sym: 'T', desc: '税收' }
    ],
    when: '分析债务可持续性时使用 — 如果 primary deficit 长期存在，债务会越滚越大。',
    example: '某国 G = 950、T = 850 → Primary deficit = 100。'
  },
  {
    id: 'f4-6',
    unit: 4,
    name: '企业投资准则',
    nameEn: 'Investment Decision Rule',
    tex: 'p > \\rho \\quad \\text{且} \\quad p > r',
    meaning: '投资项目利润率必须同时高过自有资金的机会成本（ρ）和借钱的利率（r）。',
    symbols: [
      { sym: 'p', desc: '投资净利润率 (net profit rate on investment)' },
      { sym: 'ρ (rho)', desc: '所有者折现率 — 自有资金的机会成本' },
      { sym: 'r', desc: '资产 / 借款利率' }
    ],
    when: '判断企业是否会执行某投资项目。',
    example: 'p = 8%、ρ = 5%、r = 4% → 满足两个条件，投资。若 r 涨到 9%，则 r > p，停止投资。'
  }
];

window.FORMULAS = FORMULAS;
