# MetaScreen rc.23 构建与验收复现

桌面工作台用于系统综述的文献初筛。下面的演示和自动化测试使用合成数据或公开汇总结果，无需模型密钥和个人文献库。

## 先验收可见行为

1. 打开 [Pages 演示](https://microscope0332-star.github.io/MetaScreen/)或桌面「离线演示」。核对初始计数 1 / 3 / 2。断网后允许回顾性队列，第 03 条应转为纳入。改判、撤销、试填、导出和重置见[操作手册](USER_MANUAL.md)。
2. 展开下方的 DeepSeek 在线实测，分别选择仅有题名和有摘要，核对[三组 SYNERGY+ 结果与复现脚本](PERFORMANCE.md)。支持按研究主题与摘要情况切换统计范围。练习数据仅驻留页面内存，公开演示不连接工作台，不需要服务器或模型。
3. 构建工作台后，可在 Windows 的 Edge 上执行 `npm.cmd run build:pages` 和 `node tests/phase_14/browser.mjs`。测试使用临时内存数据库，检查桌面入口、网页宽屏与窄屏下的断网交互及 CSV 内容。Pages 只在 main 推送且三平台测试成功后部署 `dist/pages`。

## 单独运行 MoonBit 引擎

在仓库根目录使用 Windows x64 和 PowerShell 7。若已安装相同版本的 MoonBit 和对应后端的标准库，可跳过安装脚本。脚本只修改当前会话环境。

```powershell
./scripts/ci/setup-moonbit.ps1 -Destination (Join-Path $env:TEMP ("metascreen-" + [guid]::NewGuid()))
moonc -v
Push-Location packages/moonbit-core/moon
moon check --target wasm-gc --deny-warn
moon test --target wasm-gc
moon test --target wasm-gc --release
moon run cmd/demo --target wasm-gc
moon run cmd/duplicates --target wasm-gc
moon run cmd/design --target wasm-gc
moon run cmd/online --target wasm-gc
Pop-Location
```

编译器应显示 `v1.0.0-rc3+59b6157b9`。[示例](../packages/moonbit-core/moon/cmd/demo/main.mbt)要求样本量至少 10 人并排除综述。42 人且明确为队列研究时输出 `KEEP`，只有人数时为 `REVIEW_REQUIRED`，明确仅有 8 人时为 `EXCLUDE_SUGGESTED`。示例直接使用结构化观察值，实际研究仍需核对证据。

[任务统计示例](../packages/moonbit-core/moon/cmd/online/main.mbt)在没有密钥的环境验证分母，输出 10、7、2，对应已出结果、有效在线题录、其中待复核数。

[设计示例](../packages/moonbit-core/moon/cmd/design/main.mbt)对同一队列题名先限制再允许回顾性队列，最后传入无设计信息的题名。应依次看到 `EXCLUDE_SUGGESTED`、`KEEP`、`REVIEW_REQUIRED`。

[查重示例](../packages/moonbit-core/moon/cmd/duplicates/main.mbt)中同一 DOI 对应期刊与会议两份报告，输出 `RELATED_REPORT`。这是供人核对的候选，程序不会自动合并。Linux x64 和 macOS arm64 用户装好对应的 rc3 编译器和标准库后，可在模块目录中将上述命令的目标改为 `native`。

执行 `./scripts/check-engine.ps1 -Registry` 会从 [Mooncakes](https://mooncakes.io/docs/microscope0332-star/metascreen) 安装清单指定的版本，在新的消费项目里核对 JS、Wasm GC 和 Wasm 的四个示例的输出。去掉 `-Registry` 可测试本地打包内容。

## 复现工作台与自动化测试

使用 Node.js 24.18.0，在上面的 PowerShell 会话中执行以下命令。

```powershell
npm.cmd ci --ignore-scripts --no-audit --no-fund
npm.cmd run build:core
node scripts/measure-core.mjs
npm.cmd run build
npm.cmd test
npm.cmd start
```

打开[本地工作台](http://127.0.0.1:47832)，按[操作手册](USER_MANUAL.md)导入[六条合成题录](../examples/screening-demo.ris)，核对筛选结果、依据和导出。Windows 单文件版另见[打包与自测说明](../desktop/README.md)。

## 如何核对实现

- [公开提交历史](https://github.com/microscope0332-star/MetaScreen/commits/main/)与 [CI 运行记录](https://github.com/microscope0332-star/MetaScreen/actions/workflows/ci.yml) 可按提交号对照。三个系统均校验编译器与标准库的 SHA-256。Linux 和 macOS 运行原生库和四个示例，Windows 重建三个 JS 模块并核对产物，另测独立库两种 Wasm 后端。
- [规则引擎](../packages/moonbit-core/moon)负责协议编译、三值判定、证据与理由，[初筛模块](../packages/moonbit-core/triage)处理初筛判定。按[源码统计脚本](../scripts/measure-core.mjs)的去空白字节口径，MoonBit 占筛选核心 415,197 / 528,882（78.50%，不计命令行示例），含基础设施的后端占比为 64.35%。GitHub 语言栏按全仓库另计。
- 三个模块在 JS 调试与发布模式下各运行同一组 62 项测试。独立库的 46 项包含在这 62 项内。[JSON 接口回归](../packages/moonbit-core/moon/bridge_wbtest.mbt)验证证据归属、引文和阈值。应用层另有 51 项测试。付费在线验证与 CI 分开执行。复算结果和重新调用的命令见[评测说明](PERFORMANCE.md)。
- 使用 [Phase 11 同一公开样本与复现步骤](PHASE_11.md) 重跑 849 条研究设计规则，摘要值仍为 `676bac51ced57a64356ff61a2a08b62d4608d463b9b59c84a393ca7be212d851`。这只能验证该规则在本次升级前后的结果一致性。
- 仓库与独立包均采用 [Apache-2.0](../LICENSE.txt)。桌面版随附第三方许可，分发时需保留。开发过程使用 AI 辅助编写代码、测试和技术说明。

## Phase 13 的迁移边界

| 范围 | 实现与核对方式 |
| --- | --- |
| 纳排标准 | [解析与编树](../packages/moonbit-core/triage/criteria_eligibility.mbt)保留段落位置、纳排方向和分组答复。[锁定检查](../packages/moonbit-core/triage/criteria_rules.mbt)验证条件覆盖和 NOT 方向。 |
| 初筛 | [标签](../packages/moonbit-core/triage/schema_screening_tags.mbt)和[证据核验](../packages/moonbit-core/triage/abstract_proof.mbt)由 MoonBit 编译到 JS。编辑器和服务端共用这份实现，宿主提供正则、对象操作、持久化 ID、结构校验、网络和数据库。 |
| 独立库 | [候选分组](../packages/moonbit-core/moon/duplicate_groups.mbt)使用 MoonBit 类型和集合，可脱离 Node 运行。标识符冲突优先，按旧版 UTF-16 字典序选取相邻标题。应用层继续生成原分组哈希。 |
| 兼容性 | [逻辑树与证据测试](../packages/moonbit-core/triage/protocol_wbtest.mbt)、[查重单元测试](../packages/moonbit-core/moon/duplicate_groups_wbtest.mbt)和[工作台集成测试](../tests/phase_13/protocol.test.mjs)在 CI 自动运行。 |

发布前另与 [rc.20](https://github.com/microscope0332-star/MetaScreen/tree/v0.9.0-rc.20) 做离线对照。508 份合成方案共 7,420 次比较，覆盖解析、问题、回答、锁定、旧版恢复和规则草稿。750 个合成库共 16,007 条题录、7,732 个候选组，另有单库 6,000 条的查重对照。双方的结果、分组顺序、编号与评分一致。这些数字来自本地对照，不计入 CI 测试数。
