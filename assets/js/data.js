/* ==========================================================================
   Structured Profile & Resume Data — Chinese (zh)
   Compliance-safe public edition — zero internal docs, codenames, or metrics.
   ========================================================================== */

window.SITE_I18N = window.SITE_I18N || {};

window.SITE_I18N.zh = {
  lang: "zh-CN",
  docTitleHome: "赵跃兵 — Agent-Infra & SRE 基础设施工程师",
  docTitleResume: "个人简历 — 赵跃兵",

  ui: {
    brandName: "赵跃兵",
    nav: {
      overview: "概览",
      timeline: "履历",
      works: "代表成果",
      opensource: "开源与前沿",
      speaking: "公开演讲"
    },
    viewHome: "主页",
    viewResume: "简历",
    exportPdf: "导出 PDF",
    exportPdfAria: "导出 PDF 简历",
    langToggleText: "EN",
    langToggleTitle: "Switch to English",
    themeToDark: "切换深色模式",
    themeToLight: "切换浅色模式",
    heroCtaResume: "查看标准简历",
    heroCtaSpeaking: "公开演讲与分享",
    heroCtaCopyEmail: "复制邮箱",
    snapshotLabel: "Snapshot",
    copyEmailLabel: "邮箱",
    copiedPrefix: "已复制",
    sections: {
      timelineKicker: "01 / Career Arc",
      timelineTitle: "13 年职业演进",
      timelineDesc: "从自动化质量工程、非侵入式 JVM 沙箱与稳定性平台、端到端 SRE 风险防控，持续演进至 AI Agent-Infra。",
      filters: [
        { key: "all", label: "全部阶段" },
        { key: "agent", label: "Agent-Infra" },
        { key: "sre", label: "SRE & 风控" },
        { key: "stability", label: "稳定性平台" },
        { key: "qa", label: "测试开发" }
      ],
      worksKicker: "02 / Selected Systems",
      worksTitle: "代表架构与产品落地",
      worksDesc: "覆盖非侵入式流量录制回放、强弱依赖自动检测、核心应用无感上云、SRE 高可用治理与端到端技术风控。",
      ossKicker: "03 / Open Source & 2026 Focus",
      ossTitle: "开源贡献与 Agent-Infra 探索",
      ossDesc: "公开可验证的开源代码沉淀，以及 2026 年在 AI Agent 基础设施与评测体系方向的持续探索。",
      ossPanelTitle: "核心开源贡献",
      ossAllRepos: "全部仓库",
      radarPanelTitle: "2026 Agent-Infra 关注方向",
      radarBadge: "Active · 2026",
      speakingKicker: "04 / Public Speaking & Community",
      speakingTitle: "公开演讲与行业分享",
      speakingDesc: "收录历年在 ArchSummit 全球架构师峰会、QECon 全球软件质量&效能大会及阿里云开发者社区的公开演讲、出品与开源布道记录。",
      eduKicker: "05 / Background & Recognition",
      eduTitle: "教育背景与荣誉",
      eduCardTitle: "教育背景与工程理念",
      philosophyLabel: "工程理念",
      awardsCardTitle: "荣誉、专利与获奖"
    },
    resume: {
      toolbarHtml: "<strong>标准 A4 简历预览（公开合规版）</strong> · 点击右侧按钮可通过浏览器另存为 PDF",
      backHome: "← 返回个人主页",
      printBtn: "打印 / 导出 PDF",
      tagline: "Agent-Infra 模型研发工程师 · 分布式稳定性与 SRE 基础设施专家",
      expYears: "13 年工程经验",
      secProfile: "核心概览",
      secExperience: "工作经历与核心成果",
      secOpenSource: "开源代表作",
      secSpeaking: "行业大会与公开分享",
      secSkills: "技术栈与能力领域",
      secEdu: "教育背景与荣誉",
      secSummary: "自我评价",
      honorsBullets: [
        "<strong>2 次阿里巴巴集团年度个人荣誉奖</strong>（核心应用无感上云、安全生产与 SRE 平台产品化）；<strong>2 项核心技术专利布局</strong>（强弱依赖自动检测、线程级录制回放方向）。",
        "中航信最佳新员工；两次国家励志奖学金；全国大学生电子设计竞赛重庆市二等奖、全国信息技术单片机大赛三等奖、校科技创新先进个人。"
      ]
    },
    footerCopyright: "© 2016–2026 赵跃兵 (zhaoyb1990) · 个人主页与公开履历",
    footerResume: "标准简历"
  },

  profile: {
    name: "赵跃兵",
    handleLine: "Yuebing Zhao · @zhaoyb1990",
    location: "杭州 · 籍贯四川乐山",
    email: "zhaoyb1990@foxmail.com",
    github: "https://github.com/zhaoyb1990",
    statusText: "2026 · 阿里巴巴 · Agent-Infra 模型研发工程师",
    headline: "基础设施工程师 — 从大规模分布式稳定性与运行期沙箱，演进至 AI Agent-Infra",
    lead:
      "13 年软件质量效能、服务端稳定性与工程基础设施架构经验。深耕非侵入式 JVM 字节码沙箱、流量录制回放、强弱依赖自动检测、SRE 安全生产与端到端技术风险防控，是阿里巴巴开源项目 jvm-sandbox-repeater（2.6k+ Stars）核心作者，曾任 ArchSummit 与 QECon 专题出品人及演讲嘉宾；现聚焦大模型 Agent 基础设施与模型工程研发。",
    resumeSummary:
      "13 年一线工程与技术基础设施研发经验（阿里巴巴集团累计 10 年，历任淘宝高级测试开发专家、钉钉基础平台质量负责人，现任 Agent-Infra 模型研发工程师）。具备从 0 到 1 架构设计、底层核心研发到跨业务线规模化产品落地的全链路实战能力：历年保障天猫双十一大促稳定性，从 0 到 1 搭建电商服务端 SRE 体系，负责 JVM-Sandbox 开源及模块生态建设并开源核心框架 jvm-sandbox-repeater（2.6k+ Stars）；主导钉钉端到端技术风险防控与基础平台质量体系建设；现专注 AI Agent 评测沙箱、Agent Harness 与模型研发工程基础设施。2 次获集团年度个人荣誉奖，多次受邀担任 ArchSummit、QECon 专题出品人及演讲嘉宾。",
    selfEvaluation:
      "技术驱动型工程师，保持对底层原理与前沿工程范式的持续好奇心；擅长用工程化、平台化与自动化手段解决复杂系统痛点，兼具架构抽象能力与规模化产品落地闭环经验，拥有技术团队一线带队经历。",
    meta: [
      { key: "当前角色", val: "阿里巴巴 · Agent-Infra 模型研发" },
      { key: "工程年限", val: "13 年（2013 – 2026）" },
      { key: "开源代表作", val: "jvm-sandbox-repeater (2.6k+ ★)", href: "https://github.com/alibaba/jvm-sandbox-repeater" },
      { key: "行业角色", val: "ArchSummit · QECon 专题出品人" },
      { key: "常驻城市", val: "中国 · 杭州" },
      { key: "联系邮箱", val: "zhaoyb1990@foxmail.com", copy: "zhaoyb1990@foxmail.com" }
    ]
  },

  metrics: [
    { value: "13 yr", label: "工程与基建实战", note: "中航信 · 京东金融 · 淘宝 · 钉钉 · 阿里" },
    { value: "2.6k+ ★", label: "开源核心作者", note: "jvm-sandbox-repeater 核心开发者" },
    { value: "ArchSummit", label: "行业大会出品与演讲", note: "ArchSummit · QECon 专题出品人" },
    { value: "2 × 2", label: "个人荣誉与专利", note: "2 次集团个人荣誉奖 · 2 项技术专利" }
  ],

  timeline: [
    {
      period: "2026.02 – 至今",
      duration: "进行中",
      stage: "Agent-Infra",
      category: "agent",
      current: true,
      company: "阿里巴巴",
      role: "Agent-Infra 模型研发工程师",
      summary:
        "从大规模分布式稳定性与运行期沙箱基础设施，迈向大模型 Agent Infrastructure 与模型研发工程体系。",
      bullets: [
        "<strong>Agent 评测与执行沙箱</strong>：围绕 Coding Agent 与长程终端任务（Long-Horizon Terminal / SWE 评测场景），探索高隔离、可复现、高吞吐的沙箱运行环境与确定性评分基础设施。",
        "<strong>Agent Harness 与模型工程</strong>：研究并实践代码智能体运行时编排（Agent Harness / Tool-Use SDK）、轨迹数据闭环及面向后训练的模型工程基建。"
      ],
      tags: ["Agent-Infra", "Evaluation Sandbox", "Coding Agent", "Agent Harness", "Post-Training Infra"]
    },
    {
      period: "2023.02 – 2026.01",
      duration: "3 年",
      stage: "SRE & 风控",
      category: "sre",
      current: false,
      company: "钉钉（中国）信息技术有限公司",
      role: "高级测试开发专家 · 钉钉基础平台质量负责人 / SRE",
      summary:
        "担任钉钉基础平台质量负责人，通盘负责技术风险防控与 SRE 基础设施体系建设，实线带领工具研发团队完成端到端风控与质量平台落地。",
      bullets: [
        "<strong>端到端技术风险防控体系</strong>：提出并落地从需求阶段贯通至线上运行的全生命周期研发风险追踪体系，前移质量与稳定性防线。",
        "<strong>变更风险评估与自动观测</strong>：建设基于代码变更维度的风险评估能力与发布期自动观测闭环，降低线上变更引入风险。",
        "<strong>稳定性与质量工具矩阵</strong>：统筹推进统一流控限流平台、灰度与故障演练体系，以及集成测试、UI 自动化、智能化测试等质量工程工具建设。"
      ],
      tags: ["端到端技术风控", "变更风险评估", "统一流控", "故障演练", "智能化测试"]
    },
    {
      period: "2016.08 – 2023.01",
      duration: "6.5 年",
      stage: "稳定性平台",
      category: "stability",
      current: false,
      company: "淘宝（中国）软件有限公司",
      role: "高级测试开发工程师 → 测试开发专家 → 高级测试开发专家",
      summary:
        "历年参与天猫双十一大促稳定性保障，历时 6 年半主导构建非侵入式服务端稳定性平台、JVM-Sandbox 模块生态、大规模无感上云回归体系，并从 0 到 1 搭建电商服务端 SRE 体系。",
      bullets: [
        "<strong>非侵入式流量录制回放平台与开源</strong>：基于 JVM-Sandbox 主导架构设计、核心模块研发与多层开放模型落地，实现业务零改造快速接入录制回放；攻克多线程切换场景下的线程级录制回放难题（专利布局）；核心能力开源为 <code>alibaba/jvm-sandbox-repeater</code>，在经济体内部服务大规模应用回归。",
        "<strong>强弱依赖自动化检测体系</strong>：从 0 到 1 探索基于非侵入式字节码增强与请求级故障隔离的强弱依赖自动判定方案（专利布局），持续演进实现常态化、低成本的系统依赖资产自动保鲜。",
        "<strong>核心应用无感上云质量保障</strong>：依托录制回放、读写接口识别、结构化精细断言与跨机房网络延迟模拟等能力，主导核心电商应用迁移上云的自动化回归，实现低业务测试成本平滑上云（获集团年度个人荣誉奖）。",
        "<strong>安全生产与 SRE 平台产品化</strong>：围绕“沉淀、发现、治理、度量、预防”闭环，落地核心 API 监控 SLA 自动补齐与降噪、架构风险自动化扫描、应用风险画像、业务链路梳理、高可用等级分析模型与变更风控，推动核心业务线上稳定性显著提升（获集团年度个人荣誉奖）。"
      ],
      tags: ["JVM-Sandbox", "流量录制回放", "强弱依赖检测", "核心上云", "SRE 安全生产", "全链路压测"]
    },
    {
      period: "2015.09 – 2016.07",
      duration: "11 个月",
      stage: "测试开发",
      category: "qa",
      current: false,
      company: "网银在线科技有限公司（京东金融）",
      role: "测试开发工程师",
      summary:
        "负责营销平台接口自动化、Web UI 自动化框架与持续性能测试平台建设。",
      bullets: [
        "<strong>Web UI 与接口自动化框架</strong>：基于 Selenium + Java 注解反射实现页面元素自动注入，结合自研 Chrome 扩展自动生成元素定义，降低维护成本；构建 Maven + TestNG + Jenkins 持续集成体系。",
        "<strong>效率工具与插件研发</strong>：独立设计多格式（JSON / XML / CSV / Map）统一数据断言对比工具；基于 Hudson/Jenkins 扩展开发 TestNG 用例成功率多维统计插件；搭建 JMeter + Jenkins 持续性能测试平台。"
      ],
      tags: ["Java", "Selenium", "TestNG", "Jenkins Plugin", "JMeter", "CI/CD"]
    },
    {
      period: "2013.07 – 2015.08",
      duration: "2 年",
      stage: "测试开发",
      category: "qa",
      current: false,
      company: "中国民航信息网络股份有限公司",
      role: "测试开发工程师",
      summary:
        "奠定扎实的测试开发与全栈工程基础，主动推动移动端自动化与内部研发效能工具落地，获公司「最佳新员工」。",
      bullets: [
        "<strong>移动端跨平台自动化体系</strong>：主导基于 Appium 的 Android / iOS / WP 自动化测试框架选型，引入 Spring DI 统一管理页面元素规范。",
        "<strong>接口工具与内部系统开发</strong>：自研可视化 HTTP 报文生成与分发测试工具提升手工测试准确率；1 个月内自学并上线基于 Spring + Struts + Hibernate 的内部管理系统并面向测试团队开展专题培训。"
      ],
      tags: ["Appium", "Spring", "HTTP 工具研发", "自动化测试", "最佳新员工"]
    }
  ],

  projects: [
    {
      index: "01",
      featured: true,
      title: "非侵入式流量录制回放平台与开源框架（JVM-Sandbox-Repeater）",
      period: "2018 – 2020 · 淘宝 & 开源社区",
      badges: [
        { text: "2.6k+ ★ 开源核心", type: "accent" },
        { text: "技术专利布局", type: "award" }
      ],
      desc:
        "针对大型微服务集群回归接入成本高、测试环境隔离难、底层能力重复建设等痛点，基于 JVM-Sandbox 字节码增强技术打造「基础原子层 + 数据能力层 + 上层产品层」多层开放模型。实现业务零代码改造快速接入流量录制回放，并突破复杂多线程上下文切换下的线程级录制回放难题。",
      impact:
        "2019 年 7 月正式对外开源为 alibaba/jvm-sandbox-repeater（2.6k+ Stars / 727 Forks），在经济体内部服务上千应用回归测试，成为业界 Java 服务端录制回放代表性开源方案。",
      tags: ["JVM-Sandbox", "字节码增强", "录制回放", "多层开放模型", "读写识别"],
      links: [
        { label: "GitHub 开源仓库", href: "https://github.com/alibaba/jvm-sandbox-repeater" },
        { label: "阿里云社区架构揭秘", href: "https://developer.aliyun.com/article/741772" }
      ]
    },
    {
      index: "02",
      featured: false,
      title: "服务强弱依赖自动化检测体系",
      period: "2017 – 2021 · 淘宝",
      badges: [{ text: "技术专利布局", type: "award" }],
      desc:
        "突破传统靠人工翻代码、看链路与重启容器注入故障的低效模式。基于 JVM-Sandbox 动态字节码增强与请求级线程隔离故障注入，从早期真实流量回放逐步演进至低成本、可持续保鲜的自动化强弱依赖判定体系，并结合链路特征与返回值断言实现接口级依赖拓扑沉淀。",
      impact:
        "在多业务线核心应用规模化落地，彻底解决系统依赖梳理“一次性专项、迅速过时”的行业难题，为架构治理、容量评估与变更风控提供基础依赖资产。",
      tags: ["强弱依赖", "故障注入", "线程级隔离", "链路分析", "混沌工程"],
      links: [
        { label: "QECon 公开演讲议程", href: "https://www.itdks.com/Home/Act/apply?mUid=3049982&id=5622" }
      ]
    },
    {
      index: "03",
      featured: false,
      title: "核心电商应用无感上云质量保障方案",
      period: "2019 · 淘宝",
      badges: [{ text: "集团年度个人荣誉奖", type: "award" }],
      desc:
        "面向核心业务大规模迁移上云过程中云上云下架构差异、功能与体验一致性校验难题，依托录制回放、读写接口识别、结构化精细断言及跨机房网络延迟确定性模拟能力，建立机房级监控与一键自动化验收闭环。",
      impact:
        "支撑核心业务以极低业务测试成本完成平滑上云回归，提前暴露潜在延迟与架构兼容性隐患，保障大促核心链路平稳运行。",
      tags: ["核心上云", "延迟模拟", "精细化断言", "自动化回归", "稳定性巡检"],
      links: []
    },
    {
      index: "04",
      featured: false,
      title: "安全生产与 SRE 风险治理产品化平台",
      period: "2020 – 2023 · 淘宝",
      badges: [{ text: "集团年度个人荣誉奖", type: "award" }],
      desc:
        "围绕安全生产“沉淀、发现、治理、度量、预防”五步闭环，提出并产品化落地核心 API 监控 SLA 自动补齐与告警降噪、架构风险自动化扫描巡检、应用全局风险画像、业务链路分析，以及基于流量、预期与强弱依赖维度的应用高可用等级分析模型与变更风险预防方案。",
      impact:
        "推动服务端稳定性治理从被动响应转向常态化自动巡检与前置预防，助力核心业务线上故障分实现大幅收敛。",
      tags: ["SRE 平台", "应用风险画像", "高可用等级模型", "SLA 降噪", "变更风控"],
      links: []
    },
    {
      index: "05",
      featured: false,
      title: "钉钉端到端技术风险防控与质量效能体系",
      period: "2023 – 2026 · 钉钉",
      badges: [{ text: "端到端体系建设", type: "accent" }],
      desc:
        "从需求、开发、变更到线上运行全生命周期审视技术风险，系统化建设《端到端技术风险防控体系》。统筹落地基于代码变更的风险评估引擎、变更风险自动观测、统一流控平台、灰度与故障演练基础设施，并协同推进集成测试、UI 自动化与智能化测试工具矩阵。",
      impact:
        "建立起贯通研发态与运行态的统一风控与质量效能防线，提升大规模协同办公产品的变更安全性与多端交付质量。",
      tags: ["代码变更风控", "变更自动观测", "统一流控", "灰度演练", "智能化测试"],
      links: [
        { label: "ArchSummit 2023 出品专题", href: "https://archsummit.infoq.cn/2023/shanghai/track/1500" },
        { label: "QECon 深圳站出品专场", href: "https://www.qecon.com.cn/SZ4" }
      ]
    }
  ],

  openSource: [
    {
      repo: "alibaba/jvm-sandbox-repeater",
      url: "https://github.com/alibaba/jvm-sandbox-repeater",
      role: "核心作者 · #1 Contributor",
      shortRole: "核心作者",
      stars: "2.6k+",
      forks: "727",
      lang: "Java",
      desc:
        "基于 JVM-Sandbox 的 Java 服务端非侵入式流量录制与回放开源解决方案。支持 HTTP / Dubbo / MyBatis / Redis 等插件化扩展与子调用 Mock，广泛应用于业务回归、线上问题复现与压测流量准备。"
    },
    {
      repo: "alibaba/jvm-sandbox",
      url: "https://github.com/alibaba/jvm-sandbox",
      role: "Contributor",
      shortRole: "Contributor",
      stars: "7.8k+",
      forks: "1.9k+",
      lang: "Java",
      desc:
        "JVM 非侵入式运行期 AOP 沙箱容器。参与模块类加载路由（class routing）等底层扩展能力共建，为上层录制回放、故障注入与链路采集生态提供稳定基座。"
    }
  ],

  agentRadar: [
    {
      title: "Coding Agent 基准评测与长程任务基础设施",
      tag: "Evaluation Infra",
      desc:
        "聚焦真实代码仓库与多步终端交互场景的自动化评测体系，关注多语言 SWE 评测、长程终端任务密集奖励（Dense Reward）与开放式计算机科学问题评测工程。",
      refs: ["SWE-PolyBench", "LHTB", "Frontier-CS", "TheAgentCompany"]
    },
    {
      title: "Agent Harness 与确定性执行沙箱",
      tag: "Runtime & Sandbox",
      desc:
        "将过去十年在 JVM 字节码沙箱、流量隔离与爆炸半径控制领域的工程沉淀，迁移至 AI Agent 运行时环境隔离、轻量级 Agent SDK 与工具调用编排。",
      refs: ["mini-swe-agent", "open-agent-sdk", "Container Sandbox", "Harness Engineering"]
    },
    {
      title: "面向模型后训练的工程化闭环",
      tag: "Post-Training Infra",
      desc:
        "探索大规模并发轨迹采样、环境状态快照与可验证奖励信号（Verifiable Rewards）构建，打通从评测基准到模型能力迭代的工程基础设施。",
      refs: ["RL Environment", "Trajectory Rollout", "Verifiable Grading"]
    }
  ],

  speaking: [
    {
      date: "2024-05",
      event: "QECon 2024 深圳站",
      role: "专场出品人",
      title: "「多终端质量保障」专场策划与出品",
      summary:
        "担任全球软件质量&效能大会（QECon 深圳站）多终端质量保障专场出品人，聚焦万物互联与 AIGC 浪潮下多设备、多平台一致性体验、性能与智能化质量保障实践。",
      tags: ["QECon", "专场出品人", "多终端质量保障", "AIGC 质量工程"],
      url: "https://www.qecon.com.cn/SZ4",
      linkLabel: "大会官网议程"
    },
    {
      date: "2023-11",
      event: "ArchSummit 2023 上海站",
      role: "专题出品人",
      title: "「ToB 软件质量保障」专题策划与出品",
      summary:
        "担任 InfoQ ArchSummit 全球架构师峰会（上海站）「ToB 软件质量保障」专题出品人，围绕 ToB 场景低质量容忍度、安全生产、测试技术深度融入研发流程与云原生适配难题，聚焦数字化驱动质量风险防控与研发测试能效提升实践。",
      tags: ["ArchSummit", "InfoQ", "专题出品人", "ToB 软件质量保障"],
      url: "https://archsummit.infoq.cn/2023/shanghai/track/1500",
      linkLabel: "ArchSummit 专题页"
    },
    {
      date: "2021",
      event: "QECon 2021 深圳站",
      role: "演讲嘉宾",
      title: "《基于 JVM-Sandbox 的一站式服务端稳定性方案》",
      summary:
        "在 QECon 全球软件质量&效能大会发表专题演讲，系统分享如何基于 JVM-Sandbox 非侵入式运行期 AOP 架构构建涵盖流量录制回放、依赖分析与异常演练的服务端稳定性方案。",
      tags: ["QECon", "主题演讲", "JVM-Sandbox", "服务端稳定性"],
      url: "https://www.itdks.com/Home/Act/apply?mUid=3049982&id=5622",
      linkLabel: "大会公开议程"
    },
    {
      date: "2020-01",
      event: "阿里云开发者社区",
      role: "开源分享嘉宾",
      title: "《JVM-Sandbox-Repeater 架构揭秘 & 应用实践》",
      summary:
        "面向开源社区与开发者做专题直播与官方社区分享，深度剖析开源框架 JVM-Sandbox-Repeater 的录制回放整体架构、插件开发扩展机制及大规模无侵入上云回归应用实践。",
      tags: ["阿里云开发者社区", "开源分享", "jvm-sandbox-repeater"],
      url: "https://developer.aliyun.com/article/741772",
      linkLabel: "阿里云社区原文"
    }
  ],

  education: {
    school: "重庆邮电大学",
    college: "通信与信息工程学院 · 信息工程（本科）",
    period: "2009.09 – 2013.06",
    rank: "专业排名 17 / 125（前 15%）"
  },

  awards: [
    { year: "2021", title: "阿里巴巴集团年度个人荣誉奖", note: "安全生产与 SRE 平台产品化" },
    { year: "2019", title: "阿里巴巴集团年度个人荣誉奖", note: "核心应用无感上云质量保障" },
    { year: "2019", title: "2 项核心技术专利布局", note: "强弱依赖检测 / 线程级录制回放" },
    { year: "2015", title: "中国民航信息网络股份有限公司最佳新员工", note: "年度评选" },
    { year: "2011–12", title: "国家励志奖学金 × 2 · 校三好学生", note: "专业前 5%–10%" },
    { year: "2011", title: "全国电子设计大赛重庆市二等奖", note: "校电赛一等奖（全校三队）" },
    { year: "2011", title: "全国信息技术单片机大赛三等奖", note: "全国最高分进复赛" },
    { year: "2011", title: "校科技创新先进个人", note: "专业唯一" }
  ],

  skills: [
    { group: "AI Agent & Infra", items: "Agent Evaluation Sandbox · Coding Agent Harness · SWE / Terminal Benchmark · Python / TypeScript · 容器隔离与并发调度" },
    { group: "JVM 与底层沙箱", items: "Java · JVM-Sandbox · 字节码增强 / AOP · 非侵入式流量录制回放 · 线程级上下文透传与隔离" },
    { group: "稳定性与 SRE", items: "强弱依赖检测 · 混沌工程与故障注入 · 全链路压测 · 应用风险画像与高可用建模 · 变更风控 · 统一流控" },
    { group: "质量效能工程", items: "Spring Boot · 自动化回归平台 · CI/CD · Jenkins 插件开发 · Selenium / Appium · JMeter 性能工程" }
  ]
};
