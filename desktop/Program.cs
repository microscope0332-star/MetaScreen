using System;
using System.IO;
using System.IO.Compression;
using System.Drawing;
using System.Linq;
using System.Reflection;
using System.Threading;
using System.Threading.Tasks;
using System.Windows.Forms;
using System.Runtime.CompilerServices;
using System.Runtime.InteropServices;

[assembly:AssemblyTitle("MetaScreen")]
[assembly:AssemblyProduct("MetaScreen")]
[assembly:AssemblyDescription("MetaScreen 文献初筛工作台")]
[assembly:AssemblyVersion("0.9.0.18")]
[assembly:AssemblyInformationalVersion("0.9.0-rc.18")]

internal static class Program {
    internal static string Home, Runtime;
    internal static bool Test,ShowCriteria;
    [DllImport("user32.dll")] static extern bool SetProcessDPIAware();
    [DllImport("kernel32.dll")] static extern bool SetDllDirectory(string path);
    [STAThread] public static int Main(string[] args) {
        ShowCriteria = args.Length == 1 && args[0] == "--criteria";
        Test = args.Length == 1 && args[0] == "--self-test";
        SetProcessDPIAware();
        SetDllDirectory("");
        Application.EnableVisualStyles();
        Application.SetCompatibleTextRenderingDefault(false);
        Home = Test ? Path.Combine(Path.GetTempPath(),"MetaScreen 预览 "+Guid.NewGuid().ToString("N"))
                    : Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"MetaScreen");
        Runtime = Path.Combine(Home,"runtime",Build.Id);
        bool first;
        using(var gate = new Mutex(true,Test?Guid.NewGuid().ToString() : @"Local\MetaScreen.Workbench",out first)) {
            if(!first) { MessageBox.Show("MetaScreen 已在运行。请切换到现有窗口。","MetaScreen");return 0; }
            try {
                Directory.CreateDirectory(Home);
                if(Test) Console.WriteLine("Test folder: "+Home);
                if(!Directory.Exists(Runtime)) {
                    using(var splash=new Form {Text="MetaScreen", StartPosition=FormStartPosition.CenterScreen,
                        ClientSize=new Size(430,106),FormBorderStyle=FormBorderStyle.FixedDialog,
                        MaximizeBox=false,MinimizeBox=false,ControlBox=false,BackColor=Color.White}) {
                        splash.Controls.Add(new Label {Text="MetaScreen    正在准备本地工作台…",Font=new Font("Microsoft YaHei UI",12),
                          ForeColor=Color.FromArgb(15,93,88),Left=26,Top=22,Width=390,Height=32});
                        splash.Controls.Add(new ProgressBar {Left=28,Top=68,Width=374,Height=6,Style=ProgressBarStyle.Marquee});
                        var unpack=Task.Run((Action)Extract);
                        splash.Shown+=async (s,e)=>{try{await unpack;}catch{}splash.Close();};
                        Application.Run(splash);
                        unpack.GetAwaiter().GetResult();
                    }
                }
                AppDomain.CurrentDomain.AssemblyResolve+=(s,e)=>{
                    var n=new AssemblyName(e.Name).Name;
                    if(n!="Microsoft.Web.WebView2.Core" && n!="Microsoft.Web.WebView2.WinForms")return null;
                    return Assembly.LoadFrom(Path.Combine(Runtime,n+".dll"));
                };
                RunWindow(false);
                if(Test && Environment.ExitCode==0) RunWindow(true);
                if(Test && Environment.ExitCode==0) Console.WriteLine("PASS: native WebView2, offline workspace, new project, restart, persistence");
            } catch(Exception ex) {
                Fail(ex,"无法启动桌面版。请检查本地存储空间、写入权限和 WebView2 运行时。");
            }
            return Environment.ExitCode;
        }
    }
    internal static void Fail(Exception e,string message) {
        Environment.ExitCode=1;
        if(Test) Console.Error.WriteLine(e);
        else MessageBox.Show(message+"\n\n"+e.GetType().Name+"  ·  0x"+e.HResult.ToString("X8"),"MetaScreen",MessageBoxButtons.OK,MessageBoxIcon.Error);
    }
    [MethodImpl(MethodImplOptions.NoInlining)]
    static void RunWindow(bool restart) {
        using(var window=new Workbench(restart)) Application.Run(window);
    }
    static void Extract() {
        var staging=Runtime+"-"+Guid.NewGuid().ToString("N");
        Directory.CreateDirectory(staging);
        using(var stream=Assembly.GetExecutingAssembly().GetManifestResourceStream("bundle"))
        using(var zip=new ZipArchive(stream,ZipArchiveMode.Read)) {
            foreach(var entry in zip.Entries){
                var dest=Path.GetFullPath(Path.Combine(staging,entry.FullName));
                if(!dest.StartsWith(staging+Path.DirectorySeparatorChar,StringComparison.OrdinalIgnoreCase))
                    throw new InvalidDataException();
                Directory.CreateDirectory(Path.GetDirectoryName(dest));
                entry.ExtractToFile(dest);
            }
        }
        Directory.Move(staging,Runtime);
    }
}
