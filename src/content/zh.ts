import type { SiteContent } from './types';

const productImage = (name: string, width = 1600, height = 1192) => ({
  src: `/images/product/${name}-1600.webp`,
  srcSet: `/images/product/${name}-800.webp 800w, /images/product/${name}-1600.webp 1600w`,
  width,
  height,
});

export const zhCN: SiteContent = {
  meta: {
    title: 'Crane — 让每一个 Agent，各司其职，协同交付',
    description:
      'Crane 是本地优先的 Agent 任务执行与协作平台，面向 AI Native 软件研发工作流。它在已有 Coding Agent 之上组织任务、交接、恢复与验证，让交付有据可查。',
    ogTitle: 'Crane — 让每一个 Agent，各司其职，协同交付',
    ogDescription:
      '连接已有 Agent，围绕同一个任务组织执行、上下文交接、异常恢复与证据化交付。Crane 不替代你的 Coding Agent，而是让它们协同工作。',
    keywords: [
      'Crane',
      'AI Native 研发',
      'Coding Agent 编排',
      'Agent 任务执行',
      '本地优先',
      '任务交接',
      '证据化交付',
      'AI 软件工程',
    ],
  },

  nav: {
    skipToContent: '跳到正文',
    mainNavLabel: '主导航',
    languageLabel: '切换语言',
    openMenuLabel: '打开导航菜单',
    closeMenuLabel: '关闭导航菜单',
    links: [
      { label: '产品界面', href: '#product' },
      { label: '核心优势', href: '#advantages' },
      { label: '工作方式', href: '#workflow' },
      { label: '文档', href: '/docs' },
      { label: '常见问题', href: '#faq' },
    ],
    cta: { label: '下载', href: '/download' },
  },

  hero: {
    eyebrow: '本地优先 · 任务执行与 Agent 协作层',
    titleLines: ['让每一个 Agent，', '各司其职，协同交付。'],
    accentLine: 1,
    category: '本地优先的 Agent 任务执行与协作平台，面向 AI Native 软件研发工作流。',
    description:
      '从任务目标到执行接力，再到验证与交付，Crane 把分散的 Agent 能力组织成一条更连贯、可追踪的软件研发工作流。',
    primaryCta: { label: '下载 Crane（Windows）', href: '/download' },
    secondaryCta: { label: '阅读文档', href: '/docs' },
    realShot: {
      src: '/images/product/real/agents-real-800.webp',
      srcSet:
        '/images/product/real/agents-real-800.webp 800w, /images/product/real/agents-real-1600.webp 1600w',
      width: 1600,
      height: 1171,
      alt: 'Crane Desktop Agents 页面真实 Host 截图：显示已发现的 Agent 与能力验证状态。',
      caption: '真实 Host 界面截图 · Agents（演示仓库，由 mock 执行器运行）',
    },
    proofPoints: ['以任务为中心', '上下文可交接', '交付可检查'],
    visual: {
      title: '从目标到交付 · 任务执行链',
      badge: 'EXECUTION MODEL',
      note: '概念示意 · 非实时运行数据',
      goal: { label: 'USER GOAL', text: '完成一次跨模块改动，并确认关键路径通过验证' },
      stages: [
        {
          index: '01',
          meta: '01 · UNDERSTAND',
          tag: 'DEFINE',
          title: '理解目标与约束',
          detail: '明确工作区、范围、权限边界与验收条件',
        },
        {
          index: '02',
          meta: '02 · COORDINATE',
          tag: 'COORDINATE',
          title: '组织 Agent 与执行环境',
          detail: '按能力、权限与质量要求选择执行路径',
        },
        {
          index: '03',
          meta: '03 · EXECUTE',
          tag: 'EXECUTE',
          title: '执行与上下文交接',
          detail: '保留过程事件、变更记录与必要的交接信息',
        },
        {
          index: '04',
          meta: '04 · VERIFY',
          tag: 'VERIFY',
          title: '检查证据并交付',
          detail: '让验证结果与人工接受决定清晰可见',
        },
      ],
      footer: {
        title: '同一任务中，关键信息始终关联',
        items: ['目标与约束', '执行记录', '变更与验证'],
      },
    },
  },

  proof: {
    label: 'Crane 的四个基本原则',
    items: [
      {
        title: '任务驱动',
        detail: '围绕目标组织工作，而不是围绕工具切换',
        icon: 'task',
      },
      {
        title: '跨 Agent 协作',
        detail: '连接已有执行能力，不要求替换现有工具',
        icon: 'handoff',
      },
      {
        title: '过程可追溯',
        detail: '任务、运行、事件与变更形成连续上下文',
        icon: 'trace',
      },
      {
        title: '证据化交付',
        detail: '区分 Agent 自述、工具验证与人工接受',
        icon: 'evidence',
      },
    ],
  },

  product: {
    kicker: 'THE PRODUCT',
    titleLines: ['不是又一个聊天窗口。', '这是任务真正发生的地方。'],
    lead: '在一个连续的任务上下文中查看工作台、Agent 环境、执行过程、变更与验证信息。你看到的不只是 Agent 说了什么，而是任务推进到了哪一步。',
    previewBadge: '设计预览',
    previewNote:
      '以下界面来自 Crane Desktop V3.1 高保真设计稿，界面中的任务、事件与命令为设计样例数据，不代表实时运行结果。真实运行界面见「可信交付」一节。',
    screens: [
      {
        id: 'workbench',
        index: '01',
        eyebrow: 'WORKBENCH',
        title: '一句目标，代替一整套指挥流程',
        body: '用自然语言描述目标，选定仓库与策略边界，其余交给 Crane。不需要先决定用哪个 Agent，注意力从「操作工具」回到「交付结果」。',
        source: 'V3.1 高保真设计稿 · 预览数据',
        image: {
          ...productImage('workbench'),
          alt: 'Crane Desktop 工作台：自然语言目标输入框、仓库与策略选择，以及正在继续的任务与 Agent 概览。',
        },
      },
      {
        id: 'agents',
        index: '02',
        eyebrow: 'AGENT ENVIRONMENT',
        title: '本机有哪些能力，能被证明，才算数',
        body: 'Agent 环境不只统计安装了什么，而是逐项记录发现、可执行、认证与能力验证状态。未验证的能力不会被当作可选执行器。',
        source: 'V3.1 高保真设计稿 · 预览数据',
        image: {
          ...productImage('agent-environment'),
          alt: 'Crane Desktop Agent 环境页：列出本机已发现的 Coding Agent，并标注版本、接入方式与能力验证状态。',
        },
      },
      {
        id: 'execution',
        index: '03',
        eyebrow: 'EXECUTION WORKSPACE',
        title: '每一次执行，都留下可读的过程',
        body: '执行详情把目标理解、路由理由、隔离工作区、上下文交接与验证结果串成一条时间线，并保留这次尝试的边界与证据状态。',
        source: 'V3.1 高保真设计稿 · 预览数据',
        image: {
          ...productImage('execution-workspace'),
          alt: 'Crane Desktop 执行详情页：执行流程阶段、事件时间线、上下文与交接信息，以及右侧的执行器、边界与证据面板。',
        },
      },
      {
        id: 'delivery',
        index: '04',
        eyebrow: 'DELIVERY',
        title: '交付不是一个绿灯，而是四层证据',
        body: '代码变更、工具验证、独立评审与人工接受分别呈现。没有通过的检查就显示未通过，尚未实现的状态就显示尚未实现。',
        source: 'V3.1 高保真设计稿 · 预览数据',
        image: {
          ...productImage('delivery'),
          alt: 'Crane Desktop 交付页：变更文件、验证结果、评审状态与人工接受入口，以及分层证据说明。',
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
        tag: 'TASK-CENTRIC EXECUTION',
        title: '以任务为中心，而不是以工具为中心',
        pain: {
          label: '现在的样子',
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
        tag: 'CROSS-AGENT HANDOFF',
        title: '跨 Agent 交接的是任务状态，不是聊天记录',
        pain: {
          label: '现在的样子',
          text: '换一个 Agent 就等于重新解释一次。复制上一轮对话给下一个工具，听起来像交接，实际上只是把一段文本搬过去。',
        },
        approach: {
          label: 'Crane 的做法',
          text: '交接通过结构化的 Handoff Package 完成：目标与验收标准、已完成与待办、变更文件、测试结果、仓库状态与已知问题。',
        },
        mechanism: {
          label: '机制',
          items: [
            '版本化的交接包，可追溯到具体执行轮次',
            '下一个 Agent 在同一隔离工作区继续，而不是重头再来',
            '只交接 Crane 自己维护的任务事实，不假装能搬运厂商私有会话',
          ],
        },
        outcome: {
          label: '对你的意义',
          text: '换 Agent 时少讲一遍，接手方拿到的是有结构的任务状态，而不是零散聊天片段。',
        },
        visual: 'handoff',
      },
      {
        index: '03',
        tag: 'RECOVERY & CONTINUITY',
        title: '执行中断之后，任务不会凭空消失',
        pain: {
          label: '现在的样子',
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
        index: '04',
        tag: 'EVIDENCE-BASED DELIVERY',
        title: '从「它说完成了」，到「我能检查」',
        pain: {
          label: '现在的样子',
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
    kicker: 'HOW IT WORKS',
    titleLines: ['从一句目标，', '到一份可以检查的交付。'],
    lead: 'Crane 围绕任务组织执行链。它不取代 Agent 的专业能力，而是让这些能力更有序地参与工作。',
    steps: [
      {
        index: '01',
        title: '定义目标与验收条件',
        body: '说清要完成什么、在哪个仓库执行、什么结果才算完成。约束与验收标准从一开始就进入任务上下文。',
        status: 'implemented',
        statusLabel: '已实现',
      },
      {
        index: '02',
        title: '理解项目上下文',
        body: '读取仓库与分支状态，建立在独立工作区中执行的基础，保留基线信息以便后续对比。',
        status: 'implemented',
        statusLabel: '已实现',
      },
      {
        index: '03',
        title: '组织 Agent 与执行环境',
        body: '依据能力清单与硬约束（权限、质量、时限）筛选可用的执行器。动态路由仍处于验证与收敛阶段，规则优先、选择理由可解释。',
        status: 'partial',
        statusLabel: '部分实现',
      },
      {
        index: '04',
        title: '执行与上下文交接',
        body: '在隔离工作区中执行，事件持续记录；进入下一阶段时生成结构化交接包，把任务状态交给下一个 Agent。',
        status: 'implemented',
        statusLabel: '已实现',
      },
      {
        index: '05',
        title: '验证结果',
        body: '独立运行白名单内的测试、类型检查与构建，并收集真实 Diff。独立评审仍在补齐，尚未对所有任务开放。',
        status: 'partial',
        statusLabel: '部分实现',
      },
      {
        index: '06',
        title: '带证据交付',
        body: '把变更、验证结果、未解决风险与使用量整理成交付报告。人工接受的持久化与审批收件箱仍在开发中。',
        status: 'partial',
        statusLabel: '开发中',
      },
    ],
    statusLegend: {
      label: '当前状态',
      implemented: '已实现',
      partial: '部分实现',
      direction: '方向',
    },
    disclaimer:
      '这不是一条已经全自动运行的流水线。上表标注的是当前工程实现状态：已实现的部分经过真实运行验证，部分实现的部分仍需要人工介入。',
  },

  trust: {
    kicker: 'CONTROL & TRUST',
    titleLines: ['智能负责推进。', '边界、证据与决定权始终清楚。'],
    lead: '可信的 Agent 系统不是承诺永不出错，而是让执行边界明确、过程可以检查、失败能够被看见。',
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
      items: [
        {
          key: 'AGENT REPORTED',
          label: 'Agent 自述',
          detail: '执行器对结果的自述，仅作为记录，不作为通过依据。',
          state: 'recorded',
          stateLabel: '仅记录',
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
          stateLabel: '按策略执行',
        },
        {
          key: 'HUMAN ACCEPTED',
          label: '人工接受',
          detail: '由你审阅 Diff 与证据后作出的接受决定。该状态的持久化仍在开发中。',
          state: 'pending',
          stateLabel: '开发中',
        },
      ],
      footer: '交付页会分别显示这四层状态；没有通过的检查不会显示为通过。',
    },
    localFirst: {
      title: '关于「本地优先」的边界',
      body: '本地优先描述的是 Crane 围绕本地工作区与本地 Host 组织执行：任务状态、事件与工作区在本机管理。它不意味着代码与上下文不会发送给你所连接的模型或 Agent 服务——实际数据流向取决于你连接的服务与配置，正式的数据说明将在发布前补齐。',
    },
    realEvidence: {
      badge: '真实 Host 截图',
      title: '这是运行中的产品，不是效果图',
      body: '下面两张界面取自 Crane Desktop 连接本地 Host 后的真实截图，任务在一个演示仓库上由 mock 执行器完成，未消耗任何模型额度。界面里保留未通过、未实现的状态，不做美化。',
      items: [
        {
          eyebrow: 'AGENT INVENTORY',
          caption:
            '本机发现的执行器中，只有经过能力验证的才会被视为可调度；未验证的能力显示为 unverified，而不是绿色通过。',
          alt: 'Crane Desktop Agent 环境真实截图：本机已发现的 Agent 卡片与 unverified 能力标注。',
          src: '/images/product/real/agents-real-1600.webp',
          srcSet:
            '/images/product/real/agents-real-800.webp 800w, /images/product/real/agents-real-1600.webp 1600w',
          width: 1600,
          height: 1171,
        },
        {
          eyebrow: 'DELIVERY EVIDENCE',
          caption:
            '交付页同时出现已验证、未运行与暂不可用的状态：独立评审没有运行就显示未运行，人工接受尚未实现就显示暂不可用。',
          alt: 'Crane Desktop 交付真实截图：变更文件、工具验证通过，独立评审与人工接受状态如实标注。',
          src: '/images/product/real/delivery-real-1600.webp',
          srcSet:
            '/images/product/real/delivery-real-800.webp 800w, /images/product/real/delivery-real-1600.webp 1600w',
          width: 1600,
          height: 758,
        },
      ],
    },
  },

  faq: {
    kicker: 'FAQ',
    titleLines: ['关于 Crane，', '你可能还想知道这些。'],
    lead: '如果下面没有回答你的问题，欢迎在正式社区入口上线后与我们联系。',
    items: [
      {
        question: 'Crane 是什么？',
        answer:
          'Crane 是一个本地优先的 Agent 任务执行与协作平台，面向 AI Native 软件研发工作流。你在 Crane 中描述目标并设定仓库、权限与时限等边界，Crane 组织本机已有的 Coding Agent 执行，记录执行与交接过程，并把变更与验证证据放回同一个任务。',
      },
      {
        question: 'Crane 是一个新的 Coding Agent 吗？',
        answer:
          '不是。Crane 不训练自己的模型，也不替代 CodeBuddy、Codex 这类执行器。它位于这些 Agent 之上，负责任务建模、执行编排、上下文交接、失败恢复与交付验证。',
      },
      {
        question: 'Crane 与 Claude Code / Codex 等工具是什么关系？',
        answer:
          '它们是执行者，Crane 是组织者。已有的 Agent 继续用它擅长的方式完成具体工作；Crane 负责决定任务如何被拆解、上下文如何交接、失败之后如何继续，以及交付前有哪些证据。是否接入某个 Agent，取决于该 Agent 是否通过 Crane 的适配器契约验证。',
      },
      {
        question: '既然已经有 Agent 了，为什么还需要 Crane？',
        answer:
          '当一个人同时使用两种以上 Agent 时，协调成本会回到人身上：选哪个工具、把上下文搬过去、处理限流与崩溃、最后自己核对改动。Crane 把这几件事收进任务层，让 Agent 数量增加时，人工协调不必同比例增加。',
      },
      {
        question: 'Crane 现在支持哪些 Agent？',
        answer:
          '当前工程状态：CodeBuddy Code 的适配器已经通过真实端到端验证，包括单 Agent 执行、A → B 交接、失败后重试与 Host 中断恢复；Codex CLI 适配器已实现，但本机尚未完成认证验证；MiniMax Code 与 CodeArts 具备适配器与探测能力，仍标记为待验证；Mock 执行器用于测试。未通过验证的能力不会进入自动选择的候选范围。',
      },
      {
        question: 'Agent 执行失败时，Crane 会怎么处理？',
        answer:
          'Crane 会识别中断与失败，把运行状态和现场留在隔离工作区，并按策略选择重试、重新路由或请求人工介入。它不会静默重跑已经产生改动的任务。需要说明的是：不是所有失败都能自动恢复，当前只覆盖已经验证过的场景。',
      },
      {
        question: 'Crane 会完全自主地完成开发任务吗？',
        answer:
          '不会。Crane 走的是 Execution-First 路线：先把真实任务的执行、追踪、恢复与验证做可靠，再逐步扩大自动决策范围。自主执行是长期方向，当前仍需要你定义目标、确认边界并作出最终接受。',
      },
      {
        question: '我的代码和数据在哪里处理？',
        answer:
          'Crane 的本地 Host 在本机管理任务状态、事件日志与隔离工作区。但当你连接第三方 Agent 或模型服务时，相关代码与上下文会按该服务的机制发送给它。本地优先不等于代码永不离开本机，具体数据流向取决于你所连接的服务与配置。',
      },
      {
        question: 'Crane 目前支持哪些平台？',
        answer:
          '当前已在 Windows 上完成开发与真实运行验证，打包安装的完整验收仍在进行中。macOS 与 Linux 尚未实测，因此我们不把它列为已支持平台。',
      },
      {
        question: '在哪里可以下载或开始使用？',
        answer:
          '正式下载地址、代码仓库与文档入口尚未确认，因此本站不提供下载按钮，也不展示未经核验的链接。这些入口确认后会第一时间在本页与页脚公布。',
      },
    ],
  },

  closing: {
    kicker: 'MAKE WORK FLOW',
    titleLines: ['让 Agent 更好地工作。', '让你更清楚地交付。'],
    body: 'Crane 把任务、执行过程和结果证据连接起来，让智能协作不止于「跑起来」，而是看得见、查得到、交得出去。',
    primaryCta: { label: '下载 Crane Beta 0.1', href: '/download' },
    secondaryCta: { label: '查看使用文档', href: '/docs' },
    note: '当前为 Controlled Beta 0.1：Windows x64 受控测试包；下载按钮在公开审批通过后开放，macOS 版本待真机验证。',
  },

  footer: {
    tagline: 'Put your agents to work as one.',
    categoryLines: ['本地优先的 Agent 任务执行与协作平台', '面向 AI Native 软件研发工作流'],
    comingSoon: '即将开放',
    columns: [
      {
        title: '产品',
        links: [
          { label: '产品界面', href: '#product' },
          { label: '核心优势', href: '#advantages' },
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
      'Crane 是任务执行与 Agent 协作层，不是新的底层 Coding Agent。自主执行是长期方向，当前坚持 Execution-First。',
    socialLabel: '社区与代码仓库',
  },
};
