# MetaScreen 0.9.0-rc.23 · Windows 桌面预览

**[下载 Windows x64 EXE](https://github.com/microscope0332-star/MetaScreen/releases/download/v0.9.0-rc.23/MetaScreen-0.9.0-rc.23-win-x64.exe)**　·　[SHA-256](https://github.com/microscope0332-star/MetaScreen/releases/download/v0.9.0-rc.23/MetaScreen-0.9.0-rc.23-win-x64.exe.sha256)　·　[操作手册](https://github.com/microscope0332-star/MetaScreen/blob/v0.9.0-rc.23/docs/USER_MANUAL.md)

**[打开在线实验室](https://microscope0332-star.github.io/MetaScreen/)**。桌面版打开「离线演示」即可用六条合成题录练习，不需要密钥或新建项目。切换研究设计、核对高亮原句、人工改判、试填和导出 CSV 均在本机完成。练习与正式项目隔离，沿用原项目的规则、设置及预算。

本版按真实在线流程统计已出结果、有效 API 回复覆盖、整批人工复核率与在线子集复核率。新增「排除抽查 · 有摘要但仅引用题名」。当题名没有写明研究条件时，请核查摘要，防止误排。

[公开在线评测与复现步骤](https://github.com/microscope0332-star/MetaScreen/blob/v0.9.0-rc.23/docs/PERFORMANCE.md)使用三项综述各自的标准。可查看整批和不同研究主题的复核率及参考纳入保留率。0.4.0 独立库提供逐条版本对照及分层统计。

开发者可用 `moon add microscope0332-star/metascreen@0.4.0` 安装独立规则库。桌面用户无需单独安装。详见 [API 示例](https://github.com/microscope0332-star/MetaScreen/blob/v0.9.0-rc.23/packages/moonbit-core/moon/README.mbt.md) 和 [公开题录回归对照](https://github.com/microscope0332-star/MetaScreen/blob/v0.9.0-rc.23/docs/PHASE_11.md)。

[图文使用教程](https://github.com/microscope0332-star/MetaScreen/blob/main/docs/USER_MANUAL.md) · [六条合成题录](https://github.com/microscope0332-star/MetaScreen/blob/main/examples/screening-demo.ris)

旧版请先退出，再用本版 EXE 替换旧文件。原桌面版项目和设置会保留，无需清空数据目录。启动时会检查界面是否实际显示，加载失败时自动重试。

首次使用只需下载上面的 EXE。双击打开图形工作台，输入项目名称即可开始。GitHub 自动生成的 Source code 压缩包供开发者使用。

- 内置 Web 前端、Node.js 运行时和 MoonBit 规则引擎。首次打开在当前用户目录展开组件，无需执行命令或手动打开浏览器。
- NoteExpress 增加跨页全选。支持全库或指定分组，显示批次进度，可在当前批次后停止，重新导入时核对重复和变化。
- 本地解析按标题与列表生成逻辑树。待确认问题默认显示原文，分组与纳排方向选择会更新规则。旧版默认空规则草稿会另存为新版本，沿用可匹配的答复，集中提示与原文有冲突的选择。历史版本、已锁定版本和手动编辑的条件不会被覆盖。
- 高级设置可新增空白条件并选择来源。没有必需条件时会提示原因。锁定可批量启用建议标签，保留手动停用项。
- 使用模型直接初筛时，相关问题的答复将随适用条件发送。在线模型仍需用户授权。
- 桌面版使用独立的 DOCX 读取组件，无需安装 Office 或 PowerShell 7。
- 已测试创建项目、RIS 导入、CSV 导出、退出重启、题录持久化和 DOCX 读取。

**使用前请注意**　需要 .NET Framework 4.8 和 [Microsoft WebView2 Runtime](https://developer.microsoft.com/microsoft-edge/webview2/)。此预览版本未做代码签名。旧 ZIP 工作目录不会自动迁移，请保留原库和备份。直接模式可能误排，应抽查自动排除的研究。

![MetaScreen 文献库合成示例](https://raw.githubusercontent.com/microscope0332-star/MetaScreen/v0.9.0-rc.23/docs/images/library.png)
