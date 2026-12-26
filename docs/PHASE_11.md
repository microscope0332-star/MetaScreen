# Phase 11 · 可独立使用的 MoonBit 筛选引擎

MetaScreen 的首次公开版本已有桌面应用。本期在 [Phase 10 基线](https://github.com/microscope0332-star/MetaScreen/commit/f3a7ad55de73c3370b86348386ebe0e35c3db067) 上增加可复用的 MoonBit 库、结构化证据校验、独立调用示例和跨编译目标的验证。桌面版版本号为 `0.9.0-rc.19`，首次独立发布的库为 `0.1.0`，桌面筛选记录中的判断协议仍为 `0.5.0`，便于对照旧记录。

## 可以独立使用什么

[软件包与 API 示例](../packages/moonbit-core/moon/README.mbt.md)覆盖以下三个场景。

| 使用场景 | 输入 | 可检查的输出 |
| --- | --- | --- |
| 题名摘要初筛 | 预提取的样本量、研究设计、所引单元格 | 数量不足即可建议排除，缺少设计信息时保留未知状态 |
| 全文阶段复筛 | 同一研究的完整年龄范围及全文剂量 | 区间与上限交叉时转复核，按原文核实 Gy 或 cGy 后再比较 |
| 团队质控或批量复算 | 已锁定的条件和逐条带出处的事实 | 主次排除理由、每条条件的真值、证据编号及冲突原因 |

[layooo-lyers/ris](https://github.com/layooo-lyers/ris) 已覆盖 RIS 解析、去重与格式转换。MetaScreen 的独立模块聚焦文献资格判定，能接入不同上游解析器。这里只作生态对照。模块从本项目原有引擎提取，依赖 MoonBit 标准库。第三方组件及许可见[依赖声明](../THIRD_PARTY_NOTICES.md)。

## 两个入口共用的判断过程

```text
MoonBit 调用方 → protocol(Condition[]) → Program.screen(原文单元格, Observation[])
                              ↓                    ↓
                  规则合法性、矛盾与优先级校验 → 三值求值与理由归集
                              ↑                    ↑
桌面端 → prepareScreening(规则树、范围) → runScreening(已绑定的事实与引用)
```

- `Stage`、`Direction`、`Predicate`、`Measurement` 和 `Verdict` 表达业务状态。编译器复用同一套条件校验、冲突检测与原因排序。桌面 JSON 入口在边界把阶段字符串转换为枚举，并保留已有状态码和错误返回格式。
- 结构化入口按零起点核对完整单元格。样本量、年龄范围和剂量必须与单元格中的数值和单位一致。即使 12 Gy 与 1200 cGy 等值，也不能把原始 1200 cGy 声称为摘录的 12 Gy。缺失值不等于不满足。对矛盾事实、证据错位、无法解析的必要事实，优先请求人工复核。
- 本库接受已经提取的结构化证据。研究人群及数据来源仍须由上游确认。例如，不能把某一个治疗组的人数标作全队列总人数。复杂分组、亚组或自定义条件可使用底层 `compile` 与 `decide`，调用方负责核实证据并传入校验状态。
- 工作台保留自由文本处理、医学语义匹配、模型请求、原文定位、NoteExpress、存储和人工改判。部分医学匹配继续依赖 JS 正则及原文 UTF-16 偏移。独立库的三值判断可直接在没有 Node.js 的环境中运行。

## 复现

按 [README](../README.md#持续集成与本地复现) 配置工具链。使用 PowerShell 7 在仓库根目录执行以下命令。

```powershell
npm.cmd run build:core
pwsh -NoProfile -File scripts/check-engine.ps1
pwsh -NoProfile -File scripts/check-engine.ps1 -Registry
node scripts/measure-core.mjs --files
npm.cmd run build
npm.cmd test
```

本地包验证在临时目录解压 `moon package` 的真实产物，新建独立消费项目，验证许可证和三种输出。加 `-Registry` 时改用 Mooncakes 下载指定版本。CI 在 Windows 检查 JS、Wasm GC 和打包结果，另在 Linux 构建原生库、执行测试并核对示例输出。

### 回归证据和边界

1. [引擎测试](../packages/moonbit-core/moon/protocol_wbtest.mbt)覆盖阈值、复用同一协议处理 6,000 条记录、非法或矛盾规则、分阶段决策及伪造数值。重复合成输入用于检验状态隔离。
2. [640 组固定对照](../tests/phase_10/equivalence.test.mjs)继续对照旧版本的判断、标签、证据与后续分流。完整规则树和两种模型判断路径由应用测试覆盖。CI 不调用真实模型。
3. [公开题录复算脚本](../scripts/check-public-cohort.mjs)使用 Elias Sandner 的 [Zenodo 数据集 v3](https://doi.org/10.5281/zenodo.14379735) 中的 `raynauds_extended.csv`（CC BY 4.0），只读取题名、摘要和初筛标签。研究设计条件取自 Guo 等人的 [Mendeley Data v1](https://doi.org/10.17632/np79tmhkh5.1) 对应主题。源文件单独下载，无需上传任何记录。

```powershell
node scripts/check-public-cohort.mjs "C:\data\raynauds_extended.csv"
```

需要 Python 3 和 Node.js。脚本先核对文件 SHA-256，再逐条运行本地设计筛选，最后才用标签汇总。摘要值来自基线提交，改变任一决定、标签、证据或分流均会使测试失败。

| 参考初筛标签 | 记录数 | 建议排除 | 人工复核 | 初筛纳入 |
| --- | ---: | ---: | ---: | ---: |
| 纳入 | 6 | 0 | 6 | 0 |
| 排除 | 843 | 28 | 815 | 0 |

两版结果完全一致。此批材料在早期开发中使用过。本次只应用平行随机对照试验设计条件，未执行其他纳排标准或调用模型。821 条未决，不据此估计完整流程的召回率、人工复核率或医学效能。

### 源码比例

排除示例程序、测试、编译产物、空白和整行注释，JS 外部函数体计入其他语言。按[可复算脚本](../scripts/measure-core.mjs)，筛选核心中 MoonBit 为 308,569 / 478,315 字节（64.51%），有效代码行 9,118 / 11,840（77.01%）。含基础设施的后端字节占比为 52.00%。这些数字有明确工程范围，GitHub 语言栏另行统计整个仓库。

### 开发过程

本期使用 AI 辅助编写代码、测试和技术说明。开发者可从 `protocol.mbt`、`compiler.mbt`、`engine.mbt` 和 `ffi.mbt` 逐步复查判定。比较旧版时应检出独立工作目录并使用同一输入，保留失败样例和差异原因。后续影响筛选的变更应在 PR 中说明适用场景、行为变化、证据约束和验证结果。
