import {useMemo,useState} from 'react';
import {Layers, RotateCcw, Download, ArrowLeft, ArrowUpRight, BookOpen, Plus, ChevronRight, Check, X, Search, ShieldCheck, CircleHelp, Monitor, Undo2} from 'lucide-react';
import ris from '../../../examples/screening-demo.ris?raw';
import reports from '../../../docs/online-results.json';
import {createDesignGate,referenceMetrics,screenDesign} from '../../../packages/moonbit-core/screening.generated.mjs';
import './demo.css';

const names={KEEP:'初筛纳入',EXCLUDE_SUGGESTED:'建议排除',REVIEW_REQUIRED:'人工复核'};
type Status=keyof typeof names;
const states=Object.keys(names) as Status[];
const tags: Record<string,string>={randomized:'随机试验',retrospective:'回顾性队列',synthesis:'综述或荟萃分析',qualitative:'定性研究',case_report:'病例报告',unreported:'设计信息不足',conflict:'研究类型冲突',qualification:'存在限定条件',length_limit:'文本超限'};
type Cite={field:'title'|'abstract';start:number;end:number;quote:string};
type Result={status:Status;reason:string;evidence:Cite[]};
const samples=ris.trim().split(/^ER  -.*$/m).filter(s=>s.trim()).map(line=>({
  title:line.match(/^TI  - (.+)/m)![1],abstract:line.match(/^AB  - (.+)/m)?.[1]??''
}));
const icons={KEEP:Check,EXCLUDE_SUGGESTED:X,REVIEW_REQUIRED:CircleHelp};
function Badge({value}:{value:Status}) {
  const Icon=icons[value];
  return <span className={'lab-badge '+value}><Icon/>{names[value]}</span>;
}
function Evidence({text,cite}:{text:string;cite?:Cite}) {
  if(!cite||text.slice(cite.start,cite.end)!==cite.quote)return <>{text}</>;
  return <>{text.slice(0,cite.start)}<mark>{cite.quote}</mark>{text.slice(cite.end)}</>;
}

type Rate={estimate:number;upper:number;lower:number;numerator:number;denominator:number};
const pct=(n:number)=>(100*n).toFixed(2)+'%';
const rateText=(r?:Rate)=>r ? pct(r.estimate) : '无适用记录';
const topics={wound:'成人伤口护理',burn:'烧伤后创伤应激',ecm:'肿瘤免疫'};
function Audit({desktop}:{desktop:boolean}){
  const [topic,setTopic]=useState('all'),[scope,setScope]=useState('all');
  const sets=Object.entries(reports).filter(([key])=>key===topic||topic==='all').map(([,v])=>v);
  const rows=sets.map(x=>scope==='live'?x.validAPI:scope==='title'?x.titleOnly:x.all);
  const subtract=sets.map(x=>scope==='abstract'?x.titleOnly:[[0,0,0],[0,0,0]]);
  const data=JSON.parse(referenceMetrics(JSON.stringify(rows),JSON.stringify(subtract)));
  if(!data)return <p>评测数据不一致，无法显示。</p>;
  const c=data.counts;
  return <details className="lab-report">
    <summary>查看 DeepSeek 在线初筛实测 · SYNERGY+ 公开数据</summary>
    <p>以下是已完成的在线验证。每个主题采用原综述的完整标准，初筛仅看题名与可用摘要。切换下列选项只在本机重新汇总，不会发送请求。</p>
    <div className="lab-filters">
      <label>研究主题<select value={topic} onChange={e=>setTopic(e.target.value)}>
        <option value="all">全部综述</option>
        {Object.entries(topics).filter(([k])=>k in reports).map(([key,v])=><option value={key} key={key}>{v}</option>)}
      </select></label>
      <label>统计范围<select value={scope} onChange={e=>setScope(e.target.value)}>
        <option value="all">全部题录</option><option value="live">有效 API 回复</option>
        <option value="title">仅有题名</option><option value="abstract">有摘要</option>
      </select></label>
    </div>
    <div aria-live="polite">
      <p>共 {c.records} 条　·　初筛纳入 {c.kept}　·　建议排除 {c.excluded}　·　待复核 {c.pending}</p>
      <div className="lab-audit-rates">
        <div>人工复核率<b>{rateText(data.review)}</b></div>
        <div>参考纳入保留率<b>{rateText(data.retention)}</b></div>
        <div>自动纳入召回率<b>{rateText(data.automatic_recall)}</b></div>
      </div>
      {data.retention&&<p>参考纳入保留率包括初筛纳入和待复核。其 95% Wilson 区间为 {pct(data.retention.lower)} 至 {pct(data.retention.upper)}。自动纳入召回率仅计直接纳入。</p>}
    </div>
    {!desktop&&<a href="https://github.com/microscope0332-star/MetaScreen/blob/v0.9.0-rc.23/docs/PERFORMANCE.md">逐项结果与复现方法 ↗</a>}
  </details>;
}

