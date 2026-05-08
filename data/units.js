/* ============================================
   Macro Compass · 课程笔记数据
   按 PPT 1:1 覆盖知识点，0 基础友好
   ============================================ */

const UNITS = [
  /* ============================================
     UNIT 1 · 宏观经济学导论
     ============================================ */
  {
    id: 1,
    roman: 'I',
    nameZh: '宏观经济学导论',
    nameEn: 'Introduction to Macroeconomics',
    chapter: 'CORE Ch.1',
    pages: 36,
    icon: '🌱',
    color: 'sage',
    status: 'unlocked',
    summary: '从经济学的定义出发，看人类一千年的"曲棍球棒"式增长，理解 GDP 怎么衡量，然后看资本主义三大支柱（私产 / 市场 / 企业）如何把世界推上加速跑道。',
    objectives: [
      '认识宏观经济学的 7 个主要概念：经济发展、总需求、商业周期、通胀、就业与失业、财政政策、货币政策',
      '了解三个相关市场：商品市场、劳动力市场、金融市场',
      '理解不同主体在这些市场上的互动，以及市场之间如何相互影响',
      '能够用图说出"曲棍球棒"增长是什么，并列出导致这一增长的力量',
      '掌握 GDP 的三种等价度量法（支出 / 价值增加 / 收入），并区分 GDP 与可支配收入',
      '理解资本主义三大制度（私产 / 市场 / 企业）如何与技术变革共同推动生活水平上升'
    ],
    bridge: {
      prev: null,
      next: 'Unit 2 会用第一个真正的经济模型，解释为什么这条"曲棍球棒"会在 18 世纪的英国突然向上拐弯。'
    },
    sections: [
      {
        id: 'sec1-0',
        title: '课程导览',
        en: 'Course Map',
        icon: '🧭',
        intro: '老师在 Page 2-7 介绍了课程怎么上、要学什么、用什么书。这一段你不用背，但要知道全貌。',
        blocks: [
          {
            type: 'kp',
            title: '课程怎么上 · Rules of the Game',
            en: 'Lecture + Tutorial + Moodle',
            body: `
              <ul>
                <li>课程由 <strong>讲座 (Lecture)</strong> + <strong>练习课 (Tutorial)</strong> 组成</li>
                <li>所有 slides 和习题都在 Moodle 课程 "Macroeconomics (BMDS)"</li>
                <li>留意 Moodle 公告区的更新</li>
                <li>练习课从 4 月 30 日开始</li>
                <li>课堂多提问、组学习小组、<em>尽早开始学</em>（这条最重要！）</li>
              </ul>
            `
          },
          {
            type: 'kp',
            title: '宏观经济学要研究的 7 个核心概念',
            en: 'Main Macroeconomic Concepts',
            tags: ['key'],
            body: `
              <p>整门课会围绕这 7 个概念展开。你现在不用全懂，先眼熟它们：</p>
              <ul class="dotted-list">
                <li><strong>经济发展 (Economic development)</strong> — 一个国家的"长大"过程</li>
                <li><strong>总需求 (Aggregate demand)</strong> — 整个国家所有人想花的钱总和</li>
                <li><strong>商业周期 (Business cycles)</strong> — 经济上上下下的节奏</li>
                <li><strong>通货膨胀 (Inflation)</strong> — 钱越来越不值钱</li>
                <li><strong>就业与失业 (Employment & Unemployment)</strong> — 有没有工作</li>
                <li><strong>财政政策 (Fiscal policy)</strong> — 政府的钱袋子（收税 / 花钱）</li>
                <li><strong>货币政策 (Monetary policy)</strong> — 央行的钱袋子（利率 / 货币）</li>
              </ul>
            `
          },
          {
            type: 'kp',
            title: '三个相关市场',
            en: 'Three Markets',
            tags: ['key'],
            body: `
              <p>整个宏观经济学就是在看这三个市场怎么互动：</p>
              <ul>
                <li><strong>商品市场 (Market for goods)</strong> — 你买面包、买手机的地方</li>
                <li><strong>劳动力市场 (Market for labour)</strong> — 你找工作、企业雇人的地方</li>
                <li><strong>金融市场 (Financial market)</strong> — 钱、贷款、股票流动的地方</li>
              </ul>
              <p>课程目标：<em>理解不同主体如何在这些市场里互动，以及三个市场之间如何相互影响。</em></p>
            `
          },
          {
            type: 'analogy',
            text: '把宏观经济学想象成"看一座城市"：商品市场是商场，劳动力市场是写字楼，金融市场是银行。研究这门学科，就是站在高空看这三个地方的人和钱怎么流动。'
          },
          {
            type: 'kp',
            title: '阅读材料',
            en: 'Reading Material',
            body: `
              <ul>
                <li><strong>主教材</strong>：The CORE Team — <em>The Economy</em>（免费在线版）<br>
                  <code>https://www.core-econ.org/the-economy/v1/index.html</code></li>
                <li>关键词搜索 + Moodle 上的补充材料</li>
              </ul>
            `
          },
          {
            type: 'kp',
            title: '本学期 10 个单元的全景图',
            en: 'Course Outline',
            tags: ['key'],
            body: `
              <p>整门课就是 10 个单元，每个单元对应教材一个章节。先记住"地图"，后面学的每个 unit 都对应这里的一个 stop：</p>
            `
          },
          {
            type: 'table',
            head: ['#', '单元主题', '对应章节'],
            rows: [
              ['I', '宏观经济学导论', 'Ch. 1'],
              ['II', '技术变革与经济增长', 'Ch. 2'],
              ['III', '总体经济（The Aggregate Economy）', 'Ch. 13'],
              ['IV', '总需求与财政政策', 'Ch. 14'],
              ['V', '劳动力市场', 'Ch. 6 & 9'],
              ['VI', '总需求与失业', 'Ch. 14'],
              ['VII', '信贷、银行与货币', 'Ch. 10'],
              ['VIII', '通货膨胀与货币政策', 'Ch. 15'],
              ['IX', '长期：技术、失业与生活水平', 'Ch. 16'],
              ['X', '经济与金融危机', 'Ch. 17']
            ]
          }
        ]
      },
      {
        id: 'sec1-1',
        title: 'Hockey Stick 增长 & 技术进步',
        en: 'Hockey Stick Growth & Technological Progress',
        icon: '🏒',
        intro: '人类在过去几千年里几乎没有"长大"，然后突然在 1700 年左右开始飞速发展。这一节我们看清这条曲线，并且学会用 GDP 给它配个数字。',
        blocks: [
          {
            type: 'quote',
            text: '"Economics is the science which studies human behaviour as a relationship between ends and scarce means which have alternative uses." — Lionel Robbins, 1932'
          },
          {
            type: 'kp',
            title: '什么是（宏观）经济学？',
            en: 'What is (macro-)economics?',
            tags: ['key'],
            body: `
              <p><strong>经济学</strong>研究人类行为：<em>怎样在"想要的目标"和"有限且可有别的用途的资源"之间做选择</em>（Robbins 1932）。</p>
              <p><strong>宏观经济学</strong>则是研究：<em>人们在生产生活资料时如何彼此互动、与自然环境互动，以及这种互动如何随时间变化。</em></p>
            `
          },
          {
            type: 'analogy',
            text: '微观经济学像看"一棵树"——研究一个人、一家公司怎么决策；宏观经济学像看"一片森林"——研究整个国家、整个世界的走势。'
          },
          {
            type: 'kp',
            title: '"Zero Growth" 时代 vs "Hockey-Stick" 增长',
            en: 'From Zero Growth to Hockey-Stick',
            tags: ['exam'],
            body: `
              <p>如果把人均 GDP 画在时间轴上，你会看到：</p>
              <ul>
                <li>从公元 1 年到 1700 年，曲线几乎是<strong>一条平直的横线</strong>——叫 <em>zero growth</em>（零增长时代）</li>
                <li>1700 年之后，曲线突然向上拐弯，像曲棍球棒——这就是 <em>"hockey-stick" growth</em></li>
                <li>这一切发生在 <strong>工业革命 (Industrial Revolution)</strong> 期间，约公元 1760–1840 年</li>
              </ul>
              <p><strong>结果</strong>：自 1700 年起，平均生活水平开始<strong>快速、持续</strong>地增长。</p>
            `
          },
          {
            type: 'tip',
            text: '"Hockey-stick" 不仅仅出现在 GDP 上，也出现在人口、信息流通量上——后面三张图你都会看到这同一条曲线。'
          },
          {
            type: 'kp',
            title: '不同国家的"起飞时间"不同',
            en: 'Timing of Growth',
            body: `
              <ul>
                <li><strong>英国</strong>：第一个起飞的国家，约 <em>1650 年</em>开始持续增长</li>
                <li><strong>日本</strong>：约 <em>1870 年</em>起飞</li>
                <li><strong>中国 / 印度</strong>：拐点出现在 <em>20 世纪后半叶</em></li>
                <li>许多国家直到摆脱<strong>殖民统治</strong>或欧洲干涉之后，生活水平才开始显著上升</li>
              </ul>
            `
          },
          {
            type: 'kp',
            title: '国民账户与 GDP 的三种测量法',
            en: 'National Accounts & 3 Ways to Measure GDP',
            tags: ['exam'],
            body: `
              <p><strong>国民账户 (National accounts)</strong> = 一个国家用来衡量"总产出和总支出"的系统。</p>
              <p>GDP 有 <strong>3 种等价</strong>的测量方式：</p>
              <ol>
                <li><strong>总支出</strong>法：所有人买国产品花的钱 (Total spending on domestic products)</li>
                <li><strong>总产出</strong>法：所有产出按"价值增加 (value added)"加总 (Total domestic production)</li>
                <li><strong>总收入</strong>法：所有人从国内生产中得到的收入 (Total domestic income)</li>
              </ol>
              <p>这三个数字应该<strong>相等</strong>——这一点由 <em>循环流动模型 (Circular flow model)</em> 保证。</p>
            `
          },
          {
            type: 'analogy',
            text: '想象一家小店卖蛋糕：(1) 顾客花了 100 元买（支出）；(2) 蛋糕的总价值是 100 元（产出）；(3) 老板赚 60 + 烘焙师工资 30 + 房东房租 10 = 100 元（收入）。三个角度，同一笔钱。'
          },
          {
            type: 'kp',
            title: 'OECD 和 IMF 对 GDP 的官方定义',
            en: 'GDP — OECD vs IMF',
            body: `
              <p><strong>OECD</strong>：GDP 是一个总产出度量，等于一国所有居民和机构单位生产中的<em>毛附加值之和</em>（加上未计入产出价值的产品税，减去产品补贴）。</p>
              <p><strong>IMF</strong>：GDP 衡量一国在<em>给定时期</em>（如一季度或一年）内生产的、被最终用户购买的<em>最终商品和服务的货币价值</em>。</p>
              <p>两种定义角度不同，但意思一致。</p>
            `
          },
          {
            type: 'kp',
            title: 'GDP 的几个关键事实',
            en: 'Measuring Income & Living Standards',
            tags: ['exam'],
            body: `
              <ul>
                <li>GDP 是一段时期内经济的 <strong>总收入和总产出</strong> 的度量</li>
                <li>通常以 <strong>人均 (per capita)</strong> 表示，用平均水平做比较</li>
                <li>增长率公式 ↓</li>
              </ul>
            `
          },
          {
            type: 'formula',
            tex: '\\text{增长率} = \\dfrac{\\Delta \\text{GDP}}{\\text{原 GDP}}',
            label: 'GDP 增长率 = (新 GDP − 旧 GDP) / 旧 GDP'
          },
          {
            type: 'kp',
            title: '可支配收入 (Disposable Income) — 别和 GDP 搞混',
            en: 'Disposable Income',
            tags: ['confuse'],
            body: `
              <p>可支配收入 = <em>实际能进入你口袋</em>的钱：</p>
            `
          },
          {
            type: 'formula',
            tex: '\\text{Disposable Income} = \\text{Total Income} - \\text{Taxes} + \\text{Government Transfers}',
            label: '可支配收入 = 总收入 − 税 + 政府转移支付（如失业救济、养老金）'
          },
          {
            type: 'warn',
            text: 'GDP per capita ≠ Disposable income！前者反映"国家平均能产出多少东西"，后者反映"个人手里实际有多少钱可花"。两者都不是衡量幸福感的完美指标。'
          },
          {
            type: 'kp',
            title: '什么是"技术 (Technology)"？',
            en: 'Technology',
            body: `
              <p><strong>技术</strong>= 把<em>投入 (inputs)</em> 转换成<em>产出 (output)</em> 的过程。</p>
              <p>例如做蛋糕的"技术"，可以由一份食谱描述：它规定了所需的材料（面粉等）和劳动（搅拌等）的组合，最后产出蛋糕。</p>
              <p>技术变革通过 <strong>减少做事所需的时间和劳动</strong>，让生活水平显著提升 → 这正是 <em>工业革命 (Industrial Revolution)</em> 的本质。</p>
            `
          },
          {
            type: 'kp',
            title: '技术进步也大幅加快了信息流动',
            en: 'A Connected World',
            body: `
              <ul>
                <li>从 <strong>骑马的快递员</strong> → <strong>互联网</strong>，信息几乎瞬时传递</li>
                <li>1956 年的 IBM Model 350 硬盘只能存 <code>5 MB</code></li>
                <li>今天一张 Micro SD 卡可以存 <code>204,800 MB</code>（约 4 万倍）</li>
              </ul>
            `
          },
          {
            type: 'kp',
            title: '人口也呈现 hockey-stick 增长',
            en: 'Population Growth',
            body: `
              <p>不仅 GDP，<strong>人口</strong>也呈现"曲棍球棒"式增长。但近期增长在放缓，原因是 <em>人口转型 (Demographic transition)</em>：</p>
              <p class="kp-en"><em>出生率下降的速度 &gt; 死亡率下降的速度</em>，所以净增长放慢。</p>
            `
          },
          {
            type: 'kp',
            title: '"曲棍球棒"也带来代价：环境后果',
            en: 'Environmental Consequences',
            body: `
              <ul>
                <li><strong>全球性影响</strong>：气候变化 (climate change)</li>
                <li><strong>本地性影响</strong>：城市污染、森林砍伐 (deforestation)</li>
                <li>但 <em>新技术与产业变革</em> 也在尝试逆转这些问题（The Economist, May 2019）</li>
              </ul>
            `
          },
          {
            type: 'tip',
            text: '老师在课上反复强调：增长既带来繁荣也带来代价。Hockey-stick 增长 = GDP 上升 + 人口上升 + 信息流上升 + 环境压力上升，是一组同步的曲线。'
          }
        ]
      },
      {
        id: 'sec1-2',
        title: '经济系统：资本主义的三大支柱',
        en: 'The Economic System',
        icon: '🏛️',
        intro: '增长不只来自技术，还来自一种特别的"游戏规则"——资本主义。这一节我们拆解资本主义为什么能让生产力起飞。',
        blocks: [
          {
            type: 'kp',
            title: '什么是"制度 (Institutions)"？',
            en: 'Institutions',
            tags: ['key'],
            body: `
              <p><strong>制度 = 治理产品和服务的"生产 / 分配"的法律和社会习俗。</strong></p>
              <p>简单说：它就是一套大家默认遵守的游戏规则。</p>
            `
          },
          {
            type: 'kp',
            title: '什么是"资本主义 (Capitalism)"？',
            en: 'Capitalism',
            tags: ['exam'],
            body: `
              <p>资本主义是一种<strong>经济系统</strong>，它的主要制度是 3 个：</p>
              <ol>
                <li><strong>私有产权 (Private property)</strong></li>
                <li><strong>市场 (Markets)</strong></li>
                <li><strong>企业 (Firms)</strong></li>
              </ol>
              <p>当然，<em>政府、家庭</em>等其它制度也很重要，只是不是"资本主义"这个标签的核心。</p>
            `
          },
          {
            type: 'kp',
            title: '三个核心概念详解',
            en: 'Key Concepts in Capitalism',
            tags: ['exam'],
            body: `
              <ul>
                <li><strong>私有产权 (Private property)</strong>：对自己拥有物品的占有、使用和处置权<br>
                <em>注意</em>：不包括某些"公共"事物，比如<strong>空气、知识</strong>等</li>
                <li><strong>市场 (Markets)</strong>：人们通过它<em>互利</em>地交换商品与服务的方式</li>
                <li><strong>企业 (Firms)</strong>：一种用投入生产产出的<em>商业组织</em>，它会设定价格 — <em>价格至少要覆盖生产成本</em></li>
              </ul>
              <p><strong>关系</strong>：投入和产出都是<em>私有产权</em>，企业通过<em>市场</em>把产出卖出去。三者环环相扣。</p>
            `
          },
          {
            type: 'kp',
            title: '资本主义如何提升生活水平？两条机制',
            en: 'Improvements in Living Standards',
            tags: ['exam'],
            body: `
              <p>资本主义 + 技术革命 → 提高了工人的<strong>生产率 (productivity)</strong>，方式有两条：</p>
              <ol>
                <li><strong>技术激励 (Impact on technology)</strong>：在市场中竞争的企业，<em>有强烈动机</em>采用和发展新技术（不更新就被打败）</li>
                <li><strong>专业化 (Specialization)</strong>：企业的成长 + 把全世界连接的市场，使<em>历史上前所未有</em>的分工成为可能</li>
              </ol>
            `
          },
          {
            type: 'kp',
            title: '专业化提升生产率的 3 个原因',
            en: 'The Gains from Specialization',
            tags: ['exam'],
            body: `
              <p>当我们专注做有限的几件事时，生产率会提升，原因是：</p>
              <ol>
                <li><strong>边做边学 (learning by doing)</strong> — 重复的事做得越多越熟练</li>
                <li><strong>利用天生的技能差异 (natural differences in skill and talent)</strong> — 让擅长的人做擅长的事</li>
                <li><strong>规模经济 (economies of scale)</strong> — 量越大，单件成本越低</li>
              </ol>
              <p><strong>专业化的前提</strong>：你必须有办法获得自己<em>不生产</em>的其他东西。在资本主义社会里，这个"办法"就是<em>市场</em>。</p>
            `
          },
          {
            type: 'analogy',
            text: '想想你的早餐：豆浆店专做豆浆、面包店专做面包、果农专门种水果。每个人做最擅长的，再通过市场互换 → 大家都吃得更好、更便宜。这就是专业化 + 市场的力量。'
          },
          {
            type: 'kp',
            title: '为什么不同国家增长差异巨大？',
            en: 'Divergence in Growth & Outcomes',
            body: `
              <p>原因主要在 <strong>制度的成败</strong>：</p>
              <ul>
                <li>私有产权<em>不安全</em>（容易被剥夺）</li>
                <li>市场<em>不竞争</em>（垄断、卡特尔）</li>
                <li>政府<em>腐败</em></li>
              </ul>
              <p>另外，<strong>政治条件 (Political conditions)</strong> 也很关键：</p>
              <ul>
                <li>制度由政府监管</li>
                <li>政府提供基础设施、教育等关键公共品</li>
              </ul>
            `
          },
          {
            type: 'kp',
            title: '政府的角色与"政府规模"',
            en: 'The Role of Governments',
            body: `
              <p>资本主义有<em>多种形态 (varieties of capitalism)</em>，取决于不同的政治制度（如民主程度）。</p>
              <p>政府在资本主义经济中的<em>重要程度</em>因国家而异 → 这就是常说的 <strong>"政府规模 (size of government)"</strong>。</p>
              <p>简单说：北欧国家政府花钱占 GDP 比重高，美国相对低。</p>
            `
          }
        ]
      },
      {
        id: 'sec1-3',
        title: '本节速记 · 5 条总结',
        en: 'Summary',
        icon: '📌',
        intro: '老师在 Page 35 用 5 句话总结了整节课。这 5 句话考点密度最高，建议背下来。',
        blocks: [
          {
            type: 'mindmap',
            title: '🌿 Unit 1 五条总结',
            items: [
              { text: '过去 1000 年，不同国家的生活水平发生了戏剧性变化' },
              { text: '在很多国家，生活水平的快速上升发生在<strong>资本主义革命</strong>时期' },
              {
                text: '关键趋势：',
                children: [
                  'GDP / 人口 / 信息流通量都呈"曲棍球棒"增长',
                  '负面效应：气候变化、不平等'
                ]
              },
              { text: '增长来自 <strong>技术进步 + 资本主义</strong>（私产 + 市场 + 企业）' },
              { text: '不同国家的增长差异，由<strong>制度的成败</strong>解释' }
            ]
          },
          {
            type: 'tip',
            text: '👉 下节预告：Unit 2 我们要造出第一个真正的"经济模型"，用它解释为什么这条 hockey-stick 会在英国先拐弯。'
          }
        ]
      }
    ]
  },

  /* ============================================
     UNIT 2 · 技术变革与经济增长
     ============================================ */
  {
    id: 2,
    roman: 'II',
    nameZh: '技术变革与经济增长',
    nameEn: 'Technological Change and Economic Growth',
    chapter: 'CORE Ch.2',
    pages: 44,
    icon: '⚙️',
    color: 'clay',
    status: 'unlocked',
    summary: '我们造出第一个经济模型，分析企业为什么会换技术、为什么工业革命发生在英国，以及为什么在那之前几千年人类一直停滞不前（Malthus 陷阱）。',
    objectives: [
      '理解"经济模型"是什么、为什么需要、怎么造一个好模型',
      '掌握 4 个基础概念：Ceteris paribus / Incentives / Relative prices / Economic rent',
      '会用 Isocost 等成本线分析企业的技术选择，并能算 Innovation rent',
      '能解释为什么工业革命发生在英国，以及"创造性毁灭"的含义',
      '理解 Malthus 模型为什么能解释工业革命前的停滞，又为什么"失效"了'
    ],
    bridge: {
      prev: 'Unit 1 我们看到了 hockey-stick 增长，但只是描述。Unit 2 要给出"为什么"',
      next: 'Unit 3 我们把视角从"长期"切换到"短期"，看商业周期如何让 GDP 上下波动。'
    },
    sections: [
      {
        id: 'sec2-0',
        title: '本节大背景',
        en: 'Setting the Stage',
        icon: '🎬',
        intro: '在我们造模型之前，先看一张震撼的图：英国 7 个世纪的真实工资曲线。',
        blocks: [
          {
            type: 'kp',
            title: '本节要回答的 3 个问题',
            en: '3 Big Questions',
            tags: ['exam'],
            body: `
              <p>过去 200 年的<em>持续增长</em>非常突然。我们要解释：</p>
              <ol>
                <li>技术革命是<strong>怎么开始</strong>的？</li>
                <li>为什么<strong>不更早</strong>开始？</li>
                <li>为什么<strong>在英国</strong>开始？</li>
              </ol>
            `
          },
          {
            type: 'kp',
            title: '七个世纪的真实工资 + 人口',
            en: 'Real Wages over Seven Centuries',
            body: `
              <p>1264–2001 年伦敦熟练工人的真实工资 vs 英国人口：</p>
              <ul>
                <li>从 1264 到约 1750 年：工资和人口波动但<strong>基本停滞</strong>（这就是 Malthus 时期）</li>
                <li>约 1750 年起：工资开始与人口<em>同时</em>快速上升 — <strong>跳出 Malthusian trap</strong>（进入 Smith 时期 / 现代增长）</li>
              </ul>
              <p>Malthus 时期 → Smith 时期 = 我们这节课要解释的"大转变"。</p>
            `
          },
          {
            type: 'tip',
            text: '"Malthus 时期"和"Smith 时期"只是老师对"工业革命前 vs 后"的简称：Malthus 描述了停滞，Smith 描述了增长。'
          }
        ]
      },
      {
        id: 'sec2-1',
        title: 'Part I · 经济模型',
        en: 'Economic Models',
        icon: '🧪',
        intro: '宏观经济学家是如何"思考"的？答案是：用模型。这一段你会理解什么叫"好模型"。',
        blocks: [
          {
            type: 'kp',
            title: '一个有趣的故事：Fisher 的"水力经济模型"',
            en: 'Irving Fisher\'s Hydraulic Model (1891)',
            body: `
              <p>1891 年的博士论文里，Irving Fisher 真的用<strong>水管和液压罐</strong>造了一个经济模型，里面有 3 个消费者和 3 种商品。</p>
              <p>消费等"流量"用<em>液体在管道里流动</em>来表示。</p>
              <p>这告诉我们：模型可以非常具象，也可以非常抽象，关键看它能否帮我们理解真实世界。</p>
            `
          },
          {
            type: 'kp',
            title: '为什么我们需要模型？',
            en: 'Why Do We Need Models?',
            tags: ['exam'],
            body: `
              <p>真实经济里有<em>数百万人</em>在做决策、互动 — 太复杂了。模型帮我们看清"大局"。</p>
              <p>造一个有效模型时，我们要能区分：</p>
              <ul>
                <li><strong>本质特征</strong>（与问题相关）→ 应该<em>放进</em>模型</li>
                <li><strong>不重要细节</strong> → 可以<em>忽略</em></li>
              </ul>
              <p><strong>模型必然忽略大量细节，这是它的"特征"，不是 bug！</strong></p>
            `
          },
          {
            type: 'kp',
            title: '什么是"好模型"？4 条标准',
            en: 'What is a Good Model?',
            tags: ['exam'],
            body: `
              <ol>
                <li><strong>清晰 (Clear)</strong>：帮我们更好地理解一些重要的事</li>
                <li><strong>预测准确 (Predicts accurately)</strong>：预测和证据相符</li>
                <li><strong>改善沟通 (Improves communication)</strong>：让我们清楚知道彼此<em>同意</em>什么、<em>不同意</em>什么</li>
                <li><strong>有用 (Useful)</strong>：能用它找到改进经济运行的方法</li>
              </ol>
            `
          },
          {
            type: 'analogy',
            text: '老师举了毕加索 1945 年的"公牛"系列：从写实的牛一步步抽象成几条线。好模型就是那"几条线" — 删去了毛发肌肉，只留下"公牛感"。'
          },
          {
            type: 'kp',
            title: '造一个模型的 4 步骤',
            en: 'Building a Model — 4 Steps',
            tags: ['exam'],
            body: `
              <ol>
                <li>抓住经济中我们认为<strong>对当前问题重要</strong>的元素</li>
                <li>描述<strong>主体如何行动</strong>，以及它们如何彼此 / 与模型元素互动</li>
                <li>确定这些行动的<strong>结果</strong>（即<em>均衡 equilibrium</em>）</li>
                <li>研究 <strong>条件改变时</strong>会发生什么</li>
              </ol>
            `
          },
          {
            type: 'kp',
            title: '什么是"均衡 (Equilibrium)"？',
            en: 'Equilibrium',
            tags: ['exam', 'key'],
            body: `
              <p><strong>均衡 = 一种"自我维持"的状态</strong>：除非有外力推动，否则我们关心的变量不会再变化。</p>
            `
          },
          {
            type: 'analogy',
            text: '想象一个碗里的弹珠：它停在碗底就是"均衡"——不推它就不会动。"均衡"≠ "好" 或 "坏"，只是稳定。'
          },
          {
            type: 'kp',
            title: '4 个反复出现的关键概念',
            en: 'Key Concepts',
            tags: ['exam', 'key'],
            body: `
              <ul class="dotted-list">
                <li><strong>Ceteris paribus</strong>（其他条件不变）— "少即是多"，让我们集中分析一个因素</li>
                <li><strong>Incentives</strong>（激励）— 改变行为收益 / 成本的经济奖励或惩罚</li>
                <li><strong>Relative prices</strong>（相对价格）— 一种东西对另一种东西的比价</li>
                <li><strong>Economic rent</strong>（经济租金）— 你做了某选择得到的好处，<em>相对于</em>下一个最好选项（reservation option）的差额。它是"你愿意拿，但不必非拿不可"的好处</li>
              </ul>
            `
          },
          {
            type: 'formula',
            tex: '\\text{Economic rent} = \\text{benefit from option taken} - \\text{benefit from next best option}',
            label: '经济租金 = 当前选项收益 − 次优选项收益'
          }
        ]
      },
      {
        id: 'sec2-2',
        title: 'Part II · 理解增长',
        en: 'Understanding Growth',
        icon: '🚂',
        intro: '现在用上面的工具，造一个"企业选择技术"的模型，解释工业革命为什么发生在英国。',
        blocks: [
          {
            type: 'kp',
            title: '工业革命为什么从英国开始？— 5 种解释',
            en: 'Why Britain?',
            body: `
              <ul>
                <li>英国当时<strong>劳动力相对贵</strong>，本地<strong>能源 (煤)</strong> 便宜</li>
                <li>欧洲的<strong>科学革命与启蒙运动</strong></li>
                <li>各国<strong>政治和文化特征</strong></li>
                <li>勤奋、节俭等<strong>文化属性</strong></li>
                <li>英国<strong>煤炭丰富</strong>且能进入殖民地市场</li>
              </ul>
            `
          },
          {
            type: 'case',
            title: '案例：100 米布的 5 种生产技术',
            body: `
              <p>同样的产出（100 米布），可以用不同的"配方"生产。每种"配方"= 一个技术，包含<em>工人数</em>和<em>煤炭吨数</em>的特定组合。</p>
            `
          },
          {
            type: 'table',
            head: ['技术', '工人数 (L)', '煤炭 (R, 吨)'],
            rows: [
              ['A', '1', '6'],
              ['B', '4', '2'],
              ['C', '3', '7'],
              ['D', '5', '5'],
              ['E', '10', '1']
            ]
          },
          {
            type: 'kp',
            title: '第一步：排除"劣势技术"',
            en: 'Ruling Out Inferior Technologies',
            body: `
              <p>把每种技术画在"工人数 × 煤炭"的坐标图上，越靠近原点越好（用得少嘛）。</p>
              <p>观察：<strong>C</strong>（3 工 / 7 煤）和 <strong>D</strong>（5 工 / 5 煤）都被其他技术"支配"——任何相对价格下都不会被选。</p>
              <p>所以候选只剩 <strong>A、B、E</strong>。</p>
            `
          },
          {
            type: 'kp',
            title: '企业的目标：利润最大化 = 成本最小化',
            en: 'Firm\'s Goal',
            tags: ['exam'],
            body: `
              <p>企业要赚最多钱，就要在产出固定时把<strong>成本压到最低</strong>。</p>
            `
          },
          {
            type: 'formula',
            tex: '\\pi = \\text{Revenue} - \\text{Cost}',
            label: '利润 π = 收入 − 成本'
          },
          {
            type: 'formula',
            tex: 'c = wL + pR',
            label: '总成本 = 工资 × 工人数 + 煤价 × 煤炭吨数（c = wL + pR）'
          },
          {
            type: 'kp',
            title: 'Isocost Lines · 等成本线',
            en: 'Isocost Lines',
            tags: ['exam', 'key'],
            body: `
              <p><strong>等成本线 (Isocost)</strong> = <em>给定相对价格下，所有成本相同的"工人 + 煤炭"组合</em>。</p>
              <p>它的<strong>斜率</strong>等于<em>负的相对价格</em>：</p>
            `
          },
          {
            type: 'formula',
            tex: '\\text{slope of isocost} = -\\dfrac{w}{p}',
            label: '等成本线的斜率 = − 工资 / 煤价'
          },
          {
            type: 'case',
            title: '例 1：低工资环境（17 世纪英国）',
            body: `
              <p>设 <code>w = £10</code>（工资低），<code>p = £20/吨</code>（煤贵）。</p>
              <p>斜率 = −10/20 = <strong>−1/2</strong>（线比较平）</p>
              <ul>
                <li><strong>B</strong>：4×10 + 2×20 = <em>£80</em> ✅ 最便宜</li>
                <li><strong>A</strong>：1×10 + 6×20 = £130</li>
                <li><strong>E</strong>：10×10 + 1×20 = £120</li>
              </ul>
              <p>结论：低工资时选 <strong>B 技术</strong>（用更多劳动）。</p>
            `
          },
          {
            type: 'case',
            title: '例 2：高工资环境（18 世纪英国）',
            body: `
              <p>工资仍是 <code>w = £10</code>，但煤价跌到 <code>p = £5/吨</code>。</p>
              <p>斜率 = −10/5 = <strong>−2</strong>（线变陡）</p>
              <ul>
                <li><strong>A</strong>：1×10 + 6×5 = <em>£40</em> ✅ 最便宜</li>
                <li><strong>B</strong>：4×10 + 2×5 = £50</li>
                <li><strong>E</strong>：10×10 + 1×5 = £105</li>
              </ul>
              <p>结论：当劳动力变贵（相对煤），企业转向 <strong>A 技术</strong>（用更多煤、更少人）。</p>
            `
          },
          {
            type: 'kp',
            title: 'Economic Rent · 创新带来多少好处？',
            en: 'Economic Rent of A vs B',
            tags: ['exam'],
            body: `
              <p>在例 2 里，A 比 B 省下 £50 − £40 = <strong>£10</strong>，这 £10 就是企业从 B 切换到 A 获得的<em>经济租金</em>。</p>
              <p>这给企业制造了<strong>采用最佳技术的激励 (incentive)</strong>。</p>
              <p>这种因技术领先而获得的额外利润，又叫 <strong>Schumpeterian rents</strong>（熊彼特租金 / 创新租金）。</p>
            `
          },
          {
            type: 'interactive',
            tool: 'isocost'
          },
          {
            type: 'kp',
            title: 'MRTS · 边际技术替代率',
            en: 'Marginal Rate of Technical Substitution',
            tags: ['key'],
            body: `
              <p>当企业用最优的"投入比例"时：</p>
              <p><strong>等量线 (isoquant) 的斜率 = 等成本线的斜率 = 投入的相对价格</strong></p>
              <p>这个等量线的斜率有个名字：<em>MRTS (Marginal Rate of Technical Substitution)</em> — 边际技术替代率。</p>
            `
          },
          {
            type: 'tip',
            text: '直觉：在最优点，"我多用 1 个工人 = 少用多少煤"必须刚好等于"工资 / 煤价"。否则换换比例还能更便宜。'
          },
          {
            type: 'kp',
            title: '创新收益 (Innovation Rent)',
            en: 'The Benefits of Innovation',
            tags: ['exam'],
            body: `
              <p>当相对价格变化，<em>愿意切换</em>到新技术的企业会比对手获利更多：</p>
            `
          },
          {
            type: 'formula',
            tex: 'IR = \\pi_{c_1} - \\pi_{c_0}',
            label: '创新租金 IR = 用新技术的利润 − 用旧技术的利润'
          },
          {
            type: 'kp',
            title: 'Schumpeter & Creative Destruction · 创造性毁灭',
            en: 'Joseph Schumpeter (1883–1950)',
            tags: ['exam', 'key'],
            body: `
              <p><strong>Joseph Schumpeter</strong>（1883–1950）的核心观点：</p>
              <blockquote class="callout callout-quote">
                Innovation 是技术或组织新事物的<em>市场引入</em>，而不仅仅是"发明"。
              </blockquote>
              <p>第一批采用者享受 Schumpeterian rents → 但接下来：</p>
              <p><strong>Creative destruction（创造性毁灭）</strong>= 旧技术和不愿适应的企业，被新技术从市场上"扫走"，因为它们在竞争中输了。</p>
            `
          },
          {
            type: 'analogy',
            text: '柯达 vs 数码相机、Nokia vs 智能手机、马车 vs 汽车——这些都是创造性毁灭的现实例子。'
          },
          {
            type: 'kp',
            title: '历史案例：18 世纪的两项关键创新',
            en: 'Spinning Jenny & Steam Engine',
            body: `
              <ul>
                <li><strong>Spinning Jenny (珍妮纺纱机)</strong>，1767，James Hargreaves 发明 — 让一个人能同时纺多根线</li>
                <li><strong>Rotative Steam Engine (回转蒸汽机)</strong>，1781，James Watt 改进 — 让能源真正大规模代替人力</li>
              </ul>
            `
          },
          {
            type: 'kp',
            title: '工业革命前后技术性质的反转',
            en: 'Tech Before vs After IR',
            tags: ['exam'],
            body: `
              <p><strong>工业革命前</strong>：技术是 <em>劳动密集型 (labor-intensive)</em>、节省资本品、节省能源。</p>
              <p><strong>工业革命后</strong>：新技术是 <em>资本品密集型 (capital goods-intensive)</em>、<em>能源密集型</em>、<em>节省劳动 (labor-saving)</em>！</p>
              <p>方向完全调转。</p>
            `
          },
          {
            type: 'kp',
            title: '用模型还原英国故事',
            en: 'The Story in the Model',
            tags: ['exam'],
            body: `
              <ul>
                <li><strong>1600s（等成本线 HJ 平缓）</strong>：用 <em>B 技术</em>，没有动力开发 A —— A 在 HJ 之外，更贵</li>
                <li><strong>1700s（等成本线 FG 陡）</strong>：相对工资变高 → <em>A 技术</em> 比 B 更便宜，B 反而在 FG 之外</li>
                <li><em>结论</em>：高相对工资 → 创造资本密集型技术的<strong>创新激励</strong> → 新技术在全球扩散 → 各国增长<strong>收敛 (convergence)</strong></li>
              </ul>
            `
          },
          {
            type: 'kp',
            title: 'Process Innovation · 工艺创新',
            en: 'Process Innovation',
            body: `
              <p>技术也会因为"工艺改进"变得更有效率。例如 A → A'（从 1 工 / 6 煤 优化到 1 工 / 3 煤）。</p>
              <p>这正解释了 hockey-stick 的<strong>向上拐弯部分</strong>。</p>
              <p>但<em>水平段</em>（为什么千年停滞）需要另一种模型来解释 → 接下来的 Malthus 模型。</p>
            `
          }
        ]
      },
      {
        id: 'sec2-3',
        title: 'Part III · 理解停滞 · Malthus 模型',
        en: 'Understanding Stagnation · Malthus',
        icon: '🌾',
        intro: '为什么工业革命前几千年人均生活水平几乎没动？答案在 Malthus 牧师 1798 年提出的模型里。',
        blocks: [
          {
            type: 'kp',
            title: '为什么工业革命前长期停滞？',
            en: 'Why Did Stagnation Last So Long?',
            body: `
              <p>看 7 世纪图：1264–1750 年间，英国真实工资和人口都在<em>剧烈波动</em>，但<strong>长期均值几乎不变</strong>。</p>
              <p>需要一个完全不同的模型 → Malthus 模型。</p>
            `
          },
          {
            type: 'kp',
            title: 'Malthus 模型的工具：生产函数',
            en: 'Production Function',
            tags: ['key'],
            body: `
              <p><strong>生产函数 (Production function)</strong> 给出：在一组输入下能生产的<em>最大产出</em>。</p>
            `
          },
          {
            type: 'formula',
            tex: 'Y = f(X)',
            label: '产出 Y 是输入 X 的函数。曲线的斜率 = 平均劳动产品 (Average Product of Labor)'
          },
          {
            type: 'kp',
            title: 'Malthus 模型的核心假设',
            en: 'Malthus\' Key Ideas',
            tags: ['exam'],
            body: `
              <ol>
                <li>生活水平上升 → <strong>人口扩张</strong>（人多了就生更多娃）</li>
                <li>劳动平均产品<strong>递减 (diminishing average product of labour)</strong> — 越多人在<em>固定的土地</em>上干活，每人能产的东西就越少</li>
              </ol>
              <p>关键 <em>ceteris paribus</em> 假设：<strong>土地数量是固定的，质量都一样</strong>。</p>
            `
          },
          {
            type: 'formula',
            tex: '\\text{Labour productivity} = \\dfrac{\\text{Output}}{\\text{Labour}}',
            label: '劳动生产率 = 产出 / 劳动'
          },
          {
            type: 'kp',
            title: '推导出的均衡：生存水平',
            en: 'Equilibrium at Subsistence',
            tags: ['exam'],
            body: `
              <p>推论链：</p>
              <p>生活水平上升 → 人口增加 → 每人耕地变少 → 平均劳动产品下降 → 收入下降 → ... 一直降到大家只能<strong>活下去（subsistence level）</strong></p>
              <p><strong>结论</strong>：在长期均衡中，<em>人口和人均收入都保持不变</em>。这就是 <strong>Malthusian trap（马尔萨斯陷阱）</strong>。</p>
            `
          },
          {
            type: 'interactive',
            tool: 'malthus'
          },
          {
            type: 'kp',
            title: 'Malthus 法则：自我修正',
            en: "Malthus' Law — Self-Correction",
            body: `
              <p>模型的预言：对新技术有"自我修正"反应 — 长期里，生产率提升只会带来<strong>更多人口，而不是更高工资</strong>。</p>
              <p>所以在 Malthus 看来，人类无法逃脱"勉强活着"的命运。</p>
            `
          },
          {
            type: 'kp',
            title: 'Malthus 错了吗？— 修订版',
            en: 'Revising Malthus\' Law',
            tags: ['exam', 'key'],
            body: `
              <p>Malthus 的预测在 18 世纪后的现实里<em>明显失败</em>。原因是：他依赖的 <strong>3 个条件</strong>，第 3 条不再成立。</p>
              <p><strong>Malthusian trap 的 3 个条件</strong>：</p>
              <ol>
                <li>劳动平均产品递减 ✅ 仍然成立</li>
                <li>工资上升 → 人口上升 ✅ 当时仍成立</li>
                <li>没有<em>抵消递减</em>的技术进步 ❌ <strong>被工业革命打破！</strong></li>
              </ol>
              <p>结论：<strong>永久性的技术革命</strong>让第 3 条不再成立 → 人类逃出陷阱。</p>
              <p>更深的启示：<em>"在某些情境下有效的模型，在另一些情境下可能失败。"</em></p>
            `
          },
          {
            type: 'kp',
            title: '"伟大逃离" The Great Escape (England)',
            en: 'The Great Escape',
            body: `
              <p>从 1760 年开始，英国的真实工资和劳动生产率<strong>同时</strong>开始持续上升 — 这是史上首次工资稳定增长。</p>
            `
          },
          {
            type: 'case',
            title: '英国 1760–1928 时间线 · 技术 + 制度联手',
            body: `
              <ul>
                <li><strong>1764</strong> · Hargreaves 发明 Spinning Jenny</li>
                <li><strong>1781</strong> · Watt 改进蒸汽机</li>
                <li><strong>1833</strong> · Factory Act：禁止 9 岁以下儿童做工</li>
                <li><strong>1844</strong> · Factory Act：儿童每天最多工作 6.5 小时</li>
                <li><strong>1847</strong> · Ten Hours Act：限制妇女与儿童工时</li>
                <li><strong>1918</strong> · 全体男性获得选举权</li>
                <li><strong>1928</strong> · 普选权（女性也加入）</li>
              </ul>
              <p>劳动生产率与真实工资曲线<em>双双</em>从 1760 年起飞 — 既是技术也是制度的胜利。</p>
            `
          }
        ]
      },
      {
        id: 'sec2-4',
        title: '本节速记 · 2 条总结',
        en: 'Summary',
        icon: '📌',
        blocks: [
          {
            type: 'mindmap',
            title: '⚙️ Unit 2 两条总结',
            items: [
              {
                text: '介绍了"经济模型"',
                children: ['核心箴言：<em>Less is sometimes more</em>（少即是多）']
              },
              {
                text: '用模型分析技术革命',
                children: [
                  '<strong>企业模型</strong>：投入价格变化时，企业为何转向新技术；高工资（相对资本/能源）激励了技术创新',
                  '<strong>Malthus 模型</strong>：解释为什么经济长期停滞；为什么"永久性技术变化"让人类逃出停滞'
                ]
              }
            ]
          },
          {
            type: 'tip',
            text: '👉 下节预告：Unit 3 把镜头拉近，看短期里 GDP 怎么上下波动 — 商业周期、消费、投资。'
          }
        ]
      }
    ]
  },

  /* ============================================
     UNIT 3 · The Aggregate Economy
     ============================================ */
  {
    id: 3,
    roman: 'III',
    nameZh: '总体经济：商业周期、消费与投资',
    nameEn: 'The Aggregate Economy',
    chapter: 'CORE Ch.13',
    pages: 30,
    icon: '📊',
    color: 'mistblue',
    status: 'unlocked',
    summary: '从长期增长切到短期波动。学会用 Y = C + I + G + X − M 给国家"测体温"，理解为什么消费比 GDP 更平稳、投资比 GDP 更剧烈，以及"冲击"如何在经济里放大。',
    objectives: [
      '掌握"商业周期"和"衰退"的定义',
      '会写出 GDP 公式 Y = C + I + G + X − M，并能区分 4 个分项',
      '理解 CPI 与 GDP deflator 两种通胀度量',
      '理解家庭如何"平滑消费"，以及信贷约束/意志薄弱为什么让冲击放大',
      '能解释投资为什么比消费更波动，理解良性循环 / 恶性循环'
    ],
    bridge: {
      prev: 'Unit 2 看长期：技术 + 制度 → 增长。Unit 3 切短期：为什么 GDP 不是平滑上涨？',
      next: 'Unit 4 我们会用"总需求 + 财政政策"来分析政府如何稳住商业周期。'
    },
    sections: [
      {
        id: 'sec3-1',
        title: 'Part I · 衡量总体经济',
        en: 'Measuring the Aggregate Economy',
        icon: '📐',
        intro: '先把"国家经济温度计"装好：商业周期、GDP 公式、通胀的两种测法。',
        blocks: [
          {
            type: 'kp',
            title: '商业周期 & 衰退',
            en: 'Business Cycle & Recession',
            tags: ['exam', 'key'],
            body: `
              <p><strong>商业周期 (Business cycle)</strong> = GDP 增长率<em>正负交替</em>的现象。</p>
              <p><strong>衰退 (Recession)</strong> = 产出<em>下降</em>，或者产出<em>低于潜在水平</em>的时期。</p>
              <p>商业周期会影响劳动力市场（衰退时失业上升）。</p>
              <p><strong>关键认识</strong>：<em>经济增长不是平滑过程！</em>（看 UK GDP 长期图就是上下波动的曲线）</p>
            `
          },
          {
            type: 'analogy',
            text: '把 GDP 想成你心电图上的曲线：长期向上走（你长高了），但短期心跳上下（每天精力有起伏）。商业周期就是经济的"心跳"。'
          },
          {
            type: 'kp',
            title: '复习：国民账户 & GDP 三种测法',
            en: 'National Accounts (recap)',
            body: `
              <p>和 Unit 1 一致：</p>
              <ol>
                <li>总支出 (Spending)</li>
                <li>总产出 (Production / Value Added)</li>
                <li>总收入 (Income)</li>
              </ol>
              <p>三个角度数额相同，由 <em>circular flow model</em> 保证。</p>
            `
          },
          {
            type: 'kp',
            title: '怎么处理国际交易？怎么处理政府？',
            en: 'Exports, Imports, Government',
            tags: ['exam'],
            body: `
              <p><strong>国际交易</strong>：外国生产 = 本国 imports；本国生产 = 外国 exports。</p>
              <p>规则：<em>包含 exports，排除 imports</em>，让 GDP 只反映"本国生产"的价值。</p>
              <p><strong>政府</strong>：被当作"<em>另一个生产者</em>"，公共服务（路、教育、警察）通过<em>税收</em>"卖"给居民。</p>
            `
          },
          {
            type: 'kp',
            title: 'GDP 的 4 个组成部分',
            en: 'Components of GDP',
            tags: ['exam', 'key'],
            body: `
              <ul>
                <li><strong>C — Consumption（消费）</strong>：所有消费品的支出</li>
                <li><strong>I — Investment（投资）</strong>：新生产的<em>资本品</em>支出（厂房、设备等）</li>
                <li><strong>G — Government spending（政府支出）</strong>：政府购买商品和服务的支出，<em>不含转移支付</em></li>
                <li><strong>NX — Net exports（净出口）</strong>= Exports (X) − Imports (M)</li>
              </ul>
            `
          },
          {
            type: 'formula',
            tex: '\\text{GDP} = Y = C + I + G + X - M',
            label: 'GDP 也叫 Y，也叫总需求 (Aggregate Demand)'
          },
          {
            type: 'interactive',
            tool: 'gdp'
          },
          {
            type: 'warn',
            text: '别把 G（政府支出）和 "transfer payments"（如失业救济）搞混。失业救济不是政府"买东西"，所以不进 G — 但接受救济的人花了它，会进 C。'
          },
          {
            type: 'kp',
            title: '不同国家 GDP 组成结构差异',
            en: 'Components of GDP, 2013 example',
            body: `
              <p>OECD / World Bank 数据：不同国家 C、I、G、NX 占 GDP 的比例差异巨大。</p>
              <p>例如中国投资占比远超欧美；美国则消费占比很高。<em>记得</em>：中国在该数据集里有 −3.1% 的统计差异（看 OECD 备注）。</p>
            `
          },
          {
            type: 'kp',
            title: '通胀的两种主要度量：CPI vs GDP Deflator',
            en: 'Measuring Inflation',
            tags: ['exam', 'key'],
            body: `
              <p><strong>CPI · Consumer Price Index (消费价格指数)</strong></p>
              <ul>
                <li>衡量消费者购买商品和服务的<em>平均价格水平</em>，<em>包括消费税</em></li>
                <li>基于一篮子<em>代表性消费品</em> — 即"生活成本 (cost of living)"</li>
                <li>常见的<strong>通胀度量 = CPI 的变化</strong></li>
                <li>德国 CPI 数据来源：<code>destatis.de</code></li>
              </ul>
              <p><strong>GDP Deflator · GDP 平减指数</strong></p>
              <ul>
                <li>衡量<em>本国生产的产出</em>的价格水平</li>
                <li>= 名义 GDP / 实际 GDP 的比率</li>
                <li>跟踪 GDP 各分项 (C, I, G, NX) 的价格</li>
                <li>用途：让 GDP 可以<em>跨国 / 跨时</em>比较</li>
              </ul>
            `
          },
          {
            type: 'formula',
            tex: '\\text{GDP Deflator} = \\dfrac{\\text{Nominal GDP}}{\\text{Real GDP}}',
            label: 'GDP 平减指数 = 名义 GDP / 实际 GDP'
          },
          {
            type: 'kp',
            title: '通胀 (Inflation) 的定义 + 一个有趣事实',
            en: 'Inflation',
            body: `
              <p><strong>通胀 = 经济中一般价格水平的<em>上升</em></strong>。</p>
              <p><em>有趣的对比</em>：在<strong>衰退期</strong>（高失业），价格水平往往<em>较低</em>。所以经济不好时，物价反而不容易涨——但这绝不是"好事"，因为收入降得更多。</p>
            `
          },
          {
            type: 'tip',
            text: '老师在 Page 11 留下一句话："Everything is relative" — 名义 vs 实际、本国 vs 外国，所有数字都要看相对的对象。'
          }
        ]
      },
      {
        id: 'sec3-2',
        title: 'Part II · 经济波动与消费',
        en: 'Economic Fluctuations & Consumption',
        icon: '🛒',
        intro: '为什么 GDP 会波动？冲击 (Shock) 是关键词。我们看冲击如何打中家庭、家庭又如何应对。',
        blocks: [
          {
            type: 'kp',
            title: '所有经济都会波动（不是只有现代经济）',
            en: 'Economies Fluctuate',
            body: `
              <p>不论<em>工业化国家</em>还是<em>农业社会</em>，经济都在"好"和"坏"时期之间摇摆。</p>
              <p>例如印度（1961–2020）的经济波动很大程度由<em>农业产出</em>驱动 — 因为农业靠天吃饭。</p>
            `
          },
          {
            type: 'kp',
            title: '什么是"冲击 (Shock)"？',
            en: 'Shocks',
            tags: ['exam', 'key'],
            body: `
              <p><strong>Shock</strong> = 引起 GDP 波动的<em>意外事件</em>。例如：</p>
              <ul>
                <li>COVID-19 疫情</li>
                <li>极端天气</li>
                <li>战争</li>
              </ul>
              <p>冲击有<strong>两类</strong>：</p>
              <ol>
                <li>好运 / 厄运击中<strong>单个家庭</strong>（如个人失业）</li>
                <li>好运 / 厄运击中<strong>整个经济</strong>（如疫情）</li>
              </ol>
              <p>冲击直接影响失业率。</p>
            `
          },
          {
            type: 'kp',
            title: '家庭如何应对冲击？两条策略',
            en: 'Household vs Economy-wide Shocks',
            tags: ['exam'],
            body: `
              <p>家庭面对<em>个人冲击</em>有两种自救方式：</p>
              <ol>
                <li><strong>Self-insurance（自我保险）</strong>= 储蓄、借贷。不需要别人参与</li>
                <li><strong>Co-insurance（共同保险）</strong>= 来自<em>社交网络或政府</em>的支持</li>
              </ol>
              <p>这两种策略反映了：家庭<em>偏好平滑消费</em>，并且彼此<em>有一定利他性</em>。</p>
              <p><strong>但当冲击是"整个经济"性的</strong>：共同保险变得<em>没那么有效</em>（大家同时受灾），但反而<em>更需要</em>。</p>
            `
          },
          {
            type: 'kp',
            title: '冲击如何在经济中放大',
            en: 'Shocks Multiply',
            tags: ['exam', 'key'],
            body: `
              <p>当家庭因为以下原因<em>无法平滑消费</em>时：</p>
              <ul>
                <li><strong>信贷约束 (Credit constraints)</strong> — 借不到钱</li>
                <li><strong>意志薄弱 (Weakness of will)</strong> — 之前没攒钱</li>
                <li>有限的共同保险</li>
              </ul>
              <p>→ 收入变化会带来<em>等量的</em>消费变化。</p>
              <p>例如：你失业 → 你停止买奶茶 → 奶茶店收入下降 → 奶茶店裁员 → 那位店员也停止消费 → ……</p>
              <p><strong>冲击在经济里像涟漪一样放大 (multiplies through the economy)</strong>。</p>
            `
          },
          {
            type: 'case',
            title: '政策案例：德国 Kurzarbeit（短时工作制）',
            body: `
              <p>德国在 <strong>2009 金融危机</strong> 和 <strong>COVID-19</strong> 期间使用 <em>Kurzarbeit</em>：</p>
              <ul>
                <li>政府补贴工资，让员工<em>少工作但不失业</em></li>
                <li>结果：虽然收入下降，<em>消费没跟着掉</em>，失业率也没大涨</li>
                <li>这成功打断了"冲击放大"的链条</li>
              </ul>
            `
          },
          {
            type: 'kp',
            title: '消费平滑 (Smoothing Consumption)',
            en: 'Smoothing Consumption',
            tags: ['exam'],
            body: `
              <p>家庭根据对未来的<em>预期</em>制定一辈子的消费计划，并对冲击做反应：</p>
              <ul>
                <li>冲击是<strong>永久性</strong>的 → <em>调整长期消费</em>（永久减开支）</li>
                <li>冲击是<strong>临时性</strong>的 → <em>不改变长期消费</em>（"挺一挺就过去了"）</li>
              </ul>
            `
          },
          {
            type: 'kp',
            title: '平滑消费有两个限制',
            en: 'Limitations to Smoothing',
            tags: ['exam', 'key'],
            body: `
              <ul>
                <li><strong>Credit constraints（信贷约束）</strong>：能借多少 / 是否能借都受限</li>
                <li><strong>Weakness of will（意志薄弱）</strong>：明知该为未来做准备却做不到</li>
              </ul>
              <p>所以"平滑消费"在现实中<em>常常失败</em>。</p>
            `
          },
          {
            type: 'analogy',
            text: '想想"双 11 剁手"——明知明天的我会后悔，但今晚就是停不下来。这就是 weakness of will 的日常版本。'
          },
          {
            type: 'kp',
            title: '"收入变化 = 消费变化"的 3 个条件（重要！）',
            en: '3 Conditions',
            tags: ['exam'],
            body: `
              <p>当家庭满足下列任一条件时，收入变化会立刻引起<em>等量</em>的消费变化：</p>
              <ol>
                <li>个人 / 家庭<strong>信贷受限</strong> — 不能靠借钱平滑消费</li>
                <li>过去<strong>没存钱</strong>（意志薄弱）</li>
                <li>没有 / 有限的<strong>共同保险</strong></li>
              </ol>
              <p>这就是为什么穷人 / 弱势群体在衰退中受打击最大 — 他们最不能平滑消费。</p>
            `
          }
        ]
      },
      {
        id: 'sec3-3',
        title: 'Part III · 经济波动与投资',
        en: 'Economic Fluctuations & Investment',
        icon: '🏗️',
        intro: '消费比 GDP 平稳；投资正相反 — 它比 GDP 更剧烈。原因是它围绕"信心 (confidence)"打转。',
        blocks: [
          {
            type: 'kp',
            title: '投资为什么这么"善变"？',
            en: 'Volatile Investment',
            tags: ['exam'],
            body: `
              <p>企业是逐利的，会根据<em>临时和永久冲击</em>都调整投资计划。</p>
              <p>关键：投资决策依赖于<strong>对未来需求的预期 (expectations)</strong>。</p>
            `
          },
          {
            type: 'kp',
            title: '良性循环 (Virtuous Circle)',
            en: 'Virtuous Circle',
            tags: ['exam'],
            body: `
              <p>对未来高需求预期 → 高<em>产能利用率 (capacity utilization)</em><br>
              → 鼓励投资 → 进一步提高需求 → 再回到顶端 ……</p>
              <p>经济进入"上升螺旋"。</p>
            `
          },
          {
            type: 'kp',
            title: '恶性循环 (Vicious Circle)',
            en: 'Vicious Circle',
            tags: ['exam'],
            body: `
              <p>反过来：</p>
              <ul>
                <li>低未来需求预期</li>
                <li>→ 低产能利用率 + 低利润</li>
                <li>→ 没有动力投资 / 雇人</li>
                <li>→ 企业和工人花的钱更少</li>
                <li>→ 又回到低需求……</li>
              </ul>
              <p>经济进入"下降螺旋"。</p>
            `
          },
          {
            type: 'analogy',
            text: '就像聚会的气氛：大家越嗨，越多人想加入；冷场的时候，大家越想早点离开。预期会自我实现。'
          },
          {
            type: 'kp',
            title: '案例：美国新技术投资 + 互联网泡沫',
            en: 'Investment in New Technologies (US)',
            body: `
              <p>1990s 末美国对新技术的投资迅猛上升 — 直到 2000 年的 <em>dotcom bubble（互联网泡沫）</em>破裂。</p>
              <p>说明投资周期与<em>预期</em>密不可分，泡沫破裂时跌得也最猛。</p>
            `
          },
          {
            type: 'kp',
            title: '商业信心 (Business Confidence) 与投资',
            en: 'Confidence and Investment',
            tags: ['exam'],
            body: `
              <p>欧元区 1996–2020 的数据显示：<strong>商业信心指数</strong>和<strong>投资</strong>几乎同步上下。</p>
              <p>近期事件 — <em>COVID-19 疫情</em> 与 <em>俄乌战争</em> — 都让欧元区商业信心断崖式下跌。</p>
            `
          },
          {
            type: 'kp',
            title: '不同收入国家投资波动差异',
            en: 'Volatility & Investment',
            body: `
              <p><strong>高收入、金融市场发达</strong>的国家：投资波动相对较小，因为有更多"缓冲器"</p>
              <p><strong>低收入、金融市场欠发达</strong>的国家：投资波动剧烈得多 — 借不到钱，无法平滑</p>
            `
          },
          {
            type: 'kp',
            title: '其他 GDP 分项怎么变？',
            en: 'Other Components of GDP',
            tags: ['exam'],
            body: `
              <ul>
                <li><strong>政府支出 G</strong>：比投资<em>更稳</em>，因为不依赖商业信心</li>
                <li><strong>出口 X</strong>：取决于<em>其他国家的需求</em> → 跟着主要出口市场的商业周期波动</li>
              </ul>
            `
          },
          {
            type: 'tip',
            text: '记忆口诀：C 较稳（家庭努力平滑）、I 最颠（信心驱动）、G 最稳（政府不会突然停摆）、X 看别人脸色。'
          }
        ]
      },
      {
        id: 'sec3-4',
        title: '本节速记 · 3 条总结',
        en: 'Summary',
        icon: '📌',
        blocks: [
          {
            type: 'mindmap',
            title: '📊 Unit 3 三条总结',
            items: [
              {
                text: '<strong>国民账户系统</strong>用于度量经济',
                children: [
                  'GDP = C + I + G + X − M',
                  '三种测法：收入 / 支出 / 生产 — 数额相同'
                ]
              },
              {
                text: '经济增长不平滑 — 经历商业周期',
                children: [
                  '家庭尝试平滑消费（信贷约束是最大障碍）',
                  '投资比 GDP 更波动；预期和信心至关重要'
                ]
              },
              {
                text: '冲击 (shocks) 扰乱家庭和 / 或整个经济',
                children: [
                  '自我保险与共同保险都很重要',
                  '冲击会在经济中放大，并在国家间传播'
                ]
              }
            ]
          },
          {
            type: 'tip',
            text: '👉 下节预告：Unit 4 我们会用"乘数效应 (multiplier)"和"财政政策"来分析政府如何在恶性循环里"按暂停键"。'
          }
        ]
      }
    ]
  }
];

