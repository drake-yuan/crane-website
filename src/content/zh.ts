import type { SiteContent } from './types';

const productImage = (name: string, width = 1440, height = 900) => ({
  src: `/images/product/${name}-1440.webp`,
  srcSet: `/images/product/${name}-800.webp 800w, /images/product/${name}-1440.webp 1440w`,
  width,
  height,
});

export const zhCN: SiteContent = {
  meta: {
    title: 'Crane — 让每一个 Agent，各司其职，协同交付',
    description:
      'Crane 是本地优先的 Coding Agent 任务执行与交付验证层。从第一个 Agent 开始，把任务目标、执行现场、异常接续与验证证据连成一条可追踪的软件研发工作流。',
    ogTitle: 'Crane — 让每一个 Agent，各司其职，协同交付',
    ogDescription:
      '从你已有的 Coding Agent 开始，围绕同一个任务组织执行、上下文交接、异常接续与证据化交付。',
    keywords: [
      'Crane',
      'Coding Agent',
      'AI Native 研发',
      '任务执行',
      'Agent 协作',
      '本地优先',
      '上下文交接',
      '证据化交付',
    ],
  },

  nav: {
    skipToContent: '跳到正文',
    mainNavLabel: '主导航',
    languageLabel: '切换语言',
    openMenuLabel: '打开导航菜单',
    closeMenuLabel: '关闭导航菜单',
    links: [
      { label: '产品', href: '#product' },
      { label: '工作方式', href: '#workflow' },
      { label: '文档', href: '/docs' },
      { label: '常见问题', href: '#faq' },
    ],
    cta: { label: '下载', href: '/download' },
  },

  hero: {
    eyebrow: '本地优先 · Coding Agent 任务执行与交付验证层',
    titleLines: ['让每一个 Agent，', '各司其职，协同交付。'],
    accentLine: 1,
    category: '用一句话写下目标，剩下的交给 Crane。',
    description:
      '它调度你本机已有的 Coding Agent，在隔离工作区里执行、保留过程、验证证据，最后把是否接受交付的决定留给你。',
    statusLine: 'v0.1.0 已发布 · Windows · macOS · Linux',
    windowsLabel: 'Windows x64',
    macosLabel: 'macOS ARM64',
    macosPendingLabel: 'macOS ARM64 · 即将开放',
    linuxLabel: 'Linux x64',
    primaryCta: { label: '下载 Crane 0.1.0', href: '/download' },
    secondaryCta: { label: '阅读文档', href: '/docs' },
    tabs: [
      {
        id: 'workbench',
        label: '01 工作台',
        source: 'Crane Desktop · Windows',
        alt: 'Crane Desktop 工作台：用自然语言描述目标，查看本地候选 Agent，选择策略边界并点击确认并启动。',
        ...productImage('light-workbench'),
      },
      {
        id: 'execution',
        label: '02 执行过程',
        source: 'Crane Desktop · Windows',
        alt: 'Crane Desktop 执行过程：六阶段执行流、带时间戳的事件记录、Claude Code 完成状态与右侧隔离工作区边界。',
        ...productImage('light-run'),
      },
      {
        id: 'delivery',
        label: '03 交付验证',
        source: 'Crane Desktop · Windows',
        alt: 'Crane Desktop 交付验证：代码变更、工具验证通过、独立评审与人工接受的分层证据状态。',
        ...productImage('light-delivery'),
      },
    ],
    realShot: {
      ...productImage('light-delivery'),
      alt: 'Crane Desktop 交付验证：代码变更、工具验证与分层证据状态。',
      caption: 'Crane Desktop · Windows',
    },
    proofPoints: ['以任务为中心', '失败可接续', '交付有证据'],
    visual: {
      title: '从目标到交付 · 任务执行链',
      badge: 'EXECUTION MODEL',
      note: '概念示意 · 非实时运行数据',
      goal: { label: 'USER GOAL', text: '完成一次跨模块改动，并确认关键路径通过验证' },
      stages: [
        {
          index: '01',
          meta: '01 · DEFINE',
          tag: 'DEFINE',
          title: '定义目标与边界',
          detail: '明确仓库、权限、质量与验收标准',
        },
        {
          index: '02',
          meta: '02 · ISOLATE',
          tag: 'ISOLATE',
          title: '创建隔离工作区',
          detail: '基于记录的基线创建独立 Git 工作区',
        },
        {
          index: '03',
          meta: '03 · EXECUTE',
          tag: 'EXECUTE',
          title: '执行与异常接续',
          detail: '保存现场，按策略重试、切换或交接',
        },
        {
          index: '04',
          meta: '04 · VERIFY',
          tag: 'VERIFY',
          title: '验证并交付证据',
          detail: '独立运行检查，把决定权留给你',
        },
      ],
      footer: {
        title: '同一任务中，关键信息始终关联',
        items: ['目标与约束', '执行记录', '变更与验证'],
      },
    },
  },

  proof: {
    label: '当前版本',
    items: [
      { title: '0.1.0', detail: 'Windows · macOS · Linux 桌面端', icon: 'task' },
      { title: '本地 Host + SQLite', detail: '任务现场留在你的机器', icon: 'handoff' },
      { title: 'Git 工作区隔离', detail: '主分支不被直接改动', icon: 'trace' },
      { title: '确定性验证证据', detail: 'Diff、测试与独立评审分层', icon: 'evidence' },
    ],
  },

  problem: {
    titleLines: ['Agent 变多，协调不该全部压回给你。'],
    lead: '每换一个 Agent 就是新会话、新上下文、新的「完成了」标准。选工具、搬记录、处理限流、核对 Diff，最后还是你一个人在串联。',
    todayLabel: '没有任务层',
    todayItems: [
      '每开一个新会话，都要重新解释目标、约束和历史',
      '靠复制聊天记录在不同工具之间搬运上下文',
      '限流或崩溃之后，找不到改动停在哪一步',
      'Agent 汇报完成，仍要自己回到 IDE 核对 Diff',
    ],
    withCraneLabel: '使用 Crane',
    withCraneItems: [
      '以 Task 为单位保存目标、验收标准与连续历史',
      '结构化交接包把任务状态交给下一个执行者',
      '运行状态、事件与检查点持久化，中断可识别并接续',
      'Agent 自述、工具验证与人工接受分别呈现',
    ],
  },

  agents: {
    titleLines: ['用你已有的 Coding Agent，从一个开始。'],
    lead: 'Crane 不训练模型，也不要求你替换现有工具。它位于 Coding Agent 之上，先让一个已验证接入的 Agent 稳定跑通完整任务链，再按能力扩展分工与接力。',
    tableCaption: '执行与验证能力',
    headers: ['能力', '当前状态', '说明'],
    rows: [
      {
        name: '端到端任务执行',
        state: '已真实验证',
        tone: 'ok',
        detail:
          '真实端到端验证覆盖 CodeBuddy CLI（真实研发任务、重试与恢复）与 Claude Code（选择、执行与验证）。',
      },
      {
        name: '独立评审与故障接续',
        state: '已真实验证',
        tone: 'ok',
        detail: '执行者与 Reviewer 使用不同 Provider；异常时按策略切换或仅重跑中断节点。',
      },
      {
        name: '新 Agent 接入',
        state: '按契约逐项验证',
        tone: 'pending',
        detail: '适配器通过契约测试后才进入候选池，不以未验证的支持数量做承诺。',
      },
    ],
    guardsTitle: '执行边界',
    guards: [
      {
        title: '能力与约束优先',
        detail: '先满足能力、质量、安全、权限与时限要求，再考虑资源效率。',
      },
      {
        title: '过程保持可见',
        detail: '运行动态、变更与异常回到任务上下文，而不只是一句总结。',
      },
      {
        title: '高风险操作受控',
        detail: '推送、合并、凭据访问与系统安装受策略约束，不会由 Agent 自行决定。',
      },
      {
        title: '人保留最终决定权',
        detail: 'Agent 报告成功，不等于任务已被验证或已被接受。',
      },
    ],
  },

  product: {
    kicker: 'THE PRODUCT',
    titleLines: ['不是又一个聊天窗口。', '这是任务真正发生的地方。'],
    lead: '在一个连续的任务上下文中查看工作台、Agent 环境、执行过程、变更与验证信息。你看到的不只是 Agent 说了什么，而是任务推进到了哪一步。',
    previewBadge: '实机界面',
    previewNote:
      '以下为 Crane Desktop 0.1.0 真实运行界面，同一条任务流：写下目标 → 执行过程 → 交付验证。',
    screens: [
      {
        id: 'workbench',
        index: '01',
        eyebrow: 'WORKBENCH',
        title: '一句目标，代替一整套指挥流程',
        body: '用自然语言描述目标，选定本地 Agent 与策略边界，点击「确认并启动」。不需要先决定用哪个 Agent，注意力从「操作工具」回到「交付结果」。',
        source: 'Crane Desktop · Windows',
        image: {
          ...productImage('light-workbench'),
          alt: 'Crane Desktop 工作台：目标输入框、本地候选 Agent 与策略选择。',
        },
      },
      {
        id: 'execution',
        index: '02',
        eyebrow: 'EXECUTION WORKSPACE',
        title: '每一次执行，都留下可读的过程',
        body: '执行详情把目标理解、路由理由、隔离工作区、上下文交接与验证结果串成一条时间线，并保留这次尝试的边界与证据状态。',
        source: 'Crane Desktop · Windows',
        image: {
          ...productImage('light-run'),
          alt: 'Crane Desktop 执行过程：执行流、事件时间线与右侧执行边界。',
        },
      },
      {
        id: 'delivery',
        index: '03',
        eyebrow: 'DELIVERY',
        title: '交付不是一个绿灯，而是四层证据',
        body: '代码变更、工具验证、独立评审与人工接受分别呈现。没有通过的检查就显示未通过，尚未实现的状态就显示尚未实现。',
        source: 'Crane Desktop · Windows',
        image: {
          ...productImage('light-delivery'),
          alt: 'Crane Desktop 交付验证：变更文件、工具验证结果与分层证据。',
        },
      },
    ],
  },

  advantages: {
    kicker: 'WHY CRANE',
    titleLines: ['优势不是 Agent 更多。', '而是复杂任务终于有了秩序。'],
    lead: '当 Agent 越来越多，真正稀缺的是任务上下文、执行协调和可信交付。Crane 把注意力从「我该操作哪个 Agent」转回「这件事是否完成」。',
    visualLabels: {
      task: '目标 · 验收标准',
      run: '执行 · 恢复',
      attempt: '单次 Agent 尝试',
      taskNote: '同一任务上下文',
      handoffNote: '交接任务状态，而不是聊天记录',
      recoveryNote: '失败被识别，工作现场被保留',
      states: {
        recorded: '仅记录',
        verified: '独立运行',
        policy: '按策略',
        human: '决定权在人',
      },
    },
    items: [
      {
        index: '01',
        tag: 'TASK-CENTRIC',
        title: '以任务为中心，而不是以工具为中心',
        pain: {
          label: '没有任务层',
          text: '每换一个工具或开一个新会话，目标、约束和历史就要重新讲一遍。工作散落在不同工具的聊天记录里，没人说得清整体进展。',
        },
        approach: {
          label: 'Crane 的做法',
          text: '把任务当作第一等对象：Task 描述目标与验收条件，Run 记录一轮完整执行与恢复，Attempt 记录某一次 Agent 尝试。',
        },
        mechanism: {
          label: '机制',
          items: [
            'Task / Run / Attempt 三层任务模型',
            '工作区、执行环境、事件与变更关联到同一任务',
            '后续执行与交付都以同一任务上下文为依据',
          ],
        },
        outcome: {
          label: '对你的意义',
          text: '你不再需要记住「这件事上次做到哪」，而是查看任务当前的状态与证据。',
        },
        visual: 'task-model',
      },
      {
        index: '02',
        tag: 'RECOVERABLE EXECUTION',
        title: '执行中断之后，任务不会凭空消失',
        pain: {
          label: '没有任务层',
          text: '限流、崩溃或额度耗尽后任务中断，你既不知道哪些改动能留，也不确定重跑会不会把已有工作覆盖掉。',
        },
        approach: {
          label: 'Crane 的做法',
          text: '运行状态、事件与检查点被持久化。中断会被识别而不是静默重跑，已完成的改动留在隔离工作区里。',
        },
        mechanism: {
          label: '机制',
          items: [
            '显式状态机与追加式事件日志，状态变化可回放',
            '按策略处理异常：重试、重新路由或请求人工介入',
            'Git Worktree 隔离工作区，主分支不被直接改动',
          ],
        },
        outcome: {
          label: '对你的意义',
          text: '出错时你知道停在哪一步、可以从哪里继续，而不是从零开始重讲需求。',
        },
        visual: 'recovery',
      },
      {
        index: '03',
        tag: 'EVIDENCE-BASED DELIVERY',
        title: '从「它说完成了」，到「我能检查」',
        pain: {
          label: '没有任务层',
          text: 'Agent 汇报「已完成」，但测试是否跑过、改动是否越界、需求是否真的覆盖，往往要你自己回到 IDE 里逐项确认。',
        },
        approach: {
          label: 'Crane 的做法',
          text: '把交付拆成分层证据：Agent 自述只是声明，工具验证来自独立运行的测试与 Diff，人工接受仍然是一个独立的决定。',
        },
        mechanism: {
          label: '机制',
          items: [
            '白名单测试与类型检查，在隔离工作区内独立运行',
            '真实 Git Diff 与未跟踪文件分别呈现',
            '证据层级明确标注，未通过就不显示为通过',
          ],
        },
        outcome: {
          label: '对你的意义',
          text: '交付前先看证据，再由你决定接受、返工或拒绝。',
        },
        visual: 'evidence',
      },
    ],
  },

  workflow: {
    kicker: '一个任务如何推进',
    titleLines: ['从一句目标，', '到一份可以检查的交付。'],
    lead: 'Crane 围绕任务组织执行链。它不取代 Agent 的专业能力，而是让这些能力按约束协同参与工作。',
    steps: [
      {
        index: '01',
        title: '定义目标与验收条件',
        body: '说清要完成什么、在哪个仓库执行、什么结果才算完成。约束与验收标准从一开始就进入任务上下文。',
        status: 'implemented',
        statusLabel: '定义',
      },
      {
        index: '02',
        title: '创建隔离工作区',
        body: '读取仓库与分支状态，基于记录的基线创建独立 Git 工作区，主分支始终保持干净。',
        status: 'implemented',
        statusLabel: '隔离',
      },
      {
        index: '03',
        title: '执行、接续与交接',
        body: '按能力、权限与质量要求组织执行；事件持续记录，中断后保留现场，并把结构化任务状态交接给下一个执行者。',
        status: 'implemented',
        statusLabel: '执行',
      },
      {
        index: '04',
        title: '验证并交付证据',
        body: '独立运行白名单内的测试与构建，收集真实 Diff；Agent 自述、工具验证与人工接受分别呈现，由你作出最终决定。',
        status: 'implemented',
        statusLabel: '交付',
      },
    ],
    statusLegend: {
      label: '执行主线',
      implemented: '已实现',
      partial: '部分实现',
      direction: '方向',
    },
    disclaimer:
      '你设定目标与边界，Crane 负责让整条执行链可追踪、可接续、可检查。当前在 Windows 上完成真实任务验证，具体覆盖范围与版本边界见下载页和文档。',
    screenshotAlt: 'Crane Desktop 执行过程：六阶段执行流、事件时间线与右侧执行边界。',
    screenshotCaption: 'Crane Desktop · Windows',
  },

  trust: {
    kicker: 'CONTROL & TRUST',
    titleLines: ['执行的人，不该是唯一的裁判。'],
    lead: 'Crane 把执行与评审分开：Builder 在隔离工作区中改动，独立 Reviewer 由不同 Provider 担任，读取只读快照审查产物。评审通过也不等于你已接受交付。',
    guards: {
      title: '执行边界',
      lead: '在任务开始前明确约束，避免把自动化变成不可控。',
      items: [
        {
          title: '能力与约束优先',
          detail: '先满足能力、质量、安全、权限与时限要求，再考虑资源效率。',
        },
        {
          title: '过程保持可见',
          detail: '运行动态、变更与异常尽可能回到任务上下文中，而不是只留一句总结。',
        },
        {
          title: '高风险操作受控',
          detail: '推送、合并、凭据访问与系统安装受策略约束，不会由 Agent 自行决定。',
        },
        {
          title: '人保留最终决定权',
          detail: 'Agent 报告成功，不等于任务已被验证或已被接受。',
        },
      ],
    },
    layers: {
      title: '交付证据分层',
      lead: '不同状态代表不同证据强度。模型自述不会被包装成客观事实。',
      headers: ['证据层', '含义'],
      items: [
        {
          key: 'AGENT REPORTED',
          label: 'Agent 自述',
          detail: '执行器对结果的说明，作为过程记录，不作为通过依据。',
          state: 'recorded',
          stateLabel: '仅作记录',
        },
        {
          key: 'TOOL VERIFIED',
          label: '工具验证',
          detail: '由独立运行的测试、类型检查、构建与真实 Diff 支持的结论。',
          state: 'verified',
          stateLabel: '独立运行',
        },
        {
          key: 'POLICY PASSED',
          label: '策略检查',
          detail: '权限、预算与操作边界是否被遵守。',
          state: 'partial',
          stateLabel: '按边界执行',
        },
        {
          key: 'HUMAN ACCEPTED',
          label: '人工接受',
          detail: '由你审阅 Diff 与证据后作出的接受决定，决定权始终在你。',
          state: 'pending',
          stateLabel: '由你决定',
        },
      ],
      footer: '交付页会分别显示这四层状态；没有通过的检查不会显示为通过。',
      securityNotice:
        '0.1.0 的 Reviewer 隔离等级为 REVIEWER_SECURITY_PARTIAL，完整能力边界与验证范围见下载页与文档。',
    },
    localFirst: {
      title: '任务现场留在你的机器上。',
      body: '本地优先不等于代码永不发往模型服务。边界如下。',
      keepsLocal: '留在本机',
      leavesService: '仅在你连接服务时离开本机',
      keepsItems: [
        '任务状态与追加式事件日志（SQLite）',
        '隔离 Git 工作区与基线快照',
        '由 Git 对象生成的 Reviewer 只读快照',
      ],
      leavesItems: [
        '发往你所配置的 Agent 或模型服务的代码与任务上下文',
        '受该服务条款约束的认证与请求数据',
      ],
    },
    realEvidence: {
      badge: '实机界面',
      title: '交付信息，一屏可读',
      body: '从代码变更、工具验证到独立评审与人工接受，每一层证据都有清晰来源，不把模型自述包装成客观结论。',
      items: [
        {
          eyebrow: 'DELIVERY EVIDENCE',
          caption: '代码变更、工具验证与四层证据状态分别呈现，证据层级一目了然。',
          alt: 'Crane Desktop 交付验证：代码变更、工具验证结果与分层证据状态。',
          ...productImage('light-delivery'),
        },
      ],
    },
  },

  faq: {
    kicker: 'FAQ',
    titleLines: ['关于 Crane，', '你可能还想知道这些。'],
    lead: '如果下面没有回答你的问题，可以在文档页查看完整说明，或在反馈页告诉我们。',
    items: [
      {
        question: 'Crane 是什么？',
        answer:
          'Crane 是本地优先的 Coding Agent 任务执行与交付验证层。你在 Crane 中描述目标并设定仓库、权限、质量与时限等边界，Crane 组织本机已有的 Coding Agent 执行，记录执行与交接过程，并把变更与验证证据放回同一个任务。',
      },
      {
        question: 'Crane 是一个新的 Coding Agent 吗？',
        answer:
          '不是。Crane 不训练自己的模型，也不替代你已经在用的 Coding Agent。它位于这些 Agent 之上，负责任务建模、执行编排、上下文交接、异常接续与交付验证。',
      },
      {
        question: 'Crane 与 CodeBuddy、Claude Code、Codex 等工具是什么关系？',
        answer:
          '它们是执行者，Crane 是组织者。已有 Agent 继续用它擅长的方式完成具体工作；Crane 负责把目标、执行现场、异常接续与交付证据关联到同一个任务。新 Agent 通过适配器契约验证后，才会进入可选范围。',
      },
      {
        question: '既然已经有 Agent 了，为什么还需要 Crane？',
        answer:
          '当一个人同时使用多个 Agent 或多次会话时，协调成本会回到人身上：选工具、搬上下文、处理限流与崩溃、最后自己核对改动。Crane 把这几件事收进任务层，让重心回到「这件事是否真正交付」。',
      },
      {
        question: 'Crane 如何组织执行与评审？',
        answer:
          '以 Task 为主线，在隔离 Git 工作区中记录 Run 与 Attempt，事件与检查点持续持久化。Builder 与 Reviewer 职责分离，由不同 Provider 担任独立评审；遇到失败时按策略重试、切换或请求人工介入，不会静默重跑已有改动。',
      },
      {
        question: 'Agent 执行失败时，Crane 会怎么处理？',
        answer:
          'Crane 会识别中断与失败，把运行状态和现场留在隔离工作区，并按策略选择重试、切换执行者或请求人工介入。它不会静默重跑已经产生改动的任务。',
      },
      {
        question: 'Crane 会完全自主地完成开发任务吗？',
        answer:
          '你设定目标、仓库与权限边界，Crane 负责把执行过程组织起来并保留完整证据；高风险操作受策略约束，最终是否接受交付由你决定。',
      },
      {
        question: '我的代码和数据在哪里处理？',
        answer:
          'Crane 的本地 Host 在本机管理任务状态、事件日志与隔离工作区。但当你连接第三方 Agent 或模型服务时，相关代码与上下文会按该服务的机制发送给它。本地优先不等于代码永不离开本机，具体数据流向取决于你所连接的服务与配置。',
      },
      {
        question: 'Crane 目前支持哪些平台？',
        answer:
          'Crane 0.1.0 已发布 Windows 10/11 x64、macOS 14+ Apple Silicon（ARM64）与 Linux x64（AppImage 与 DEB）。Linux 在 Ubuntu x64 CI 上完成构建与冒烟验证；所有安装包均未签名，macOS DMG 未公证，安装说明与校验值见下载页。',
      },
      {
        question: '在哪里可以下载或开始使用？',
        answer:
          '请查看下载页选择你的操作系统并下载 0.1.0 安装包；每个安装包的文件大小、SHA-256 与安装步骤都在下载页和 GitHub Release 页面公布。文档页覆盖安装与完整任务工作流。',
      },
    ],
  },

  closing: {
    kicker: '开始使用',
    titleLines: ['从 Crane 0.1.0 开始。'],
    body: 'Windows x64、macOS Apple Silicon（ARM64）与 Linux x64 安装包已在 GitHub Release 正式发布。下载页提供版本信息、安装步骤与 SHA-256 校验值。',
    primaryCta: { label: '查看下载页', href: '/download' },
    secondaryCta: { label: '查看使用文档', href: '/docs' },
    note: 'v0.1.0 · Windows · macOS · Linux · 本地 Host + SQLite',
  },

  footer: {
    tagline: 'Put your agents to work as one.',
    categoryLines: [
      '本地优先的 Coding Agent 任务执行与交付验证层',
      '面向 AI Native 软件研发工作流',
    ],
    comingSoon: '即将开放',
    columns: [
      {
        title: '产品',
        links: [
          { label: '产品界面', href: '#product' },
          { label: 'Agent 与执行边界', href: '#agents' },
          { label: '工作方式', href: '#workflow' },
          { label: '可信交付', href: '#trust' },
        ],
      },
      {
        title: '资源',
        links: [
          { label: '常见问题', href: '#faq' },
          { label: '文档', href: '/docs' },
          { label: '下载', href: '/download' },
          {
            label: '版本发布',
            href: 'https://github.com/drake-yuan/crane-website/releases/tag/v0.1.0',
          },
          { label: '反馈', href: '/feedback' },
          { label: 'GitHub', href: 'https://github.com/drake-yuan/crane-website' },
        ],
      },
      {
        title: '法律',
        links: [
          { label: '隐私与遥测', href: '/privacy' },
          { label: '服务条款', href: null },
        ],
      },
    ],
    copyright: '© 2026 Crane. All rights reserved.',
    boundary:
      'Crane 是任务执行与 Agent 协作层，不是新的底层 Coding Agent。你设定目标与边界，Crane 让过程可追踪、可接续、可检查。',
    socialLabel: '社区与代码仓库',
  },
};
