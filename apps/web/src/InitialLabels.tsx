export type InitialLabel = { key: string; enabled: boolean; label: string };
export function InitialLabels({ items, update }: {items?: InitialLabel[]; update: (items: InitialLabel[])=>void}) {
  if(!items?.length) return null;
  const set=(key:string,change:Partial<InitialLabel>)=>update(items.map(x=>x.key===key?{...x,...change}:x));
  return <fieldset>
    <legend>本条标准的初筛标签</legend>
    <p>勾选后允许按该类型建议排除。取消勾选会停止该项自动排除，不会将记录直接判为纳入。若协议允许回顾性队列，须同时核对研究设计条件，不能锁定为仅随机试验。</p>
    {items.map(x=><div className="bar" key={x.key}>
      <label><input type="checkbox" checked={x.enabled} onChange={e=>set(x.key,{enabled:e.target.checked})}/>
        {x.key==='retrospective'?'排除回顾性研究':'启用'}</label>
      <input aria-label={'初筛标签 '+x.key} value={x.label} maxLength={160} onChange={e=>set(x.key,{label:e.target.value})}/>
    </div>)}
  </fieldset>;
}

