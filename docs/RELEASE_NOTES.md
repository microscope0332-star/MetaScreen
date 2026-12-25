# MetaScreen 0.9.0-rc.18 · Windows 桌面预览

**[下载 Windows x64 EXE](https://github.com/microscope0332-star/MetaScreen/releases/download/v0.9.0-rc.18/MetaScreen-0.9.0-rc.18-win-x64.exe)**　·　[SHA-256](https://github.com/microscope0332-star/MetaScreen/releases/download/v0.9.0-rc.18/MetaScreen-0.9.0-rc.18-win-x64.exe.sha256)　·　[操作手册](https://github.com/microscope0332-star/MetaScreen/blob/v0.9.0-rc.18/docs/USER_MANUAL.md)

**新建在线任务默认上限为 18,000 次调用、30,000,000 tokens。** 小样本可切换到 10 次、60,000 tokens。旧任务保留原预算，可在续跑前点「填入大批量预算」。

本机默认累计上限保留 6,000,000 tokens。余额不足时显示差额，用户勾选并确认后才会提高。提高后的上限跨项目共享，重启后仍然生效。请核对实际费用。[查看大批量操作截图和计算示例](https://github.com/microscope0332-star/MetaScreen/blob/v0.9.0-rc.18/docs/USER_MANUAL.md#large-budget)

使用 6,000 条合成题录、每次 4,000 tokens 的模拟 API 完成连续测试，全部处理完成，无暂停和失败。真实任务仍受用量、并行任务与服务商余额等因素影响。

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

![MetaScreen 文献库合成示例](https://raw.githubusercontent.com/microscope0332-star/MetaScreen/v0.9.0-rc.18/docs/images/library.png)
