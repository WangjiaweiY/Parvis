const $ = (s) => document.querySelector(s),
  all = (s) => document.querySelectorAll(s);
const icon = (id) => '<i aria-hidden="true">' + icons[id] + "</i>";
const brand =
  '<a class="brand" href="#product"><img src="parvis.png" alt="">Parvis</a>';
const lab = "https://cs.nwu.edu.cn/info/1052/1888.htm";
const tcga = "https://portal.gdc.cancer.gov/projects/TCGA-COAD";

const external = (url, name) =>
  `<a href="${url}" target="_blank" rel="noopener">${name} ${icon("ArrowUpRight")}</a>`;
let en = false;
try {
  en = localStorage.getItem("parvis-web-lang") === "en";
} catch {}
const t = (zh, eng) => (en ? eng : zh);
const names = () => ({
  product: t("产品", "Product"),
  research: t("研究", "Research"),
  docs: t("使用文档", "Docs"),
  updates: t("更新日志", "Changelog"),
  about: t("关于我们", "About"),
});
const labName = () =>
  t("西北大学 IPMI 实验室", "IPMI Lab, Northwest University");
const access = () =>
  t(
    "仅供科研与教学，不用于临床诊断。",
    "For research and teaching only. Not for clinical diagnosis.",
  );
const tabs = () =>
  Object.entries(names())
    .map(
      ([key, name]) =>
        `<a href="#${key}" ${key === (Object.hasOwn(names(), route()) ? route() : "docs") ? 'aria-current="page"' : ""}>${name}</a>`,
    )
    .join("");
const release = "https://github.com/WangjiaweiY/Parvis/releases/tag/v1.0.1";
const assets =
  "https://github.com/WangjiaweiY/Parvis/releases/download/v1.0.1/";
const versionInfo = () => t("下载 Parvis", "Download Parvis");
function shell() {
  document.documentElement.lang = en ? "en" : "zh-CN";
  $("#head").innerHTML =
    `${brand}<nav id="links">${tabs()}</nav><button id="lang">${icon("Globe")}${t("EN", "中文")}</button><button class="btn dark compact" data-version>${icon("Download")}${versionInfo()}</button><button id="menu" aria-expanded="false" aria-controls="links" aria-label="${t("菜单", "Menu")}">${icon("Menu")}</button>`;
  $("#foot").innerHTML =
    `<div>${brand}<a href="#about">${labName()}</a><small>${access()}</small></div><div>${tabs()}</div><div><a href="#privacy">${t("数据与隐私", "Data & privacy")}</a><a href="#feedback">${t("问题反馈", "Feedback")}</a>${external(tcga, t("切片来源 · TCGA", "Slide source · TCGA"))}<a href="icons-license.txt" download="icons-license.txt">Lucide Icons</a></div>`;
  $("#lang").onclick = () => {
    en = !en;
    try {
      localStorage.setItem("parvis-web-lang", en ? "en" : "zh");
    } catch {}
    render(false);
  };
  $("#menu").onclick = () => menu(!$("#links").classList.contains("open"));
}
function menu(open) {
  $("#links").classList.toggle("open", open);
  $("#menu").setAttribute("aria-expanded", open);
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") menu(false);
});
document.addEventListener("click", (e) => {
  if (!e.target.closest("#menu")) menu(false);
  if (e.target.closest("[data-version]")) openVersion();
  if (e.target.closest("a[href]")?.hash === location.hash && location.hash)
    scrollTo(0, 0);
});
function openVersion() {
  const mac = [
    "Apple",
    "macOS · Apple Silicon",
    "Parvis-arm64.dmg",
    "150.5 MiB",
    t("临时签名，未经 Apple 公证", "Ad hoc signed, not notarized"),
  ];
  const windows = [
    "Windows",
    "Windows 10/11 · x64",
    "Parvis-Setup-x64.exe",
    "134.9 MiB",
    t("安装包未签名", "Unsigned installer"),
  ];
  const packages = /Win/.test(navigator.platform)
    ? [windows, mac]
    : [mac, windows];
  $("dialog").innerHTML =
    `<form method="dialog"><button aria-label="${t("关闭", "Close")}">${icon("X")}</button></form><small>PARVIS / V1.0.1 · RESEARCH PREVIEW</small><h2 id="dl-title">${versionInfo()}</h2><p>${t("请选择电脑系统。升级前请备份工作空间并完全退出旧版。", "Choose your desktop platform. Back up your workspace and quit the previous version before upgrading.")}</p>
  ${packages.map(([i, name, file, size, note]) => `<a class="binary" href="${assets}${file}" aria-label="${t("下载", "Download")} ${file}">${icon(i)}<div><strong>${name}</strong><small>${size} · ${note}</small></div>${icon("Download")}</a>`).join("")}
  <div class="support"><a href="${assets}SHA256SUMS.txt">SHA-256</a><a href="${assets}THIRD-PARTY-NOTICES.txt">${t("第三方许可", "Notices")}</a><a href="${assets}ThirdParty-Sources.zip">${t("依赖源码", "Library sources")}</a></div>
  <p>${access()} ${t("模型调用可能发送局部图像和上下文，使用前请确认数据授权。", "Model calls may send image crops and context. Use authorized data only.")}</p>
  ${external(release, t("查看 GitHub 发布页", "View GitHub release"))}`;
  $("dialog").showModal();
}

