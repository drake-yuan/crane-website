import type { BetaPagesContent } from './beta-pages.types';

export const betaPagesZh: BetaPagesContent = {
  common: {
    breadcrumbHome: '首页',
    versionBadge: '0.1.0 · Windows · macOS · Linux',
    comingSoon: '即将开放',
    backHome: '返回首页',
    docsLinkLabel: '阅读文档',
    downloadLinkLabel: '下载',
    feedbackLinkLabel: '反馈',
    privacyLinkLabel: '隐私与遥测',
  },

  download: {
    metaTitle: '下载 Crane 0.1.0 — Windows、macOS 与 Linux',
    metaDescription:
      '下载 Crane 0.1.0 桌面版：Windows x64、macOS Apple Silicon（ARM64）与 Linux x64（AppImage / DEB），含安装指南、SHA-256 校验值、版本说明与常见问题。',
    eyebrow: '下载 · 版本 0.1.0',
    brandLine: '让每一个 Agent，各司其职，协同交付。',
    lead: 'Crane 是一个本地优先的 Coding Agent 协作与任务交付平台。统一调度多个 Coding Agent，让代码生成、独立 Review、修复和验证形成完整交付流程。',
    versionLabel: '版本 0.1.0 · 发布于 2026-12-28',
    recommendationLabel: '为你推荐',
    chooseLabel: '选择平台',
    currentDevice: '当前设备',
    detectionPending: '正在识别当前设备…',
    tabs: {
      windows: 'Windows',
      macos: 'macOS',
      linux: 'Linux',
    },
    requirements: {
      windows: 'Windows 10 / 11 · x64',
      macos: 'macOS 14+ · Apple Silicon（ARM64）',
      linux: 'Linux x64 · AppImage 或 DEB（Debian / Ubuntu）',
    },
    status: {
      windowsPending: 'Windows 版已完成构建，正式下载入口即将开放。',
      windowsPendingSub: '0.1.0 · Windows 10/11 · x64 · 构建完成，等待正式发布',
      windowsComingSoon:
        'Windows 桌面版正在准备正式发布，当前暂不提供下载入口。发布完成后本页会自动开放下载。',
      macosPending: 'macOS 版已完成构建，正式下载入口即将开放。',
      macosPendingSub: '0.1.0 · macOS · Apple Silicon · 构建完成，等待正式发布',
      macosComingSoon:
        'macOS ARM64 版本正在准备正式发布，当前暂不提供下载入口。发布完成后本页会自动开放下载。',
      linuxPending: 'Linux 版已完成构建，正式下载入口即将开放。',
      linuxPendingSub: '0.1.0 · Linux · x64 · AppImage 与 DEB',
      linuxComingSoon: 'Linux x64 版本正在准备正式发布，当前暂不提供下载入口。',
      linuxUnsupported:
        '当前架构暂不提供 Linux 版本。你可以切换到 Windows 或 macOS 查看对应版本状态。',
      mobileDesktopOnly: 'Crane 是桌面应用，请在电脑上使用浏览器访问并下载。',
      unknownChoose: '请选择你的操作系统，查看对应的版本与下载状态。',
      downloadWindows: '下载 Windows x64 安装包',
      downloadMacos: '下载 macOS Apple Silicon DMG',
      downloadLinuxAppImage: '下载 Linux x64 AppImage',
      downloadLinuxDeb: '下载 Linux x64 DEB 安装包',
      windowsAvailable: '版本已发布，可直接下载安装。',
      macosAvailable: '版本已发布，可直接下载安装。',
      linuxAvailable: '版本已发布，可直接下载安装。',
      blocked: '当前版本暂不可下载，请稍后回到本页查看最新发布状态。',
      architectureMismatch:
        '检测到你的设备为 ARM64，当前 Windows 版仅提供 x64 安装包，请确认兼容性后再安装。',
      releaseNotesLink: '查看版本说明',
      verifyLink: '验证下载文件',
    },
    install: {
      windows: {
        title: '安装 Windows 版',
        intro: '按以下步骤在 Windows 10/11 x64 上安装 Crane。',
        steps: [
          '点击上方按钮下载 Crane-Setup-0.1.0-win-x64.exe，并与下方校验区域的 SHA-256 核对。',
          '运行安装程序，按安装向导完成安装（默认按当前用户安装，无需管理员权限）。',
          '从开始菜单或桌面快捷方式启动 Crane。',
          '在左侧进入「Agent 环境」，确认本机 Coding Agent 已被检测到。',
        ],
        unsignedNotice:
          '当前 Windows 安装包未使用 Windows 发布者代码签名。SmartScreen 可能提示「Windows 已保护你的电脑」或发布者未知。请先核对文件来源与 SHA-256；确认可信后可在提示中选择「更多信息 → 仍要运行」。不要关闭系统安全防护或绕过组织策略。',
        signedNotice:
          '当前 Windows 安装包已使用发布者代码签名。请仅从 Crane 官方网站提供的下载入口获取安装包，并核对本页公布的校验值。',
      },
      macos: {
        title: '安装 macOS 版（Apple Silicon）',
        intro: 'Crane 0.1.0 的 macOS 安装包仅面向 Apple Silicon（ARM64）Mac，不支持 Intel Mac。',
        steps: [
          '点击上方按钮下载 Crane-0.1.0-macos-arm64.dmg，并与下方校验区域的 SHA-256 核对。',
          '打开磁盘映像，将 Crane 拖入「应用程序」文件夹。',
          '由于当前版本未签名、未公证，首次启动可能被 Gatekeeper 阻止：打开「系统设置 → 隐私与安全性」，找到 Crane 的提示并选择「仍要打开」，然后确认。',
          '从「应用程序」启动 Crane，并在左侧进入「Agent 环境」。',
        ],
        unsignedNotice:
          '当前 macOS 安装包未使用 Apple Developer ID 签名，也未经过 Apple 公证，因此 macOS Gatekeeper 可能阻止首次启动。请先核对文件来源与 SHA-256，仅在「系统设置 → 隐私与安全性」中允许这一个应用打开，不要全局关闭 Gatekeeper 或其他系统安全防护。',
        signedNotice:
          '当前 macOS 安装包已完成开发者签名与 Apple 公证。请仅从 Crane 官方网站提供的下载入口获取安装包，并核对本页公布的校验值。',
      },
      linux: {
        title: '安装 Linux 版（x64）',
        intro:
          'Linux x64 提供两种安装包：可移植的 AppImage，以及面向 Debian / Ubuntu 的 DEB 安装包。当前仅构建并验证 x64（Ubuntu x64 CI），未在所有 Linux 发行版和桌面环境中逐一验证。',
        steps: [
          'AppImage：下载 Crane-0.1.0-linux-x64.AppImage，赋予执行权限后直接运行。',
          'DEB：下载 Crane-0.1.0-linux-x64.deb，使用 apt（或 dpkg -i）安装。',
          '安装 DEB 后，可从应用菜单启动 Crane，或在终端运行 crane。',
          '不再需要时，可运行 sudo apt remove crane 卸载 DEB 安装包。',
        ],
        commands: [
          {
            label: 'AppImage · 赋予执行权限并运行',
            value: 'chmod +x Crane-0.1.0-linux-x64.AppImage\n./Crane-0.1.0-linux-x64.AppImage',
          },
          { label: 'DEB · 安装', value: 'sudo apt install ./Crane-0.1.0-linux-x64.deb' },
          { label: 'DEB · 卸载', value: 'sudo apt remove crane' },
        ],
        unsignedNotice:
          'Linux 安装包未做发行版签名。部分桌面环境运行 AppImage 需要 FUSE（libfuse2）；若缺少 FUSE，可运行 ./Crane-0.1.0-linux-x64.AppImage --appimage-extract-and-run。DEB 已声明 Electron 运行依赖（GTK 3、NSS、X11 工具等），由 apt 自动安装。请仅从本官方页面下载并核对 SHA-256。',
        signedNotice:
          '当前 Linux 安装包已做发行版签名。请仅从 Crane 官方网站提供的下载入口获取安装包，并核对本页公布的校验值。',
      },
    },
    releaseNotes: {
      title: '版本说明',
      versionTitle: 'Crane 0.1.0',
      items: [
        '统一调度本机已有的 Coding Agent，在独立 Git 工作区执行任务并保留完整过程。',
        '区分 Agent 自述、工具验证、策略检查与人工接受，把「说完成了」和「已验证通过」分开。',
        'Windows x64、macOS Apple Silicon（ARM64）与 Linux x64（AppImage + DEB）安装包在同一次 GitHub Release 中发布。所有安装包均未签名，macOS DMG 未公证。',
        '桌面端使用分析默认关闭，需在设置中主动开启后才会发送匿名事件。',
      ],
      releaseLinkLabel: '打开 GitHub Release',
    },
    verify: {
      title: '验证下载文件',
      body: '可在此核对下载文件的文件大小与 SHA-256，确认文件与官方发布一致。本次发布的每个安装包都有各自的哈希，Release 页面上的 SHA256SUMS.txt 列出了全部校验值。',
      shaLabel: 'SHA-256',
      sizeLabel: '文件大小',
      fileLabel: '文件',
      windowsCommand: 'Get-FileHash .\\Crane-Setup-0.1.0-win-x64.exe -Algorithm SHA256',
      macosCommand: 'shasum -a 256 Crane-0.1.0-macos-arm64.dmg',
      linuxCommand: 'sha256sum Crane-0.1.0-linux-x64.AppImage Crane-0.1.0-linux-x64.deb',
    },
    faq: {
      title: '常见问题',
      items: [
        {
          question: 'Crane 是什么？',
          answer:
            'Crane 是一个本地优先的 Coding Agent 桌面工作台：调度你本机已安装的 Coding Agent，在隔离的 Git 工作区里执行任务，给出 Agent 推荐，保留可见的执行过程，运行独立 Review 与验证，最后由你确认是否接受交付。',
        },
        {
          question: '当前支持哪些操作系统？',
          answer:
            'Crane 0.1.0 发布 Windows 10/11 x64（EXE 安装包）、macOS 14+ Apple Silicon / ARM64（DMG）与 Linux x64（Debian / Ubuntu 的 AppImage 与 DEB）。Linux 在 Ubuntu x64 CI 上完成构建与冒烟验证，未逐一验证其他发行版。',
        },
        {
          question: '支持 Intel Mac 吗？',
          answer:
            '不支持。0.1.0 的 macOS 版本仅提供 ARM64（Apple Silicon）构建，本次发布没有 Intel（x64）macOS 版本，请不要在 Intel Mac 上安装该 ARM64 DMG。',
        },
        {
          question: '如何在 Windows 上安装 Crane？',
          answer:
            '下载 Crane-Setup-0.1.0-win-x64.exe，核对 SHA-256 后运行安装程序并按向导完成安装。安装包未签名，SmartScreen 可能提示发布者未知；请先核对哈希与来源，确认可信后选择「更多信息 → 仍要运行」。',
        },
        {
          question: '如何在 macOS 上安装 Crane？',
          answer:
            '下载 Crane-0.1.0-macos-arm64.dmg，核对 SHA-256 后打开磁盘映像并将 Crane 拖入「应用程序」。由于未签名、未公证，首次启动可能被 Gatekeeper 阻止：请打开「系统设置 → 隐私与安全性」，对 Crane 选择「仍要打开」。',
        },
        {
          question: '为什么 macOS 会出现安全警告？',
          answer:
            '0.1.0 的 macOS 安装包未使用 Apple Developer ID 签名，也未经过 Apple 公证，因此 macOS 无法自动验证开发者，可能阻止首次启动。请先确认 SHA-256 与文件来自本页面，仅在「系统设置 → 隐私与安全性」中允许这一个应用打开，不要全局关闭 Gatekeeper。',
        },
        {
          question: 'Linux AppImage 如何运行？',
          answer:
            '先执行 chmod +x Crane-0.1.0-linux-x64.AppImage 赋予执行权限，再运行 ./Crane-0.1.0-linux-x64.AppImage。部分桌面环境需要 FUSE（libfuse2）；若缺少 FUSE，可改用 ./Crane-0.1.0-linux-x64.AppImage --appimage-extract-and-run。',
        },
        {
          question: 'DEB 安装包如何安装？',
          answer:
            '运行 sudo apt install ./Crane-0.1.0-linux-x64.deb（若依赖缺失，也可先 sudo dpkg -i 再执行 sudo apt-get -f install）。安装后可从应用菜单启动 Crane，或运行 crane；卸载请执行 sudo apt remove crane。',
        },
        {
          question: '如何更新 Crane？',
          answer:
            'Crane 0.1.0 不包含自动更新。新版本发布后，请在本页下载对应平台的新安装包，核对 SHA-256 后覆盖安装。Windows 覆盖安装会保留本地任务数据；macOS 请用新版本替换「应用程序」中的 Crane。',
        },
        {
          question: '如何卸载 Crane？',
          answer:
            'Windows：在「设置 → 应用」或开始菜单中卸载 Crane。macOS：退出 Crane 后将其从「应用程序」移到废纸篓。Linux DEB：运行 sudo apt remove crane。默认卸载会保留本地任务数据目录；如需一并删除任务、日志和设置，请手动删除 Crane 数据目录。',
        },
        {
          question: 'Crane 会收集分析数据吗？',
          answer:
            '桌面端使用分析默认关闭，只有你在 Crane 设置的「使用分析」中主动开启后，才会向 PostHog EU 发送白名单中的匿名使用事件；可随时关闭，关闭后立即停止采集并清除尚未发送的本地队列。官网统计同样需要你主动允许后才生效。',
        },
        {
          question: 'Crane 会上传我的 Prompt 或源码吗？',
          answer:
            '分析事件绝不包含 Prompt、任务标题或描述、源代码、Diff、文件路径、仓库地址、Agent 输出或凭据。任务数据保存在本机的 Crane 数据目录。只有当你配置的 Coding Agent 或模型服务向服务商发送请求时，相关代码与任务上下文才会离开本机。',
        },
        {
          question: '在哪里反馈问题？',
          answer:
            '使用本站反馈页面，它会打开公开 crane-website 仓库中预填的 GitHub Issue，也可以直接在 GitHub 上新建 Issue。请勿粘贴密钥、私有源码或完整日志，提交前先脱敏。',
        },
      ],
    },
  },

  docs: {
    metaTitle: 'Crane 文档 — 安装、Agent 配置与任务生命周期',
    metaDescription:
      'Crane 0.1.0 使用文档：安装、系统要求、Agent 设置与兼容性、创建第一个任务、Builder/Reviewer、Review/Fix/Re-review、Diff 与交付、故障排查、隐私与遥测。',
    eyebrow: '使用文档 · 0.1.0',
    title: '开始使用 Crane',
    lead: '十分钟内完成安装、连接你已在用的 Coding Agent，并跑通第一个可检查的交付任务。以下适用于 Crane 0.1.0（Windows x64、macOS Apple Silicon 与 Linux x64）。',
    tocLabel: '本页目录',
    versionNote:
      '适用版本：Crane 0.1.0 · Windows x64、macOS Apple Silicon（ARM64）与 Linux x64 安装包已在 GitHub Release 发布。所有安装包均未签名，macOS DMG 未公证；校验值与安装说明以官网下载页为准。',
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
        title: '安装 Crane（Windows / macOS / Linux）',
        paragraphs: [
          'Crane 0.1.0 在同一次 GitHub Release 中发布 Windows 10/11 x64、macOS 14+ Apple Silicon（ARM64）与 Linux x64（AppImage 与 DEB）安装包。所有安装包均未签名，macOS DMG 未公证。',
          '请始终从官方下载页或 GitHub Release 下载，并在安装前核对下载页公布的 SHA-256。',
        ],
        steps: [
          'Windows x64：下载 Crane-Setup-0.1.0-win-x64.exe，核对 SHA-256 后运行安装程序并按向导完成安装。安装包未签名，SmartScreen 可能提示发布者未知；请先核对哈希，确认可信后再选择「更多信息 → 仍要运行」。',
          'macOS Apple Silicon：下载 Crane-0.1.0-macos-arm64.dmg，核对 SHA-256 后打开磁盘映像并将 Crane 拖入「应用程序」。首次启动若被 Gatekeeper 阻止，请打开「系统设置 → 隐私与安全性」，对 Crane 选择「仍要打开」。不支持 Intel Mac。',
          'Linux AppImage：下载 Crane-0.1.0-linux-x64.AppImage，赋予执行权限后直接运行。',
          'Linux DEB：下载 Crane-0.1.0-linux-x64.deb，使用 apt 安装；安装后可从应用菜单启动或运行 crane。',
          '启动 Crane，内置本地 Host 自动上线；无需单独安装 Node.js、pnpm 或 Git 来启动应用。',
          '在左侧进入「Agent 环境」，点击「重新检查环境」确认本机 Agent 状态。',
        ],
        code: [
          {
            label: 'Windows PowerShell · SHA-256',
            value: 'Get-FileHash .\\Crane-Setup-0.1.0-win-x64.exe -Algorithm SHA256',
          },
          {
            label: 'macOS · SHA-256',
            value: 'shasum -a 256 Crane-0.1.0-macos-arm64.dmg',
          },
          {
            label: 'Linux · AppImage',
            value: 'chmod +x Crane-0.1.0-linux-x64.AppImage\n./Crane-0.1.0-linux-x64.AppImage',
          },
          {
            label: 'Linux · DEB',
            value: 'sudo apt install ./Crane-0.1.0-linux-x64.deb',
          },
        ],
        note: '覆盖安装新版本会保留你的本地任务数据目录，默认卸载也会保留用户数据。不要为运行未签名安装包而关闭系统安全防护或绕过组织策略。',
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
          headers: ['项目', '最低要求', '0.1.0 状态'],
          rows: [
            ['操作系统', 'Windows 10 / 11 x64', '已发布 — EXE 安装包'],
            [
              'macOS',
              'macOS 14+ ARM64（Apple Silicon）',
              '已发布 — DMG（未签名、未公证；不支持 Intel）',
            ],
            [
              'Linux',
              'Linux x64（Debian / Ubuntu）',
              '已发布 — AppImage + DEB（Ubuntu x64 CI 验证）',
            ],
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
          '先在终端安装并登录你的 Coding Agent CLI，Crane 才能发现并调用它。0.1.0 已完成真实任务端到端验证的 Agent 是 CodeBuddy CLI 与 Claude Code（验证范围见下方兼容表）。',
        ],
        steps: [
          '在终端安装 CodeBuddy CLI、Claude Code 等你选用的 Agent 命令，并完成该服务的登录。',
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
          '看状态标签，不只看列表里有没有名字。下表把 0.1.0 已完成真实任务验证的对象与仅有 Adapter 的对象分开标注。',
        ],
        table: {
          headers: ['Agent', '0.1.0 状态', '说明'],
          rows: [
            [
              'CodeBuddy CLI',
              '已验证（Windows x64）',
              'Phase 6.6 真实研发任务（T1–T5）与 task-012 真实执行、失败重试、Host 中断恢复验证所用 Agent；需要本机安装并登录。',
            ],
            [
              'Claude Code',
              '已验证（Windows x64，选择与执行）',
              '2026-12-22 真实端到端验证（WP-3A-05A）：自动推荐 → 用户确认 → 真实执行修复并通过验证，交付 tool_verified；手动选择与 Host 重启后关联保留同样通过。Phase 6.6 真实任务中作为 Reviewer 与 Failover 实现者参与。未在 0.1.0 安装包验收中重跑。',
            ],
            ['Codex CLI', 'Experimental', 'Adapter、检测与配置存在；未纳入 0.1.0 真实任务验收。'],
            [
              'CodeArts / MiniMax Code / Qoder / Cursor / Qwen Code / Trae / WorkBuddy',
              'Adapter 存在，未验证',
              '可用于探索与反馈，但不应视为 0.1.0 已支持。',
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
          '不要在生产密钥或包含个人隐私数据的仓库中运行 0.1.0 版本。',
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
        note: '安全边界（使用前必读）：0.1.0 的 Reviewer 隔离等级为 REVIEWER_SECURITY_PARTIAL，尚未提供 OS 级沙箱、Windows NTFS ACL 或容器级隔离。请勿在包含高敏感密钥或不受信任内容的仓库中运行。',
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
              '安装包未签名（未签名版本可能出现）',
              '先核对下载来源与页面公布的 SHA-256（如已公布）；如所在环境不允许运行未签名程序，请勿关闭安全软件或绕过组织策略，等待后续已签名版本。',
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
          '网站事件：page_view、$pageview、hero_download_click、download_page_view、platform_recommended、platform_selected、download_click、docs_view、github_click、feedback_start、feedback_submit、language_switch；平台事件仅记录操作系统、可靠时的架构、版本与发布状态，不采集完整 User-Agent 或设备指纹。',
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
          '能用 Claude Code、Codex 或其他 Agent 吗？0.1.0 已完成真实端到端验证的 Agent 是 CodeBuddy CLI 与 Claude Code（Claude Code 在 Agent 选择与执行链路中验证，未在 0.1.0 安装包验收中重跑）；Codex CLI 为 Experimental，其余 Adapter 未验证。',
          '为什么 Windows 可能提示发布者未知？未签名的 0.1.0 安装包没有发布者代码签名证书；请先核对下载来源与下载页公布的 SHA-256，再决定是否运行。',
          '支持 macOS 吗？支持，但仅限 Apple Silicon（ARM64）Mac，安装包未签名、未公证，不支持 Intel Mac；Gatekeeper 提示与安装步骤见下载页。',
          '会自动合并到 main 或自动更新吗？不会。接受交付不会自动合并；0.1.0 不含自动更新器，升级通过覆盖安装并保留用户数据。',
        ],
        links: [{ label: '把遇到的问题告诉我们', href: '/feedback' }],
      },
    ],
  },

  feedback: {
    metaTitle: '反馈 — Crane 0.1.0',
    metaDescription:
      '向 Crane 0.1.0 提交 Bug、功能建议、Agent 接入需求或一般反馈；表单通过公开 GitHub Issues 接收，诊断信息默认不上传。',
    eyebrow: '反馈 · 0.1.0',
    title: '提交反馈',
    lead: '0.1.0 由真实使用反馈驱动。这个静态页面不会在后台收集数据：填写完成后会在新标签页打开预填好的 GitHub Issue 表单，由你确认并提交。',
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
    updatedValue: '2026-12-30',
    consentTitle: '网站统计选择',
    consentBody:
      '网站统计默认关闭，在你明确同意前不会向任何统计平台发送事件。当前版本只使用 PostHog Cloud EU 一个统计平台。你可以随时在这里更改选择；拒绝或撤回后，浏览器中的匿名标识、会话标识与归因数据会被清除。',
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
              'page_view、$pageview、hero_download_click、download_page_view、platform_recommended、platform_selected、download_click、docs_view、github_click、feedback_start、feedback_submit、language_switch',
              'page、locale、platform、architecture、availability_status、version、app_version、campaign、referrer、placement、feedback_type、artifact、event_id、$session_id、$pathname、$host',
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
          '网站统计在当前版本仅使用 PostHog Cloud EU；百度统计适配器保留但未启用，不接收任何数据。0.1.0 未启用其他第三方统计 SDK、广告服务或数据经纪服务。',
        ],
      },
      {
        id: 'data-retention',
        title: '5. Data Retention Policy',
        bullets: [
          '本地数据：任务、日志、SQLite 与 worktree 元数据保留在你的数据目录中，直到你删除它们；卸载 Crane 默认保留用户数据目录，便于覆盖升级或恢复。',
          '网站匿名标识与归因数据：匿名标识与归因数据仅保存在你的浏览器 localStorage 中，归因 90 天过期；匿名会话标识仅保存在 sessionStorage 中，标签页关闭即失效；撤回同意时立即清除。',
          '分析服务端事件：按 PostHog 项目配置的留存周期保存；未配置项目时不存在任何服务端数据。',
          'GitHub Issues：按仓库公开可见规则长期保留，除非你或维护者删除。',
        ],
      },
      {
        id: 'your-controls',
        title: '6. Your Controls: View, Disable, Delete',
        bullets: [
          '关闭桌面遥测：打开 Crane → Settings → 使用情况统计（Usage Analytics），关闭开关；关闭后不再产生或发送事件。',
          '撤回网站统计：使用本页顶部的“拒绝 / 撤回”按钮，清除匿名 ID、会话标识与归因信息。',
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
