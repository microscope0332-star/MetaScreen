import {useMemo,useState} from 'react';
import {Layers, RotateCcw, Download, ArrowLeft, ArrowUpRight, BookOpen, Plus, ChevronRight, Check, X, Search, ShieldCheck, CircleHelp, Monitor, Undo2} from 'lucide-react';
import ris from '../../../examples/screening-demo.ris?raw';
import reports from '../../../docs/design-results.json';
import {createDesignGate,poolTriage,screenDesign} from '../../../packages/moonbit-core/screening.generated.mjs';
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

function Audit({desktop}:{desktop:boolean}){
  const entries=Object.values(reports);
  const summary=(mode:'workbench'|'exercise')=>{
    const data=JSON.parse(poolTriage(JSON.stringify(entries.map(x=>x.matrix[mode]))));
    return <p key={mode}><b>{mode==='workbench'?'工作台离线规则':'练习区默认条件'}</b>　设计通过 {data.kept}，建议排除 {data.excluded}，复核 {data.pending}（{(100*data.pending/data.records).toFixed(2)}%）。
      最终纳入的 {data.positives} 条中，{data.positive_excluded} 条误排，{data.positive_kept} 条通过，{data.positive_pending} 条待复核。</p>;
  };
  return <details className="lab-report">
    <summary>查看公开评测 · SYNERGY+ 三项综述，4,738 条题录</summary>
    <p>下列结果来自固定的随机试验设计条件，独立于上方练习。3,230 条缺摘要。参考标签来自全文评审，复核不计为自动纳入。</p>
    {summary('workbench')}{summary('exercise')}
    <p>仅评估研究设计这一项，未测试在线模型。样本中未观察到误排，无法保证新数据的召回率。</p>
    {!desktop&&<a href="https://github.com/microscope0332-star/MetaScreen/blob/v0.9.0-rc.22/docs/PERFORMANCE.md">查看逐综述结果与复现方法 ↗</a>}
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
        {!desktop&&<a href="https://github.com/microscope0332-star/MetaScreen/releases/tag/v0.9.0-rc.22"><Monitor/>下载 Windows 版</a>}
        {!desktop&&<a href="./NOTICE.txt">开源许可</a>}
      </div>
    </div>
  </div>
}
