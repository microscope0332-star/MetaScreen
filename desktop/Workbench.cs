using System;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.Linq;
using System.Security.Cryptography;
using System.Text;
using System.Threading.Tasks;
using System.Windows.Forms;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;

internal sealed class Workbench : Form {
    readonly WebView2 browser=new WebView2 { Dock=DockStyle.Fill };
    readonly Label loading=new Label {Dock=DockStyle.Fill,Text="正在打开本地数据库…",TextAlign=ContentAlignment.MiddleCenter};
    readonly bool restart;
    readonly string keyFile=Path.Combine(Program.Home,"deepseek.dpapi");
    Process service;
    bool stopping,opening;
    string origin;
    readonly string session=Guid.NewGuid().ToString("N")+Guid.NewGuid().ToString("N");
    public Workbench(bool second) {
        restart=second;
        Text="MetaScreen  ·  文献初筛工作台";
        Icon=Icon.ExtractAssociatedIcon(Application.ExecutablePath);
        Font=new Font("Microsoft YaHei UI",9);
        StartPosition=FormStartPosition.CenterScreen;
        var area=Screen.PrimaryScreen.WorkingArea;
        float scale;
        using(var g=Graphics.FromHwnd(IntPtr.Zero))scale=g.DpiX/96f;
        ClientSize=new Size(Math.Min((int)(1400*scale),area.Width-40),Math.Min((int)(900*scale),area.Height-80));
        MinimumSize=new Size(860,560);
        if(area.Width<1350*scale || area.Height<840*scale)WindowState=FormWindowState.Maximized;
        var menu=new MenuStrip {BackColor=Color.White,Font=Font};
        menu.Items.Add("模型密钥",null,(s,e)=>ConfigureKey());
        menu.Items.Add("数据目录",null,(s,e)=>Process.Start("explorer.exe","\""+Program.Home+"\""));
        menu.Items.Add("重新加载",null,async (s,e)=>{
            if(browser.CoreWebView2==null || opening)return;
            if(loading.Visible)await OpenHome(browser.CoreWebView2);
            else browser.Reload();
        });
        menu.Items.Add("关于",null,(s,e)=>MessageBox.Show(this,"MetaScreen   0.9.0-rc.22   |   Windows x64\n\n本地文献初筛工作台 · 研究预览\n题名摘要初筛不替代全文复筛。模型可能误排，请抽查。\n\nApache-2.0 · 第三方许可与文档位于\n"+Program.Runtime,"关于 MetaScreen"));
        Controls.Add(browser);Controls.Add(loading);Controls.Add(menu);MainMenuStrip=menu;
        loading.BringToFront();
        Shown+=async (s,e)=>{try{await StartAsync();}catch(Exception ex){
            if(stopping)return;
            Program.Fail(ex,ex is WebView2RuntimeNotFoundException?
             "未检测到 Microsoft Edge WebView2 运行时。请从微软官网下载并安装 Evergreen Runtime (x64)。":
             "工作台启动失败。请检查数据目录权限、运行时和数据库状态。");Close();}};
        FormClosing+=(s,e)=>{stopping=true;};
        FormClosed+=(s,e)=>Shutdown();
    }
    void ConfigureKey(){
        using(var dialog=new Form {Text="DeepSeek 模型密钥",Font=Font,ClientSize=new Size(480,177),
          FormBorderStyle=FormBorderStyle.FixedDialog,StartPosition=FormStartPosition.CenterParent,MaximizeBox=false,MinimizeBox=false}){
            var field=new TextBox {Left=20,Top=67,Width=440,UseSystemPasswordChar=true,MaxLength=4096};
            var save=new Button {Text="保存",Top=118,Left=368,Width=92,Height=32,DialogResult=DialogResult.OK};
            var remove=new Button {Text="移除密钥",Top=118,Left=20,Width=106,Height=32,Enabled=File.Exists(keyFile),DialogResult=DialogResult.Retry};
            dialog.Controls.AddRange(new Control[]{new Label {Top=16,Left=20,Width=445,Height=50,Text=
                (File.Exists(keyFile)?"已配置。输入新密钥可替换。":"未配置。离线筛选无需密钥。")+"\n仅用当前 Windows 账户加密保存，重启后生效。"},field,remove,save});
            dialog.AcceptButton=save;
            var choice=dialog.ShowDialog(this);
            try{
                if(choice==DialogResult.OK){
                    string key=field.Text.Trim();
                    if(key.Length<8||key.Any(char.IsWhiteSpace)){MessageBox.Show(this,"请输入有效的密钥。");return;}
                    var bytes=Encoding.UTF8.GetBytes(key);
                    try{
                        var encrypted=ProtectedData.Protect(bytes,null,DataProtectionScope.CurrentUser);
                        var temp=keyFile+".new";
                        File.WriteAllBytes(temp,encrypted);
                        if(File.Exists(keyFile))File.Replace(temp,keyFile,null);else File.Move(temp,keyFile);
                    }finally{Array.Clear(bytes,0,bytes.Length);}
                }else if(choice==DialogResult.Retry && MessageBox.Show(this,"移除本机保存的模型密钥？","MetaScreen",MessageBoxButtons.YesNo)==DialogResult.Yes)File.Delete(keyFile);
                else return;
                MessageBox.Show(this,"更改已保存。请暂停筛选任务后关闭并重新打开 MetaScreen。");
            }catch{MessageBox.Show(this,"无法修改本地密钥，请检查目录权限。");}
            finally{field.Clear();}
        }
    }
    async Task StartAsync(){
        var info=new ProcessStartInfo(Path.Combine(Program.Runtime,"node.exe"),"apps/server/main.mjs"){
            WorkingDirectory=Program.Runtime,UseShellExecute=false,CreateNoWindow=true,
            RedirectStandardInput=true,RedirectStandardOutput=true,RedirectStandardError=true
        };
        var env=info.EnvironmentVariables;
        foreach(string k in env.Keys.Cast<string>().ToList())
            if(k.StartsWith("METASCREEN_",StringComparison.OrdinalIgnoreCase)||k.StartsWith("NODE_",StringComparison.OrdinalIgnoreCase))env.Remove(k);
        env["METASCREEN_DB"]=Path.Combine(Program.Home,"data","metascreen.sqlite");
        env["METASCREEN_RUN_DIR"]=Path.Combine(Program.Home,"workbench");
        env["METASCREEN_DESKTOP_SESSION"]=session;
        env["METASCREEN_WORKBENCH_PORT"]=Program.Test?"0":"47833";
        env["METASCREEN_NATIVE_DOCX"]="1";
        if(File.Exists(keyFile)){
            try {
                var b=ProtectedData.Unprotect(File.ReadAllBytes(keyFile),null,DataProtectionScope.CurrentUser);
                try{env["METASCREEN_DEEPSEEK_API_KEY"]=Encoding.UTF8.GetString(b);}finally{Array.Clear(b,0,b.Length);}
            } catch(CryptographicException){MessageBox.Show(this,"无法解密模型凭据，已切换至离线模式。可通过「模型密钥」重新配置。");}
        }
        service=Process.Start(info);
        env.Remove("METASCREEN_DEEPSEEK_API_KEY");
        service.BeginErrorReadLine();
        var line=service.StandardOutput.ReadLineAsync();
        if(await Task.WhenAny(line,Task.Delay(45000))!=line)throw new TimeoutException();
        Uri address;
        if(!Uri.TryCreate(await line,UriKind.Absolute,out address)||address.Scheme!="http"||address.Host!="127.0.0.1")throw new InvalidDataException("Service did not start");
        if(stopping)return;
        origin=address.GetLeftPart(UriPartial.Authority);
        if(!restart)CoreWebView2Environment.SetLoaderDllFolderPath(Program.Runtime);
        var engine=await CoreWebView2Environment.CreateAsync(null,Path.Combine(Program.Home,"browser"));
        await browser.EnsureCoreWebView2Async(engine);
        var core=browser.CoreWebView2;
        core.Settings.IsPasswordAutosaveEnabled=false;
        core.Settings.IsGeneralAutofillEnabled=false;
        core.Settings.IsWebMessageEnabled=false;
        core.Settings.AreHostObjectsAllowed=false;
        core.Settings.AreDevToolsEnabled=false;
        core.Settings.AreDefaultContextMenusEnabled=false;
        core.NewWindowRequested+=(s,e)=>e.Handled=true;
        core.PermissionRequested+=(s,e)=>e.State=CoreWebView2PermissionState.Deny;
        core.NavigationStarting+=(s,e)=>{if(!Local(e.Uri))e.Cancel=true;};
        core.AddWebResourceRequestedFilter("*",CoreWebView2WebResourceContext.All);
        core.WebResourceRequested+=(s,e)=>{
            if(Local(e.Request.Uri))e.Request.Headers.SetHeader("X-MetaScreen-Session",session);
            else e.Response=engine.CreateWebResourceResponse(null,403,"Blocked","");
        };
        await OpenHome(core);
        if(Program.Test && !stopping)await Exercise(core);
    }
    async Task OpenHome(CoreWebView2 core){
        opening=true;
        try{
            for(int attempt=0;attempt<2 && !stopping;attempt++){
                loading.Text=attempt==0?"正在打开工作台…":"正在重新加载工作台…";
                string url=origin+"/?build="+Uri.EscapeDataString(Build.Id);
                if(attempt>0)url+="&retry="+Guid.NewGuid().ToString("N");
                core.Navigate(url+(Program.ShowCriteria?"#/criteria":""));
                for(int n=0;n<80 && !stopping;n++){
                    await Task.Delay(150);
                    if(stopping)return;
                    string ready=await core.ExecuteScriptAsync(
                        "!!(document.querySelector('nav a') && document.querySelector('main h1') && "+
                        (Program.ShowCriteria?"document.querySelector('main form'))":
                        "(document.querySelector('#projects input') || document.querySelector('main [role=alert]')))"));
                    if(stopping)return;
                    if(ready=="true"){
                        loading.Visible=false;
                        Text="MetaScreen  ·  "+(Program.ShowCriteria?"纳排标准":"文献初筛工作台")+"  ·  "+Application.ProductVersion;
                        return;
                    }
                }
            }
            if(!stopping){
                loading.Text="未能显示工作台，请点击上方「重新加载」。如仍失败，请关闭窗口后重新打开。";
                if(Program.Test)throw new TimeoutException("Workspace did not render");
            }
        }catch(Exception){
            if(Program.Test)throw;
            if(!stopping)loading.Text="工作台加载失败，请点击上方「重新加载」。";
        }finally{opening=false;}
    }
    bool Local(string value){
        Uri u;
        return Uri.TryCreate(value,UriKind.Absolute,out u)&&u.Scheme=="http"&&u.GetLeftPart(UriPartial.Authority)==origin;
    }
    async Task Until(CoreWebView2 core,string expression){
        for(int n=0;n<150;n++){
            await Task.Delay(120);
            if(await core.ExecuteScriptAsync(expression)=="true")return;
        }
        throw new TimeoutException(expression);
    }
    async Task Exercise(CoreWebView2 core){
        await Until(core,@"['overview','criteria','library','screen','review','tags','statistics','demo','integrations','settings']
            .every(k=>document.querySelector('nav a[href=""#/'+k+'""]'))");
        // Separate scripted downloads by session. WebView2 blocks a second
        // automatic download without a user gesture.
        if(restart){
            await core.ExecuteScriptAsync("document.querySelector('nav a[href=\"#/demo\"]').click()");
            await Until(core,"document.querySelectorAll('.lab-list button').length===6 && !!document.querySelector('.lab-detail .EXCLUDE_SUGGESTED')");
            await core.ExecuteScriptAsync("document.querySelector('.lab-rules input').click()");
            await Until(core,"!!document.querySelector('.lab-detail .KEEP')");
            string practice=Path.Combine(Program.Home,"practice.csv");
            EventHandler<CoreWebView2DownloadStartingEventArgs> save=(s,e)=>{e.ResultFilePath=practice;e.Handled=true;};
            core.DownloadStarting+=save;
            try{
                await core.ExecuteScriptAsync("document.querySelector('.lab-intro .lab-dark').click()");
                for(int n=0;n<120 && !File.Exists(practice);n++)await Task.Delay(100);
                await Task.Delay(500);
                if(!File.Exists(practice)||!File.ReadAllText(practice).Contains("retrospective cohort"))
                    throw new InvalidDataException("Practice CSV export failed");
            }finally{core.DownloadStarting-=save;}
            await core.ExecuteScriptAsync("document.querySelector('.lab-top a').click()");
            await Until(core,"!!document.querySelector('#projects input')");
            Console.WriteLine("Offline demo, rule change and practice CSV verified");
        }
        if(!restart){
            await Until(core,"!!document.querySelector('#projects input')");
            using(var file=File.Create(Path.Combine(Program.Home,"welcome.png")))
                await core.CapturePreviewAsync(CoreWebView2CapturePreviewImageFormat.Png,file);
            await core.ExecuteScriptAsync(@"(()=>{const el=document.querySelector('#projects input');
                Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(el,'合成项目 · 睡眠与运动');
                el.dispatchEvent(new Event('input',{bubbles:true}));})()");
            await Until(core,"!document.querySelector('#projects form button').disabled");
            await core.ExecuteScriptAsync("document.querySelector('#projects form button').click()");
        }
        await Until(core,"document.querySelector('header select')?.innerText.includes('合成项目')");
        await core.ExecuteScriptAsync("document.querySelector('a[href=\"#/library\"]').click()");
        await Until(core,"document.querySelector('h1').textContent==='文献库' && document.body.innerText.includes('导入文献')");
        if(!restart){
            await core.ExecuteScriptAsync("Array.from(document.querySelectorAll('button')).find(b=>b.innerText.trim()==='导入文献').click()");
            await Until(core,"!!document.querySelector('input[type=file]')");
            await core.ExecuteScriptAsync(@"(()=>{const input=document.querySelector('input[type=file]');
                const dt=new DataTransfer();
                dt.items.add(new File(['TY  - JOUR\nTI  - Offline desktop test study\nAB  - Synthetic test record.\nER  - \n'],'example.ris'));
                input.files=dt.files;input.dispatchEvent(new Event('change',{bubbles:true}));})()");
            await Until(core,"Array.from(document.querySelectorAll('button')).some(b=>b.innerText.trim()==='开始导入'&&!b.disabled)");
            await core.ExecuteScriptAsync("Array.from(document.querySelectorAll('button')).find(b=>b.innerText.trim()==='开始导入').click()");
            await Until(core,"document.body.innerText.includes('成功导入 1 条')");
            string output=Path.Combine(Program.Home,"example.csv");
            core.DownloadStarting+=(s,e)=>{e.ResultFilePath=output;e.Handled=true;};
            await core.ExecuteScriptAsync("location.hash='#/statistics'");
            await Until(core,"!!document.querySelector('a[href$=\"/download/results\"]')");
            await core.ExecuteScriptAsync("document.querySelector('a[href$=\"/download/results\"]').click()");
            for(int n=0;n<120 && !File.Exists(output);n++)await Task.Delay(100);
            await Task.Delay(500);
            if(!File.ReadAllText(output).Contains("Offline desktop test study"))throw new InvalidDataException("CSV export failed");
            Console.WriteLine("RIS import and CSV export verified");
        } else await Until(core,"document.body.innerText.includes('Offline desktop test study')");
        Console.WriteLine(restart?"Restart verified":"Project creation verified");
        Close();
    }
    void Shutdown(){
        if(service==null)return;
        try{
            if(!service.HasExited){
                service.StandardInput.Close();
                if(!service.WaitForExit(12000))service.Kill();
            }
        }catch(InvalidOperationException){}finally{service.Dispose();}
    }
}