$("dialog").onclick = (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  if (
    e.clientX < r.left ||
    e.clientX > r.right ||
    e.clientY < r.top ||
    e.clientY > r.bottom
  )
    e.currentTarget.close();
};
function home() {
  const faqs = [
    [
      t("离线可以使用哪些功能？", "What works offline?"),
      t(
        "本地切片浏览、手绘、编辑和版本管理都可以离线使用。连接远程切片或在线模型才需要访问相应服务。",
        "Local browsing, manual annotation, editing and revision history work offline. Remote slides and hosted models need access to their services.",
      ),
      "slides",
    ],
    [
      t("可以使用自己的模型吗？", "Can I use my own model?"),
      t(
        "可以。添加支持图像输入的 OpenAI 兼容服务，在对话中选择模型。服务商可能收取费用。",
        "Yes. Add a vision-capable OpenAI-compatible endpoint and pick a model in chat. Provider charges may apply.",
      ),
      "models",
    ],
    [
      t("切片会上传吗？", "What data leaves my computer?"),
      t(
        "此网页只使用预设样本。桌面端调用远程模型时，会发送任务上下文与相关视野。配置前请核对服务商的数据政策和使用授权。",
        "This website uses a preset slide. The desktop app sends relevant fields and context to configured remote models. Check provider policies and permissions first.",
      ),
      "privacy",
    ],
    [
      t("如何确认 AI 的修改？", "How do I review AI edits?"),
      t(
        "使用默认的「修改前确认」，在原图上逐项审核建议。AI 可能遗漏组织或改错边界。",
        "Use the default confirmation mode and inspect suggestions on the original. AI can miss tissue or introduce errors.",
      ),
      "agent",
    ],
    [
      t("现在可以公开下载吗？", "Is the download public?"),
      t(
        "可以。点击「下载 Parvis」，选择 Apple 芯片 Mac 或 Windows x64 安装包，无需 GitHub 账号。",
        "Yes. Choose your Apple Silicon Mac or Windows x64 installer under Download Parvis. No GitHub account is needed.",
      ),
      "docs",
    ],
  ];
  $("#faq").innerHTML =
    `<h2>${t("常见问题", "FAQ")}</h2><div>${faqs.map(([q, a, key]) => `<details><summary>${q}</summary><p>${a}</p><a href="#${key}">${guide().find((r) => r[0] === key)[1]} →</a></details>`).join("")}</div>`;

  $("#intro").innerHTML =
    `<a class="lab" href="#about">${icon("Landmark")}${labName()}</a>
 <h1>Parvis</h1><h2>${t("让 <em>AI</em> 与你一起阅片", "Read slides with <em>AI</em>")}</h2>
 <p>${t("在同一个数字病理工作空间，与 AI 共同探索全切片、勾画组织边界、复查每一处标注。", "A desktop workspace for digital pathology. Explore whole slides, trace regions and review changes with AI.")}</p>
 <div class="buttons"><button class="btn dark" data-version>${icon("Download")}${versionInfo()}</button>
 <button id="play" class="btn">${icon("CirclePlay")}${t("观看演示", "Watch demo")}</button></div>
 <div class="meta"><a href="#updates">v1.0.1 ${t("科研预览版", "Research Preview")}</a><b>·</b><button data-version>macOS & Windows ${icon("ArrowUpRight")}</button></div>`;
  const features = [
    [
      "ScanLine",
      t("全切片浏览", "Whole slides"),
      t("本地与 SSH 远程阅片", "Local and SSH access"),
      "slides",
    ],
    [
      "BrainCircuit",
      t("AI 自主阅片", "AI exploration"),
      t("多倍率观察与定位", "Multi-scale navigation"),
      "agent",
    ],
    [
      "PencilLine",
      t("协同标注", "Co-annotation"),
      t("自由勾画与逐项审核", "Draw and review edits"),
      "draw",
    ],
    [
      "History",
      t("回放与追溯", "Review history"),
      t("查看轨迹与恢复版本", "Replay and restore"),
      "history",
    ],
  ];
  $("#features").innerHTML = features
    .map(
      ([id, title, copy, hash]) =>
        `<a href="#${hash}">${icon(id)}<div><h3>${title}</h3><p>${copy}</p></div></a>`,
    )
    .join("");
  $("#demohead").innerHTML =
    `<div><small>WORKSPACE</small><h2>${t("从观察到落笔", "From observation to outline")}</h2></div><div class="switch"><button data-demo="movie">${t("桌面实录", "Recording")}</button><button data-demo="demo">${t("交互体验", "Try it")}</button></div>`;
  $("#movie p").textContent = t(
    "Parvis 桌面实录 · 在 TCGA-COAD 组织局部手绘轮廓，放大复查。无模型调用。",
    "Parvis desktop capture · Drawing and inspecting a contour on a TCGA-COAD crop. No model call.",
  );
  $("#learn").innerHTML =
    `<small>NWU · IPMI LAB</small><h2>${t("AI 该在什么时候再看一眼？", "When should AI take another look?")}</h2><p>${t("从选择下一个视野，到判断一次修改是否值得保留，我们在研究 AI 如何与人一起读懂切片。", "We study how people and AI choose where to look next and which edits to keep.")}</p><a class="btn" href="#research">${t("了解研究方向", "Explore our research")}${icon("ArrowRight")}</a>`;
  $("#play").onclick = () => {
    switchDemo("movie");
    $("#show").scrollIntoView();
    $("video")
      .play()
      .catch(() => {});
  };
  all("[data-demo]").forEach(
    (b) => (b.onclick = () => switchDemo(b.dataset.demo)),
  );
  localizeDemo();
  switchDemo(currentDemo);
}
let currentDemo = "movie";
function switchDemo(which) {
  currentDemo = which;
  $("#demo").hidden = which !== "demo";
  $("#movie").hidden = which !== "movie";
  all("[data-demo]").forEach((b) =>
    b.setAttribute("aria-pressed", which === b.dataset.demo),
  );
  if (which === "demo") $("video").pause();
}
const guide = () => [
  [
    "docs",
    t("安装与更新", "Installation"),
    t(
      "macOS 需要 Apple 芯片。打开 DMG，把 Parvis 拖进应用程序。Windows 10/11 x64 可在首次安装时选择空文件夹。当前 Mac 包未公证，Windows 包未签名，请核验来源并遵守所在机构的软件安全要求。",
      "On Apple Silicon, open the DMG and drag Parvis to Applications. On Windows 10/11 x64, choose an empty folder at first install. Mac builds are not notarized and Windows installers are unsigned. Verify the source and follow your institution’s security policy.",
    ),
    t(
      "升级前先备份工作空间，从菜单栏或托盘完全退出，再手动安装新版本。沿用 PathStudio 的用户目录，无需重新导入。",
      "Back up your workspace, quit from the menu bar or tray and install the new build manually. Parvis retains the PathStudio data directory.",
    ),
  ],
  [
    "slides",
    t("打开本地切片", "Local slides"),
    t(
      "拖入切片或按 ⌘O / Ctrl+O。优先使用 SVS、NDPI 或金字塔 TIFF。未标定的图片以像素和缩放百分比显示。",
      "Drop in slides or use ⌘O / Ctrl+O. Prefer SVS, NDPI or pyramidal TIFF. Uncalibrated images use pixels and zoom percentages.",
    ),
    t(
      "在资源管理器用 ↑ ↓ 预览目录，按 Enter 固定标签。按 ⌘K / Ctrl+K 搜索切片、对话和标注。",
      "Preview files with ↑ ↓ and pin a tab with Enter. Use ⌘K / Ctrl+K to search slides, chats and annotations.",
    ),
  ],
  [
    "ssh",
    t("SSH 远程阅片", "Remote slides"),
    t(
      "先用系统 OpenSSH 确认主机身份并配置密钥。在资源管理器选择「＋ → 连接远程服务器」，填写 SSH 别名，选择远程文件夹。暂不支持交互式密码。",
      "Verify the host with OpenSSH and set up key authentication. Choose + → Connect to remote server, enter an SSH alias and select a folder. Interactive passwords are unsupported.",
    ),
    t(
      "远端 Linux 需要 Python 3.10+、OpenSlide、Pillow 和 NumPy。优先复用已有环境，找不到时经确认后在 ~/.parvis/reader 准备独立依赖。原片留在服务器，标注与局部证据保存在本机。",
      "Linux hosts need Python 3.10+, OpenSlide, Pillow and NumPy. Parvis reuses an existing environment or asks before setting up ~/.parvis/reader. Originals remain remote. Annotations and evidence crops stay on your computer.",
    ),
  ],
  [
    "draw",
    t("绘制与编辑", "Draw and edit"),
    t(
      "按 F 拖动手绘，松开闭合，Esc 取消。按 P 绘制多边形，双击或回车闭合。B 画矩形，D 标点，空格拖动视野。",
      "Press F and drag to trace, release to close, Esc to cancel. Use P for polygons and double-click or press Enter to finish. B draws a box, D adds a point and Space pans.",
    ),
    t(
      "按 V 选择对象，拖动顶点或右击编辑。锁定确认过的轮廓，防止 AI 直接改写。在「标注管理」中导入或导出 GeoJSON，坐标使用原始分辨率像素。",
      "Use V to select, drag vertices or right-click to edit. Lock reviewed outlines to prevent direct AI edits. Import or export GeoJSON in Annotations using level-zero pixel coordinates.",
    ),
  ],
  [
    "models",
    t("配置模型", "Connect a model"),
    t(
      "打开「设置 → 模型服务 → 添加服务」。填写支持图片的 OpenAI 兼容地址、密钥和服务名，获取模型列表或填写模型 ID。同一服务可配置多个模型。",
      "In Settings → Model services, add a vision-capable OpenAI-compatible endpoint, key and name. Fetch models or enter IDs manually. One service can host multiple models.",
    ),
    t(
      "先用非敏感图片测试视觉能力，在对话底部切换模型。列表可见不代表有调用权限。费用由服务商决定。",
      "Test with a non-sensitive image. Switch models below the chat. A listed model may still require access. Provider fees may apply.",
    ),
  ],
  [
    "agent",
    t("自主阅片与权限", "AI and permissions"),
    t(
      "按 R 选区并提问，例如「复查这段边界，标出不确定的位置」。大范围任务先核对观察范围和预算。只读模式不写入，默认的「修改前确认」需要你接受建议。",
      "Press R to select a region. Try “Recheck this boundary and flag uncertain areas.” Verify scope and budget before broad searches. Read-only prevents writes. Confirm before editing requires approval by default.",
    ),
    t(
      "「自主执行」允许新增和修正本次创建的标注，修改或删除原有对象仍需确认。有效观察比例只反映任务范围内的采样记录，不能证明没有遗漏。",
      "Autonomous mode can create and revise new annotations. Changes to pre-existing objects require confirmation. Coverage describes sampling within the task scope and cannot rule out omissions.",
    ),
  ],
  [
    "history",
    t("回放与版本恢复", "Replay and recovery"),
    t(
      "在后台任务中暂停、停止或返回会话，展开观察记录检查视野和建议。核对原图、候选轮廓和修改后的差异，决定是否保留。",
      "Pause, stop or revisit a task from the task panel. Expand the observation log and compare the original field, proposed contours and changes before accepting.",
    ),
    t(
      "在顶部版本历史中选择需要的版本并恢复。恢复会产生一个新版本。删除对话会移除关联任务与证据，已应用标注仍保留。",
      "Restore a selected revision from version history. This creates a new revision. Deleting a chat removes its tasks and evidence but keeps applied annotations.",
    ),
  ],
  [
    "privacy",
    t("数据与隐私", "Data and privacy"),
    t(
      "本地手动阅片可离线使用。调用模型时，任务文字、相关标注、上下文与视野图像可能发给所选服务，选择全片概览可发送缩略图。务必事先取得授权。",
      "Manual local review works offline. Model services may receive prompts, relevant annotations, context and image crops. Overview mode can send a thumbnail. Confirm authorization first.",
    ),
    t(
      "工作空间位置为 macOS 的 ~/Library/Application Support/PathStudio/Workspace 或 Windows 的 %APPDATA%\\PathStudio\\Workspace。导出 .pathstudio 不含原始切片和密钥，但包含任务、版本与局部图像。请单独保管原片，谨慎分享导出文件。",
      "Workspaces live in ~/Library/Application Support/PathStudio/Workspace on macOS or %APPDATA%\\PathStudio\\Workspace on Windows. A .pathstudio export includes history, tasks and crops but excludes originals and API keys. Keep originals separately and protect exports.",
    ),
  ],
  [
    "feedback",
    t("排障与反馈", "Support"),
    t(
      "模型连接失败时，检查服务地址、视觉权限和网络。SSH 中断后先恢复连接，再点击「从中断处重试」。电脑睡眠期间任务无法持续运行。",
      "Check the endpoint, vision access and network if a model fails. Reconnect SSH before retrying from the interruption. Tasks cannot keep running during sleep.",
    ),
    t(
      "反馈时请注明系统、版本、复现步骤与脱敏报错。不要附上患者信息、密钥或工作空间。下方 GitHub Issues 公开可见。",
      "Include the OS, version, reproduction steps and redacted errors. Omit patient data, credentials and workspaces. GitHub Issues below are public.",
    ),
  ],
];
function route() {
  const key = location.hash.slice(1);
  return Object.hasOwn(names(), key) || guide().some(([id]) => id === key)
    ? key
    : "product";
}
function pageContent(key) {
  const [label, title, intro] = {
    research: [
      "RESEARCH",
      t("病理智能体研究", "Pathology agent research"),
      t(
        "我们关注人和 AI 怎样在同一张切片上协作。以下是正在探索的问题，仍需通过对照实验验证。",
        "We study how people and AI collaborate on one slide. These are open research questions requiring controlled evaluation.",
      ),
    ],
    about: [
      "ABOUT PARVIS",
      labName(),
      t(
        "Parvis 由西北大学 IPMI 实验室开发，面向数字病理科研与教学。",
        "Parvis is developed by IPMI Lab at Northwest University for digital pathology research and teaching.",
      ),
    ],
    updates: [
      "CHANGELOG",
      t("更新日志", "Changelog"),
      t("桌面端 · macOS 与 Windows", "Desktop · macOS and Windows"),
    ],
  }[key] || [
    "DOCUMENTATION",
    names().docs,
    t(
      "从首次安装到复查与导出。",
      "From installation through review and export.",
    ),
  ];
  let body = "";
  if (key === "research") {
    const questions = [
      [
        t("自主探索", "Exploration"),
        t(
          "在观察次数有限时，下一步该放大当前区域，还是去看未覆盖的组织？",
          "With limited views, should the agent zoom in or visit unseen tissue?",
        ),
      ],
      [
        t("交互式标注", "Interactive annotation"),
        t(
          "对照原图与叠加图多次修订，相比一次性勾画能改善多少边界？",
          "How much do boundaries improve after repeated comparisons with the original image?",
        ),
      ],
      [
        t("自主纠错", "Self-correction"),
        t(
          "哪些修改减少了错误？哪些反而破坏了原本正确的区域？",
          "Which revisions fix errors, and which damage correct regions?",
        ),
      ],
      [
        t("医生反馈", "Human feedback"),
        t(
          "怎样用一次纠正发现相似遗漏，同时避免传播错误？",
          "Can one correction reveal similar omissions without spreading errors?",
        ),
      ],
      [
        t("空间记忆", "Spatial memory"),
        t(
          "任务改变后，如何找回过去观察的区域，并判断哪些结论仍然适用？",
          "When a task changes, which past observations are still relevant?",
        ),
      ],
      [
        t("证据与停止条件", "Evidence and stopping"),
        t(
          "什么时候应该继续观察、向医生提问，或明确表示证据不足？",
          "When should an agent inspect more, ask a question or report insufficient evidence?",
        ),
      ],
    ];
    body = `<div class="rows">${questions.map(([q, a], i) => `<article><small>0${i + 1}</small><h3>${q}</h3><p>${a}</p></article>`).join("")}</div>`;
  } else if (key === "about") {
    body = `<div class="copy"><h3>Northwest University · Xi’an, China</h3><p>${t("西北大学智能信息处理学术团队（NWU-IPMI）自 2006 年起开展多模态信息处理研究，研究方向涵盖医学健康等交叉领域。", "Since 2006, NWU-IPMI has studied multimodal information processing and its applications in areas including healthcare.")}</p>${external(lab, t("学院团队介绍", "University team profile"))}<h3>${t("我们为什么做 Parvis", "Why Parvis")}</h3><p>${t("在病理研究中，一条轮廓背后有许多次观察和取舍。我们希望研究者能回到 AI 看过的位置，检查每一次修改，并保留自己的判断。", "An outline reflects many observations and decisions. Parvis lets researchers return to the fields AI inspected, examine each proposed change and decide what to keep.")}</p><a href="#research">${names().research} →</a><h3>${t("图像与演示", "Image credits")}</h3><p>${t("本站切片取自 The Cancer Genome Atlas 的 TCGA-COAD 项目，样本 TCGA-3L-AA1B-01Z-00-DX1。示例轮廓只演示操作，不作为病理真值。", "Images come from The Cancer Genome Atlas project TCGA-COAD, slide TCGA-3L-AA1B-01Z-00-DX1. Demonstration outlines are not ground truth.")}</p>${external(tcga, "TCGA-COAD")}</div>`;
  } else if (key === "updates") {
    body = `<div class="copy"><h3>v1.0.1 · ${t("科研预览版", "Research Preview")}</h3><p>${t("首个公开下载版本。两端均使用原生编译的 Agent 核心模块，提供安装包校验值和第三方许可。", "First public download. Both platforms use native Agent modules and include links to installer checksums and third-party notices.")}</p><button class="btn dark" data-version>${versionInfo()}</button><h3>v1.0.0 · ${t("科研版", "Research edition")}</h3><img src="desktop.jpg" alt="Parvis"><p>${t("打开本地或 SSH 远程切片，自由手绘、编辑和导出标注。可在同一会话中请 AI 自主观察、提出轮廓并复查，按权限确认修改，通过任务记录回放观察过程。", "Open local and remote slides over SSH, draw freehand and export annotations. Ask AI to explore, propose contours and review them in the same conversation. Approve edits and revisit the observation log.")}</p></div>`;
  } else {
    const rows = guide(),
      index = rows.findIndex((r) => r[0] === key),
      [, heading, ...paragraphs] = rows[index];
    body = `<div class="manual"><div>${rows.map(([id, name]) => `<a href="#${id}" ${key === id ? 'aria-current="page"' : ""}>${name}</a>`).join("")}</div><article><h2>${heading}</h2>${paragraphs.map((p) => `<p>${p}</p>`).join("")}${index === 0 ? `<button class="btn dark" data-version>${versionInfo()}</button>` : ""}${rows[index + 1] ? `<a href="#${rows[index + 1][0]}">${rows[index + 1][1]} →</a>` : external("https://github.com/WangjiaweiY/Parvis/issues", "GitHub Issues")}</article></div>`;
  }
  $("#page").innerHTML =
    `<small>${label}</small><h1>${title}</h1><p>${intro}</p>${body}`;
}
function render(reset = true) {
  const key = route(),
    product = key === "product";
  shell();
  $("#product").hidden = !product;
  $("#page").hidden = product;
  if (product) home();
  else {
    $("video").pause();
    pageContent(key);
  }
  document.title =
    "Parvis · " +
    (product
      ? labName()
      : names()[key] || guide().find(([id]) => id === key)[1]);
  if (reset) window.scrollTo({ top: 0, behavior: "instant" });
}
const plane = $(".plane");
let scale = 1,
  x = 50,
  y = 50;
