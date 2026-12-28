# MetaScreen rc.20 构建与验收复现

桌面工作台用于系统综述的文献初筛。下面两条路径都使用合成数据或离线测试，无需模型密钥和个人文献库。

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
Pop-Location
```

编译器应显示 `v1.0.0-rc3+59b6157b9`。[示例](../packages/moonbit-core/moon/cmd/demo/main.mbt)要求样本量至少 10 人并排除综述。42 人且明确为队列研究时输出 `KEEP`，只有人数时为 `REVIEW_REQUIRED`，明确仅有 8 人时为 `EXCLUDE_SUGGESTED`。示例直接使用结构化观察值，实际研究仍需核对证据。

执行 `./scripts/check-engine.ps1 -Registry` 会从 [Mooncakes](https://mooncakes.io/docs/microscope0332-star/metascreen) 安装清单指定的版本，在新的消费项目里核对 JS、Wasm GC 和 Wasm 的三项输出。去掉 `-Registry` 可测试本地打包内容。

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

- [公开提交历史](https://github.com/microscope0332-star/MetaScreen/commits/main/)与 [CI 运行记录](https://github.com/microscope0332-star/MetaScreen/actions/workflows/ci.yml) 可按提交号对照。两端校验编译器与标准库的 SHA-256。Linux 运行原生库和示例，Windows 重建三个 JS 模块并核对产物，另测独立库两种 Wasm 后端。
- [规则引擎](../packages/moonbit-core/moon)负责协议编译、三值判定、证据与理由，[初筛模块](../packages/moonbit-core/triage)处理初筛判定。按[源码统计脚本](../scripts/measure-core.mjs)的去空白字节口径，MoonBit 占筛选核心 308,620 / 478,366（64.52%），含基础设施的后端占比为 52.01%。GitHub 语言栏按全仓库另计。
- 三个模块在 JS 调试与发布模式下各运行同一组 25 项测试。独立库的 15 项包含在这 25 项内。[JSON 接口回归](../packages/moonbit-core/moon/bridge_wbtest.mbt)验证证据归属、引文和阈值。应用层另有 40 项测试。线上模型表现不在这组测试范围内。
- 使用 [Phase 11 同一公开样本与复现步骤](PHASE_11.md) 重跑 849 条研究设计规则，摘要值仍为 `676bac51ced57a64356ff61a2a08b62d4608d463b9b59c84a393ca7be212d851`。6 条参考纳入均转复核，843 条参考排除中建议排除 28 条、复核 815 条。这只能验证该规则在本次升级前后的结果一致性。
- 仓库与独立包均采用 [Apache-2.0](../LICENSE.txt)。桌面版随附第三方许可，分发时需保留。开发过程使用 AI 辅助编写代码、测试和技术说明。
