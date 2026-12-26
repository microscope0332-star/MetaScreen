# Phase 10 · MoonBit 初筛引擎

本次重构以 [de3565e](https://github.com/microscope0332-star/MetaScreen/commit/de3565e604fa0a7944ee02c21a24c45c00f2d9af) 为基线，目标是把题名与摘要判断集中到 MoonBit，并保持已有规则、记录格式和筛选结果。现有项目无需转换数据库。

## 从一条题录看调用路径

1. [纳排条件编译](../packages/moonbit-core/triage/gates.mbt)读取已锁定的逻辑树。顶层 AND 的各个分支可独立判断。OR、NOT 和例外保留在所属分支内。若同组中有条件被停用、需要逐篇确认或需要全文，不能拆出剩余条件单独判定。
2. [初筛入口](../apps/server/hybrid.mjs)把题名、摘要和适用条件交给本地引擎。MoonBit 识别研究设计、人群、样本量、年龄、比较关系及剂量等证据。判断中保留句子编号、原文范围和冲突信息。只使用本地规则的任务在本地完成。
3. 任务启用模型且需补充判断时，Node.js 负责构造请求、调用模型、预算和异常处理。[回复校验](../packages/moonbit-core/triage/contract.mbt)检查字段、行号和互斥条件。按有符号行号返回时，正数表示支持，负数表示不满足，零表示未知。超界行号、缺少字段和字符串数字均不能作为有效回答。
4. [判断汇总](../packages/moonbit-core/triage/assessment.mbt)保留两条路径。直接排除模式下，有效回复中一项不满足即可建议排除，通用条件全部满足且方案完整时才支持纳入。独立核验模式按原流程检查两轮回答与题摘要证据。单轮排除建议不会自动变成已核验的证据。
5. [三值逻辑引擎](../packages/moonbit-core/moon)生成筛选建议。[任务分流](../packages/moonbit-core/triage/review_queue.mbt)记录待全文判断和跨记录条件，区分全文复筛与人工核查。分流过程不改写原始建议。审计、持久化和人工覆盖继续由应用层负责。

## 维护指南

| 需要修改的判断 | MoonBit 源文件 |
| --- | --- |
| 题名、研究设计、对照类型、研究报告与综述 | `direct_proof`、`declared_design`、`design_proof`、`comparison_proof`、`study_proof`、`trial_proof`、`synthesis_proof` |
| 受试者、入组人数、临床关系和事实提取 | `initial_cohort`、`enrollment_proof`、`clinical_relations`、`observations` |
| 排除优先级、医学语义及原文核验 | `initial_priority`、`initial_semantic`、`initial_witness` |
| 通用逻辑树、模型契约和下一步 | `gates`、`contract`、`assessment`、`review_queue` |

这些文件位于 [triage](../packages/moonbit-core/triage)，后缀为 `.mbt`。迁移原有 14 个医学模块时使用了一次性语法树转换，保留正则表达式、分支顺序和原文坐标。新版本直接维护 MoonBit 源码。构建无需运行旧版 JavaScript 实现或转换工具。

模块以 JavaScript 为编译目标。`wire.mbt` 通过外部函数接口访问动态对象、集合、正则表达式和字符串，沿用 JavaScript 的 UTF-16 位置及对象引用。分句、项目协议和原文坐标等共享服务由 [triage-services.mjs](../apps/server/triage-services.mjs) 提供。模型网络访问、文件与数据库、界面和桌面外壳仍由宿主实现。该模块依赖 JS 运行时。

## 代码比例如何复算

在已检出的仓库根目录执行 `node scripts/measure-core.mjs --files`。脚本按 Git 跟踪的路径读取工作区源码。新增文件需先纳入 Git。以下是本次迁移的统计。

| 范围 | 去空白源码字节中的 MoonBit | 有效代码行中的 MoonBit |
| --- | ---: | ---: |
| 迁移前筛选核心 | 30,702 / 391,365（7.84%） | 1,122 / 5,592（20.06%） |
| 迁移后筛选核心 | 303,682 / 473,428（64.15%） | 8,842 / 11,564（76.46%） |
| 迁移后含基础设施的后端 | 303,682 / 588,469（51.61%） | 8,842 / 14,072（62.83%） |

- 以字节比例为主要指标，行数受代码格式影响更大。CI 同时检查筛选核心的两项比例是否达到 60%。
- 后端统计覆盖 `apps/server`、`packages` 和 `scripts/phase_01` 的 MoonBit、JavaScript 和 TypeScript 实现。筛选核心保留文献与标准解析、共享结构、模型适配、规则引擎、证据判断和筛选编排。扣除数据库包、NoteExpress 连接包和服务端的启动、路由、任务调度、存储、导出等文件，完整名单见[脚本](../scripts/measure-core.mjs)。
- 两个范围均排除测试、三份编译产物、空行和整行注释。去掉空白字符后按 UTF-8 字节计量。含字母、数字或下划线的代码行计入有效行。内嵌 JavaScript 按其他语言计，外部 JS 函数声明行不算作 MoonBit。正则、字符串和行尾注释均随所在代码计入。
- GitHub 语言栏涵盖整个仓库，包括界面、桌面端和测试。仅三份由 CI 重新构建并核对的 JavaScript 产物标为生成文件。上述比例是仓库内可复算的工程指标，赛事评审拥有独立认定权。

## 回归验证

按 [README 的构建步骤](../README.md#持续集成与本地复现)安装依赖并编译。运行 `node --test tests/phase_10/*.test.mjs` 可单独核对回归基线。

[样例](../tests/phase_10/cases.mjs)由四种筛选配置、八个题名和二十种摘要组合而成，含缺摘要、中英文、数值边界、背景研究和模拟模型回复。旧版和新版均得到 40 组纳入、96 组建议排除和 504 组人工复核。测试将每组的决定、证据、标签、分流和提取事实序列化，移植相关配置还核对正反向证据。对每条结果取 SHA-256，再按配置和题名将二十条结果的哈希值以换行符连接并取 SHA-256，与[旧版固定值](../tests/phase_10/baseline.json)比较。

如需独立复现旧版，先在另一个目录检出上述基线提交，只复制本版本的 `tests/phase_10` 到旧版的 `tests` 目录，安装锁定依赖后运行同一条测试命令。核对差异时先定位配置和题名，再逐条检查证据和标签，避免直接用新版结果覆盖基线。

这些合成组合用于发现重构引入的行为变化。它们没有独立医学金标准，不能用于估算真实文献库中的召回率、准确率或人工复核率。