function view(s, cx = x, cy = y) {
  scale = Math.max(1, Math.min(3, s));
  const clamp = (n) => Math.min(100 - 50 / scale, Math.max(50 / scale, n));
  x = clamp(cx);
  y = clamp(cy);
  plane.style.transform = `translate(${(50 - x) * scale}%,${(50 - y) * scale}%) scale(${scale})`;
  $("#factor").textContent = Math.round(scale * 100) + "%";
  $("#less").disabled = scale === 1;
  $("#more").disabled = scale === 3;
  $(".mini b").style.cssText =
    `left:${((48000 + 7200 * (x / 100 - 0.5 / scale)) / 95615) * 100}%;top:${((10100 + 4720 * (y / 100 - 0.5 / scale)) / 74462) * 100}%;width:${7.53 / scale}%;height:${6.35 / scale}%`;
}
view(1);
$("#less").onclick = () => view(scale - 0.5);
$("#more").onclick = () => view(scale + 0.5);
$("#factor").onclick = () => view(1);
$("#toggle").onclick = () => {
  $("aside").hidden = !$("aside").hidden;
};
function showInk(on) {
  $(".plane svg").style.visibility = on ? "visible" : "hidden";
  const b = $("#overlay");
  b.innerHTML = on ? icons.Eye : icons.EyeOff;
  b.title = on ? t("查看原图", "Original") : t("显示标注", "Annotations");
  b.setAttribute("aria-label", b.title);
}
$("#overlay").onclick = () =>
  showInk($(".plane svg").style.visibility === "hidden");
