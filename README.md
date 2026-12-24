# MetaScreen

**Windows 文献初筛工作台 · 0.9.0-rc.12 · 公开研究预览**

MetaScreen helps review teams screen titles and abstracts, inspect the cited sentences and export decisions. It stores project data locally. Model use is optional and may incur charges.

在同一项目中整理题录、锁定纳排标准、执行题名摘要初筛，按排除原因抽查结果。每次判断保留当时使用的标准版本、标签和可定位的证据。

> 默认流程是「模型建议排除即排除」，模型调用默认关闭。开启后，模型对任一独立条件给出结构有效、可定位到题名或摘要的排除建议，即进入排除分集。原句定位无法证明医学解释正确。请在正式使用前用有人工答案的样本核查误排，尤其是可能纳入的研究。

## 快速开始

1. 准备 Windows、PowerShell 7（`pwsh`）和 Node.js 24.18 或更高的 24.x 版本（含 npm）。
2. 从仓库的 Releases 获取文件名以 `-windows.zip` 结尾的预览包及其 `.sha256` 文件。用 `Get-FileHash` 核对 SHA-256 后解压到可写目录。Windows 如提示阻止脚本，请先核对来源和校验值。
3. 运行 `初始化.cmd`，首次安装依赖需要联网。运行 `启动.cmd`，浏览器打开 [本地工作台](http://127.0.0.1:47832)。关闭服务窗口即可停止。
4. 新建项目，导入标准和 RIS 题录，核对标签与逻辑后锁定版本。在「智能筛选」选择模型、调用预算和范围。模型接入见[操作手册](docs/USER_MANUAL.md)。

| 初筛结果 | 进入条件 | 下一步 |
| --- | --- | --- |
| 纳入 | 所有必要初筛条件均有支持，且无排除命中 | 全文复筛 |
| 排除 | 本地命中独立排除条件，或启用直接模式后模型给出有效排除 | 按原因抽查，可人工改判 |
| 人工复核 | 关键信息不全、无法适用规则或回复无效 | 优先复核或待全文核查 |

未成功完成的请求可能暂停或失败，需另行处理。初筛不删除原题录，不自动回写 NoteExpress。全文判断和最终纳入由研究团队完成。

## 从源码运行

GitHub 自动生成的源码包不含 Web 构建产物。请在仓库根目录用 PowerShell 执行以下命令。

```powershell
npm.cmd ci --ignore-scripts
npm.cmd run build
npm.cmd test
npm.cmd start
```

项目包括 React / TypeScript 前端、Node.js 服务、SQLite 存储、MoonBit 规则引擎和生成的 JavaScript 模块。修改 MoonBit 后，在可调用 `moon` 的环境运行 `npm.cmd run build:core`。公开测试使用合成题录和模拟模型，无需密钥。

[操作手册](docs/USER_MANUAL.md) · [已知限制](docs/LIMITATIONS.md) · [版本说明](docs/RELEASE_NOTES.md) · [安全与隐私](SECURITY.md) · [第三方声明](THIRD_PARTY_NOTICES.md)

版权归相应权利人所有。代码公开供查阅，尚未指定开源许可。详见 [LICENSE.txt](LICENSE.txt)。