export function Demo({desktop=false}:{desktop?:boolean}) {
  const [cohort,setCohort]=useState(false),[qual,setQual]=useState(false);
  const [extra,setExtra]=useState<typeof samples[number]|null>(null);
  const [selected,select]=useState(2),[editing,edit]=useState(false);
  const [manual,decide]=useState<Partial<Record<number,Status>>>({});
  const [message,notify]=useState('');
  const rows=useMemo(()=>{
    const gate=createDesignGate(cohort,qual);
    return (extra?[...samples,extra]:samples).map(paper=>({
      ...paper,result:JSON.parse(screenDesign(gate,paper.title,paper.abstract)) as Result
    }));
  },[extra,cohort,qual]);
  const current=rows[selected],r=current.result;
  const count=(s:Status)=>rows.filter((x,i)=>(manual[i]??x.result.status)===s).length;
  function reveal(){
    if(matchMedia('(max-width: 900px)').matches)
      requestAnimationFrame(()=>document.querySelector('.lab-detail')?.scrollIntoView({block:'start'}));
  }
  function reset(){
    setCohort(false);setQual(false);select(2);setExtra(null);decide({});edit(false);notify('已恢复六条示例和初始条件。');
  }
  function override(s?:Status){
    const next={...manual};
    if(s)next[selected]=s;else delete next[selected];
    decide(next);notify(s?'本条已改判，原机器判断仍保留。':'本条已恢复机器判断。');
  }
  function download(){
    const csv=[['编号','题名','机器初筛','依据','原句片段','人工决定','当前结果','允许回顾性队列','允许定性研究'],
      ...rows.map((x,i)=>[String(i+1),x.title,names[x.result.status],tags[x.result.reason],
      x.result.evidence.map(e=>e.quote).join(' | '),manual[i]?names[manual[i]!]: '未改判',
      names[manual[i]??x.result.status],cohort?'是':'否',qual?'是':'否'])];
    const escape=(v:string)=>'"'+(/^[\s\u0000-\u001f]*[=+\-@]/.test(v)?"'":"")+v.replaceAll('"','""')+'"';
    const href=URL.createObjectURL(new Blob(['\ufeff',csv.map(row=>row.map(escape).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));
    const a=document.createElement('a');a.href=href;a.download='MetaScreen-demo.csv';a.click();
    setTimeout(()=>URL.revokeObjectURL(href),15000);
  }
  return <div className="mslab">
    <div className="lab-top"><div>
      <b><Layers/>MetaScreen</b><span>文献初筛实验室</span>
      <span className="lab-safe"><ShieldCheck/>本机计算 · 免密钥</span>
      {desktop?<a href="#/overview"><ArrowLeft/>返回工作台</a>:<a href="https://github.com/microscope0332-star/MetaScreen" target="_blank" rel="noreferrer">GitHub <ArrowUpRight/></a>}
    </div></div>
    <div className="lab-body">
      <div className="lab-row lab-intro">
        <div><h1>运动与睡眠研究</h1>
          <p>用 6 条合成题录练习研究设计初筛。切换条件，看第 03 条的去留如何变化。</p></div>
        <div className="lab-row"><button onClick={reset}><RotateCcw/>重置</button>
          <button className="lab-dark" onClick={download}><Download/>导出 CSV</button></div>
      </div>
      <div className="lab-rules">
        <div><strong>允许的研究设计</strong><span className="lab-fixed"><Check/>随机试验</span>
          <label><input type="checkbox" checked={cohort} onChange={e=>{setCohort(e.target.checked);notify('机器判断已更新，人工决定保留。')}}/>回顾性队列</label>
          <label><input type="checkbox" checked={qual} onChange={e=>{setQual(e.target.checked);notify('机器判断已更新，人工决定保留。')}}/>定性研究</label>
        </div>
        <p>明确为综述或病例报告时建议排除。设计不明、相互冲突或带限定条件时，交给人工复核。</p>
      </div>
      <div className="lab-grid">
        <div className="lab-pane">
          <div className="lab-row lab-head"><strong>题录 <em>{rows.length}</em></strong><button className="lab-link" onClick={()=>{if(!editing)reveal();edit(!editing)}}>{editing?<X/>:<Plus/>}{editing?'取消试填':'试填一条'}</button></div>
          <div className="lab-count" aria-live="polite">{states.map(s=><span key={s} className={s}><b>{count(s)}</b>{names[s]}</span>)}</div>
          <div className="lab-list">{rows.map((x,i)=>
            <button key={i} aria-pressed={!editing&&selected===i} onClick={()=>{select(i);edit(false);notify('');reveal()}}>
              <span>0{i+1}</span><span><b>{x.title}</b><small>{manual[i]?'人工改判 · ':''}{tags[x.result.reason]}</small></span>
              <Badge value={manual[i]??x.result.status}/><ChevronRight/>
            </button>)}</div>
        </div>
        <div className="lab-pane lab-detail">
          {editing?<form autoComplete="off" onSubmit={e=>{
            e.preventDefault();const fd=new FormData(e.currentTarget);const title=String(fd.get('title')).trim();
            if(!title){notify('请填写题名。');return}
            setExtra({title,abstract:String(fd.get('abstract')).trim()});const next={...manual};delete next[6];decide(next);
            select(6);edit(false);notify('已在本机试算。再次试填将替换第 07 条。');
          }}>
            <h2>试填一条题录</h2><p>仅在本页内存中处理。请用虚构内容，勿填写个人信息。再次试填将替换上次试填记录。</p>
            <label>题名<input name="title" required maxLength={500} defaultValue={extra?.title??'Sleep quality in students: a case report'}/></label>
            <label>摘要（选填）<textarea name="abstract" maxLength={6000} rows={5} defaultValue={extra?.abstract}/></label>
            <button type="submit" className="lab-dark"><Search/>立即判断</button>
          </form>:<>
          <div className="lab-row lab-head"><strong><BookOpen/>原文依据 · 0{selected+1}</strong><Badge value={r.status}/></div>
          <h2 lang="en"><Evidence text={current.title} cite={r.evidence.find(x=>x.field==='title')}/></h2>
          <div className="lab-caption">摘要</div>
          <p className="lab-abstract" lang="en">{current.abstract?<Evidence text={current.abstract} cite={r.evidence.find(x=>x.field==='abstract')}/>:'暂无摘要，仅使用题名。'}</p>
          <div className={'lab-why '+r.status}>
            <strong>{tags[r.reason]}</strong>
            <p>{r.status==='KEEP'?'符合当前研究设计条件，进入下一步核查。':r.status==='EXCLUDE_SUGGESTED'?'该设计不在当前允许范围内，命中一项即可建议排除。':'现有证据无法可靠判定，请核对原文或查找全文。'}</p>
          </div>
          <div className="lab-row lab-manual"><strong>人工决定{manual[selected]?' · '+names[manual[selected]!]:''}</strong>
            {manual[selected]&&<button className="lab-link" onClick={()=>override()}><Undo2/>撤销</button>}</div>
          <div className="lab-actions">{states.map((s,i)=><button key={s} aria-pressed={manual[selected]===s} onClick={()=>override(s)}>{['纳入','排除','复核'][i]}</button>)}</div>
          </>}
          <div className="lab-message" role="status">{message}</div>
        </div>
      </div>
      <Audit desktop={desktop}/>
      <div className="lab-bottom"><div><strong>MoonBit 实时规则演示</strong>
        <p>只核对英文题名末尾或摘要开头明确声明的研究类型。练习使用独立规则，不调用模型，不写入项目。刷新后清空。</p></div>
        {!desktop&&<a href="https://github.com/microscope0332-star/MetaScreen/releases/tag/v0.9.0-rc.23"><Monitor/>下载 Windows 版</a>}
        {!desktop&&<a href="./NOTICE.txt">开源许可</a>}
      </div>
    </div>
  </div>
}