all("[data-r]").forEach(
  (b) =>
    (b.onclick = () => {
      showInk(true);
      if (b.dataset.r === "0") view(1.85, 46, 28);
      else view(2.25, 39, 57);
    }),
);
let accepted = null;
function localizeDemo() {
  all("[data-i]").forEach((el) => {
    el.innerHTML = icons[el.dataset.i];
    el.setAttribute("aria-hidden", "true");
  });
  $("#demo").setAttribute("aria-label", t("交互演示", "Interactive demo"));
  $(".plane img").alt = t("TCGA-COAD 组织视野", "TCGA-COAD tissue");
  $(".mini img").alt = t("切片概览", "Slide overview");
  $(".plane svg").setAttribute("aria-label", t("示例轮廓", "Sample contours"));
  $(".bar span").textContent = t("病理阅片", "Pathology");
  $("#state").textContent = t("已保存", "Saved");
  $(".tabs span").textContent = t("标注管理", "Annotations");
  $(".tabs strong").textContent = t("AI 助手", "Assistant");
  $(".ask").textContent = t(
    "帮我标出这个视野中的两处腺体。",
    "Outline two glands here.",
  );
  all("[data-r]").forEach(
    (b, i) =>
      (b.innerHTML =
        "<span></span>" + t("区域 ", "Region ") + (i + 1) + icon("Focus")),
  );
  $("#keep").innerHTML = icon("Check") + t("接受建议", "Accept");
  $("#drop").textContent = t("拒绝", "Reject");
  $("#again").innerHTML = icon("RotateCcw") + t("重新演示", "Replay");
  $(".hint").textContent = t(
    "交互演示 · 点击区域定位",
    "Demo · Select a region to zoom",
  );
  $("figcaption").innerHTML =
    external(tcga, "TCGA-COAD") +
    t(
      " 真实切片 · 轮廓与对话为预设示例，不调用模型。",
      " real tissue · Scripted overlays and chat. No model call.",
    );
  for (const [id, label] of Object.entries({
    toggle: t("切换 AI 助手", "Toggle AI assistant"),
    more: t("放大", "Zoom in"),
    less: t("缩小", "Zoom out"),
    factor: t("重置", "Reset"),
  })) {
    const b = $("#" + id);
    b.title = label;
    b.setAttribute("aria-label", label);
  }
  review(accepted);
}
function review(value) {
  accepted = value;
  $("#reply").textContent =
    value === null
      ? t(
          "已勾画两处候选区域，请核对轮廓与组织边界是否吻合。",
          "Two outlines are ready. Check them against the tissue.",
        )
      : value
        ? t(
            "已接受两处示例轮廓。可切换原图继续对照。",
            "Both outlines accepted. Toggle the original to compare.",
          )
        : t(
            "已拒绝建议，原图保持不变。",
            "Rejected. The original is unchanged.",
          );
  $("#actions").hidden = $("#regions").hidden = value !== null;
  $("#overlay").hidden = value === false;
  $("#again").hidden = value === null;
  view(1);
  showInk(value !== false);
}
$("#keep").onclick = () => review(true);
$("#drop").onclick = () => review(false);
$("#again").onclick = () => {
  review(null);
  all(".plane path").forEach((p) =>
    p.getAnimations().forEach((a) => {
      a.currentTime = 0;
      a.play();
    }),
  );
};
window.addEventListener("hashchange", () => render());
render();
