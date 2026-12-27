import type { BetaPagesContent } from './beta-pages.types';

export const betaPagesZh: BetaPagesContent = {
  common: {
    breadcrumbHome: '首页',
    versionBadge: 'Beta 0.1 · Windows x64',
    comingSoon: '即将开放',
    backHome: '返回首页',
    docsLinkLabel: '阅读文档',
    downloadLinkLabel: '下载',
    feedbackLinkLabel: '反馈',
    privacyLinkLabel: '隐私与遥测',
  },

  download: {
    metaTitle: '下载 Crane 0.1.0 — Beta 0.1',
    metaDescription:
      'Crane Beta 0.1 下载页：Windows x64 安装包、SHA-256、签名状态、安装与升级说明、已知问题。',
    eyebrow: '下载 · Beta 0.1',
    title: '下载 Crane Beta 0.1',
    lead: 'Crane 是本地优先的 Coding Agent 任务执行与交付验证层。Windows x64 Beta 0.1 安装包已完成真实安装与启动验证；macOS 版本将在构建与真机安装验证通过后开放。',
    versionLabel: '版本',
    releaseDateLabel: '发布日期',
    channelLabel: '渠道',
    channelValue: 'Closed Beta（首批体验）',
    commitLabel: '构建 Commit',
    windowsName: 'Windows x64 安装包',
    windowsRequirement: 'Windows 10 / 11（x64）',
    macosName: 'macOS ARM64 安装包',
    macosRequirement: 'macOS 14+（Apple Silicon）',
    verifiedBadge: '真实安装与启动已验证',
    pendingBadge: '构建完成，等待公开发布',
    comingSoonBadge: '即将开放',
    downloadLabel: '下载 Windows x64 安装包',
    pendingLabel: '下载暂未开放',
    comingSoonLabel: 'macOS 版本即将开放',
    pendingHint: '安装包已构建并验证，但公开发布批准尚未完成，因此当前不提供下载链接。',
    comingSoonHint: '还没有达到发布门禁的 Windows 安装包。',
    macosPendingHint: 'macOS 构建已完成，但仍需真机安装验证与发布审批。',
    macosComingSoonHint:
      'macOS ARM64 版本尚未完成构建与真机安装验证，因此 Beta 0.1 暂不提供 macOS 下载入口，也不会展示虚假的下载按钮。',
    artifactTitle: '安装包校验信息',
    labelFilename: '文件名',
    labelSize: '大小',
    labelSha: 'SHA-256',
    labelSignature: '签名状态',
    labelNotarization: '公证状态',
    labelVerification: '安装验证',
    labelPublished: '公开发布',
    publishedNo: '未发布（downloadUrl = null）',
    installTitle: 'Windows 安装说明',
    installSteps: [
      '从本页提供的正式入口下载 Crane-Setup-0.1.0-win-x64.exe；公开发布前按钮会保持禁用。',
      '下载后核对 SHA-256（PowerShell：Get-FileHash .\\Crane-Setup-0.1.0-win-x64.exe -Algorithm SHA256）。',
      '当前 Beta 安装包未使用代码签名证书。Windows SmartScreen 可能提示“Windows 已保护你的电脑”；仅在来源可信且 SHA-256 一致时，选择“更多信息 → 仍要运行”。Crane 不会绕过系统安全机制。',
      '按安装向导完成安装（支持当前用户安装，无需管理员权限）。安装完成后从开始菜单或桌面快捷方式启动 Crane。',
      '首次启动会进入系统检查与 Agent 配置流程，详见文档 Quick Start。',
    ],
    unsignedNote:
      '签名状态说明：Beta 0.1 为未签名受控测试包，不代表已获得可信发布签名，也未进行 Apple 公证。',
    verifyTitle: '自行校验安装包',
    verifySteps: [
      '在 PowerShell 中运行 Get-FileHash .\\Crane-Setup-0.1.0-win-x64.exe -Algorithm SHA256，结果应与本页 SHA-256 完全一致。',
      '运行 Get-AuthenticodeSignature .\\Crane-Setup-0.1.0-win-x64.exe 可确认签名状态为 NotSigned。',
      '如果你所在环境不允许运行未签名安装包，请不要关闭安全软件或绕过组织策略；等待后续已签名版本。',
    ],
    requirementsTitle: '系统要求',
    requirements: {
      headers: ['系统', '架构', '状态', '说明'],
      rows: [
        [
          'Windows 10 / 11',
          'x64',
          'Beta 0.1 支持',
          '已验证真实安装、首次启动、Host/SQLite、覆盖安装与卸载',
        ],
        ['macOS 14+', 'ARM64 (Apple Silicon)', '尚未开放', '构建与真机安装验证通过后才会开放下载'],
        ['macOS', 'x64 (Intel)', '不在 Beta 0.1 范围', '未构建、未验证'],
        ['Linux', '任意', '不支持', '未提供桌面端'],
      ],
      note: '普通用户无需安装 Node.js、pnpm 或 Git 即可安装并启动 Crane；使用 Agent 时仍需单独安装该 Agent CLI 及其运行时依赖。',
    },
    notesTitle: '版本说明（0.1.0）',
    notes: [
      '首个 Controlled Beta：Windows x64 安装包改用扁平化 Host runtime，修复了安装后 Host 无法解析工作区依赖的问题。',
      'Host 随安装包内置，Electron 主进程、Renderer、Host 与 SQLite 在真实安装目录中完成启动冒烟验证。',
      '移除自动以 --no-sandbox 重启的静默降级；仅在 Renderer 启动失败后由用户明确确认才会以兼容模式重启。',
      '桌面端使用统计默认关闭，需用户在设置中主动开启；网站统计默认不加载，需用户明确同意。',
    ],
    knownIssuesTitle: '已知问题与限制',
    knownIssues: [
      '安装包未签名：SmartScreen 会给出警告；没有代码签名证书与 Apple Developer 凭据时不会宣称已签名或已公证。',
      'macOS ARM64 版本尚未通过真机安装验证，当前不提供下载。',
      'Reviewer 安全隔离等级仍为 REVIEWER_SECURITY_PARTIAL：独立 Reviewer 基于 Git blob 快照与只读工具白名单，但尚未实现 OS 级沙箱、Windows NTFS ACL 或容器级隔离。',
      'Beta 0.1 的真实端到端任务验证基于 CodeBuddy CLI；其他 Agent Adapter 仅提供发现/配置能力，未纳入本次验收。',
      '不包含自动更新器；升级需要下载新版本并覆盖安装，用户数据会保留。',
      'Host 崩溃恢复会保留中断状态并支持恢复，但不会静默重跑未确认的任务。',
    ],
    historyTitle: '历史版本',
    historyNote: '这是 Crane 的第一个 Controlled Beta 版本，暂无更早的公开版本。',
    historyTable: {
      headers: ['版本', '发布日期', '平台', '渠道', '状态'],
      rows: [['0.1.0', '2026-12-27', 'Windows x64', 'Closed Beta', '等待公开发布审批']],
    },
    macosTitle: 'macOS 支持状态',
    macosBody:
      '计划支持 macOS ARM64（Apple Silicon）。下载入口只会在以下门禁全部通过后开放；没有通过之前，页面只显示“即将开放”。',
    macosGates: [
      'GitHub Actions 在 macOS ARM64 Runner 上完成构建与安装冒烟。',
      '在真实 macOS 设备上完成 DMG 挂载、拖入 Applications、首次启动、Host 与 SQLite 验证。',
      '明确签名与 Gatekeeper 策略：未签名 Beta 包需说明限制，已签名/公证需 Apple Developer 凭据。',
      '发布审批完成，Release Manifest 提供真实可下载的 macOS Artifact URL。',
    ],
  },

  docs: {
    metaTitle: 'Crane 文档 — 安装、Agent 配置与任务生命周期',
    metaDescription:
      'Crane Beta 0.1 使用文档：安装、系统要求、Agent 设置与兼容性、创建第一个任务、Builder/Reviewer、Review/Fix/Re-review、Diff 与交付、故障排查、隐私与遥测。',
    eyebrow: '使用文档 · Beta 0.1',
    title: '开始使用 Crane',
    lead: '十分钟内完成安装、连接你已在用的 Coding Agent，并跑通第一个可检查的交付任务。以下适用于 Beta 0.1（Windows x64）。',
    tocLabel: '本页目录',
    versionNote:
      '适用版本：Beta 0.1 · Windows x64 已验证；macOS ARM64 待真机验证。未验证能力会明确标注。',
    sections: [
      {
        id: 'introduction',
        title: 'Crane 能帮你做什么',
        paragraphs: [
          '用一句话说明目标，Crane 会调用你本机已经安装的 Coding Agent，在独立工作区里执行，并把它做了什么、改了哪些文件、验证结果如何整理成一份你可以检查的交付。',
          '你不需要换掉现有 Agent，也不需要自己串联会话记录。Crane 负责组织任务、保留执行现场、处理中断，并把「Agent 说完成了」与「已经验证通过」严格分开。',
        ],
        bullets: [
          'Task：保存你的目标、验收条件和完整任务历史。',
          'Run：一次执行周期，使用独立 Git worktree，主分支保持干净。',
          'Attempt：Agent 的一次具体尝试，失败或中断都会留下可检查的状态。',
          '四层证据：Agent 自述 → 工具验证 → 策略检查 → 人工接受，Agent 自述永远不等于验证通过。',
        ],
        links: [{ label: '按步骤完成第一个任务', href: '#create-your-first-task' }],
      },
      {
        id: 'installation',
        title: '安装 Crane（Windows x64）',
        paragraphs: ['开始前确认：你使用 Windows 10/11 x64，并已从 Beta 发布渠道获取安装包。'],
        steps: [
          '打开下载页，核对版本号 0.1.0、文件名 Crane-Setup-0.1.0-win-x64.exe 与页面公布的 SHA-256；如页面尚未开放公开下载入口，请勿使用来源不明的安装包。',
          '在 PowerShell 中运行 Get-FileHash .\\Crane-Setup-0.1.0-win-x64.exe -Algorithm SHA256，确认结果与下载页一致。',
          '双击安装包按向导完成安装。Beta 0.1 安装包未签名，SmartScreen 提示「发布者未知」时，仅在来源与哈希都核对一致后选择「更多信息 → 仍要运行」。',
          '启动 Crane，内置本地 Host 自动上线；无需单独安装 Node.js、pnpm 或 Git 来启动应用。',
          '在左侧进入「Agent 环境」，点击「重新检查环境」确认本机 Agent 状态。',
        ],
        note: '覆盖安装新版本会保留你的本地任务数据目录。Agent CLI 自身的运行时依赖由其安装方式决定。',
      },
      {
        id: 'quick-start',
        title: '五步跑通第一个任务',
        paragraphs: ['前置条件：Crane 已启动、本地 Host 在线，且至少有一个 Agent 显示「可运行」。'],
        steps: [
          '首次启动等待环境检查完成，确认 Host 状态为在线。',
          '打开「Agent 环境」，点击「重新检查环境」，再点「设为首选」选定一个已验证可用的 Agent。',
          '回到「工作台」，选择本地 Git 仓库与分支，用自然语言写下目标和验收条件，点击「确认并启动」。',
          '在「执行过程」查看六阶段执行流、带时间戳的事件和右侧执行边界；出现阻塞问题时按页面提示触发修复与重审。',
          '在「交付与验收」核对文件变更、测试结论和验证证据，确认无误后再点「接受这份交付」。',
        ],
        note: '如果 Host 未在线、Agent 未检测到或登录失败，页面会直接显示原因和重试入口，可跳到「常见问题排查」按现象处理。',
        links: [{ label: '查看常见问题排查', href: '#troubleshooting' }],
      },
      {
        id: 'system-requirements',
        title: '你的电脑需要满足什么条件',
        table: {
          headers: ['项目', '最低要求', 'Beta 0.1 状态'],
          rows: [
            ['操作系统', 'Windows 10 / 11 x64', '已验证'],
            ['macOS', 'macOS 14+ ARM64', '未开放（待真机验证）'],
            ['磁盘空间', '安装后约 650 MB，另需工作区与仓库空间', '已验证安装占用'],
            ['运行时', '安装包自带 Node/Host/SQLite，无需单独安装', '已验证'],
            ['网络', '使用 Agent 与模型时需要网络', '取决于 Agent'],
            ['Git', '目标任务需要本地 Git 仓库；Crane 用 git worktree 隔离执行', '需要'],
          ],
        },
      },
      {
        id: 'agent-setup',
        title: '连接你已在用的 Coding Agent',
        paragraphs: [
          '先在终端安装并登录你的 Coding Agent CLI，Crane 才能发现并调用它。Beta 0.1 完成真实研发任务端到端验证的对象是 CodeBuddy CLI。',
        ],
        steps: [
          '在终端安装 CodeBuddy CLI 等 Agent 命令，并完成该服务的登录。',
          '在终端确认命令可以直接执行；若提示找不到命令，把安装目录加入 PATH 后重启 Crane。',
          '在 Crane 左侧进入「Agent 环境」，点击「重新检查环境」，确认目标 Agent 卡片显示「可运行」。',
          '点击「设为首选」后创建任务。模型调用与账号费用仍由你和对应 Agent 服务商结算。',
        ],
        image: {
          src: '/images/product/product-agent-env-1440.webp',
          alt: 'Crane Desktop Agent 环境：本机发现总数、可运行数量与已发现 Agent 的能力和权限状态',
          caption: 'Crane Desktop · Agent 环境：检测到的本机 Agent 与权限支持状态。',
        },
        note: 'Crane 不内置 Agent 账号，也不代你购买模型额度。列表里出现某个 Adapter 不代表它已完成端到端验证。',
      },
      {
        id: 'agent-compatibility',
        title: '哪些 Agent 已经过验证',
        paragraphs: [
          '看状态标签，不只看列表里有没有名字。下表把 Beta 0.1 已完成真实任务验证的对象与仅有 Adapter 的对象分开标注。',
        ],
        table: {
          headers: ['Agent', 'Beta 0.1 状态', '说明'],
          rows: [
            [
              'CodeBuddy CLI',
              'Supported（Windows x64 已验证）',
              'Phase 6.6 真实研发任务、Review/Fix、Failover 与 Host 崩溃恢复验证所用 Agent；需要本机安装并登录。',
            ],
            [
              'Codex CLI',
              'Experimental',
              'Adapter、检测与配置存在；未纳入 Beta 0.1 真实任务验收。',
            ],
            [
              'Claude Code / CodeArts / MiniMax Code / Qoder / Cursor / Qwen Code / Trae / WorkBuddy',
              'Adapter 存在，未验证',
              '可用于探索与反馈，但不应视为 Beta 0.1 已支持。',
            ],
          ],
          note: 'Agent 是否支持独立 Reviewer、Review→Fix→Re-review 与恢复，取决于其结构化输出、权限能力与账号状态；遇到失败请通过反馈页提交诊断。',
        },
      },
      {
        id: 'create-your-first-task',
        title: '创建第一个任务',
        paragraphs: [
          '前置条件：本地 Git 仓库工作区干净，且「Agent 环境」中已有「可运行」的 Agent。',
        ],
        steps: [
          '打开「工作台」，在「新建一个任务」中选择仓库与目标分支。',
          '写下具体目标与验收条件，例如「修复 src/calculator.js 的 add 函数，并补充回归测试」。',
          '确认权限范围与「质量与成本平衡」等策略，点击「确认并启动」。',
          'Crane 会基于当前基线创建独立 Git worktree；在「执行过程」查看实时状态、事件与变更。',
        ],
        bullets: [
          '验收条件越具体，最后越容易判断是否可以接受交付。',
          '任务标题、Prompt、源码与路径不会被遥测采集。',
          '不要在生产密钥或包含个人隐私数据的仓库中运行 Beta 版本。',
        ],
      },
      {
        id: 'task-lifecycle',
        title: '执行中断或失败后怎么办',
        paragraphs: [
          '每个任务按 Task → Run → Attempt 记录。Run 使用独立 Git worktree，状态与事件持续写入本机 SQLite，因此中断不会让你从头重讲需求。',
        ],
        bullets: [
          '正在执行：在「执行过程」查看事件时间线、阶段耗时与右侧执行边界。',
          '主动取消：点击「取消执行」，Crane 停止当前运行并保留已完成的工作现场，不会删除你的文件。',
          'Host 意外退出：重新启动 Crane，在任务页查看中断状态并使用受控恢复，不会静默重跑已有改动。',
          '执行失败或审查阻塞：查看失败分类与日志，再决定重试、切换执行者或交由人工处理。',
        ],
      },
      {
        id: 'builder-reviewer',
        title: '独立审查如何与执行分开',
        paragraphs: [
          '执行者（Builder）在隔离工作区中改代码；独立 Reviewer 读取从 Git commit blob 物化的只读快照，不共享可写工作区。',
          'Reviewer 结果经过结构化校验；如果审查失败或无法满足隔离策略，流程会直接阻塞，不会把未验证结果标成通过。',
        ],
        note: '安全边界（使用前必读）：Beta 0.1 的 Reviewer 隔离等级为 REVIEWER_SECURITY_PARTIAL，尚未提供 OS 级沙箱、Windows NTFS ACL 或容器级隔离。请勿在包含高敏感密钥或不受信任内容的仓库中运行。',
      },
      {
        id: 'review-fix-re-review',
        title: '审查发现问题时如何修复',
        steps: [
          'Builder 完成后，在「执行过程 / 审查发现」查看独立 Reviewer 的结论与阻塞项。',
          '如果存在阻塞项，Crane 组织 Fix 轮次，由 Builder 在同一隔离工作区修复。',
          '修复后自动触发重新审查（Re-review），直到通过或达到轮次边界。',
          '若 Fix 或 Re-review 失败，交付会被阻塞并显示原因；你可以重试、取消或转为人工处理。',
        ],
        note: 'Reviewer 通过只表示独立审查通过，不等于你已接受交付，也不等于可以跳过你自己的核对。',
      },
      {
        id: 'diff-delivery',
        title: '如何检查并接受交付',
        paragraphs: [
          '在「交付与验收」查看文件变更、测试与验证结果、独立审查结论和四层证据状态：Agent 自述 → 工具验证 → 策略检查 → 人工接受。',
          '只有你点击「接受这份交付」并确认后，状态才记录为 human_accepted；你也可以拒绝、要求返工或保留当前状态。',
        ],
        image: {
          src: '/images/product/light-delivery-1440.webp',
          alt: 'Crane Desktop 交付验证：代码变更、工具验证通过、独立评审与人工接受的分层证据状态',
          caption: 'Crane Desktop · 交付验证：变更文件、工具验证结果与分层证据。',
        },
        bullets: [
          '接受前先点开「查看 Diff」，确认改动都在预期范围内。',
          '如果工具验证失败或被策略门禁阻塞，请先处理阻塞原因，不要绕过门禁强行接受。',
          '接受交付不会自动合并主分支；合并仍按你自己的 Git 流程执行。',
        ],
      },
      {
        id: 'troubleshooting',
        title: '常见问题排查',
        paragraphs: [
          '按你在界面上看到的现象查找原因和处理方式；先做前两项核对通常就能解决安装与发现问题。',
        ],
        table: {
          headers: ['现象', '可能原因', '处理方式'],
          rows: [
            [
              'SmartScreen 阻止安装',
              '安装包未签名（Beta 0.1 预期状态）',
              '先核对 SHA-256；仅在可信来源且哈希一致时选择“更多信息 → 仍要运行”，不要关闭安全软件。',
            ],
            [
              'Host 显示 offline',
              '本地端口被占用、数据目录不可写或进程被安全软件终止',
              '重启 Crane；查看应用日志与数据目录权限；仍失败时通过反馈页提交版本、OS 与现象。',
            ],
            [
              'Agent 未检测到',
              'CLI 未安装、未加入 PATH、或安装后未重启 Crane',
              '在终端确认命令可执行；修复 PATH 后重启 Crane 并在 Agents 页面重新检测。',
            ],
            [
              'Agent 显示未登录 / 401 / 429',
              'Agent CLI 会话过期、额度不足或模型服务不可用',
              '在终端重新登录或检查账号额度，然后在 Crane 中重试任务；Crane 不会替你购买额度。',
            ],
            [
              'Reviewer 失败或交付被阻塞',
              '审查输出不合法、隔离策略 fail-closed 或 Fix 轮次失败',
              '查看阻塞原因与日志；重试 Fix/Review，或取消任务后人工处理。',
            ],
            [
              'Host 意外退出后任务中断',
              '进程崩溃、系统重启或断电',
              '重新启动 Crane，在任务页查看中断状态并使用受控恢复；不要手工删除数据库来“修复”。',
            ],
            [
              'SQLite / 数据目录异常',
              '磁盘空间不足、权限问题或并发占用',
              '退出 Crane 后备份数据目录，再检查磁盘与权限；需要恢复时使用备份副本，不要直接覆盖唯一副本。',
            ],
          ],
        },
        bullets: [
          '数据目录位于用户配置目录下的 Crane 应用数据目录；日志与任务历史保存在本地，不会默认上传。',
          '提交反馈时附带的诊断文本完全由你手动粘贴；默认不会自动上传任何日志或附件，粘贴前请去除密钥、Prompt、源码与绝对路径。',
        ],
        links: [{ label: '前往反馈页', href: '/feedback' }],
      },
      {
        id: 'privacy-telemetry',
        title: '数据与统计默认如何设置',
        paragraphs: [
          '默认全部关闭。桌面端遥测需要你在「设置」中主动开启；网站匿名统计需要你在页面底部停靠栏中点击「允许匿名统计」。拒绝不影响任何核心功能。',
          '开启后也只发送白名单事件与受限属性，绝不采集源码、Prompt、任务描述、终端输出、Diff、绝对路径、仓库名/URL、API Key、环境变量、凭据或模型上下文。',
        ],
        bullets: [
          '桌面端事件：app_first_launch、onboarding_completed、task_created、run_started、strategy_selected、agent_execution_finished、review_completed、verification_completed、delivery_created、delivery_human_accepted、run_finished。',
          '网站事件：page_view、hero_download_click、download_page_view、download_click、docs_view、github_click、feedback_start、feedback_submit、language_switch。',
          '可随时关闭桌面遥测，或撤回网站统计同意；关闭后不再发送事件。',
        ],
        links: [{ label: '查看完整隐私政策与遥测披露', href: '/privacy' }],
      },
      {
        id: 'faq',
        title: '开始前最常被问到的问题',
        paragraphs: [
          'Crane 是新的 Coding Agent 吗？不是。它位于你已有的 Coding Agent 之上，负责组织任务、执行过程、独立审查、验证证据与交付闸门。',
          '需要先装 Node.js 吗？不需要。Host 运行时已打包进安装包；但你的 Agent CLI 可能需要它自己的运行时。',
          '能用 Claude Code、Codex 或其他 Agent 吗？Beta 0.1 仅对 CodeBuddy CLI 完成端到端验收；Codex CLI 为 Experimental，其余 Adapter 未经 Beta 验收。',
          '为什么 Windows 提示发布者未知？Beta 0.1 安装包未使用代码签名证书；请先核对下载页 SHA-256，再决定是否运行。',
          '支持 macOS 吗？macOS ARM64 尚在验证，必须通过构建与真机安装验证后才会在下载页开放。',
          '会自动合并到 main 或自动更新吗？不会。接受交付不会自动合并；Beta 0.1 不含自动更新器，升级通过覆盖安装并保留用户数据。',
        ],
        links: [{ label: '把遇到的问题告诉我们', href: '/feedback' }],
      },
    ],
  },

  feedback: {
    metaTitle: '反馈 — Crane Beta 0.1',
    metaDescription:
      '向 Crane Beta 0.1 提交 Bug、功能建议、Agent 接入需求或一般反馈；表单通过公开 GitHub Issues 接收，诊断信息默认不上传。',
    eyebrow: '反馈 · Beta 0.1',
    title: '提交反馈',
    lead: 'Beta 0.1 由真实使用反馈驱动。这个静态页面不会在后台收集数据：填写完成后会在新标签页打开预填好的 GitHub Issue 表单，由你确认并提交。',
    intakeTitle: '反馈如何被接收',
    intakeBody:
      '所有反馈进入公开 GitHub 仓库 crane-website 的 Issues，并按照“分类 → 复现 → 定级 → 修复 → 回归验证 → 发布 → 通知提交者”的流程处理。提交 Issue 需要 GitHub 账号；请在提交前确认内容中不含密钥、源码或隐私信息。',
    intakeIssuesLinkLabel: '查看已有 Issues',
    form: {
      typeLabel: '反馈类型',
      types: [
        { value: 'bug', label: 'Bug Report', hint: '安装、启动、任务执行或交付异常' },
        { value: 'feature', label: 'Feature Request', hint: '产品体验或能力建议' },
        {
          value: 'agent-integration',
          label: 'Agent Integration Request',
          hint: '希望支持或修复某个 Coding Agent',
        },
        { value: 'general', label: 'General Feedback', hint: '其他意见与使用体验' },
      ],
      titleLabel: '标题',
      titlePlaceholder: '用一句话概括问题或建议',
      descriptionLabel: '详细描述',
      descriptionPlaceholder:
        '发生了什么？你期望什么？请说明复现步骤、错误提示与已经尝试过的操作。不要粘贴密钥或完整源码。',
      versionLabel: 'Crane 版本',
      osLabel: '操作系统',
      osOptions: [
        { value: 'Windows 10', label: 'Windows 10' },
        { value: 'Windows 11', label: 'Windows 11' },
        { value: 'macOS', label: 'macOS' },
        { value: 'Other', label: 'Other' },
      ],
      archLabel: '架构',
      archOptions: [
        { value: 'x64', label: 'x64' },
        { value: 'arm64', label: 'arm64' },
        { value: 'other', label: 'Other' },
      ],
      contactLabel: '联系方式（可选）',
      contactPlaceholder: 'GitHub 用户名或邮箱；留空也可以，我们会直接在 Issue 中回复',
      diagnosticsLabel: '诊断附件 / 日志（可选，默认不上传）',
      diagnosticsHint:
        '这里是纯文本粘贴框，不会自动读取或上传任何本机文件。请只粘贴经过脱敏的少量日志。',
      diagnosticsPlaceholder: '粘贴脱敏后的错误日志或环境信息；留空表示不提供。',
      diagnosticsDefaultOff: '默认不上传任何诊断信息或附件。',
      redactList: [
        'API Key、Token、Cookie、登录凭据',
        'Prompt、模型上下文、任务描述中的敏感内容',
        '源码片段、未公开仓库名或私有 URL',
        '绝对路径中的用户名、内部主机名、环境变量',
      ],
      previewShow: '预览将提交的 Issue 内容',
      previewHide: '收起预览',
      previewTitle: 'Issue 内容预览',
      submitLabel: '打开 GitHub Issue 表单',
      requiredNote: '带 * 的字段为必填。提交前你会在 GitHub 上再次确认内容。',
      errors: {
        type: '请选择反馈类型。',
        title: '请填写标题（3–120 个字符）。',
        description: '请填写详细描述（至少 10 个字符）。',
        os: '请选择操作系统。',
        arch: '请选择架构。',
      },
    },
    successTitle: '已打开 GitHub Issue 表单',
    successBody:
      '我们已在新标签页打开预填好的 Issue。请在 GitHub 页面点击 “Submit new issue” 完成提交；提交后维护者会在该 Issue 中分类、复现并同步修复进度。',
    successIssueLinkLabel: '如果新标签页没有打开，点击这里打开 Issue 表单',
    successBlockedHint: '如果浏览器拦截了弹窗，请允许弹窗或直接点击上面的链接。',
    previewIssueTitleLabel: 'Issue 标题',
    privacyNote: '我们不会通过这个表单自动收集或上传你的任何本地数据。',
    privacyLinkLabel: '阅读隐私与遥测说明',
  },

  privacy: {
    metaTitle: '隐私政策与遥测披露 — Crane',
    metaDescription:
      'Crane 隐私政策、遥测披露、第三方服务、数据留存与删除方式：默认本地优先，网站与桌面端统计均需明确同意。',
    eyebrow: '隐私与遥测',
    title: '隐私政策与遥测披露',
    lead: 'Crane 是本地优先的桌面工具。本页说明网站和桌面端分别会处理哪些数据、何时发送、发送到哪里，以及你如何查看、关闭和删除这些数据。',
    updatedLabel: '更新日期',
    updatedValue: '2026-12-27',
    consentTitle: '网站统计选择',
    consentBody:
      '网站统计默认关闭，在你明确同意前不会向任何统计平台发送事件。当前版本只使用 PostHog Cloud EU 一个统计平台。你可以随时在这里更改选择；拒绝或撤回后，浏览器中的匿名标识与归因数据会被清除。',
    consentStateLabel: '当前状态',
    consentStateAllowed: '已允许匿名统计',
    consentStateDenied: '已拒绝统计',
    consentStateUnset: '尚未选择（默认不统计）',
    consentAllow: '允许匿名统计',
    consentDeny: '拒绝 / 撤回',
    sections: [
      {
        id: 'privacy-policy',
        title: '1. Privacy Policy',
        paragraphs: [
          'Crane 的核心数据保存在你的设备上：任务、Run、Attempt、Review、交付记录、SQLite 数据库与 Git worktree 都在本地。除非你主动提交反馈或在设置中开启遥测，我们不会收到你的任务内容。',
          '我们不出售个人数据，不做广告画像，也不使用你的源码、Prompt 或仓库内容训练模型。第三方 Agent 与模型服务对你提交给它们的内容适用其各自的隐私政策。',
        ],
        bullets: [
          '网站：静态站点，无登录、无广告 Cookie；仅在明确同意后通过 PostHog Cloud EU 统计（当前唯一统计平台）。',
          '桌面端：使用统计默认关闭，需在 Settings 中主动开启。',
          '反馈：通过公开 GitHub Issues 接收；Issue 内容对公众可见，请先脱敏。',
        ],
      },
      {
        id: 'telemetry-disclosure',
        title: '2. Telemetry Disclosure',
        paragraphs: [
          '网站统计（需同意）：通过统一 Adapter 向 PostHog Cloud EU（Host：https://eu.i.posthog.com）发送白名单匿名事件，仅在构建时配置并启用了项目 Key 时生效。默认不启用 Session Replay、热力图或广告追踪。未同意或未配置凭据时 Adapter 不加载、不发送任何事件。',
          '百度统计：适配器代码虽保留在仓库中，但当前版本不启用。网站不会加载其脚本、不会创建 _hmt 队列，也不会向百度统计发送任何数据。',
          '桌面端统计（默认关闭，需在 Settings 主动开启）：通过本地队列批量发送到 PostHog EU（若配置了 Token）。发送失败不阻塞产品功能，队列有容量上限与重试退避。',
        ],
        table: {
          headers: ['范围', '事件', '允许的属性'],
          rows: [
            [
              '网站',
              'page_view、hero_download_click、download_page_view、download_click、docs_view、github_click、feedback_start、feedback_submit、language_switch',
              'page、locale、platform、app_version、campaign、referrer、placement、feedback_type、artifact',
            ],
            [
              '桌面端',
              'app_first_launch、onboarding_completed、task_created、run_started、strategy_selected、agent_execution_finished、review_completed、verification_completed、delivery_created、delivery_human_accepted、run_finished',
              'app_version、platform、priority、strategy_mode/level、role、outcome、adapter_id、duration_bucket、review_verdict、blocking_findings_bucket、review_round、verification_status、changed_files_bucket、acceptance_kind、multi_agent、agent_executions、distinct_agents、has_reviewer',
            ],
          ],
          note: '事件只接受白名单名称与受限属性，不接受自由文本直传。',
        },
      },
      {
        id: 'never-collected',
        title: '3. What We Never Collect by Default',
        bullets: [
          '源码、Diff、Prompt、任务描述、模型上下文与 Agent 对话内容',
          '终端输出、测试输出、文件内容与绝对文件路径',
          '仓库名称、仓库 URL、分支名与提交内容',
          'API Key、Token、Cookie、环境变量、登录凭据与用户密钥',
          '反馈页的联系方式与诊断文本（仅在你确认并提交 GitHub Issue 后公开）',
        ],
      },
      {
        id: 'third-party-services',
        title: '4. Third-Party Services Disclosure',
        table: {
          headers: ['服务', '用途', '触发条件', '数据位置'],
          rows: [
            [
              'PostHog EU',
              '网站/桌面端事件分析',
              '网站：用户同意且构建配置并启用了项目 Key；桌面端：设置中开启且配置 Token',
              '欧盟区域',
            ],
            ['GitHub Issues', '接收公开反馈', '用户主动提交 Issue', 'GitHub 公开仓库'],
            [
              '你选择的 Agent / 模型服务',
              '实际执行研发任务',
              '由你配置并运行 Agent',
              '由该服务商政策决定',
            ],
          ],
        },
        paragraphs: [
          '网站统计在当前版本仅使用 PostHog Cloud EU；百度统计适配器保留但未启用，不接收任何数据。Beta 0.1 未启用其他第三方统计 SDK、广告服务或数据经纪服务。',
        ],
      },
      {
        id: 'data-retention',
        title: '5. Data Retention Policy',
        bullets: [
          '本地数据：任务、日志、SQLite 与 worktree 元数据保留在你的数据目录中，直到你删除它们；卸载 Crane 默认保留用户数据目录，便于覆盖升级或恢复。',
          '网站匿名标识与归因数据：仅保存在你的浏览器 localStorage 中，归因 90 天过期；撤回同意时立即清除。',
          '分析服务端事件：按 PostHog 项目配置的留存周期保存；未配置项目时不存在任何服务端数据。',
          'GitHub Issues：按仓库公开可见规则长期保留，除非你或维护者删除。',
        ],
      },
      {
        id: 'your-controls',
        title: '6. Your Controls: View, Disable, Delete',
        bullets: [
          '关闭桌面遥测：打开 Crane → Settings → 使用情况统计（Usage Analytics），关闭开关；关闭后不再产生或发送事件。',
          '撤回网站统计：使用本页顶部的“拒绝 / 撤回”按钮，清除匿名 ID 与归因信息。',
          '查看本地数据：在 Crane 数据目录查看任务历史、日志与 SQLite 数据库。',
          '删除本地数据：完全退出 Crane 后备份并删除 Crane 数据目录；这会移除任务历史、设置与本地遥测队列，且不可恢复。',
          '卸载行为：Windows 卸载程序默认保留用户数据目录；如需彻底删除，请在卸载后手动删除该目录。',
        ],
      },
      {
        id: 'feedback-data',
        title: '7. Feedback Attachments & Diagnostics',
        paragraphs: [
          '反馈表单不提供自动日志上传。所有诊断信息都由你手动粘贴到纯文本框中，并在打开 GitHub Issue 前可预览。请勿粘贴密钥、Prompt、源码、私有路径或环境变量。GitHub Issue 一旦提交即公开可见；如需删除，请在 Issue 中说明或由维护者处理。',
        ],
      },
    ],
    feedbackLinkLabel: '提交反馈或隐私问题',
  },
};