/* ============================================
   UNIT 4 · 总需求与财政政策
   ============================================ */
UNITS.push({
  id: 4,
  roman: 'IV',
  nameZh: '总需求与财政政策',
  nameEn: 'Aggregate Demand and Fiscal Policy',
  chapter: 'CORE Ch.14',
  pages: 49,
  icon: '🏛️',
  color: 'mistblue',
  status: 'unlocked',
  summary: 'Unit 3 看了为什么经济会上下波动，Unit 4 给出工具：用一个"总需求模型"看政府能不能、什么时候、用什么方式把经济稳住。核心公式：Y = C + I + G + X − M，核心概念：乘数、自动稳定器、节俭悖论、财政刺激 vs 紧缩。',
  objectives: [
    '能写出 Aggregate Demand (AD) 的方程：AD = C + I 以及完整版 AD = C + I + G + X − M',
    '理解消费函数 = autonomous consumption + MPC × Y，并区分 MPC < 1 的含义',
    '掌握"乘数过程 (multiplier process)"：能解释为什么 GDP 总变化常常 > 初始支出变化',
    '说出乘数模型成立的 4 个假设，以及它们何时不成立',
    '理解家庭"target wealth"如何驱动 precautionary saving，以及房价如何通过两条渠道影响消费',
    '区分 budget balance / deficit / surplus；区分 fiscal stimulus（凯恩斯式）vs austerity（紧缩）',
    '解释"节俭悖论 (paradox of thrift)"和"合成谬误 (fallacy of composition)"',
    '了解 fiscal multiplier 的影响因素（MPC / m / 税率 / 挤出效应 / 预期）',
    '掌握 government debt / debt-to-GDP ratio 的概念，以及 sovereign debt crisis'
  ],
  bridge: {
    prev: 'Unit 3 描述了经济会波动（消费 / 投资 / 商业周期），但还没说"政府能不能干预"。',
    next: 'Unit 5 把镜头对准劳动力市场——工人和企业如何决定就业与工资，把宏观和微观连起来。'
  },
  sections: [
    {
      id: 'sec4-0',
      title: '本节大背景',
      en: 'Setting the Stage',
      icon: '🎬',
      intro: '上一节我们说经济会上下波动；这节核心问题是：政府能不能，以及怎么"按一下暂停键"让波动小一点？',
      blocks: [
        {
          type: 'kp',
          title: '本节要回答的 3 个问题',
          en: '3 Big Questions',
          tags: ['exam', 'key'],
          body: `
            <p>当家庭和企业的总体决策让经济不稳定时：</p>
            <ol>
              <li><strong>政府如何稳定经济？</strong></li>
              <li><strong>为什么政府政策可能<em>无效</em>？</strong></li>
              <li><strong>如何建模产出和失业之间的联系？</strong></li>
            </ol>
            <p>整节课就是用一个"总需求模型 (Aggregate Demand model)"来给出回答。</p>
          `
        },
        {
          type: 'kp',
          title: '"政府规模"的实证图：税收 / GDP',
          en: 'Size of Government',
          body: `
            <p>老师 Page 5 用红线展示<em>联邦 + 地方政府税收占 GDP 的比例</em>—— 这是一个对"政府部门规模"的良好度量。</p>
            <p>20 世纪后期常被叫做 <strong>"Great Moderation"（大稳定时期）</strong>：经济波动相对温和。一个广为接受的解释是政府"变大"了 → 自动平滑了波动。</p>
          `
        },
        {
          type: 'tip',
          text: '别和 Unit 1 的"size of government"概念搞混 — Unit 1 讲的是"跨国差异"，Unit 4 讲的是"在波动中起的稳定作用"。'
        }
      ]
    },
    {
      id: 'sec4-1',
      title: 'Part I · 总需求函数及其组件',
      en: 'The Aggregate Demand Function and its Components',
      icon: '📈',
      intro: '我们一步一步搭建"AD 模型"：从消费函数开始 → 加上投资 → 加上政府和外贸 → 看冲击如何通过乘数放大。',
      blocks: [
        {
          type: 'kp',
          title: '消费函数 (Consumption Function)',
          en: 'Consumption Function',
          tags: ['exam', 'key'],
          body: `
            <p>家庭消费分成<strong>两部分</strong>：</p>
            <ol>
              <li><strong>自主消费 (Autonomous consumption, c₀)</strong>：即使收入为 0 也会花的固定金额（房租、口粮、电费这种没办法省的）</li>
              <li><strong>依赖收入的消费 (c₁·Y)</strong>：收入每增加 1 元，会拿出 c₁ 元来消费</li>
            </ol>
            <p>所以消费函数写成：</p>
          `
        },
        {
          type: 'formula',
          tex: 'C = c_0 + c_1 \\cdot Y',
          label: 'C：总消费 / c₀：自主消费 / c₁：边际消费倾向 MPC / Y：收入'
        },
        {
          type: 'kp',
          title: '边际消费倾向 (MPC) — 消费函数的"斜率"',
          en: 'Marginal Propensity to Consume',
          tags: ['exam', 'key'],
          body: `
            <p><strong>消费函数斜率 = MPC = c₁</strong>。</p>
            <ul>
              <li>斜率<strong>越陡</strong> → 收入变化引起的消费响应越大</li>
              <li><strong>c₁ &lt; 1</strong>：每多赚 1 元，只有 c₁ 元会被花掉，剩下 (1 − c₁) 元会被储蓄</li>
            </ul>
          `
        },
        {
          type: 'analogy',
          text: '想象你每月多赚 1000 元。如果你 MPC = 0.7，你会花掉 700 元（外卖、新衣服、订阅服务）+ 存 300 元。整个国家加起来，这个比例决定了"消费会有多旺盛"。'
        },
        {
          type: 'kp',
          title: '搭出第一版 AD：AD = C + I',
          en: 'Aggregate Demand (without G, X−M)',
          tags: ['exam'],
          body: `
            <p>先不考虑政府和外贸，<strong>总需求 (Aggregate Demand)</strong> 就是：</p>
          `
        },
        {
          type: 'formula',
          tex: 'AD = C + I',
          label: '其中 I（投资）暂时假设不依赖产出 Y → AD 线斜率就等于 MPC，而 MPC < 1 所以 AD 线斜率小于 45°'
        },
        {
          type: 'kp',
          title: '商品市场均衡 (Goods Market Equilibrium)',
          en: 'Goods Market Equilibrium',
          tags: ['exam', 'key'],
          body: `
            <p><strong>均衡点：Y = AD</strong>，即"产出 = 总需求"。在图上是 AD 线和 45° 线的交点。</p>
            <p>这是 Unit 2 学过"自我维持的均衡"概念在 Unit 4 的具体应用。</p>
          `
        },
        {
          type: 'kp',
          title: '乘数过程 · The Multiplier Process（重头戏）',
          en: 'The Multiplier Process',
          tags: ['exam', 'key'],
          body: `
            <p><strong>乘数 (Multiplier)</strong> = 总产出变化 / 初始支出变化。</p>
            <p>它衡量"一颗石子扔进经济池子，激起的所有涟漪加起来有多大"。</p>
            <p>看一个<strong>负向投资冲击</strong>的链条（PPT Page 10）：</p>
            <ol>
              <li>投资 I 下降 → 总需求 AD 下降</li>
              <li>产出和收入下降</li>
              <li>企业根据需求调整生产：需求下降 → 生产下降</li>
              <li>这又导致更进一步（更小）的需求和收入下降</li>
              <li>……如此循环</li>
              <li>所有这些"连续下降"加起来 = 乘数大小</li>
              <li>新均衡在 Z 点</li>
            </ol>
          `
        },
        {
          type: 'analogy',
          text: '老师 Page 12 的关键句：经济中"我的支出 = 你的收入；你的支出 = 我的收入"。所以一颗石子激起的涟漪会回到自己身上 — 这就是为什么乘数 > 1 是常态。'
        },
        {
          type: 'kp',
          title: '乘数的三种情况',
          en: 'Three Cases of Multiplier',
          tags: ['exam'],
          body: `
            <ul>
              <li><strong>乘数 = 1</strong>：GDP 增加 = 初始支出增加（涟漪没回来）</li>
              <li><strong>乘数 &gt; 1</strong>：GDP 总增加 &gt; 初始支出增加（涟漪反复回来）</li>
              <li><strong>乘数 &lt; 1</strong>：因为漏出（税、进口、储蓄）太多，GDP 增加反而 &lt; 初始支出</li>
            </ul>
            <p><em>什么会让乘数变小？</em>税收、进口、工资变动。</p>
          `
        },
        {
          type: 'kp',
          title: '乘数模型成立的 4 个假设（很重要）',
          en: '4 Assumptions',
          tags: ['exam', 'key'],
          body: `
            <p>乘数能"逐级放大"，是因为以下 4 条同时成立：</p>
            <ol>
              <li><strong>有闲置资源</strong>：生产设施有空闲产能、有失业工人 (spare capacity + unemployed labor)</li>
              <li><strong>工资不受产出变化影响</strong>（短期内 wages are sticky）</li>
              <li><strong>价格不调整</strong>（短期内 prices are sticky）</li>
              <li>对正向冲击（投资上升）也对称：有空闲产能 + 工资固定 → 成本不会随产出上升 → 企业愿意以原价多供应</li>
            </ol>
            <p><strong>如果这些假设不成立</strong>（比如经济已经满产能、工资能涨）→ <em>乘数会更小</em>。</p>
          `
        },
        {
          type: 'warn',
          text: '考试常陷阱：当老师问"为什么乘数效应会减弱"时，要想到 — 充分就业（满产能）+ 工资 / 价格能调整 + 漏出（税 / 进口 / 储蓄）。'
        },
        {
          type: 'kp',
          title: '消费函数本身可以"整体移动"',
          en: 'Shifts in the Consumption Function',
          body: `
            <p>除了"沿着 AD 线滑动"（收入变化），消费函数本身也会<em>整条线往上 / 往下移</em>。</p>
            <ul>
              <li>信贷约束 + 消费平滑 → 反映在 AD 曲线斜率和乘数大小上</li>
              <li>消费决策也能让 AD 曲线<strong>整体移动</strong></li>
              <li>例：<strong>房价下跌</strong> → 房贷家庭觉得财富缩水 → 他们多储蓄（<strong>预防性储蓄 precautionary saving</strong>）→ <em>自主消费 c₀ 下降</em> → AD 整体下移</li>
            </ul>
          `
        },
        {
          type: 'case',
          title: '案例：1929 大萧条 (The Great Depression)',
          body: `
            <p>用 AD 模型还原这一历史事件：</p>
            <ul>
              <li><strong>A 点</strong>：1929 商品市场均衡（"风平浪静"）</li>
              <li><strong>B 点</strong>：投资 I 崩盘 → AD 向下移</li>
              <li><strong>C 点</strong>：自主消费 c₀ 也崩了（股市崩盘 / 悲观情绪 / 银行危机 / 信贷崩溃）→ AD <em>进一步</em>向下移</li>
            </ul>
            <p>多个负面冲击叠加 + 没有政府干预 = 美国 GDP 在 1929-1933 间下降 ~30%。</p>
          `
        },
        {
          type: 'interactive',
          tool: 'gdp'
        }
      ]
    },
    {
      id: 'sec4-2',
      title: 'Part II · 家庭财富',
      en: 'Household Wealth',
      icon: '🏠',
      intro: '为什么家庭会主动"踩刹车"减少消费？答案在它们对自己"目标财富"的执念。',
      blocks: [
        {
          type: 'kp',
          title: '家庭资产负债表 · The Household Balance Sheet',
          en: 'Household Balance Sheet',
          tags: ['exam', 'key'],
          body: `
            <p>家庭行为如何影响 AD？答：<strong>家庭财富影响自主消费 c₀</strong>。</p>
            <p><strong>目标财富 (Target wealth)</strong> = 家庭努力维持的财富水平。</p>
            <p><strong>总广义财富 (Total broad wealth)</strong> 包括 3 部分：</p>
            <ul>
              <li>预期未来工作收入 (expected future earnings)</li>
              <li>金融财富 (financial wealth)</li>
              <li><strong>房屋净值 (home equity)</strong> = 房屋市价 − 抵押贷款余额</li>
            </ul>
          `
        },
        {
          type: 'kp',
          title: '预防性储蓄 · Precautionary Saving',
          en: 'Precautionary Saving',
          tags: ['exam', 'key'],
          body: `
            <p><strong>预防性储蓄</strong> = 家庭增加储蓄以<em>恢复</em>财富到目标水平 → <em>消费下降</em>。</p>
            <p>触发条件：当前实际财富 &lt; 目标财富时（比如失业风险上升、房价下跌、股市跌）。</p>
            <p><strong>预期收入下降</strong>会让家庭立刻削减消费来重建"安全垫"。</p>
          `
        },
        {
          type: 'analogy',
          text: '想象你听说裁员风声，立刻取消订餐外卖、退掉健身卡 — 这就是预防性储蓄。问题是，如果<em>所有人</em>都这样做，外卖店和健身房就真的没生意了……（节俭悖论的种子已经埋下）'
        },
        {
          type: 'kp',
          title: '房价如何影响消费？两条渠道',
          en: 'Housing & Consumption — 2 Channels',
          tags: ['exam', 'key'],
          body: `
            <ol>
              <li><strong>直接渠道（家庭财富）</strong>：房价跌 → home equity 缩水 → 总广义财富下降 → 预防性储蓄 → 消费下降</li>
              <li><strong>间接渠道（信贷约束）</strong>：房子是抵押品，房价低 → 借款能力下降 → 信贷约束更紧 → 消费下降</li>
            </ol>
            <p>这两条渠道在<strong>2008 全球金融危机</strong>中都发挥了作用。</p>
          `
        }
      ]
    },
    {
      id: 'sec4-3',
      title: 'Part III · 投资',
      en: 'Investment',
      icon: '🏗️',
      intro: '上节看了消费的"心理"，现在看企业怎么决定投不投。三个利率字母：ρ、r、p。',
      blocks: [
        {
          type: 'kp',
          title: '企业的投资决策 · 3 个关键利率',
          en: 'Investment Spending — Three Rates',
          tags: ['exam', 'key'],
          body: `
            <p>企业是否投资取决于以下 3 个数字的比较：</p>
            <ul>
              <li><strong>ρ (rho) — Owner's discount rate</strong>：所有者的折现率（"我自己有钱，不投这个能赚多少？"）</li>
              <li><strong>r — Interest rate on assets</strong>：资产 / 借款的利率（"我借钱投，要付多少利息？"）</li>
              <li><strong>p — Net profit rate on investment</strong>：投资项目的净利润率</li>
            </ul>
            <p><strong>投资准则：当 p &gt; ρ 且 p &gt; r 时，企业投资。</strong>（项目利润率必须同时高过自有资金的机会成本和借钱的利率）</p>
          `
        },
        {
          type: 'kp',
          title: '总投资函数 (Aggregate Investment Function)',
          en: 'Aggregate Investment Function',
          body: `
            <p>把所有企业的决定加起来 → <strong>总投资支出</strong>取决于 r 和 p 的关系。</p>
            <p>但实证上发现：<em>企业对机器设备的支出对利率 r 不太敏感</em> — 因为"未来需求预期"和"商业信心"的影响往往更大（呼应 Unit 3 的内容）。</p>
          `
        },
        {
          type: 'kp',
          title: '供给效应 vs 需求效应',
          en: 'Supply Effect vs Demand Effect',
          tags: ['exam'],
          body: `
            <p>外部冲击影响投资有两种方式：</p>
            <ul>
              <li><strong>供给效应 (Supply effect)</strong>：在<em>给定的项目集</em>下，预期利润率 p 上升（例：成本下降、新技术）</li>
              <li><strong>需求效应 (Demand effect)</strong>：每个项目所需的<em>产能 (desired capacity)</em>都增加（例：未来需求被看好）</li>
            </ul>
            <p>两种效应都会推动总投资上升，但作用机制不同。</p>
          `
        }
      ]
    },
    {
      id: 'sec4-4',
      title: 'Part IV · 财政政策',
      en: 'Fiscal Policy',
      icon: '🏛️',
      intro: '现在加上政府部门 — 政府怎么用税和支出"开刹车 / 给油"？',
      blocks: [
        {
          type: 'kp',
          title: '把政府和外贸加进 AD',
          en: 'Adding G and Net Exports',
          tags: ['exam', 'key'],
          body: `
            <p>完整的 AD 公式（和 Unit 3 一致）：</p>
          `
        },
        {
          type: 'formula',
          tex: 'AD = C + I + G + X - M',
          label: '政府支出 G 让 AD 曲线整体往上移；净出口 (X−M) 由汇率 + 海外需求决定'
        },
        {
          type: 'kp',
          title: '财政乘数 & 边际进口倾向',
          en: 'Fiscal Multiplier & MPM',
          tags: ['exam', 'key'],
          body: `
            <ul>
              <li><strong>财政乘数 (Fiscal multiplier)</strong>：政府支出初始变化引起的<em>总（直接 + 间接）</em>产出变化。它说明"政府花 1 元，GDP 最终会涨多少"。</li>
              <li><strong>边际进口倾向 m (Marginal propensity to import)</strong>：每多 1 元家庭收入中，花在<em>进口品</em>上的比例。这是乘数效应的"漏出"渠道之一。</li>
              <li>生产成本和汇率影响出口需求 X</li>
            </ul>
          `
        },
        {
          type: 'kp',
          title: '政府减弱波动的 3 种方式',
          en: 'How Government Dampens Fluctuations',
          tags: ['exam', 'key'],
          body: `
            <ol>
              <li><strong>政府规模 (Size of government)</strong>：与私人投资不同，政府支出通常很<em>稳</em>（医疗、教育不会随产能利用率波动，也不依赖商业信心）</li>
              <li><strong>转移支付 (Transfer payments)</strong>：政府提供失业救济金、并通过累进税进行收入再分配</li>
              <li><strong>直接干预 (Direct intervention)</strong>：政府主动用财政政策稳定 AD<br>
              · 衰退时：增支 / 减税（支撑 AD）<br>
              · 繁荣时：减支 / 增税（避免过热）</li>
            </ol>
          `
        },
        {
          type: 'kp',
          title: '正反馈 / 负反馈：让经济稳还是更乱？',
          en: 'Positive/Negative Feedback',
          body: `
            <p>家庭行为可能<em>平滑</em>经济，也可能<em>扰乱</em>经济。<strong>正反馈过程</strong>（自我强化）会放大冲击 → 经济不稳定；<strong>负反馈过程</strong>（自我削弱）会减小冲击 → 经济稳定。</p>
            <p>典型例子：<strong>节俭悖论 (Paradox of thrift)</strong> — 衰退时家庭<em>整体</em>努力增加储蓄，反而让总储蓄不上升。</p>
            <p>政府可以用：</p>
            <ul>
              <li><strong>自动稳定器 (automatic stabilizers)</strong> —— 不用投票，自动启动</li>
              <li><strong>财政刺激 (fiscal stimulus)</strong> —— 主动决策追加</li>
            </ul>
            <p>来避免深度衰退。</p>
          `
        },
        {
          type: 'kp',
          title: '财政政策与商业周期 · 预算公式',
          en: 'Fiscal Policy & the Business Cycle',
          tags: ['exam', 'key'],
          body: `
            <p>税收和转移支付是<strong>自动稳定器</strong>：经济好 → 税收自动上升 / 失业救济自动减少；经济差 → 反之。它们<em>自动</em>对冲经济扩张 / 收缩。</p>
            <p>政府也可以通过<strong>调整预算平衡</strong>来主动放大或缩小波动。</p>
          `
        },
        {
          type: 'formula',
          tex: 'BB = T - G',
          label: '预算平衡 BB = 税收 T − 政府支出 G'
        },
        {
          type: 'kp',
          title: '预算的三种状态',
          en: 'Budget States',
          tags: ['exam'],
          body: `
            <ul>
              <li><strong>预算平衡 (Budget in balance)</strong>：G = T</li>
              <li><strong>预算赤字 (Budget deficit)</strong>：G &gt; T（政府花的比收的多）</li>
              <li><strong>预算盈余 (Budget surplus)</strong>：G &lt; T（政府收的比花的多）</li>
            </ul>
          `
        },
        {
          type: 'kp',
          title: '节俭悖论 · The Paradox of Thrift（重要！）',
          en: 'Paradox of Thrift',
          tags: ['exam', 'key'],
          body: `
            <p>故事是这样的：衰退中，每个家庭都看到自己预算赤字 + 财富缩水 → <em>削减开支、多储蓄</em>。</p>
            <p>但整个经济中，<strong>"我的支出就是你的收入；你的支出就是我的收入"</strong>。</p>
            <p><strong>节俭悖论</strong>：当所有家庭都努力增加储蓄时，<em>总收入反而下降</em>，结果总储蓄并不会增加（甚至可能减少）。</p>
          `
        },
        {
          type: 'kp',
          title: '合成谬误 · Fallacy of Composition',
          en: 'Fallacy of Composition',
          tags: ['exam', 'key'],
          body: `
            <p>这是一个跨学科的逻辑陷阱：</p>
            <p><strong>对一部分（单个家庭）成立的，不一定对整体（经济）成立。</strong></p>
            <p>"每个人多储蓄是好事" 在<em>个人层面</em>对，在<em>经济整体</em>就错了。</p>
          `
        },
        {
          type: 'analogy',
          text: '🏟️ 类比：球场看比赛，前排几个人站起来能看得更清楚——但如果<em>所有人</em>都站起来，所有人看到的高度跟坐着没区别。"对个人成立"≠"对集体成立"。'
        },
        {
          type: 'kp',
          title: '凯恩斯 vs 紧缩 · Keynesian Policy vs Austerity',
          en: 'Keynesian vs Austerity',
          tags: ['exam', 'key'],
          body: `
            <p>面对衰退，政府有两条路：</p>
            <ul>
              <li><strong>Keynesian Policy（凯恩斯式）</strong>：增加转移、减税、增支 → 预算赤字上升，但避免深度衰退（"用政府的支出填上家庭和企业留下的洞"）</li>
              <li><strong>Austerity 紧缩</strong>：衰退时政府也增加储蓄（减支增税）<br>
                · 对单个家庭来说，多储蓄是好事<br>
                · 但所有人（包括政府）都这么做时，反而<em>加重</em>衰退<br>
                · 原因还是那句："my spending is your income"</li>
            </ul>
          `
        },
        {
          type: 'kp',
          title: '财政刺激如何运作',
          en: 'Fiscal Stimulus',
          tags: ['exam'],
          body: `
            <p>政府支出 G 上升 → 通过<strong>乘数</strong>放大 → 产出 Y 增加通常<em>大于</em> G 的初始增加。</p>
            <p>这是凯恩斯学派的核心逻辑：花 1 元，效应可能是 1.5 元、2 元甚至更多。</p>
          `
        },
        {
          type: 'case',
          title: '案例：COVID-19 期间的财政刺激',
          body: `
            <p>各国（特别是美、德、日）在 2020 年实施了史无前例的财政刺激：</p>
            <ul>
              <li>直接发钱给家庭（"刺激支票"）</li>
              <li>大规模失业补助</li>
              <li>给企业提供贷款 / 工资补贴（如德国 Kurzarbeit）</li>
            </ul>
            <p>结果：相比 2008 金融危机，COVID 衰退恢复得快得多。但代价是<em>政府债务大幅上升</em> → 接 Part V。</p>
          `
        },
        {
          type: 'kp',
          title: '紧缩政策的反作用',
          en: 'Austerity Policy',
          tags: ['exam'],
          body: `
            <p><strong>紧缩政策可以通过"进一步降低 AD"来强化衰退。</strong></p>
            <p>例：2010-2015 年欧洲（特别是希腊、西班牙、葡萄牙、爱尔兰）实施紧缩 → 经济衰退期更长、失业率更高。</p>
          `
        },
        {
          type: 'kp',
          title: '财政乘数大小取决于什么？',
          en: 'Determinants of Fiscal Multiplier',
          tags: ['exam', 'key'],
          body: `
            <ul>
              <li>边际消费倾向 MPC（越高 → 乘数越大）</li>
              <li>边际进口倾向 m（越高 → 乘数越小，因为漏出多）</li>
              <li>税率（越高 → 乘数越小）</li>
              <li><strong>挤出效应 (Crowding out)</strong>：在<em>资源充分就业</em>时，政府支出 1% 上升会"挤掉"一些私人支出（例：政府多招人，是从私营部门挖走的）</li>
              <li>家庭和企业的<strong>预期</strong>（如果他们预期政府以后会加税还债，可能现在就多储蓄，抵消刺激效果）</li>
            </ul>
            <p><strong>关键洞察</strong>：要让政府支出有效，它必须把<em>本来会闲置的资源</em>投入生产。</p>
            <p><strong>另一个关键</strong>：家庭和企业不仅<em>对</em>政策反应，还会<em>预期</em>政策！</p>
          `
        },
        {
          type: 'warn',
          text: '"挤出效应"是一个常考概念。它假设资源已经充分就业 — 与乘数模型的"有闲置资源"假设刚好相反。两者是同一个硬币的两面。'
        }
      ]
    },
    {
      id: 'sec4-5',
      title: 'Part V · 政府债务',
      en: 'Government Debt',
      icon: '💳',
      intro: '政府花了那么多钱，钱从哪里来？答：发债。但债太多会怎样？',
      blocks: [
        {
          type: 'kp',
          title: '基本预算赤字 vs 政府债务',
          en: 'Primary Deficit vs Government Debt',
          tags: ['exam', 'key'],
          body: `
            <ul>
              <li><strong>基本预算赤字 (Primary budget deficit)</strong> = 政府收入 − 支出，<em>不包括对政府债务的利息支付</em>。即 (G − T) 当 G &gt; T 时</li>
              <li>政府通过<strong>卖债券给公众</strong>来给赤字融资</li>
              <li><strong>政府债务 (Government debt)</strong> = 至今卖出的所有债券之和 − 已经到期的债券</li>
              <li>政府维持<em>可持续</em>债务比率的方法：逆转财政刺激 + 跑基本盈余（让 T &gt; G）</li>
            </ul>
          `
        },
        {
          type: 'kp',
          title: '主权债务危机 · Sovereign Debt Crisis',
          en: 'Sovereign Debt Crisis',
          tags: ['exam', 'key'],
          body: `
            <p><strong>主权债务危机</strong> = 政府债券被市场认为<em>有违约风险</em>的情况。</p>
            <p>当债券风险上升 → 利率（收益率）上升 → 政府借新债更贵 → 财政更紧 → 风险进一步上升……（恶性循环）</p>
            <p><strong>2010 案例</strong>：爱尔兰 / 希腊 / 西班牙 / 葡萄牙政府债券利率突然飙升 = 违约风险大幅上升的信号。这就是著名的"欧债危机 (European debt crisis)"。</p>
          `
        },
        {
          type: 'kp',
          title: '债务能不能"还清"？',
          en: 'Government Debt — Roll Over',
          body: `
            <ul>
              <li>大量债务相对 GDP 是问题：政府要付利息</li>
              <li>但<em>政府不必还清所有债务</em> — 它可以通过<strong>发行新债</strong>来"滚动 (roll over)"旧债</li>
              <li>不断增长的债务比率不可持续，但<em>没有规则规定多少债务才有问题</em>（这是模糊地带）</li>
            </ul>
          `
        },
        {
          type: 'kp',
          title: 'Debt-to-GDP Ratio · 债务 / GDP 比率',
          en: 'Debt-to-GDP Ratio',
          tags: ['exam', 'key'],
          body: `
            <p>债务水平要相对<em>经济规模</em>来看，不是绝对值。</p>
            <p><strong>债务比率下降的 3 种条件</strong>：</p>
            <ul>
              <li>基本预算余额为正（G &lt; T）</li>
              <li>GDP 增速 &gt; 政府债务增速</li>
              <li>通胀高（债务的<em>实际</em>价值下降）</li>
            </ul>
          `
        },
        {
          type: 'case',
          title: '案例：英国 1700-2020 政府债务 / GDP',
          body: `
            <p>PPT Page 41 的图：英国债务 / GDP 比率走过几次峰值，每次都是大事件：</p>
            <ul>
              <li><strong>1918 一战结束</strong>：战时大幅借债</li>
              <li><strong>1929 大萧条</strong>：经济崩盘 GDP 锐减</li>
              <li><strong>1945 二战结束</strong>：再次飙升到史高</li>
              <li><strong>2008 全球金融危机</strong>：金融救助 + 衰退使比率再上升</li>
            </ul>
            <p>有意思的是：每次飙升后比率都<em>慢慢</em>降下来 — 通过 GDP 增长 + 通胀 + 财政盈余的组合。</p>
          `
        }
      ]
    },
    {
      id: 'sec4-6',
      title: 'Part VI · 贸易的角色',
      en: 'The Role of Trade',
      icon: '🌐',
      intro: '在开放经济里，财政政策的效果还要看"外面世界"。',
      blocks: [
        {
          type: 'kp',
          title: '开放经济中的 AD',
          en: 'Foreign Markets and Aggregate Demand',
          tags: ['exam'],
          body: `
            <p>三句话总结贸易的影响：</p>
            <ol>
              <li><strong>外国市场重要</strong>：重要海外市场的经济增长率波动，通过<em>出口需求</em>影响国内 AD</li>
              <li><strong>进口减弱国内波动</strong>：家庭增加支出时，一部分流向进口商品 → 国内冲击被部分"分摊"出去</li>
              <li><strong>贸易约束财政刺激</strong>：刺激的一部分通过进口流向其他经济体（spillover），如果 m（边际进口倾向）大，本国乘数变小</li>
            </ol>
          `
        },
        {
          type: 'tip',
          text: '这就是"小型开放经济"（如荷兰、爱尔兰、新加坡）做财政刺激为什么效果较弱的原因之一 — m 太大，刺激"漏"出去了。'
        }
      ]
    },
    {
      id: 'sec4-7',
      title: '本节速记 · 总结',
      en: 'Summary',
      icon: '📌',
      intro: '老师在 Page 46-48 用 4 大块总结了整节，再加一个"下节预告"。',
      blocks: [
        {
          type: 'mindmap',
          title: '🏛️ Unit 4 · 4 大块总结',
          items: [
            {
              text: '<strong>1. AD 函数及其组件</strong>',
              children: [
                '消费函数 取决于 target wealth（家庭目标财富）',
                '投资函数 取决于 投资回报 (p vs ρ vs r)',
                '政府支出 G',
                '净出口 取决于 汇率 + 外国需求'
              ]
            },
            {
              text: '<strong>2. 财政政策可以是自动稳定器</strong>',
              children: [
                '有效性取决于 fiscal multiplier',
                '政府用财政政策维持可持续债务比率（避免债务危机）'
              ]
            },
            {
              text: '<strong>3. 经济波动与商业周期</strong>',
              children: [
                '关键指标：GDP / 失业率',
                '家庭平滑消费 / 对冲击反应',
                '企业利润最大化 / 对需求预期反应'
              ]
            },
            {
              text: '<strong>4. 衡量经济规模</strong>',
              children: [
                'GDP（总需求）及其组成',
                'GDP 因消费和投资波动',
                '通胀调整使 GDP 可跨时比较'
              ]
            }
          ]
        },
        {
          type: 'tip',
          text: '👉 下节预告：消费和投资是 GDP 的重要组成 — Unit 5 我们要看让消费成为可能的"劳动力市场"：工人在那里挣收入，企业在那里购买重要的投入要素。'
        }
      ]
    }
  ]
});

// 暴露到全局
window.UNITS = UNITS;
