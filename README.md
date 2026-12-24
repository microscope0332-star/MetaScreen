# MetaScreen · 文献初筛工作台

面向系统综述和 Meta 分析团队的 Windows 桌面应用。导入题录与研究方案，按项目设置纳排标准，在同一窗口完成**题名与摘要初筛、原因标注、人工复核和分组导出**。

**[下载 Windows x64 桌面版 EXE](https://github.com/microscope0332-star/MetaScreen/releases/download/v0.9.0-rc.13/MetaScreen-0.9.0-rc.13-win-x64.exe)**　·　[SHA-256 校验文件](https://github.com/microscope0332-star/MetaScreen/releases/download/v0.9.0-rc.13/MetaScreen-0.9.0-rc.13-win-x64.exe.sha256)　·　[版本说明](https://github.com/microscope0332-star/MetaScreen/releases/tag/v0.9.0-rc.13)　·　[操作手册](docs/USER_MANUAL.md)

**0.9.0-rc.13 · 研究预览**　单文件下载，双击运行。内置前端和本地服务，无需自行安装 Node.js 或运行命令。模型默认关闭。

![MetaScreen 文献库中每条题录的初筛分组与排除原因](docs/images/library.png)

*界面截图采用合成题录和模拟模型回复，用于说明功能。*

## 首次使用

1. 下载上方的 `MetaScreen-0.9.0-rc.13-win-x64.exe`，核对来源及校验值，双击运行。首次启动会在当前账户目录展开程序组件，此后可直接打开。
2. 在「项目概览」输入项目名称并创建项目。每个项目单独保存题录、标准版本、标签和筛选记录。
3. 打开「纳排标准」，导入 DOCX、TXT 或 Markdown。核对规则来源、适用阶段、单位、阈值和例外，处理歧义并锁定版本。
4. 在「文献库 → 导入文献」选择 RIS、BibTeX、PubMed XML、CSV 或 TSV。检查重复组后，选择全部、指定批次或勾选的题录。
5. 在「智能筛选」选择流程、锁定版本和模型。确认范围与调用预算后启动。首次建议先用少量已知答案的题录核查设置。
6. 打开「人工复核」处理未决题录，按原因抽查排除结果。在「筛选统计」导出结果、审核记录和流程数据。

<details>
<summary>展开查看首次启动界面</summary>

![桌面版首次启动后的项目创建页](docs/images/welcome.png)

</details>

## 初筛怎样判断

MetaScreen 先匹配当前项目启用的本地排除标签。得到明确结果的题录跳过模型。剩余题录仅在用户授权后交给模型。直接模式使用题名、摘要和适用的规则与标签，缺少摘要时尝试依据题名判断。

| 结果 | 何时进入 | 如何处理 |
| --- | --- | --- |
| **纳入** | 所有必要的初筛条件均有支持，且无排除项命中 | 保留至全文复筛 |
| **排除** | 命中任一独立排除条件，或模型给出结构有效、能定位到原句的排除建议 | 保留原因、证据位置和版本，允许抽查与改判 |
| **人工复核** | 信息不足、条件不能安全拆分、判断冲突或回复无法通过校验 | 按优先复核和待全文核查分别处理 |

**标签由每个项目的标准决定。** 例如，仅纳入随机对照试验的项目可启用回顾性研究排除标签。允许回顾性队列的项目需按自身标准设置。一个条件内的多个可选干预仍是同一组，不能仅因其中一项不符而排除。样本量限制是否适用于所有设计也由项目标准决定。

> **风险提示**　默认的「模型建议排除即排除」模式会直接采纳有效建议。系统检查句子编号和引文位置，不对该医学解释做第二次独立核验。模型可能误读背景信息、亚组、干预和次要结局。请对自动排除结果抽样复核。需要额外核对时可选择「保留原证据核验流程」。软件不承诺特定召回率或人工复核率。

## 查看原因和人工改判

![人工复核界面展示队列、题录证据、排除理由与改判操作](docs/images/review.png)

左侧按初筛原因和队列过滤，中间显示摘要与历史版本，右侧展示判断依据和人工操作。点击引用可定位原句。填写复核人后即可确认保留、确认排除、标为待全文或要求进一步检查。撤销人工决定后恢复机器判断，并保留历史记录。

| 功能 | 可以完成的工作 |
| --- | --- |
| 标准与标签 | 对照原文修改逻辑树，区分题摘、全文和跨题录条件，按版本启停标签 |
| 题录管理 | 按题名、摘要、DOI、PMID、标签或缺失摘要检索，检查重复组和导入历史 |
| 批量筛选 | 设置调用次数、Token 预算及并发，暂停或继续任务，查看失败与用量 |
| 统计与导出 | 下载分组 RIS、结果与原因 CSV、审核记录、规则版本和流程 JSON |
| NoteExpress | 可导入导出 RIS，或在已配置本机服务时使用集成功能。回写需单独操作 |
| 备份恢复 | 在项目概览创建本地备份，恢复到独立副本，保留原库 |

统计以每篇最近一次成功筛选为准。机器直接分组与人工确认分开计数。暂停、失败和未处理记录需单独检查。全文排除与最终纳入仍需研究者完成。

## 模型、数据与隐私

- **离线使用**　无需 API 密钥即可建立项目、管理题录、手动编辑标准、运行本地规则并复核结果。
- **按需调用**　在桌面窗口顶部「模型密钥」配置自己的 DeepSeek 密钥，重启后在「系统设置」核对服务与模型。标准解析可发送研究方案，在线筛选会发送适用条件及题录内容。调用和重试可能产生费用，请先确认资料授权。
- **本地保存**　通过「数据目录」打开 `%LOCALAPPDATA%\MetaScreen`。项目使用 SQLite，密钥由当前 Windows 账户的 DPAPI 保护。数据库、导出和备份可能含有敏感信息，请限制访问。
- **升级**　先备份并退出应用，再打开新版 EXE。旧版 ZIP 的工作目录独立，桌面版不会自动读取或覆盖旧库。RIS 无法保留所有审核记录，请保留旧项目。

## 运行环境与故障排查

| 情况 | 处理方式 |
| --- | --- |
| Windows x64 | 需要 .NET Framework 4.8 与 [Microsoft Edge WebView2 Runtime](https://developer.microsoft.com/microsoft-edge/webview2/)。下载应用本身只需一个 EXE |
| 双击后提示缺少运行时 | 安装微软提供的 Evergreen WebView2 Runtime x64 后重新打开 |
| Windows 提示未知发布者 | 当前预览版未做代码签名。请核对 GitHub 来源与 SHA-256，并遵守所在机构的安全策略 |
| 没有可执行版本 | 回到「纳排标准」核对逻辑树，答复待确认问题并锁定版本 |
| 更换电脑或升级旧版 | 保留原库及备份，先用副本验证。密钥需在新账户重新设置 |

## 开发与测试

桌面外壳采用 C#、WinForms 和 WebView2，界面使用 React 与 TypeScript。本地服务基于 Node.js、Fastify 和 SQLite，规则引擎使用 MoonBit 编译为 JavaScript。仓库附带编译后的规则模块。

从源码运行 Web 版需 Node.js 24.18 至 24.x，DOCX 读取使用 PowerShell 7。桌面版使用内置 DOCX 读取组件。

```powershell
git clone https://github.com/microscope0332-star/MetaScreen.git
cd MetaScreen
npm.cmd ci --ignore-scripts
npm.cmd run build
npm.cmd test
npm.cmd start
```

打开 [本地开发工作台](http://127.0.0.1:47832)。修改 MoonBit 后可执行 `npm.cmd run build:core`。桌面打包依赖和自测方法见 [Windows 构建说明](desktop/README.md)。

## English overview

MetaScreen is a Windows desktop workbench for title and abstract screening in systematic reviews. It supports versioned eligibility criteria, project-specific exclusion labels, optional model calls, evidence highlighting, manual overrides and RIS/CSV/JSON exports. The interface is in Chinese. Direct model exclusion can miss eligible studies. Audit exclusions before relying on them. Full-text eligibility remains a separate research task.

[操作手册](docs/USER_MANUAL.md) · [已知限制](docs/LIMITATIONS.md) · [更新记录](CHANGELOG.md) · [安全与隐私](SECURITY.md) · [第三方声明](THIRD_PARTY_NOTICES.md) · [版权说明](LICENSE.txt)
