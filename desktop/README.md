# Windows x64 桌面版构建

从 Git 克隆的仓库根目录构建。使用 Windows x64、Git、Python 3.11 或更高版本、.NET Framework 4.8 的 64 位 C# 编译器和官方 Node.js 24.18.0 x64。脚本校验 node.exe、Node.js 许可及 WebView2 SDK 包的固定 SHA-256。构建机需能访问 npm、NuGet 和 GitHub。首次运行客户端还需微软 WebView2 Runtime。

```powershell
npm.cmd ci --ignore-scripts
npm.cmd run build:desktop
npm.cmd test
```

生成的 EXE 与校验文件位于 `dist`。程序内嵌压缩包，首次使用时展开到当前账户的版本目录。项目库与版本目录分开保存。桌面窗口只向自己启动的本机服务附加随机会话标识，退出窗口时关闭控制管道。

## 自测

在可执行文件后加 `--self-test` 参数启动。自测使用临时目录和合成题录，在 WebView2 内检查导航、创建项目、导入 RIS、导出 CSV，随后关闭窗口与本地服务。重启后检查离线练习、切换研究设计、导出练习 CSV，并确认原项目和题录仍在。不会打开用户主库。重定向标准输出即可看到自测目录，检查界面截图和导出结果。退出码 0 表示通过。

构建脚本使用已跟踪的运行文件和单独安装的生产依赖。发布前还应检查打包清单、第三方声明、签名状态、下载后的完整性以及无密钥运行情况。
