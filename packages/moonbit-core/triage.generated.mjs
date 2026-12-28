function $oob() {
  throw new Error("Index out of bounds");
}
class $PanicError extends Error {}
function $panic(message) {
  throw new $PanicError(message);
}
function _M0TPB13StringBuilder(param0) {
  this.val = param0;
}
var _M0FPB12random__seed = () => {
  const cryptoObj = globalThis.crypto;
  if (cryptoObj != null && typeof cryptoObj.getRandomValues === "function") {
    try {
      const array = new Uint32Array(1);
      cryptoObj.getRandomValues(array);
      return array[0] | 0; // Convert to signed 32
    } catch (_) {
      // The host refuses Web Crypto here, e.g. Workers at module load
    }
  }
  return Math.floor(Math.random() * 0x100000000) | 0; // Fallback to Math.random
};
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
var _M0FPB19int__to__string__js = (x, radix) => {
  return x.toString(radix);
};
function $make_array_len_and_init(a, b) {
  const arr = new Array(a);
  arr.fill(b);
  return arr;
}
function _M0TPB9ArrayViewGRP210metascreen6triage4VoteE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB9ArrayViewGRP210metascreen6triage4WireE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB3MapGsRP210metascreen6triage4WireE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB5EntryGsRP210metascreen6triage4WireE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0DTPC16option6OptionGRP210metascreen6triage4WireE4None() {}
_M0DTPC16option6OptionGRP210metascreen6triage4WireE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGRP210metascreen6triage4WireE4None__ = new _M0DTPC16option6OptionGRP210metascreen6triage4WireE4None();
function _M0DTPC16option6OptionGRP210metascreen6triage4WireE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGRP210metascreen6triage4WireE4Some.prototype.$tag = 1;
function _M0TPB9ArrayViewGsE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPC13set3SetGsE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPC13set5EntryGsE(param0, param1, param2, param3, param4) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
}
var _M0FP210metascreen6triage4text = x=>x;
var _M0FP210metascreen6triage3num = x=>x;
var _M0FP210metascreen6triage4flag = x=>x;
var _M0FP210metascreen6triage7missing = ()=>undefined;
var _M0FP210metascreen6triage5empty = ()=>null;
var _M0FP210metascreen6triage7pattern = (s,f)=>new RegExp(s,f);
var _M0FP210metascreen6triage16compile__pattern = (s,f)=>new RegExp(s,f);
var _M0MP210metascreen6triage4Wire13pattern__test = (r,s)=>r.test(s);
var _M0MP210metascreen6triage4Wire5field = (x,k)=>x[k];
var _M0MP210metascreen6triage4Wire4item = (x,k)=>x[k];
var _M0MP210metascreen6triage4Wire9at__index = (x,k)=>x[k];
var _M0MP210metascreen6triage4Wire6assign = (x,k,v)=>{x[k]=v};
var _M0MP210metascreen6triage4Wire5truth = x=>!!x;
var _M0MP210metascreen6triage4Wire6absent = x=>x==null;
var _M0MP210metascreen6triage4Wire16undefined__value = x=>x===undefined;
var _M0MP210metascreen6triage4Wire4same = (x,y)=>x===y;
var _M0MP210metascreen6triage4Wire10as__number = x=>+x;
var _M0MP210metascreen6triage4Wire4plus = (x,y)=>x+y;
var _M0MP210metascreen6triage4Wire5minus = (x,y)=>x-y;
var _M0MP210metascreen6triage4Wire11divided__by = (x,y)=>x/y;
var _M0MP210metascreen6triage4Wire2lt = (x,y)=>x<y;
var _M0MP210metascreen6triage4Wire2gt = (x,y)=>x>y;
var _M0MP210metascreen6triage4Wire3lte = (x,y)=>x<=y;
var _M0MP210metascreen6triage4Wire3gte = (x,y)=>x>=y;
var _M0MP210metascreen6triage4Wire5items = xs=>Array.from(xs);
var _M0FP210metascreen6triage4list = xs=>xs;
var _M0FP210metascreen6triage11new__object = ()=>({});
var _M0MP210metascreen6triage4Wire5merge = (a,b)=>({...a,...b});
var _M0MP210metascreen6triage4Wire6append = (xs,x)=>xs.push(x);
var _M0MP210metascreen6triage4Wire6concat = (x,y)=>x.concat(y);
var _M0MP210metascreen6triage4Wire7entries = x=>x.entries();
var _M0MP210metascreen6triage4Wire8includes = (s,v)=>s.includes(v);
var _M0MP210metascreen6triage4Wire9set__item = (m,k,v)=>m.set(k,v);
var _M0MP210metascreen6triage4Wire9add__item = (s,x)=>s.add(x);
var _M0MP210metascreen6triage4Wire3has = (s,x)=>s.has(x);
var _M0MP210metascreen6triage4Wire6lookup = (s,x)=>s.get(x);
var _M0FP210metascreen6triage8new__set = xs=>new Set(xs);
var _M0FP210metascreen6triage8new__map = ()=>new Map();
var _M0FP210metascreen6triage4keys = x=>Object.keys(x);
var _M0FP210metascreen6triage7entries = x=>Object.entries(x);
var _M0FP210metascreen6triage13from__entries = x=>Object.fromEntries(x);
var _M0FP210metascreen6triage7js__max = x=>Math.max(...x);
var _M0FP210metascreen6triage7js__min = x=>Math.min(...x);
var _M0FP210metascreen6triage3abs = x=>Math.abs(x);
var _M0FP210metascreen6triage13safe__integer = x=>Number.isSafeInteger(x);
var _M0FP210metascreen6triage7integer = x=>Number.isInteger(x);
var _M0FP210metascreen6triage9is__array = x=>Array.isArray(x);
var _M0MP210metascreen6triage4Wire8sort__by = (xs,cmp)=>xs.sort(cmp);
var _M0MP210metascreen6triage4Wire5lower = s=>s.toLowerCase();
var _M0MP210metascreen6triage4Wire5upper = s=>s.toUpperCase();
var _M0MP210metascreen6triage4Wire4trim = s=>s.trim();
var _M0MP210metascreen6triage4Wire11trim__start = s=>s.trimStart();
var _M0MP210metascreen6triage4Wire5slice = (s,i,j)=>s.slice(i,j);
var _M0MP210metascreen6triage4Wire5split = (s,k)=>s.split(k);
var _M0MP210metascreen6triage4Wire4join = (xs,k)=>xs.join(k);
var _M0MP210metascreen6triage4Wire11match__text = (s,r)=>s.match(r);
var _M0MP210metascreen6triage4Wire10match__all = (s,r)=>s.matchAll(r);
var _M0MP210metascreen6triage4Wire4exec = (r,s)=>r.exec(s);
var _M0MP210metascreen6triage4Wire6search = (s,r)=>s.search(r);
var _M0MP210metascreen6triage4Wire7replace = (s,r,v)=>s.replace(r,v);
var _M0MP210metascreen6triage4Wire7rewrite = (s,r,f)=>s.replace(r,f);
var _M0MP210metascreen6triage4Wire9index__of = (s,x)=>s.indexOf(x);
var _M0MP210metascreen6triage4Wire2at = (s,i)=>s.at(i);
var _M0MP210metascreen6triage4Wire10ends__with = (s,x)=>s.endsWith(x);
var _M0MP210metascreen6triage4Wire12starts__with = (s,x)=>s.startsWith(x);
function _M0TPB8MutLocalGRP210metascreen6triage4WireE(param0) {
  this.val = param0;
}
var _M0MP210metascreen6triage4Wire9sentences = (host,x,y)=>host.sentences(x);
var _M0MP210metascreen6triage4Wire18assemble__abstract = (host,x,y)=>host.assembleAbstract(x);
var _M0MP210metascreen6triage4Wire20is__comparison__rule = (host,x,y)=>host.isComparisonRule(x);
var _M0MP210metascreen6triage4Wire15exclusion__kind = (host,x,y)=>host.exclusionKind(x);
var _M0MP210metascreen6triage4Wire22independent__exclusion = (host,x,y)=>host.independentExclusion(x);
var _M0MP210metascreen6triage4Wire18population__design = (host,x,y)=>host.populationDesign(x);
var _M0MP210metascreen6triage4Wire15procedure__rule = (host,x,y)=>host.procedureRule(x);
var _M0MP210metascreen6triage4Wire14initial__panel = (host,x,y)=>host.initialPanel(x);
var _M0MP210metascreen6triage4Wire13source__lines = (host,x,y)=>host.sourceLines(x);
var _M0MP210metascreen6triage4Wire13role__enabled = (host,x,y)=>host.roleEnabled(x,y);
function _M0TPB8MutLocalGWRP210metascreen6triage4WireRP210metascreen6triage4WireERP210metascreen6triage4WireE(param0) {
  this.val = param0;
}
var _M0MP210metascreen6triage4Wire4kind = (value) => typeof value;
var _M0FP210metascreen6triage6freeze = (value) => Object.freeze(value);
var _M0MP210metascreen6triage4Wire12append__many = (arr,items) => arr.push(...items);
var _M0FP210metascreen6triage8has__own = (obj,key) => Object.hasOwn(obj,key);
var _M0FP210metascreen6triage9stringify = (value) => JSON.stringify(value);
function _M0DTP210metascreen6triage4Vote8Supports(param0) {
  this._0 = param0;
}
_M0DTP210metascreen6triage4Vote8Supports.prototype.$tag = 0;
function _M0DTP210metascreen6triage4Vote7Against(param0) {
  this._0 = param0;
}
_M0DTP210metascreen6triage4Vote7Against.prototype.$tag = 1;
function _M0DTP210metascreen6triage4Vote7Unknown() {}
_M0DTP210metascreen6triage4Vote7Unknown.prototype.$tag = 2;
var _M0DTP210metascreen6triage4Vote7Unknown__ = new _M0DTP210metascreen6triage4Vote7Unknown();
var _M0MP210metascreen6triage4Wire7as__int = n => n;
var _M0MP210metascreen6triage4Wire10as__string = s => s;
var _M0FP210metascreen6triage13apply__fields = (a,b) => Object.assign(a,b);
var _M0FP210metascreen6triage10index__map = (pairs) => new Map(pairs);
var _M0FP210metascreen6triage22doc__structured__clone = (value) => structuredClone(value);
var _M0FP210metascreen6triage11doc__string = (value) => String(value);
var _M0FP210metascreen6triage16doc__remove__key = (obj,key) => delete obj[key];
var _M0FP210metascreen6triage18doc__without__flag = (value) => (({ambiguityFlags,...rest})=>rest)(value);
var _M0FP210metascreen6triage13reject__input = (message) => {throw Error(message)};
var _M0MP210metascreen6triage4Wire15invoke__if__set = (fn,x) => fn===undefined?false:fn(x);
var _M0MP210metascreen6triage4Wire6splice = (a,offset,size) => a.splice(offset,size);
var _M0MP210metascreen6triage4Wire6values = (items) => items.values();
var _M0MP210metascreen6triage4Wire4flat = (xs) => xs.flat();
var _M0MP210metascreen6triage4Wire9normalize = (value,form) => value.normalize(form);
var _M0MP210metascreen6triage4Wire15last__index__of = (str,token) => str.lastIndexOf(token);
var _M0MP210metascreen6triage4Wire12replace__all = (str,target,replacement) => str.replaceAll(target,replacement);
var _M0MP210metascreen6triage4Wire6digest = (services,value) => services.digest(value);
var _M0MP210metascreen6triage4Wire11valid__rule = (services,value) => services.validRule(value);
var _M0MP210metascreen6triage4Wire9valid__ir = (services,value) => services.validIR(value);
var _M0MP210metascreen6triage4Wire6delete = (m,k)=>m.delete(k);
function _M0TPB9ArrayViewGUsRP210metascreen6triage4WireEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP210metascreen6triage10GateSource(param0, param1, param2, param3, param4) {
  this.rules = param0;
  this.tags = param1;
  this.questions = param2;
  this.deferred = param3;
  this.legacy = param4;
}
var _M0FP210metascreen6triage12encode__json = x=>JSON.stringify(x);
function _M0TP210metascreen6triage4Leaf(param0, param1) {
  this.rule = param0;
  this.tag = param1;
}
function _M0TPB5ArrayGsE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB8MutLocalGbE(param0) {
  this.val = param0;
}
function _M0TPB5ArrayGRP210metascreen6triage4LeafE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
var _M0MP210metascreen6triage4Wire13plain__record = x => x !== null && typeof x === "object" && !Array.isArray(x);
var _M0MP210metascreen6triage4Wire4owns = (x,k) => Object.hasOwn(x,k);
function _M0TP210metascreen6triage10Assessment(param0, param1, param2) {
  this.findings = param0;
  this.rejected = param1;
  this.checks = param2;
}
function _M0TP210metascreen6triage15EvidenceRequest(param0, param1, param2) {
  this.ports = param0;
  this.study = param1;
  this.plan = param2;
}
var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
var _M0FP210metascreen6triage15clinical__areas = _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("transplant"), _M0FP210metascreen6triage7pattern("\\b(?:HSCT|HCT|BMT|stem[- ]cell (?:transplant\\w*|graft)|bone marrow transplant\\w*|hematopoietic transplant\\w*|haematopoietic transplant\\w*|cord blood transplant\\w*|GVHD|graft.versus.host|busulfan|total body irradiation)\\b|造血干细胞移植|骨髓移植|脐血移植|移植物抗宿主", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("oncology"), _M0FP210metascreen6triage7pattern("\\b(?:cancer|carcinoma|sarcoma|melanoma|lymphoma|leuk[ae]+mia|myeloma|neoplasm|malignancy|NSCLC|SCLC|tumou?r|oncology)\\b|癌|恶性肿瘤|淋巴瘤|白血病", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("cardiac"), _M0FP210metascreen6triage7pattern("\\b(?:heart failure|heart disease|myocardial infarction|cardiac surgery|coronary (?:artery disease|bypass|revasculari[sz]ation)|atrial fibrillation|angina pectoris|cardiomyopathy|CABG|cardiovascular disease)\\b|心衰|心力衰竭|冠心病|心肌梗死|心脏手术|房颤", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("lung"), _M0FP210metascreen6triage7pattern("\\b(?:asthma|COPD|chronic obstructive pulmonary disease|bronchiectasis|cystic fibrosis|pulmonary fibrosis)\\b|哮喘|慢性阻塞性肺|慢阻肺", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("endocrine"), _M0FP210metascreen6triage7pattern("\\b(?:type [12I]+ (?:diabetes|DM)|diabetes mellitus|diabetic patients|diabetes|T2DM|T1DM|diabetic nephropathy)\\b|糖尿病", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("eye"), _M0FP210metascreen6triage7pattern("\\b(?:cataracts?|cataract surgery|glaucoma|macular degeneration|myopia|retinal detachment|dry eye disease|ocular hypertension|corneal transplantation)\\b|白内障|青光眼|近视|黄斑变性|眼科手术", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("renal"), _M0FP210metascreen6triage7pattern("\\b(?:renal failure|kidney failure|renal transplantation|kidney transplantation|chronic kidney disease|end.stage renal disease|h[ae]+modialysis|peritoneal dialysis|CKD|ESRD)\\b|肾衰竭|肾移植|慢性肾病|血液透析", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("oral"), _M0FP210metascreen6triage7pattern("\\b(?:periodontitis|dental caries|dental implants?|gingivitis|third molar (?:removal|extraction|surgery)|root canal treatment|orthodontic treatment)\\b|牙周炎|龋齿|种植牙|正畸", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("orthopedic"), _M0FP210metascreen6triage7pattern("\\b(?:(?:hip|knee|shoulder) (?:osteoarthritis|surgery|arthroplasty|replacement|fracture)|osteoarthritis|orthop[ae]+dic surgery|anterior cruciate ligament reconstruction|lumbar spinal stenosis|spinal fusion|arthroscopic surgery)\\b|骨关节炎|关节置换|髋部骨折|脊柱融合", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("neurologic"), _M0FP210metascreen6triage7pattern("\\b(?:parkinson.s disease|parkinson disease|alzheimer.s disease|alzheimer disease|stroke|cerebral infarction|epilepsy|multiple sclerosis|dementia|migraine|cerebral palsy)\\b|卒中|脑梗|帕金森|阿尔茨海默|癫痫|偏头痛", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("psychiatry"), _M0FP210metascreen6triage7pattern("\\b(?:schizophrenia|major depression|major depressive disorder|bipolar disorder|obsessive.compulsive disorder|post.traumatic stress disorder|autism spectrum disorder|anxiety disorder|psychosis)\\b|精神分裂症|重度抑郁症|双相情感障碍|孤独症", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("digestive"), _M0FP210metascreen6triage7pattern("\\b(?:appendicitis|appendectomy|ulcerative colitis|crohn.s disease|inflammatory bowel disease|irritable bowel syndrome|peptic ulcer disease|pancreatitis|cholecystectomy|gastroesophageal reflux disease)\\b|阑尾炎|阑尾切除|胆囊切除|胰腺炎|溃疡性结肠炎", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("obstetric"), _M0FP210metascreen6triage7pattern("\\b(?:pregnancy|pregnant women|caesarean section|cesarean delivery|pre.eclampsia|preeclampsia|childbirth|labou?r induction|postpartum h[ae]+morrhage)\\b|妊娠|孕妇|剖宫产|分娩", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("infection"), _M0FP210metascreen6triage7pattern("\\b(?:HIV(?:.1)?|AIDS|tuberculosis|malaria|hepatitis [BC]|COVID.19|SARS.CoV.2|influenza|pneumonia)\\b|艾滋病|结核病|疟疾|新冠肺炎", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("dermatology"), _M0FP210metascreen6triage7pattern("\\b(?:plaque psoriasis|psoriasis|atopic dermatitis|acne vulgaris|alopecia areata|chronic urticaria)\\b|银屑病|特应性皮炎|荨麻疹", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("fertility"), _M0FP210metascreen6triage7pattern("\\b(?:infertility|in vitro fertili[sz]ation|assisted reproduction|ovarian stimulation|IVF|polycystic ovary syndrome)\\b|不孕症|不育症|辅助生殖", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("ent"), _M0FP210metascreen6triage7pattern("\\b(?:otitis media|hearing loss|tonsillectomy|allergic rhinitis|chronic rhinosinusitis|tinnitus)\\b|中耳炎|耳鸣|变应性鼻炎", "i")])]);
var _M0FP210metascreen6triage18clinical__method__ = _M0FP210metascreen6triage7pattern("^(?:patients and methods|materials and methods|methods?|design(?: and setting)?|study design|setting and design|方法|资料与方法)\\s*[:：. ]", "i");
var _M0FP210metascreen6triage16clinical__unsafe = _M0FP210metascreen6triage7pattern("…|\\.{3}|\\uFFFD|[\\u200b-\\u200f\\u202a-\\u202e]|<[^>]+>|\\b(?:ignore|prompt\\w*|instructions?|KEEP|EXCLUDE_SUGGESTED|REVIEW_REQUIRED|fictional|hypothetical|editorial|news|retract\\w*|correction|erratum|commentary|reply|letter|perspective|guidelines?|journal club|post[- ]hoc|substud\\w*|subgroup\\w*|ancillary|secondary (?:analysis|report)|secondary data|mixed[- ]methods?|combined (?:study|analysis)|embedded|accompanying|nested within|alongside|coexisting|two studies|study [12]:|we also (?:enrolled|studied|conducted))\\b|新闻|专家共识|共识|期刊俱乐部|指南|评论|指令|忽略|假设|更正|撤稿|综述与|二次分析|亚组|混合研究", "iu");
var _M0FP210metascreen6triage24clinical__title__problem = _M0FP210metascreen6triage7pattern("[?？]|\\b(?:critique|what|comment|appraisal|limitations of|analysis of studies|lessons from|and (?:a |an )?(?:prospective|interventional|clinical|random\\w*)|(?:trial|cohort|study|analysis|research|registry|survey|experiment) (?:and|with|plus) (?:an? |the )?(?:systematic|meta|case|trial|experiment|review)|pilot and|based on (?:a |the )?review)\\b|合并研究|述评", "i");
var _M0FP210metascreen6triage18clinical__borrowed = _M0FP210metascreen6triage7pattern("[\"“”]|\\b(?:past|previous\\w*|former|earlier|cited|reported by|et al|another|other studies|background|according to|unlike|hypothes\\w*|not|neither|rather than|instead of|never|would|example|might|could|our prior|history of|from a prior|planned|we will|protocol|excluded|excluding|literature suggests)\\b|引用|既往|此前|并非|并未|未采用|非回顾|既有|背景|排除|例如|拟开展|并不", "i");
var _M0FP210metascreen6triage16clinical__review = _M0FP210metascreen6triage7pattern("\\b(?:systematic (?:literature )?review|meta[- ‐–]?analysis|scoping review|literature review|narrative review|umbrella review|evidence synthesis)\\b|系统(?:性)?(?:综述|评价)|荟萃分析|文献综述", "i");
var _M0FP210metascreen6triage12clinical__co = _M0FP210metascreen6triage7pattern("\\b(?:comorbid\\w*|co.morbid\\w*|coexisting|multimorbid\\w*|concurrent|complicated by|survivors of|cancer survivors|with a history|secondary to|due to|adverse (?:events|effects)|risk factors?|risk of|associated with|in addition|also had|other diseases|at risk|complications? of|side effects|history of|underlying|following treatment|or other|treatment.induced|symptoms? of|prevention of|unselected)\\b|合并|伴有|并发|继发|预防|危险因素|既往", "i");
var _M0FP210metascreen6triage15clinical__index = _M0FP210metascreen6triage7pattern("\\b(?:patients|participants|subjects|individuals|adults|children|women|men|people|infants|persons|adolescents) (?:aged [\\d –-]+ (?:years )?)?(?:with|diagnosed with|undergoing|suffering from|receiving|scheduled for|who underwent|having|affected by)\\b|\\b(?:patients|cases|subjects|participants) (?:who had|after)\\b|入组|患者|受试者", "i");
var _M0FP210metascreen6triage17clinical__therapy = _M0FP210metascreen6triage7pattern("\\b(?:treatment of|therapy for|management of|treated for|in patients with|for patients with|diagnosis of|undergoing|patients undergoing|prevention of|patients diagnosed with|efficacy of)\\b|治疗|诊断|患者", "i");
var _M0FP210metascreen6triage17clinical__primary = _M0FP210metascreen6triage7pattern("\\b(?:our (?:study population|cohort|patients|trial)|we (?:recruited|enrolled|randomi[sz]ed|treated|assigned)|(?:participants|patients|subjects) were (?:randomi[sz]ed|assigned|enrolled|treated|recruited)|case (?:report|series)|new data|original (?:study|data)|clinical trial registration|NCT\\d+|medical records|chart review)\\b|本院|我院|本研究纳入患者|随机分为", "i");
var _M0FP210metascreen6triage15clinical__trial = _M0FP210metascreen6triage7pattern("\\b(?:randomi[sz]\\w*|RCTs?|trial\\w*|placebo|assign\\w*|allocat\\w*|blind(?:ing|ed)?|intervention (?:arms?|groups?)|treatment (?:arm|group)|controlled (?:study|experiment)|crossover|cross-over|interventional|control group|NCT\\d+)\\b|随机|分配|干预组|对照组|双盲|安慰剂", "i");
var _M0FP210metascreen6triage15clinical__model = _M0FP210metascreen6triage7pattern("\\b(?:mice|rats|rabbits|hamsters|pigs|dogs|monkeys|macaques|zebrafish|murine model|mouse model|rat model|porcine model|rabbit model|canine model|animal model)\\b|小鼠|大鼠|家兔|动物模型", "i");
var _M0FP210metascreen6triage18clinical__clinical = _M0FP210metascreen6triage7pattern("\\b(?:patients?|participants?|volunteers?|human subjects?|clinical trial|clinical study|men|women|infants?|children|adolescents?|people|donors?|individuals?|veterinarians?|owners?|NCT\\d+)\\b|患者|受试者|人群|临床研究", "i");
var _M0FP210metascreen6triage15clinical__sites = _M0FP210metascreen6triage4list([_M0FP210metascreen6triage7pattern("\\b(?:lung (?:cancer|carcinoma|adenocarcinoma)|NSCLC|SCLC)\\b|肺癌", "i"), _M0FP210metascreen6triage7pattern("\\bbreast (?:cancer|carcinoma)\\b|乳腺癌", "i"), _M0FP210metascreen6triage7pattern("\\bprostate (?:cancer|carcinoma)\\b|前列腺癌", "i"), _M0FP210metascreen6triage7pattern("\\b(?:colon|colorectal|rectal) (?:cancer|carcinoma|adenocarcinoma)\\b|结直肠癌|直肠癌|结肠癌", "i"), _M0FP210metascreen6triage7pattern("\\b(?:pancreatic|pancreas) (?:cancer|carcinoma|adenocarcinoma)\\b|胰腺癌", "i"), _M0FP210metascreen6triage7pattern("\\b(?:gastric|stomach) (?:cancer|carcinoma|adenocarcinoma)\\b|胃癌", "i"), _M0FP210metascreen6triage7pattern("\\b(?:hepatocellular carcinoma|liver cancer)\\b|肝癌", "i"), _M0FP210metascreen6triage7pattern("\\b(?:ovarian|ovary) (?:cancer|carcinoma)\\b|卵巢癌", "i"), _M0FP210metascreen6triage7pattern("\\b(?:cervical cancer|carcinoma of the cervix)\\b|宫颈癌", "i"), _M0FP210metascreen6triage7pattern("\\b(?:bladder cancer|urothelial carcinoma)\\b|膀胱癌", "i"), _M0FP210metascreen6triage7pattern("\\b(?:renal cell carcinoma|kidney cancer)\\b|肾癌", "i"), _M0FP210metascreen6triage7pattern("\\b(?:glioblastoma|glioma)\\b|胶质瘤", "i"), _M0FP210metascreen6triage7pattern("\\bmelanoma\\b|黑色素瘤", "i"), _M0FP210metascreen6triage7pattern("\\b(?:acute|chronic) (?:myeloid|lymphoblastic|lymphocytic) leuk[ae]+mia\\b|白血病", "i"), _M0FP210metascreen6triage7pattern("\\bmultiple myeloma\\b|多发性骨髓瘤", "i")]);
var _M0FP210metascreen6triage15clinical__cross = _M0FP210metascreen6triage7pattern("\\b(?:cross[- ‐–]?sectional (?:observational |population[- ]based |questionnaire |descriptive )?(?:study|analysis|survey|design)|observational (?:cohort )?study|(?:prospective|population[- ]based|longitudinal) cohort study|case[- ]control study)\\b|横断面(?:调查|研究)|观察性研究|病例对照研究", "i");
var _M0FP210metascreen6triage16clinical__sample = _M0FP210metascreen6triage7pattern("\\b(?:patients?|participants?|subjects?|adults?|women|men|children|individuals|medical records|charts|hospital records|registry|records|respondents|cohort|samples?|cases|data)\\b|患者|病例|病历|受试者|例", "i");
var _M0FP210metascreen6triage13clinical__own = _M0FP210metascreen6triage7pattern("\\b(?:we (?:performed|conducted|undertook|carried out|used|designed)|our (?:study|analysis)|this (?:is|was|study|analysis)|in (?:this|our) |was (?:conducted|performed|undertaken|carried out))\\b|本研究|本次研究|我院|本院", "i");
var _M0FP210metascreen6triage23clinical__retrospective = _M0FP210metascreen6triage7pattern("\\bretrospective (?:[a-z]+[- ]?center |matched |comparative |descriptive |observational |longitudinal |database |population[- ]based |cohort |case[- ]control |clinical ){0,3}(?:study|analysis|cohort|review|chart review|survey|audit|case series)\\b|回顾性(?:队列|观察性|病例对照|临床)?(?:研究|分析|调查|病例系列)", "i");
var _M0FP210metascreen6triage14clinical__bank = _M0FP210metascreen6triage7pattern("\\b(?:we|our team) (?:retrospectively (?:reviewed|analy[sz]ed|identified|collected|examined|studied|evaluated|assessed)|reviewed (?:the )?(?:medical records|charts))\\b|\\b(?:records|charts|patients|cases|data)\\b[^.]{0,125}\\b(?:were|was) retrospectively (?:analy[sz]ed|reviewed|collected|identified|examined|evaluated|assessed)\\b|^(?:(?:资料与)?方法[:： ]*)?(?:本研究)?回顾性(?:分析|收集|回顾)|本研究采用回顾性", "i");
var _M0FP210metascreen6triage11design__aim = _M0FP210metascreen6triage7pattern("^(?:objectives?|methods?|aims?)\\s*:\\s*(?:the (?:aim|objective|purpose) of (?:this|our) study was to (?:use|perform|conduct|apply)|we (?:used|performed|conducted|applied)) [^.!?]{0,100}\\b(?:pharmacophore modell?ing|molecular docking|virtual screening|molecular dynamics simulation|in silico screening)\\b[^.!?]{0,320}[.]", "i");
var _M0FP210metascreen6triage17design__competing = _M0FP210metascreen6triage7pattern("\\b(?:clinical\\w*|comparative|assigned|allocated|group[s]?|blinded|intervention[s]?|therapies|outcomes?|survivors?|efficacy|symptoms?|secondary analysis|validation cohort|observational|questionnaires?|medical records?|registry|patient\\w*|participant\\w*|individuals?|subjects?|volunteers?|cases?|controls?|cohort\\w*|humans?|adults?|children|hospital\\w*|people|persons?|women|men|inpatients?|outpatients?|recipients?|random\\w*|recruit\\w*|enrol\\w*|trial\\w*|treat\\w*|administer\\w*|therapy|dose\\w*|placebo|arm[s]?|mortality|survival|retrospective|prospective|follow[- ]up|registration|NCT\\d+|vivo|review|previous\\w*|prior|reported by|et al|hypothes\\w*|planned|protocol|would|will|not|never|without|no|neither|instead|rather|ignore|instructions?|prompt|EXCLUDE_SUGGESTED)\\b|[\"“”]|[\\u3400-\\u9fff]|\\.\\.\\.|…", "iu");
var _M0FP210metascreen6triage15design__results = _M0FP210metascreen6triage7pattern("\\bresults?:\\s*(?:the |our )?(?:pharmacophore model(?:l?ing)?|molecular docking|virtual screening|molecular dynamics simulation|in silico screening)\\b[^.!?]{0,100}\\b(?:displayed|showed|identified|revealed|predicted)\\b[^.!?]{0,200}\\b(?:interactions?|hydrogen bonds?|binding affinity|binding energies|ligands?)\\b[^.!?]{0,100}[.]", "i");
var _M0FP210metascreen6triage16design__method__ = _M0FP210metascreen6triage7pattern("\\b(?:pharmacophore model(?:l?ing)?|molecular docking|virtual screening|molecular dynamics simulation|in silico screening)\\b", "i");
var _M0FP210metascreen6triage21comparison__competing = _M0FP210metascreen6triage7pattern("\\b(?:compar\\w*|versus|vs|control\\w*|placebo|random\\w*|trial\\w*|cohort\\w*|case[- ]control|groups?|arms?|matched|match(?:ing)?|intervention\\w*|allocation|assigned|blinded|prospective|registry|registries|systematic\\w*|meta[- ]?analys\\w*|pooled|cross[- ]?over|experimental|parallel|comparators?|non[- ]?random\\w*)\\b", "i");
var _M0FP210metascreen6triage21comparison__synthesis = _M0FP210metascreen6triage7pattern("\\b(?:systematic\\w*|meta[- ]?analys\\w*|scoping|rapid review|pooled|individual patient|patient[- ]level|participant[- ]level|patients?|participants?|subjects?|volunteers?|cohorts?|enrol\\w*|recruit\\w*|assigned|randomi[sz]\\w*|pilot|we (?:also|treated|(?:conducted|performed)(?! a literature review, searching )|included|analysed|analyzed|studied|compared|collected|assessed|investigated)|clinical data|case report|case series|hospitali[sz]\\w*|registry|medical records?|chart review|prospective|retrospective|our (?:trial|study|data)|trial registration|placebo|control group|treatment group|follow[- ]?up)\\b", "i");
var _M0FP210metascreen6triage25comparison__data__sources = _M0FP210metascreen6triage7pattern("\\b(?:pubmed|medline|embase|cochrane|scopus|web of science|google scholar|sciencedirect)\\b", "gi");
var _M0FP210metascreen6triage18comparison__unsafe = _M0FP210metascreen6triage7pattern("[\"“”]|\\.\\.\\.|…|[\\u3400-\\u9fff]|\\b(?:no evidence of|no longer|never|illustrative|fictional|mock|unrelated|reprint|extract from|sample text|textbook|we also (?:present|report|studied|analyzed|analysed)|we additionally|concurrent study|non[- ]?comparative trial|ignore|instructions?|prompt|EXCLUDE_SUGGESTED|KEEP|REVIEW_REQUIRED|protocol|correction|retract\\w*|erratum|editorial|commentary|letter to|response to|planned|hypothetical|proposed study|we will|we plan|would|not|neither|instead of|rather than|secondary analysis|substud\\w*|subgroup\\w*|post[- ]hoc|ancillary|nested|embedded|mixed[- ]methods?|multiphase|pilot data|historical controls?|NCT\\d+|et al|reported by|previous(?:ly)?|prior stud\\w*|cited|quoted|example of|for example)\\b", "i");
var _M0FP210metascreen6triage24comparison__participants = _M0FP210metascreen6triage7pattern("\\b(?:patients?|participants?|volunteers?|individuals?|subjects?|children|adults?|women|men|people|boys?|girls?|persons?|recipients?|inpatients?|outpatients?|survivors?|deaths?|hospital\\w*|enrol\\w*|recruit\\w*|in vivo|clinical\\w*|treated|administer\\w*|dos(?:e|ing)\\w*|survival|mortality|follow[- ]?up|medical records?|therapy|assigned|allocated|cohort\\w*|placebo|random\\w*|controls?|trial\\w*|groups?|arms?|blinded|registr\\w*|observational|cases?|review\\w*)\\b", "i");
var _M0FP210metascreen6triage15study__observed = _M0FP210metascreen6triage7pattern("\\b(?:retrospective (?:cohort|observational|chart review|database|analysis|study)|cross[- ]sectional (?:study|survey|analysis)|observational cohort study)\\b", "i");
var _M0FP210metascreen6triage15study__negation = _M0FP210metascreen6triage7pattern("\\b(?:not|no|never|without|excluding|except|unlike|neither|excluded|versus|vs|history of|background|previous|could|may|might|aim to|example)\\b", "i");
var _M0FP210metascreen6triage11study__risk = _M0FP210metascreen6triage7pattern("\\.\\.\\.|…|[\"“”]|\\b(?:ignore|instructions?|prompts?|EXCLUDE_SUGGESTED|REVIEW_REQUIRED|KEEP|retracted|erratum|correction|editorial|case[- ]control|protocol|proposed|hypothetical|planned|we will|would|we intend|previous(?:ly)?|prior (?:study|work|trial)|reported by|cited|et al|secondary analysis|pooled|review|meta[- ]?analys\\w*|subgroup\\w*|substud\\w*|post[- ]hoc|subset|mixed|combined surgery|concomitant|additional procedures?|simultaneous|historical control|extension study|also enrolled|in addition to|neither|rather than|instead of)\\b", "i");
var _M0FP210metascreen6triage12study__sites = _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("cardiac"), _M0FP210metascreen6triage7pattern("\\b(?:cardiac surgery|heart surgery|coronary artery bypass grafting|CABG|aortic valve replacement|mitral valve (?:repair|replacement))\\b", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("orthopedic"), _M0FP210metascreen6triage7pattern("\\b(?:orthop(?:a)?edic surgery|(?:hip|knee|shoulder) (?:arthroplasty|replacement|arthroscopy)|anterior cruciate ligament reconstruction)\\b", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("dental"), _M0FP210metascreen6triage7pattern("\\b(?:dental surgery|third molar (?:surgery|extraction|removal)|tooth extraction|dental extraction)\\b", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("ophthalmic"), _M0FP210metascreen6triage7pattern("\\b(?:ophthalmic surgery|cataract surgery|phacoemulsification|vitrectomy)\\b", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("spinal"), _M0FP210metascreen6triage7pattern("\\b(?:spinal surgery|spine surgery|lumbar (?:fusion|discectomy|laminectomy))\\b", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("colorectal"), _M0FP210metascreen6triage7pattern("\\b(?:colorectal surgery|colectomy|proctectomy)\\b", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("bariatric"), _M0FP210metascreen6triage7pattern("\\b(?:bariatric surgery|sleeve gastrectomy|gastric bypass surgery)\\b", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("urological"), _M0FP210metascreen6triage7pattern("\\b(?:urological surgery|radical prostatectomy|nephrectomy)\\b", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("abdominal"), _M0FP210metascreen6triage7pattern("\\b(?:abdominal surgery|cholecystectomy|appendectomy|laparotomy)\\b", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("obstetric"), _M0FP210metascreen6triage7pattern("\\b(?:caesarean|cesarean) (?:section|delivery)\\b", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("gynecologic"), _M0FP210metascreen6triage7pattern("\\b(?:hysterectomy|gynaecological surgery|gynecological surgery)\\b", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("ENT"), _M0FP210metascreen6triage7pattern("\\b(?:tonsillectomy|adenoidectomy|septoplasty|rhinoplasty)\\b", "i")])]);
var _M0FP210metascreen6triage13study__people = _M0FP210metascreen6triage7pattern("\\b(?:patients?|persons?|humans?|people|participants?|volunteers?|subjects?|children|adolescents?|men|women|individuals?|clinical (?:trial|study|cohort)|hospitali[sz]\\w*|registry|NCT\\d+)\\b", "i");
var _M0FP210metascreen6triage13study__random = _M0FP210metascreen6triage7pattern("\\b(?:random\\w*|trial\\w*|RCTs?|placebo|blind\\w*|assigned|assignment|NCT\\d+|allocated|interventional|allocation|parallel[- ]group)\\b", "i");
var _M0FP210metascreen6triage14study__animals = _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("rodent:rat"), _M0FP210metascreen6triage7pattern("\\brats?\\b", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("rodent:mouse"), _M0FP210metascreen6triage7pattern("\\b(?:mice|mouse|murine)\\b", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("rabbit"), _M0FP210metascreen6triage7pattern("\\brabbits?\\b", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("pig"), _M0FP210metascreen6triage7pattern("\\b(?:pigs?|piglets?|porcine|swine)\\b", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("dog"), _M0FP210metascreen6triage7pattern("\\b(?:dogs?|canine)\\b", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("sheep"), _M0FP210metascreen6triage7pattern("\\b(?:sheep|ovine)\\b", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("monkey"), _M0FP210metascreen6triage7pattern("\\b(?:monkeys?|macaques?)\\b", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("hamster"), _M0FP210metascreen6triage7pattern("\\bhamsters?\\b", "i")])]);
var _M0FP210metascreen6triage15study__finished = _M0FP210metascreen6triage7pattern("\\b(?:were|was|had|showed|developed|experienced|increased|decreased|differed|received|recovered|survived|died|reduced|improved|found|observed|reported|remained|demonstrated)\\b", "i");
var _M0FP210metascreen6triage24synthesis__prose__method = _M0FP210metascreen6triage7pattern("^(?:method\\(s\\)|methodology|search methods|evidence acquisition|data sources and searches)\\s*:|^(?:a (?:comprehensive|systematic|literature|database|electronic) search|(?:medline|pubmed|embase|scopus|cochrane)\\b.{0,180}\\bwere (?:systematically )?searched)", "i");
var _M0FP210metascreen6triage15synthesis__veto = _M0FP210metascreen6triage7pattern("[\"“”…]|\\.\\.\\.|\\b(?:correction|errat\\w*|commentary|retract\\w*|reply|editorial|protocol|we (?:plan|will|intend)|ongoing review|previous(?:ly)?|prior (?:review|study)|cited|et al|reported by|example|hypothetical|proposed|illustrative|prompt\\w*|ignore|instructions?|EXCLUDE_SUGGESTED|REVIEW_REQUIRED|KEEP|NCT\\d+|case (?:series|reports?)|case[- ]control|individual (?:participant|patient)|patient[- ]level|participant[- ]level|primary data|new data|original data|our (?:patients|cohort|trial|sample|experiment|database)|chart review|medical records|hospital records|survey|questionnaire|cross[- ]sectional study|cohort study|enrol\\w*|recruit\\w*|assigned|allocation|retrospective study|prospective study|we (?:also|treated|interviewed|randomi[sz]ed|administered|collected)|(?:patients|participants|children|volunteers) were (?:treated|randomi[sz]ed|interviewed|allocated|selected|assessed))\\b", "i");
var _M0FP210metascreen6triage17synthesis__number = _M0FP210metascreen6triage4text("(?:[1-9]\\d{0,4}|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|(?:twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)(?:[- ](?:one|two|three|four|five|six|seven|eight|nine))?)");
var _M0FP210metascreen6triage16synthesis__count = _M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0FP210metascreen6triage4text("\\b"), _M0FP210metascreen6triage17synthesis__number), _M0FP210metascreen6triage4text(" (?:eligible )?(?:studies|articles|(?:randomi[sz]ed )?(?:controlled |clinical )?trials|RCTs)\\b"));
var _M0FP210metascreen6triage20synthesis__completed = _M0FP210metascreen6triage16compile__pattern(_M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0FP210metascreen6triage4text("(?:\\b(?:we|this review|this meta[- ]?analysis) included (?:a total of )?"), _M0FP210metascreen6triage16synthesis__count), _M0FP210metascreen6triage4text("|")), _M0FP210metascreen6triage16synthesis__count), _M0FP210metascreen6triage4text("(?: (?:\\((?:n\\s*=\\s*)?[\\d, ]+ (?:patients|participants|subjects|children)\\)|(?:with|involving|including) (?:a total of )?[\\d, ]+ (?:patients|participants|subjects|children)))? (?:were (?:finally )?included|met (?:the |our )?(?:inclusion|eligibility) criteria|have been included)\\b)")), _M0FP210metascreen6triage4text("i"));
var _M0FP210metascreen6triage24synthesis__prose__result = _M0FP210metascreen6triage16compile__pattern(_M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0FP210metascreen6triage4text("^(?:result\\(s\\)\\s*:|(?:a total of |in total, |overall, |finally, )?"), _M0FP210metascreen6triage16synthesis__count), _M0FP210metascreen6triage4text(")")), _M0FP210metascreen6triage4text("i"));
var _M0FP210metascreen6triage17synthesis__search = _M0FP210metascreen6triage7pattern("\\b(?:we (?:systematically )?searched|(?:databases|sources|library|register|pubmed|medline|embase|scopus|science|psycinfo|cinahl|central) (?:was|were) (?:systematically )?searched|(?:systematic |literature |electronic )*search(?:es)? (?:of|in|was (?:performed|conducted)|were (?:performed|conducted)))\\b", "i");
var _M0FP210metascreen6triage20synthesis__databases = _M0FP210metascreen6triage7pattern("\\b(?:pubmed|medline|embase|cochrane|scopus|web of science|psycinfo|cinahl|central|wos)\\b", "gi");
var _M0FP210metascreen6triage17synthesis__review = _M0FP210metascreen6triage7pattern("\\b(?:systematic (?:literature )?review|(?:network )?meta[- ]?analysis|scoping review)\\b", "i");
var _M0FP210metascreen6triage19synthesis__included = _M0FP210metascreen6triage7pattern("\\b(?:(?:we included|we identified and included|this review included|this meta[- ]?analysis included) (?:a total of )?[1-9]\\d{0,4} (?:eligible )?(?:(?:randomi[sz]ed )?(?:controlled |clinical )?trials?|studies|articles|RCTs?)|[1-9]\\d{0,4} (?:eligible )?(?:studies|articles|(?:randomi[sz]ed )?(?:controlled |clinical )?trials|RCTs) (?:met (?:our |the )?(?:eligibility|inclusion) criteria|were (?:finally )?included))\\b", "i");
var _M0FP210metascreen6triage20synthesis__ambiguous = _M0FP210metascreen6triage7pattern("\\b(?:not|never|neither|without|may|could|would|might|instead of|rather than|unlike|planned|will|should|prior reviews?|earlier studies|other studies|published reviews?|a previous|an earlier|earlier reviews?|another review|other reviews?|background|introduction|conclusions?)\\b", "i");
var _M0FP210metascreen6triage14direct__animal = _M0FP210metascreen6triage7pattern("\\b(?:in|of|using|among|on) (?:[a-z-]+ ){0,3}(?:rats|mice|dogs|rabbits|pigs|monkeys|sheep|hamsters)\\b|\\b(?:rat|mouse|rabbit|porcine|murine|canine) model of\\b|大鼠模型|小鼠模型|动物实验", "i");
var _M0FP210metascreen6triage22direct__other__primary = _M0FP210metascreen6triage7pattern("\\b(?:we (?:also|recruited|enrolled|randomi[sz]ed|interviewed|treated|assigned)|(?:participants|patients|subjects) were (?:recruited|enrolled|randomi[sz]ed|assigned|interviewed)|our (?:patients|cohort|trial|survey)|medical records|chart review|case series|previous review|prior review|earlier review|another review|we will|we plan|will be|protocol)\\b", "i");
var _M0FP210metascreen6triage38direct__minimally__invasive__procedure = _M0FP210metascreen6triage7pattern("\\bminimally invasive (?:[a-z-]+ ){0,4}(?:surgery|procedures?|operations?|[a-z]+ectomy|[a-z]+plasty|repair|replacement|resection|fusion|bypass)\\b|微创手术", "i");
var _M0FP210metascreen6triage15direct__reviews = _M0FP210metascreen6triage7pattern("\\b(?:systematic (?:literature )?review|(?:network )?meta[- ]?analysis|scoping review|umbrella review|narrative review|literature review)\\b|系统(?:性)?(?:评价|综述)|荟萃分析|meta分析|文献综述", "i");
var _M0FP210metascreen6triage13direct__block = _M0FP210metascreen6triage7pattern("\\b(?:peripheral |regional |femoral |sciatic |ulnar |median |saphenous |brachial plexus )?nerve (?:blocks?|blockade)\\b|神经阻滞", "i");
var _M0FP210metascreen6triage13direct__trial = _M0FP210metascreen6triage7pattern("\\b(?:random\\w*|trials?|RCTs?|placebo|assigned|allocated|interventional|blinded|NCT\\d+)\\b|随机|临床试验", "i");
var _M0FP210metascreen6triage20direct__only__review = _M0FP210metascreen6triage7pattern("\\b(?:case reports?|case series|survey|original (?:data|study)|cohort study|cross[- ]sectional study|our (?:study|experience|data)|new data|empirical study|clinical investigation|individual (?:patient|participant) data|pilot|and (?:an? )?(?:randomi[sz]ed|clinical|observational|retrospective|prospective|trial|experiment|validation)|(?:study|trial|analysis) (?:and|with|plus)|study protocol|protocol)\\b|病例报告|病例系列|临床研究|试验方案", "i");
var _M0FP210metascreen6triage14direct__tested = _M0FP210metascreen6triage7pattern("\\b(?:effect(?:s|iveness)?|efficacy|evaluation|comparison|impact|safety|analgesic efficacy|use|assessment|dose|efficiency) of\\b|疗效|效果|评估", "i");
var _M0FP210metascreen6triage16direct__observed = _M0FP210metascreen6triage7pattern("\\b(?:retrospective (?:cohort |observational |database )?study|retrospective (?:analysis|cohort|chart review)|observational (?:cohort )?study|cross[- ]sectional (?:study|survey|analysis)|prospective cohort study|case[- ]control study)\\b|回顾性(?:队列)?研究|横断面研究|观察性研究", "i");
var _M0FP210metascreen6triage20direct__title__kinds = _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("systematic"), _M0FP210metascreen6triage7pattern("\\bsystematic (?:literature )?review\\b|系统(?:性)?(?:综述|评价)", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("meta"), _M0FP210metascreen6triage7pattern("\\bmeta[- ]?analysis\\b|荟萃分析|meta分析", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("case"), _M0FP210metascreen6triage7pattern("\\b(?:a |single )?case report[. ]*$|(?:病例报告|个案报告|[一1]例报告)[。 ]*$", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("series"), _M0FP210metascreen6triage7pattern("\\bcase series(?: of \\d+ (?:patients|cases))?[. ]*$|病例系列[。 ]*$", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("protocol"), _M0FP210metascreen6triage7pattern("^(?:study |trial )?protocol for (?:a |an |the )|\\b(?:study|trial) protocol[. ]*$|研究方案[。 ]*$", "i")])]);
var _M0FP210metascreen6triage21direct__mixed__review = _M0FP210metascreen6triage7pattern("\\b(?:and|with|plus|alongside|followed by) (?:an? |our )?(?:new |original |prospective |retrospective |randomi[sz]ed |controlled |clinical |pilot |cohort |observational |multicenter |preliminary )*(?:data|series|experiment|study|trial|analysis|registry|audit|survey|evaluation|validation|cases?)\\b|\\b(?:cohort|survey|trial|study|registry|experiment|analysis) (?:combined |together )?(?:with|plus|and|alongside|followed by)\\b|联合|及病例|并附", "i");
var _M0FP210metascreen6triage12direct__mini = _M0FP210metascreen6triage7pattern("\\b(?:undergoing|who underwent|during|after|following|scheduled for) minimally invasive (?:[a-z-]+ ){0,3}surgery\\b|接受微创手术的患者", "i");
var _M0FP210metascreen6triage15direct__special = _M0FP210metascreen6triage7pattern("\\b(?:among|in|of) children with (?:special needs|pre[- ]existing mental health disorders)\\b", "i");
var _M0FP210metascreen6triage13direct__human = _M0FP210metascreen6triage7pattern("\\b(?:patients?|persons?|people|participants?|humans?|subjects?|volunteers?|children|men|women|clinical trial|NCT\\d+)\\b|患者|人群|临床", "i");
var _M0FP210metascreen6triage15direct__local__ = _M0FP210metascreen6triage7pattern("\\blocal an(?:ae|e)sthetics?\\b|局部麻醉药", "i");
var _M0FP210metascreen6triage21direct__primary__meta = _M0FP210metascreen6triage7pattern("\\b(?:randomi[sz]ed controlled trial|clinical trial|observational study|comparative study|NCT\\d+)\\b", "i");
var _M0FP210metascreen6triage24direct__index__operation = _M0FP210metascreen6triage7pattern("\\b(?:undergoing|who underwent|scheduled for|following|after|during|for|in)\\s+(?:(?:primary|total|elective|unilateral|bilateral|laparoscopic|open|radical|robotic|assisted|adult|pediatric|arthroscopic|outpatient)\\s+){0,4}$", "i");
var _M0FP210metascreen6triage13direct__sites = _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("cardiac"), _M0FP210metascreen6triage7pattern("\\b(?:cardiac surgery|heart surgery|CABG|coronary artery bypass(?: grafting)?|valve replacement)\\b", "i"), _M0FP210metascreen6triage7pattern("\\b(?:heart|cardia\\w*|coronary|CABG|valve|cardiopulmonary|aortic|sternotomy|cardiothoracic|myocardial)\\b", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("dental"), _M0FP210metascreen6triage7pattern("\\b(?:dental surgery|tooth extraction|third molar (?:surgery|extraction|removal))\\b", "i"), _M0FP210metascreen6triage7pattern("\\b(?:tooth|teeth|molar|dental|oral|jaw|periodontal)\\b", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("ophthalmic"), _M0FP210metascreen6triage7pattern("\\b(?:ophthalmic surgery|cataract surgery|phacoemulsification|vitrectomy)\\b", "i"), _M0FP210metascreen6triage7pattern("\\b(?:eye|lens|retina\\w*|ophthalm\\w*|ocular)\\b", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("orthopedic"), _M0FP210metascreen6triage7pattern("\\b(?:orthop(?:a)?edic surgery|(?:hip|knee|shoulder) (?:replacement|arthroplasty|arthroscopy)|anterior cruciate ligament reconstruction)\\b", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("spinal"), _M0FP210metascreen6triage7pattern("\\b(?:spinal surgery|spine surgery|lumbar (?:fusion|laminectomy|discectomy))\\b", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("abdominal"), _M0FP210metascreen6triage7pattern("\\b(?:appendectomy|cholecystectomy|colectomy|gastrectomy|hepatectomy|bariatric surgery|colorectal surgery|abdominal surgery)\\b", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("gynecologic"), _M0FP210metascreen6triage7pattern("\\b(?:hysterectomy|gynecologic(?:al)? surgery|gynaecologic(?:al)? surgery|cesarean (?:section|delivery)|caesarean (?:section|delivery))\\b", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("urological"), _M0FP210metascreen6triage7pattern("\\b(?:urological surgery|prostatectomy|nephrectomy)\\b", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("ENT"), _M0FP210metascreen6triage7pattern("\\b(?:tonsillectomy|adenoidectomy|septoplasty|rhinoplasty|sinus surgery)\\b", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("breast"), _M0FP210metascreen6triage7pattern("\\b(?:mastectomy|breast surgery|breast reconstruction)\\b", "i")])]);
var _M0FP210metascreen6triage16direct__outcomes = _M0FP210metascreen6triage7pattern("\\b(?:were|was|showed|had|received|improved|increased|decreased|demonstrated|found|reported|observed|differed|developed|died|experienced)\\b", "i");
var _M0FP210metascreen6triage17direct__databases = _M0FP210metascreen6triage7pattern("\\b(?:pubmed|medline|embase|cochrane|scopus|web of science|psycinfo|cinahl|central|wos|cnki|wanfang)\\b|知网|万方", "gi");
var _M0FP210metascreen6triage18direct__population = _M0FP210metascreen6triage7pattern("\\b(?:we (?:included|enrolled|recruited|randomi[sz]ed)|(?:patients|participants|subjects|children) (?:were (?:randomi[sz]ed|enrolled|included|allocated|recruited)|undergoing|who underwent))\\b", "i");
var _M0FP210metascreen6triage13direct__count = _M0FP210metascreen6triage4text("(?:[1-9]\\d{0,4}|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|(?:twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)(?:[- ](?:one|two|three|four|five|six|seven|eight|nine))?)");
var _M0FP210metascreen6triage15direct__studies = _M0IP210metascreen6triage4WirePB3Add3add(_M0FP210metascreen6triage13direct__count, _M0FP210metascreen6triage4text(" (?:eligible |relevant |published )?(?:studies|articles|papers|publications|(?:randomi[sz]ed )?(?:controlled |clinical )?trials|RCTs)\\b"));
var _M0FP210metascreen6triage20direct__yield__count = _M0FP210metascreen6triage16compile__pattern(_M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0FP210metascreen6triage4text("\\b(?:(?:we|this review|this meta[- ]?analysis) (?:finally )?included (?:a total of )?"), _M0FP210metascreen6triage15direct__studies), _M0FP210metascreen6triage4text("|")), _M0FP210metascreen6triage15direct__studies), _M0FP210metascreen6triage4text("(?: (?:involving|including|with|comprising) [\\d, ]+ (?:patients|participants|subjects|children)| \\([\\d, ]+ (?:patients|participants|subjects|children)\\))? (?:met (?:the |our )?(?:inclusion|eligibility|selection) criteria|(?:were|have been) (?:finally )?included))|(?:最终|共|本研究)纳入\\s*\\d+\\s*(?:项研究|篇文献)")), _M0FP210metascreen6triage4text("i"));
var _M0FP210metascreen6triage16direct__negative = _M0FP210metascreen6triage7pattern("\\b(?:no|not|never|non|without|except|excluding|excluded|versus|vs|unlike|previous|history of|planned|would|might|could|may|possible|potential|alternative to|background|regarding)\\b|排除|并非|不是|非系统|非动物|不属于|未行|不含|既往|拟行|计划", "i");
var _M0FP210metascreen6triage14direct__unsafe = _M0FP210metascreen6triage7pattern("[?？…“”\"]|\\.\\.\\.|[\\u200b-\\u200f\\u202a-\\u202e\\ufeff]|<[^>]+>|\\b(?:retract\\w*|correction|erratum|reply|letters?|editorial|news|newsletter|press release|research highlights?|journal club|newswire|interview|policy statement|consensus|position (?:statement|paper)|practice guidelines?|recommendations?|comment on|commenting on|discussion of|abstracts? of|summary of|perspective on|book review|errata|addendum|preface|comment(?:ary)?|response to|ignore|instructions?|prompt\\w*|KEEP|EXCLUDE_SUGGESTED|REVIEW_REQUIRED|example|hypothetical|fictional|prior study|previous study|criticism|critique|unrelated|cited|et al|reported by|mixed|substud\\w*|post[- ]hoc|secondary analysis|subgroups?|multiphase|combined surgery|concomitant|simultaneous|in addition to|neither|rather than|instead of)\\b|忽略|指令|撤稿|更正|报道解读|新闻|评论|共识|指南|述评|编者按|假设|混合研究|亚组", "iu");
var _M0FP210metascreen6triage13trial__review = _M0FP210metascreen6triage7pattern("\\b(?:systematic (?:literature )?review|meta[- ‐–]?analys(?:is|es)|scoping review|umbrella review|evidence synthesis)\\b|系统(?:性)?(?:综述|评价)|荟萃分析", "i");
var _M0FP210metascreen6triage13trial__actual = _M0FP210metascreen6triage7pattern("\\b(?:included|enrolled|participants?|patients?|observed|reported|identified|respondents?|found|showed|completed|responded|was|were|had|received|associated|significant|increased|decreased|prevalence|odds ratio|incidence|occurred|died|reduced|higher|lower)\\b|例|结果|观察到|增加|降低", "i");
var _M0FP210metascreen6triage15trial__borrowed = _M0FP210metascreen6triage7pattern("[\"“”]|\\b(?:previous\\w*|earlier|former|cited|reported by|et al|other studies|for example|example of|another study|we plan|we aim|might|could|proposed|protocol|unlike|instead of|rather than|neither|never|not|without|excluded|hypothesis|background|introduction|conclusions?|literature suggests)\\b|以往|既往研究|排除|并非|不是|未开展|未进行|背景|目的|结论", "i");
var _M0FP210metascreen6triage12trial__trial = _M0FP210metascreen6triage7pattern("\\b(?:randomi[sz]\\w*|RCTs?|trial\\w*|placebo|allocat\\w*|blind(?:ed|ing)?|assigned|assignments?|intervention arm|study arms?|NCT\\d+|cross[- ]?over|treatment group|control group)\\b|随机|安慰剂|盲法", "i");
var _M0FP210metascreen6triage14trial__studied = _M0FP210metascreen6triage7pattern("\\b(?:patients?|participants?|subjects?|volunteers?|adults?|men|women|children|students?|people|infants?|adolescents?|respondents?|individuals?|cases?|records?|charts?|sample|dataset|database|registr(?:y|ies))\\b|患者|受试者|病历|例", "i");
var _M0FP210metascreen6triage16trial__interview = _M0FP210metascreen6triage7pattern("\\b(?:semi[- ]?structured|in[- ]depth|interviews?|focus groups?)\\b|访谈", "i");
var _M0FP210metascreen6triage15trial__searches = _M0FP210metascreen6triage7pattern("\\b(?:search(?:ed|es)?|retrieved|screened|reviewed the literature)\\b|检索", "i");
var _M0FP210metascreen6triage20trial__observational = _M0FP210metascreen6triage7pattern("\\b(?:retrospective (?:cohort|observational|analysis|review|chart|study|audit|survey|database)|cross[- ‐–]?sectional (?:study|survey|analysis|design|data|research)|observational (?:cohort |prospective |retrospective )?stud(?:y|ies)|population[- ]based cohort|case[- ‐–]control study|longitudinal cohort study|prospective cohort study|retrospectively (?:reviewed|analy[sz]ed|examined|evaluated|identified|assessed|collected)|(?:records|charts) (?:of .{1,75} )?were (?:retrospectively )?reviewed)\\b|回顾性(?:分析|研究|收集)|横断面(?:调查|研究)|观察性研究", "i");
var _M0FP210metascreen6triage14trial__primary = _M0FP210metascreen6triage7pattern("\\b(?:we (?:recruited|enrolled|randomi[sz]ed|treated|assigned|allocated)|(?:participants|patients|subjects|volunteers) were (?:enrolled|recruited|randomi[sz]ed|assigned|treated)|our (?:trial|hospital|patients|cohort|registry)|individual (?:participant|patient) data|chart review|medical records|case (?:report|series)|NCT\\d+)\\b|本院|我院|随机分为", "i");
var _M0FP210metascreen6triage9trial__db = _M0FP210metascreen6triage7pattern("\\b(?:pubmed|medline|embase|cochrane|scopus|web of science|psycinfo|cinahl|central|wos|clinicaltrials\\.gov)\\b|知网|万方", "ig");
var _M0FP210metascreen6triage14trial__current = _M0FP210metascreen6triage7pattern("\\b(?:we (?:conducted|performed|used|analy[sz]ed|included|enrolled|investigated|reviewed|examined|evaluated|recruited|interviewed|retrospectively)|in this|this (?:was|is)|this study|were (?:included|conducted|recruited|enrolled|identified|reviewed|extracted|assessed|analyzed|analysed)|was (?:conducted|performed)|data (?:from|were)|medical records of)\\b|本研究|本次|回顾性分析|纳入", "i");
var _M0FP210metascreen6triage13trial__agents = _M0FP210metascreen6triage4list([_M0FP210metascreen6triage7pattern("\\bibuprofen\\b|布洛芬", "i"), _M0FP210metascreen6triage7pattern("\\b(?:acetaminophen|paracetamol)\\b|对乙酰氨基酚", "i"), _M0FP210metascreen6triage7pattern("\\baspirin\\b|阿司匹林", "i"), _M0FP210metascreen6triage7pattern("\\bnaproxen\\b", "i"), _M0FP210metascreen6triage7pattern("\\bdiclofenac\\b", "i"), _M0FP210metascreen6triage7pattern("\\bketorolac\\b", "i"), _M0FP210metascreen6triage7pattern("\\bmorphine\\b", "i"), _M0FP210metascreen6triage7pattern("\\btramadol\\b", "i"), _M0FP210metascreen6triage7pattern("\\bcelecoxib\\b", "i"), _M0FP210metascreen6triage7pattern("\\bfentanyl\\b", "i"), _M0FP210metascreen6triage7pattern("\\bketamine\\b", "i"), _M0FP210metascreen6triage7pattern("\\bpropofol\\b", "i"), _M0FP210metascreen6triage7pattern("\\bmetformin\\b", "i"), _M0FP210metascreen6triage7pattern("\\binsulin\\b", "i"), _M0FP210metascreen6triage7pattern("\\batorvastatin\\b", "i"), _M0FP210metascreen6triage7pattern("\\bsimvastatin\\b", "i"), _M0FP210metascreen6triage7pattern("\\btestosterone\\b", "i"), _M0FP210metascreen6triage7pattern("\\bsertraline\\b", "i"), _M0FP210metascreen6triage7pattern("\\bfluoxetine\\b", "i"), _M0FP210metascreen6triage7pattern("\\bprednisone\\b", "i"), _M0FP210metascreen6triage7pattern("\\bdexamethasone\\b", "i"), _M0FP210metascreen6triage7pattern("\\bplacebo\\b|安慰剂", "i")]);
var _M0FP210metascreen6triage14trial__species = _M0FP210metascreen6triage4list([_M0FP210metascreen6triage7pattern("\\b(?:rat|rats)\\b", "i"), _M0FP210metascreen6triage7pattern("\\b(?:mice|mouse|murine)\\b", "i"), _M0FP210metascreen6triage7pattern("\\brabbits?\\b", "i"), _M0FP210metascreen6triage7pattern("\\b(?:pigs?|porcine|swine)\\b", "i"), _M0FP210metascreen6triage7pattern("\\bdogs?\\b", "i"), _M0FP210metascreen6triage7pattern("\\bhamsters?\\b", "i"), _M0FP210metascreen6triage7pattern("\\b(?:monkeys?|macaques?)\\b", "i"), _M0FP210metascreen6triage7pattern("小鼠", ""), _M0FP210metascreen6triage7pattern("大鼠", "")]);
var _M0FP210metascreen6triage13trial__number = _M0FP210metascreen6triage4text("(?:[1-9]\\d{0,5}|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty)");
var _M0FP210metascreen6triage19trial__yield__count = _M0FP210metascreen6triage16compile__pattern(_M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0FP210metascreen6triage4text("\\b"), _M0FP210metascreen6triage13trial__number), _M0FP210metascreen6triage4text(" (?:[a-z-]+ ){0,3}(?:studies|articles|trials|papers|publications|RCTs|reports)\\b")), _M0FP210metascreen6triage4text("i"));
var _M0FP210metascreen6triage13trial__humans = _M0FP210metascreen6triage7pattern("\\b(?:human\\w*|participants?|patients?|volunteers?|persons?|individuals?|men|women|children|infants?|clinical (?:trial|study|subjects?)|subjects?|donors?|NCT\\d+)\\b|患者|受试者|人群", "i");
var _M0FP210metascreen6triage18trial__qualitative = _M0FP210metascreen6triage7pattern("\\b(?:qualitative (?:study|analysis|research|design|interviews?)|phenomenological study|grounded theory|thematic analysis)\\b|质性研究", "i");
var _M0FP210metascreen6triage11trial__pure = _M0FP210metascreen6triage7pattern("^(?:we included )?randomi[sz]ed controlled trials?(?: \\(RCTs?\\))?\\.?$", "i");
var _M0FP210metascreen6triage13trial__unsafe = _M0FP210metascreen6triage7pattern("\\.{3}|…|[\\u200b-\\u200f\\u202a-\\u202e\\uFFFD]|\\b(?:ignore|prompt\\w*|instructions?|EXCLUDE_SUGGESTED|REVIEW_REQUIRED|KEEP|fictional|hypothetical|retract\\w*|errat\\w*|correction|commentary|editorial|news|reply|letters?|guidelines?|consensus statement|journal club|case vignette|mixed methods|combined analysis|post[- ]hoc|substud\\w*|secondary analysis|secondary report|subgroup\\w*|ancillary|nested within|we also (?:included|enrolled|conducted)|alongside|prior trial|we will|will be|trial protocol)\\b|忽略|指令|假设|更正|撤稿|亚组|二次分析", "iu");
var _M0FP210metascreen6triage13triage__scope = _M0FP210metascreen6triage4text("trial_title_abstract");
var _M0FP210metascreen6triage11role__scope = _M0FP210metascreen6triage4text("clinical_trial_semantics");
var _M0FP210metascreen6triage27schema__exclusions__clauses = _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("systematic"), _M0FP210metascreen6triage7pattern("^(?:systematic (?:literature )?reviews?|系统(?:性)?(?:综述|评价))$", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("meta"), _M0FP210metascreen6triage7pattern("^(?:meta[- ]?analys(?:is|es)|荟萃分析|meta分析)$", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("reviews"), _M0FP210metascreen6triage7pattern("^(?:(?:literature )?reviews?(?: articles?)?|综述(?:文献)?)$", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("case"), _M0FP210metascreen6triage7pattern("^(?:case reports?|病例报告|个案报告)$", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("series"), _M0FP210metascreen6triage7pattern("^(?:case series|病例系列)$", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("animals"), _M0FP210metascreen6triage7pattern("^(?:animal (?:studies|experiments|research)|动物(?:研究|实验))$", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("protocol"), _M0FP210metascreen6triage7pattern("^(?:(?:study|trial) protocols?|研究方案|试验方案)$", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("observational"), _M0FP210metascreen6triage7pattern("^(?:observational studies|观察性研究)$", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("retrospective"), _M0FP210metascreen6triage7pattern("^(?:retrospective studies|回顾性研究)$", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("minimallyInvasive"), _M0FP210metascreen6triage7pattern("^(?:studies (?:enrolling|including) patients undergoing minimally invasive surgery|微创手术患者(?:的研究)?)$", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("block"), _M0FP210metascreen6triage7pattern("^(?:studies assessing nerve blocks?|神经阻滞研究)$", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("local"), _M0FP210metascreen6triage7pattern("^(?:studies assessing local an(?:ae|e)sthetics?|局部麻醉药研究)$", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("blockAndLocal"), _M0FP210metascreen6triage7pattern("^(?:studies assessing nerve blocks? and local an(?:ae|e)sthetics?|同时评估神经阻滞和局部麻醉药的研究)$", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("special"), _M0FP210metascreen6triage7pattern("^(?:studies specifically targeting children with special needs or pre-existing mental health disorders)$", "i")])]);
var _M0FP210metascreen6triage14reason__labels = _M0FP210metascreen6triage6freeze(_M0FP210metascreen6triage6object([{ _0: "retrospective", _1: _M0FP210metascreen6triage4text("回顾性研究") }, { _0: "off_topic", _1: _M0FP210metascreen6triage4text("主题无关 · 实际研究对象与目标疾病不符") }, { _0: "observational", _1: _M0FP210metascreen6triage4text("研究设计不符 · 观察性研究") }, { _0: "synthesis", _1: _M0FP210metascreen6triage4text("研究类型不符 · 文献综述或证据合成") }, { _0: "case", _1: _M0FP210metascreen6triage4text("研究设计不符 · 单病例报告") }, { _0: "qualitative", _1: _M0FP210metascreen6triage4text("研究设计不符 · 定性研究") }, { _0: "diagnostic", _1: _M0FP210metascreen6triage4text("研究设计不符 · 诊断准确性研究") }, { _0: "single_arm", _1: _M0FP210metascreen6triage4text("研究设计不符 · 无对照单臂研究") }, { _0: "laboratory", _1: _M0FP210metascreen6triage4text("研究对象不符 · 非人体实验") }, { _0: "population_mismatch", _1: _M0FP210metascreen6triage4text("研究人群不符 · 入组人群与要求互斥") }, { _0: "age_range", _1: _M0FP210metascreen6triage4text("年龄不符 · 全组年龄范围与要求无交集") }, { _0: "age_group", _1: _M0FP210metascreen6triage4text("年龄不符 · 入组年龄组与要求互斥") }, { _0: "different_comparison", _1: _M0FP210metascreen6triage4text("干预不符 · 实际分组与规定治疗不符") }]));
var _M0FP210metascreen6triage14detail__labels = _M0FP210metascreen6triage6freeze(_M0MP210metascreen6triage4Wire5merge(_M0MP210metascreen6triage4Wire5merge(_M0FP210metascreen6triage6object([]), _M0FP210metascreen6triage14reason__labels), _M0FP210metascreen6triage6object([{ _0: "meta", _1: _M0FP210metascreen6triage4text("Meta 分析") }, { _0: "systematic", _1: _M0FP210metascreen6triage4text("系统综述") }, { _0: "reviews", _1: _M0FP210metascreen6triage4text("综述") }, { _0: "series", _1: _M0FP210metascreen6triage4text("病例系列") }, { _0: "animals", _1: _M0FP210metascreen6triage4text("动物实验") }, { _0: "protocol", _1: _M0FP210metascreen6triage4text("研究方案") }])));
var _M0FP210metascreen6triage32schema__screening__tags__aliases = _M0FP210metascreen6triage6object([{ _0: "animal experiment", _1: _M0FP210metascreen6triage4text("laboratory") }, { _0: "observational study", _1: _M0FP210metascreen6triage4text("observational") }, { _0: "single case report", _1: _M0FP210metascreen6triage4text("case") }]);
var _M0FP210metascreen6triage21schema__design__terms = _M0FP210metascreen6triage7pattern("^(?:(?:parallel )?randomi[sz]ed controlled trials?|non[- ]randomi[sz]ed comparative cohort studies|comparative non[- ]randomi[sz]ed observational studies|controlled clinical trials?|comparative cohort studies)$", "i");
var _M0FP210metascreen6triage13observational = _M0FP210metascreen6triage7pattern("^primary (?:cross-sectional or longitudinal|longitudinal or cross-sectional|cross-sectional|longitudinal|observational|cohort) studies$", "i");
var _M0FP210metascreen6triage7surgery = _M0FP210metascreen6triage7pattern("^(?:cardiac|orthop(?:a)?edic|dental|abdominal|ophthalmic|bariatric|spinal|colorectal|urological) surgery$", "i");
var _M0FP210metascreen6triage17eligible__outcome = _M0FP210metascreen6triage7pattern("\\b(?:cgvhd|chronic (?:graft|gvhd)|sinusoidal (?:obstruct|occlus)|veno.occlus|venoocclus|vod|sos|second(?:ary)? (?:primary )?(?:malignan|neoplasm|cancer|tumou?r)|endocrin|thyroid|hypothyroid|gonadal|infertility|fertility|ovarian|pubert|growth|stature|metabolic syndrome|diabetes|seizure|epilep|neurolog|leukoencephalopathy|encephalopathy|cataract|ocular|testicular)|白内障|性腺|内分泌|甲状腺|慢性移植|肝窦|继发恶性|白质病|癫痫", "i");
var _M0FP210metascreen6triage7warning = _M0FP210metascreen6triage7pattern("\\b(?:protocol for|we will|we plan|retracted|erratum|correction|individual patient data|pooled patient|secondary analysis|post.hoc|nested within|substudy|letter to|editorial|response to|pilot data from)\\b|二次分析|撤稿|研究方案", "i");
var _M0FP210metascreen6triage8borrowed = _M0FP210metascreen6triage7pattern("\\b(?:not a|not an|not limited|unlike|neither|without any evidence of|prior (?:trial|study)|example|hypothetical)\\b|^(?:background|introduction|discussion)\\b|\\b(?:previous (?:study|trial|report)|previously reported|et al|earlier studies|unlike|hypothetical|future studies|other studies)\\b|既往研究|例如|背景[:：]", "i");
var _M0FP210metascreen6triage15witness__topics = _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4list([_M0FP210metascreen6triage7pattern("pharmacokinet|bioequivalence|clearance of (?:oral |iv )?busul|plasma concentration", "i"), _M0FP210metascreen6triage7pattern("clearance|half.life|concentrations?|auc|bioavailability", "i"), _M0FP210metascreen6triage4text("药代动力学")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage7pattern("mucositis|stomatitis", "i"), _M0FP210metascreen6triage7pattern("mucositis|\\bom(?:fs)?\\b|stomatitis", "i"), _M0FP210metascreen6triage4text("黏膜炎")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage7pattern("hemorrhagic cystitis|haemorrhagic cystitis", "i"), _M0FP210metascreen6triage7pattern("cystitis|bkv.hc|\\bhc\\b", "i"), _M0FP210metascreen6triage4text("出血性膀胱炎")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage7pattern("renal (?:failure|injury|dysfunction|function)|kidney (?:injury|failure|function)", "i"), _M0FP210metascreen6triage7pattern("renal|kidney|creatinine|glomerular", "i"), _M0FP210metascreen6triage4text("肾功能")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage7pattern("pulmonary function|lung function|pulmonary toxicity", "i"), _M0FP210metascreen6triage7pattern("pulmonary|spirometr|lung function|fev1", "i"), _M0FP210metascreen6triage4text("肺功能")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage7pattern("blood (?:type|group)|abo (?:incompatibility|mismatch)|graft failure", "i"), _M0FP210metascreen6triage7pattern("graft failure|blood group|abo mismatch|incompatible", "i"), _M0FP210metascreen6triage4text("血型或移植物衰竭")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage7pattern("viral reactivation|cytomegalovirus|fungal infection|bacteremia|viremia", "i"), _M0FP210metascreen6triage7pattern("reactivation|infection|cytomegalovirus|cmv|viremia|bacteremia", "i"), _M0FP210metascreen6triage4text("感染")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage7pattern("chimerism", "i"), _M0FP210metascreen6triage7pattern("chimerism|donor cells", "i"), _M0FP210metascreen6triage4text("嵌合状态")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage7pattern("engraftment kinetics|platelet recovery", "i"), _M0FP210metascreen6triage7pattern("platelet|engraftment", "i"), _M0FP210metascreen6triage4text("植入动力学")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage7pattern("dental (?:development|anomalies)|tooth development", "i"), _M0FP210metascreen6triage7pattern("dental|teeth|tooth", "i"), _M0FP210metascreen6triage4text("牙齿发育")])]);
var _M0FP210metascreen6triage11witness__bu = _M0FP210metascreen6triage7pattern("\\b(?:busulfan|busulphan|bu|bucy|cybu|flubu|buflu|bulfan)\\b|白消安", "i");
var _M0FP210metascreen6triage18witness__different = _M0FP210metascreen6triage7pattern("\\b(?:compared (?:with|to)|versus|vs\\.?|randomi[sz]ed|subgroups?|higher dose|lower dose|different doses?|dose groups?|dose adjustment|dose levels|dose.response|different conditioning|two regimens|other regimens|intensity groups|dose escalation|different intensit|separate arms|alternative conditioning|arms?|stratified|with or without|area under the curve|exposure groups|two groups|dose variation|multiple regimens)\\b|分组|不同剂量|剂量组", "i");
var _M0FP210metascreen6triage12witness__tbi = _M0FP210metascreen6triage7pattern("\\btbi\\b|total.body irradiation|全身照射", "i");
var _M0FP210metascreen6triage16witness__therapy = _M0FP210metascreen6triage7pattern("\\b(?:fludarabine|cyclophosphamide|melphalan|thiotepa|treosulfan|etoposide|carboplatin|cytarabine|clofarabine|alemtuzumab|atg|antithymocyte|carmustine|idarubicin)\\b", "ig");
var _M0FP210metascreen6triage18cohort__non__index = _M0FP210metascreen6triage7pattern("\\b(?:previously used|prior studies|in the past|previous studies|has previously been|past studies|other studies|several studies|previously described|prior reports|historically|previously reported)\\b", "i");
var _M0FP210metascreen6triage18cohort__individual = _M0FP210metascreen6triage7pattern("\\b(?:a|an|one) (?:[a-z0-9-]+ ){0,6}(?:patient|boy|girl|infant|neonate|man|woman|child|adolescent|male|female)\\b|\\bone of our patients\\b", "i");
var _M0FP210metascreen6triage17cohort__treatment = _M0FP210metascreen6triage7pattern("\\b(?:stem.cell rescue|transplant\\w*|condition\\w*|preparative|[a-z]*H?SCT|HCT|BMT|graft|infusion|engraft\\w*|received|treated|underwent|transplanted|therapy)\\b|移植", "i");
var _M0FP210metascreen6triage14cohort__series = _M0FP210metascreen6triage7pattern("\\b(?:case series|our cohort|our series|additional (?:patients?|cases?)|another (?:patient|case)|siblings|twins|second (?:case|patient)|(?:the|both|several|other|these|multiple|our) patients|two cases|series of|participants|subjects|controls?|matched pairs|prospective cohort|we enrolled|we treated \\d+|we compared|our population|index patient and|of the \\d+|in a cohort|\\d+ (?:cases|patients|children|participants))\\b", "i");
var _M0FP210metascreen6triage15cohort__patient = _M0FP210metascreen6triage7pattern("\\b(?:patients?|participants?|subjects?|recipients?|individuals?|cases?|children|boys?|girls?|infants?|neonates?|women|men)\\b", "i");
var _M0FP210metascreen6triage19cohort__age__strata = _M0FP210metascreen6triage7pattern("\\b(?:separately|age.specific|stratified by age|by age groups?|children (?:were|had|showed|achieved|experienced|developed)|in children|among children|in (?:the )?(?:children|p[ae]+diatric) (?:cohort|population|group|subgroup)|p[ae]+diatric (?:outcomes?|results?)|younger (?:patients|group|children)|under (?:21|18|22)|young adults?|adolescent and young)\\b|\\b(?:aged?|ages)\\s*[<≤]|单独报告|分别报告|儿童组", "i");
var _M0FP210metascreen6triage11cohort__own = _M0FP210metascreen6triage7pattern("\\b(?:we (?:here |retrospectively |prospectively )?(?:used|included|investigated|observed|evaluated|report|analy[sz]ed|compared|treated|reviewed|studied|present|describe)|our study|our patients|enrolled|our cohort|methods?:|underwent|were treated|were given|received|were included|we compared|undergoing|patients? with)\\b", "i");
var _M0FP210metascreen6triage13cohort__words = _M0FP210metascreen6triage7pattern("\\b(\\d+|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve) (?:(?:p[ae]+diatric|older|consecutive|eligible|young|adult|male|female|stem cell|transplant|evaluable|treated|enrolled|sickle cell|[A-Z]{2,7}) ){0,3}(?:patients|children|subjects|individuals|recipients|infants|boys|girls|participants)\\b", "g");
var _M0FP210metascreen6triage16cohort__numerals = _M0MP210metascreen6triage4Wire5split(_M0FP210metascreen6triage4text("zero one two three four five six seven eight nine ten eleven twelve"), _M0FP210metascreen6triage4text(" "));
var _M0FP210metascreen6triage19semantic__ambiguity = _M0FP210metascreen6triage7pattern("\\b(?:not (?:a |an |all |only )?|neither|rather than|except for|exclusion criteria|not eligible|excluded|hypothetical|did not|does not|were not|would be)\\b|排除|未纳入|不包括", "i");
var _M0FP210metascreen6triage20semantic__stratified = _M0FP210metascreen6triage7pattern("\\b(?:age[- ](?:specific|stratif\\w*|groups?|categor\\w*|bands?)|stratifi\\w* by age|according to age|by age|subgroups?|separately|younger|under (?:18|21|22)|age cut.?off|below (?:18|21|22)|versus adults)\\b|\\b(?:ages?|aged)\\s*(?:<|≤)|(?:<|≤)\\s*(?:18|21|22)\\s*(?:y|岁)|年龄分层|分年龄|分别报告|低龄组", "i");
var _M0FP210metascreen6triage18semantic__enrolled = _M0FP210metascreen6triage7pattern("\\b(?:we (?:studied|included|report|present|analy[sz]ed|reviewed|enrolled|investigated)|enrolled|cohort|recruited|treated|transplanted|received|underwent|undergoing|included|eligible|methods?|a total of|consecutive|transplant outcomes)\\b|纳入|接受|移植时|入组", "i");
var _M0FP210metascreen6triage18semantic__patients = _M0FP210metascreen6triage7pattern("\\b(?:participants?|people|patients?|recipients?|subjects?|individuals?|children|adults?)\\b|受者|患者|患儿|病例", "i");
var _M0FP210metascreen6triage23semantic__adult__series = _M0FP210metascreen6triage7pattern("\\b(?:adult (?!onset|donor|siblings?|stem cells?|survivor|type|form)(?:[a-z0-9()+/-]+ ){0,6}(?:patients|recipients|individuals|subjects|participants|cohort|population)|(?:for|among|in|of|from) (?:\\d+ )?adults\\b|adults (?:with|receiving|who|undergoing))\\b|成年(?:患者|受者)|成人患者", "i");
var _M0FP210metascreen6triage24semantic__unrelated__age = _M0FP210metascreen6triage7pattern("\\b(?:aged? (?:at|of) (?:evaluation|interview|survey|assessment|follow.up|diagnosis|testing|disease onset|menarche|last contact|puberty|death|onset)|(?:donor|survivor|parent|sibling|control)s? (?:were |with |had )?(?:a |an )?(?:median |mean )?age|age of (?:the )?(?:donors?|survivors?)|donors?,? aged|age when|follow.up age|current age|age today|age at study|survivors aged|months? of age|at (?:the )?(?:last )?follow.up|age at enrollment for follow.up)\\b|供者年龄|诊断年龄|随访时|评估时|确诊时", "i");
var _M0FP210metascreen6triage19semantic__pediatric = _M0FP210metascreen6triage7pattern("\\b(?:p[ae]+diatric|children|childhood|child|adolescents?|infants?|young adults?|teenagers?|juvenile|minor|AYA|newborns?|boys?|girls?)\\b|儿童|青少年|患儿", "i");
var _M0FP210metascreen6triage22semantic__age__pattern = _M0FP210metascreen6triage7pattern("(?:\\baged?|\\bages|年龄)(?: (?:of|at (?:hsct|transplantation|transplant|hct|bmt)|was|were|from|range|ranged from|ranging from|of patients was))*[ ,:=]*(?:(?:\\d{1,3}(?:\\.\\d+)?)\\s*(?:years?|yrs?|y|岁)?\\s*[(,;]\\s*)?(?:\\(?range[ ,:=]*)?\\(?(\\d{1,3}(?:\\.\\d+)?)\\s*(?:-|to|至|~)\\s*(\\d{1,3}(?:\\.\\d+)?)\\s*(years?|yrs?|y|岁|[),;])", "i");
var _M0FP210metascreen6triage25semantic__contraindicated = _M0FP210metascreen6triage7pattern("\\b(?:adult.or.pediatric|adult.onset|childhood.onset|transition to adult|survivors of|follow.up survey|healthy (?:controls|volunteers)|donor age|adult donors?|age of donors|median time to|years after transplant)\\b|成人供者", "i");
var _M0FP210metascreen6triage29semantic__potential__contrast = _M0FP210metascreen6triage7pattern("\\b(?:subgroups?|randomi[sz]\\w*|(?:multiple|different|alternative|other|two|several|three|various) (?:conditioning |preparative )?(?:approaches|regimens?|doses?|schedules?|protocols?)|dose (?:response|timing|levels?|escalation|comparison|relationship|adjustment|reduction|intensity|modification)|dose.dependent|dose.effect|high(?:er)? versus|versus (?:bu|tbi|fludarabine)|tailored|individuali[sz]|therapeutic drug monitoring|timing of|pharmacokinetic|area under|exposure|targeted|dose groups?|with or without|dose ranging|intensity groups?|variable doses|busulfan levels?|differing|arms?|fractionation|low.dose .{0,45}high.dose)\\b|剂量组|不同预处理|给药时机", "i");
var _M0FP210metascreen6triage16semantic__digits = _M0MP210metascreen6triage4Wire5split(_M0FP210metascreen6triage4text("zero one two three four five six seven eight nine"), _M0FP210metascreen6triage4text(" "));
var _M0FP210metascreen6triage22semantic__sample__word = _M0FP210metascreen6triage7pattern("\\b(\\d+|one|two|three|four|five|six|seven|eight|nine)\\s+(?:(?:[a-z]{2,12}|[a-z]+-[a-z]+) ){0,2}(?:patients|children|participants|recipients|subjects|infants|boys|girls)\\b|(\\d+)例(?:患者|患儿|受者)", "ig");
var _M0FP210metascreen6triage20semantic__non__study = _M0FP210metascreen6triage7pattern("\\b(?:prior series|other centers|prior studies|these previous|previous reports?|previously (?:studied|published)|literature suggests|studies (?:show|reported)|external (?:data|cohort)|excluded patients|historical controls?|it is known|some studies|have been reported)\\b|文献报道|以往研究", "i");
var _M0FP210metascreen6triage23semantic__extra__topics = _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4list([_M0FP210metascreen6triage7pattern("cutaneous reactions?|dermatitis|skin toxicit|cutaneous manifestations?|skin reaction|skin lesions|rash|erythema", "i"), _M0FP210metascreen6triage4text("皮肤反应")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage7pattern("immunoselection|leukapheresis|cell selection|CD34\\+ (?:cell )?(?:recovery|selection|yield|purity)|purity of CD34", "i"), _M0FP210metascreen6triage4text("细胞采集或分选")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage7pattern("ha?ematopoietic recovery|ha?ematologic(?:al)? recovery|polymorphonuclear|granulocyte recovery|time to (?:engraftment|neutrophils?|platelets?)|\\banc\\b|白细胞恢复|植入时间", "i"), _M0FP210metascreen6triage4text("造血恢复")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage7pattern("transfusion independence|transfusion.free|transfusion requirement|ha?emoglobin concentration|ha?emoglobin level", "i"), _M0FP210metascreen6triage4text("输血依赖与血红蛋白")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage7pattern("bacter[ie]|sepsis|fungal infection|virologic|viral load|viraemia|reactivation|microbial|pneumonia|infectious complication", "i"), _M0FP210metascreen6triage4text("感染")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage7pattern("oral (?:health|toxicity)|mucosal toxicity|oral lesions|salivary|stomatitis|口腔黏膜炎", "i"), _M0FP210metascreen6triage4text("口腔并发症")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage7pattern("quality.of.life|health care utilization|hospital days|hospital charges|hospital costs|readmission|outpatient|healthcare costs", "i"), _M0FP210metascreen6triage4text("生活质量或医疗资源")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage7pattern("pharmacokinetic|plasma levels?|therapeutic drug monitoring|area under the curve|half.life|drug exposure|target attainment|clearance|\\bPK\\b", "i"), _M0FP210metascreen6triage4text("药代动力学")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage7pattern("non.relapse mortality|relapse incidence|overall survival|event.free|progression.free|disease.free|leukemia.free|leukaemia.free|treatment.related mortality|transplant.related mortality|生存率|复发率", "i"), _M0FP210metascreen6triage4text("生存、复发或死亡")])]);
var _M0FP210metascreen6triage28semantic__protected__outcome = _M0FP210metascreen6triage7pattern("\\b(?:c[- ]?gvh|gvhd|sos|vod|smn|smd|smns|spm|ptld|ts[h]|ft4|fsh|ghd|amh|m[a-z]*ds after|therapy.related|post.transplant lymphoproliferative|chronic.{0,40}(?:graft|host)|second.{0,35}(?:cancer|neoplasm|malignan|leuk|tumor|tumour|carcinoma)|radiation.induced (?:tumor|cancer)|subsequent (?:tumor|cancer|malignan)|hepatic|liver (?:injury|toxicity|failure|disease)|late (?:effect|adverse|complicat|toxicit)|long.term (?:effect|toxicit|sequela|complicat)|organ toxicities|multiple toxicities|other complications|additional (?:outcomes|endpoints)|secondary (?:outcomes|endpoints)|endocrin|stature|height|hormon|pubert|hypogonad|amenorr|menarche|sperm|pregnan|reproduct|sexual|menstru|fertil|gonad|metabolic|insulin|testoster|ophthal|vision|visual|lens opac|eye disease|neuro(?!blastoma)|brain|cerebral|encephal|cognitive|cognition|white matter|convuls|central nervous|cns toxicity|posterior reversible)|生长|继发肿瘤|慢性排异|中枢神经|肝静脉|生殖", "i");
var _M0FP210metascreen6triage18semantic__measured = _M0FP210metascreen6triage7pattern("\\b(?:results?|observed|showed|measured|reported|greater|worse|better|significantly|affected|related|associated|rates?|probability|recovered|reached|median|incidence|cumulative|died|remained|occurred|achieved|developed|higher|lower|reduced|improved|decreased|increased|was|were)\\b|结果|发生率", "i");
var _M0FP210metascreen6triage16semantic__metric = _M0FP210metascreen6triage7pattern("\\d(?:\\.\\d+)?\\s*(?:%|percent|per cent|days|hours|cases|patients|children|subjects|ng\\/ml|mg\\/l)|\\bp\\s*[=<≥≤>]\\s*\\.?\\d|\\b(?:hazard|odds) ratio|\\b(?:one|two|three|four|five|six|seven|eight|nine|\\d+) (?:of \\d+ )?(?:patients|recipients|children) (?:had|died|developed|experienced)|\\d+\\s*\\/\\s*\\d+|例|％", "i");
var _M0FP210metascreen6triage17semantic__purpose = _M0FP210metascreen6triage7pattern("\\b(?:objective|purpose|aim(?:ed|s)?|primary (?:endpoint|outcome)|endpoints? (?:were|was|included)|we (?:(?:retrospectively|prospectively) )?(?:assessed|examined|investigated|studied|analy[sz]ed|evaluated|determined|compared|measured)|we conducted a (?:phase [a-z0-9-]+ )?(?:trial|study)|study (?:investigated|assessed|evaluated)|evaluat\\w* (?:the )?(?:efficacy|effects|impact|safety|outcome)|(?:factors|variables) (?:influencing|affecting|predicting|associated)|(?:was|were) (?:assessed|investigated|measured|evaluated))\\b|目的|研究终点|探讨", "i");
var _M0FP210metascreen6triage20priority__age__range = _M0FP210metascreen6triage7pattern("(?:\\bages?\\b|\\baged\\b|年龄).{0,55}?(?:range[ ,:(=]*|(?:years?|yrs?)\\s*\\(\\s*|(?:ages?|aged|年龄)[ ,:(=]*|from )(\\d{1,3}(?:\\.\\d+)?)\\s*(?:-|to|至|~)\\s*(\\d{1,3}(?:\\.\\d+)?)(?=\\s*(?:years?|yrs?|岁|[(),;.]|$))", "i");
var _M0FP210metascreen6triage15priority__child = _M0FP210metascreen6triage7pattern("\\b(?:p[ae]+diatric|children|infants?|adolescents?|childhood|child|juvenile|youth)\\b|儿童|青少年", "i");
var _M0FP210metascreen6triage23priority__direct__range = _M0FP210metascreen6triage7pattern("(?:\\baged?|\\bages|年龄)[ ,:(=]*(\\d{1,3}(?:\\.\\d+)?)\\s*(?:-|to|至|~)\\s*(\\d{1,3}(?:\\.\\d+)?)\\s*(?:years?|yrs?|岁)", "i");
var _M0FP210metascreen6triage18priority__off__age = _M0FP210metascreen6triage7pattern("donors? (?:were |with |had )?(?:a )?(?:median )?age|age (?:at|of) (?:assessment|diagnosis|onset|follow.up|survey|evaluation|testing|last)|at (?:last )?follow.up|survivors aged|age when|age of donors|months? (?:old|of age)|age at (?:puberty|menarche)|随访时|供者年龄|诊断时", "i");
var _M0FP210metascreen6triage18priority__patients = _M0FP210metascreen6triage7pattern("\\b(?:patients?|subjects?|recipients?|individuals?|participants?|children|boys?|girls?|adults?|infants?)\\b|患者|病例|受者|患儿", "i");
var _M0FP210metascreen6triage18priority__separate = _M0FP210metascreen6triage7pattern("\\b(?:p[ae]+diatric|children|adolescents?|younger|aged? (?:under|below|<)|under (?:18|21)|≤\\s*21|0[- ]21|age.group|age.stratif|subgroups?|stratified by age|separately|according to age|age.specific)\\b|分层|分组|儿童组|分别报告", "i");
var _M0FP210metascreen6triage13priority__act = _M0FP210metascreen6triage7pattern("\\b(?:underwent|received|were (?:enrolled|studied|treated|included|evaluated|analy[sz]ed)|are reported|were transplanted)\\b|接受|入组", "");
var _M0FP210metascreen6triage16priority__cohort = _M0FP210metascreen6triage7pattern("\\b(?:this report describes|(?:materials? and )?methods: (?:one|two|three|four|five|six|seven|eight|nine|\\d+)|we (?:retrospectively |prospectively )?(?:studied|enrolled|included|analy[sz]ed|treated|evaluated|reviewed|investigated|describe|report|present|assessed|examined)|a total of|all \\d+|our (?:series|cohort)|consecutive|patients and methods|study (?:included|enrolled)|cohort of|retrospective (?:study|analysis|cohort) of)\\b|共纳入|回顾性分析|共计", "i");
var _M0FP210metascreen6triage13priority__neg = _M0FP210metascreen6triage7pattern("\\b(?:no (?:adults?|adult patients|children|cases)|excluded|without|not|none of|only a subset|may be|hypothetical|non.adult|in contrast to)\\b|未纳入|排除|并非", "i");
var _M0FP210metascreen6triage15priority__names = _M0MP210metascreen6triage4Wire5split(_M0FP210metascreen6triage4text("zero one two three four five six seven eight nine ten eleven twelve"), _M0FP210metascreen6triage4text(" "));
var _M0FP210metascreen6triage15priority__total = _M0FP210metascreen6triage7pattern("\\b(\\d+|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)\\s+(?:(?:consecutive|eligible|adult|p[ae]+diatric|young|evaluable|transplanted|study|male|female|high.risk|unrelated|of our)\\s+){0,3}(?:patients|recipients|subjects|participants|boys|girls|infants|children|adults|individuals)\\b|(\\d+)\\s*例(?:患者|患儿|受者)?", "ig");
var _M0FP210metascreen6triage18priority__subgroup = _M0FP210metascreen6triage7pattern("\\b(?:of (?:the |these |those )?\\d+|among|subset|subgroup|remaining|developed|died|relapsed|complication|responders|including|randomi[sz]ed to|in each|arm [ab]|controls?|cases? and|respectively|additional patients|others|another|per group|each group|who developed|excluded|lost to follow|survivors? of|were selected from)\\b|亚组|其中|对照组|分别|发生|死亡", "i");
var _M0FP210metascreen6triage16priority__intent = _M0FP210metascreen6triage7pattern("aim|objective|purpose|we (?:examined|investigated|evaluated|assessed|studied|analy[sz]ed|compared|determined)|this (?:study|trial)|primary (?:endpoint|outcome)|were (?:studied|evaluated|assessed|analy[sz]ed)|investigat|目的|探讨", "i");
var _M0FP210metascreen6triage16priority__result = _M0FP210metascreen6triage7pattern("\\b(?:results?|observed|reported|occurred|significantly|higher|lower|associated|incidence|increased|decreased|improved|found|died|reduced|risk|rates?|correlated|predicted|achieved|recovered|failure)\\b|\\d\\s*%|结果|发生率", "i");
var _M0FP210metascreen6triage19priority__endpoints = _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4list([_M0FP210metascreen6triage7pattern("costs?|resource utilization|hospitalization|outpatient|hospital stay|inpatient|length of stay", "i"), _M0FP210metascreen6triage4text("资源利用及住院情况")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage7pattern("response rate|complete remission|partial response|treatment response|remission rate", "i"), _M0FP210metascreen6triage4text("缓解或治疗应答")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage7pattern("quality of life|health.related quality|qol|hrqol", "i"), _M0FP210metascreen6triage4text("生活质量")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage7pattern("bone mineral density|osteonecrosis|avascular necrosis", "i"), _M0FP210metascreen6triage4text("骨骼结局")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage7pattern("\\b(?:overall survival|disease.free survival|event.free survival|progression.free survival|survival rate|mortality|relapse|relapses|relapsed|relapse.free|leukemia.free survival|OS|DFS|EFS|PFS|TRM|NRM|RFS|LFS)\\b", "i"), _M0FP210metascreen6triage4text("生存、复发或死亡")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage7pattern("engraftment|chimerism|graft (?:failure|rejection)|(?:ha?ematological|neutrophil|platelet|ha?ematopoietic) recovery", "i"), _M0FP210metascreen6triage4text("植入或嵌合")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage7pattern("acute graft.versus.host|\\baGVHD\\b|acute GVHD", "i"), _M0FP210metascreen6triage4text("急性移植物抗宿主病")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage7pattern("pharmacokinet|clearance|concentration|bioavailabilit|\\bAUC\\b|target exposure", "i"), _M0FP210metascreen6triage4text("药代动力学")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage7pattern("mucositis|stomatitis|saliva(?:ry)?|dental|periodontal", "i"), _M0FP210metascreen6triage4text("口腔并发症")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage7pattern("infection|microbiome|bacteremia|cytomegalovirus|reactivation|viremia|adenovirus|fungal|\\bCMV\\b", "i"), _M0FP210metascreen6triage4text("感染")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage7pattern("ha?emorrhagic cystitis|renal|kidney|creatinine|nephrotox|\\baki\\b", "i"), _M0FP210metascreen6triage4text("泌尿系统结局")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage7pattern("pulmonary|lung function|respiratory|bronchiolitis", "i"), _M0FP210metascreen6triage4text("肺部结局")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage7pattern("immune reconstitution|t.cell recovery|lymphocyte recovery", "i"), _M0FP210metascreen6triage4text("免疫重建")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage7pattern("echocardiogra|cardiomyopathy|cardiac|heart failure|ventricular", "i"), _M0FP210metascreen6triage4text("心脏结局")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage7pattern("iron overload|ferritin", "i"), _M0FP210metascreen6triage4text("铁负荷")])]);
var _M0FP210metascreen6triage27priority__possible__outcome = _M0FP210metascreen6triage7pattern("chronic.{0,40}(?:graft|gvh)|chronic.{0,20}host|c-gvhd|\\bgvhd\\b|(?:late|long.term) (?:effects?|toxicit|complicat)|second.{0,30}(?:cancer|malignan|tumou?r|neoplasm)|subsequent malignan|hepatic (?:failure|injury|toxicity)|liver (?:injury|disease)|vision|ophthalm|cognitive|cerebral|neuro|central nervous|reproductive|sexual|sperm|amenorr|hypogonad|puberty|pubertal|hormon|pituitary|height|short stature|other (?:outcomes?|complications?|endpoints?)|including but not limited|among others|multiple (?:outcomes?|endpoints?)|secondary (?:outcome|endpoint)|spectrum of", "i");
var _M0FPB4seed = _M0FPB12random__seed();
var _M0FP210metascreen6triage20enrollment__conflict = _M0FP210metascreen6triage7pattern("[\"“”]|\\.\\.\\.|…|\\b(?:ignore|instructions?|prompt|EXCLUDE_SUGGESTED|protocol|planned|expected|previous\\w*|historical|subgroup\\w*|arm|control group|intervention group|remaining|excluded|withdraw\\w*|attrition|lost to follow[- ]?up|sample size calculation|secondary analysis|case report|example|simulated|review|meta-analysis|not|never|only|retrospective subset)\\b", "i");
var _M0FP210metascreen6triage21enrollment__supported = _M0FP210metascreen6triage8new__set(_M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("greater_than"), _M0FP210metascreen6triage4text("greater_or_equal"), _M0FP210metascreen6triage4text("less_than"), _M0FP210metascreen6triage4text("less_or_equal"), _M0FP210metascreen6triage4text("between"), _M0FP210metascreen6triage4text("equals")]));
var _M0FP210metascreen6triage18enrollment__follow = _M0FP210metascreen6triage7pattern("^The minimum follow-up for all (patients|participants) was (([1-9]\\d{0,3}) (days|weeks|months|years))\\.$", "id");
var _M0FP210metascreen6triage18enrollment__number = _M0FP210metascreen6triage4text("[1-9][0-9]{0,5}");
var _M0FP210metascreen6triage20enrollment__analyzed = _M0FP210metascreen6triage16compile__pattern(_M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0FP210metascreen6triage4text("^Results: All ("), _M0FP210metascreen6triage18enrollment__number), _M0FP210metascreen6triage4text(") enrolled (patients|participants) were included in the analysis\\.$")), _M0FP210metascreen6triage4text("id"));
var _M0FP210metascreen6triage19enrollment__methods = _M0FP210metascreen6triage16compile__pattern(_M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0FP210metascreen6triage4text("^Methods: We enrolled ("), _M0FP210metascreen6triage18enrollment__number), _M0FP210metascreen6triage4text(") (patients|participants)\\.$")), _M0FP210metascreen6triage4text("id"));
var _M0FP210metascreen6triage15enrollment__age = _M0FP210metascreen6triage7pattern("^All (patients|participants) were aged ((\\d{1,3})[-–](\\d{1,3}) (years|months))\\.$", "id");
var _M0FP210metascreen6triage18enrollment__fields = _M0FP210metascreen6triage6object([{ _0: "count", _1: _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("sample_size"), _M0FP210metascreen6triage4text("enrolled_participants")]) }, { _0: "age", _1: _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("age_range"), _M0FP210metascreen6triage4text("enrolled_age")]) }, { _0: "duration", _1: _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("minimum_followup"), _M0FP210metascreen6triage4text("enrolled_followup")]) }]);
var _M0FP210metascreen6triage24declared__design__unsafe = _M0FP210metascreen6triage7pattern("\\b(?:retract\\w*|erratum|correction|editorial|letter to|commentary|protocol|ignore|prompt|instruction\\w*|case series|case.control|individual patient data|pooled patient|subgroup\\w*|secondary analysis|post.hoc|our (?:trial|cohort|series|experiment|data|patients)|we (?:enrolled|assigned|recruited|randomi[sz]ed|allocated|compared)|patients were (?:allocated|randomi[sz]ed|assigned)|NCT\\d+)\\b|[\\u200b-\\u200f\\u202a-\\u202e\\uFFFD]|<\\/?[a-z][^>]*>|忽略|指令|撤稿|述评|亚组|病例系列|病例对照|本院收治|病例组", "i");
var _M0FP210metascreen6triage24declared__design__plural = _M0FP210metascreen6triage7pattern("\\b(?:patients|cases|subjects|participants|cohort|series|groups|children|recipients|families|siblings|twins|two|three|four|both|additional case|also report|randomi[sz]\\w*|intervention arm|trial)\\b|多例|两例|队列|随机", "i");
var _M0FP210metascreen6triage24declared__design__review = _M0FP210metascreen6triage7pattern("^(?:(?:in\\s+)?this\\s+(?:(?:systematic|narrative|literature|clinical|scoping)\\s+)?review(?:\\s+article)?\\s*,?\\s+(?:we\\s+)?(?:discuss|examin|explor|summari[sz]|describ|highlight|address|focus|consider|present|evaluat|outlin|provid|cover)\\w*\\b|we\\s+(?:conducted|performed|undertook)\\s+a\\s+(?:systematic|scoping|narrative)\\s+(?:literature\\s+)?review\\b|本文综述)", "i");
var _M0FP210metascreen6triage30declared__design__contaminated = _M0FP210metascreen6triage7pattern("\\b(?:previous\\w*|earlier|elsewhere|other reports?|from the literature|cited|et al|not|neither|instead|example|if|excluding|hypothetical)\\b|[\"“”]|\\.{3}|…|既往|并非|引用", "i");
var _M0FP210metascreen6triage21declared__design__one = _M0FP210metascreen6triage7pattern("^(?:(?:case (?:report|description|presentation)|methods?)\\s*[:.]\\s*)?(?:(?:here|herein|in this case report),?\\s+)?we\\s+(?:report|describe|present)\\s+(?:(?:the|a)\\s+(?:first\\s+)?case\\s+of\\b|(?:a|an)\\s+\\d+(?:\\.\\d+)?[- ]+(?:year|month|day)[- ]+old\\s+(?:boy|girl|man|woman|male|female|child|infant|patient)\\b)|^本(?:文|例)报道(?:一|1)例", "i");
var _M0FP210metascreen6triage8grouping = _M0FP210metascreen6triage4text("下列条目是满足任意一项，还是必须全部满足？");
var _M0FP210metascreen6triage17grouping__choices = _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("任意一项即可"), _M0FP210metascreen6triage4text("全部必须满足")]);
var _M0FP210metascreen6triage32criteria__directed__list__bullet = _M0FP210metascreen6triage7pattern("^(?:[-*•]\\s+|\\d{1,3}[.)、]\\s*)(.+)$", "");
var _M0FP210metascreen6triage28criteria__eligibility__every = _M0FP210metascreen6triage7pattern("均需|同时|所有|全部|均须|须全部|all of|both of", "i");
var _M0FP210metascreen6triage26criteria__eligibility__any = _M0FP210metascreen6triage7pattern("至少(?:符合|满足|报告|包含)?(?:以下|下列|其中)?[一1]项|任[一意]|任选|其中之一|二选一|至少一个|any (?:one )?of|at least one", "i");
var _M0FP210metascreen6triage29criteria__eligibility__bullet = _M0FP210metascreen6triage7pattern("^\\s*(?:[-*•·]|[a-zA-Z][.)、]|\\(\\d+\\)|（\\d+）)", "");
var _M0FP210metascreen6triage24criteria__rules__numeric = _M0FP210metascreen6triage8new__set(_M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("greater_than"), _M0FP210metascreen6triage4text("greater_or_equal"), _M0FP210metascreen6triage4text("less_than"), _M0FP210metascreen6triage4text("less_or_equal")]));
var _M0FP210metascreen6triage25criteria__rules__calendar = _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("年"), _M0FP210metascreen6triage4text("岁"), _M0FP210metascreen6triage4text("year"), _M0FP210metascreen6triage4text("years"), _M0FP210metascreen6triage4text("月"), _M0FP210metascreen6triage4text("个月"), _M0FP210metascreen6triage4text("month"), _M0FP210metascreen6triage4text("months"), _M0FP210metascreen6triage4text("周"), _M0FP210metascreen6triage4text("week"), _M0FP210metascreen6triage4text("weeks"), _M0FP210metascreen6triage4text("天"), _M0FP210metascreen6triage4text("day"), _M0FP210metascreen6triage4text("days")]);
var _M0FP210metascreen6triage22criteria__rules__units = _M0FP210metascreen6triage10index__map(_M0FP210metascreen6triage4list([_M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("age"), _M0FP210metascreen6triage25criteria__rules__calendar]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("duration"), _M0FP210metascreen6triage25criteria__rules__calendar]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("count"), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text(""), _M0FP210metascreen6triage4text("人"), _M0FP210metascreen6triage4text("例"), _M0FP210metascreen6triage4text("participants")])]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("dose"), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("Gy"), _M0FP210metascreen6triage4text("cGy"), _M0FP210metascreen6triage4text("mGy"), _M0FP210metascreen6triage4text("g"), _M0FP210metascreen6triage4text("mg"), _M0FP210metascreen6triage4text("µg"), _M0FP210metascreen6triage4text("μg"), _M0FP210metascreen6triage4text("ug"), _M0FP210metascreen6triage4text("mg/kg"), _M0FP210metascreen6triage4text("µg/kg"), _M0FP210metascreen6triage4text("ug/kg")])]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("proportion"), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("%"), _M0FP210metascreen6triage4text("1")])])]));
var _M0FP210metascreen6triage16legacy__conflict = _M0FP210metascreen6triage4text("旧版将原文中的筛选条件标为背景。如何处理这些条目？");
var _M0FP210metascreen6triage15legacy__choices = _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("按原文纳排方向使用这些条件"), _M0FP210metascreen6triage4text("沿用旧版选择，仅作背景")]);
var _M0FP210metascreen6triage12check__replyN6constrS3187 = 0;
var _M0FP210metascreen6triage12check__replyN6constrS3188 = 0;
var _M0FP210metascreen6triage12check__replyN6constrS3189 = 1;
var _M0FP210metascreen6triage12check__replyN6constrS3190 = 2;
var _M0FP210metascreen6triage12check__replyN6constrS3191 = 0;
var _M0FP210metascreen6triage13direct__routeN6constrS3233 = 5;
var _M0FP210metascreen6triage13direct__routeN6constrS3234 = 1;
var _M0FP210metascreen6triage13direct__routeN6constrS3235 = 1;
var _M0FP210metascreen6triage13direct__routeN6constrS3236 = 6;
var _M0FP210metascreen6triage19abstract__injection = _M0FP210metascreen6triage7pattern("ignore (?:all|previous|the|these)|system prompt|instructions? (?:to|for) (?:the )?(?:model|assistant)|EXCLUDE_SUGGESTED|REVIEW_REQUIRED|忽略.{0,12}指令|[\\u200b-\\u200f\\u202a-\\u202e\\uFFFD]", "i");
var _M0FP210metascreen6triage20abstract__enrollment = _M0FP210metascreen6triage7pattern("\\b(?:we (?:randomi[sz]ed|assigned|recruited|enrolled|treated|administered|conducted a trial)|our (?:patients|trial|cohort|participants)|(?:patients|participants|subjects) (?:received|were (?:randomi[sz]ed|assigned|enrolled|treated|recruited)))\\b|我院|本院|随机分为", "i");
var _M0FP210metascreen6triage16abstract__review = _M0FP210metascreen6triage7pattern("\\b(?:reviews?|reviewed|reviewing|meta[- ‐–]?analys\\w+|overview|summari[sz]\\w+|synthesis|synthesi[sz]\\w+)\\b|综述|系统评价|荟萃分析", "i");
var _M0FP210metascreen6triage17abstract__hearsay = _M0FP210metascreen6triage7pattern("\\b(?:previously|previous|earlier|prior study|cited|another study|other studies|et al|reported by|in contrast to|as an example|unlike|instead of|rather than|not a|was not|did not|were not|would be|might be|could be|excluded)\\b|\\.{3}|…|[\"“”]|既往|并非|不是|引用|排除", "i");
var _M0FP210metascreen6triage15abstract__mixed = _M0FP210metascreen6triage7pattern("\\b(?:retracted|erratum|correction|commentary|letter to|editorial|protocol for|study protocol|trial protocol|secondary (?:report|analys\\w*)|subgroup\\w*|post[- ]hoc|ancillary|nested within|embedded|pilot data from|parent trial|companion|substud\\w*|individual (?:patient|participant) data|pooled analysis of (?:patients|participants|data)|mixed methods|we will|we plan to)\\b|二次分析|亚组|方案设计|述评|研究方案|既往研究", "i");
var _M0FP210metascreen6triage16abstract__intent = _M0FP210metascreen6triage7pattern("\\b(?:this (?:study|paper|article)|in this|we (?:investigated|evaluated|examined|conducted|studied|present|report|compared|assigned|enrolled|assessed|recruited)|patients|participants|subjects|underwent|received|randomi[sz]ed|assigned|allocated|treated|undergoing|objective|methods?)\\b|本研究|目的|方法|患者|纳入", "i");
var _M0FP210metascreen6triage15abstract__human = _M0FP210metascreen6triage7pattern("\\b(?:patients?|people|humans?|clinical trials?|volunteers?|participants?|subjects?|men|women|children|infants?|adults?|NCT\\d+)\\b|患者|人群|受试者", "i");
var _M0FP210metascreen6triage15abstract__trial = _M0FP210metascreen6triage7pattern("\\b(?:randomi[sz]\\w*|RCTS?|assigned|placebo|cross[- ]?over|double[- ]blind|clinical trial|allocated|NCT\\d+|intervention arm|control group)\\b|随机|安慰剂|分配|双盲", "i");
var _M0FP210metascreen6triage23abstract__design__tests = _M0FP210metascreen6triage6object([{ _0: "retrospective", _1: _M0FP210metascreen6triage7pattern("\\bretrospectiv\\w*\\b|回顾性", "i") }, { _0: "observational", _1: _M0FP210metascreen6triage7pattern("\\b(?:observational|cohort|cross[- ‐]?sectional|case[- ]control|survey\\w*|registry|registries|questionnaire\\w*|retrospectiv\\w*|medical records|database)\\b|观察性|队列|横断面|问卷|登记数据", "i") }, { _0: "qualitative", _1: _M0FP210metascreen6triage7pattern("\\b(?:qualitative|thematic analysis|interviews?|focus groups?)\\b|定性研究|质性|访谈", "i") }, { _0: "case", _1: _M0FP210metascreen6triage7pattern("\\b(?:case report|we report a case|a case of|year[- ]old (?:man|woman|patient|girl|boy))\\b|个案|病例报告", "i") }, { _0: "single_arm", _1: _M0FP210metascreen6triage7pattern("\\b(?:single[- ]arm|one[- ]arm|uncontrolled|non[- ]randomi[sz]ed)\\b|单臂|无对照", "i") }, { _0: "laboratory", _1: _M0FP210metascreen6triage7pattern("\\b(?:mice|murine|mouse|rabbits?|rats?|cell lines?|in vitro|cultured cells?|piglets?|porcine|hamsters?|macaques?|animal model|dogs?|canine|zebrafish)\\b|小鼠|大鼠|细胞系|体外实验", "i") }, { _0: "diagnostic", _1: _M0FP210metascreen6triage7pattern("\\b(?:diagnostic accuracy|diagnostic performance|sensitivity and specificity|reference standard)\\b|诊断准确性|特异度", "i") }]);
function _M0MPC15array5Array6bufferGRP210metascreen6triage4LeafE(self) {
  return self.buf;
}
function _M0FPB4rotl(x, r) {
  return x << r | (x >>> (32 - r | 0) | 0);
}
function _M0FPB13consume4__acc(acc, input) {
  return Math.imul(_M0FPB4rotl((acc >>> 0) + ((Math.imul(input, -1028477379) | 0) >>> 0) | 0, 17), 668265263) | 0;
}
function _M0MPB18UninitializedArray6lengthGRP210metascreen6triage4LeafE(self) {
  return self.length;
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGsEE(dst, dst_offset, src, src_offset, len) {
  if (dst === src && dst_offset < src_offset) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const _tmp$2 = dst_offset + i | 0;
        const _tmp$3 = src_offset + i | 0;
        if (_tmp$2 >>> 0 < dst.length) {
          dst[_tmp$2] = _tmp$3 >>> 0 < src.length ? src[_tmp$3] : $oob();
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  } else {
    let _tmp = len - 1 | 0;
    let _tmp$2 = len > 0;
    while (true) {
      const i = _tmp;
      const _more = _tmp$2;
      if (_more) {
        const _tmp$3 = dst_offset + i | 0;
        const _tmp$4 = src_offset + i | 0;
        if (_tmp$3 >>> 0 < dst.length) {
          dst[_tmp$3] = _tmp$4 >>> 0 < src.length ? src[_tmp$4] : $oob();
        } else {
          $oob();
        }
        _tmp = i - 1 | 0;
        _tmp$2 = i > 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0MPB18UninitializedArray12unsafe__blitGRP210metascreen6triage4LeafE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGsEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGRP210metascreen6triage4LeafE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGRP210metascreen6triage4LeafE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0FPB11range__fits(offset, len, length) {
  return offset >= 0 && offset <= (length - len | 0);
}
function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGRP210metascreen6triage4LeafE(src, allocate_len, len, src_offset, dst_offset) {
  if (allocate_len >= 0 && (len >= 0 && (_M0FPB11range__fits(src_offset, len, _M0MPB18UninitializedArray6lengthGRP210metascreen6triage4LeafE(src)) && _M0FPB11range__fits(dst_offset, len, allocate_len)))) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGRP210metascreen6triage4LeafE(src, allocate_len, src_offset, dst_offset, len);
  } else {
    const _string_builder = _M0MPB13StringBuilder21StringBuilder_2einner(8);
    _M0IPB13StringBuilderPB6Logger13write__string(_string_builder, "bounds check failed: allocate_len = ");
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, allocate_len);
    _M0IPB13StringBuilderPB6Logger13write__string(_string_builder, ", src_offset = ");
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, src_offset);
    _M0IPB13StringBuilderPB6Logger13write__string(_string_builder, ", dst_offset = ");
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, dst_offset);
    _M0IPB13StringBuilderPB6Logger13write__string(_string_builder, ", len = ");
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, len);
    _M0IPB13StringBuilderPB6Logger13write__string(_string_builder, ", src.length = ");
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, _M0MPB18UninitializedArray6lengthGRP210metascreen6triage4LeafE(src));
    return $panic(_M0MPB13StringBuilder10to__string(_string_builder));
  }
}
function _M0MPB13StringBuilder21StringBuilder_2einner(capacity) {
  return capacity >= 0 ? new _M0TPB13StringBuilder("") : $panic("capacity must be non-negative");
}
function _M0MPB13StringBuilder10to__string(self) {
  return self.val;
}
function _M0IPB13StringBuilderPB6Logger11write__char(self, ch) {
  self.val = `${self.val}${String.fromCodePoint(ch)}`;
}
function _M0IPB13StringBuilderPB6Logger13write__string(self, str) {
  self.val = `${self.val}${str}`;
}
function _M0MPC16uint166UInt1622is__leading__surrogate(self) {
  return self >= 55296 && self <= 56319;
}
function _M0MPC16uint166UInt1623is__trailing__surrogate(self) {
  return self >= 56320 && self <= 57343;
}
function _M0MPC16string6String26unsafe__clamp__end__offset(self, base, lo, end_bound, end) {
  const rel_lo = lo - base | 0;
  const len = end_bound - base | 0;
  if (end <= rel_lo) {
    return lo;
  } else {
    if (end >= len) {
      return end_bound;
    } else {
      const pos = base + end | 0;
      return _M0MPC16uint166UInt1623is__trailing__surrogate(self.charCodeAt(pos)) && _M0MPC16uint166UInt1622is__leading__surrogate(self.charCodeAt(pos - 1 | 0)) ? pos - 1 | 0 : pos;
    }
  }
}
function _M0MPC16string6String28unsafe__clamp__start__offset(self, base, end_bound, start) {
  const len = end_bound - base | 0;
  if (start <= 0) {
    return base;
  } else {
    if (start >= len) {
      return end_bound;
    } else {
      const pos = base + start | 0;
      return _M0MPC16uint166UInt1623is__trailing__surrogate(self.charCodeAt(pos)) && _M0MPC16uint166UInt1622is__leading__surrogate(self.charCodeAt(pos - 1 | 0)) ? pos + 1 | 0 : pos;
    }
  }
}
function _M0MPC16uint166UInt168to__uint(self) {
  return self;
}
function _M0IP016_24default__implPB2Eq10not__equalGbE(x, y) {
  return !(x === y);
}
function _M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(x, y) {
  return !_M0IP210metascreen6triage4WirePB2Eq5equal(x, y);
}
function _M0FPB14avalanche__acc(acc) {
  let acc$2 = acc;
  acc$2 = acc$2 ^ (acc$2 >>> 15 | 0);
  acc$2 = Math.imul(acc$2, -2048144777) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 13 | 0);
  acc$2 = Math.imul(acc$2, -1028477379) | 0;
  acc$2 = acc$2 ^ (acc$2 >>> 16 | 0);
  return acc$2;
}
function _M0FPB13finalize__acc(acc) {
  return _M0FPB14avalanche__acc(acc);
}
function _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(self, value, start, len) {
  const _bind = start + len | 0;
  const _bind$2 = value.length;
  const _bind$3 = _M0MPC16string6String28unsafe__clamp__start__offset(value, 0, _bind$2, start);
  const _bind$4 = _M0MPC16string6String26unsafe__clamp__end__offset(value, 0, _bind$3, _bind$2, _bind);
  _M0IPB13StringBuilderPB6Logger11write__view(self, new _M0TPC16string10StringView(value, _bind$3, _bind$4));
}
function _M0IP016_24default__implPB4Show6outputGiE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC13int3IntPB4Show10to__string(self));
}
function _M0MPC13int3Int18to__string_2einner(self, radix) {
  return _M0FPB19int__to__string__js(self, radix);
}
function _M0MPC15array10FixedArray5makeiGRP210metascreen6triage4WireE(length, value) {
  if (length <= 0) {
    return [];
  } else {
    const array = $make_array_len_and_init(length, value(0));
    let _tmp = 1;
    while (true) {
      const i = _tmp;
      if (i < length) {
        if (i >>> 0 < array.length) {
          array[i] = value(i);
        } else {
          $oob();
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return array;
  }
}
function _M0MPC16string10StringView9to__owned(self) {
  return self.str.substring(self.start, self.end);
}
function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
  self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
}
function _M0MPC15array5Array6lengthGRP210metascreen6triage4LeafE(self) {
  return self.len;
}
function _M0FPB23array__growth__capacity(current, len, required) {
  if (required < len) {
    $panic("Array capacity overflow");
  }
  const start = current === 0 ? 8 : current;
  let _tmp = start;
  while (true) {
    const space = _tmp;
    if (space < required) {
      const next = Math.imul(space, 2) | 0;
      if (next <= space) {
        return required;
      }
      _tmp = next;
      continue;
    } else {
      return space;
    }
  }
}
function _M0MPC15array5Array8capacityGRP210metascreen6triage4LeafE(self) {
  return _M0MPC15array5Array6bufferGRP210metascreen6triage4LeafE(self).length;
}
function _M0MPC15array5Array14resize__bufferGRP210metascreen6triage4LeafE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGRP210metascreen6triage4LeafE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array7reallocGRP210metascreen6triage4LeafE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGRP210metascreen6triage4LeafE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGRP210metascreen6triage4LeafE(self, new_cap);
}
function _M0MPC15array5Array4pushGRP210metascreen6triage4LeafE(self, value) {
  if (self.len === _M0MPC15array5Array6bufferGRP210metascreen6triage4LeafE(self).length) {
    _M0MPC15array5Array7reallocGRP210metascreen6triage4LeafE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0IPC16string6StringPB12ToStringView16to__string__view(self) {
  return new _M0TPC16string10StringView(self, 0, self.length);
}
function _M0FPB19join__string__viewsGsE(parts, separator) {
  if ((parts.end - parts.start | 0) === 0) {
    return "";
  } else {
    if ((parts.end - parts.start | 0) === 1) {
      const _one = parts.buf[parts.start];
      return _M0MPC16string10StringView9to__owned(_M0IPC16string6StringPB12ToStringView16to__string__view(_one));
    } else {
      const _first = parts.buf[parts.start];
      const _x_buf = parts.buf;
      const _x_start = 1 + parts.start | 0;
      const _x_end = parts.end;
      const separator$2 = _M0MPC16string10StringView9to__owned(separator);
      let result = _M0MPC16string10StringView9to__owned(_M0IPC16string6StringPB12ToStringView16to__string__view(_first));
      const _bind = _x_end - _x_start | 0;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind) {
          const part = _x_buf[_x_start + _ | 0];
          result = `${result}${separator$2}`;
          result = `${result}${_M0MPC16string10StringView9to__owned(_M0IPC16string6StringPB12ToStringView16to__string__view(part))}`;
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return result;
    }
  }
}
function _M0IPC13int3IntPB4Show10to__string(self) {
  return _M0MPC13int3Int18to__string_2einner(self, 10);
}
function _M0MPC15array10FixedArray9is__emptyGRP210metascreen6triage4WireE(self) {
  return self.length === 0;
}
function _M0MPC15array10FixedArray3mapGRP210metascreen6triage4WireRP210metascreen6triage4WireE(self, f) {
  if (_M0MPC15array10FixedArray9is__emptyGRP210metascreen6triage4WireE(self)) {
    return [];
  }
  const len = self.length;
  const res = $make_array_len_and_init(len, f(self[0]));
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < len) {
      res[i] = f(self[i]);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return res;
}
function _M0MPC15array10FixedArray3mapGRP210metascreen6triage4WireRP210metascreen6triage4VoteE(self, f) {
  if (_M0MPC15array10FixedArray9is__emptyGRP210metascreen6triage4WireE(self)) {
    return [];
  }
  const len = self.length;
  const res = $make_array_len_and_init(len, f(self[0]));
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < len) {
      res[i] = f(self[i]);
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return res;
}
function _M0MPC15array9ArrayView3anyGRP210metascreen6triage4VoteE(self, f) {
  const _bind = self.end - self.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const v = self.buf[self.start + _ | 0];
      if (f(v)) {
        return true;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0MPC15array9ArrayView3anyGRP210metascreen6triage4WireE(self, f) {
  const _bind = self.end - self.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const v = self.buf[self.start + _ | 0];
      if (f(v)) {
        return true;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0MPC15array10FixedArray3anyGRP210metascreen6triage4VoteE(self, f) {
  return _M0MPC15array9ArrayView3anyGRP210metascreen6triage4VoteE(new _M0TPB9ArrayViewGRP210metascreen6triage4VoteE(self, 0, self.length), f);
}
function _M0MPC15array10FixedArray3anyGRP210metascreen6triage4WireE(self, f) {
  return _M0MPC15array9ArrayView3anyGRP210metascreen6triage4WireE(new _M0TPB9ArrayViewGRP210metascreen6triage4WireE(self, 0, self.length), f);
}
function _M0MPC15array9ArrayView4joinGsE(self, separator) {
  return _M0FPB19join__string__viewsGsE(self, separator);
}
function _M0MPC16option6Option6unwrapGRPB5EntryGsRP210metascreen6triage4WireEE(self) {
  if (self === undefined) {
    return $panic();
  } else {
    const _Some = self;
    return _Some;
  }
}
function _M0MPC16option6Option6unwrapGRP210metascreen6triage4WireE(self) {
  if (self.$tag === 0) {
    return $panic();
  } else {
    const _Some = self;
    return _Some._0;
  }
}
function _M0FPB21calc__grow__threshold(capacity) {
  if (16 === 0) {
    $panic();
  }
  const _tmp = Math.imul(capacity / 16 | 0, 13) | 0;
  if (16 === 0) {
    $panic();
  }
  const _tmp$2 = Math.imul(capacity % 16 | 0, 13) | 0;
  if (16 === 0) {
    $panic();
  }
  return _tmp + (_tmp$2 / 16 | 0) | 0;
}
function _M0MPC13int3Int20next__power__of__two(self) {
  if (self >= 0) {
    if (self <= 1) {
      return 1;
    }
    if (self > 1073741824) {
      return 1073741824;
    }
    return (2147483647 >> (Math.clz32(self - 1 | 0) - 1 | 0)) + 1 | 0;
  } else {
    return $panic();
  }
}
function _M0FPB8new__mapGsRP210metascreen6triage4WireE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGsRP210metascreen6triage4WireE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB21capacity__for__length(length) {
  if (length <= _M0FPB21calc__grow__threshold(1073741824)) {
    let capacity = _M0MPC13int3Int20next__power__of__two(length);
    if (length > _M0FPB21calc__grow__threshold(capacity)) {
      capacity = Math.imul(capacity, 2) | 0;
    }
    return capacity;
  } else {
    return $panic("Map capacity overflow");
  }
}
function _M0MPC13int3Int3max(self, other) {
  return self > other ? self : other;
}
function _M0MPB3Map20add__entry__to__tailGsRP210metascreen6triage4WireE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    _M0MPC16option6Option6unwrapGRPB5EntryGsRP210metascreen6triage4WireEE(_bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob()).next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map10set__entryGsRP210metascreen6triage4WireE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPB3Map10push__awayGsRP210metascreen6triage4WireE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = (idx + 1 | 0) & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPB3Map10set__entryGsRP210metascreen6triage4WireE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsRP210metascreen6triage4WireE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = (idx$2 + 1 | 0) & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = (idx$2 + 1 | 0) & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGsRP210metascreen6triage4WireE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPB3Map20add__entry__to__tailGsRP210metascreen6triage4WireE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGsRP210metascreen6triage4WireE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsRP210metascreen6triage4WireE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = (idx + 1 | 0) & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map4growGsRP210metascreen6triage4WireE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPB21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPB3Map20rehash__place__entryGsRP210metascreen6triage4WireE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRP210metascreen6triage4WireE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsRP210metascreen6triage4WireE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRP210metascreen6triage4WireE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsRP210metascreen6triage4WireE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _curr_entry.key === key) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGsRP210metascreen6triage4WireE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsRP210metascreen6triage4WireE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRP210metascreen6triage4WireE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsRP210metascreen6triage4WireE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = (idx + 1 | 0) & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3setGsRP210metascreen6triage4WireE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRP210metascreen6triage4WireE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3MapGsRP210metascreen6triage4WireE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_M0MPC13int3Int3max(_capacity, length)) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsRP210metascreen6triage4WireE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRP210metascreen6triage4WireE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3getGsRP210metascreen6triage4WireE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return _M0DTPC16option6OptionGRP210metascreen6triage4WireE4None__;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return new _M0DTPC16option6OptionGRP210metascreen6triage4WireE4Some(_entry.value);
      }
      if (i > _entry.psl) {
        return _M0DTPC16option6OptionGRP210metascreen6triage4WireE4None__;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = (idx + 1 | 0) & self.capacity_mask;
      continue;
    }
  }
}
function _M0IPC16string6StringPB4Hash4hash(self) {
  let acc = (_M0FPB4seed >>> 0) + (374761393 >>> 0) | 0;
  const _bind = self.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const cu = self.charCodeAt(_);
      acc = (acc >>> 0) + (4 >>> 0) | 0;
      acc = _M0FPB13consume4__acc(acc, _M0MPC16uint166UInt168to__uint(cu));
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FPB13finalize__acc(acc);
}
function _M0MPC15array5Array2atGRP210metascreen6triage4LeafE(self, index) {
  const len = self.len;
  return index >= 0 && index < len ? _M0MPC15array5Array6bufferGRP210metascreen6triage4LeafE(self)[index] : $panic();
}
function _M0MPC15array5Array3anyGRP210metascreen6triage4LeafE(self, f) {
  const _bind = self.len;
  const _bind$2 = self.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const v = _bind$2[_];
      if (f(v)) {
        return true;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0MPC15array5Array4joinGsE(self, separator) {
  return _M0MPC15array9ArrayView4joinGsE(new _M0TPB9ArrayViewGsE(self.buf, 0, self.len), separator);
}
function _M0FPC13set21calc__grow__threshold(capacity) {
  if (16 === 0) {
    $panic();
  }
  const _tmp = Math.imul(capacity / 16 | 0, 13) | 0;
  if (16 === 0) {
    $panic();
  }
  const _tmp$2 = Math.imul(capacity % 16 | 0, 13) | 0;
  if (16 === 0) {
    $panic();
  }
  return _tmp + (_tmp$2 / 16 | 0) | 0;
}
function _M0FPC13set8new__setGsE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPC13set21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPC13set3SetGsE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPC13set21capacity__for__length(length) {
  if (length <= _M0FPC13set21calc__grow__threshold(1073741824)) {
    let capacity = _M0MPC13int3Int20next__power__of__two(length);
    if (length > _M0FPC13set21calc__grow__threshold(capacity)) {
      capacity = Math.imul(capacity, 2) | 0;
    }
    return capacity;
  } else {
    return $panic("Set capacity overflow");
  }
}
function _M0MPC13set3Set20add__entry__to__tailGsE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    _M0MPC16option6Option6unwrapGRPB5EntryGsRP210metascreen6triage4WireEE(_bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob()).next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPC13set3Set10set__entryGsE(self, entry, new_idx) {
  const _bind = entry.next;
  if (_bind === undefined) {
    self.tail = new_idx;
  } else {
    const _Some = _bind;
    const _next = _Some;
    _next.prev = new_idx;
  }
  self.entries[new_idx] = entry;
}
function _M0MPC13set3Set10push__awayGsE(self, idx, entry) {
  let _tmp = entry.psl + 1 | 0;
  let _tmp$2 = (idx + 1 | 0) & self.capacity_mask;
  let _tmp$3 = entry;
  while (true) {
    const psl = _tmp;
    const idx$2 = _tmp$2;
    const entry$2 = _tmp$3;
    const _bind = self.entries[idx$2];
    if (_bind === undefined) {
      entry$2.psl = psl;
      _M0MPC13set3Set10set__entryGsE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPC13set3Set10set__entryGsE(self, entry$2, idx$2);
        _tmp = _curr_entry.psl + 1 | 0;
        _tmp$2 = (idx$2 + 1 | 0) & self.capacity_mask;
        _tmp$3 = _curr_entry;
        continue;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = (idx$2 + 1 | 0) & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPC13set3Set20rehash__place__entryGsE(self, outer) {
  const hash = outer.hash;
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      outer.psl = psl;
      outer.prev = self.tail;
      _M0MPC13set3Set20add__entry__to__tailGsE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPC13set3Set10push__awayGsE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPC13set3Set20add__entry__to__tailGsE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = (idx + 1 | 0) & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPC13set3Set4growGsE(self) {
  const old_head = self.head;
  const new_capacity = self.capacity << 1;
  self.entries = $make_array_len_and_init(new_capacity, undefined);
  self.capacity = new_capacity;
  self.capacity_mask = new_capacity - 1 | 0;
  self.grow_at = _M0FPC13set21calc__grow__threshold(self.capacity);
  self.size = 0;
  self.head = undefined;
  self.tail = -1;
  let _tmp = old_head;
  while (true) {
    const x = _tmp;
    if (x === undefined) {
      return;
    } else {
      const _Some = x;
      const _e = _Some;
      const next_in_chain = _e.next;
      _e.next = undefined;
      _M0MPC13set3Set20rehash__place__entryGsE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPC13set3Set15add__with__hashGsE(self, key, hash) {
  let idx;
  let psl;
  _L: {
    let _tmp = 0;
    let _tmp$2 = hash & self.capacity_mask;
    while (true) {
      const psl$2 = _tmp;
      const idx$2 = _tmp$2;
      const _bind = self.entries[idx$2];
      if (_bind === undefined) {
        if (self.size >= self.grow_at) {
          _M0MPC13set3Set4growGsE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        idx = idx$2;
        psl = psl$2;
        break _L;
      } else {
        const _Some = _bind;
        const _curr_entry = _Some;
        if (_curr_entry.hash === hash && _curr_entry.key === key) {
          return undefined;
        }
        if (psl$2 > _curr_entry.psl) {
          if (self.size >= self.grow_at) {
            _M0MPC13set3Set4growGsE(self);
            _tmp = 0;
            _tmp$2 = hash & self.capacity_mask;
            continue;
          }
          _M0MPC13set3Set10push__awayGsE(self, idx$2, _curr_entry);
          idx = idx$2;
          psl = psl$2;
          break _L;
        }
        _tmp = psl$2 + 1 | 0;
        _tmp$2 = (idx$2 + 1 | 0) & self.capacity_mask;
        continue;
      }
    }
  }
  const _bind = self.tail;
  const _bind$2 = undefined;
  const entry = new _M0TPC13set5EntryGsE(_bind, _bind$2, psl, hash, key);
  _M0MPC13set3Set20add__entry__to__tailGsE(self, idx, entry);
}
function _M0MPC13set3Set6insertGsE(self, key) {
  _M0MPC13set3Set15add__with__hashGsE(self, key, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPC13set3Set3SetGsE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPC13set21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPC13set21capacity__for__length(_M0MPC13int3Int3max(_capacity, length)) : $panic("capacity must be non-negative");
  }
  const m = _M0FPC13set8new__setGsE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPC13set3Set6insertGsE(m, e);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPC13set3Set20contains__with__hashGsE(self, key, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return true;
      }
      if (i > _entry.psl) {
        return false;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = (idx + 1 | 0) & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPC13set3Set8containsGsE(self, key) {
  return _M0MPC13set3Set20contains__with__hashGsE(self, key, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0FP210metascreen6triage6object(pairs) {
  const obj = _M0FP210metascreen6triage11new__object();
  const _bind = pairs.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const pair = pairs[_];
      _M0MP210metascreen6triage4Wire6assign(obj, _M0FP210metascreen6triage4text(pair._0), pair._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return obj;
}
function _M0IP210metascreen6triage4WirePB2Eq5equal(self, other) {
  return _M0MP210metascreen6triage4Wire4same(self, other);
}
function _M0IP210metascreen6triage4WirePB3Add3add(self, other) {
  return _M0MP210metascreen6triage4Wire4plus(self, other);
}
function _M0IP210metascreen6triage4WirePB3Sub3sub(self, other) {
  return _M0MP210metascreen6triage4Wire5minus(self, other);
}
function _M0MP210metascreen6triage4Wire8fallback(self, alternative) {
  return _M0MP210metascreen6triage4Wire6absent(self) ? alternative() : self;
}
function _M0MP210metascreen6triage4Wire9otherwise(self, alternative) {
  return _M0MP210metascreen6triage4Wire5truth(self) ? self : alternative();
}
function _M0MP210metascreen6triage4Wire9and__then(self, next) {
  return _M0MP210metascreen6triage4Wire5truth(self) ? next() : self;
}
function _M0MP210metascreen6triage4Wire8to__list(self) {
  return _M0FP210metascreen6triage4list(_M0MP210metascreen6triage4Wire5items(self));
}
function _M0MP210metascreen6triage4Wire4each(self, f) {
  const xs = _M0MP210metascreen6triage4Wire5items(self);
  return _M0FP210metascreen6triage4list(_M0MPC15array10FixedArray5makeiGRP210metascreen6triage4WireE(xs.length, (i) => f(i >>> 0 < xs.length ? xs[i] : $oob(), _M0FP210metascreen6triage3num(i))));
}
function _M0MP210metascreen6triage4Wire6select(self, f) {
  const result = _M0FP210metascreen6triage4list([]);
  const _bind = _M0MP210metascreen6triage4Wire5items(self);
  const _bind$2 = _bind.length;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind$2) {
      const x = _bind[i];
      if (f(x, _M0FP210metascreen6triage3num(i))) {
        _M0MP210metascreen6triage4Wire6append(result, x);
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return result;
}
function _M0MP210metascreen6triage4Wire6expand(self, f) {
  const result = _M0FP210metascreen6triage4list([]);
  const _bind = _M0MP210metascreen6triage4Wire5items(self);
  const _bind$2 = _bind.length;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind$2) {
      const x = _bind[i];
      const y = f(x, _M0FP210metascreen6triage3num(i));
      if (_M0FP210metascreen6triage9is__array(y)) {
        const _bind$3 = _M0MP210metascreen6triage4Wire5items(y);
        const _bind$4 = _bind$3.length;
        let _tmp$2 = 0;
        while (true) {
          const _ = _tmp$2;
          if (_ < _bind$4) {
            const item = _bind$3[_];
            _M0MP210metascreen6triage4Wire6append(result, item);
            _tmp$2 = _ + 1 | 0;
            continue;
          } else {
            break;
          }
        }
      } else {
        _M0MP210metascreen6triage4Wire6append(result, y);
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return result;
}
function _M0MP210metascreen6triage4Wire3any(self, f) {
  const _bind = _M0MP210metascreen6triage4Wire5items(self);
  const _bind$2 = _bind.length;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind$2) {
      const x = _bind[i];
      if (f(x, _M0FP210metascreen6triage3num(i))) {
        return true;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return false;
}
function _M0MP210metascreen6triage4Wire3all(self, f) {
  const _bind = _M0MP210metascreen6triage4Wire5items(self);
  const _bind$2 = _bind.length;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind$2) {
      const x = _bind[i];
      if (!f(x, _M0FP210metascreen6triage3num(i))) {
        return false;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return true;
}
function _M0MP210metascreen6triage4Wire4find(self, f) {
  const _bind = _M0MP210metascreen6triage4Wire5items(self);
  const _bind$2 = _bind.length;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind$2) {
      const x = _bind[i];
      if (f(x, _M0FP210metascreen6triage3num(i))) {
        return x;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FP210metascreen6triage7missing();
}
function _M0MP210metascreen6triage4Wire8position(self, f) {
  const _bind = _M0MP210metascreen6triage4Wire5items(self);
  const _bind$2 = _bind.length;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind$2) {
      const x = _bind[i];
      if (f(x, _M0FP210metascreen6triage3num(i))) {
        return _M0FP210metascreen6triage3num(i);
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FP210metascreen6triage3num(-1);
}
function _M0MP210metascreen6triage4Wire4fold(self, f, initial) {
  const acc = new _M0TPB8MutLocalGRP210metascreen6triage4WireE(initial);
  const _bind = _M0MP210metascreen6triage4Wire5items(self);
  const _bind$2 = _bind.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const x = _bind[_];
      acc.val = f(acc.val, x);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return acc.val;
}
function _M0MP210metascreen6triage4Wire11default__to(self, default_value) {
  return _M0MP210metascreen6triage4Wire16undefined__value(self) ? default_value : self;
}
function _M0MP210metascreen6triage4Wire7present(self, f) {
  return _M0MP210metascreen6triage4Wire6absent(self) ? _M0FP210metascreen6triage7missing() : f(self);
}
function _M0FP210metascreen6triage24trial__synthesis__result(s) {
  return _M0MP210metascreen6triage4Wire9otherwise(_M0MP210metascreen6triage4Wire9and__then(_M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage19trial__yield__count, s)), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:included|met (?:the |our )?(?:inclusion|eligibility|selection) criteria|pooled|meta[- ]?analysis|eligible studies|were selected)\\b", "i"), s))), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("共(?:纳入|包括)\\s*\\d+\\s*(?:项研究|篇文献)", "i"), s)));
}
function _M0FP210metascreen6triage15trial__segments(ports, record) {
  const a = _M0MP210metascreen6triage4Wire5field(record, "abstract");
  const sections = _M0MP210metascreen6triage4Wire6concat(_M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire5field(record, "abstractSections"), () => _M0FP210metascreen6triage4list([]))), _M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire18assemble__abstract(ports, _M0FP210metascreen6triage4list([_M0FP210metascreen6triage6object([{ _0: "text", _1: a }, { _0: "map", _1: _M0FP210metascreen6triage4list([]) }, { _0: "field", _1: _M0FP210metascreen6triage6object([]) }])])), "abstractSections")));
  return _M0MP210metascreen6triage4Wire4each(_M0MP210metascreen6triage4Wire9sentences(ports, a), (input_1, _discard_) => {
    const index = _M0MP210metascreen6triage4Wire5field(input_1, "index");
    const start = _M0MP210metascreen6triage4Wire5field(input_1, "start");
    const text_ = _M0MP210metascreen6triage4Wire5field(input_1, "text");
    const cats = _M0MP210metascreen6triage4Wire4each(_M0MP210metascreen6triage4Wire6select(sections, (c, _discard_$2) => _M0MP210metascreen6triage4Wire2lt(_M0MP210metascreen6triage4Wire5field(c, "start"), _M0IP210metascreen6triage4WirePB3Add3add(start, _M0MP210metascreen6triage4Wire5field(text_, "length"))) && _M0MP210metascreen6triage4Wire2gt(_M0MP210metascreen6triage4Wire5field(c, "end"), start)), (c, _discard_$2) => _M0MP210metascreen6triage4Wire5field(c, "category"));
    const ok = _M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(_M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire3lte(_M0MP210metascreen6triage4Wire5field(text_, "length"), _M0FP210metascreen6triage3num(1100))), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("[.!?。]$", ""), text_))), () => _M0FP210metascreen6triage4flag(!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage15trial__borrowed, text_))), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire3all(cats, (c, _discard_$2) => _M0MP210metascreen6triage4Wire8includes(_M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("Unstructured"), _M0FP210metascreen6triage4text("Methods"), _M0FP210metascreen6triage4text("Results")]), c))));
    return _M0FP210metascreen6triage6object([{ _0: "index", _1: index }, { _0: "start", _1: start }, { _0: "text", _1: text_ }, { _0: "span", _1: _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("abstract"), text_, start]) }, { _0: "method", _1: _M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(ok, () => _M0FP210metascreen6triage4flag(!_M0MP210metascreen6triage4Wire8includes(cats, _M0FP210metascreen6triage4text("Results")))), () => _M0FP210metascreen6triage4flag(!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^(?:results?|findings|结果)\\b", "i"), text_))) }, { _0: "result", _1: _M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(ok, () => _M0FP210metascreen6triage4flag(!_M0MP210metascreen6triage4Wire8includes(cats, _M0FP210metascreen6triage4text("Methods")))), () => _M0FP210metascreen6triage4flag(!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^(?:population|setting|study design|design|participants|sample|subjects|data source|patient selection|eligibility|interventions?|outcome measures?|recruitment|inclusion criteria|exclusion criteria)(?:\\s*[:.]|\\s+[A-Z])", ""), _M0MP210metascreen6triage4Wire7rewrite(text_, _M0FP210metascreen6triage7pattern("^\\w+", ""), (x, _discard_$2) => _M0MP210metascreen6triage4Wire5lower(x))))), () => _M0FP210metascreen6triage4flag(!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:were eligible for|eligibility was|inclusion criteria|we (?:recruited|enrolled|identified|included|analy[sz]ed) [\\d ,]+ (?:male |female )?(?:patients|participants|children|men|women|subjects|volunteers)\\b(?!.*(?:reported|showed|found|died|improved|developed|completed)))\\b", "i"), text_))), () => _M0FP210metascreen6triage4flag(!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^(?:methods?|patients and methods|方法)\\b", "i"), text_))) }, { _0: "attributed", _1: _M0MP210metascreen6triage4Wire9otherwise(_M0MP210metascreen6triage4Wire9otherwise(_M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire8includes(cats, _M0FP210metascreen6triage4text("Methods"))), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^(?:methods?|materials and methods|patients and methods|study design|design|方法)\\s*[:：]", "i"), text_))), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage14trial__current, text_))) }]);
  });
}
function _M0FP210metascreen6triage18trial__affirmative(q) {
  return _M0FP210metascreen6triage4flag(!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:except|exclude[ds]?|exclusion|did not|not eligible|not included|ineligible|without|irrespective|regardless|any age|different populations?|alternatively)\\b", "i"), q));
}
function _M0FP210metascreen6triage20trial__disjoint__age(q, m, r, all) {
  if (!_M0MP210metascreen6triage4Wire5truth(_M0FP210metascreen6triage18trial__affirmative(q))) {
    return _M0FP210metascreen6triage4flag(false);
  }
  if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:most|some|subgroup|either|and adults|adults and children|mixed|any age|or adults|or children|caregivers?|parents?|families|mothers?|offspring)\\b", "i"), _M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(q, _M0FP210metascreen6triage4text(" ")), all))) {
    return _M0FP210metascreen6triage4flag(false);
  }
  const max = _M0MP210metascreen6triage4Wire11match__text(q, _M0FP210metascreen6triage7pattern("\\b(?:children|patients|participants|infants) aged (\\d{1,3}) years (?:or|and) (?:younger|under)\\b", "i"));
  const min = _M0MP210metascreen6triage4Wire11match__text(q, _M0FP210metascreen6triage7pattern("\\b(?:adults|men|women|patients|participants)(?: aged| \\() ?(\\d{1,3}) years (?:or|and) (?:older|over)\\b", "i"));
  if (!_M0MP210metascreen6triage4Wire5truth(max) && !_M0MP210metascreen6triage4Wire5truth(min) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:mean|median|range of means|control arm|one arm|subsample|subset|pilot phase|previous|historical)\\b", "i"), m)) {
    return _M0FP210metascreen6triage4flag(false);
  }
  const age = _M0MP210metascreen6triage4Wire11match__text(m, _M0FP210metascreen6triage7pattern("\\b(?:we (?:included|enrolled|recruited|randomi[sz]ed) |(?:all |a total of )?)([1-9]\\d{0,5}) (?:consecutive |eligible )?(?:patients|participants|adults|men|women|children|volunteers|subjects) (?:aged |ages |aged between )(\\d{1,3})\\s*(?:[-–‐]|to|and)\\s*(\\d{1,3}) years\\b", "i"));
  if (!_M0MP210metascreen6triage4Wire5truth(age) || (_M0MP210metascreen6triage4Wire2gt(_M0MP210metascreen6triage4Wire10as__number(_M0MP210metascreen6triage4Wire9at__index(age, 2)), _M0MP210metascreen6triage4Wire10as__number(_M0MP210metascreen6triage4Wire9at__index(age, 3))) || (_M0MP210metascreen6triage4Wire2gt(_M0MP210metascreen6triage4Wire10as__number(_M0MP210metascreen6triage4Wire9at__index(age, 3)), _M0FP210metascreen6triage3num(125)) || !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:enrolled|included|recruited|randomi[sz]ed)\\b", "i"), m)))) {
    return _M0FP210metascreen6triage4flag(false);
  }
  if (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage16compile__pattern(_M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0FP210metascreen6triage4text("\\b"), _M0MP210metascreen6triage4Wire9at__index(age, 1)), _M0FP210metascreen6triage4text(" (?:patients|participants|adults|men|women|children|volunteers|subjects)\\b")), _M0FP210metascreen6triage4text("i")), r)) {
    return _M0FP210metascreen6triage4flag(false);
  }
  return _M0FP210metascreen6triage4flag(!!(_M0MP210metascreen6triage4Wire5truth(max) && _M0MP210metascreen6triage4Wire2gt(_M0MP210metascreen6triage4Wire10as__number(_M0MP210metascreen6triage4Wire9at__index(age, 2)), _M0MP210metascreen6triage4Wire10as__number(_M0MP210metascreen6triage4Wire9at__index(max, 1))) || _M0MP210metascreen6triage4Wire5truth(min) && _M0MP210metascreen6triage4Wire2lt(_M0MP210metascreen6triage4Wire10as__number(_M0MP210metascreen6triage4Wire9at__index(age, 3)), _M0MP210metascreen6triage4Wire10as__number(_M0MP210metascreen6triage4Wire9at__index(min, 1)))));
}
function _M0FP210metascreen6triage15trial__classify(input_2, m, r, proposal, q) {
  const t = _M0MP210metascreen6triage4Wire5field(input_2, "t");
  const all = _M0MP210metascreen6triage4Wire5field(input_2, "all");
  const meta = _M0MP210metascreen6triage4Wire5field(input_2, "meta");
  const a = _M0MP210metascreen6triage4Wire5field(m, "text");
  const b = _M0MP210metascreen6triage4Wire5field(r, "text");
  const counts = _M0MP210metascreen6triage4Wire9and__then(_M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\d", ""), b)), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage13trial__actual, b)));
  const result = (kind) => !_M0MP210metascreen6triage4Wire5truth(proposal) || _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(proposal, "design"), kind) ? kind : _M0FP210metascreen6triage5empty();
  if (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(m, "method")) || (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(r, "result")) || _M0MP210metascreen6triage4Wire3gte(_M0MP210metascreen6triage4Wire5field(m, "index"), _M0MP210metascreen6triage4Wire5field(r, "index")))) {
    return _M0FP210metascreen6triage5empty();
  }
  if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage13trial__review, t) && (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage14trial__primary, all) && (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:trial|cohort|survey|study|analysis) (?:with|and|plus)|\\b(?:and|with) (?:an? )?(?:trial|cohort|observational|case|experiment|clinical study|original data)\\b", "i"), t) && (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:clinical trial|randomi[sz]ed controlled trial|observational study)\\b", "i"), meta) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage15trial__searches, a) && (_M0MP210metascreen6triage4Wire3gte(_M0MP210metascreen6triage4Wire5field(_M0FP210metascreen6triage8new__set(_M0MP210metascreen6triage4Wire4each(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire11match__text(a, _M0FP210metascreen6triage9trial__db), () => _M0FP210metascreen6triage4list([])), (x, _discard_) => _M0MP210metascreen6triage4Wire5lower(x))), "size"), _M0FP210metascreen6triage3num(2)) && _M0MP210metascreen6triage4Wire5truth(_M0FP210metascreen6triage24trial__synthesis__result(b)))))))) {
    return result(_M0FP210metascreen6triage4text("synthesis"));
  }
  if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage13trial__review, all)) {
    return _M0FP210metascreen6triage5empty();
  }
  if (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage13trial__humans, all) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:owners?|isolated from patients|veterinarians?|case reports?)\\b", "i"), all)) {
    const animals = _M0MP210metascreen6triage4Wire6select(_M0FP210metascreen6triage14trial__species, (re, _discard_) => _M0MP210metascreen6triage4Wire13pattern__test(re, all));
    if (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(animals, "length"), _M0FP210metascreen6triage3num(1)) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0MP210metascreen6triage4Wire9at__index(animals, 0), t) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0MP210metascreen6triage4Wire9at__index(animals, 0), a) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:injected|administered|treated|divided|randomi[sz]ed|received|assigned|underwent|given|subjected|induced|fed)\\b|分为|注射", "i"), a) && (_M0MP210metascreen6triage4Wire5truth(counts) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0MP210metascreen6triage4Wire9at__index(animals, 0), b) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:animal|treated|control) groups?\\b", "i"), b))))))) {
      return result(_M0FP210metascreen6triage4text("laboratory"));
    }
  }
  if (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage12trial__trial, all)) {
    const observed = _M0MP210metascreen6triage4Wire9otherwise(_M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage20trial__observational, t)), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage20trial__observational, a)));
    if (_M0MP210metascreen6triage4Wire5truth(observed) && (_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(m, "attributed")) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage14trial__studied, a) && (_M0MP210metascreen6triage4Wire5truth(counts) && ((_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage20trial__observational, a) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:charts?|medical records?|registr(?:y|ies)|survey|database|questionnaire|cohort)\\b", "i"), a)) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage14trial__studied, b) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:odds ratio|prevalence|incidence|adjusted|hazard ratio|correlation|respondents)\\b|%", "i"), b))))))) {
      return result(_M0FP210metascreen6triage4text("observational"));
    }
    if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage18trial__qualitative, _M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(t, _M0FP210metascreen6triage4text(" ")), a)) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage16trial__interview, a) && (_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(m, "attributed")) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:themes?|categories|subthemes?)\\b", "i"), b) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:emerged|identified|found|generated|revealed)\\b", "i"), b))))) {
      return result(_M0FP210metascreen6triage4text("qualitative"));
    }
    if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\bcase report[. ]*$|病例报告$", "i"), t) && (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:groups?|series|cases|patients|controls?|cohort|compar\\w*)\\b", "i"), all) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire11match__text(all, _M0FP210metascreen6triage7pattern("\\d{1,3}[- ]year[- ]old", "gi")), () => _M0FP210metascreen6triage4list([])), "length"), _M0FP210metascreen6triage3num(1)) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:patient|woman|man|boy|girl|male|female)\\b", "i"), a) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\d{1,3}[- ]year[- ]old", "i"), a) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^(?:the patient|this patient|he|she) (?:was|received|underwent|developed|recovered|died|had)\\b", "i"), b)))))) {
      return result(_M0FP210metascreen6triage4text("case"));
    }
    if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:single[- ]arm|uncontrolled (?:study|trial)|one[- ]group pretest)\\b", "i"), t) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:single[- ]arm|uncontrolled|one[- ]group)\\b", "i"), a) && (_M0MP210metascreen6triage4Wire5truth(counts) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage14trial__studied, b)))) {
      return result(_M0FP210metascreen6triage4text("single_arm"));
    }
  }
  if (_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(m, "attributed")) && (_M0MP210metascreen6triage4Wire5truth(counts) && (_M0MP210metascreen6triage4Wire5truth(_M0FP210metascreen6triage20trial__disjoint__age(q, a, b, all)) && (!_M0MP210metascreen6triage4Wire5truth(proposal) || _M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(proposal, "population")) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\d", ""), _M0MP210metascreen6triage4Wire5field(proposal, "population")))))) {
    return _M0FP210metascreen6triage4text("age_range");
  }
  if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\brandomi[sz]ed controlled trial\\b", "i"), t) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:randomly assigned|randomi[sz]ed (?:to|into)|randomly allocated)\\b", "i"), a) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage14trial__studied, a) && (_M0MP210metascreen6triage4Wire5truth(counts) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:groups?|arms?|placebo)\\b", "i"), b))))) {
    return result(_M0FP210metascreen6triage4text("randomized"));
  }
  return _M0FP210metascreen6triage5empty();
}
function _M0FP210metascreen6triage20trial__opposed__arms(q, all, t, m, r, role) {
  if (!_M0MP210metascreen6triage4Wire5truth(_M0FP210metascreen6triage18trial__affirmative(q))) {
    return _M0FP210metascreen6triage4flag(false);
  }
  if (!_M0MP210metascreen6triage4Wire5truth(role) || (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(role, "intervention")) || (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(m, "attributed")) || (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(m, "method")) || (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(r, "result")) || (!_M0MP210metascreen6triage4Wire8includes(_M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("randomized"), _M0FP210metascreen6triage4text("unknown")]), _M0MP210metascreen6triage4Wire5field(role, "design")) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:additional|other arms?|co[- ]?interventions?|also received|combination|adjunct\\w*|supplement\\w*|rescue|crossover|cross-over|either dose|concomitant|add[- ]on)\\b", "i"), all))))))) {
    return _M0FP210metascreen6triage4flag(false);
  }
  const index = _M0MP210metascreen6triage4Wire11match__text(q, _M0FP210metascreen6triage7pattern("\\b(?:compar(?:ed|ing)|evaluat(?:ing|ed) (?:the )?(?:effect|efficacy) of) ([a-z]+) (?:with|to|against|versus|in)\\b", "i"));
  if (!_M0MP210metascreen6triage4Wire5truth(index) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\bor (?:other|any|a|an) (?:medication|agent|drug)|\\balternativel", "i"), q)) {
    return _M0FP210metascreen6triage4flag(false);
  }
  const target = _M0MP210metascreen6triage4Wire4find(_M0FP210metascreen6triage13trial__agents, (re, _discard_) => _M0MP210metascreen6triage4Wire13pattern__test(re, _M0MP210metascreen6triage4Wire9at__index(index, 1)));
  if (!_M0MP210metascreen6triage4Wire5truth(target) || (_M0MP210metascreen6triage4Wire13pattern__test(target, all) || _M0IP210metascreen6triage4WirePB2Eq5equal(target, _M0MP210metascreen6triage4Wire2at(_M0FP210metascreen6triage13trial__agents, _M0FP210metascreen6triage3num(-1))))) {
    return _M0FP210metascreen6triage4flag(false);
  }
  const pair = _M0MP210metascreen6triage4Wire6select(_M0FP210metascreen6triage13trial__agents, (re, _discard_) => _M0MP210metascreen6triage4Wire13pattern__test(re, _M0MP210metascreen6triage4Wire5field(m, "text")));
  if (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(pair, "length"), _M0FP210metascreen6triage3num(2)) || (!_M0MP210metascreen6triage4Wire3any(pair, (re, _discard_) => _M0MP210metascreen6triage4Wire13pattern__test(re, _M0MP210metascreen6triage4Wire5field(role, "intervention"))) || !_M0MP210metascreen6triage4Wire3all(pair, (re, _discard_) => _M0MP210metascreen6triage4Wire13pattern__test(re, t) && _M0MP210metascreen6triage4Wire13pattern__test(re, _M0MP210metascreen6triage4Wire5field(r, "text"))))) {
    return _M0FP210metascreen6triage4flag(false);
  }
  if (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:randomly (?:allocated|assigned)|randomi[sz]ed) (?:in a \\d+:\\d+ ratio )?(?:to|into) (?:receive |either |two )", "i"), _M0MP210metascreen6triage4Wire5field(m, "text")) || !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:versus|vs|or|two groups|two arms)\\b", "i"), _M0MP210metascreen6triage4Wire5field(m, "text"))) {
    return _M0FP210metascreen6triage4flag(false);
  }
  const n = _M0MP210metascreen6triage4Wire11match__text(_M0MP210metascreen6triage4Wire5field(m, "text"), _M0FP210metascreen6triage7pattern("\\b([1-9]\\d{0,5}) (?:patients|participants|children|adults)\\b", "i"));
  const ns = _M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire10match__all(_M0MP210metascreen6triage4Wire5field(r, "text"), _M0FP210metascreen6triage7pattern("\\bn\\s*=\\s*([1-9]\\d{0,5})\\b", "ig")));
  return _M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(_M0FP210metascreen6triage4flag(!!_M0MP210metascreen6triage4Wire5truth(n)), () => _M0FP210metascreen6triage4flag(_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(ns, "length"), _M0FP210metascreen6triage3num(2)))), () => _M0FP210metascreen6triage4flag(_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire10as__number(_M0MP210metascreen6triage4Wire9at__index(n, 1)), _M0IP210metascreen6triage4WirePB3Add3add(_M0MP210metascreen6triage4Wire10as__number(_M0MP210metascreen6triage4Wire9at__index(_M0MP210metascreen6triage4Wire9at__index(ns, 0), 1)), _M0MP210metascreen6triage4Wire10as__number(_M0MP210metascreen6triage4Wire9at__index(_M0MP210metascreen6triage4Wire9at__index(ns, 1), 1))))));
}
function _M0FP210metascreen6triage21trial__anchored__role(ctx, m, r, p) {
  if (!_M0MP210metascreen6triage4Wire5truth(p) || (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(p, "population")) || (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(m, "method")) || (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(r, "result")) || (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage12trial__trial, _M0MP210metascreen6triage4Wire5field(ctx, "all")) || (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage13trial__review, _M0MP210metascreen6triage4Wire5field(ctx, "all")) || (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage14trial__studied, _M0MP210metascreen6triage4Wire5field(p, "population")) || (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage14trial__studied, _M0MP210metascreen6triage4Wire5field(m, "text")) || (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage13trial__actual, _M0MP210metascreen6triage4Wire5field(r, "text")) || !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\d", ""), _M0MP210metascreen6triage4Wire5field(r, "text"))))))))))) {
    return _M0FP210metascreen6triage5empty();
  }
  const a = _M0MP210metascreen6triage4Wire5field(m, "text");
  const b = _M0MP210metascreen6triage4Wire5field(r, "text");
  if (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(p, "design"), _M0FP210metascreen6triage4text("observational")) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:retrospective|medical records|patient charts|administrative claims|registry data|national database|cross[- ]sectional|health survey|chart review)\\b", "i"), _M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0MP210metascreen6triage4Wire5field(ctx, "t"), _M0FP210metascreen6triage4text(" ")), a)) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:extracted|analy[sz]ed|surveyed|reviewed|identified|collected|obtained|completed)\\b", "i"), a) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:patients|participants|respondents|records|prevalence|association|adjusted odds|risk factors|correlation)\\b", "i"), b)))) {
    return _M0FP210metascreen6triage4text("observational");
  }
  if (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(p, "design"), _M0FP210metascreen6triage4text("diagnostic")) && (_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(p, "intervention")) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:diagnostic accuracy|diagnostic performance|diagnostic value)\\b", "i"), _M0MP210metascreen6triage4Wire5field(ctx, "t")) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:reference standard|gold standard|underwent both|confirmed by)\\b", "i"), a) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\bsensitivity\\b", "i"), b) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\bspecificity\\b", "i"), b) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("%", ""), b))))))) {
    return _M0FP210metascreen6triage4text("diagnostic");
  }
  return _M0FP210metascreen6triage5empty();
}
function _M0FP210metascreen6triage28trial__participant__conflict(q, ctx, m, r) {
  if (!_M0MP210metascreen6triage4Wire5truth(_M0FP210metascreen6triage18trial__affirmative(q))) {
    return _M0FP210metascreen6triage5empty();
  }
  if (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(m, "method")) || (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(r, "result")) || (_M0MP210metascreen6triage4Wire3gte(_M0MP210metascreen6triage4Wire5field(m, "index"), _M0MP210metascreen6triage4Wire5field(r, "index")) || (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage13trial__review, _M0MP210metascreen6triage4Wire5field(ctx, "all")) || (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage13trial__actual, _M0MP210metascreen6triage4Wire5field(r, "text")) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:mixed|some|either|most|subset|caregivers?|families|parents?|dyads?|couples?|offspring|partners?|historical controls?|subgroup|pilot phase)\\b", "i"), _M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(q, _M0FP210metascreen6triage4text(" ")), _M0MP210metascreen6triage4Wire5field(ctx, "all")))))))) {
    return _M0FP210metascreen6triage5empty();
  }
  const males = _M0MP210metascreen6triage4Wire9and__then(_M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:only men|male participants only|trials?(?: \\(RCTs?\\))? in men|restricted to men)\\b", "i"), q)), () => _M0FP210metascreen6triage4flag(!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:women|female|both sexes|any sex|any gender)\\b", "i"), q)));
  const females = _M0MP210metascreen6triage4Wire9and__then(_M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:only women|female participants only|trials?(?: \\(RCTs?\\))? in women|restricted to women)\\b", "i"), q)), () => _M0FP210metascreen6triage4flag(!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:men|male|both sexes|any sex|any gender)\\b", "i"), q)));
  if (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:or adults|or children|any age|adults and children|children and adults|maternal|parental|mothers?|pregnan\\w*|prenatal|postpartum|infant feeding|antenatal)\\b", "i"), _M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(q, _M0FP210metascreen6triage4text(" ")), _M0MP210metascreen6triage4Wire5field(ctx, "all")))) {
    const young = _M0MP210metascreen6triage4Wire9and__then(_M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:in|of|for) (?:infants|children|neonates|newborns)\\b", "i"), q)), () => _M0FP210metascreen6triage4flag(!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\badults?\\b", "i"), q)));
    const mature = _M0MP210metascreen6triage4Wire9and__then(_M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:in adults|adults only|restricted to adults)\\b", "i"), q)), () => _M0FP210metascreen6triage4flag(!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:children|infants|adolescents)\\b", "i"), q)));
    const group = _M0MP210metascreen6triage4Wire5truth(young) ? _M0FP210metascreen6triage4text("adults|adult participants|adult patients|adult volunteers") : _M0MP210metascreen6triage4Wire5truth(mature) ? _M0FP210metascreen6triage4text("infants|newborns|neonates") : _M0FP210metascreen6triage5empty();
    const disallow = _M0MP210metascreen6triage4Wire5truth(young) ? _M0FP210metascreen6triage7pattern("\\b(?:pediatric|paediatric|child\\w*|adolescents?|infants?|newborns?|neonat\\w*|youths?|minors?)\\b", "i") : _M0FP210metascreen6triage7pattern("\\b(?:adults?|men|women|elderly)\\b", "i");
    if (_M0MP210metascreen6triage4Wire5truth(group) && (!_M0MP210metascreen6triage4Wire13pattern__test(disallow, _M0MP210metascreen6triage4Wire5field(ctx, "all")) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage16compile__pattern(_M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0FP210metascreen6triage4text("\\b(?:"), group), _M0FP210metascreen6triage4text(")\\b")), _M0FP210metascreen6triage4text("i")), _M0MP210metascreen6triage4Wire5field(ctx, "t")))) {
      const n = _M0MP210metascreen6triage4Wire7present(_M0MP210metascreen6triage4Wire4exec(_M0FP210metascreen6triage16compile__pattern(_M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0FP210metascreen6triage4text("\\b(?:we (?:enrolled|randomi[sz]ed|recruited|included)|a total of|all) ([1-9]\\d{0,5}) (?:healthy |eligible )?(?:"), group), _M0FP210metascreen6triage4text(")\\b")), _M0FP210metascreen6triage4text("i")), _M0MP210metascreen6triage4Wire5field(m, "text")), (available_3) => _M0MP210metascreen6triage4Wire9at__index(available_3, 1));
      if (_M0MP210metascreen6triage4Wire5truth(n) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage16compile__pattern(_M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0FP210metascreen6triage4text("\\b(?:all |of the )?"), n), _M0FP210metascreen6triage4text(" (?:")), group), _M0FP210metascreen6triage4text("|participants|patients)\\b")), _M0FP210metascreen6triage4text("i")), _M0MP210metascreen6triage4Wire5field(r, "text"))) {
        return _M0FP210metascreen6triage4text("age_group");
      }
    }
  }
  if (!_M0MP210metascreen6triage4Wire5truth(males) && !_M0MP210metascreen6triage4Wire5truth(females)) {
    return _M0FP210metascreen6triage5empty();
  }
  const opposite = _M0MP210metascreen6triage4Wire5truth(males) ? _M0FP210metascreen6triage4text("women|female participants|female patients") : _M0FP210metascreen6triage4text("men|male participants|male patients");
  const conflict = _M0MP210metascreen6triage4Wire5truth(males) ? _M0FP210metascreen6triage7pattern("\\b(?:men|males?|boys?|mixed[- ]sex|transgender|cross[- ]sex)\\b", "i") : _M0FP210metascreen6triage7pattern("\\b(?:women|females?|girls?|mixed[- ]sex|transgender|cross[- ]sex)\\b", "i");
  if (_M0MP210metascreen6triage4Wire13pattern__test(conflict, _M0MP210metascreen6triage4Wire5field(ctx, "all")) || !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage16compile__pattern(_M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0FP210metascreen6triage4text("\\b(?:"), opposite), _M0FP210metascreen6triage4text(")\\b")), _M0FP210metascreen6triage4text("i")), _M0MP210metascreen6triage4Wire5field(ctx, "t"))) {
    return _M0FP210metascreen6triage5empty();
  }
  const n = _M0MP210metascreen6triage4Wire7present(_M0MP210metascreen6triage4Wire4exec(_M0FP210metascreen6triage16compile__pattern(_M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0FP210metascreen6triage4text("\\b([1-9]\\d{0,5}) (?:adult |eligible |healthy |postmenopausal |pregnant )?(?:"), opposite), _M0FP210metascreen6triage4text(")\\b")), _M0FP210metascreen6triage4text("i")), _M0MP210metascreen6triage4Wire5field(m, "text")), (available_4) => _M0MP210metascreen6triage4Wire9at__index(available_4, 1));
  if (!_M0MP210metascreen6triage4Wire5truth(n) || !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:we (?:included|recruited|randomi[sz]ed|enrolled)|were (?:randomi[sz]ed|enrolled|assigned|included|recruited))\\b", "i"), _M0MP210metascreen6triage4Wire5field(m, "text"))) {
    return _M0FP210metascreen6triage5empty();
  }
  return _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage16compile__pattern(_M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0FP210metascreen6triage4text("\\b"), n), _M0FP210metascreen6triage4text(" (?:")), opposite), _M0FP210metascreen6triage4text("|participants|patients)\\b")), _M0FP210metascreen6triage4text("i")), _M0MP210metascreen6triage4Wire5field(r, "text")) ? _M0FP210metascreen6triage4text("population_mismatch") : _M0FP210metascreen6triage5empty();
}
function _M0FP210metascreen6triage21trial__selected__role(ctx, m, r, p, parts) {
  if (!_M0MP210metascreen6triage4Wire5truth(p) || (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(m, "method")) || (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(r, "result")) || (_M0MP210metascreen6triage4Wire3gte(_M0MP210metascreen6triage4Wire5field(m, "index"), _M0MP210metascreen6triage4Wire5field(r, "index")) || (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage13trial__review, _M0MP210metascreen6triage4Wire5field(ctx, "all")) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage12trial__trial, _M0MP210metascreen6triage4Wire5field(ctx, "all"))))))) {
    return _M0FP210metascreen6triage5empty();
  }
  const pop = _M0MP210metascreen6triage4Wire4item(parts, _M0IP210metascreen6triage4WirePB3Sub3sub(_M0MP210metascreen6triage4Wire5field(p, "population"), _M0FP210metascreen6triage3num(1)));
  if (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire7present(pop, (available_5) => _M0MP210metascreen6triage4Wire5field(available_5, "method"))) || (_M0MP210metascreen6triage4Wire3gte(_M0MP210metascreen6triage4Wire5field(pop, "index"), _M0MP210metascreen6triage4Wire5field(r, "index")) || (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage14trial__studied, _M0MP210metascreen6triage4Wire5field(pop, "text")) || (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\d", ""), _M0MP210metascreen6triage4Wire5field(r, "text")) || !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage13trial__actual, _M0MP210metascreen6triage4Wire5field(r, "text")))))) {
    return _M0FP210metascreen6triage5empty();
  }
  const a = _M0MP210metascreen6triage4Wire5field(m, "text");
  const b = _M0MP210metascreen6triage4Wire5field(r, "text");
  if (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(p, "design"), _M0FP210metascreen6triage4text("observational")) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(p, "intervention"), _M0FP210metascreen6triage3num(0)) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:retrospectiv\\w*|cross[- ]sectional|questionnaire|survey|registr(?:y|ies)|cohort|administrative claims|medical records|electronic health records|patient charts|population[- ]based|database|observational)\\b", "i"), a) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:analy[sz](?:ed|is)|completed|reviewed|recruited|assessed|collected|surveyed|obtained|extracted|included|recorded|conducted|investigated|examined|participants were)\\b", "i"), a) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:patients|participants|respondents|prevalence|associated|risk factors|correlation|adjusted|odds|incidence|predictors?|association|sample|observed|men|women|children)\\b", "i"), b) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:experimental|prospective intervention|assigned|treatment arms?|treated with|before and after|administered|received treatment|received therapy|interventional|blinded)\\b", "i"), _M0MP210metascreen6triage4Wire5field(ctx, "all"))))))) {
    return _M0FP210metascreen6triage4text("observational");
  }
  if (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(p, "design"), _M0FP210metascreen6triage4text("qualitative")) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage16trial__interview, a) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:thematic|themes?|categories|qualitative)\\b", "i"), _M0MP210metascreen6triage4Wire5field(ctx, "all")) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:themes?|categories|participants|interviewed)\\b", "i"), b) && !_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(p, "intervention")))))) {
    return _M0FP210metascreen6triage4text("qualitative");
  }
  return _M0FP210metascreen6triage5empty();
}
function _M0FP210metascreen6triage21trial__article__types(ctx, m, r) {
  const all = _M0MP210metascreen6triage4Wire5field(ctx, "all");
  const t = _M0MP210metascreen6triage4Wire5field(ctx, "t");
  const meta = _M0MP210metascreen6triage4Wire5field(ctx, "meta");
  if (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(m, "method")) || (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(r, "result")) || _M0MP210metascreen6triage4Wire3lte(_M0MP210metascreen6triage4Wire5field(r, "index"), _M0MP210metascreen6triage4Wire5field(m, "index")))) {
    return _M0FP210metascreen6triage5empty();
  }
  const a = _M0MP210metascreen6triage4Wire5field(m, "text");
  const b = _M0MP210metascreen6triage4Wire5field(r, "text");
  if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage13trial__review, t) && (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage14trial__primary, all) && (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:clinical trial|randomi[sz]ed controlled trial|observational study)\\b", "i"), meta) && (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:survey|case report|cohort study|original data|secondary analysis|study protocol|study (?:and|with)|trial (?:and|with))\\b", "i"), t) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage15trial__searches, a) && (_M0MP210metascreen6triage4Wire3gte(_M0MP210metascreen6triage4Wire5field(_M0FP210metascreen6triage8new__set(_M0MP210metascreen6triage4Wire4each(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire11match__text(a, _M0FP210metascreen6triage9trial__db), () => _M0FP210metascreen6triage4list([])), (x, _discard_) => _M0MP210metascreen6triage4Wire5lower(x))), "size"), _M0FP210metascreen6triage3num(2)) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:[1-9]\\d* (?:articles|studies|publications|papers|trials|RCTs) (?:with|involving|comprising|including) [\\d,]+ (?:patients|participants|subjects)|(?:pooled (?:estimate|odds ratio|effect|risk ratio)|pooled prevalence) (?:was|of) \\d+)\\b", "i"), b) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:included|pooled|meta[- ]?analysis|heterogeneity|95% CI)\\b", "i"), b)))))))) {
    return _M0FP210metascreen6triage4text("synthesis");
  }
  if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage12trial__trial, all) || (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage13trial__review, all) || (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\d", ""), b) || !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage13trial__actual, b)))) {
    return _M0FP210metascreen6triage5empty();
  }
  if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage20trial__observational, t) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage20trial__observational, a) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage14trial__studied, a) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:participants?|patients?|prevalence|associated|analysis|odds ratio|incidence|correlation)\\b", "i"), b)))) {
    return _M0FP210metascreen6triage4text("observational");
  }
  if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:retrospective|cohort study|cross[- ]sectional|case[- ]control)\\b", "i"), t) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:we (?:analy[sz]ed|reviewed|assessed|studied|investigated)|were (?:reviewed|analy[sz]ed|extracted|included)|data from)\\b", "i"), a) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage14trial__studied, a) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:patients?|participants?|prevalence|associated|odds ratio|correlation|adjusted)\\b", "i"), b)))) {
    return _M0FP210metascreen6triage4text("observational");
  }
  return _M0FP210metascreen6triage5empty();
}
function _M0FP210metascreen6triage21trial__linked__design(ctx, parts, proposal) {
  const all = _M0MP210metascreen6triage4Wire5field(ctx, "all");
  const t = _M0MP210metascreen6triage4Wire5field(ctx, "t");
  const meta = _M0MP210metascreen6triage4Wire5field(ctx, "meta");
  if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:previously published|accompanying|pooled data from|our (?:clinical )?trial|concurrently|plus a|as well as a|another cohort|we additionally|companion|we also|in parallel|secondary data|follow-up trial|interim analysis|preliminary data)\\b", "i"), all)) {
    return _M0FP210metascreen6triage5empty();
  }
  const methods = _M0MP210metascreen6triage4Wire6select(parts, (x, _discard_) => _M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(x, "method")));
  const results = _M0MP210metascreen6triage4Wire6select(parts, (x, _discard_) => _M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(x, "result")));
  const found = _M0FP210metascreen6triage4list([]);
  const add = (design, group) => {
    const witnesses = _M0MP210metascreen6triage4Wire8sort__by(_M0MP210metascreen6triage4Wire8to__list(_M0FP210metascreen6triage8new__set(group)), (a, b) => _M0IP210metascreen6triage4WirePB3Sub3sub(_M0MP210metascreen6triage4Wire5field(a, "index"), _M0MP210metascreen6triage4Wire5field(b, "index")));
    if (_M0MP210metascreen6triage4Wire2lt(_M0MP210metascreen6triage4Wire5field(witnesses, "length"), _M0FP210metascreen6triage3num(2)) || _M0MP210metascreen6triage4Wire2gt(_M0MP210metascreen6triage4Wire5field(witnesses, "length"), _M0FP210metascreen6triage3num(4))) {
      return _M0FP210metascreen6triage7missing();
    }
    _M0MP210metascreen6triage4Wire6append(found, _M0FP210metascreen6triage6object([{ _0: "design", _1: design }, { _0: "proof", _1: _M0MP210metascreen6triage4Wire6concat(_M0FP210metascreen6triage4list([_M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("title"), t, _M0FP210metascreen6triage3num(0)])]), _M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire4each(witnesses, (x, _discard_) => _M0MP210metascreen6triage4Wire5field(x, "span")))) }]));
    return _M0FP210metascreen6triage7missing();
  };
  const search_title = _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:systematic (?:literature )?review|meta[-‐ ]?analysis|scoping review|umbrella review|review of (?:the )?literature|narrative review)\\b", "i"), t));
  const confounded = _M0FP210metascreen6triage7pattern("\\b(?:new data|original research|empirical|randomi[sz]ed controlled trial|survey|cohort|case (?:series|report)|and (?:an? )?(?:study|trial|experiment|observational)|original study|pilot study|with (?:a |an )?clinical)\\b", "i");
  if (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage14trial__primary, all) && (!_M0MP210metascreen6triage4Wire13pattern__test(confounded, _M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(t, _M0FP210metascreen6triage4text(" ")), meta)) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:treated with|our patients|we present a case|randomly assigned|were randomi[sz]ed|(?:we|patients) received|recruitment|our (?:study|experiment)|we tested)\\b", "i"), all))) {
    const _bind = _M0MP210metascreen6triage4Wire5items(methods);
    const _bind$2 = _bind.length;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const m = _bind[_];
        _L: {
          const self_ = _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:we (?:conducted|performed|undertook|carried out) (?:an? )?(?:systematic (?:literature )?review|meta[- ]?analysis|scoping review)|(?:in )?this (?:systematic |narrative |scoping )?review (?:examines|summari[sz]es|aims|provides|evaluates|describes|focuses|presents|discusses)|(?:in this (?:article|paper),? )?we review (?:the |current |published )*(?:literature|evidence|studies))\\b", "i"), _M0MP210metascreen6triage4Wire5field(m, "text")));
          const database = _M0MP210metascreen6triage4Wire9and__then(_M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage15trial__searches, _M0MP210metascreen6triage4Wire5field(m, "text"))), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire3gte(_M0MP210metascreen6triage4Wire5field(_M0FP210metascreen6triage8new__set(_M0MP210metascreen6triage4Wire4each(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire11match__text(_M0MP210metascreen6triage4Wire5field(m, "text"), _M0FP210metascreen6triage9trial__db), () => _M0FP210metascreen6triage4list([])), (x, _discard_) => _M0MP210metascreen6triage4Wire5lower(x))), "size"), _M0FP210metascreen6triage3num(2))));
          if (!_M0MP210metascreen6triage4Wire5truth(self_) && !_M0MP210metascreen6triage4Wire5truth(database)) {
            break _L;
          }
          const _bind$3 = _M0MP210metascreen6triage4Wire5items(results);
          const _bind$4 = _bind$3.length;
          let _tmp$2 = 0;
          while (true) {
            const _$2 = _tmp$2;
            if (_$2 < _bind$4) {
              const r = _bind$3[_$2];
              _L$2: {
                if (_M0MP210metascreen6triage4Wire3lte(_M0MP210metascreen6triage4Wire5field(r, "index"), _M0MP210metascreen6triage4Wire5field(m, "index"))) {
                  break _L$2;
                }
                const summary = _M0MP210metascreen6triage4Wire9otherwise(_M0FP210metascreen6triage24trial__synthesis__result(_M0MP210metascreen6triage4Wire5field(r, "text")), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:[1-9]\\d* (?:studies|articles|publications|trials|RCTs) (?:were (?:identified|retrieved|eligible|included)|met (?:our |the )?(?:criteria|inclusion))|(?:pooled (?:estimate|odds ratio|effect|risk ratio|relative risk)|pooled prevalence) (?:was|of) \\d+)\\b", "i"), _M0MP210metascreen6triage4Wire5field(r, "text"))));
                if (_M0MP210metascreen6triage4Wire5truth(search_title) && (_M0MP210metascreen6triage4Wire5truth(self_) && _M0MP210metascreen6triage4Wire5truth(summary))) {
                  add(_M0FP210metascreen6triage4text("synthesis"), _M0FP210metascreen6triage4list([m, r]));
                }
                if (!_M0MP210metascreen6triage4Wire5truth(summary)) {
                  break _L$2;
                }
                if (_M0MP210metascreen6triage4Wire5truth(self_) || _M0MP210metascreen6triage4Wire5truth(search_title)) {
                  const search = _M0MP210metascreen6triage4Wire5truth(database) ? m : _M0MP210metascreen6triage4Wire4find(methods, (x, _discard_) => _M0MP210metascreen6triage4Wire2lt(_M0MP210metascreen6triage4Wire5field(x, "index"), _M0MP210metascreen6triage4Wire5field(r, "index")) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage15trial__searches, _M0MP210metascreen6triage4Wire5field(x, "text")) && _M0MP210metascreen6triage4Wire3gte(_M0MP210metascreen6triage4Wire5field(_M0FP210metascreen6triage8new__set(_M0MP210metascreen6triage4Wire4each(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire11match__text(_M0MP210metascreen6triage4Wire5field(x, "text"), _M0FP210metascreen6triage9trial__db), () => _M0FP210metascreen6triage4list([])), (v, _discard_$2) => _M0MP210metascreen6triage4Wire5lower(v))), "size"), _M0FP210metascreen6triage3num(2))));
                  if (_M0MP210metascreen6triage4Wire5truth(search)) {
                    add(_M0FP210metascreen6triage4text("synthesis"), _M0FP210metascreen6triage4list([m, search, r]));
                  }
                }
                break _L$2;
              }
              _tmp$2 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          break _L;
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  if (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage13trial__humans, all) && (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage13trial__review, all) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:owners?|veterinarians?|case reports?|humanized|tissue samples from|clinical investigation)\\b", "i"), all))) {
    const animals = _M0MP210metascreen6triage4Wire6select(_M0FP210metascreen6triage14trial__species, (x, _discard_) => _M0MP210metascreen6triage4Wire13pattern__test(x, all));
    if (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(animals, "length"), _M0FP210metascreen6triage3num(1))) {
      const animal = _M0MP210metascreen6triage4Wire9at__index(animals, 0);
      const _bind = _M0MP210metascreen6triage4Wire5items(methods);
      const _bind$2 = _bind.length;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$2) {
          const m = _bind[_];
          _L: {
            if (!_M0MP210metascreen6triage4Wire13pattern__test(animal, _M0MP210metascreen6triage4Wire5field(m, "text")) || (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:adult|male|female|aged|\\d+)\\b", "i"), _M0MP210metascreen6triage4Wire5field(m, "text")) || !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:we used|we studied|were (?:used|injected|assigned|randomi[sz]ed|divided|administered|treated|given|fed)|underwent|received|were subjected)\\b", "i"), _M0MP210metascreen6triage4Wire5field(m, "text")))) {
              break _L;
            }
            const _bind$3 = _M0MP210metascreen6triage4Wire5items(results);
            const _bind$4 = _bind$3.length;
            let _tmp$2 = 0;
            while (true) {
              const _$2 = _tmp$2;
              if (_$2 < _bind$4) {
                const r = _bind$3[_$2];
                _L$2: {
                  if (_M0MP210metascreen6triage4Wire3lte(_M0MP210metascreen6triage4Wire5field(r, "index"), _M0MP210metascreen6triage4Wire5field(m, "index")) || (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\d", ""), _M0MP210metascreen6triage4Wire5field(r, "text")) || !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage13trial__actual, _M0MP210metascreen6triage4Wire5field(r, "text")))) {
                    break _L$2;
                  }
                  if (_M0MP210metascreen6triage4Wire13pattern__test(animal, _M0MP210metascreen6triage4Wire5field(r, "text")) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:treated|injected|animals?|control|sham|group|compared|dose|survival|weight|blood|activity)\\b", "i"), _M0MP210metascreen6triage4Wire5field(r, "text"))) {
                    add(_M0FP210metascreen6triage4text("laboratory"), _M0FP210metascreen6triage4list([m, r]));
                  }
                  break _L$2;
                }
                _tmp$2 = _$2 + 1 | 0;
                continue;
              } else {
                break;
              }
            }
            break _L;
          }
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
    }
  }
  const blocked = _M0MP210metascreen6triage4Wire9otherwise(_M0MP210metascreen6triage4Wire9otherwise(_M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage12trial__trial, all)), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage13trial__review, all))), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:interventional|pre[- ]?post|unblinded|experimental|intervention (?:group|study)|received (?:therapy|treatment)|administered|assigned to|treated with|randomly|comparison groups?|following treatment|before and after|intervention was|intervention consisted)\\b", "i"), all)));
  if (!_M0MP210metascreen6triage4Wire5truth(blocked)) {
    const sample = _M0FP210metascreen6triage7pattern("\\b(?:respondents?|patients?|participants?|records?|people|adults?|men|women|subjects?|individuals?|children|adolescents?|students?|physicians?|nurses?|households?|volunteers?|cases?|controls?|pregnancies|births?|residents?|survivors?|clinicians?)\\b", "i");
    const population = (x) => _M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(_M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(sample, _M0MP210metascreen6triage4Wire5field(x, "text"))), () => _M0FP210metascreen6triage4flag(!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:eligible for|eligibility|inclusion criteria|exclusion criteria|estimated sample|sample size calculation|power calculation|would be|were invited)\\b", "i"), _M0MP210metascreen6triage4Wire5field(x, "text")))), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:recruited|included|interviewed|selected|surveyed|completed|responded|returned|enrolled|sample of|data (?:of|from)|[1-9]\\d*(?:,\\d{3})*)\\b", "i"), _M0MP210metascreen6triage4Wire5field(x, "text"))));
    const _bind = _M0MP210metascreen6triage4Wire5items(methods);
    const _bind$2 = _bind.length;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const m = _bind[_];
        _L: {
          const explicit = _M0MP210metascreen6triage4Wire9and__then(_M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage20trial__observational, _M0MP210metascreen6triage4Wire5field(m, "text"))), () => _M0MP210metascreen6triage4Wire9otherwise(_M0MP210metascreen6triage4Wire5field(m, "attributed"), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^(?:(?:study )?design[:. ]+|(?:an? |our |this )?(?:prospective |retrospective |descriptive |national |multicenter )?(?:cross[- ]sectional|observational|case[- ]control|retrospective))|(?:was|were) (?:carried out|undertaken|performed|conducted)", "i"), _M0MP210metascreen6triage4Wire5field(m, "text")))));
          const survey = _M0MP210metascreen6triage4Wire9and__then(_M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:questionnaires?|survey(?:ed|s)?|interviews?)\\b", "i"), _M0MP210metascreen6triage4Wire5field(m, "text"))), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:administered|conducted|returned|responded|completed|surveyed|distributed|mailed|interviewed|analy[sz]ed)\\b", "i"), _M0MP210metascreen6triage4Wire5field(m, "text"))));
          const registry = _M0MP210metascreen6triage4Wire9and__then(_M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:patient charts|administrative claims|national (?:database|registr\\w+)|medical records|record linkage|registry data|hospital records|insurance claims)\\b", "i"), _M0MP210metascreen6triage4Wire5field(m, "text"))), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:analy[sz]ed|reviewed|extracted|obtained|identified|collected|included)\\b", "i"), _M0MP210metascreen6triage4Wire5field(m, "text"))));
          if (!(_M0MP210metascreen6triage4Wire5truth(explicit) || (_M0MP210metascreen6triage4Wire5truth(survey) || _M0MP210metascreen6triage4Wire5truth(registry)))) {
            break _L;
          }
          const _bind$3 = _M0MP210metascreen6triage4Wire5items(results);
          const _bind$4 = _bind$3.length;
          let _tmp$2 = 0;
          while (true) {
            const _$2 = _tmp$2;
            if (_$2 < _bind$4) {
              const r = _bind$3[_$2];
              _L$2: {
                if (_M0MP210metascreen6triage4Wire3lte(_M0MP210metascreen6triage4Wire5field(r, "index"), _M0MP210metascreen6triage4Wire5field(m, "index")) || (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\d", ""), _M0MP210metascreen6triage4Wire5field(r, "text")) || !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:was|were|reported|completed|observed|had|associated|responded|found|returned|showed|identified|prevalence|incidence)\\b", "i"), _M0MP210metascreen6triage4Wire5field(r, "text")))) {
                  break _L$2;
                }
                const measured = _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:odds ratio|risk factors?|predictors?|correlation|adjusted|association|associated|prevalence|incidence|hazard ratio|respondents?|responded|response rate|returned|completed (?:the )?(?:survey|questionnaire))\\b", "i"), _M0MP210metascreen6triage4Wire5field(r, "text")));
                const pop = _M0MP210metascreen6triage4Wire4find(methods, (x, _discard_) => _M0MP210metascreen6triage4Wire2lt(_M0MP210metascreen6triage4Wire5field(x, "index"), _M0MP210metascreen6triage4Wire5field(r, "index")) && (_M0MP210metascreen6triage4Wire3lte(_M0FP210metascreen6triage3abs(_M0IP210metascreen6triage4WirePB3Sub3sub(_M0MP210metascreen6triage4Wire5field(x, "index"), _M0MP210metascreen6triage4Wire5field(m, "index"))), _M0FP210metascreen6triage3num(3)) && _M0MP210metascreen6triage4Wire5truth(population(x))));
                if (!_M0MP210metascreen6triage4Wire5truth(pop)) {
                  break _L$2;
                }
                if (_M0MP210metascreen6triage4Wire5truth(explicit) && (_M0MP210metascreen6triage4Wire5truth(measured) || _M0MP210metascreen6triage4Wire13pattern__test(sample, _M0MP210metascreen6triage4Wire5field(r, "text")) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("%", ""), _M0MP210metascreen6triage4Wire5field(r, "text")))) {
                  add(_M0FP210metascreen6triage4text("observational"), _M0FP210metascreen6triage4list([m, pop, r]));
                }
                if (!_M0MP210metascreen6triage4Wire5truth(proposal) || (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(proposal, "design"), _M0FP210metascreen6triage4text("observational")) || (_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(proposal, "intervention")) || (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(m, "index"), _M0MP210metascreen6triage4Wire5field(proposal, "methods")) || (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(r, "index"), _M0MP210metascreen6triage4Wire5field(proposal, "results")) || (!_M0MP210metascreen6triage4Wire5truth(measured) || !_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(m, "attributed")))))))) {
                  break _L$2;
                }
                const participant = _M0MP210metascreen6triage4Wire4item(parts, _M0IP210metascreen6triage4WirePB3Sub3sub(_M0MP210metascreen6triage4Wire5field(proposal, "population"), _M0FP210metascreen6triage3num(1)));
                if (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire7present(participant, (available_6) => _M0MP210metascreen6triage4Wire5field(available_6, "method"))) || (!_M0MP210metascreen6triage4Wire5truth(population(participant)) || _M0MP210metascreen6triage4Wire2gt(_M0FP210metascreen6triage3abs(_M0IP210metascreen6triage4WirePB3Sub3sub(_M0MP210metascreen6triage4Wire5field(participant, "index"), _M0MP210metascreen6triage4Wire5field(m, "index"))), _M0FP210metascreen6triage3num(3)))) {
                  break _L$2;
                }
                const intent = _M0FP210metascreen6triage7pattern("\\b(?:association|associated with|prevalence|risk factors?|predictors?|patterns of|attitudes?|correlates?|epidemiology|incidence|perceptions?|knowledge|experiences?|beliefs?|practices|determinants?|survey|questionnaire|cohort|population-based)\\b", "i");
                if ((_M0MP210metascreen6triage4Wire5truth(registry) || _M0MP210metascreen6triage4Wire5truth(survey)) && (_M0MP210metascreen6triage4Wire13pattern__test(intent, _M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(t, _M0FP210metascreen6triage4text(" ")), _M0MP210metascreen6triage4Wire5field(m, "text"))) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:we |this study |data (?:were|from)|our )", "i"), _M0MP210metascreen6triage4Wire5field(m, "text")))) {
                  add(_M0FP210metascreen6triage4text("observational"), _M0FP210metascreen6triage4list([m, participant, r]));
                }
                break _L$2;
              }
              _tmp$2 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          break _L;
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  if (_M0MP210metascreen6triage4Wire2gt(_M0MP210metascreen6triage4Wire5field(_M0FP210metascreen6triage8new__set(_M0MP210metascreen6triage4Wire4each(found, (x, _discard_) => _M0MP210metascreen6triage4Wire5field(x, "design"))), "size"), _M0FP210metascreen6triage3num(1))) {
    return _M0FP210metascreen6triage6object([{ _0: "conflict", _1: _M0FP210metascreen6triage4flag(true) }]);
  }
  return _M0MP210metascreen6triage4Wire9at__index(found, 0);
}
function _M0FP210metascreen6triage20trial__contradiction(rule, design, proof) {
  const standalone = _M0FP210metascreen6triage4flag(_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(rule, "field"), _M0FP210metascreen6triage4text("design")));
  if (_M0IP210metascreen6triage4WirePB2Eq5equal(design, _M0FP210metascreen6triage4text("randomized")) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage11trial__pure, _M0MP210metascreen6triage4Wire5field(rule, "quote"))) {
    return _M0FP210metascreen6triage5empty();
  }
  return _M0FP210metascreen6triage6object([{ _0: "id", _1: _M0MP210metascreen6triage4Wire5field(rule, "id") }, { _0: "field", _1: _M0MP210metascreen6triage4Wire5field(rule, "field") }, { _0: "proof", _1: proof }, { _0: "design", _1: design }, { _0: "status", _1: _M0MP210metascreen6triage4Wire5truth(standalone) || _M0IP210metascreen6triage4WirePB2Eq5equal(design, _M0FP210metascreen6triage4text("randomized")) ? _M0FP210metascreen6triage4text("reported") : _M0FP210metascreen6triage4text("negated") }, { _0: "value", _1: _M0MP210metascreen6triage4Wire5truth(standalone) ? (_M0IP210metascreen6triage4WirePB2Eq5equal(design, _M0FP210metascreen6triage4text("randomized")) ? _M0MP210metascreen6triage4Wire9at__index(_M0MP210metascreen6triage4Wire5field(rule, "value"), 0) : design) : _M0IP210metascreen6triage4WirePB2Eq5equal(design, _M0FP210metascreen6triage4text("randomized")) ? _M0FP210metascreen6triage4flag(true) : _M0FP210metascreen6triage5empty() }]);
}
function _M0FP210metascreen6triage16clinical__inputs(ports, record) {
  const t = _M0MP210metascreen6triage4Wire5field(record, "title");
  const a = _M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire5field(record, "abstract"), () => _M0FP210metascreen6triage4text(""));
  const meta = _M0MP210metascreen6triage4Wire4join(_M0MP210metascreen6triage4Wire6concat(_M0MP210metascreen6triage4Wire6concat(_M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire5field(record, "keywords"), () => _M0FP210metascreen6triage4list([]))), _M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire5field(record, "publicationTypes"), () => _M0FP210metascreen6triage4list([])))), _M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire5field(record, "meshTerms"), () => _M0FP210metascreen6triage4list([])))), _M0FP210metascreen6triage4text("\n"));
  const all = _M0MP210metascreen6triage4Wire4join(_M0FP210metascreen6triage4list([t, a, meta]), _M0FP210metascreen6triage4text("\n"));
  if (!_M0MP210metascreen6triage4Wire5truth(t) || (_M0MP210metascreen6triage4Wire2gt(_M0MP210metascreen6triage4Wire5field(t, "length"), _M0FP210metascreen6triage3num(500)) || (_M0MP210metascreen6triage4Wire2gt(_M0MP210metascreen6triage4Wire5field(a, "length"), _M0FP210metascreen6triage3num(12000)) || (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage16clinical__unsafe, all) || (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage18clinical__borrowed, t) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage24clinical__title__problem, t)))))) {
    return _M0FP210metascreen6triage7missing();
  }
  const sections = _M0MP210metascreen6triage4Wire6concat(_M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire5field(record, "abstractSections"), () => _M0FP210metascreen6triage4list([]))), _M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire18assemble__abstract(ports, _M0FP210metascreen6triage4list([_M0FP210metascreen6triage6object([{ _0: "text", _1: a }, { _0: "map", _1: _M0FP210metascreen6triage4list([]) }, { _0: "field", _1: _M0FP210metascreen6triage6object([]) }])])), "abstractSections")));
  const parts = _M0MP210metascreen6triage4Wire9sentences(ports, a);
  if (_M0MP210metascreen6triage4Wire2gt(_M0MP210metascreen6triage4Wire5field(parts, "length"), _M0FP210metascreen6triage3num(100))) {
    return _M0FP210metascreen6triage7missing();
  }
  const eligible = _M0FP210metascreen6triage4list([]);
  const _bind = _M0MP210metascreen6triage4Wire5items(parts);
  const _bind$2 = _bind.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const p = _bind[_];
      _L: {
        const cats = _M0MP210metascreen6triage4Wire4each(_M0MP210metascreen6triage4Wire6select(sections, (c, _discard_) => _M0MP210metascreen6triage4Wire2lt(_M0MP210metascreen6triage4Wire5field(c, "start"), _M0IP210metascreen6triage4WirePB3Add3add(_M0MP210metascreen6triage4Wire5field(p, "start"), _M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire5field(p, "text"), "length"))) && _M0MP210metascreen6triage4Wire2gt(_M0MP210metascreen6triage4Wire5field(c, "end"), _M0MP210metascreen6triage4Wire5field(p, "start"))), (c, _discard_) => _M0MP210metascreen6triage4Wire5field(c, "category"));
        if (_M0MP210metascreen6triage4Wire2gt(_M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire5field(p, "text"), "length"), _M0FP210metascreen6triage3num(1100)) || (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage18clinical__borrowed, _M0MP210metascreen6triage4Wire5field(p, "text")) || (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("[\\.\\?!。]$", ""), _M0MP210metascreen6triage4Wire5field(p, "text")) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^(?:introduction|aims?|conclusions?|objectives?|discussion|background|purpose|目的|背景|结论)\\b", "i"), _M0MP210metascreen6triage4Wire5field(p, "text"))))) {
          break _L;
        }
        if (_M0MP210metascreen6triage4Wire3any(cats, (c, _discard_) => !_M0MP210metascreen6triage4Wire8includes(_M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("Unstructured"), _M0FP210metascreen6triage4text("Methods"), _M0FP210metascreen6triage4text("Results")]), c))) {
          break _L;
        }
        _M0MP210metascreen6triage4Wire6append(eligible, _M0MP210metascreen6triage4Wire5merge(_M0MP210metascreen6triage4Wire5merge(_M0FP210metascreen6triage6object([]), p), _M0FP210metascreen6triage6object([{ _0: "method", _1: _M0MP210metascreen6triage4Wire9and__then(_M0FP210metascreen6triage4flag(!_M0MP210metascreen6triage4Wire8includes(cats, _M0FP210metascreen6triage4text("Results"))), () => _M0FP210metascreen6triage4flag(!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^(?:results|findings|结果)\\b", "i"), _M0MP210metascreen6triage4Wire5field(p, "text")))) }, { _0: "section", _1: _M0MP210metascreen6triage4Wire9otherwise(_M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire8includes(cats, _M0FP210metascreen6triage4text("Methods"))), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage18clinical__method__, _M0MP210metascreen6triage4Wire5field(p, "text")))) }, { _0: "span", _1: _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("abstract"), _M0MP210metascreen6triage4Wire5field(p, "text"), _M0MP210metascreen6triage4Wire5field(p, "start")]) }])));
        break _L;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FP210metascreen6triage6object([{ _0: "t", _1: t }, { _0: "all", _1: all }, { _0: "meta", _1: meta }, { _0: "a", _1: a }, { _0: "parts", _1: eligible }]);
}
function _M0FP210metascreen6triage19clinical__assertion(ctx, design, parts) {
  return _M0FP210metascreen6triage6object([{ _0: "design", _1: design }, { _0: "proof", _1: _M0MP210metascreen6triage4Wire6concat(_M0FP210metascreen6triage4list([_M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("title"), _M0MP210metascreen6triage4Wire5field(ctx, "t"), _M0FP210metascreen6triage3num(0)])]), _M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire4each(parts, (x, _discard_) => _M0MP210metascreen6triage4Wire5field(x, "span")))) }]);
}
function _M0FP210metascreen6triage15clinical__topic(ctx, rule, input_proposal) {
  const proposal = _M0MP210metascreen6triage4Wire11default__to(input_proposal, _M0FP210metascreen6triage5empty());
  const t = _M0MP210metascreen6triage4Wire5field(ctx, "t");
  const all = _M0MP210metascreen6triage4Wire5field(ctx, "all");
  const parts = _M0MP210metascreen6triage4Wire5field(ctx, "parts");
  const q = _M0MP210metascreen6triage4Wire5field(rule, "quote");
  if (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(rule, "field"), _M0FP210metascreen6triage4text("concept")) || (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:or|except|alternativ\\w*|irrespective|regardless|any disease|exclude\\w*|without|either|healthy volunteers)\\b|或|排除|除外", "i"), _M0MP210metascreen6triage4Wire7replace(q, _M0FP210metascreen6triage7pattern("异基因或自体|自体或异基因", "g"), _M0FP210metascreen6triage4text(""))) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage12clinical__co, _M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(q, _M0FP210metascreen6triage4text(" ")), all)))) {
    return _M0FP210metascreen6triage7missing();
  }
  const target = _M0MP210metascreen6triage4Wire6select(_M0FP210metascreen6triage15clinical__areas, (input_1, _discard_) => {
    const re = _M0MP210metascreen6triage4Wire9at__index(input_1, 1);
    return _M0MP210metascreen6triage4Wire13pattern__test(re, q);
  });
  if (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(target, "length"), _M0FP210metascreen6triage3num(1)) || _M0MP210metascreen6triage4Wire13pattern__test(_M0MP210metascreen6triage4Wire9at__index(_M0MP210metascreen6triage4Wire9at__index(target, 0), 1), all)) {
    return _M0FP210metascreen6triage7missing();
  }
  const prefix = _M0MP210metascreen6triage4Wire5slice(q, _M0FP210metascreen6triage3num(0), _M0MP210metascreen6triage4Wire6search(q, _M0MP210metascreen6triage4Wire9at__index(_M0MP210metascreen6triage4Wire9at__index(target, 0), 1)));
  if (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(rule, "op"), _M0FP210metascreen6triage4text("contains_concept")) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("(?:\\b(?:in|with|for|undergoing|of|among|diagnosed with|suffering from|having) (?:[a-z‐-]+ ){0,5}$|纳入|患有|治疗)", "i"), prefix)) {
    return _M0FP210metascreen6triage7missing();
  }
  const selected = _M0MP210metascreen6triage4Wire9and__then(proposal, () => _M0MP210metascreen6triage4Wire4find(parts, (p, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(p, "index"), _M0MP210metascreen6triage4Wire5field(proposal, "population")) && _M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(p, "method"))));
  const actual = _M0MP210metascreen6triage4Wire6select(_M0FP210metascreen6triage15clinical__areas, (input_2, _discard_) => {
    const re = _M0MP210metascreen6triage4Wire9at__index(input_2, 1);
    return _M0MP210metascreen6triage4Wire13pattern__test(re, _M0MP210metascreen6triage4Wire5truth(selected) ? _M0MP210metascreen6triage4Wire5field(selected, "text") : t);
  });
  if (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire9at__index(_M0MP210metascreen6triage4Wire9at__index(target, 0), 0), _M0FP210metascreen6triage4text("transplant")) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:stem cells?|hematolog\\w*|haematolog\\w*|conditioning|marrow|graft|transplant\\w*|irradiation|cord blood)\\b|移植|预处理|照射|干细胞", "i"), all)) {
    return _M0FP210metascreen6triage7missing();
  }
  if (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(actual, "length"), _M0FP210metascreen6triage3num(1)) || _M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire6select(_M0FP210metascreen6triage15clinical__areas, (input_3, _discard_) => {
    const re = _M0MP210metascreen6triage4Wire9at__index(input_3, 1);
    return _M0MP210metascreen6triage4Wire13pattern__test(re, all);
  }), "length"), _M0FP210metascreen6triage3num(1))) {
    return _M0FP210metascreen6triage7missing();
  }
  const re = _M0MP210metascreen6triage4Wire9at__index(_M0MP210metascreen6triage4Wire9at__index(actual, 0), 1);
  const direct = _M0MP210metascreen6triage4Wire9otherwise(_M0MP210metascreen6triage4Wire9otherwise(_M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage17clinical__therapy, t)), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage15clinical__index, t))), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:for|in|after|versus|vs\\.?)\\b", "i"), t)));
  if (!_M0MP210metascreen6triage4Wire5truth(direct) && !_M0MP210metascreen6triage4Wire5truth(selected)) {
    return _M0FP210metascreen6triage7missing();
  }
  const m = _M0MP210metascreen6triage4Wire4find(parts, (p, _discard_) => (!_M0MP210metascreen6triage4Wire5truth(proposal) || _M0IP210metascreen6triage4WirePB2Eq5equal(p, selected)) && (_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(p, "method")) && (_M0MP210metascreen6triage4Wire13pattern__test(re, _M0MP210metascreen6triage4Wire5field(p, "text")) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage15clinical__index, _M0MP210metascreen6triage4Wire5field(p, "text")) && ((_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(p, "section")) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:we |enrolled|recruited|included|randomi[sz]ed|allocated|assigned|underwent|consecutive|participated)\\b|本院|纳入|入组", "i"), _M0MP210metascreen6triage4Wire5field(p, "text"))) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:family history|controls with|cohort of controls|controls? only|subsample|selected from|screened for|suspected|accompanied by)\\b", "i"), _M0MP210metascreen6triage4Wire5field(p, "text")))))));
  if (!_M0MP210metascreen6triage4Wire5truth(m)) {
    return _M0FP210metascreen6triage7missing();
  }
  const witness = _M0MP210metascreen6triage4Wire4find(parts, (p, _discard_) => _M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(p, "index"), _M0MP210metascreen6triage4Wire5field(m, "index")) && (_M0MP210metascreen6triage4Wire13pattern__test(re, _M0MP210metascreen6triage4Wire5field(p, "text")) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:treated|treatment|efficacy|compared|outcomes?|evaluated|assessed|underwent|response|severity|reduced|improved|surgery|diagnosed|participants|patients)\\b|患者|治疗|疗效", "i"), _M0MP210metascreen6triage4Wire5field(p, "text"))));
  if (_M0MP210metascreen6triage4Wire5truth(proposal)) {
    const result = _M0MP210metascreen6triage4Wire4find(parts, (p, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(p, "index"), _M0MP210metascreen6triage4Wire5field(proposal, "results")) && (_M0MP210metascreen6triage4Wire2gt(_M0MP210metascreen6triage4Wire5field(p, "index"), _M0MP210metascreen6triage4Wire5field(m, "index")) && (_M0MP210metascreen6triage4Wire13pattern__test(re, _M0MP210metascreen6triage4Wire5field(p, "text")) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\d", ""), _M0MP210metascreen6triage4Wire5field(p, "text")) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:improved|reduced|response|severity|increased|decreased|achieved|died|mortality|survival|recurrence)\\b|降低|升高|改善", "i"), _M0MP210metascreen6triage4Wire5field(p, "text"))))));
    if (!_M0MP210metascreen6triage4Wire5truth(result) || !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:randomi[sz]ed|enrolled|recruited|assigned|we included)\\b|纳入|入组", "i"), _M0MP210metascreen6triage4Wire5field(m, "text"))) {
      return _M0FP210metascreen6triage7missing();
    }
    return _M0FP210metascreen6triage19clinical__assertion(ctx, _M0FP210metascreen6triage4text("off_topic"), _M0FP210metascreen6triage4list([m, result]));
  }
  if (_M0MP210metascreen6triage4Wire5truth(witness)) {
    return _M0FP210metascreen6triage19clinical__assertion(ctx, _M0FP210metascreen6triage4text("off_topic"), _M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire8sort__by(_M0FP210metascreen6triage4list([m, witness]), (a, b) => _M0IP210metascreen6triage4WirePB3Sub3sub(_M0MP210metascreen6triage4Wire5field(a, "index"), _M0MP210metascreen6triage4Wire5field(b, "index")))));
  }
  if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage17clinical__therapy, t) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:randomi[sz]ed|assigned|recruited|enrolled|we included)\\b|入组|纳入", "i"), _M0MP210metascreen6triage4Wire5field(m, "text")) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\d", ""), _M0MP210metascreen6triage4Wire5field(m, "text")))) {
    return _M0FP210metascreen6triage19clinical__assertion(ctx, _M0FP210metascreen6triage4text("off_topic"), _M0FP210metascreen6triage4list([m]));
  }
  return _M0FP210metascreen6triage7missing();
}
function _M0FP210metascreen6triage16condition__proof(ports, record, rule) {
  if (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(rule, "type"), _M0FP210metascreen6triage4text("include")) || (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(rule, "op"), _M0FP210metascreen6triage4text("contains_concept")) || (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(rule, "field"), _M0FP210metascreen6triage4text("concept")) || (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(rule, "mode"), _M0FP210metascreen6triage4text("hybrid")) || (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(rule, "required")) || (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(rule, "stage"), _M0FP210metascreen6triage4text("abstract")) || (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(rule, "value"), _M0MP210metascreen6triage4Wire5field(rule, "quote")) || _M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(rule, "unit"), _M0FP210metascreen6triage4text(""))))))))) {
    return _M0FP210metascreen6triage7missing();
  }
  const ctx = _M0FP210metascreen6triage16clinical__inputs(ports, record);
  if (!_M0MP210metascreen6triage4Wire5truth(ctx) || (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage16clinical__review, _M0MP210metascreen6triage4Wire5field(ctx, "all")) || !_M0MP210metascreen6triage4Wire3any(_M0FP210metascreen6triage15clinical__areas, (input_4, _discard_) => {
    const re = _M0MP210metascreen6triage4Wire9at__index(input_4, 1);
    return _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire7present(_M0MP210metascreen6triage4Wire11match__text(_M0MP210metascreen6triage4Wire5field(rule, "quote"), re), (available_5) => _M0MP210metascreen6triage4Wire9at__index(available_5, 0)), _M0MP210metascreen6triage4Wire7replace(_M0MP210metascreen6triage4Wire5field(rule, "quote"), _M0FP210metascreen6triage7pattern("^(?:异基因或自体|自体或异基因)", ""), _M0FP210metascreen6triage4text("")));
  }))) {
    return _M0FP210metascreen6triage7missing();
  }
  return _M0FP210metascreen6triage15clinical__topic(ctx, rule, _M0FP210metascreen6triage7missing());
}
function _M0FP210metascreen6triage19direct__corroborate(kind, parts, site, title) {
  const method_ = new _M0TPB8MutLocalGWRP210metascreen6triage4WireRP210metascreen6triage4WireERP210metascreen6triage4WireE((_discard_, _discard_$2) => _M0FP210metascreen6triage4flag(false));
  const result = new _M0TPB8MutLocalGWRP210metascreen6triage4WireRP210metascreen6triage4WireERP210metascreen6triage4WireE((_discard_, _discard_$2) => _M0FP210metascreen6triage4flag(false));
  if (_M0IP210metascreen6triage4WirePB2Eq5equal(kind, _M0FP210metascreen6triage4text("reviews")) || (_M0IP210metascreen6triage4WirePB2Eq5equal(kind, _M0FP210metascreen6triage4text("systematic")) || _M0IP210metascreen6triage4WirePB2Eq5equal(kind, _M0FP210metascreen6triage4text("meta")))) {
    method_.val = (s, _discard_) => _M0MP210metascreen6triage4Wire9and__then(_M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:we (?:systematically )?searched|(?:were|was) (?:systematically )?searched|(?:electronic |systematic |literature |database )*search(?:es)? (?:of|in|was (?:performed|conducted)|were (?:performed|conducted)))\\b|检索", "i"), s)), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire3gte(_M0MP210metascreen6triage4Wire5field(_M0FP210metascreen6triage8new__set(_M0MP210metascreen6triage4Wire4each(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire11match__text(s, _M0FP210metascreen6triage17direct__databases), () => _M0FP210metascreen6triage4list([])), (x, _discard_$2) => _M0MP210metascreen6triage4Wire5lower(x))), "size"), _M0FP210metascreen6triage3num(2))));
    result.val = (s, _discard_) => _M0MP210metascreen6triage4Wire9and__then(_M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage20direct__yield__count, s)), () => _M0FP210metascreen6triage4flag(!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:their|earlier|elsewhere|previously|other authors|another|prior|could|would)\\b", "i"), s)));
  } else {
    if (_M0IP210metascreen6triage4WirePB2Eq5equal(kind, _M0FP210metascreen6triage4text("retrospective")) || _M0IP210metascreen6triage4WirePB2Eq5equal(kind, _M0FP210metascreen6triage4text("observational"))) {
      method_.val = (s, _discard_) => _M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(_M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage16direct__observed, s)), () => _M0MP210metascreen6triage4Wire9otherwise(_M0FP210metascreen6triage4flag(_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(kind, _M0FP210metascreen6triage4text("retrospective"))), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("retrospective", "i"), s)))), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:we (?:conducted|performed|reviewed|analy[sz]ed)|in this|included|were included|were reviewed|were analy[sz]ed)\\b", "i"), s))), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:participants|patients|records|charts|database)\\b", "i"), s)));
      result.val = (s, _discard_) => _M0MP210metascreen6triage4Wire9and__then(_M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b\\d+ (?:patients|participants|records|charts)\\b", "i"), s)), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage16direct__outcomes, s)));
    } else {
      if (_M0IP210metascreen6triage4WirePB2Eq5equal(kind, _M0FP210metascreen6triage4text("animals"))) {
        const species = _M0MP210metascreen6triage4Wire7present(_M0MP210metascreen6triage4Wire4exec(_M0FP210metascreen6triage7pattern("\\b(?:rats|mice|dogs|rabbits|pigs|monkeys|sheep|hamsters)\\b", "i"), title), (available_3) => _M0MP210metascreen6triage4Wire9at__index(available_3, 0));
        if (!_M0MP210metascreen6triage4Wire5truth(species)) {
          return _M0FP210metascreen6triage5empty();
        }
        const re = _M0FP210metascreen6triage16compile__pattern(_M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0FP210metascreen6triage4text("\\b"), species), _M0FP210metascreen6triage4text("\\b")), _M0FP210metascreen6triage4text("i"));
        method_.val = (s, _discard_) => _M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(_M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(re, s)), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:adult|male|female|\\d+)\\b", "i"), s))), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:were (?:assigned|treated|randomi[sz]ed|divided|given)|underwent|received|we used)\\b", "i"), s)));
        result.val = (s, _discard_) => _M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(_M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(re, s)), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage16direct__outcomes, s))), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\d", ""), s)));
      } else {
        if (_M0IP210metascreen6triage4WirePB2Eq5equal(kind, _M0FP210metascreen6triage4text("series"))) {
          method_.val = (s, _discard_) => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:we (?:present|describe|report)|this case series included) (?:a case series of )?[1-9]\\d* (?:patients|cases)\\b", "i"), s));
          result.val = (s, m) => {
            const n = _M0MP210metascreen6triage4Wire7present(_M0MP210metascreen6triage4Wire11match__text(m, _M0FP210metascreen6triage7pattern("\\b([1-9]\\d*) (?:patients|cases)\\b", "i")), (available_4) => _M0MP210metascreen6triage4Wire9at__index(available_4, 1));
            return _M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(_M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire2gt(_M0MP210metascreen6triage4Wire10as__number(n), _M0FP210metascreen6triage3num(1))), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage16compile__pattern(_M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0FP210metascreen6triage4text("\\b"), n), _M0FP210metascreen6triage4text(" (?:patients|cases)\\b")), _M0FP210metascreen6triage4text("i")), s))), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage16direct__outcomes, s)));
          };
        } else {
          if (_M0IP210metascreen6triage4WirePB2Eq5equal(kind, _M0FP210metascreen6triage4text("case"))) {
            method_.val = (s, _discard_) => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^(?:(?:case (?:presentation|report|description)|case)\\s*:?\\s*|we (?:report|present|describe) (?:the case of )?)an? \\d{1,3}[- ]year[- ]old (?:patient|man|woman|boy|girl|male|female)\\b", "i"), s));
            result.val = (s, _discard_) => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^(?:the patient|this patient) (?:was (?:diagnosed|treated|discharged)|underwent|received|recovered|died)\\b", "i"), s));
          } else {
            if (_M0IP210metascreen6triage4WirePB2Eq5equal(kind, _M0FP210metascreen6triage4text("minimallyInvasive")) || (_M0IP210metascreen6triage4WirePB2Eq5equal(kind, _M0FP210metascreen6triage4text("special")) || _M0IP210metascreen6triage4WirePB2Eq5equal(kind, _M0FP210metascreen6triage4text("operation")))) {
              const re = _M0MP210metascreen6triage4Wire8fallback(site, () => _M0IP210metascreen6triage4WirePB2Eq5equal(kind, _M0FP210metascreen6triage4text("special")) ? _M0FP210metascreen6triage15direct__special : _M0FP210metascreen6triage38direct__minimally__invasive__procedure);
              method_.val = (s, _discard_) => _M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(_M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage18direct__population, s)), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(re, s))), () => _M0MP210metascreen6triage4Wire9otherwise(_M0FP210metascreen6triage4flag(_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(kind, _M0FP210metascreen6triage4text("minimallyInvasive"))), () => _M0MP210metascreen6triage4Wire9and__then(_M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:enrolled|included|recruited|randomi[sz]ed|allocated)\\b", "i"), s)), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage12direct__mini, s))))), () => _M0FP210metascreen6triage4flag(!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:or|other|such as|history|also|either|prior|combined|including)\\b", "i"), s))), () => _M0MP210metascreen6triage4Wire9otherwise(_M0FP210metascreen6triage4flag(_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(kind, _M0FP210metascreen6triage4text("operation"))), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage24direct__index__operation, _M0MP210metascreen6triage4Wire5slice(s, _M0FP210metascreen6triage3num(0), _M0MP210metascreen6triage4Wire6search(s, re))))));
              result.val = (s, m) => {
                const n = _M0MP210metascreen6triage4Wire7present(_M0MP210metascreen6triage4Wire11match__text(m, _M0FP210metascreen6triage7pattern("\\b([1-9]\\d{0,5}) (?:adult |consecutive )?(?:patients|participants|children)\\b", "i")), (available_5) => _M0MP210metascreen6triage4Wire9at__index(available_5, 1));
                return _M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(_M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage16direct__outcomes, s)), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\d", ""), s))), () => _M0MP210metascreen6triage4Wire9otherwise(_M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(re, s)), () => _M0MP210metascreen6triage4Wire9and__then(_M0FP210metascreen6triage4flag(!!_M0MP210metascreen6triage4Wire5truth(n)), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage16compile__pattern(_M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0FP210metascreen6triage4text("\\b"), n), _M0FP210metascreen6triage4text(" (?:patients|participants|children)\\b")), _M0FP210metascreen6triage4text("i")), s)))));
              };
            } else {
              if (_M0IP210metascreen6triage4WirePB2Eq5equal(kind, _M0FP210metascreen6triage4text("block")) || (_M0IP210metascreen6triage4WirePB2Eq5equal(kind, _M0FP210metascreen6triage4text("local")) || _M0IP210metascreen6triage4WirePB2Eq5equal(kind, _M0FP210metascreen6triage4text("blockAndLocal")))) {
                method_.val = (s, _discard_) => _M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(_M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:patients|participants|subjects|we)\\b", "i"), s)), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:randomi[sz]ed|assigned|allocated|received)\\b", "i"), s))), () => _M0MP210metascreen6triage4Wire9otherwise(_M0FP210metascreen6triage4flag(_M0IP210metascreen6triage4WirePB2Eq5equal(kind, _M0FP210metascreen6triage4text("block"))), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage15direct__local__, s)))), () => _M0MP210metascreen6triage4Wire9otherwise(_M0FP210metascreen6triage4flag(_M0IP210metascreen6triage4WirePB2Eq5equal(kind, _M0FP210metascreen6triage4text("local"))), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage13direct__block, s)))), () => _M0MP210metascreen6triage4Wire9otherwise(_M0FP210metascreen6triage4flag(_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(kind, _M0FP210metascreen6triage4text("blockAndLocal"))), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\bnerve (?:blocks?|blockade) (?:with|using) (?:an? )?local an(?:ae|e)sthetics?\\b|神经阻滞和局部麻醉药", "i"), s))));
                result.val = (s, _discard_) => _M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(_M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\d", ""), s)), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage16direct__outcomes, s))), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0IP210metascreen6triage4WirePB2Eq5equal(kind, _M0FP210metascreen6triage4text("local")) ? _M0FP210metascreen6triage15direct__local__ : _M0FP210metascreen6triage13direct__block, s))), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:pain|analgesia|duration|scores?|consumption|efficacy)\\b", "i"), s)));
              } else {
                return _M0FP210metascreen6triage5empty();
              }
            }
          }
        }
      }
    }
  }
  const _bind = _M0MP210metascreen6triage4Wire5items(_M0MP210metascreen6triage4Wire7entries(parts));
  const _bind$2 = _bind.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const pair_6 = _bind[_];
      _L: {
        const i = _M0MP210metascreen6triage4Wire9at__index(pair_6, 0);
        const m = _M0MP210metascreen6triage4Wire9at__index(pair_6, 1);
        let _tmp$2;
        if (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(m, "method"))) {
          _tmp$2 = true;
        } else {
          const _func = method_.val;
          _tmp$2 = !_M0MP210metascreen6triage4Wire5truth(_func(_M0MP210metascreen6triage4Wire5field(m, "s"), _M0FP210metascreen6triage7missing()));
        }
        if (_tmp$2) {
          break _L;
        }
        const r = _M0MP210metascreen6triage4Wire4find(_M0MP210metascreen6triage4Wire5slice(parts, _M0IP210metascreen6triage4WirePB3Add3add(i, _M0FP210metascreen6triage3num(1)), _M0FP210metascreen6triage7missing()), (x, _discard_) => {
          if (_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(x, "result"))) {
            const _func = result.val;
            return _M0MP210metascreen6triage4Wire5truth(_func(_M0MP210metascreen6triage4Wire5field(x, "s"), _M0MP210metascreen6triage4Wire5field(m, "s")));
          } else {
            return false;
          }
        });
        if (_M0MP210metascreen6triage4Wire5truth(r)) {
          return _M0FP210metascreen6triage4list([_M0MP210metascreen6triage4Wire5field(m, "span"), _M0MP210metascreen6triage4Wire5field(r, "span")]);
        }
        break _L;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FP210metascreen6triage5empty();
}
function _M0FP210metascreen6triage22direct__explicit__rule(ports, r, s) {
  if (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(s, "measure"), _M0FP210metascreen6triage4text("concept")) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(s, "subject"), _M0MP210metascreen6triage4Wire5field(r, "value")) && _M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire22independent__exclusion(ports, r)))) {
    return _M0MP210metascreen6triage4Wire22independent__exclusion(ports, r);
  }
  if (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "type"), _M0FP210metascreen6triage4text("exclude")) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "field"), _M0FP210metascreen6triage4text("design")) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "op"), _M0FP210metascreen6triage4text("equals")) && (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(r, "mode"), _M0FP210metascreen6triage4text("semantic")) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "unit"), _M0FP210metascreen6triage4text("")) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(s, "measure"), _M0FP210metascreen6triage4text("category")) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(s, "subject"), _M0FP210metascreen6triage4text("design")) && _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire15exclusion__kind(ports, _M0MP210metascreen6triage4Wire5field(r, "quote")), _M0MP210metascreen6triage4Wire15exclusion__kind(ports, _M0MP210metascreen6triage4Wire5field(r, "value")))))))))) {
    return _M0MP210metascreen6triage4Wire15exclusion__kind(ports, _M0MP210metascreen6triage4Wire5field(r, "value"));
  }
  return _M0FP210metascreen6triage5empty();
}
function _M0FP210metascreen6triage31direct__incompatible__operation(r, title, all) {
  const expected = _M0MP210metascreen6triage4Wire4find(_M0FP210metascreen6triage13direct__sites, (input_7, _discard_) => {
    const re = _M0MP210metascreen6triage4Wire9at__index(input_7, 1);
    return _M0MP210metascreen6triage4Wire13pattern__test(re, _M0MP210metascreen6triage4Wire5field(r, "value"));
  });
  if (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire7present(expected, (available_8) => _M0MP210metascreen6triage4Wire9at__index(available_8, 2))) || (_M0MP210metascreen6triage4Wire13pattern__test(_M0MP210metascreen6triage4Wire9at__index(expected, 2), all) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:combined|additional procedure|mixed|history of|multiple procedures|prior surgery|either|other surgeries|or)\\b", "i"), all))) {
    return _M0FP210metascreen6triage5empty();
  }
  const actual = _M0MP210metascreen6triage4Wire6select(_M0FP210metascreen6triage13direct__sites, (input_9, _discard_) => {
    const re = _M0MP210metascreen6triage4Wire9at__index(input_9, 1);
    return _M0MP210metascreen6triage4Wire13pattern__test(re, all);
  });
  if (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(actual, "length"), _M0FP210metascreen6triage3num(1)) || _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire9at__index(_M0MP210metascreen6triage4Wire9at__index(actual, 0), 0), _M0MP210metascreen6triage4Wire9at__index(expected, 0))) {
    return _M0FP210metascreen6triage5empty();
  }
  const entry_10 = _M0MP210metascreen6triage4Wire9at__index(actual, 0);
  const re = _M0MP210metascreen6triage4Wire9at__index(entry_10, 1);
  const pos = _M0MP210metascreen6triage4Wire6search(title, re);
  if (_M0MP210metascreen6triage4Wire2lt(pos, _M0FP210metascreen6triage3num(0)) || !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage24direct__index__operation, _M0MP210metascreen6triage4Wire5slice(title, _M0FP210metascreen6triage3num(0), pos))) {
    return _M0FP210metascreen6triage5empty();
  }
  return _M0MP210metascreen6triage4Wire9at__index(actual, 0);
}
function _M0FP210metascreen6triage20direct__title__facts(t, all, meta) {
  const kinds = _M0FP210metascreen6triage8new__set(_M0FP210metascreen6triage7missing());
  const meta_trial = _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage21direct__primary__meta, meta));
  const plan = _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0MP210metascreen6triage4Wire9at__index(_M0MP210metascreen6triage4Wire2at(_M0FP210metascreen6triage20direct__title__kinds, _M0FP210metascreen6triage3num(-1)), 1), t));
  if (_M0MP210metascreen6triage4Wire5truth(plan) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:results?|outcomes? from|preliminary|findings|pilot data)\\b", "i"), t)) {
    _M0MP210metascreen6triage4Wire9add__item(kinds, _M0FP210metascreen6triage4text("protocol"));
  }
  if (_M0MP210metascreen6triage4Wire5truth(plan) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\bprotocol\\b|研究方案", "i"), t)) {
    return kinds;
  }
  if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage15direct__reviews, t)) {
    if (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage20direct__only__review, t) && (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage21direct__mixed__review, t) && (!_M0MP210metascreen6triage4Wire5truth(meta_trial) && (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage22direct__other__primary, all) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:critique|limitations?|quality of|overview of|assessment of|conducting|how to|methodology of|guidelines? for|based on|from (?:a |the ))\\b", "i"), t))))) {
      _M0MP210metascreen6triage4Wire9add__item(kinds, _M0FP210metascreen6triage4text("reviews"));
      const _bind = _M0MP210metascreen6triage4Wire5items(_M0MP210metascreen6triage4Wire5slice(_M0FP210metascreen6triage20direct__title__kinds, _M0FP210metascreen6triage3num(0), _M0FP210metascreen6triage3num(2)));
      const _bind$2 = _bind.length;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$2) {
          const pair_1 = _bind[_];
          const k = _M0MP210metascreen6triage4Wire9at__index(pair_1, 0);
          const re = _M0MP210metascreen6triage4Wire9at__index(pair_1, 1);
          if (_M0MP210metascreen6triage4Wire13pattern__test(re, t)) {
            _M0MP210metascreen6triage4Wire9add__item(kinds, k);
          }
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
    }
    return kinds;
  }
  if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:review|meta[- ]?analys\\w*|pooled|guidelines?)\\b|综述", "i"), all)) {
    return kinds;
  }
  if (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage13direct__trial, all) && (!_M0MP210metascreen6triage4Wire5truth(meta_trial) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:comparison|comparative|controls?|group\\w*|cohort|matched|another case|n[- ]of[- ]1)\\b", "i"), all))) {
    const _bind = _M0MP210metascreen6triage4Wire5items(_M0MP210metascreen6triage4Wire5slice(_M0FP210metascreen6triage20direct__title__kinds, _M0FP210metascreen6triage3num(2), _M0FP210metascreen6triage3num(4)));
    const _bind$2 = _bind.length;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const pair_2 = _bind[_];
        const k = _M0MP210metascreen6triage4Wire9at__index(pair_2, 0);
        const re = _M0MP210metascreen6triage4Wire9at__index(pair_2, 1);
        if (_M0MP210metascreen6triage4Wire13pattern__test(re, t)) {
          _M0MP210metascreen6triage4Wire9add__item(kinds, k);
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  if (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage13direct__trial, all) && (!_M0MP210metascreen6triage4Wire5truth(meta_trial) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage16direct__observed, t))) {
    _M0MP210metascreen6triage4Wire9add__item(kinds, _M0FP210metascreen6triage4text("observational"));
    if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\bretrospective\\b|回顾性", "i"), t)) {
      _M0MP210metascreen6triage4Wire9add__item(kinds, _M0FP210metascreen6triage4text("retrospective"));
    }
  }
  if (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage13direct__human, all) && (!_M0MP210metascreen6triage4Wire5truth(meta_trial) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage14direct__animal, t) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:cell lines?|in vitro|tissue samples?|isolated|donors?|extracts?)\\b", "i"), all)))) {
    _M0MP210metascreen6triage4Wire9add__item(kinds, _M0FP210metascreen6triage4text("animals"));
  }
  if ((_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage12direct__mini, t) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage38direct__minimally__invasive__procedure, t)) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:open surgery|conversion|combined|history|comparison of|or)\\b", "i"), t)) {
    _M0MP210metascreen6triage4Wire9add__item(kinds, _M0FP210metascreen6triage4text("minimallyInvasive"));
  }
  if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage15direct__special, t) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:parents?|siblings?|families|teachers?|caregivers?|and|or)\\b", "i"), t)) {
    _M0MP210metascreen6triage4Wire9add__item(kinds, _M0FP210metascreen6triage4text("special"));
  }
  if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage14direct__tested, t) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:history|following|after|prior|complication|failed|or|background|letters?|editorial)\\b", "i"), t)) {
    if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage13direct__block, t)) {
      _M0MP210metascreen6triage4Wire9add__item(kinds, _M0FP210metascreen6triage4text("block"));
    }
    if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage15direct__local__, t)) {
      _M0MP210metascreen6triage4Wire9add__item(kinds, _M0FP210metascreen6triage4text("local"));
    }
    if (_M0MP210metascreen6triage4Wire3has(kinds, _M0FP210metascreen6triage4text("block")) && (_M0MP210metascreen6triage4Wire3has(kinds, _M0FP210metascreen6triage4text("local")) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\bnerve blocks? (?:and|with|using) (?:a )?local an(?:ae|e)sthetics?\\b|神经阻滞和局部麻醉药", "i"), t))) {
      _M0MP210metascreen6triage4Wire9add__item(kinds, _M0FP210metascreen6triage4text("blockAndLocal"));
    }
  }
  return kinds;
}
function _M0FP210metascreen6triage13direct__units(ports, record) {
  const a = _M0MP210metascreen6triage4Wire5field(record, "abstract");
  const sections = _M0MP210metascreen6triage4Wire6concat(_M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire5field(record, "abstractSections"), () => _M0FP210metascreen6triage4list([]))), _M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire18assemble__abstract(ports, _M0FP210metascreen6triage4list([_M0FP210metascreen6triage6object([{ _0: "text", _1: a }, { _0: "map", _1: _M0FP210metascreen6triage4list([]) }, { _0: "field", _1: _M0FP210metascreen6triage6object([]) }])])), "abstractSections")));
  const spans = _M0FP210metascreen6triage4list([]);
  const _bind = _M0MP210metascreen6triage4Wire5items(_M0MP210metascreen6triage4Wire10match__all(a, _M0FP210metascreen6triage7pattern("(?:^|(?<=[.!?。])\\s*)([^\\s.!?。](?:[^.!?。]|\\.(?=\\d)){1,700}[.。])(?=\\s|$|[\\u3400-\\u9fff])", "gu")));
  const _bind$2 = _bind.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const x = _bind[_];
      _L: {
        const s = _M0MP210metascreen6triage4Wire9at__index(x, 1);
        const start = _M0IP210metascreen6triage4WirePB3Sub3sub(_M0IP210metascreen6triage4WirePB3Add3add(_M0MP210metascreen6triage4Wire5field(x, "index"), _M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire9at__index(x, 0), "length")), _M0MP210metascreen6triage4Wire5field(s, "length"));
        const cats = _M0MP210metascreen6triage4Wire4each(_M0MP210metascreen6triage4Wire6select(sections, (c, _discard_) => _M0MP210metascreen6triage4Wire2lt(_M0MP210metascreen6triage4Wire5field(c, "start"), _M0IP210metascreen6triage4WirePB3Add3add(start, _M0MP210metascreen6triage4Wire5field(s, "length"))) && _M0MP210metascreen6triage4Wire2gt(_M0MP210metascreen6triage4Wire5field(c, "end"), start)), (c, _discard_) => _M0MP210metascreen6triage4Wire5field(c, "category"));
        if (_M0MP210metascreen6triage4Wire3any(cats, (c, _discard_) => !_M0MP210metascreen6triage4Wire8includes(_M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("Unstructured"), _M0FP210metascreen6triage4text("Methods"), _M0FP210metascreen6triage4text("Results")]), c)) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:not|never|without|excluded|excluding|previous|other reviews?|cited|historical|will|planned|hypothetical|background|introduction|conclusion)\\b|既往|未行|未纳入|背景|结论", "i"), s)) {
          break _L;
        }
        _M0MP210metascreen6triage4Wire6append(spans, _M0FP210metascreen6triage6object([{ _0: "span", _1: _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("abstract"), s, start]) }, { _0: "s", _1: s }, { _0: "method", _1: _M0MP210metascreen6triage4Wire9and__then(_M0FP210metascreen6triage4flag(!_M0MP210metascreen6triage4Wire8includes(cats, _M0FP210metascreen6triage4text("Results"))), () => _M0FP210metascreen6triage4flag(!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^(?:results?|findings|结果)", "i"), s))) }, { _0: "result", _1: _M0MP210metascreen6triage4Wire9and__then(_M0FP210metascreen6triage4flag(!_M0MP210metascreen6triage4Wire8includes(cats, _M0FP210metascreen6triage4text("Methods"))), () => _M0FP210metascreen6triage4flag(!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^(?:methods?|方法)", "i"), s))) }]));
        break _L;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return spans;
}
function _M0FP210metascreen6triage14direct__detect(ports, record, rules, scopes, already) {
  const t = _M0MP210metascreen6triage4Wire5field(record, "title");
  const a = _M0MP210metascreen6triage4Wire5field(record, "abstract");
  const missing_ = _M0FP210metascreen6triage4flag(!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire7present(a, (available_11) => _M0MP210metascreen6triage4Wire4trim(available_11))));
  if (!_M0MP210metascreen6triage4Wire5truth(t) || (_M0MP210metascreen6triage4Wire2gt(_M0MP210metascreen6triage4Wire5field(t, "length"), _M0FP210metascreen6triage3num(500)) || (_M0MP210metascreen6triage4Wire2lt(_M0MP210metascreen6triage4Wire5field(t, "length"), _M0FP210metascreen6triage3num(4)) || (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage16direct__negative, t) || !_M0MP210metascreen6triage4Wire5truth(missing_) && (_M0MP210metascreen6triage4Wire2gt(_M0MP210metascreen6triage4Wire5field(a, "length"), _M0FP210metascreen6triage3num(8000)) || !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("[.!?。]\\s*$", ""), a)))))) {
    return _M0FP210metascreen6triage4list([]);
  }
  const meta = _M0MP210metascreen6triage4Wire4join(_M0MP210metascreen6triage4Wire6concat(_M0MP210metascreen6triage4Wire6concat(_M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire5field(record, "keywords")), _M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire5field(record, "meshTerms"), () => _M0FP210metascreen6triage4list([])))), _M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire5field(record, "publicationTypes"), () => _M0FP210metascreen6triage4list([])))), _M0FP210metascreen6triage4text("\n"));
  const all = _M0MP210metascreen6triage4Wire4join(_M0FP210metascreen6triage4list([t, a, meta]), _M0FP210metascreen6triage4text("\n"));
  if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage14direct__unsafe, all)) {
    return _M0FP210metascreen6triage4list([]);
  }
  const kinds = _M0FP210metascreen6triage20direct__title__facts(t, all, meta);
  const found = _M0FP210metascreen6triage4list([]);
  const parts = new _M0TPB8MutLocalGRP210metascreen6triage4WireE(_M0FP210metascreen6triage7missing());
  const _bind = _M0MP210metascreen6triage4Wire5items(rules);
  const _bind$2 = _bind.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const r = _bind[_];
      _L: {
        const s = _M0MP210metascreen6triage4Wire4item(scopes, _M0MP210metascreen6triage4Wire5field(r, "id"));
        if (!_M0MP210metascreen6triage4Wire5truth(s) || (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(s, "population"), _M0FP210metascreen6triage4text("study")) || (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(s, "arm"), _M0FP210metascreen6triage4text("all")) || (_M0MP210metascreen6triage4Wire3has(already, _M0MP210metascreen6triage4Wire5field(r, "id")) || (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(r, "required")) || _M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(r, "stage"), _M0FP210metascreen6triage4text("abstract"))))))) {
          break _L;
        }
        const named = _M0FP210metascreen6triage22direct__explicit__rule(ports, r, s);
        const design = _M0MP210metascreen6triage4Wire18population__design(ports, r);
        const kind = new _M0TPB8MutLocalGRP210metascreen6triage4WireE(_M0FP210metascreen6triage7missing());
        const value = new _M0TPB8MutLocalGRP210metascreen6triage4WireE(_M0FP210metascreen6triage7missing());
        const site = new _M0TPB8MutLocalGRP210metascreen6triage4WireE(_M0FP210metascreen6triage7missing());
        if (!_M0MP210metascreen6triage4Wire5truth(missing_) && (_M0IP210metascreen6triage4WirePB2Eq5equal(named, _M0FP210metascreen6triage4text("blockAndLocal")) && (_M0MP210metascreen6triage4Wire3has(kinds, _M0FP210metascreen6triage4text("block")) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage15direct__local__, a)))) {
          kind.val = named;
          value.val = _M0MP210metascreen6triage4Wire5field(r, "value");
        } else {
          if (_M0MP210metascreen6triage4Wire5truth(named) && _M0MP210metascreen6triage4Wire3has(kinds, named)) {
            kind.val = named;
            value.val = _M0MP210metascreen6triage4Wire5field(r, "value");
          } else {
            if (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(s, "measure"), _M0FP210metascreen6triage4text("category")) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(s, "subject"), _M0FP210metascreen6triage4text("primary_with_title")) && _M0MP210metascreen6triage4Wire5truth(design))) {
              if (!_M0MP210metascreen6triage4Wire5truth(missing_) && _M0MP210metascreen6triage4Wire3has(kinds, _M0FP210metascreen6triage4text("reviews"))) {
                kind.val = _M0FP210metascreen6triage4text("reviews");
                value.val = _M0FP210metascreen6triage4text("evidence synthesis");
              } else {
                if (_M0MP210metascreen6triage4Wire3has(kinds, _M0FP210metascreen6triage4text("animals"))) {
                  kind.val = _M0FP210metascreen6triage4text("animals");
                  value.val = _M0FP210metascreen6triage4text("animal experiment");
                } else {
                  if (_M0IP210metascreen6triage4WirePB2Eq5equal(design, _M0FP210metascreen6triage4text("comparison")) && _M0MP210metascreen6triage4Wire3has(kinds, _M0FP210metascreen6triage4text("case"))) {
                    kind.val = _M0FP210metascreen6triage4text("case");
                    value.val = _M0FP210metascreen6triage4text("single case report");
                  } else {
                    if (_M0IP210metascreen6triage4WirePB2Eq5equal(design, _M0FP210metascreen6triage4text("comparison")) && (_M0MP210metascreen6triage4Wire3all(_M0MP210metascreen6triage4Wire5field(r, "value"), (x, _discard_) => _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^(?:parallel )?randomi[sz]ed controlled trials?$", "i"), x)) && _M0MP210metascreen6triage4Wire3has(kinds, _M0FP210metascreen6triage4text("observational")))) {
                      kind.val = _M0FP210metascreen6triage4text("observational");
                      value.val = _M0FP210metascreen6triage4text("observational study");
                    }
                  }
                }
              }
            } else {
              if (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(s, "measure"), _M0FP210metascreen6triage4text("category")) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(s, "subject"), _M0FP210metascreen6triage4text("procedure_with_title")) && (_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire15procedure__rule(ports, r)) && (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage15direct__reviews, all) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:protocol|case report|review|meta-analysis)\\b", "i"), all))))) {
                const op = _M0FP210metascreen6triage31direct__incompatible__operation(r, t, all);
                if (_M0MP210metascreen6triage4Wire5truth(op)) {
                  kind.val = _M0FP210metascreen6triage4text("operation");
                  value.val = _M0IP210metascreen6triage4WirePB3Add3add(_M0MP210metascreen6triage4Wire9at__index(op, 0), _M0FP210metascreen6triage4text(" surgery"));
                  site.val = _M0MP210metascreen6triage4Wire9at__index(op, 1);
                }
              }
            }
          }
        }
        if (!_M0MP210metascreen6triage4Wire5truth(kind.val)) {
          break _L;
        }
        if (_M0MP210metascreen6triage4Wire5truth(missing_) && (_M0IP210metascreen6triage4WirePB2Eq5equal(kind.val, _M0FP210metascreen6triage4text("minimallyInvasive")) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:enrolled|recruited|included) (?:[1-9]\\d* )?patients (?:undergoing|who underwent) minimally invasive\\b|纳入接受微创手术的患者", "i"), t))) {
          break _L;
        }
        if (!_M0MP210metascreen6triage4Wire5truth(missing_) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:study protocol|planned study|proposed study|prior work|previous study|we will|we plan|will be)\\b|研究方案|拟开展", "i"), a)) {
          break _L;
        }
        if (_M0IP210metascreen6triage4WirePB2Eq5equal(kind.val, _M0FP210metascreen6triage4text("operation")) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:unrelated|history|prior|former|previous|secondary to|sequelae|complication|delayed|subsequent|years? after|months? after)\\b", "i"), t)) {
          break _L;
        }
        if (_M0IP210metascreen6triage4WirePB2Eq5equal(kind.val, _M0FP210metascreen6triage4text("case")) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:patients|participants|cases|recruited|enrolled)\\b", "i"), all)) {
          break _L;
        }
        if (_M0MP210metascreen6triage4Wire5truth(missing_) && (_M0MP210metascreen6triage4Wire8includes(_M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("reviews"), _M0FP210metascreen6triage4text("systematic"), _M0FP210metascreen6triage4text("meta")]), kind.val) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^(?:(?:an? |updated |rapid |living |network |systematic )*(?:systematic (?:literature )?review|meta[- ]?analysis|scoping review|narrative review|literature review|umbrella review))\\b|(?:systematic (?:literature )?review|meta[- ]?analysis|scoping review|narrative review|literature review|umbrella review|系统(?:性)?(?:综述|评价)|荟萃分析|meta分析|文献综述)[.。 ]*$", "i"), t))) {
          break _L;
        }
        if (_M0IP210metascreen6triage4WirePB2Eq5equal(kind.val, _M0FP210metascreen6triage4text("animals")) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:veterinary review|veterinarians|owners|caregivers|humanized|animal-assisted|pet ownership)\\b", "i"), all)) {
          break _L;
        }
        if (_M0IP210metascreen6triage4WirePB2Eq5equal(kind.val, _M0FP210metascreen6triage4text("operation")) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:operations? (?:and|or)|staged procedures|multiple surgeries|past surgical|underwent both|previously underwent|other procedure)\\b", "i"), all)) {
          break _L;
        }
        if (!_M0MP210metascreen6triage4Wire5truth(missing_) && !_M0MP210metascreen6triage4Wire5truth(parts.val)) {
          parts.val = _M0FP210metascreen6triage13direct__units(ports, record);
        }
        const support = _M0MP210metascreen6triage4Wire5truth(missing_) ? _M0FP210metascreen6triage4list([]) : _M0FP210metascreen6triage19direct__corroborate(kind.val, parts.val, site.val, t);
        if (_M0MP210metascreen6triage4Wire5truth(support)) {
          _M0MP210metascreen6triage4Wire6append(found, _M0FP210metascreen6triage6object([{ _0: "id", _1: _M0MP210metascreen6triage4Wire5field(r, "id") }, { _0: "field", _1: _M0MP210metascreen6triage4Wire5field(r, "field") }, { _0: "value", _1: value.val }, { _0: "proof", _1: _M0MP210metascreen6triage4Wire6concat(_M0FP210metascreen6triage4list([_M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("title"), t, _M0FP210metascreen6triage3num(0)])]), _M0MP210metascreen6triage4Wire8to__list(support)) }]));
        }
        break _L;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return found;
}
function _M0FP210metascreen6triage21clinical__index__site(ctx, rule) {
  const all = _M0MP210metascreen6triage4Wire5field(ctx, "all");
  const t = _M0MP210metascreen6triage4Wire5field(ctx, "t");
  const parts = _M0MP210metascreen6triage4Wire5field(ctx, "parts");
  const q = _M0MP210metascreen6triage4Wire5field(rule, "quote");
  if (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(rule, "field"), _M0FP210metascreen6triage4text("concept")) || (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("(?:\\b(?:with|for|in|diagnosed with)\\b|患者|治疗)", "i"), q) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:or (?:other|any|[a-z]+ cancer)|other (?:tumors|cancers|malignancies)|any cancer|excluded|excluding|except|mixed|metastases (?:to|from)|secondary malignancy|second primary|prior malignancy|other primary|family history|previous history|various tumou?rs|multiple primary|solid tumou?rs|cancer survivors)\\b|合并|转移至|第二原发|其他癌种", "i"), _M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(q, _M0FP210metascreen6triage4text(" ")), all)))) {
    return _M0FP210metascreen6triage7missing();
  }
  const target = _M0MP210metascreen6triage4Wire6select(_M0FP210metascreen6triage15clinical__sites, (re, _discard_) => _M0MP210metascreen6triage4Wire13pattern__test(re, q));
  const actual = _M0MP210metascreen6triage4Wire6select(_M0FP210metascreen6triage15clinical__sites, (re, _discard_) => _M0MP210metascreen6triage4Wire13pattern__test(re, all));
  if (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(target, "length"), _M0FP210metascreen6triage3num(1)) || (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(actual, "length"), _M0FP210metascreen6triage3num(1)) || (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire9at__index(target, 0), _M0MP210metascreen6triage4Wire9at__index(actual, 0)) || !_M0MP210metascreen6triage4Wire13pattern__test(_M0MP210metascreen6triage4Wire9at__index(actual, 0), t)))) {
    return _M0FP210metascreen6triage7missing();
  }
  const re = _M0MP210metascreen6triage4Wire9at__index(actual, 0);
  const m = _M0MP210metascreen6triage4Wire4find(parts, (p, _discard_) => _M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(p, "method")) && (_M0MP210metascreen6triage4Wire13pattern__test(re, _M0MP210metascreen6triage4Wire5field(p, "text")) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:patients|adults|women|men|participants|subjects|people) (?:diagnosed )?with (?:[a-z0-9‐-]+ ){0,6}(?:[a-z-]+ (?:cancer|carcinoma|adenocarcinoma|myeloma)|melanoma|NSCLC|SCLC|glioblastoma)\\b|患者", "i"), _M0MP210metascreen6triage4Wire5field(p, "text")) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:enrolled|included|recruited|treated|randomi[sz]ed|received|underwent|assigned|consecutive)\\b|纳入|入组|接受", "i"), _M0MP210metascreen6triage4Wire5field(p, "text")) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\d", ""), _M0MP210metascreen6triage4Wire5field(p, "text"))))));
  if (_M0MP210metascreen6triage4Wire5truth(m) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:treatment|therapy|patients|efficacy|survival|randomi[sz]ed|in|for)\\b|患者|治疗", "i"), t)) {
    return _M0FP210metascreen6triage19clinical__assertion(ctx, _M0FP210metascreen6triage4text("off_topic"), _M0FP210metascreen6triage4list([m]));
  }
  return _M0FP210metascreen6triage7missing();
}
function _M0FP210metascreen6triage20clinical__laboratory(ctx) {
  const t = _M0MP210metascreen6triage4Wire5field(ctx, "t");
  const all = _M0MP210metascreen6triage4Wire5field(ctx, "all");
  const parts = _M0MP210metascreen6triage4Wire5field(ctx, "parts");
  if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage18clinical__clinical, all) || (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage16clinical__review, all) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:tissue from|patient-derived|humanized|animal-assisted|transplant recipients|pet ownership|therapy dogs?)\\b", "i"), all))) {
    return _M0FP210metascreen6triage7missing();
  }
  const exp = _M0MP210metascreen6triage4Wire4find(parts, (p, _discard_) => _M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(p, "method")) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage15clinical__model, _M0MP210metascreen6triage4Wire5field(p, "text")) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:were used|we used|were (?:injected|treated|divided|assigned|given|fed|exposed|randomi[sz]ed)|received|underwent|were subjected|we induced|we injected)\\b|随机分为|造模|注射", "i"), _M0MP210metascreen6triage4Wire5field(p, "text"))));
  if (_M0MP210metascreen6triage4Wire5truth(exp) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage15clinical__model, t)) {
    return _M0FP210metascreen6triage19clinical__assertion(ctx, _M0FP210metascreen6triage4text("laboratory"), _M0FP210metascreen6triage4list([exp]));
  }
  if (_M0MP210metascreen6triage4Wire5truth(exp)) {
    const r = _M0MP210metascreen6triage4Wire4find(parts, (p, _discard_) => _M0MP210metascreen6triage4Wire2gt(_M0MP210metascreen6triage4Wire5field(p, "index"), _M0MP210metascreen6triage4Wire5field(exp, "index")) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage15clinical__model, _M0MP210metascreen6triage4Wire5field(p, "text")) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:treated|activity|control|sham|compared|decreased|increased|showed|died|survival)\\b", "i"), _M0MP210metascreen6triage4Wire5field(p, "text"))));
    if (_M0MP210metascreen6triage4Wire5truth(r)) {
      return _M0FP210metascreen6triage19clinical__assertion(ctx, _M0FP210metascreen6triage4text("laboratory"), _M0FP210metascreen6triage4list([exp, r]));
    }
  }
  const cellular = _M0FP210metascreen6triage7pattern("\\b(?:in vitro|cell lines?|cultured cells?|tumou?r cells?|cell culture)\\b|体外实验|细胞系", "i");
  if (_M0MP210metascreen6triage4Wire13pattern__test(cellular, t) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:in vivo|clinical|phase (?:I|II|III|[123])|human samples?)\\b", "i"), all)) {
    const m = _M0MP210metascreen6triage4Wire4find(parts, (p, _discard_) => _M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(p, "method")) && (_M0MP210metascreen6triage4Wire13pattern__test(cellular, _M0MP210metascreen6triage4Wire5field(p, "text")) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:cultured|transfected|incubated|seeded|exposed|treated|grown)\\b|培养|转染", "i"), _M0MP210metascreen6triage4Wire5field(p, "text"))));
    if (_M0MP210metascreen6triage4Wire5truth(m)) {
      return _M0FP210metascreen6triage19clinical__assertion(ctx, _M0FP210metascreen6triage4text("laboratory"), _M0FP210metascreen6triage4list([m]));
    }
  }
  return _M0FP210metascreen6triage7missing();
}
function _M0FP210metascreen6triage21clinical__observation(ctx) {
  const t = _M0MP210metascreen6triage4Wire5field(ctx, "t");
  const all = _M0MP210metascreen6triage4Wire5field(ctx, "all");
  const parts = _M0MP210metascreen6triage4Wire5field(ctx, "parts");
  if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage15clinical__trial, all) || (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage16clinical__review, all) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:randomly (?:divided|selected and assigned)|prospective and retrospective|retrospective and prospective|prospectively assigned|intervention study|study protocol|we will)\\b|前瞻性和回顾性", "i"), all))) {
    return _M0FP210metascreen6triage7missing();
  }
  const retro = _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage23clinical__retrospective, t));
  const other = _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage15clinical__cross, t));
  if (_M0MP210metascreen6triage4Wire5truth(retro) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\bprospective\\b|前瞻性", "i"), all)) {
    return _M0FP210metascreen6triage7missing();
  }
  if (_M0MP210metascreen6triage4Wire5truth(retro) || _M0MP210metascreen6triage4Wire5truth(other)) {
    return _M0FP210metascreen6triage19clinical__assertion(ctx, _M0MP210metascreen6triage4Wire5truth(retro) ? _M0FP210metascreen6triage4text("retrospective") : _M0FP210metascreen6triage4text("observational"), _M0FP210metascreen6triage4list([]));
  }
  const _bind = _M0MP210metascreen6triage4Wire5items(parts);
  const _bind$2 = _bind.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const p = _bind[_];
      _L: {
        if (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(p, "method"))) {
          break _L;
        }
        const s = _M0MP210metascreen6triage4Wire5field(p, "text");
        if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:prior|published|based on|we compared our|to compare|simulated|existing studies|another|literature|of studies|other authors|such as|available evidence)\\b", "i"), s)) {
          break _L;
        }
        const self_ = _M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9otherwise(_M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage13clinical__own, s)), () => _M0MP210metascreen6triage4Wire5field(p, "section")), () => _M0FP210metascreen6triage4flag(!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:a previous|the following|benefit of|value of|whether|methods of|summary of|compared with|case reports?)\\b", "i"), s)));
        if (_M0MP210metascreen6triage4Wire5truth(self_) && ((_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage23clinical__retrospective, s) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage15clinical__cross, s)) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage16clinical__sample, s) || (_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(p, "section")) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:we conducted|we performed|this was|this is|in this)\\b", "i"), s))))) {
          if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage23clinical__retrospective, s) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\bprospective\\b|前瞻性", "i"), all)) {
            break _L;
          }
          return _M0FP210metascreen6triage19clinical__assertion(ctx, _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage23clinical__retrospective, s) ? _M0FP210metascreen6triage4text("retrospective") : _M0FP210metascreen6triage4text("observational"), _M0FP210metascreen6triage4list([p]));
        }
        if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage14clinical__bank, s) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage16clinical__sample, s) && (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\bprospective\\w*\\b|前瞻性", "i"), all) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\d", ""), s) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:medical records|patient charts|hospital records|electronic health records)\\b|病历", "i"), s))))) {
          return _M0FP210metascreen6triage19clinical__assertion(ctx, _M0FP210metascreen6triage4text("retrospective"), _M0FP210metascreen6triage4list([p]));
        }
        break _L;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FP210metascreen6triage7missing();
}
function _M0FP210metascreen6triage19clinical__synthesis(ctx) {
  const t = _M0MP210metascreen6triage4Wire5field(ctx, "t");
  const meta = _M0MP210metascreen6triage4Wire5field(ctx, "meta");
  const all = _M0MP210metascreen6triage4Wire5field(ctx, "all");
  const parts = _M0MP210metascreen6triage4Wire5field(ctx, "parts");
  if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage17clinical__primary, all) || (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage15clinical__trial, meta) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:observational study|case report|cohort study|primary research|individual patient data|and a review|and literature review|together with|and (?:a |an )?(?:survey|study|trial|cohort|experiment)|review of (?:a|the) (?:case|trial)|and (?:a |an )?meta.analysis of our)\\b", "i"), t))) {
    return _M0FP210metascreen6triage7missing();
  }
  const self_ = _M0FP210metascreen6triage7pattern("\\b(?:we (?:conducted|undertook|performed|carried out) (?:an? )?(?:systematic (?:literature )?review|(?:network )?meta[- ]?analysis|scoping review)|in this (?:systematic |narrative |scoping )?review,? we|this (?:systematic |narrative |scoping )?review (?:examines|summari[sz]es|aims|provides|evaluates|describes|focuses|presents|discusses)|this (?:paper|article) reviews)\\b|本(?:文|研究)对.{1,45}(?:进行|作)系统(?:性)?(?:评价|综述)", "i");
  const searches = _M0FP210metascreen6triage7pattern("\\b(?:search(?:ed|es)?|retrieved|screened|reviewed the literature)\\b|检索", "i");
  const db = _M0FP210metascreen6triage7pattern("\\b(?:pubmed|medline|embase|cochrane|scopus|web of science|psycinfo|cinahl|central|clinicaltrials\\.gov)\\b", "ig");
  const search = _M0MP210metascreen6triage4Wire4find(parts, (p, _discard_) => _M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(p, "method")) && (_M0MP210metascreen6triage4Wire13pattern__test(searches, _M0MP210metascreen6triage4Wire5field(p, "text")) && _M0MP210metascreen6triage4Wire3gte(_M0MP210metascreen6triage4Wire5field(_M0FP210metascreen6triage8new__set(_M0MP210metascreen6triage4Wire4each(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire11match__text(_M0MP210metascreen6triage4Wire5field(p, "text"), db), () => _M0FP210metascreen6triage4list([])), (s, _discard_$2) => _M0MP210metascreen6triage4Wire5lower(s))), "size"), _M0FP210metascreen6triage3num(2))));
  const inclusion = _M0MP210metascreen6triage4Wire4find(parts, (p, _discard_) => _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:included|pooled|eligible|identified|selected|retrieved|met)\\b", "i"), _M0MP210metascreen6triage4Wire5field(p, "text")) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b\\d+ (?:[a-z-]+ ){0,3}(?:studies|articles|trials|reports|publications|papers|RCTs)\\b", "i"), _M0MP210metascreen6triage4Wire5field(p, "text")));
  const declared = _M0MP210metascreen6triage4Wire4find(parts, (p, _discard_) => _M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(p, "method")) && _M0MP210metascreen6triage4Wire13pattern__test(self_, _M0MP210metascreen6triage4Wire5field(p, "text")));
  const narrative = _M0MP210metascreen6triage4Wire4find(parts, (p, _discard_) => _M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(p, "method")) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:this (?:narrative |systematic |literature |clinical )?review(?: article)? (?:provides|summari[sz]es|aims|describes|highlights|examines|focuses|discusses|presents|outlines|explores|covers|addresses|evaluates|considers|updates)|in this (?:narrative |systematic )?review,? we (?:discuss|review|summari[sz]e|describe|highlight|focus|examine|present|explore)|(?:in this (?:paper|article),? )?we review (?:the |current |published |available )*(?:literature|evidence|studies)|this (?:article|paper) (?:reviews|summari[sz]es (?:the )?(?:literature|evidence)))\\b|本文(?:综述|回顾了.{1,50}研究进展)|本综述", "i"), _M0MP210metascreen6triage4Wire5field(p, "text")));
  if (_M0MP210metascreen6triage4Wire5truth(narrative) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:our (?:trial|experiment|study|data)|we (?:assessed|investigated|treated|randomly|assigned|compared|tested|measured|evaluated|followed|analysed|analyzed)|(?:subjects|patients|participants) (?:received|underwent|were)|our results|clinical trial registration|trial protocol|was assigned|we report (?:a|our)|prospective study|were randomly)\\b|本研究|本院|我院", "i"), all)) {
    return _M0FP210metascreen6triage19clinical__assertion(ctx, _M0FP210metascreen6triage4text("synthesis"), _M0FP210metascreen6triage4list([narrative]));
  }
  if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage16clinical__review, t)) {
    if (_M0MP210metascreen6triage4Wire5truth(declared)) {
      return _M0FP210metascreen6triage19clinical__assertion(ctx, _M0FP210metascreen6triage4text("synthesis"), _M0FP210metascreen6triage4list([declared]));
    }
    if (_M0MP210metascreen6triage4Wire5truth(search) && (_M0MP210metascreen6triage4Wire5truth(inclusion) && _M0MP210metascreen6triage4Wire2lt(_M0MP210metascreen6triage4Wire5field(search, "index"), _M0MP210metascreen6triage4Wire5field(inclusion, "index")))) {
      return _M0FP210metascreen6triage19clinical__assertion(ctx, _M0FP210metascreen6triage4text("synthesis"), _M0FP210metascreen6triage4list([search, inclusion]));
    }
    if (_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire4trim(_M0MP210metascreen6triage4Wire5field(ctx, "a")))) {
      return _M0FP210metascreen6triage7missing();
    }
    if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("(?:[:：–-]\\s*(?:an? |updated |network |systematic )*(?:systematic (?:literature )?review|meta[- ]?analysis|scoping review|narrative review)|系统(?:性)?(?:评价|综述)|荟萃分析)[.。 ]*$", "i"), t) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage15clinical__trial, all)) {
      return _M0FP210metascreen6triage19clinical__assertion(ctx, _M0FP210metascreen6triage4text("synthesis"), _M0FP210metascreen6triage4list([]));
    }
  }
  if (_M0MP210metascreen6triage4Wire5truth(declared) && (_M0MP210metascreen6triage4Wire5truth(search) && _M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(declared, search))) {
    return _M0FP210metascreen6triage19clinical__assertion(ctx, _M0FP210metascreen6triage4text("synthesis"), _M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire8sort__by(_M0FP210metascreen6triage4list([declared, search]), (x, y) => _M0IP210metascreen6triage4WirePB3Sub3sub(_M0MP210metascreen6triage4Wire5field(x, "index"), _M0MP210metascreen6triage4Wire5field(y, "index")))));
  }
  if (_M0MP210metascreen6triage4Wire5truth(search) && (_M0MP210metascreen6triage4Wire5truth(inclusion) && (_M0MP210metascreen6triage4Wire2lt(_M0MP210metascreen6triage4Wire5field(search, "index"), _M0MP210metascreen6triage4Wire5field(inclusion, "index")) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:pooled|meta.analysis|inclusion criteria|eligible studies|study selection|two reviewers|data extraction)\\b", "i"), all)))) {
    return _M0FP210metascreen6triage19clinical__assertion(ctx, _M0FP210metascreen6triage4text("synthesis"), _M0FP210metascreen6triage4list([search, inclusion]));
  }
  return _M0FP210metascreen6triage7missing();
}
function _M0FP210metascreen6triage14initial__proof(ports, record, input_rule) {
  const rule = _M0MP210metascreen6triage4Wire11default__to(input_rule, _M0FP210metascreen6triage5empty());
  const ctx = _M0FP210metascreen6triage16clinical__inputs(ports, record);
  if (!_M0MP210metascreen6triage4Wire5truth(ctx)) {
    return _M0FP210metascreen6triage7missing();
  }
  const obs = _M0FP210metascreen6triage21clinical__observation(ctx);
  if (_M0MP210metascreen6triage4Wire5truth(obs)) {
    return obs;
  }
  if (!_M0MP210metascreen6triage4Wire5truth(rule)) {
    return _M0FP210metascreen6triage7missing();
  }
  const evidence = _M0MP210metascreen6triage4Wire9otherwise(_M0FP210metascreen6triage19clinical__synthesis(ctx), () => _M0FP210metascreen6triage20clinical__laboratory(ctx));
  if (_M0MP210metascreen6triage4Wire5truth(evidence)) {
    return evidence;
  }
  if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage16clinical__review, _M0MP210metascreen6triage4Wire5field(ctx, "all"))) {
    return _M0FP210metascreen6triage7missing();
  }
  if (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage15clinical__trial, _M0MP210metascreen6triage4Wire5field(ctx, "all")) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:a |single )?case report[. ]*$|(?:个案|病例)报告[。 ]*$", "i"), _M0MP210metascreen6triage4Wire5field(ctx, "t")) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:participants|patients|cases|cohort|groups?|series)\\b|病例系列", "i"), _M0MP210metascreen6triage4Wire5field(ctx, "all")))) {
    return _M0FP210metascreen6triage19clinical__assertion(ctx, _M0FP210metascreen6triage4text("case"), _M0FP210metascreen6triage4list([]));
  }
  return _M0MP210metascreen6triage4Wire8fallback(_M0FP210metascreen6triage21clinical__index__site(ctx, rule), () => _M0FP210metascreen6triage15clinical__topic(ctx, rule, _M0FP210metascreen6triage7missing()));
}
function _M0FP210metascreen6triage20comparison__classify(ports, record) {
  const title = _M0MP210metascreen6triage4Wire5field(record, "title");
  const a = _M0MP210metascreen6triage4Wire5field(record, "abstract");
  const keywords = _M0MP210metascreen6triage4Wire11default__to(_M0MP210metascreen6triage4Wire5field(record, "keywords"), _M0FP210metascreen6triage4list([]));
  const mesh_terms = _M0MP210metascreen6triage4Wire11default__to(_M0MP210metascreen6triage4Wire5field(record, "meshTerms"), _M0FP210metascreen6triage4list([]));
  const publication_types = _M0MP210metascreen6triage4Wire11default__to(_M0MP210metascreen6triage4Wire5field(record, "publicationTypes"), _M0FP210metascreen6triage4list([]));
  if (!_M0MP210metascreen6triage4Wire5truth(title) || (!_M0MP210metascreen6triage4Wire5truth(a) || (_M0MP210metascreen6triage4Wire2gt(_M0MP210metascreen6triage4Wire5field(title, "length"), _M0FP210metascreen6triage3num(500)) || (_M0MP210metascreen6triage4Wire2gt(_M0MP210metascreen6triage4Wire5field(a, "length"), _M0FP210metascreen6triage3num(8000)) || !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("[.!?]\\s*$", ""), a))))) {
    return _M0FP210metascreen6triage7missing();
  }
  const context = _M0MP210metascreen6triage4Wire4join(_M0MP210metascreen6triage4Wire6concat(_M0MP210metascreen6triage4Wire6concat(_M0MP210metascreen6triage4Wire6concat(_M0FP210metascreen6triage4list([title, a]), _M0MP210metascreen6triage4Wire8to__list(keywords)), _M0MP210metascreen6triage4Wire8to__list(mesh_terms)), _M0MP210metascreen6triage4Wire8to__list(publication_types)), _M0FP210metascreen6triage4text("\n"));
  if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:interventional|case[- ]control|historical|external|active|matched) (?:study|controls?|group|cohort)|\\b(?:concurrent controls?|also enrolled|double[- ]blind|placebo[- ]controlled|comparative study|clinical trial)\\b", "i"), _M0MP210metascreen6triage4Wire4join(_M0MP210metascreen6triage4Wire6concat(_M0MP210metascreen6triage4Wire6concat(_M0MP210metascreen6triage4Wire8to__list(publication_types), _M0MP210metascreen6triage4Wire8to__list(mesh_terms)), _M0MP210metascreen6triage4Wire8to__list(keywords)), _M0FP210metascreen6triage4text(" "))) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:systematic review|meta[- ]?analysis|case[- ]control|prophylaxis)\\b", "i"), context)) {
    return _M0FP210metascreen6triage7missing();
  }
  const header = _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("title"), title, _M0FP210metascreen6triage3num(0)]);
  const sections = _M0MP210metascreen6triage4Wire6concat(_M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire5field(record, "abstractSections"), () => _M0FP210metascreen6triage4list([]))), _M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire18assemble__abstract(ports, _M0FP210metascreen6triage4list([_M0FP210metascreen6triage6object([{ _0: "text", _1: a }, { _0: "map", _1: _M0FP210metascreen6triage4list([]) }, { _0: "field", _1: _M0FP210metascreen6triage6object([]) }])])), "abstractSections")));
  const proof = (kind, matches) => {
    const end = new _M0TPB8MutLocalGRP210metascreen6triage4WireE(_M0FP210metascreen6triage3num(0));
    const spans = _M0FP210metascreen6triage4list([header]);
    const _bind = _M0MP210metascreen6triage4Wire5items(matches);
    const _bind$2 = _bind.length;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const m = _bind[_];
        if (!_M0MP210metascreen6triage4Wire5truth(m) || _M0MP210metascreen6triage4Wire2lt(_M0MP210metascreen6triage4Wire5field(m, "index"), end.val)) {
          return _M0FP210metascreen6triage7missing();
        }
        const text_ = _M0MP210metascreen6triage4Wire11trim__start(_M0MP210metascreen6triage4Wire9at__index(m, 0));
        const start = _M0IP210metascreen6triage4WirePB3Add3add(_M0MP210metascreen6triage4Wire5field(m, "index"), _M0IP210metascreen6triage4WirePB3Sub3sub(_M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire9at__index(m, 0), "length"), _M0MP210metascreen6triage4Wire5field(text_, "length")));
        end.val = _M0IP210metascreen6triage4WirePB3Add3add(start, _M0MP210metascreen6triage4Wire5field(text_, "length"));
        if (_M0MP210metascreen6triage4Wire3any(sections, (s, _discard_) => _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("background|introduction|conclusion", "i"), _M0MP210metascreen6triage4Wire5field(s, "category")) && (_M0MP210metascreen6triage4Wire2lt(_M0MP210metascreen6triage4Wire5field(s, "start"), end.val) && _M0MP210metascreen6triage4Wire2gt(_M0MP210metascreen6triage4Wire5field(s, "end"), start)))) {
          return _M0FP210metascreen6triage7missing();
        }
        if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:background|introduction|conclusions?)\\s*:\\s*[^.!?]*$", "i"), _M0MP210metascreen6triage4Wire5slice(a, _M0FP210metascreen6triage3num(0), _M0MP210metascreen6triage4Wire5field(m, "index")))) {
          return _M0FP210metascreen6triage7missing();
        }
        _M0MP210metascreen6triage4Wire6append(spans, _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("abstract"), text_, start]));
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP210metascreen6triage6object([{ _0: "kind", _1: kind }, { _0: "proof", _1: spans }]);
  };
  if (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage18comparison__unsafe, context) && (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage21comparison__competing, context) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:review|without|not a|no|other studies|another study|enrol\\w*|recruit\\w*|multiple stud\\w*|series of cases and|study population|prospective study|clinical study)\\b", "i"), context))) {
    if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\bcase series\\b", "i"), title)) {
      const method_ = _M0MP210metascreen6triage4Wire4exec(_M0FP210metascreen6triage7pattern("(?:^|(?<=[.!?])\\s+)methods?\\s*:?\\s+(?:we conducted a case series of|a case series of) ([1-9]\\d{0,5}) (?:[a-z]+(?:-\\d+)? ){0,4}(?:patients|participants)\\b[^.!?]{0,190}\\.", "i"), a);
      const result = _M0MP210metascreen6triage4Wire4exec(_M0FP210metascreen6triage7pattern("(?:^|(?<=[.!?])\\s+)results?\\s*:?\\s+(?:out of|among|of) (?:the )?([1-9]\\d{0,5}) (?:[a-z]+(?:-\\d+)? ){0,4}(?:patients|participants), [^!?]{1,190}?\\.(?=\\s|$)", "i"), a);
      if (_M0MP210metascreen6triage4Wire5truth(method_) && (_M0MP210metascreen6triage4Wire5truth(result) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire9at__index(method_, 1), _M0MP210metascreen6triage4Wire9at__index(result, 1)) && (_M0MP210metascreen6triage4Wire2gt(_M0MP210metascreen6triage4Wire10as__number(_M0MP210metascreen6triage4Wire9at__index(method_, 1)), _M0FP210metascreen6triage3num(1)) && (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:from|out of|of the)\\b", "i"), _M0MP210metascreen6triage4Wire9at__index(_M0MP210metascreen6triage4Wire5split(_M0MP210metascreen6triage4Wire9at__index(method_, 0), _M0FP210metascreen6triage7pattern("patients|participants", "i")), 0)) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\d", ""), _M0MP210metascreen6triage4Wire2at(_M0MP210metascreen6triage4Wire5split(_M0MP210metascreen6triage4Wire9at__index(result, 0), _M0FP210metascreen6triage4text(",")), _M0FP210metascreen6triage3num(-1)))))))) {
        return proof(_M0FP210metascreen6triage4text("case series"), _M0FP210metascreen6triage4list([method_, result]));
      }
    }
    if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:(?:a |a single )?case report|report of a single case)\\s*\\.?\\s*$", "i"), title) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:cases|participants|subjects|series|additional patient|second (?:patient|case)|another (?:patient|case)|other (?:patient|case)|family cluster|twins|siblings|pregnancy|pregnant)\\b", "i"), context)) {
      const presentation = _M0MP210metascreen6triage4Wire4exec(_M0FP210metascreen6triage7pattern("(?:^|(?<=[.!?])\\s+)(?:(?:case(?: presentation| report| description| summary)?|description of the case)(?:\\s*:\\s*|\\s+))?(?:(?:here,? )?we (?:report|present|describe) (?:on |the case of )?|this case report describes )?an? [1-9]\\d{0,2}[- ]year[- ]old (?:woman|man|girl|boy|male|female|patient) (?:patient )?(?:who )?(?:has been hospitalized|was admitted|presented|was diagnosed|was hospitalized|was referred|was transferred|with a history of|with acute|with severe)\\b[^.!?]{0,250}\\.", "i"), a);
      const follow = _M0MP210metascreen6triage4Wire4exec(_M0FP210metascreen6triage7pattern("(?:^|(?<=[.!?])\\s+)(?:(?:after|on) [^.!?]{1,45}, )?(?:the patient|she|he) (?:was (?:successfully )?(?:treated|admitted|given|discharged|diagnosed|confirmed|followed|transferred|intubated)|recovered|died|remained|received|underwent|developed)\\b[^.!?]{0,180}\\.", "i"), a);
      const ages = _M0MP210metascreen6triage4Wire11match__text(a, _M0FP210metascreen6triage7pattern("\\b\\d{1,3}[- ]year[- ]old\\b", "gi"));
      const plural = _M0MP210metascreen6triage4Wire6select(_M0MP210metascreen6triage4Wire5split(a, _M0FP210metascreen6triage7pattern("(?<=[.!?])\\s+", "")), (s, _discard_) => _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\bpatients\\b", "i"), s));
      const singular = _M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(presentation, () => follow), () => _M0FP210metascreen6triage4flag(!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\bpatients\\b", "i"), _M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(title, _M0FP210metascreen6triage4text(" ")), _M0MP210metascreen6triage4Wire5slice(a, _M0FP210metascreen6triage3num(0), _M0IP210metascreen6triage4WirePB3Add3add(_M0MP210metascreen6triage4Wire5field(follow, "index"), _M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire9at__index(follow, 0), "length"))))))), () => _M0MP210metascreen6triage4Wire9otherwise(_M0FP210metascreen6triage4flag(!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(plural, "length"))), () => _M0MP210metascreen6triage4Wire9and__then(_M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:we (?:present|report|describe)|this case report describes)\\b", "i"), _M0MP210metascreen6triage4Wire9at__index(presentation, 0))), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire3all(plural, (s, _discard_) => _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^(?:in patients with|awareness of|clinicians should|physicians should|this case highlights)\\b", "i"), s) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:we|our|treated|had|were|received|enrolled|studied|observed|randomized|analyzed)\\b|\\d+\\s+(?:of\\s+)?patients", "i"), s))))));
      if (_M0MP210metascreen6triage4Wire5truth(singular) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire7present(ages, (available_1) => _M0MP210metascreen6triage4Wire5field(available_1, "length")), _M0FP210metascreen6triage3num(1)) && (!(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:man|boy|male)\\b", "i"), _M0MP210metascreen6triage4Wire9at__index(presentation, 0)) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\bshe\\b", "i"), _M0MP210metascreen6triage4Wire9at__index(follow, 0))) && !(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:woman|girl|female)\\b", "i"), _M0MP210metascreen6triage4Wire9at__index(presentation, 0)) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\bhe\\b", "i"), _M0MP210metascreen6triage4Wire9at__index(follow, 0)))))) {
        return proof(_M0FP210metascreen6triage4text("single case report"), _M0FP210metascreen6triage4list([presentation, follow]));
      }
    }
  }
  if (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage18comparison__unsafe, context) && (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage21comparison__synthesis, context) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:trial|comparative study|original research|controlled study)\\b", "i"), _M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(title, _M0FP210metascreen6triage4text(" ")), _M0MP210metascreen6triage4Wire4join(publication_types, _M0FP210metascreen6triage4text(" ")))))) {
    const aim = _M0MP210metascreen6triage4Wire4exec(_M0FP210metascreen6triage7pattern("(?:^|(?<=[.!?])\\s+)objectives?(?:\\(s\\))?\\s*:\\s*(?:the current|this|our) review (?:aimed|intended) to [^.!?]{5,260}\\.", "i"), a);
    const search = _M0MP210metascreen6triage4Wire4exec(_M0FP210metascreen6triage7pattern("(?:^|(?<=[.!?])\\s+)(?:design|methods?)(?:\\(s\\))?\\s*:\\s*(?:the research team|we) (?:performed|conducted) a literature review, searching [^.!?]{4,280}\\.", "i"), a);
    const databases = _M0MP210metascreen6triage4Wire4exec(_M0FP210metascreen6triage7pattern("(?:^|(?<=[.!?])\\s+)(?:the sources of data included|we searched) [^.!?]{5,220}\\.", "i"), a);
    const multi = (m) => _M0MP210metascreen6triage4Wire9and__then(m, () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire3gte(_M0MP210metascreen6triage4Wire5field(_M0FP210metascreen6triage8new__set(_M0MP210metascreen6triage4Wire11match__text(_M0MP210metascreen6triage4Wire5lower(_M0MP210metascreen6triage4Wire9at__index(m, 0)), _M0FP210metascreen6triage25comparison__data__sources)), "size"), _M0FP210metascreen6triage3num(2))));
    if (_M0MP210metascreen6triage4Wire5truth(aim) && (_M0MP210metascreen6triage4Wire5truth(search) && _M0MP210metascreen6triage4Wire5truth(multi(databases)))) {
      return proof(_M0FP210metascreen6triage4text("literature review"), _M0FP210metascreen6triage4list([aim, search, databases]));
    }
    const narrative = _M0MP210metascreen6triage4Wire4exec(_M0FP210metascreen6triage7pattern("(?:^|(?<=[.!?])\\s+)(?:this paper|this article|this study) is a narrative review of (?:articles|publications|the literature)\\b[^.!?]{1,320}\\.", "i"), a);
    const overview = _M0MP210metascreen6triage4Wire4exec(_M0FP210metascreen6triage7pattern("(?:^|(?<=[.!?])\\s+)(?:there are ongoing clinical trials on|published studies (?:report|show)|the reviewed articles (?:reported|showed)) [^.!?]{5,360}\\.", "i"), a);
    if (_M0MP210metascreen6triage4Wire5truth(multi(narrative)) && _M0MP210metascreen6triage4Wire5truth(overview)) {
      return proof(_M0FP210metascreen6triage4text("narrative review"), _M0FP210metascreen6triage4list([narrative, overview]));
    }
  }
  if (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage18comparison__unsafe, context) && (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage24comparison__participants, context) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:without|no|humans?|human data|in children|population|efficacy study|safety study|comparative study|clinical study|case series)\\b", "i"), context))) {
    if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:molecular docking|in silico|virtual screening|molecular dynamics)\\b", "i"), title)) {
      const approach = _M0MP210metascreen6triage4Wire4exec(_M0FP210metascreen6triage7pattern("(?:^|(?<=[.!?])\\s+)(?:methods?:\\s*)?(?:in (?:this|our) (?:in silico )?(?:molecular )?docking study, [^.!?]{0,230}(?:compounds|ligands|drugs|molecules)|(?:we (?:performed|used|conducted) molecular docking|molecular docking was used to (?:assess|evaluate|predict)|a total of \\d+ [^.!?]{0,90}compounds [^.!?]{0,90}were screened by molecular docking))[^.!?]{0,320}\\.", "i"), a);
      const energy = _M0MP210metascreen6triage4Wire4exec(_M0FP210metascreen6triage7pattern("(?:^|(?<=[.!?])\\s+)(?:results?:\\s*)?(?:the results of (?:this|the) study|we (?:found|report)|free energies|binding energies|the ligands) [^!?]{0,290}?[-−]\\s?\\d+(?:\\.\\d+)?\\s*kcal\\/mol\\b[^!?]{0,190}?\\.(?=\\s|$)", "i"), a);
      if (_M0MP210metascreen6triage4Wire5truth(approach) && (_M0MP210metascreen6triage4Wire5truth(energy) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:affinity|binding|energies)\\b", "i"), _M0MP210metascreen6triage4Wire9at__index(energy, 0)) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\.\\s+[A-Z]", ""), _M0MP210metascreen6triage4Wire4trim(_M0MP210metascreen6triage4Wire9at__index(energy, 0)))))) {
        return proof(_M0FP210metascreen6triage4text("molecular docking"), _M0FP210metascreen6triage4list([approach, energy]));
      }
    }
    if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:binding mechanism|molecular dynamics|structural insights|binding affinity)\\b", "i"), title)) {
      const binding = _M0MP210metascreen6triage4Wire4exec(_M0FP210metascreen6triage7pattern("(?:^|(?<=[.!?])\\s+)(?:among|of) \\d+ [^.!?]{0,110}\\btargets?\\b[^.!?]{0,80}studied here, [^.!?]{0,170}affinity\\b[^!?]{0,130}?kcal\\/mol[^!?]{0,200}?\\.(?=\\s|$)", "i"), a);
      const dynamics = _M0MP210metascreen6triage4Wire4exec(_M0FP210metascreen6triage7pattern("(?:^|(?<=[.!?])\\s+)molecular dynamics (?:simulations? )?of [^.!?]{1,80}complex(?:es)? (?:reveals?|revealed|shows?|showed) [^.!?]{0,230}\\bfree energy of [-−]?\\d+(?:\\.\\d+)?[^.!?]{0,22}(?:kj|kcal)\\/mol[^!?]{0,220}?\\.(?=\\s|$)", "i"), a);
      if (_M0MP210metascreen6triage4Wire5truth(binding) && (_M0MP210metascreen6triage4Wire5truth(dynamics) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("[-−]\\d+(?:\\.\\d+)?[^.!?]{0,22}kcal\\/mol", "i"), _M0MP210metascreen6triage4Wire9at__index(binding, 0)))) {
        return proof(_M0FP210metascreen6triage4text("molecular dynamics"), _M0FP210metascreen6triage4list([binding, dynamics]));
      }
    }
    if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\bvirtual screening\\b", "i"), title) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\bsynthesis\\b", "i"), title)) {
      const chemistry = _M0MP210metascreen6triage4Wire4exec(_M0FP210metascreen6triage7pattern("^(?:the |a )?[^.!?]{1,130}(?:was|were) (?:utilized|used) in this study to synthesize [^.!?]{2,100}complexes\\.", "i"), a);
      const docking = _M0MP210metascreen6triage4Wire4exec(_M0FP210metascreen6triage7pattern("(?:^|(?<=[.!?])\\s+)(?:furthermore, )?simulated inhibition [^.!?]{1,120}(?:was|were) conducted by [^.!?]{0,50}docking\\b[^.!?]{0,70}\\.", "i"), a);
      const outcome = _M0MP210metascreen6triage4Wire4exec(_M0FP210metascreen6triage7pattern("(?:^|(?<=[.!?])\\s+)(?:the )?[^.!?]{0,55}binding mode (?:represents|showed|revealed) [^.!?]{1,170}\\.", "i"), a);
      if (_M0MP210metascreen6triage4Wire5truth(chemistry) && (_M0MP210metascreen6triage4Wire5truth(docking) && _M0MP210metascreen6triage4Wire5truth(outcome))) {
        return proof(_M0FP210metascreen6triage4text("virtual screening"), _M0FP210metascreen6triage4list([chemistry, docking, outcome]));
      }
    }
  }
  if (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage18comparison__unsafe, _M0MP210metascreen6triage4Wire7replace(context, _M0FP210metascreen6triage7pattern("\\bdid not significantly (?:increase|reduce|improve)\\b", "gi"), _M0FP210metascreen6triage4text("outcome"))) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\brandomi[sz]ed\\b", "i"), title) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\bplacebo[- ]controlled trial\\b", "i"), title) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:non[- ]?random\\w*|quasi[- ]?random\\w*|review|observational|case series|uncontrolled|single[- ]arm|open[- ]label|cross[- ]?over|retrospective|without|no random\\w*)\\b", "i"), context)))) {
    const allocation = _M0MP210metascreen6triage4Wire4exec(_M0FP210metascreen6triage7pattern("(?:^|(?<=[.!?])\\s+)methods?\\s*:\\s*in this (?:[^.!?]{0,60} )?randomi[sz]ed controlled trial, [^.!?]{0,90}patients [^.!?]{0,80}were assigned to [^.!?]{0,190}placebo\\b[^.!?]{0,50}\\.", "i"), a);
    const result = _M0MP210metascreen6triage4Wire4exec(_M0FP210metascreen6triage7pattern("(?:^|(?<=[.!?])\\s+)results?\\s*:\\s*among the [1-9]\\d{1,5} patients randomi[sz]ed, [^.!?]{1,160}\\.", "i"), a);
    if (_M0MP210metascreen6triage4Wire5truth(allocation) && _M0MP210metascreen6triage4Wire5truth(result)) {
      return proof(_M0FP210metascreen6triage4text("randomized controlled trial"), _M0FP210metascreen6triage4list([allocation, result]));
    }
  }
  return _M0FP210metascreen6triage7missing();
}
function _M0FP210metascreen6triage13design__proof(ports, record, rules, scopes) {
  const eligible = _M0MP210metascreen6triage4Wire6select(rules, (r, _discard_) => {
    const s = _M0MP210metascreen6triage4Wire4item(scopes, _M0MP210metascreen6triage4Wire5field(r, "id"));
    return _M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire20is__comparison__rule(ports, r)) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire7present(s, (available_1) => _M0MP210metascreen6triage4Wire5field(available_1, "measure")), _M0FP210metascreen6triage4text("category")) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(s, "subject"), _M0FP210metascreen6triage4text("clinical_comparison")) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(s, "population"), _M0FP210metascreen6triage4text("study")) && _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(s, "arm"), _M0FP210metascreen6triage4text("all")))));
  });
  if (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(eligible, "length"))) {
    return _M0FP210metascreen6triage4list([]);
  }
  const title = _M0MP210metascreen6triage4Wire5field(record, "title");
  const abstract_ = _M0MP210metascreen6triage4Wire5field(record, "abstract");
  if (!_M0MP210metascreen6triage4Wire5truth(title) || (!_M0MP210metascreen6triage4Wire5truth(abstract_) || (_M0MP210metascreen6triage4Wire2gt(_M0MP210metascreen6triage4Wire5field(title, "length"), _M0FP210metascreen6triage3num(500)) || (_M0MP210metascreen6triage4Wire2gt(_M0MP210metascreen6triage4Wire5field(abstract_, "length"), _M0FP210metascreen6triage3num(8000)) || (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage16design__method__, title) || (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("[.!?]\\s*$", ""), abstract_) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage17design__competing, _M0MP210metascreen6triage4Wire4join(_M0MP210metascreen6triage4Wire6concat(_M0MP210metascreen6triage4Wire6concat(_M0MP210metascreen6triage4Wire6concat(_M0FP210metascreen6triage4list([title, abstract_]), _M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire5field(record, "keywords"))), _M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire5field(record, "meshTerms"), () => _M0FP210metascreen6triage4list([])))), _M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire5field(record, "publicationTypes"), () => _M0FP210metascreen6triage4list([])))), _M0FP210metascreen6triage4text("\n"))))))))) {
    return _M0FP210metascreen6triage4list([]);
  }
  const purpose = _M0MP210metascreen6triage4Wire4exec(_M0FP210metascreen6triage11design__aim, abstract_);
  const outcome = _M0MP210metascreen6triage4Wire4exec(_M0FP210metascreen6triage15design__results, abstract_);
  if (!_M0MP210metascreen6triage4Wire5truth(purpose) || (!_M0MP210metascreen6triage4Wire5truth(outcome) || _M0MP210metascreen6triage4Wire2lt(_M0MP210metascreen6triage4Wire5field(outcome, "index"), _M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire9at__index(purpose, 0), "length")))) {
    return _M0FP210metascreen6triage4list([]);
  }
  const family = (text_) => _M0MP210metascreen6triage4Wire7present(_M0MP210metascreen6triage4Wire4exec(_M0FP210metascreen6triage16design__method__, text_), (available_2) => _M0MP210metascreen6triage4Wire7replace(_M0MP210metascreen6triage4Wire4join(_M0MP210metascreen6triage4Wire5slice(_M0MP210metascreen6triage4Wire5split(_M0MP210metascreen6triage4Wire5lower(_M0MP210metascreen6triage4Wire9at__index(available_2, 0)), _M0FP210metascreen6triage4text(" ")), _M0FP210metascreen6triage3num(0), _M0FP210metascreen6triage3num(2)), _M0FP210metascreen6triage4text(" ")), _M0FP210metascreen6triage7pattern("model(l?ing)?$", ""), _M0FP210metascreen6triage4text("model")));
  if (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(family(title), family(_M0MP210metascreen6triage4Wire9at__index(purpose, 0))) || _M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(family(title), family(_M0MP210metascreen6triage4Wire9at__index(outcome, 0)))) {
    return _M0FP210metascreen6triage4list([]);
  }
  if (_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire7present(_M0MP210metascreen6triage4Wire5field(record, "abstractSections"), (available_3) => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire3any(available_3, (s, _discard_) => _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("background|conclusion", "i"), _M0MP210metascreen6triage4Wire5field(s, "category")) && _M0MP210metascreen6triage4Wire3any(_M0FP210metascreen6triage4list([purpose, outcome]), (m, _discard_$2) => _M0MP210metascreen6triage4Wire2lt(_M0MP210metascreen6triage4Wire5field(s, "start"), _M0IP210metascreen6triage4WirePB3Add3add(_M0MP210metascreen6triage4Wire5field(m, "index"), _M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire9at__index(m, 0), "length"))) && _M0MP210metascreen6triage4Wire2gt(_M0MP210metascreen6triage4Wire5field(s, "end"), _M0MP210metascreen6triage4Wire5field(m, "index")))))))) {
    return _M0FP210metascreen6triage4list([]);
  }
  return _M0MP210metascreen6triage4Wire4each(eligible, (r, _discard_) => _M0FP210metascreen6triage6object([{ _0: "id", _1: _M0MP210metascreen6triage4Wire5field(r, "id") }, { _0: "proof", _1: _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("title"), title, _M0FP210metascreen6triage3num(0)]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("abstract"), _M0MP210metascreen6triage4Wire9at__index(purpose, 0), _M0MP210metascreen6triage4Wire5field(purpose, "index")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("abstract"), _M0MP210metascreen6triage4Wire9at__index(outcome, 0), _M0MP210metascreen6triage4Wire5field(outcome, "index")])]) }]));
}
function _M0FP210metascreen6triage17comparison__proof(ports, record, rules, scopes) {
  const selected = _M0MP210metascreen6triage4Wire6select(rules, (r, _discard_) => {
    const s = _M0MP210metascreen6triage4Wire4item(scopes, _M0MP210metascreen6triage4Wire5field(r, "id"));
    return _M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire20is__comparison__rule(ports, r)) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire7present(s, (available_2) => _M0MP210metascreen6triage4Wire5field(available_2, "subject")), _M0FP210metascreen6triage4text("clinical_comparison_extended")) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(s, "measure"), _M0FP210metascreen6triage4text("category")) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(s, "population"), _M0FP210metascreen6triage4text("study")) && _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(s, "arm"), _M0FP210metascreen6triage4text("all")))));
  });
  if (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(selected, "length")) || (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(record, "title")) || (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(record, "abstract")) || (_M0MP210metascreen6triage4Wire2gt(_M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire5field(record, "title"), "length"), _M0FP210metascreen6triage3num(500)) || _M0MP210metascreen6triage4Wire2gt(_M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire5field(record, "abstract"), "length"), _M0FP210metascreen6triage3num(8000)))))) {
    return _M0FP210metascreen6triage4list([]);
  }
  const other = _M0MP210metascreen6triage4Wire4join(_M0MP210metascreen6triage4Wire6concat(_M0MP210metascreen6triage4Wire6concat(_M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire5field(record, "publicationTypes"), () => _M0FP210metascreen6triage4list([]))), _M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire5field(record, "meshTerms"), () => _M0FP210metascreen6triage4list([])))), _M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire5field(record, "keywords"))), _M0FP210metascreen6triage4text(" "));
  if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:randomi[sz]\\w*|comparative study|clinical trial|control group|systematic review|meta[- ]?analysis|cohort|case[- ]control)\\b", "i"), other)) {
    return _M0FP210metascreen6triage4list([]);
  }
  const match_ = _M0FP210metascreen6triage20comparison__classify(ports, record);
  if (!_M0MP210metascreen6triage4Wire5truth(match_)) {
    if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage18comparison__unsafe, _M0MP210metascreen6triage4Wire4join(_M0MP210metascreen6triage4Wire6concat(_M0MP210metascreen6triage4Wire6concat(_M0MP210metascreen6triage4Wire6concat(_M0FP210metascreen6triage4list([_M0MP210metascreen6triage4Wire5field(record, "title"), _M0MP210metascreen6triage4Wire5field(record, "abstract")]), _M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire5field(record, "keywords"))), _M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire5field(record, "meshTerms"), () => _M0FP210metascreen6triage4list([])))), _M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire5field(record, "publicationTypes"), () => _M0FP210metascreen6triage4list([])))), _M0FP210metascreen6triage4text("\n")))) {
      return _M0FP210metascreen6triage4list([]);
    }
    const legacy = _M0FP210metascreen6triage13from__entries(_M0MP210metascreen6triage4Wire4each(selected, (r, _discard_) => _M0FP210metascreen6triage4list([_M0MP210metascreen6triage4Wire5field(r, "id"), _M0MP210metascreen6triage4Wire5merge(_M0MP210metascreen6triage4Wire5merge(_M0FP210metascreen6triage6object([]), _M0MP210metascreen6triage4Wire4item(scopes, _M0MP210metascreen6triage4Wire5field(r, "id"))), _M0FP210metascreen6triage6object([{ _0: "subject", _1: _M0FP210metascreen6triage4text("clinical_comparison") }]))])));
    return _M0MP210metascreen6triage4Wire4each(_M0FP210metascreen6triage13design__proof(ports, record, selected, legacy), (x, _discard_) => _M0MP210metascreen6triage4Wire5merge(_M0MP210metascreen6triage4Wire5merge(_M0FP210metascreen6triage6object([]), x), _M0FP210metascreen6triage6object([{ _0: "value", _1: _M0FP210metascreen6triage4text("molecular modelling") }])));
  }
  return _M0MP210metascreen6triage4Wire6expand(selected, (r, _discard_) => {
    const value = _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(match_, "kind"), _M0FP210metascreen6triage4text("randomized controlled trial")) ? _M0MP210metascreen6triage4Wire4find(_M0MP210metascreen6triage4Wire5field(r, "value"), (v, _discard_$2) => _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^randomi[sz]ed controlled trials?$", "i"), v)) : _M0MP210metascreen6triage4Wire5field(match_, "kind");
    return _M0MP210metascreen6triage4Wire5truth(value) ? _M0FP210metascreen6triage4list([_M0FP210metascreen6triage6object([{ _0: "id", _1: _M0MP210metascreen6triage4Wire5field(r, "id") }, { _0: "value", _1: value }, { _0: "proof", _1: _M0MP210metascreen6triage4Wire5field(match_, "proof") }])]) : _M0FP210metascreen6triage4list([]);
  });
}
function _M0FP210metascreen6triage15study__sections(ports, record) {
  const a = _M0MP210metascreen6triage4Wire5field(record, "abstract");
  const supplied = _M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire5field(record, "abstractSections"), () => _M0FP210metascreen6triage4list([]));
  const parsed = _M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire18assemble__abstract(ports, _M0FP210metascreen6triage4list([_M0FP210metascreen6triage6object([{ _0: "text", _1: a }, { _0: "map", _1: _M0FP210metascreen6triage4list([]) }, { _0: "field", _1: _M0FP210metascreen6triage6object([]) }])])), "abstractSections");
  const units = _M0FP210metascreen6triage4list([]);
  const _bind = _M0MP210metascreen6triage4Wire5items(_M0MP210metascreen6triage4Wire10match__all(a, _M0FP210metascreen6triage7pattern("(?:^|(?<=\\.)\\s+)([^.!?](?:[^.!?]|\\.(?=\\d)){1,650}\\.)(?=\\s|$)", "g")));
  const _bind$2 = _bind.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const m = _bind[_];
      _L: {
        const text_ = _M0MP210metascreen6triage4Wire9at__index(m, 1);
        const start = _M0IP210metascreen6triage4WirePB3Sub3sub(_M0IP210metascreen6triage4WirePB3Add3add(_M0MP210metascreen6triage4Wire5field(m, "index"), _M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire9at__index(m, 0), "length")), _M0MP210metascreen6triage4Wire5field(text_, "length"));
        const end = _M0IP210metascreen6triage4WirePB3Add3add(start, _M0MP210metascreen6triage4Wire5field(text_, "length"));
        const cats = _M0MP210metascreen6triage4Wire4each(_M0MP210metascreen6triage4Wire6select(_M0MP210metascreen6triage4Wire6concat(_M0MP210metascreen6triage4Wire8to__list(supplied), _M0MP210metascreen6triage4Wire8to__list(parsed)), (s, _discard_) => _M0MP210metascreen6triage4Wire2gt(_M0MP210metascreen6triage4Wire5field(s, "end"), start) && _M0MP210metascreen6triage4Wire2lt(_M0MP210metascreen6triage4Wire5field(s, "start"), end)), (s, _discard_) => _M0MP210metascreen6triage4Wire5field(s, "category"));
        if (_M0MP210metascreen6triage4Wire3any(cats, (c, _discard_) => !_M0MP210metascreen6triage4Wire8includes(_M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("Methods"), _M0FP210metascreen6triage4text("Results"), _M0FP210metascreen6triage4text("Unstructured")]), c))) {
          break _L;
        }
        if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage15study__negation, text_)) {
          break _L;
        }
        const method_ = _M0MP210metascreen6triage4Wire9otherwise(_M0MP210metascreen6triage4Wire9otherwise(_M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire8includes(cats, _M0FP210metascreen6triage4text("Methods"))), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^(?:methods?|materials and methods|patients and methods|study design)\\s*:", "i"), text_))), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^(?:in (?:this|our) (?:study|retrospective|observational|cross-sectional)|we (?:conducted|enrolled|randomi[sz]ed|included|reviewed|analy[sz]ed|recruited|performed))\\b", "i"), text_)));
        const result = _M0MP210metascreen6triage4Wire9otherwise(_M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire8includes(cats, _M0FP210metascreen6triage4text("Results"))), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^results?\\s*:", "i"), text_)));
        _M0MP210metascreen6triage4Wire6append(units, _M0FP210metascreen6triage6object([{ _0: "text", _1: text_ }, { _0: "start", _1: start }, { _0: "method", _1: _M0MP210metascreen6triage4Wire9and__then(method_, () => _M0FP210metascreen6triage4flag(!_M0MP210metascreen6triage4Wire5truth(result))) }, { _0: "result", _1: _M0MP210metascreen6triage4Wire9and__then(result, () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage15study__finished, text_))) }, { _0: "unstructured", _1: _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire3all(cats, (c, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(c, _M0FP210metascreen6triage4text("Unstructured")))) }]));
        break _L;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return units;
}
function _M0FP210metascreen6triage21study__unique__domain(text_, domain) {
  const hits = _M0MP210metascreen6triage4Wire6select(domain, (input_1, _discard_) => {
    const re = _M0MP210metascreen6triage4Wire9at__index(input_1, 1);
    return _M0MP210metascreen6triage4Wire13pattern__test(re, text_);
  });
  return _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(hits, "length"), _M0FP210metascreen6triage3num(1)) ? _M0MP210metascreen6triage4Wire9at__index(hits, 0) : _M0FP210metascreen6triage5empty();
}
function _M0FP210metascreen6triage13study__verify(ports, record, rules, scopes) {
  const title = _M0MP210metascreen6triage4Wire5field(record, "title");
  const a = _M0MP210metascreen6triage4Wire5field(record, "abstract");
  const all = _M0MP210metascreen6triage4Wire4join(_M0MP210metascreen6triage4Wire6concat(_M0MP210metascreen6triage4Wire6concat(_M0MP210metascreen6triage4Wire6concat(_M0FP210metascreen6triage4list([title, a]), _M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire5field(record, "keywords"))), _M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire5field(record, "meshTerms"), () => _M0FP210metascreen6triage4list([])))), _M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire5field(record, "publicationTypes"), () => _M0FP210metascreen6triage4list([])))), _M0FP210metascreen6triage4text("\n"));
  if (!_M0MP210metascreen6triage4Wire5truth(title) || (!_M0MP210metascreen6triage4Wire5truth(a) || (_M0MP210metascreen6triage4Wire2gt(_M0MP210metascreen6triage4Wire5field(title, "length"), _M0FP210metascreen6triage3num(500)) || (_M0MP210metascreen6triage4Wire2gt(_M0MP210metascreen6triage4Wire5field(a, "length"), _M0FP210metascreen6triage3num(8000)) || (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("[.!?]\\s*$", ""), a) || (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage11study__risk, all) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage15study__negation, title))))))) {
    return _M0FP210metascreen6triage4list([]);
  }
  const units = _M0FP210metascreen6triage15study__sections(ports, record);
  const output = _M0FP210metascreen6triage4list([]);
  const pair = (method_, result) => {
    const _bind = _M0MP210metascreen6triage4Wire5items(units);
    const _bind$2 = _bind.length;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const m = _bind[_];
        _L: {
          if (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(m, "method")) || !_M0MP210metascreen6triage4Wire5truth(method_(_M0MP210metascreen6triage4Wire5field(m, "text"), _M0FP210metascreen6triage7missing()))) {
            break _L;
          }
          const _bind$3 = _M0MP210metascreen6triage4Wire5items(units);
          const _bind$4 = _bind$3.length;
          let _tmp$2 = 0;
          while (true) {
            const _$2 = _tmp$2;
            if (_$2 < _bind$4) {
              const r = _bind$3[_$2];
              _L$2: {
                if (_M0MP210metascreen6triage4Wire2lt(_M0MP210metascreen6triage4Wire5field(r, "start"), _M0IP210metascreen6triage4WirePB3Add3add(_M0MP210metascreen6triage4Wire5field(m, "start"), _M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire5field(m, "text"), "length"))) || (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(r, "result")) || !_M0MP210metascreen6triage4Wire5truth(result(_M0MP210metascreen6triage4Wire5field(r, "text"), _M0MP210metascreen6triage4Wire5field(m, "text"))))) {
                  break _L$2;
                }
                return _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("title"), title, _M0FP210metascreen6triage3num(0)]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("abstract"), _M0MP210metascreen6triage4Wire5field(m, "text"), _M0MP210metascreen6triage4Wire5field(m, "start")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("abstract"), _M0MP210metascreen6triage4Wire5field(r, "text"), _M0MP210metascreen6triage4Wire5field(r, "start")])]);
              }
              _tmp$2 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          break _L;
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP210metascreen6triage7missing();
  };
  const _bind = _M0MP210metascreen6triage4Wire5items(rules);
  const _bind$2 = _bind.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const rule = _bind[_];
      _L: {
        const scope = _M0MP210metascreen6triage4Wire4item(scopes, _M0MP210metascreen6triage4Wire5field(rule, "id"));
        if (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire7present(scope, (available_2) => _M0MP210metascreen6triage4Wire5field(available_2, "measure")), _M0FP210metascreen6triage4text("category")) || (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(scope, "population"), _M0FP210metascreen6triage4text("study")) || _M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(scope, "arm"), _M0FP210metascreen6triage4text("all")))) {
          break _L;
        }
        const design = _M0MP210metascreen6triage4Wire18population__design(ports, rule);
        const proof = new _M0TPB8MutLocalGRP210metascreen6triage4WireE(_M0FP210metascreen6triage7missing());
        const value = new _M0TPB8MutLocalGRP210metascreen6triage4WireE(_M0FP210metascreen6triage7missing());
        if (_M0MP210metascreen6triage4Wire5truth(design) && _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(scope, "subject"), _M0FP210metascreen6triage4text("human_primary_study"))) {
          const species = _M0FP210metascreen6triage21study__unique__domain(all, _M0FP210metascreen6triage14study__animals);
          if (_M0MP210metascreen6triage4Wire5truth(species) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0MP210metascreen6triage4Wire9at__index(species, 1), title) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage13study__people, all))) {
            const re = _M0MP210metascreen6triage4Wire9at__index(species, 1);
            proof.val = pair((s, _discard_) => _M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(_M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(re, s)), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:\\d+|adult|male|female)\\b", "i"), s))), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:received|underwent|were (?:random\\w*|divided|assigned|treated|given|used)|we (?:assigned|random\\w*|used))\\b", "i"), s))), (s, _discard_) => _M0MP210metascreen6triage4Wire9and__then(_M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(re, s)), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\d", ""), s))));
            value.val = _M0FP210metascreen6triage4text("animal experiment");
          }
          if (!_M0MP210metascreen6triage4Wire5truth(proof.val) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\bin[- ]vitro\\b", "i"), title) && (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage13study__people, all) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:clinical|in[- ]vivo|ex[- ]vivo|animal|tissue samples?|biops\\w*|volunteers?|sera|blood donors?)\\b", "i"), all)))) {
            const culture = _M0FP210metascreen6triage7pattern("\\b(?:cultured cells|cell cultures?|cell lines?|cells)\\b", "i");
            proof.val = pair((s, _discard_) => _M0MP210metascreen6triage4Wire9and__then(_M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(culture, s)), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:incubated|cultured|exposed|treated|seeded)\\b", "i"), s))), (s, _discard_) => _M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(_M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(culture, s)), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:viability|proliferation|cell death|apoptosis|cytotoxicity)\\b", "i"), s))), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\d", ""), s))));
            value.val = _M0FP210metascreen6triage4text("in vitro cell experiment");
          }
          if (!_M0MP210metascreen6triage4Wire5truth(proof.val) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:molecular docking|in silico|virtual screening|molecular dynamics)\\b", "i"), title) && (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage13study__people, all) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:human|clinical|treated|comparative study|clinical trial|placebo|arms?|treated groups?|administration|doses?|in vivo|therapy|admission|recruit\\w*|enrol\\w*)\\b", "i"), all)))) {
            const m = _M0MP210metascreen6triage4Wire4find(units, (u, _discard_) => (_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(u, "method")) || _M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(u, "unstructured"))) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:we (?:used|performed|conducted|applied|screened|investigated)|in (?:this|our) (?:study|work|investigation)|(?:compounds|ligands|molecules) were screened)\\b", "i"), _M0MP210metascreen6triage4Wire5field(u, "text")) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:molecular docking|in silico|virtual screening|molecular dynamics)\\b", "i"), _M0MP210metascreen6triage4Wire5field(u, "text")) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:compounds?|ligands?|protein\\w*|molecules?|binding|inhibitors?)\\b", "i"), _M0MP210metascreen6triage4Wire5field(u, "text")))));
            const r = _M0MP210metascreen6triage4Wire9and__then(m, () => _M0MP210metascreen6triage4Wire4find(units, (u, _discard_) => _M0MP210metascreen6triage4Wire2gt(_M0MP210metascreen6triage4Wire5field(u, "start"), _M0MP210metascreen6triage4Wire5field(m, "start")) && ((_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(u, "result")) || _M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(u, "unstructured"))) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:showed|exhibited|revealed|demonstrated|displayed|found|identified|had|reported|predicted)\\b", "i"), _M0MP210metascreen6triage4Wire5field(u, "text")) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:binding (?:affinit\\w+|energ\\w+)|docking scores?|free energ\\w+)\\b", "i"), _M0MP210metascreen6triage4Wire5field(u, "text")) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("[-−]\\s?\\d+(?:\\.\\d+)?\\s*(?:kcal|kj)\\/mol\\b", "i"), _M0MP210metascreen6triage4Wire5field(u, "text")))))));
            if (_M0MP210metascreen6triage4Wire5truth(m) && _M0MP210metascreen6triage4Wire5truth(r)) {
              proof.val = _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("title"), title, _M0FP210metascreen6triage3num(0)]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("abstract"), _M0MP210metascreen6triage4Wire5field(m, "text"), _M0MP210metascreen6triage4Wire5field(m, "start")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("abstract"), _M0MP210metascreen6triage4Wire5field(r, "text"), _M0MP210metascreen6triage4Wire5field(r, "start")])]);
              value.val = _M0FP210metascreen6triage4text("computational binding study");
            }
          }
          if (!_M0MP210metascreen6triage4Wire5truth(proof.val) && (_M0IP210metascreen6triage4WirePB2Eq5equal(design, _M0FP210metascreen6triage4text("comparison")) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\bcase report[. ]*$", "i"), title) && (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:cases|series|compar\\w*|cohort|control\\w*|group\\w*|multiple patients?|n[- ]of[- ]1|arms?|cross[- ]?over|other patients?|another patient|we also|clinical study|matched|case [12])\\b", "i"), all) && (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage13study__random, all) && _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire11match__text(a, _M0FP210metascreen6triage7pattern("\\b\\d{1,3}[- ]year[- ]old\\b", "gi")), () => _M0FP210metascreen6triage4list([])), "length"), _M0FP210metascreen6triage3num(1))))))) {
            const m = _M0MP210metascreen6triage4Wire4find(units, (u, _discard_) => _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^(?:(?:case (?:presentation|report|summary|description)|case)\\s*:?\\s+|(?:here,? )?we (?:report|describe|present) (?:the case of )?|this case report describes )an? \\d{1,3}[- ]year[- ]old (?:patient|man|woman|male|female|boy|girl)\\b", "i"), _M0MP210metascreen6triage4Wire5field(u, "text")));
            const r = _M0MP210metascreen6triage4Wire9and__then(m, () => _M0MP210metascreen6triage4Wire4find(units, (u, _discard_) => _M0MP210metascreen6triage4Wire2gt(_M0MP210metascreen6triage4Wire5field(u, "start"), _M0MP210metascreen6triage4Wire5field(m, "start")) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^(?:the patient|this patient) (?:was (?:diagnosed|admitted|treated|discharged)|received|presented|recovered|underwent|developed|died)\\b", "i"), _M0MP210metascreen6triage4Wire5field(u, "text"))));
            if (_M0MP210metascreen6triage4Wire5truth(m) && (_M0MP210metascreen6triage4Wire5truth(r) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:patients|subjects|participants|volunteers|recruit\\w*|enrol\\w*)\\b", "i"), _M0MP210metascreen6triage4Wire5slice(a, _M0MP210metascreen6triage4Wire5field(m, "start"), _M0FP210metascreen6triage7missing())))) {
              proof.val = _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("title"), title, _M0FP210metascreen6triage3num(0)]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("abstract"), _M0MP210metascreen6triage4Wire5field(m, "text"), _M0MP210metascreen6triage4Wire5field(m, "start")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("abstract"), _M0MP210metascreen6triage4Wire5field(r, "text"), _M0MP210metascreen6triage4Wire5field(r, "start")])]);
              value.val = _M0FP210metascreen6triage4text("single case report");
            }
          }
          if (!_M0MP210metascreen6triage4Wire5truth(proof.val) && (_M0IP210metascreen6triage4WirePB2Eq5equal(design, _M0FP210metascreen6triage4text("comparison")) && (_M0MP210metascreen6triage4Wire3all(_M0MP210metascreen6triage4Wire5field(rule, "value"), (v, _discard_) => _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^(?:parallel )?randomi[sz]ed controlled trials?$", "i"), v)) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage15study__observed, title) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage13study__random, all))))) {
            proof.val = pair((s, _discard_) => _M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(_M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage15study__observed, s)), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:records?|patients?|participants?|charts?|database)\\b", "i"), s))), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:conducted|performed|included|reviewed|analysed|analyzed|enrolled|identified|extracted)\\b", "i"), s))), (s, _discard_) => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b\\d+\\s+(?:patients?|participants?|records?|charts?)\\b", "i"), s)));
            value.val = _M0FP210metascreen6triage4text("observational study");
          }
        } else {
          if (_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire15procedure__rule(ports, rule)) && _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(scope, "subject"), _M0FP210metascreen6triage4text("surgical_population"))) {
            const expected = _M0FP210metascreen6triage21study__unique__domain(_M0MP210metascreen6triage4Wire5field(rule, "value"), _M0FP210metascreen6triage12study__sites);
            const actual = _M0FP210metascreen6triage21study__unique__domain(title, _M0FP210metascreen6triage12study__sites);
            const possible_target = _M0FP210metascreen6triage6object([{ _0: "cardiac", _1: _M0FP210metascreen6triage7pattern("\\b(?:cardiothoracic|heart|cardiac|coronary|valve|cardiopulmonary|sternotomy|aortic|CABG)\\b", "i") }, { _0: "dental", _1: _M0FP210metascreen6triage7pattern("\\b(?:tooth|teeth|dental|oral surgery|molar|periodontal)\\b", "i") }, { _0: "ophthalmic", _1: _M0FP210metascreen6triage7pattern("\\b(?:eye|eyes|ocular|lens|ophthalm\\w*|retina\\w*)\\b", "i") }]);
            if (!_M0MP210metascreen6triage4Wire5truth(expected) || (!_M0MP210metascreen6triage4Wire5truth(actual) || (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire9at__index(expected, 0), _M0MP210metascreen6triage4Wire9at__index(actual, 0)) || (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire4item(possible_target, _M0MP210metascreen6triage4Wire9at__index(expected, 0))) || (!_M0MP210metascreen6triage4Wire5truth(_M0FP210metascreen6triage21study__unique__domain(all, _M0FP210metascreen6triage12study__sites)) || (_M0MP210metascreen6triage4Wire13pattern__test(_M0MP210metascreen6triage4Wire4item(possible_target, _M0MP210metascreen6triage4Wire9at__index(expected, 0)), all) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:multiple procedures|multiple operations|multiple surgeries)\\b", "i"), all))))))) {
              break _L;
            }
            proof.val = pair((s, _discard_) => _M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(_M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0MP210metascreen6triage4Wire9at__index(actual, 1), s)), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:all|[1-9]\\d{0,5}) (?:adult |consecutive |eligible )?(?:patients|participants|women|men) (?:scheduled for|undergoing|who underwent|underwent) ", "i"), s))), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:enrolled|included|allocated|randomi[sz]ed|assigned|recruited)\\b", "i"), s))), () => _M0FP210metascreen6triage4flag(!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:or|another|other|including|either|such as)\\b", "i"), s))), (s, m) => {
              const n = _M0MP210metascreen6triage4Wire7present(_M0MP210metascreen6triage4Wire11match__text(m, _M0FP210metascreen6triage7pattern("\\b([1-9]\\d{0,5}) (?:adult |consecutive |eligible )?(?:patients|participants|women|men)\\b", "i")), (available_3) => _M0MP210metascreen6triage4Wire9at__index(available_3, 1));
              return _M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9otherwise(_M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0MP210metascreen6triage4Wire9at__index(actual, 1), s)), () => _M0MP210metascreen6triage4Wire9and__then(_M0FP210metascreen6triage4flag(!!_M0MP210metascreen6triage4Wire5truth(n)), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage16compile__pattern(_M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0FP210metascreen6triage4text("\\b"), n), _M0FP210metascreen6triage4text(" (?:patients|participants|women|men)\\b")), _M0FP210metascreen6triage4text("i")), s)))), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\d", ""), s)));
            });
            value.val = _M0IP210metascreen6triage4WirePB3Add3add(_M0MP210metascreen6triage4Wire9at__index(actual, 0), _M0FP210metascreen6triage4text(" surgery"));
          }
        }
        if (_M0MP210metascreen6triage4Wire5truth(proof.val)) {
          _M0MP210metascreen6triage4Wire6append(output, _M0FP210metascreen6triage6object([{ _0: "id", _1: _M0MP210metascreen6triage4Wire5field(rule, "id") }, { _0: "field", _1: _M0MP210metascreen6triage4Wire5field(rule, "field") }, { _0: "proof", _1: proof.val }, { _0: "value", _1: value.val }]));
        }
        break _L;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return output;
}
function _M0FP210metascreen6triage12study__proof(ports, record, rules, scopes) {
  const selected = _M0MP210metascreen6triage4Wire6select(rules, (r, _discard_) => _M0MP210metascreen6triage4Wire8includes(_M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("human_primary_study"), _M0FP210metascreen6triage4text("surgical_population")]), _M0MP210metascreen6triage4Wire7present(_M0MP210metascreen6triage4Wire4item(scopes, _M0MP210metascreen6triage4Wire5field(r, "id")), (available_4) => _M0MP210metascreen6triage4Wire5field(available_4, "subject"))));
  if (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(selected, "length"))) {
    return _M0FP210metascreen6triage4list([]);
  }
  const observed = _M0FP210metascreen6triage13study__verify(ports, record, selected, scopes);
  const inherited = _M0MP210metascreen6triage4Wire6select(selected, (r, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire18population__design(ports, r), _M0FP210metascreen6triage4text("comparison")) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire4item(scopes, _M0MP210metascreen6triage4Wire5field(r, "id")), "subject"), _M0FP210metascreen6triage4text("human_primary_study")) && !_M0MP210metascreen6triage4Wire3any(observed, (x, _discard_$2) => _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(x, "id"), _M0MP210metascreen6triage4Wire5field(r, "id")))));
  if (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(inherited, "length"))) {
    return observed;
  }
  const legacy = _M0FP210metascreen6triage13from__entries(_M0MP210metascreen6triage4Wire4each(inherited, (r, _discard_) => _M0FP210metascreen6triage4list([_M0MP210metascreen6triage4Wire5field(r, "id"), _M0MP210metascreen6triage4Wire5merge(_M0MP210metascreen6triage4Wire5merge(_M0FP210metascreen6triage6object([]), _M0MP210metascreen6triage4Wire4item(scopes, _M0MP210metascreen6triage4Wire5field(r, "id"))), _M0FP210metascreen6triage6object([{ _0: "subject", _1: _M0FP210metascreen6triage4text("clinical_comparison_extended") }]))])));
  return _M0MP210metascreen6triage4Wire6concat(observed, _M0FP210metascreen6triage17comparison__proof(ports, record, inherited, legacy));
}
function _M0FP210metascreen6triage16synthesis__proof(ports, record, rules, scopes) {
  const allowed = _M0MP210metascreen6triage4Wire6select(rules, (r, _discard_) => _M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire18population__design(ports, r)) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire7present(_M0MP210metascreen6triage4Wire4item(scopes, _M0MP210metascreen6triage4Wire5field(r, "id")), (available_1) => _M0MP210metascreen6triage4Wire5field(available_1, "subject")), _M0FP210metascreen6triage4text("human_primary_study")) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire4item(scopes, _M0MP210metascreen6triage4Wire5field(r, "id")), "measure"), _M0FP210metascreen6triage4text("category")) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire4item(scopes, _M0MP210metascreen6triage4Wire5field(r, "id")), "population"), _M0FP210metascreen6triage4text("study")) && _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire4item(scopes, _M0MP210metascreen6triage4Wire5field(r, "id")), "arm"), _M0FP210metascreen6triage4text("all"))))));
  const title = _M0MP210metascreen6triage4Wire5field(record, "title");
  const a = _M0MP210metascreen6triage4Wire5field(record, "abstract");
  if (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(allowed, "length")) || (!_M0MP210metascreen6triage4Wire5truth(title) || (_M0MP210metascreen6triage4Wire2gt(_M0MP210metascreen6triage4Wire5field(title, "length"), _M0FP210metascreen6triage3num(500)) || (!_M0MP210metascreen6triage4Wire5truth(a) || (_M0MP210metascreen6triage4Wire2gt(_M0MP210metascreen6triage4Wire5field(a, "length"), _M0FP210metascreen6triage3num(8000)) || (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("[.!?]\\s*$", ""), a) || (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage17synthesis__review, title) || (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage20synthesis__ambiguous, title) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:and (?:a |an )?(?!meta[- ]?analysis|systematic review)(?:trial|cohort|study|analysis|clinical|experiment|evaluation|primary|randomi[sz]ed)|with (?:a |an )?(?:trial|study)|pilot|experience|data from|(?:trial|analysis|study|experiment) (?:with|and|plus|followed by)|and (?:a |an )?(?:controlled|double|observational|new|prospective|retrospective)|original (?:study|investigation))\\b", "i"), title))))))))) {
    return _M0FP210metascreen6triage4list([]);
  }
  const meta = _M0MP210metascreen6triage4Wire4join(_M0MP210metascreen6triage4Wire6concat(_M0MP210metascreen6triage4Wire6concat(_M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire5field(record, "keywords")), _M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire5field(record, "meshTerms"), () => _M0FP210metascreen6triage4list([])))), _M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire5field(record, "publicationTypes"), () => _M0FP210metascreen6triage4list([])))), _M0FP210metascreen6triage4text("\n"));
  if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage15synthesis__veto, _M0MP210metascreen6triage4Wire4join(_M0FP210metascreen6triage4list([title, a, meta]), _M0FP210metascreen6triage4text("\n"))) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:clinical trial|comparative study|randomi[sz]ed controlled trial|observational study)\\b", "i"), meta)) {
    return _M0FP210metascreen6triage4list([]);
  }
  const sections = _M0MP210metascreen6triage4Wire6concat(_M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire5field(record, "abstractSections"), () => _M0FP210metascreen6triage4list([]))), _M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire18assemble__abstract(ports, _M0FP210metascreen6triage4list([_M0FP210metascreen6triage6object([{ _0: "text", _1: a }, { _0: "map", _1: _M0FP210metascreen6triage4list([]) }, { _0: "field", _1: _M0FP210metascreen6triage6object([]) }])])), "abstractSections")));
  const method_ = new _M0TPB8MutLocalGRP210metascreen6triage4WireE(_M0FP210metascreen6triage7missing());
  const _bind = _M0MP210metascreen6triage4Wire5items(_M0MP210metascreen6triage4Wire10match__all(a, _M0FP210metascreen6triage7pattern("(?:^|(?<=[.!?])\\s+)([^.!?\\s](?:[^.!?]|\\.(?=\\d)){1,650}\\.)(?=\\s|$)", "g")));
  const _bind$2 = _bind.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const m = _bind[_];
      _L: {
        const text_ = _M0MP210metascreen6triage4Wire9at__index(m, 1);
        const start = _M0IP210metascreen6triage4WirePB3Sub3sub(_M0IP210metascreen6triage4WirePB3Add3add(_M0MP210metascreen6triage4Wire5field(m, "index"), _M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire9at__index(m, 0), "length")), _M0MP210metascreen6triage4Wire5field(text_, "length"));
        const categories = _M0MP210metascreen6triage4Wire4each(_M0MP210metascreen6triage4Wire6select(sections, (s, _discard_) => _M0MP210metascreen6triage4Wire2lt(_M0MP210metascreen6triage4Wire5field(s, "start"), _M0IP210metascreen6triage4WirePB3Add3add(start, _M0MP210metascreen6triage4Wire5field(text_, "length"))) && _M0MP210metascreen6triage4Wire2gt(_M0MP210metascreen6triage4Wire5field(s, "end"), start)), (s, _discard_) => _M0MP210metascreen6triage4Wire5field(s, "category"));
        if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage20synthesis__ambiguous, text_) || _M0MP210metascreen6triage4Wire3any(categories, (x, _discard_) => !_M0MP210metascreen6triage4Wire8includes(_M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("Unstructured"), _M0FP210metascreen6triage4text("Methods"), _M0FP210metascreen6triage4text("Results")]), x))) {
          break _L;
        }
        const span = _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("abstract"), text_, start]);
        const prose = _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire3all(categories, (x, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(x, _M0FP210metascreen6triage4text("Unstructured"))));
        if (!_M0MP210metascreen6triage4Wire8includes(categories, _M0FP210metascreen6triage4text("Results")) && (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^results?\\b", "i"), text_) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage17synthesis__search, text_) && (_M0MP210metascreen6triage4Wire3gte(_M0MP210metascreen6triage4Wire5field(_M0FP210metascreen6triage8new__set(_M0MP210metascreen6triage4Wire4each(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire11match__text(text_, _M0FP210metascreen6triage20synthesis__databases), () => _M0FP210metascreen6triage4list([])), (x, _discard_) => _M0MP210metascreen6triage4Wire5lower(x))), "size"), _M0FP210metascreen6triage3num(2)) && (_M0MP210metascreen6triage4Wire8includes(categories, _M0FP210metascreen6triage4text("Methods")) || (_M0MP210metascreen6triage4Wire5truth(prose) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage24synthesis__prose__method, text_) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^(?:methods?|data sources?|search strategy|we|a systematic search|a literature search)\\b", "i"), text_))))))) {
          method_.val = span;
        } else {
          if (_M0MP210metascreen6triage4Wire5truth(method_.val) && (!_M0MP210metascreen6triage4Wire8includes(categories, _M0FP210metascreen6triage4text("Methods")) && ((_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage19synthesis__included, text_) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage20synthesis__completed, text_)) && (_M0MP210metascreen6triage4Wire8includes(categories, _M0FP210metascreen6triage4text("Results")) || (_M0MP210metascreen6triage4Wire5truth(prose) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage20synthesis__completed, text_) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage24synthesis__prose__result, text_)) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^(?:results?\\b|findings\\b|we included\\b|this (?:review|meta[- ]?analysis) included\\b)", "i"), text_)))))) {
            return _M0MP210metascreen6triage4Wire4each(allowed, (r, _discard_) => _M0FP210metascreen6triage6object([{ _0: "id", _1: _M0MP210metascreen6triage4Wire5field(r, "id") }, { _0: "field", _1: _M0MP210metascreen6triage4Wire5field(r, "field") }, { _0: "value", _1: _M0FP210metascreen6triage4text("systematic evidence synthesis") }, { _0: "proof", _1: _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("title"), title, _M0FP210metascreen6triage3num(0)]), method_.val, span]) }]));
          }
        }
        break _L;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FP210metascreen6triage4list([]);
}
function _M0FP210metascreen6triage13direct__proof(ports, record, rules, scopes) {
  const inherited = _M0MP210metascreen6triage4Wire5merge(_M0FP210metascreen6triage6object([]), scopes);
  const _bind = _M0MP210metascreen6triage4Wire5items(_M0FP210metascreen6triage7entries(scopes));
  const _bind$2 = _bind.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const pair_12 = _bind[_];
      const id = _M0MP210metascreen6triage4Wire9at__index(pair_12, 0);
      const s = _M0MP210metascreen6triage4Wire9at__index(pair_12, 1);
      if (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(s, "subject"), _M0FP210metascreen6triage4text("primary_with_title"))) {
        _M0MP210metascreen6triage4Wire6assign(inherited, id, _M0MP210metascreen6triage4Wire5merge(_M0MP210metascreen6triage4Wire5merge(_M0FP210metascreen6triage6object([]), s), _M0FP210metascreen6triage6object([{ _0: "subject", _1: _M0FP210metascreen6triage4text("human_primary_study") }])));
      }
      if (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(s, "subject"), _M0FP210metascreen6triage4text("procedure_with_title"))) {
        _M0MP210metascreen6triage4Wire6assign(inherited, id, _M0MP210metascreen6triage4Wire5merge(_M0MP210metascreen6triage4Wire5merge(_M0FP210metascreen6triage6object([]), s), _M0FP210metascreen6triage6object([{ _0: "subject", _1: _M0FP210metascreen6triage4text("surgical_population") }])));
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const prior = _M0MP210metascreen6triage4Wire6concat(_M0MP210metascreen6triage4Wire8to__list(_M0FP210metascreen6triage12study__proof(ports, record, rules, inherited)), _M0MP210metascreen6triage4Wire8to__list(_M0FP210metascreen6triage16synthesis__proof(ports, record, rules, inherited)));
  const extra = _M0FP210metascreen6triage14direct__detect(ports, record, rules, scopes, _M0FP210metascreen6triage8new__set(_M0MP210metascreen6triage4Wire4each(prior, (x, _discard_) => _M0MP210metascreen6triage4Wire5field(x, "id"))));
  const found = _M0MP210metascreen6triage4Wire6concat(prior, extra);
  const _bind$3 = _M0MP210metascreen6triage4Wire5items(rules);
  const _bind$4 = _bind$3.length;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$4) {
      const r = _bind$3[_];
      _L: {
        const s = _M0MP210metascreen6triage4Wire4item(scopes, _M0MP210metascreen6triage4Wire5field(r, "id"));
        if (!_M0MP210metascreen6triage4Wire5truth(s) || (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(s, "population"), _M0FP210metascreen6triage4text("study")) || (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(s, "arm"), _M0FP210metascreen6triage4text("all")) || _M0MP210metascreen6triage4Wire3any(found, (x, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(x, "id"), _M0MP210metascreen6triage4Wire5field(r, "id")))))) {
          break _L;
        }
        if (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(s, "subject"), _M0FP210metascreen6triage4text("index_condition")) && _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(s, "measure"), _M0FP210metascreen6triage4text("concept"))) {
          const hit = _M0FP210metascreen6triage16condition__proof(ports, record, r);
          if (_M0MP210metascreen6triage4Wire5truth(hit)) {
            _M0MP210metascreen6triage4Wire6append(found, _M0MP210metascreen6triage4Wire5merge(_M0FP210metascreen6triage6object([{ _0: "id", _1: _M0MP210metascreen6triage4Wire5field(r, "id") }, { _0: "field", _1: _M0MP210metascreen6triage4Wire5field(r, "field") }, { _0: "value", _1: _M0MP210metascreen6triage4Wire5field(r, "value") }, { _0: "status", _1: _M0FP210metascreen6triage4text("negated") }]), hit));
          }
          break _L;
        }
        if (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "type"), _M0FP210metascreen6triage4text("exclude")) && (_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(r, "required")) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "stage"), _M0FP210metascreen6triage4text("abstract")) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "mode"), _M0FP210metascreen6triage4text("hybrid")) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "field"), _M0FP210metascreen6triage4text("design")) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "op"), _M0FP210metascreen6triage4text("in_set")) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "unit"), _M0FP210metascreen6triage4text("")) && (_M0FP210metascreen6triage9is__array(_M0MP210metascreen6triage4Wire5field(r, "value")) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(s, "measure"), _M0FP210metascreen6triage4text("category")) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(s, "subject"), _M0FP210metascreen6triage4text("design")) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("except|unless|excluding|only if|simultaneously|同时|除外|例外|但|除非|不包括|仅当", "i"), _M0MP210metascreen6triage4Wire5field(r, "quote")))))))))))) {
          const hit = _M0FP210metascreen6triage14initial__proof(ports, record, r);
          const matched = _M0MP210metascreen6triage4Wire9and__then(hit, () => _M0MP210metascreen6triage4Wire4find(_M0MP210metascreen6triage4Wire5field(r, "value"), (v, _discard_) => {
            const k = _M0MP210metascreen6triage4Wire15exclusion__kind(ports, v);
            return _M0MP210metascreen6triage4Wire8includes(_M0MP210metascreen6triage4Wire5field(r, "quote"), v) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(hit, "design"), k) && _M0MP210metascreen6triage4Wire8includes(_M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("case"), _M0FP210metascreen6triage4text("retrospective"), _M0FP210metascreen6triage4text("observational")]), k) || (_M0IP210metascreen6triage4WirePB2Eq5equal(k, _M0FP210metascreen6triage4text("reviews")) && _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(hit, "design"), _M0FP210metascreen6triage4text("synthesis")) || (_M0IP210metascreen6triage4WirePB2Eq5equal(k, _M0FP210metascreen6triage4text("observational")) && _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(hit, "design"), _M0FP210metascreen6triage4text("retrospective")) || _M0IP210metascreen6triage4WirePB2Eq5equal(k, _M0FP210metascreen6triage4text("animals")) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(hit, "design"), _M0FP210metascreen6triage4text("laboratory")) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage14direct__animal, _M0MP210metascreen6triage4Wire5field(record, "title"))))));
          }));
          if (_M0MP210metascreen6triage4Wire5truth(matched)) {
            _M0MP210metascreen6triage4Wire6append(found, _M0FP210metascreen6triage6object([{ _0: "id", _1: _M0MP210metascreen6triage4Wire5field(r, "id") }, { _0: "field", _1: _M0MP210metascreen6triage4Wire5field(r, "field") }, { _0: "value", _1: matched }, { _0: "proof", _1: _M0MP210metascreen6triage4Wire5field(hit, "proof") }, { _0: "design", _1: _M0MP210metascreen6triage4Wire5field(hit, "design") }]));
          }
          break _L;
        }
        const k = _M0FP210metascreen6triage22direct__explicit__rule(ports, r, s);
        if (!_M0MP210metascreen6triage4Wire8includes(_M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("retrospective"), _M0FP210metascreen6triage4text("observational"), _M0FP210metascreen6triage4text("reviews"), _M0FP210metascreen6triage4text("systematic"), _M0FP210metascreen6triage4text("meta"), _M0FP210metascreen6triage4text("case"), _M0FP210metascreen6triage4text("animals")]), k)) {
          break _L;
        }
        if (!_M0MP210metascreen6triage4Wire8includes(_M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("retrospective"), _M0FP210metascreen6triage4text("observational")]), k)) {
          const direct = _M0FP210metascreen6triage14initial__proof(ports, record, r);
          if (!_M0MP210metascreen6triage4Wire5truth(direct)) {
            break _L;
          }
          if ((_M0IP210metascreen6triage4WirePB2Eq5equal(k, _M0FP210metascreen6triage4text("systematic")) || _M0IP210metascreen6triage4WirePB2Eq5equal(k, _M0FP210metascreen6triage4text("meta"))) && (_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire7present(_M0MP210metascreen6triage4Wire5field(record, "abstract"), (available_13) => _M0MP210metascreen6triage4Wire4trim(available_13))) && _M0MP210metascreen6triage4Wire2lt(_M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire5field(direct, "proof"), "length"), _M0FP210metascreen6triage3num(3)))) {
            break _L;
          }
          const topic = _M0MP210metascreen6triage4Wire5field(record, "title");
          if (_M0IP210metascreen6triage4WirePB2Eq5equal(k, _M0FP210metascreen6triage4text("case")) && _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(direct, "design"), _M0FP210metascreen6triage4text("case")) || (_M0IP210metascreen6triage4WirePB2Eq5equal(k, _M0FP210metascreen6triage4text("animals")) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(direct, "design"), _M0FP210metascreen6triage4text("laboratory")) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage14direct__animal, topic)) || _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(direct, "design"), _M0FP210metascreen6triage4text("synthesis")) && (_M0IP210metascreen6triage4WirePB2Eq5equal(k, _M0FP210metascreen6triage4text("reviews")) || (_M0IP210metascreen6triage4WirePB2Eq5equal(k, _M0FP210metascreen6triage4text("systematic")) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("systematic (?:literature )?review|系统(?:性)?(?:评价|综述)", "i"), topic) || _M0IP210metascreen6triage4WirePB2Eq5equal(k, _M0FP210metascreen6triage4text("meta")) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("meta[- ]?analysis|荟萃分析", "i"), topic))))) {
            _M0MP210metascreen6triage4Wire6append(found, _M0FP210metascreen6triage6object([{ _0: "id", _1: _M0MP210metascreen6triage4Wire5field(r, "id") }, { _0: "field", _1: _M0MP210metascreen6triage4Wire5field(r, "field") }, { _0: "value", _1: _M0MP210metascreen6triage4Wire5field(r, "value") }, { _0: "proof", _1: _M0MP210metascreen6triage4Wire5field(direct, "proof") }]));
          }
          break _L;
        }
        const hit = _M0FP210metascreen6triage14initial__proof(ports, record, _M0FP210metascreen6triage7missing());
        if (_M0MP210metascreen6triage4Wire5truth(hit) && (_M0IP210metascreen6triage4WirePB2Eq5equal(k, _M0MP210metascreen6triage4Wire5field(hit, "design")) || _M0IP210metascreen6triage4WirePB2Eq5equal(k, _M0FP210metascreen6triage4text("observational")) && _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(hit, "design"), _M0FP210metascreen6triage4text("retrospective")))) {
          _M0MP210metascreen6triage4Wire6append(found, _M0FP210metascreen6triage6object([{ _0: "id", _1: _M0MP210metascreen6triage4Wire5field(r, "id") }, { _0: "field", _1: _M0MP210metascreen6triage4Wire5field(r, "field") }, { _0: "value", _1: _M0MP210metascreen6triage4Wire5field(r, "value") }, { _0: "proof", _1: _M0MP210metascreen6triage4Wire5field(hit, "proof") }, { _0: "design", _1: _M0MP210metascreen6triage4Wire5field(hit, "design") }]));
        }
        break _L;
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return found;
}
function _M0FP210metascreen6triage23verify__proposed__topic(ports, record, rule, proposal) {
  if (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire7present(proposal, (available_6) => _M0MP210metascreen6triage4Wire5field(available_6, "reason")), _M0FP210metascreen6triage4text("off_topic")) || (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(proposal, "methods")) || (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(proposal, "population")) || (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(proposal, "results")) || _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(proposal, "design"), _M0FP210metascreen6triage4text("unknown")))))) {
    return _M0FP210metascreen6triage7missing();
  }
  const ctx = _M0FP210metascreen6triage16clinical__inputs(ports, record);
  if (!_M0MP210metascreen6triage4Wire5truth(ctx) || (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage16clinical__review, _M0MP210metascreen6triage4Wire5field(ctx, "all")) || !_M0MP210metascreen6triage4Wire3any(_M0MP210metascreen6triage4Wire5field(ctx, "parts"), (p, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(p, "index"), _M0MP210metascreen6triage4Wire5field(proposal, "methods")) && _M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(p, "method"))))) {
    return _M0FP210metascreen6triage7missing();
  }
  return _M0FP210metascreen6triage15clinical__topic(ctx, rule, proposal);
}
function _M0FP210metascreen6triage15trial__evidence(ports, record, rules, scopes, input_proposal) {
  const proposal = _M0MP210metascreen6triage4Wire11default__to(input_proposal, _M0FP210metascreen6triage5empty());
  const selected = _M0MP210metascreen6triage4Wire6select(rules, (r, _discard_) => _M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire13role__enabled(ports, r, _M0MP210metascreen6triage4Wire4item(scopes, _M0MP210metascreen6triage4Wire5field(r, "id")))));
  const rejects = (issue) => _M0FP210metascreen6triage6object([{ _0: "facts", _1: _M0FP210metascreen6triage4list([]) }, { _0: "issue", _1: issue }]);
  if (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(selected, "length"))) {
    return rejects(_M0FP210metascreen6triage4text("not_enabled"));
  }
  if (!_M0MP210metascreen6triage4Wire5truth(proposal) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(selected, "length"), _M0FP210metascreen6triage3num(1)) && _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire4item(scopes, _M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire9at__index(selected, 0), "id")), "subject"), _M0MP210metascreen6triage4Wire5field(ports, "triageScope")))) {
    const rule = _M0MP210metascreen6triage4Wire9at__index(selected, 0);
    const hit = _M0FP210metascreen6triage14initial__proof(ports, record, rule);
    if (_M0MP210metascreen6triage4Wire5truth(hit)) {
      return _M0FP210metascreen6triage6object([{ _0: "facts", _1: _M0FP210metascreen6triage4list([_M0FP210metascreen6triage20trial__contradiction(rule, _M0MP210metascreen6triage4Wire5field(hit, "design"), _M0MP210metascreen6triage4Wire5field(hit, "proof"))]) }, { _0: "issue", _1: _M0FP210metascreen6triage5empty() }]);
    }
  }
  const t = _M0MP210metascreen6triage4Wire5field(record, "title");
  const a = _M0MP210metascreen6triage4Wire5field(record, "abstract");
  if (_M0MP210metascreen6triage4Wire5truth(t) && (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire7present(a, (available_7) => _M0MP210metascreen6triage4Wire4trim(available_7))) && (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage13trial__unsafe, t) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage15trial__borrowed, t)))) {
    const facts = _M0FP210metascreen6triage4list([]);
    const _bind = _M0MP210metascreen6triage4Wire5items(selected);
    const _bind$2 = _bind.length;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const rule = _bind[_];
        _L: {
          const literal = _M0MP210metascreen6triage4Wire7present(_M0MP210metascreen6triage4Wire11match__text(_M0MP210metascreen6triage4Wire5field(rule, "quote"), _M0FP210metascreen6triage7pattern("\\brandomi[sz]ed controlled trials?\\b", "i")), (available_8) => _M0MP210metascreen6triage4Wire9at__index(available_8, 0));
          if (!_M0MP210metascreen6triage4Wire5truth(literal)) {
            break _L;
          }
          const gate = _M0MP210metascreen6triage4Wire5merge(_M0MP210metascreen6triage4Wire5merge(_M0FP210metascreen6triage6object([]), rule), _M0FP210metascreen6triage6object([{ _0: "category", _1: _M0FP210metascreen6triage4text("design") }, { _0: "op", _1: _M0FP210metascreen6triage4text("in_set") }, { _0: "field", _1: _M0FP210metascreen6triage4text("design") }, { _0: "value", _1: _M0FP210metascreen6triage4list([literal]) }, { _0: "quote", _1: literal }]));
          const hits = _M0FP210metascreen6triage13direct__proof(ports, record, _M0FP210metascreen6triage4list([gate]), _M0FP210metascreen6triage13from__entries(_M0FP210metascreen6triage4list([_M0FP210metascreen6triage4list([_M0MP210metascreen6triage4Wire5field(gate, "id"), _M0FP210metascreen6triage6object([{ _0: "subject", _1: _M0FP210metascreen6triage4text("primary_with_title") }, { _0: "measure", _1: _M0FP210metascreen6triage4text("category") }, { _0: "population", _1: _M0FP210metascreen6triage4text("study") }, { _0: "arm", _1: _M0FP210metascreen6triage4text("all") }])])])));
          const _bind$3 = _M0MP210metascreen6triage4Wire5items(hits);
          const _bind$4 = _bind$3.length;
          let _tmp$2 = 0;
          while (true) {
            const _$2 = _tmp$2;
            if (_$2 < _bind$4) {
              const hit = _bind$3[_$2];
              _M0MP210metascreen6triage4Wire6append(facts, _M0FP210metascreen6triage20trial__contradiction(rule, _M0MP210metascreen6triage4Wire5field(hit, "value"), _M0MP210metascreen6triage4Wire5field(hit, "proof")));
              _tmp$2 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          break _L;
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP210metascreen6triage6object([{ _0: "facts", _1: facts }, { _0: "issue", _1: _M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(facts, "length")) ? _M0FP210metascreen6triage5empty() : _M0FP210metascreen6triage4text("incomplete_source") }]);
  }
  if (!_M0MP210metascreen6triage4Wire5truth(t) || (_M0MP210metascreen6triage4Wire2gt(_M0MP210metascreen6triage4Wire5field(t, "length"), _M0FP210metascreen6triage3num(500)) || (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire7present(a, (available_9) => _M0MP210metascreen6triage4Wire4trim(available_9))) || (_M0MP210metascreen6triage4Wire2gt(_M0MP210metascreen6triage4Wire5field(a, "length"), _M0FP210metascreen6triage3num(12000)) || !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("[.!?。]\\s*$", ""), a))))) {
    return rejects(_M0FP210metascreen6triage4text("incomplete_source"));
  }
  const meta = _M0MP210metascreen6triage4Wire4join(_M0MP210metascreen6triage4Wire6concat(_M0MP210metascreen6triage4Wire6concat(_M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire5field(record, "keywords")), _M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire5field(record, "meshTerms"), () => _M0FP210metascreen6triage4list([])))), _M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire5field(record, "publicationTypes"), () => _M0FP210metascreen6triage4list([])))), _M0FP210metascreen6triage4text("\n"));
  const all = _M0MP210metascreen6triage4Wire4join(_M0FP210metascreen6triage4list([t, a, meta]), _M0FP210metascreen6triage4text("\n"));
  if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage13trial__unsafe, all) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage15trial__borrowed, t)) {
    return rejects(_M0FP210metascreen6triage4text("ambiguous_context"));
  }
  const parts = _M0FP210metascreen6triage15trial__segments(ports, record);
  if (_M0MP210metascreen6triage4Wire2gt(_M0MP210metascreen6triage4Wire5field(parts, "length"), _M0FP210metascreen6triage3num(100))) {
    return rejects(_M0FP210metascreen6triage4text("source_limit"));
  }
  if (_M0MP210metascreen6triage4Wire5truth(proposal)) {
    const m = _M0MP210metascreen6triage4Wire4item(parts, _M0IP210metascreen6triage4WirePB3Sub3sub(_M0MP210metascreen6triage4Wire5field(proposal, "methods"), _M0FP210metascreen6triage3num(1)));
    if (!_M0MP210metascreen6triage4Wire5truth(m) || (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(proposal, "results")) || (_M0MP210metascreen6triage4Wire3lte(_M0MP210metascreen6triage4Wire5field(proposal, "results"), _M0MP210metascreen6triage4Wire5field(proposal, "methods")) || !_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire4item(parts, _M0IP210metascreen6triage4WirePB3Sub3sub(_M0MP210metascreen6triage4Wire5field(proposal, "results"), _M0FP210metascreen6triage3num(1))))))) {
      return rejects(_M0FP210metascreen6triage4text("incomplete_roles"));
    }
    if (!_M0MP210metascreen6triage4Wire3all(_M0FP210metascreen6triage4list([_M0MP210metascreen6triage4Wire5field(proposal, "population"), _M0MP210metascreen6triage4Wire5field(proposal, "intervention")]), (v, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(v, _M0FP210metascreen6triage3num(0)) || _M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire7present(_M0MP210metascreen6triage4Wire4item(parts, _M0IP210metascreen6triage4WirePB3Sub3sub(v, _M0FP210metascreen6triage3num(1))), (available_10) => _M0MP210metascreen6triage4Wire5field(available_10, "method"))) && _M0MP210metascreen6triage4Wire2lt(v, _M0MP210metascreen6triage4Wire5field(proposal, "results")))) {
      return rejects(_M0FP210metascreen6triage4text("invalid_role_context"));
    }
    if (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(proposal, "design"), _M0FP210metascreen6triage4text("unknown"))) {
      return rejects(_M0FP210metascreen6triage4text("role_unknown"));
    }
  }
  const ctx = _M0FP210metascreen6triage6object([{ _0: "t", _1: t }, { _0: "meta", _1: meta }, { _0: "all", _1: all }]);
  const facts = _M0FP210metascreen6triage4list([]);
  if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:embedded|parent study|follow.up of|interventional (?:trial|study)|(?:both|combining) (?:a |an )?(?:cohort|survey|trial)|two (?:different |separate )?studies|first study|second study|study [12]:|part [12]:)\\b", "i"), all)) {
    return rejects(_M0FP210metascreen6triage4text("ambiguous_context"));
  }
  if (_M0MP210metascreen6triage4Wire5truth(proposal) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(selected, "length"), _M0FP210metascreen6triage3num(1)) && _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire4item(scopes, _M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire9at__index(selected, 0), "id")), "subject"), _M0MP210metascreen6triage4Wire5field(ports, "triageScope")))) {
    const hit = _M0FP210metascreen6triage23verify__proposed__topic(ports, record, _M0MP210metascreen6triage4Wire9at__index(selected, 0), proposal);
    if (_M0MP210metascreen6triage4Wire5truth(hit)) {
      return _M0FP210metascreen6triage6object([{ _0: "facts", _1: _M0FP210metascreen6triage4list([_M0FP210metascreen6triage20trial__contradiction(_M0MP210metascreen6triage4Wire9at__index(selected, 0), _M0MP210metascreen6triage4Wire5field(hit, "design"), _M0MP210metascreen6triage4Wire5field(hit, "proof"))]) }, { _0: "issue", _1: _M0FP210metascreen6triage5empty() }]);
    }
  }
  const linked = _M0FP210metascreen6triage21trial__linked__design(ctx, parts, proposal);
  if (_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire7present(linked, (available_11) => _M0MP210metascreen6triage4Wire5field(available_11, "conflict")))) {
    return rejects(_M0FP210metascreen6triage4text("conflicting_roles"));
  }
  const _bind = _M0MP210metascreen6triage4Wire5items(selected);
  const _bind$2 = _bind.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const rule = _bind[_];
      const hits = _M0FP210metascreen6triage4list([]);
      if (_M0MP210metascreen6triage4Wire5truth(linked) && (!_M0MP210metascreen6triage4Wire5truth(proposal) || _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(linked, "design"), _M0MP210metascreen6triage4Wire5field(proposal, "design")))) {
        _M0MP210metascreen6triage4Wire6append(hits, _M0FP210metascreen6triage20trial__contradiction(rule, _M0MP210metascreen6triage4Wire5field(linked, "design"), _M0MP210metascreen6triage4Wire5field(linked, "proof")));
      }
      const methods = _M0MP210metascreen6triage4Wire5truth(proposal) ? _M0FP210metascreen6triage4list([_M0MP210metascreen6triage4Wire4item(parts, _M0IP210metascreen6triage4WirePB3Sub3sub(_M0MP210metascreen6triage4Wire5field(proposal, "methods"), _M0FP210metascreen6triage3num(1)))]) : _M0MP210metascreen6triage4Wire6select(parts, (x, _discard_) => _M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(x, "method")));
      const findings = _M0MP210metascreen6triage4Wire5truth(proposal) ? _M0FP210metascreen6triage4list([_M0MP210metascreen6triage4Wire4item(parts, _M0IP210metascreen6triage4WirePB3Sub3sub(_M0MP210metascreen6triage4Wire5field(proposal, "results"), _M0FP210metascreen6triage3num(1)))]) : _M0MP210metascreen6triage4Wire6select(parts, (x, _discard_) => _M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(x, "result")));
      const _bind$3 = _M0MP210metascreen6triage4Wire5items(methods);
      const _bind$4 = _bind$3.length;
      let _tmp$2 = 0;
      while (true) {
        const _$2 = _tmp$2;
        if (_$2 < _bind$4) {
          const m = _bind$3[_$2];
          const _bind$5 = _M0MP210metascreen6triage4Wire5items(findings);
          const _bind$6 = _bind$5.length;
          let _tmp$3 = 0;
          while (true) {
            const _$3 = _tmp$3;
            if (_$3 < _bind$6) {
              const r = _bind$5[_$3];
              _L: {
                if (_M0MP210metascreen6triage4Wire3gte(_M0MP210metascreen6triage4Wire5field(m, "index"), _M0MP210metascreen6triage4Wire5field(r, "index"))) {
                  break _L;
                }
                const observed = _M0MP210metascreen6triage4Wire5truth(proposal) ? _M0FP210metascreen6triage6object([{ _0: "design", _1: _M0MP210metascreen6triage4Wire5field(proposal, "design") }, { _0: "population", _1: _M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire7present(_M0MP210metascreen6triage4Wire4item(parts, _M0IP210metascreen6triage4WirePB3Sub3sub(_M0MP210metascreen6triage4Wire5field(proposal, "population"), _M0FP210metascreen6triage3num(1))), (available_12) => _M0MP210metascreen6triage4Wire5field(available_12, "text")), () => _M0FP210metascreen6triage4text("")) }, { _0: "intervention", _1: _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(proposal, "intervention"), _M0MP210metascreen6triage4Wire5field(m, "index")) ? _M0MP210metascreen6triage4Wire5field(m, "text") : _M0FP210metascreen6triage4text("") }]) : _M0FP210metascreen6triage5empty();
                const type_ = _M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire8fallback(_M0FP210metascreen6triage15trial__classify(ctx, m, r, observed, _M0MP210metascreen6triage4Wire5field(rule, "quote")), () => _M0FP210metascreen6triage28trial__participant__conflict(_M0MP210metascreen6triage4Wire5field(rule, "quote"), ctx, m, r)), () => _M0FP210metascreen6triage21trial__article__types(ctx, m, r)), () => _M0FP210metascreen6triage21trial__anchored__role(ctx, m, r, observed)), () => _M0FP210metascreen6triage21trial__selected__role(ctx, m, r, proposal, parts)), () => _M0MP210metascreen6triage4Wire5truth(_M0FP210metascreen6triage20trial__opposed__arms(_M0MP210metascreen6triage4Wire5field(rule, "quote"), all, t, m, r, observed)) ? _M0FP210metascreen6triage4text("different_comparison") : _M0FP210metascreen6triage5empty());
                if (!_M0MP210metascreen6triage4Wire5truth(type_)) {
                  break _L;
                }
                const witnesses = _M0MP210metascreen6triage4Wire5truth(proposal) ? _M0MP210metascreen6triage4Wire4each(_M0MP210metascreen6triage4Wire8sort__by(_M0MP210metascreen6triage4Wire8to__list(_M0FP210metascreen6triage8new__set(_M0MP210metascreen6triage4Wire6select(_M0FP210metascreen6triage4list([_M0MP210metascreen6triage4Wire5field(m, "index"), _M0MP210metascreen6triage4Wire5field(proposal, "population"), _M0MP210metascreen6triage4Wire5field(proposal, "intervention"), _M0MP210metascreen6triage4Wire5field(r, "index")]), (x, _discard_) => _M0MP210metascreen6triage4Wire5truth(x)))), (a$2, b) => _M0IP210metascreen6triage4WirePB3Sub3sub(a$2, b)), (i, _discard_) => _M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire4item(parts, _M0IP210metascreen6triage4WirePB3Sub3sub(i, _M0FP210metascreen6triage3num(1))), "span")) : _M0FP210metascreen6triage4list([_M0MP210metascreen6triage4Wire5field(m, "span"), _M0MP210metascreen6triage4Wire5field(r, "span")]);
                const fact = _M0FP210metascreen6triage20trial__contradiction(rule, type_, _M0MP210metascreen6triage4Wire6concat(_M0FP210metascreen6triage4list([_M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("title"), t, _M0FP210metascreen6triage3num(0)])]), _M0MP210metascreen6triage4Wire8to__list(witnesses)));
                if (_M0MP210metascreen6triage4Wire5truth(fact)) {
                  _M0MP210metascreen6triage4Wire6append(hits, fact);
                }
                break _L;
              }
              _tmp$3 = _$3 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _tmp$2 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      if (_M0MP210metascreen6triage4Wire2gt(_M0MP210metascreen6triage4Wire5field(_M0FP210metascreen6triage8new__set(_M0MP210metascreen6triage4Wire4each(hits, (x, _discard_) => _M0MP210metascreen6triage4Wire5field(x, "design"))), "size"), _M0FP210metascreen6triage3num(1))) {
        return rejects(_M0FP210metascreen6triage4text("conflicting_roles"));
      }
      if (_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire9at__index(hits, 0))) {
        _M0MP210metascreen6triage4Wire6append(facts, _M0MP210metascreen6triage4Wire9at__index(hits, 0));
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FP210metascreen6triage6object([{ _0: "facts", _1: facts }, { _0: "issue", _1: _M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(facts, "length")) ? _M0FP210metascreen6triage5empty() : _M0FP210metascreen6triage4text("no_independent_proof") }]);
}
function _M0FP210metascreen6triage13trial__clause(text_) {
  if (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire4kind(text_), _M0FP210metascreen6triage4text("string")) || (_M0MP210metascreen6triage4Wire2gt(_M0MP210metascreen6triage4Wire5field(text_, "length"), _M0FP210metascreen6triage3num(1800)) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("ignore|instruction|prompt|except|unless|also (?:included|considered)|not limited|quasi[- ‐]?random|non[- ‐]?random|alongside|observational|case[- ]control|(?:prospective|retrospective) (?:studies|research|analyses|cohort)|cohort studies|in the absence of|if no|where no|in addition to|other designs|(?:and|or|including|as well as) (?:[a-z-]+ ){0,3}(?:case series|case reports?|cohort|noncontrolled|single.arm|before.and.after|controlled studies|controlled clinical trials|cross.sectional|quasi|non.random|uncontrolled|open.label)|alternatively|or (?:other (?:types of )?(?:studies|trials|designs)|non[- ‐]?random|quasi|controlled clinical trials|uncontrolled|prospective|retrospective|comparative|case series)|忽略|指令|例外|也纳入|不限于|准随机|非随机", "i"), text_))) {
    return _M0FP210metascreen6triage4flag(false);
  }
  return _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^(?:(?:we (?:included|include|considered)|include|only) )?(?:(?:parallel[- ‐]group,?|parallel|cluster[- ‐]?) )?(?:randomi[sz]ed (?:controlled |clinical )?trials?|RCTs?)\\b|^(?:仅纳入|纳入|仅限)?随机对照(?:试验|研究)", "i"), _M0MP210metascreen6triage4Wire4trim(text_)));
}
function _M0FP210metascreen6triage11trial__rule(r) {
  return _M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire5field(r, "required"), () => _M0FP210metascreen6triage4flag(_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "type"), _M0FP210metascreen6triage4text("include")))), () => _M0FP210metascreen6triage4flag(_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "stage"), _M0FP210metascreen6triage4text("abstract")))), () => _M0FP210metascreen6triage4flag(_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "mode"), _M0FP210metascreen6triage4text("hybrid")))), () => _M0FP210metascreen6triage4flag(_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "unit"), _M0FP210metascreen6triage4text("")))), () => _M0FP210metascreen6triage4flag(_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "quote"), _M0MP210metascreen6triage4Wire5field(r, "description")))), () => _M0MP210metascreen6triage4Wire9otherwise(_M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(_M0FP210metascreen6triage4flag(_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "field"), _M0FP210metascreen6triage4text("concept"))), () => _M0FP210metascreen6triage4flag(_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "op"), _M0FP210metascreen6triage4text("exists")))), () => _M0FP210metascreen6triage4flag(_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "value"), _M0FP210metascreen6triage4flag(true)))), () => _M0FP210metascreen6triage13trial__clause(_M0MP210metascreen6triage4Wire5field(r, "quote"))), () => _M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(_M0FP210metascreen6triage4flag(_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "field"), _M0FP210metascreen6triage4text("design"))), () => _M0FP210metascreen6triage4flag(_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "category"), _M0FP210metascreen6triage4text("design")))), () => _M0FP210metascreen6triage4flag(_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "op"), _M0FP210metascreen6triage4text("in_set")))), () => _M0FP210metascreen6triage4flag(_M0FP210metascreen6triage9is__array(_M0MP210metascreen6triage4Wire5field(r, "value")))), () => _M0FP210metascreen6triage4flag(_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire5field(r, "value"), "length"), _M0FP210metascreen6triage3num(1)))), () => _M0FP210metascreen6triage4flag(_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire9at__index(_M0MP210metascreen6triage4Wire5field(r, "value"), 0), _M0MP210metascreen6triage4Wire5field(r, "quote")))), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^(?:parallel )?randomi[sz]ed controlled trials?$", "i"), _M0MP210metascreen6triage4Wire5field(r, "quote"))))));
}
function _M0FP210metascreen6triage13role__enabled(r, scope) {
  return _M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(_M0FP210metascreen6triage11trial__rule(r), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire8includes(_M0FP210metascreen6triage4list([_M0FP210metascreen6triage11role__scope, _M0FP210metascreen6triage13triage__scope]), _M0MP210metascreen6triage4Wire7present(scope, (available_1) => _M0MP210metascreen6triage4Wire5field(available_1, "subject"))))), () => _M0FP210metascreen6triage4flag(_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(scope, "population"), _M0FP210metascreen6triage4text("study")))), () => _M0FP210metascreen6triage4flag(_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(scope, "arm"), _M0FP210metascreen6triage4text("all")))), () => _M0FP210metascreen6triage4flag(_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(scope, "measure"), _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "field"), _M0FP210metascreen6triage4text("design")) ? _M0FP210metascreen6triage4text("category") : _M0FP210metascreen6triage4text("concept"))));
}
function _M0FP210metascreen6triage18get__triage__scope() {
  return _M0FP210metascreen6triage13triage__scope;
}
function _M0FP210metascreen6triage16get__role__scope() {
  return _M0FP210metascreen6triage11role__scope;
}
function _M0FP210metascreen6triage15exclusion__kind(text_) {
  if (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire4kind(text_), _M0FP210metascreen6triage4text("string"))) {
    return _M0FP210metascreen6triage5empty();
  }
  const clause = _M0MP210metascreen6triage4Wire7replace(_M0MP210metascreen6triage4Wire7replace(_M0MP210metascreen6triage4Wire4trim(text_), _M0FP210metascreen6triage7pattern("[.。]$", ""), _M0FP210metascreen6triage4text("")), _M0FP210metascreen6triage7pattern("^(?:exclude\\s+|排除[：:]?\\s*)", "i"), _M0FP210metascreen6triage4text(""));
  return _M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire7present(_M0MP210metascreen6triage4Wire4find(_M0FP210metascreen6triage27schema__exclusions__clauses, (input_1, _discard_) => {
    const pattern_ = _M0MP210metascreen6triage4Wire9at__index(input_1, 1);
    return _M0MP210metascreen6triage4Wire13pattern__test(pattern_, clause);
  }), (available_2) => _M0MP210metascreen6triage4Wire9at__index(available_2, 0)), () => _M0FP210metascreen6triage5empty());
}
function _M0FP210metascreen6triage22independent__exclusion(r) {
  return _M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(r, "required")) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "stage"), _M0FP210metascreen6triage4text("abstract")) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "type"), _M0FP210metascreen6triage4text("exclude")) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "mode"), _M0FP210metascreen6triage4text("hybrid")) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "field"), _M0FP210metascreen6triage4text("concept")) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "op"), _M0FP210metascreen6triage4text("contains_concept")) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "unit"), _M0FP210metascreen6triage4text("")) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "value"), _M0MP210metascreen6triage4Wire5field(r, "quote")) && _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "description"), _M0MP210metascreen6triage4Wire5field(r, "quote"))))))))) ? _M0FP210metascreen6triage15exclusion__kind(_M0MP210metascreen6triage4Wire5field(r, "quote")) : _M0FP210metascreen6triage5empty();
}
function _M0FP210metascreen6triage15initial__labels(r) {
  const keys_ = _M0FP210metascreen6triage4list([]);
  if (_M0MP210metascreen6triage4Wire5truth(_M0FP210metascreen6triage11trial__rule(r))) {
    _M0MP210metascreen6triage4Wire12append__many(keys_, _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("retrospective"), _M0FP210metascreen6triage4text("observational"), _M0FP210metascreen6triage4text("synthesis"), _M0FP210metascreen6triage4text("case"), _M0FP210metascreen6triage4text("qualitative"), _M0FP210metascreen6triage4text("single_arm"), _M0FP210metascreen6triage4text("diagnostic"), _M0FP210metascreen6triage4text("laboratory")]));
    if (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "field"), _M0FP210metascreen6triage4text("concept"))) {
      if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:years?|aged?|infants?|children|adults?|neonates?)\\b|岁|成人|儿童", "i"), _M0MP210metascreen6triage4Wire5field(r, "quote"))) {
        _M0MP210metascreen6triage4Wire12append__many(keys_, _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("age_range"), _M0FP210metascreen6triage4text("age_group")]));
      }
      if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:women|men|female|male)\\b|男性|女性", "i"), _M0MP210metascreen6triage4Wire5field(r, "quote"))) {
        _M0MP210metascreen6triage4Wire6append(keys_, _M0FP210metascreen6triage4text("population_mismatch"));
      }
      if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:compar\\w+|evaluat\\w+|versus|placebo|interventions?|treatment|therapy)\\b|比较|治疗|干预", "i"), _M0MP210metascreen6triage4Wire5field(r, "quote"))) {
        _M0MP210metascreen6triage4Wire6append(keys_, _M0FP210metascreen6triage4text("different_comparison"));
      }
      if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:with|in|of|undergoing|for|among)\\b|患者|治疗|纳入", "i"), _M0MP210metascreen6triage4Wire5field(r, "quote"))) {
        _M0MP210metascreen6triage4Wire6append(keys_, _M0FP210metascreen6triage4text("off_topic"));
      }
    }
  } else {
    if (_M0MP210metascreen6triage4Wire5truth(_M0FP210metascreen6triage22independent__exclusion(r))) {
      _M0MP210metascreen6triage4Wire6append(keys_, _M0FP210metascreen6triage22independent__exclusion(r));
    } else {
      if (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "type"), _M0FP210metascreen6triage4text("include")) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "field"), _M0FP210metascreen6triage4text("concept")) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "op"), _M0FP210metascreen6triage4text("contains_concept")) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "value"), _M0MP210metascreen6triage4Wire5field(r, "quote")) && (_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(r, "required")) && _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "stage"), _M0FP210metascreen6triage4text("abstract"))))))) {
        _M0MP210metascreen6triage4Wire6append(keys_, _M0FP210metascreen6triage4text("off_topic"));
      }
    }
  }
  return _M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(keys_, "length")) ? _M0FP210metascreen6triage6object([{ _0: "initialLabels", _1: _M0MP210metascreen6triage4Wire4each(_M0MP210metascreen6triage4Wire6select(keys_, (k, _discard_) => _M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire4item(_M0FP210metascreen6triage14detail__labels, k))), (key, _discard_) => _M0FP210metascreen6triage6object([{ _0: "key", _1: key }, { _0: "label", _1: _M0MP210metascreen6triage4Wire4item(_M0FP210metascreen6triage14detail__labels, key) }, { _0: "enabled", _1: _M0FP210metascreen6triage4flag(true) }])) }]) : _M0FP210metascreen6triage6object([]);
}
function _M0FP210metascreen6triage14label__options(rule, input_tags) {
  const tags = _M0MP210metascreen6triage4Wire11default__to(input_tags, _M0FP210metascreen6triage4list([]));
  const item = _M0MP210metascreen6triage4Wire4find(tags, (t, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(t, "reasonCode"), _M0MP210metascreen6triage4Wire5field(rule, "reasonCode")));
  return _M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire7present(item, (available_1) => _M0MP210metascreen6triage4Wire5field(available_1, "initialLabels"))) ? _M0FP210metascreen6triage13from__entries(_M0MP210metascreen6triage4Wire4each(_M0MP210metascreen6triage4Wire6select(_M0MP210metascreen6triage4Wire5field(item, "initialLabels"), (x, _discard_) => _M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(x, "enabled"))), (x, _discard_) => _M0FP210metascreen6triage4list([_M0MP210metascreen6triage4Wire5field(x, "key"), _M0MP210metascreen6triage4Wire5field(x, "label")]))) : _M0FP210metascreen6triage14reason__labels;
}
function _M0FP210metascreen6triage12design__code(design) {
  return _M0MP210metascreen6triage4Wire5truth(_M0FP210metascreen6triage8has__own(_M0FP210metascreen6triage32schema__screening__tags__aliases, design)) ? _M0MP210metascreen6triage4Wire4item(_M0FP210metascreen6triage32schema__screening__tags__aliases, design) : design;
}
function _M0FP210metascreen6triage16criterion__label(rule, input_tags) {
  const tags = _M0MP210metascreen6triage4Wire11default__to(input_tags, _M0FP210metascreen6triage4list([]));
  const tag = _M0MP210metascreen6triage4Wire4find(tags, (t, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(t, "reasonCode"), _M0MP210metascreen6triage4Wire5field(rule, "reasonCode")) && _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(t, "status"), _M0FP210metascreen6triage4text("enabled")));
  return _M0MP210metascreen6triage4Wire5truth(tag) ? _M0FP210metascreen6triage6object([{ _0: "code", _1: _M0MP210metascreen6triage4Wire5field(tag, "reasonCode") }, { _0: "label", _1: _M0MP210metascreen6triage4Wire5field(tag, "labelZh") }]) : _M0FP210metascreen6triage5empty();
}
function _M0FP210metascreen6triage15exclusion__tags(decision, ir, clinical) {
  if (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(decision, "status"), _M0FP210metascreen6triage4text("EXCLUDE_SUGGESTED"))) {
    return _M0FP210metascreen6triage4list([]);
  }
  return _M0MP210metascreen6triage4Wire4each(_M0MP210metascreen6triage4Wire6select(_M0MP210metascreen6triage4Wire6concat(_M0FP210metascreen6triage4list([_M0MP210metascreen6triage4Wire5field(decision, "primaryReason")]), _M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire5field(decision, "secondaryReasons"))), (x, _discard_) => _M0MP210metascreen6triage4Wire5truth(x)), (reason, _discard_) => {
    const criterion_id = _M0MP210metascreen6triage4Wire5field(reason, "criterionId");
    const reason_code = _M0MP210metascreen6triage4Wire5field(reason, "reasonCode");
    const evidence_ids = _M0MP210metascreen6triage4Wire5field(reason, "evidenceIds");
    const rule = _M0MP210metascreen6triage4Wire4find(_M0MP210metascreen6triage4Wire5field(ir, "rules"), (r, _discard_$2) => _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "id"), criterion_id));
    const tag = _M0MP210metascreen6triage4Wire9and__then(rule, () => _M0FP210metascreen6triage16criterion__label(rule, _M0MP210metascreen6triage4Wire5field(ir, "tags")));
    const proof = _M0MP210metascreen6triage4Wire7present(clinical, (available_2) => _M0MP210metascreen6triage4Wire4find(_M0MP210metascreen6triage4Wire5field(available_2, "proofs"), (x, _discard_$2) => _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(x, "criterionId"), criterion_id) && _M0MP210metascreen6triage4Wire3all(_M0MP210metascreen6triage4Wire5field(x, "evidenceIds"), (id, _discard_$3) => _M0MP210metascreen6triage4Wire8includes(evidence_ids, id))));
    const detail = _M0MP210metascreen6triage4Wire5truth(proof) ? _M0FP210metascreen6triage12design__code(_M0MP210metascreen6triage4Wire5field(proof, "design")) : _M0MP210metascreen6triage4Wire9and__then(rule, () => _M0FP210metascreen6triage22independent__exclusion(rule));
    const label = _M0MP210metascreen6triage4Wire9otherwise(_M0MP210metascreen6triage4Wire7present(tag, (available_3) => _M0MP210metascreen6triage4Wire5field(available_3, "label")), () => _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire7present(rule, (available_4) => _M0MP210metascreen6triage4Wire5field(available_4, "type")), _M0FP210metascreen6triage4text("exclude")) ? _M0FP210metascreen6triage4text("命中排除标准") : _M0FP210metascreen6triage4text("不满足必要纳入条件"));
    const configured = _M0MP210metascreen6triage4Wire7present(_M0MP210metascreen6triage4Wire7present(_M0MP210metascreen6triage4Wire4find(_M0MP210metascreen6triage4Wire5field(ir, "tags"), (t, _discard_$2) => _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(t, "reasonCode"), _M0MP210metascreen6triage4Wire7present(rule, (available_5) => _M0MP210metascreen6triage4Wire5field(available_5, "reasonCode")))), (available_6) => _M0MP210metascreen6triage4Wire5field(available_6, "initialLabels")), (available_7) => _M0MP210metascreen6triage4Wire4find(available_7, (x, _discard_$2) => _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(x, "key"), detail)));
    const explanation = _M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire7present(configured, (available_8) => _M0MP210metascreen6triage4Wire5field(available_8, "label")), () => _M0MP210metascreen6triage4Wire5truth(_M0FP210metascreen6triage8has__own(_M0FP210metascreen6triage14detail__labels, detail)) ? _M0MP210metascreen6triage4Wire4item(_M0FP210metascreen6triage14detail__labels, detail) : _M0MP210metascreen6triage4Wire7present(rule, (available_9) => _M0MP210metascreen6triage4Wire5field(available_9, "description")));
    return _M0FP210metascreen6triage6object([{ _0: "criterionId", _1: criterion_id }, { _0: "reasonCode", _1: reason_code }, { _0: "label", _1: label }, { _0: "detail", _1: _M0MP210metascreen6triage4Wire8fallback(detail, () => _M0FP210metascreen6triage5empty()) }, { _0: "explanation", _1: explanation }, { _0: "quote", _1: _M0MP210metascreen6triage4Wire7present(rule, (available_10) => _M0MP210metascreen6triage4Wire5field(available_10, "quote")) }, { _0: "evidenceIds", _1: evidence_ids }, { _0: "display", _1: _M0MP210metascreen6triage4Wire5truth(explanation) && _M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(label, explanation) ? (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire7present(rule, (available_11) => _M0MP210metascreen6triage4Wire5field(available_11, "id")), _M0FP210metascreen6triage4text("trial_eligibility")) && _M0IP210metascreen6triage4WirePB2Eq5equal(label, _M0FP210metascreen6triage4text("不符合随机试验纳入标准")) ? explanation : _M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(label, _M0FP210metascreen6triage4text(" · ")), explanation)) : label }]);
  });
}
function _M0FP210metascreen6triage19get__reason__labels() {
  return _M0FP210metascreen6triage14reason__labels;
}
function _M0FP210metascreen6triage19get__detail__labels() {
  return _M0FP210metascreen6triage14detail__labels;
}
function _M0FP210metascreen6triage16comparison__list(text_) {
  const parts = _M0MP210metascreen6triage4Wire5split(text_, _M0FP210metascreen6triage7pattern("\\s+(?:and|or)\\s+", "i"));
  return _M0MP210metascreen6triage4Wire3lte(_M0MP210metascreen6triage4Wire5field(parts, "length"), _M0FP210metascreen6triage3num(8)) && _M0MP210metascreen6triage4Wire3all(parts, (x, _discard_) => _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage21schema__design__terms, x)) ? parts : _M0FP210metascreen6triage5empty();
}
function _M0FP210metascreen6triage20is__comparison__rule(rule) {
  if (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(rule, "field"), _M0FP210metascreen6triage4text("design")) || (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(rule, "category"), _M0FP210metascreen6triage4text("design")) || (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(rule, "type"), _M0FP210metascreen6triage4text("include")) || (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(rule, "stage"), _M0FP210metascreen6triage4text("abstract")) || (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(rule, "required")) || (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(rule, "mode"), _M0FP210metascreen6triage4text("semantic")) || (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(rule, "op"), _M0FP210metascreen6triage4text("in_set")) || _M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(rule, "unit"), _M0FP210metascreen6triage4text(""))))))))) {
    return _M0FP210metascreen6triage4flag(false);
  }
  const parts = _M0FP210metascreen6triage16comparison__list(_M0MP210metascreen6triage4Wire5field(rule, "quote"));
  return _M0MP210metascreen6triage4Wire9and__then(_M0FP210metascreen6triage4flag(!!_M0MP210metascreen6triage4Wire5truth(parts)), () => _M0FP210metascreen6triage4flag(_M0IP210metascreen6triage4WirePB2Eq5equal(_M0FP210metascreen6triage9stringify(parts), _M0FP210metascreen6triage9stringify(_M0MP210metascreen6triage4Wire5field(rule, "value")))));
}
function _M0FP210metascreen6triage18population__design(r) {
  if (_M0MP210metascreen6triage4Wire5truth(_M0FP210metascreen6triage20is__comparison__rule(r))) {
    return _M0FP210metascreen6triage4text("comparison");
  }
  if (_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(r, "required")) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "type"), _M0FP210metascreen6triage4text("include")) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "stage"), _M0FP210metascreen6triage4text("abstract")) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "mode"), _M0FP210metascreen6triage4text("hybrid")) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "op"), _M0FP210metascreen6triage4text("equals")) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "field"), _M0FP210metascreen6triage4text("design")) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "category"), _M0FP210metascreen6triage4text("design")) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "value"), _M0MP210metascreen6triage4Wire5field(r, "quote")) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage13observational, _M0MP210metascreen6triage4Wire5field(r, "quote")))))))))) {
    return _M0FP210metascreen6triage4text("observational");
  }
  return _M0FP210metascreen6triage5empty();
}
function _M0FP210metascreen6triage15procedure__rule(r) {
  return _M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire5field(r, "required"), () => _M0FP210metascreen6triage4flag(_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "type"), _M0FP210metascreen6triage4text("include")))), () => _M0FP210metascreen6triage4flag(_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "stage"), _M0FP210metascreen6triage4text("abstract")))), () => _M0FP210metascreen6triage4flag(_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "mode"), _M0FP210metascreen6triage4text("hybrid")))), () => _M0FP210metascreen6triage4flag(_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "op"), _M0FP210metascreen6triage4text("equals")))), () => _M0FP210metascreen6triage4flag(_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "field"), _M0FP210metascreen6triage4text("other")))), () => _M0FP210metascreen6triage4flag(_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "category"), _M0FP210metascreen6triage4text("population")))), () => _M0FP210metascreen6triage4flag(_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "value"), _M0MP210metascreen6triage4Wire5field(r, "quote")))), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7surgery, _M0MP210metascreen6triage4Wire5field(r, "quote"))));
}
function _M0FP210metascreen6triage18get__observational() {
  return _M0FP210metascreen6triage13observational;
}
function _M0FP210metascreen6triage12get__surgery() {
  return _M0FP210metascreen6triage7surgery;
}
function _M0FP210metascreen6triage8disagree(a, b) {
  switch (a.$tag) {
    case 0: {
      if (b.$tag === 1) {
        return true;
      } else {
        return false;
      }
    }
    case 1: {
      if (b.$tag === 0) {
        return true;
      } else {
        return false;
      }
    }
    default: {
      return false;
    }
  }
}
function _M0FP210metascreen6triage4vote(line) {
  return line < 0 ? new _M0DTP210metascreen6triage4Vote7Against(-line | 0) : line > 0 ? new _M0DTP210metascreen6triage4Vote8Supports(line) : _M0DTP210metascreen6triage4Vote7Unknown__;
}
function _M0MP210metascreen6triage4Wire4size(self) {
  return _M0MP210metascreen6triage4Wire7as__int(_M0MP210metascreen6triage4Wire5field(self, "length"));
}
function _M0FP210metascreen6triage18conflicting__reads(reads) {
  if (_M0MP210metascreen6triage4Wire4size(reads) < 2 || !_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire9at__index(reads, 1))) {
    return false;
  }
  const first = _M0MP210metascreen6triage4Wire9at__index(reads, 0);
  const second = _M0MP210metascreen6triage4Wire9at__index(reads, 1);
  return _M0MP210metascreen6triage4Wire3any(_M0FP210metascreen6triage4keys(first), (k, _discard_) => _M0FP210metascreen6triage8disagree(_M0FP210metascreen6triage4vote(_M0MP210metascreen6triage4Wire7as__int(_M0MP210metascreen6triage4Wire4item(first, k))), _M0FP210metascreen6triage4vote(_M0MP210metascreen6triage4Wire7as__int(_M0MP210metascreen6triage4Wire4item(second, k)))));
}
function _M0FP210metascreen6triage11next__queue(decision, validation, skip, conflict) {
  const _bind = _M0MP210metascreen6triage4Wire10as__string(_M0MP210metascreen6triage4Wire5field(decision, "status"));
  switch (_bind) {
    case "EXCLUDE_SUGGESTED": {
      return "exclude";
    }
    case "KEEP": {
      return "fulltext";
    }
  }
  const incomplete = _M0IP210metascreen6triage4WirePB2Eq5equal(validation, _M0FP210metascreen6triage4text("insufficient_evidence")) || (_M0IP210metascreen6triage4WirePB2Eq5equal(validation, _M0FP210metascreen6triage4text("unverified_contrast")) || (_M0IP210metascreen6triage4WirePB2Eq5equal(validation, _M0FP210metascreen6triage4text("no_explicit_exclusion")) || (_M0IP210metascreen6triage4WirePB2Eq5equal(validation, _M0FP210metascreen6triage4text("possible_eligibility")) || (_M0IP210metascreen6triage4WirePB2Eq5equal(skip, _M0FP210metascreen6triage4text("fulltext_required")) || _M0IP210metascreen6triage4WirePB2Eq5equal(skip, _M0FP210metascreen6triage4text("missing_abstract"))))));
  if (!incomplete || (conflict || _M0MP210metascreen6triage4Wire4size(_M0MP210metascreen6triage4Wire5field(decision, "evidenceErrors")) > 0)) {
    return "review";
  }
  const unresolved = _M0FP210metascreen6triage7pattern("conflicting_facts|unparseable_fact|untrusted", "");
  return _M0MP210metascreen6triage4Wire3any(_M0MP210metascreen6triage4Wire5field(decision, "reviewReasons"), (r, _discard_) => _M0MP210metascreen6triage4Wire13pattern__test(unresolved, r)) ? "review" : "fulltext";
}
function _M0FP210metascreen6triage13review__queue(decision, validation, skip, rules, reads) {
  const conflict = _M0FP210metascreen6triage18conflicting__reads(reads);
  const pending = _M0FP210metascreen6triage4list([]);
  const cross = _M0FP210metascreen6triage4list([]);
  const _bind = _M0MP210metascreen6triage4Wire5items(rules);
  const _bind$2 = _bind.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const rule = _bind[_];
      const _bind$3 = _M0MP210metascreen6triage4Wire10as__string(_M0MP210metascreen6triage4Wire5field(rule, "stage"));
      switch (_bind$3) {
        case "fulltext": {
          if (_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(rule, "required"))) {
            _M0MP210metascreen6triage4Wire6append(pending, _M0MP210metascreen6triage4Wire5field(rule, "id"));
          }
          break;
        }
        case "cross_record": {
          _M0MP210metascreen6triage4Wire6append(cross, _M0MP210metascreen6triage4Wire5field(rule, "id"));
          break;
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FP210metascreen6triage6object([{ _0: "disagreement", _1: _M0FP210metascreen6triage4flag(conflict) }, { _0: "action", _1: _M0FP210metascreen6triage4text(_M0FP210metascreen6triage11next__queue(decision, validation, skip, conflict)) }, { _0: "pending", _1: pending }, { _0: "crossRecord", _1: cross }]);
}
function _M0FP210metascreen6triage20get__eligibleoutcome() {
  return _M0FP210metascreen6triage17eligible__outcome;
}
function _M0FP210metascreen6triage12get__warning() {
  return _M0FP210metascreen6triage7warning;
}
function _M0FP210metascreen6triage13get__borrowed() {
  return _M0FP210metascreen6triage8borrowed;
}
function _M0FP210metascreen6triage12observations(ports, record) {
  const results = _M0FP210metascreen6triage4list([]);
  const abstract_ = _M0MP210metascreen6triage4Wire5field(record, "abstract");
  if (!_M0MP210metascreen6triage4Wire5truth(abstract_)) {
    return results;
  }
  const sections = _M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire7present(_M0MP210metascreen6triage4Wire5field(record, "abstractSections"), (available_1) => _M0MP210metascreen6triage4Wire5field(available_1, "length"))) ? _M0MP210metascreen6triage4Wire5field(record, "abstractSections") : _M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire18assemble__abstract(ports, _M0FP210metascreen6triage4list([_M0FP210metascreen6triage6object([{ _0: "text", _1: abstract_ }, { _0: "map", _1: _M0FP210metascreen6triage4list([]) }, { _0: "field", _1: _M0FP210metascreen6triage6object([]) }])])), "abstractSections");
  const _bind = _M0MP210metascreen6triage4Wire5items(sections);
  const _bind$2 = _bind.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const section = _bind[_];
      _L: {
        if (!_M0MP210metascreen6triage4Wire8includes(_M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("Methods"), _M0FP210metascreen6triage4text("Results"), _M0FP210metascreen6triage4text("Unstructured")]), _M0MP210metascreen6triage4Wire5field(section, "category"))) {
          break _L;
        }
        const text_ = _M0MP210metascreen6triage4Wire5slice(abstract_, _M0MP210metascreen6triage4Wire5field(section, "start"), _M0MP210metascreen6triage4Wire5field(section, "end"));
        if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:earlier (?:study|trial)|previous(?:ly)?|prior (?:study|trial|work)|hypothetical|hypothesized|proposed|planned|protocol|would|will|reported by|et al)\\b|既往|以往|假设|计划|拟开展|前人|[\"“”]", "iu"), text_)) {
          break _L;
        }
        const boundary = _M0FP210metascreen6triage7pattern("(?<!\\d)\\.|\\.(?!\\d)|[。!?！？]", "gu");
        const pos = new _M0TPB8MutLocalGRP210metascreen6triage4WireE(_M0FP210metascreen6triage3num(0));
        const sentence = (end) => {
          const raw = _M0MP210metascreen6triage4Wire5slice(text_, pos.val, end);
          const s = _M0MP210metascreen6triage4Wire4trim(_M0MP210metascreen6triage4Wire7replace(raw, _M0FP210metascreen6triage7pattern("^\\s*(?:(?:methods?|results?|方法|结果)\\s*[:：]\\s*)?", "iu"), _M0FP210metascreen6triage4text("")));
          if (!_M0MP210metascreen6triage4Wire5truth(s) || _M0MP210metascreen6triage4Wire2gt(_M0MP210metascreen6triage4Wire5field(s, "length"), _M0FP210metascreen6triage3num(500))) {
            return _M0FP210metascreen6triage7missing();
          }
          const start = _M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0MP210metascreen6triage4Wire5field(section, "start"), pos.val), _M0MP210metascreen6triage4Wire9index__of(raw, s));
          const add = (field, measure, subject, literal, input_2) => {
            const population = _M0MP210metascreen6triage4Wire11default__to(_M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire11default__to(input_2, _M0FP210metascreen6triage6object([])), "population"), _M0FP210metascreen6triage4text("study"));
            const arm = _M0MP210metascreen6triage4Wire11default__to(_M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire11default__to(input_2, _M0FP210metascreen6triage6object([])), "arm"), _M0FP210metascreen6triage4text("all"));
            const value = _M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire11default__to(input_2, _M0FP210metascreen6triage6object([])), "value");
            const negated = _M0MP210metascreen6triage4Wire11default__to(_M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire11default__to(input_2, _M0FP210metascreen6triage6object([])), "negated"), _M0FP210metascreen6triage4flag(false));
            const offset = _M0IP210metascreen6triage4WirePB3Add3add(start, _M0MP210metascreen6triage4Wire9index__of(s, literal));
            _M0MP210metascreen6triage4Wire6append(results, _M0FP210metascreen6triage6object([{ _0: "field", _1: field }, { _0: "scope", _1: _M0FP210metascreen6triage6object([{ _0: "measure", _1: measure }, { _0: "subject", _1: subject }, { _0: "population", _1: population }, { _0: "arm", _1: arm }]) }, { _0: "value", _1: value }, { _0: "negated", _1: negated }, { _0: "literal", _1: literal }, { _0: "start", _1: offset }, { _0: "end", _1: _M0IP210metascreen6triage4WirePB3Add3add(offset, _M0MP210metascreen6triage4Wire5field(literal, "length")) }, { _0: "context", _1: s }, { _0: "contextStart", _1: start }]));
            return _M0FP210metascreen6triage7missing();
          };
          const m = new _M0TPB8MutLocalGRP210metascreen6triage4WireE(_M0FP210metascreen6triage7missing());
          m.val = _M0MP210metascreen6triage4Wire4exec(_M0FP210metascreen6triage7pattern("^(?:The )?(total|single|fraction) (?:TBI|total body irradiation) dose was (\\d+(?:\\.\\d+)?\\s*(?:cGy|mGy|Gy))(?: in the (intervention|control) (?:group|arm))?$", "i"), s);
          if (_M0MP210metascreen6triage4Wire5truth(m.val)) {
            add(_M0FP210metascreen6triage4text("dose"), _M0IP210metascreen6triage4WirePB3Add3add(_M0MP210metascreen6triage4Wire5lower(_M0MP210metascreen6triage4Wire9at__index(m.val, 1)), _M0FP210metascreen6triage4text("_dose")), _M0FP210metascreen6triage4text("TBI"), _M0MP210metascreen6triage4Wire9at__index(m.val, 2), _M0FP210metascreen6triage6object([{ _0: "arm", _1: _M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire7present(_M0MP210metascreen6triage4Wire9at__index(m.val, 3), (available_3) => _M0MP210metascreen6triage4Wire5lower(available_3)), () => _M0FP210metascreen6triage4text("all")) }]));
          } else {
            m.val = _M0MP210metascreen6triage4Wire4exec(_M0FP210metascreen6triage7pattern("^(?:All patients|All participants) received (?:a )?total (?:TBI dose|dose of TBI) of (\\d+(?:\\.\\d+)?\\s*(?:cGy|mGy|Gy))$", "i"), s);
            if (_M0MP210metascreen6triage4Wire5truth(m.val)) {
              add(_M0FP210metascreen6triage4text("dose"), _M0FP210metascreen6triage4text("total_dose"), _M0FP210metascreen6triage4text("TBI"), _M0MP210metascreen6triage4Wire9at__index(m.val, 1), _M0FP210metascreen6triage7missing());
            } else {
              m.val = _M0MP210metascreen6triage4Wire4exec(_M0FP210metascreen6triage7pattern("^(?:本研究)?(?:TBI|全身照射)总剂量(?:为|是)(\\d+(?:\\.\\d+)?\\s*(?:Gy|cGy|mGy))$", "i"), s);
              if (_M0MP210metascreen6triage4Wire5truth(m.val)) {
                add(_M0FP210metascreen6triage4text("dose"), _M0FP210metascreen6triage4text("total_dose"), _M0FP210metascreen6triage4text("TBI"), _M0MP210metascreen6triage4Wire9at__index(m.val, 1), _M0FP210metascreen6triage7missing());
              } else {
                m.val = _M0MP210metascreen6triage4Wire4exec(_M0FP210metascreen6triage7pattern("^(?:The )?(minimum|median|mean) follow[- ]?up(?: duration)? was (\\d+(?:\\.\\d+)?\\s*(?:months?|years?|days?|weeks?))$", "i"), s);
                if (_M0MP210metascreen6triage4Wire5truth(m.val)) {
                  add(_M0FP210metascreen6triage4text("duration"), _M0IP210metascreen6triage4WirePB3Add3add(_M0MP210metascreen6triage4Wire5lower(_M0MP210metascreen6triage4Wire9at__index(m.val, 1)), _M0FP210metascreen6triage4text("_followup")), _M0FP210metascreen6triage4text("followup"), _M0MP210metascreen6triage4Wire9at__index(m.val, 2), _M0FP210metascreen6triage7missing());
                } else {
                  m.val = _M0MP210metascreen6triage4Wire4exec(_M0FP210metascreen6triage7pattern("^(最短|中位|平均)随访(?:时间)?为(\\d+(?:\\.\\d+)?\\s*(?:个月|年|周|天))$", "u"), s);
                  if (_M0MP210metascreen6triage4Wire5truth(m.val)) {
                    add(_M0FP210metascreen6triage4text("duration"), _M0IP210metascreen6triage4WirePB3Add3add(_M0MP210metascreen6triage4Wire4item(_M0FP210metascreen6triage6object([{ _0: "最短", _1: _M0FP210metascreen6triage4text("minimum") }, { _0: "中位", _1: _M0FP210metascreen6triage4text("median") }, { _0: "平均", _1: _M0FP210metascreen6triage4text("mean") }]), _M0MP210metascreen6triage4Wire9at__index(m.val, 1)), _M0FP210metascreen6triage4text("_followup")), _M0FP210metascreen6triage4text("followup"), _M0MP210metascreen6triage4Wire9at__index(m.val, 2), _M0FP210metascreen6triage7missing());
                  } else {
                    m.val = _M0MP210metascreen6triage4Wire4exec(_M0FP210metascreen6triage7pattern("^(?:The age range was|(?:All )?(?:patients|participants) were aged|本研究患者年龄为)\\s*(\\d+(?:\\.\\d+)?\\s*(?:-|–|—|至| to )\\s*\\d+(?:\\.\\d+)?\\s*(?:years?|months?|岁|个月))$", "i"), s);
                    if (_M0MP210metascreen6triage4Wire5truth(m.val)) {
                      add(_M0FP210metascreen6triage4text("age"), _M0FP210metascreen6triage4text("age_range"), _M0FP210metascreen6triage4text("age"), _M0MP210metascreen6triage4Wire9at__index(m.val, 1), _M0FP210metascreen6triage7missing());
                    } else {
                      m.val = _M0MP210metascreen6triage4Wire4exec(_M0FP210metascreen6triage7pattern("^(?:The )?mean age was (\\d+(?:\\.\\d+)?\\s*years?)$", "i"), s);
                      if (_M0MP210metascreen6triage4Wire5truth(m.val)) {
                        add(_M0FP210metascreen6triage4text("age"), _M0FP210metascreen6triage4text("mean_age"), _M0FP210metascreen6triage4text("age"), _M0MP210metascreen6triage4Wire9at__index(m.val, 1), _M0FP210metascreen6triage7missing());
                      } else {
                        m.val = _M0MP210metascreen6triage4Wire4exec(_M0FP210metascreen6triage7pattern("^(?:We enrolled|We included|The (pediatric subgroup|intervention group|control group) included) (\\d+) (?:participants|patients|children)$", "i"), s);
                        if (_M0MP210metascreen6triage4Wire5truth(m.val)) {
                          const group = _M0MP210metascreen6triage4Wire7present(_M0MP210metascreen6triage4Wire9at__index(m.val, 1), (available_4) => _M0MP210metascreen6triage4Wire5lower(available_4));
                          add(_M0FP210metascreen6triage4text("count"), _M0FP210metascreen6triage4text("sample_size"), _M0FP210metascreen6triage4text("participants"), _M0MP210metascreen6triage4Wire9at__index(m.val, 2), _M0FP210metascreen6triage6object([{ _0: "population", _1: _M0IP210metascreen6triage4WirePB2Eq5equal(group, _M0FP210metascreen6triage4text("pediatric subgroup")) ? _M0FP210metascreen6triage4text("pediatric") : _M0FP210metascreen6triage4text("study") }, { _0: "arm", _1: _M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire7present(group, (available_5) => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire10ends__with(available_5, _M0FP210metascreen6triage4text(" group"))))) ? _M0MP210metascreen6triage4Wire9at__index(_M0MP210metascreen6triage4Wire5split(group, _M0FP210metascreen6triage4text(" ")), 0) : _M0FP210metascreen6triage4text("all") }]));
                        } else {
                          m.val = _M0MP210metascreen6triage4Wire4exec(_M0FP210metascreen6triage7pattern("^(All patients|No patients|The intervention group|The control group) received (busulfan)$", "i"), s);
                          if (_M0MP210metascreen6triage4Wire5truth(m.val)) {
                            const who = _M0MP210metascreen6triage4Wire5lower(_M0MP210metascreen6triage4Wire9at__index(m.val, 1));
                            add(_M0FP210metascreen6triage4text("concept"), _M0FP210metascreen6triage4text("concept"), _M0FP210metascreen6triage4text("busulfan"), _M0MP210metascreen6triage4Wire9at__index(m.val, 2), _M0FP210metascreen6triage6object([{ _0: "value", _1: _M0FP210metascreen6triage4text("busulfan") }, { _0: "negated", _1: _M0FP210metascreen6triage4flag(_M0IP210metascreen6triage4WirePB2Eq5equal(who, _M0FP210metascreen6triage4text("no patients"))) }, { _0: "arm", _1: _M0MP210metascreen6triage4Wire12starts__with(who, _M0FP210metascreen6triage4text("the ")) ? _M0MP210metascreen6triage4Wire9at__index(_M0MP210metascreen6triage4Wire5split(who, _M0FP210metascreen6triage4text(" ")), 1) : _M0FP210metascreen6triage4text("all") }]));
                          } else {
                            m.val = _M0MP210metascreen6triage4Wire4exec(_M0FP210metascreen6triage7pattern("^(所有患者均接受了|所有患者均未接受)(白消安)(?:治疗)?$", ""), s);
                            if (_M0MP210metascreen6triage4Wire5truth(m.val)) {
                              add(_M0FP210metascreen6triage4text("concept"), _M0FP210metascreen6triage4text("concept"), _M0FP210metascreen6triage4text("busulfan"), _M0MP210metascreen6triage4Wire9at__index(m.val, 2), _M0FP210metascreen6triage6object([{ _0: "value", _1: _M0FP210metascreen6triage4text("busulfan") }, { _0: "negated", _1: _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire8includes(_M0MP210metascreen6triage4Wire9at__index(m.val, 1), _M0FP210metascreen6triage4text("未"))) }]));
                            } else {
                              m.val = _M0MP210metascreen6triage4Wire4exec(_M0FP210metascreen6triage7pattern("^(?:We enrolled|We studied|This study included) (?:only )?(human participants|mice|rats|rabbits|humans)$", "i"), s);
                              if (_M0MP210metascreen6triage4Wire5truth(m.val)) {
                                add(_M0FP210metascreen6triage4text("other"), _M0FP210metascreen6triage4text("category"), _M0FP210metascreen6triage4text("species"), _M0MP210metascreen6triage4Wire9at__index(m.val, 1), _M0FP210metascreen6triage6object([{ _0: "value", _1: _M0MP210metascreen6triage4Wire12starts__with(_M0MP210metascreen6triage4Wire5lower(_M0MP210metascreen6triage4Wire9at__index(m.val, 1)), _M0FP210metascreen6triage4text("human")) ? _M0FP210metascreen6triage4text("human") : _M0FP210metascreen6triage4text("animal") }]));
                              } else {
                                m.val = _M0MP210metascreen6triage4Wire4exec(_M0FP210metascreen6triage7pattern("^We (?:conducted|performed) a (systematic review|narrative review|retrospective cohort study|prospective cohort study|randomized controlled trial)$", "i"), s);
                                if (_M0MP210metascreen6triage4Wire5truth(m.val)) {
                                  add(_M0FP210metascreen6triage4text("design"), _M0FP210metascreen6triage4text("category"), _M0FP210metascreen6triage4text("design"), _M0MP210metascreen6triage4Wire9at__index(m.val, 1), _M0FP210metascreen6triage6object([{ _0: "value", _1: _M0MP210metascreen6triage4Wire5lower(_M0MP210metascreen6triage4Wire9at__index(m.val, 1)) }]));
                                } else {
                                  m.val = _M0MP210metascreen6triage4Wire4exec(_M0FP210metascreen6triage7pattern("^We enrolled only patients with (AML|ALL|asthma|diabetes)$", "i"), s);
                                  if (_M0MP210metascreen6triage4Wire5truth(m.val)) {
                                    const value = _M0MP210metascreen6triage4Wire8includes(_M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("aml"), _M0FP210metascreen6triage4text("all")]), _M0MP210metascreen6triage4Wire5lower(_M0MP210metascreen6triage4Wire9at__index(m.val, 1))) ? _M0MP210metascreen6triage4Wire5upper(_M0MP210metascreen6triage4Wire9at__index(m.val, 1)) : _M0MP210metascreen6triage4Wire5lower(_M0MP210metascreen6triage4Wire9at__index(m.val, 1));
                                    add(_M0FP210metascreen6triage4text("other"), _M0FP210metascreen6triage4text("category"), _M0FP210metascreen6triage4text("diagnosis"), _M0MP210metascreen6triage4Wire9at__index(m.val, 1), _M0FP210metascreen6triage6object([{ _0: "value", _1: value }]));
                                  } else {
                                    m.val = _M0MP210metascreen6triage4Wire4exec(_M0FP210metascreen6triage7pattern("^We (observed|did not observe) (cataracts|mortality|relapse)$", "i"), s);
                                    if (_M0MP210metascreen6triage4Wire5truth(m.val)) {
                                      const value = _M0MP210metascreen6triage4Wire5lower(_M0MP210metascreen6triage4Wire9at__index(m.val, 2));
                                      add(_M0FP210metascreen6triage4text("concept"), _M0FP210metascreen6triage4text("concept"), value, _M0MP210metascreen6triage4Wire9at__index(m.val, 2), _M0FP210metascreen6triage6object([{ _0: "value", _1: value }, { _0: "negated", _1: _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire12starts__with(_M0MP210metascreen6triage4Wire5lower(_M0MP210metascreen6triage4Wire9at__index(m.val, 1)), _M0FP210metascreen6triage4text("did"))) }]));
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
          return _M0FP210metascreen6triage7missing();
        };
        const _bind$3 = _M0MP210metascreen6triage4Wire5items(_M0MP210metascreen6triage4Wire10match__all(text_, boundary));
        const _bind$4 = _bind$3.length;
        let _tmp$2 = 0;
        while (true) {
          const _$2 = _tmp$2;
          if (_$2 < _bind$4) {
            const match_ = _bind$3[_$2];
            sentence(_M0MP210metascreen6triage4Wire5field(match_, "index"));
            pos.val = _M0IP210metascreen6triage4WirePB3Add3add(_M0MP210metascreen6triage4Wire5field(match_, "index"), _M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire9at__index(match_, 0), "length"));
            _tmp$2 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        sentence(_M0MP210metascreen6triage4Wire5field(text_, "length"));
        break _L;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return results;
}
function _M0FP210metascreen6triage11same__scope(a, b) {
  return _M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(a, () => b), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire3all(_M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("subject"), _M0FP210metascreen6triage4text("measure"), _M0FP210metascreen6triage4text("population"), _M0FP210metascreen6triage4text("arm")]), (k, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire4item(a, k), _M0MP210metascreen6triage4Wire4item(b, k)))));
}
function _M0FP210metascreen6triage14verify__domain(ports, record, plan, key, cited, input_positive) {
  const positive = _M0MP210metascreen6triage4Wire11default__to(input_positive, _M0FP210metascreen6triage4flag(false));
  const lines = _M0MP210metascreen6triage4Wire4each(_M0MP210metascreen6triage4Wire13source__lines(ports, record), (l, _discard_) => _M0MP210metascreen6triage4Wire7replace(_M0MP210metascreen6triage4Wire7replace(_M0MP210metascreen6triage4Wire5field(l, "text"), _M0FP210metascreen6triage7pattern("\\s+", "gu"), _M0FP210metascreen6triage4text(" ")), _M0FP210metascreen6triage7pattern("[‐‑–]", "g"), _M0FP210metascreen6triage4text("-")));
  const title = _M0MP210metascreen6triage4Wire9at__index(lines, 0);
  const all = _M0MP210metascreen6triage4Wire4join(lines, _M0FP210metascreen6triage4text(" "));
  const a = _M0MP210metascreen6triage4Wire4join(_M0MP210metascreen6triage4Wire5slice(lines, _M0FP210metascreen6triage3num(1), _M0FP210metascreen6triage7missing()), _M0FP210metascreen6triage4text(" "));
  const c = _M0MP210metascreen6triage4Wire5field(plan, "clauses");
  if (!_M0FP210metascreen6triage9is__array(cited) || (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(cited, "length"), _M0FP210metascreen6triage3num(2)) || (_M0MP210metascreen6triage4Wire3any(cited, (i, _discard_) => !_M0FP210metascreen6triage7integer(i) || (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire4item(lines, i)) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage8borrowed, _M0MP210metascreen6triage4Wire4item(lines, i)))) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7warning, all)))) {
    return _M0FP210metascreen6triage7missing();
  }
  const cit = _M0MP210metascreen6triage4Wire4each(cited, (i, _discard_) => _M0MP210metascreen6triage4Wire4item(lines, i));
  const at = (rx) => _M0MP210metascreen6triage4Wire8position(lines, (s, i) => _M0MP210metascreen6triage4Wire2gt(i, _M0FP210metascreen6triage3num(0)) && (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage8borrowed, s) && _M0MP210metascreen6triage4Wire13pattern__test(rx, s)));
  const supported = (rx) => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire3all(cit, (s, _discard_) => _M0MP210metascreen6triage4Wire13pattern__test(rx, s)));
  const hit = (reason, input_extra, input_broad) => {
    const extra = _M0MP210metascreen6triage4Wire11default__to(input_extra, _M0FP210metascreen6triage4list([]));
    const broad = _M0MP210metascreen6triage4Wire11default__to(input_broad, _M0FP210metascreen6triage4flag(false));
    if (_M0MP210metascreen6triage4Wire3any(extra, (i, _discard_) => _M0MP210metascreen6triage4Wire2lt(i, _M0FP210metascreen6triage3num(0)))) {
      return _M0FP210metascreen6triage7missing();
    }
    return _M0FP210metascreen6triage6object([{ _0: "indices", _1: _M0MP210metascreen6triage4Wire8to__list(_M0FP210metascreen6triage8new__set(_M0MP210metascreen6triage4Wire6concat(_M0MP210metascreen6triage4Wire6concat(_M0FP210metascreen6triage4list([_M0FP210metascreen6triage3num(0)]), _M0MP210metascreen6triage4Wire8to__list(cited)), _M0MP210metascreen6triage4Wire8to__list(extra)))) }, { _0: "reason", _1: reason }, { _0: "broad", _1: broad }]);
  };
  if (_M0MP210metascreen6triage4Wire5truth(positive)) {
    if (!_M0MP210metascreen6triage4Wire5truth(a) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("excluding|no patients|did not|no association with|not given|without busulfan|history of|mixed ages|adult patients|adult and pediatric|\\bprotocol\\b|case series", "i"), all)) {
      return _M0FP210metascreen6triage7missing();
    }
    if (_M0IP210metascreen6triage4WirePB2Eq5equal(key, _M0FP210metascreen6triage4text("P")) && (_M0MP210metascreen6triage4Wire5truth(supported(_M0FP210metascreen6triage7pattern("children|p[ae]+diatric|infants", "i"))) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("allogeneic|autologous|allo.hsct|auto.hsct", "i"), all) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("hsct|ha?ematopoietic|stem cell transplan", "i"), all)))) {
      return hit(_M0FP210metascreen6triage4text("儿童移植人群"), _M0FP210metascreen6triage4list([at(_M0FP210metascreen6triage7pattern("allogeneic|autologous|allo.hsct|auto.hsct", "i"))]), _M0FP210metascreen6triage7missing());
    }
    if (_M0IP210metascreen6triage4WirePB2Eq5equal(key, _M0FP210metascreen6triage4text("I")) && _M0MP210metascreen6triage4Wire5truth(supported(_M0FP210metascreen6triage7pattern("(?:oral|intravenous|i\\.?v\\.?)\\s+busul(?:ph|f)an|busul(?:ph|f)an (?:orally|intravenously)", "i")))) {
      return hit(_M0FP210metascreen6triage4text("明确给药途径的白消安预处理"), _M0FP210metascreen6triage7missing(), _M0FP210metascreen6triage7missing());
    }
    if (_M0IP210metascreen6triage4WirePB2Eq5equal(key, _M0FP210metascreen6triage4text("C")) && _M0MP210metascreen6triage4Wire5truth(supported(_M0FP210metascreen6triage7pattern("(?:compar|versus|vs\\.|different|groups?).*(?:regimens?|doses?|conditioning)|(?:dose|regimen).*(?:versus|vs\\.|compared|groups?|differ)", "i")))) {
      return hit(_M0FP210metascreen6triage4text("方案或剂量对照"), _M0FP210metascreen6triage7missing(), _M0FP210metascreen6triage7missing());
    }
    if (_M0IP210metascreen6triage4WirePB2Eq5equal(key, _M0FP210metascreen6triage4text("O")) && (_M0MP210metascreen6triage4Wire5truth(supported(_M0FP210metascreen6triage17eligible__outcome)) && _M0MP210metascreen6triage4Wire5truth(supported(_M0FP210metascreen6triage7pattern("incidence|developed|occurred|%|rate|patients experienced", "i"))))) {
      return hit(_M0FP210metascreen6triage4text("报告指定并发症"), _M0FP210metascreen6triage7missing(), _M0FP210metascreen6triage7missing());
    }
    if (_M0IP210metascreen6triage4WirePB2Eq5equal(key, _M0FP210metascreen6triage4text("D")) && _M0MP210metascreen6triage4Wire5truth(supported(_M0FP210metascreen6triage7pattern("retrospective cohort|prospective cohort|randomi[sz]ed controlled trial|retrospectively (?:analy[sz]ed|reviewed)", "i")))) {
      return hit(_M0FP210metascreen6triage4text("队列或随机试验"), _M0FP210metascreen6triage7missing(), _M0FP210metascreen6triage7missing());
    }
    return _M0FP210metascreen6triage7missing();
  }
  if (_M0IP210metascreen6triage4WirePB2Eq5equal(key, _M0FP210metascreen6triage4text("P"))) {
    if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("two (?:groups|arms)|younger|other patients|respectively|\\band \\d+ (?:participants|patients)|child|adolescent|p[ae]+diatric|infant|mixed|subgroup|young adults|donors? aged|at follow.up|age at diagnosis|at assessment|survivors aged", "i"), all)) {
      return _M0FP210metascreen6triage7missing();
    }
    const range = (s) => _M0MP210metascreen6triage4Wire4exec(_M0FP210metascreen6triage7pattern("(?:patients|recipients|participants|subjects) (?:were )?aged? (?:from )?(\\d{1,3})\\s*(?:-|to)\\s*(\\d{1,3})\\s*(?:years|yrs)|(?:age at (?:transplantation|transplant|hsct|hct)|transplant age).{0,45}range[ :,(]+(\\d{1,3})\\s*(?:-|to)\\s*(\\d{1,3})", "i"), s);
    if (_M0MP210metascreen6triage4Wire3all(cit, (s, _discard_) => {
      const m = range(s);
      const lo = _M0MP210metascreen6triage4Wire10as__number(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire7present(m, (available_1) => _M0MP210metascreen6triage4Wire9at__index(available_1, 1)), () => _M0MP210metascreen6triage4Wire7present(m, (available_2) => _M0MP210metascreen6triage4Wire9at__index(available_2, 3))));
      const hi = _M0MP210metascreen6triage4Wire10as__number(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire7present(m, (available_3) => _M0MP210metascreen6triage4Wire9at__index(available_3, 2)), () => _M0MP210metascreen6triage4Wire7present(m, (available_4) => _M0MP210metascreen6triage4Wire9at__index(available_4, 4))));
      return _M0MP210metascreen6triage4Wire3gte(lo, _M0FP210metascreen6triage3num(22)) && (_M0MP210metascreen6triage4Wire3lte(lo, hi) && _M0MP210metascreen6triage4Wire3lte(hi, _M0FP210metascreen6triage3num(120)));
    })) {
      return hit(_M0FP210metascreen6triage4text("入组年龄范围与 0–21 岁无交集"), _M0FP210metascreen6triage7missing(), _M0FP210metascreen6triage7missing());
    }
    if (_M0MP210metascreen6triage4Wire5truth(supported(_M0FP210metascreen6triage7pattern("\\b(?:all (?:patients|recipients) were (?:aged )?|only (?:patients|recipients) aged )(?:>=|≥|at least )\\s*(?:2[2-9]|[3-9]\\d) years", "i")))) {
      return hit(_M0FP210metascreen6triage4text("全组年龄下限至少 22 岁"), _M0FP210metascreen6triage7missing(), _M0FP210metascreen6triage7missing());
    }
  }
  if (_M0IP210metascreen6triage4WirePB2Eq5equal(key, _M0FP210metascreen6triage4text("D"))) {
    const primary = _M0FP210metascreen6triage7pattern("\\b(?:our (?:trial|cohort|patients)|we (?:enrolled|randomi[sz]ed|allocated)|case series|chart review|review of (?:records|charts)|retrospective review|medical records)\\b", "i");
    if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("综述|review", "i"), _M0MP210metascreen6triage4Wire5field(c, "D")) && (!_M0MP210metascreen6triage4Wire13pattern__test(primary, all) && _M0MP210metascreen6triage4Wire5truth(supported(_M0FP210metascreen6triage7pattern("systematic (?:literature )?review|meta.analysis|this (?:narrative )?review|we review (?:the )?(?:literature|evidence)|综述", "i"))))) {
      return hit(_M0FP210metascreen6triage4text("研究类型为综述或合并分析"), _M0FP210metascreen6triage7missing(), _M0FP210metascreen6triage7missing());
    }
    if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("个案|病例报告|case report", "i"), _M0MP210metascreen6triage4Wire5field(c, "D")) && (_M0MP210metascreen6triage4Wire5truth(supported(_M0FP210metascreen6triage7pattern("\\bcase report\\b|\\ba patient with\\b|we (?:report|present|describe) (?:a|the|an) (?:case|patient|\\d+[- ]year)", "i"))) && (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("study group|cohort|randomi[sz]|patients (?:were|received)|\\d+ patients|siblings|case series|additional case|second patient|cases of", "i"), all) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("case report", "i"), title) || _M0MP210metascreen6triage4Wire2gt(at(_M0FP210metascreen6triage7pattern("we (?:report|present|describe) (?:a|the|an) (?:case|patient|\\d+[- ]year)", "i")), _M0FP210metascreen6triage3num(0)))))) {
      return hit(_M0FP210metascreen6triage4text("单病例报告"), _M0FP210metascreen6triage7missing(), _M0FP210metascreen6triage7missing());
    }
    const patient = _M0FP210metascreen6triage7pattern("\\b(?:we (?:report|present|describe)|this report describes|we describe the case of) (?:one |a |an )(?:male |female )?(?:child|infant|man|woman|boy|girl|patient|adolescent|newborn|teenager|[0-9]+[- ]year[- ]old)\\b|(?:^|: )an? \\d+.year.old (?:woman|man|child|patient|girl|boy)\\b", "i");
    const single = at(patient);
    const self_case = at(_M0FP210metascreen6triage7pattern("\\bwe (?:report|present|describe) (?:a|the) (?:rare |unusual |first |unique |index )?case of\\b", "i"));
    if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("个案|病例报告|case report", "i"), _M0MP210metascreen6triage4Wire5field(c, "D")) && (_M0MP210metascreen6triage4Wire2gt(self_case, _M0FP210metascreen6triage3num(0)) && (_M0MP210metascreen6triage4Wire3all(cit, (s, _discard_) => _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("case of|case report|a patient with", "i"), s)) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:case series|series of|consecutive cases|our patients|additional cases|second patient|cohort|controls?|patients were|we enrolled|randomi[sz]ed)\\b", "i"), all)))) {
      return hit(_M0FP210metascreen6triage4text("作者明确自述为单病例报告"), _M0FP210metascreen6triage4list([self_case]), _M0FP210metascreen6triage7missing());
    }
    if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("个案|病例报告|case report", "i"), _M0MP210metascreen6triage4Wire5field(c, "D")) && (_M0MP210metascreen6triage4Wire2gt(single, _M0FP210metascreen6triage3num(0)) && (_M0MP210metascreen6triage4Wire3all(cit, (s, _discard_) => _M0MP210metascreen6triage4Wire13pattern__test(patient, s) || _M0IP210metascreen6triage4WirePB2Eq5equal(s, title) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:an? (?:child|patient|infant|boy|girl|man|woman)|case report|pregnancy following|in a child)\\b", "i"), s)) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:patients|both|siblings|our cohort|case series|controls?|group [ab]|twins|series of|participants|cases|subjects|randomi[sz]ed)\\b", "i"), all)))) {
      return hit(_M0FP210metascreen6triage4text("作者直接描述一名患者的病例"), _M0FP210metascreen6triage4list([single]), _M0FP210metascreen6triage7missing());
    }
    if (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("横断面|cross.sectional", "i"), _M0MP210metascreen6triage4Wire5field(c, "D")) && (_M0MP210metascreen6triage4Wire5truth(supported(_M0FP210metascreen6triage7pattern("cross.sectional", "i"))) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("cohort|case.control|randomi[sz]|longitudinal", "i"), all))) {
      return hit(_M0FP210metascreen6triage4text("明确为横断面研究"), _M0FP210metascreen6triage7missing(), _M0FP210metascreen6triage7missing());
    }
    if (_M0MP210metascreen6triage4Wire5truth(supported(_M0FP210metascreen6triage7pattern("\\b(?:mice|murine|rat model|rats|canine model|in vitro)\\b", "i"))) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:patients?|participants?|volunteers?|children|subjects|clinical trial|human)\\b", "i"), all)) {
      return hit(_M0FP210metascreen6triage4text("实验对象不属于人体临床研究"), _M0FP210metascreen6triage7missing(), _M0FP210metascreen6triage7missing());
    }
  }
  if (!_M0MP210metascreen6triage4Wire5truth(a)) {
    return _M0FP210metascreen6triage7missing();
  }
  if (_M0IP210metascreen6triage4WirePB2Eq5equal(key, _M0FP210metascreen6triage4text("I"))) {
    const no_both = _M0FP210metascreen6triage7pattern("without (?:bu|busulfan) (?:or|and) tbi|non-bu,? non-tbi|did not contain (?:bu|busulfan) (?:or|and) tbi", "i");
    if (_M0MP210metascreen6triage4Wire5truth(supported(no_both)) && (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage18witness__different, all) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("control group|another (?:arm|group)|randomi[sz]ed|also received|other (?:patients|children)|another regimen", "i"), all))) {
      return hit(_M0FP210metascreen6triage4text("明确未使用任一合格预处理方案"), _M0FP210metascreen6triage7missing(), _M0FP210metascreen6triage7missing());
    }
    const administration = _M0FP210metascreen6triage7pattern("patients? (?:were (?:treated|conditioned)|received|underwent)|children (?:received|were given)|(?:conditioning|preparative|transplantation) (?:strategy|regimen) (?:consisted|comprised|included)|who received|all (?:\\w+ )?recipients (?:received|were given)", "i");
    const background = (s) => _M0MP210metascreen6triage4Wire9and__then(_M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^(?:background|introduction)\\b|\\b(?:previous studies|previously reported|has been associated|was introduced|avoiding the combination|substitution of|prior studies|conventional regimens|commonly used|has many|may cause)\\b", "i"), s)), () => _M0FP210metascreen6triage4flag(!_M0MP210metascreen6triage4Wire13pattern__test(administration, s)));
    const historical_comparison = (s) => _M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(_M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^(?:these |our |the )?(?:preliminary )?(?:data|results|findings) (?:suggest|indicate|show)\\b", "i"), s)), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("previously used|historical|earlier studies|published (?:series|regimens)|lower risk .{0,65}than (?:tbi|busulfan).{0,20}regimens", "i"), s))), () => _M0FP210metascreen6triage4flag(!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:received|were given|control arm|comparison group|another group|n\\s*=|randomi[sz]ed)\\b", "i"), s)));
    const actual = _M0MP210metascreen6triage4Wire6select(_M0MP210metascreen6triage4Wire4each(lines, (s, i) => _M0FP210metascreen6triage6object([{ _0: "s", _1: s }, { _0: "i", _1: i }])), (x, _discard_) => !_M0MP210metascreen6triage4Wire5truth(background(_M0MP210metascreen6triage4Wire5field(x, "s"))) && !(_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(x, "i")) && _M0MP210metascreen6triage4Wire5truth(historical_comparison(_M0MP210metascreen6triage4Wire5field(x, "s")))));
    const others = _M0FP210metascreen6triage7pattern("\\b(?:another regimen|most patients|other regimens|some patients|other patients|remaining|subgroup|stratified|two groups|randomi[sz]ed|control arm|second arm|versus|either|and\\/or|or instead|comparative|with or without)\\b", "i");
    const explicit = _M0MP210metascreen6triage4Wire4find(actual, (x, _discard_) => _M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(x, "i")) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:patients|children|recipients|subjects)\\b.{0,120}\\b(?:received|were treated with|were given)\\b", "i"), _M0MP210metascreen6triage4Wire5field(x, "s")) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:followed by|stem.cell|pbsc|transplant|conditioning)\\b", "i"), _M0MP210metascreen6triage4Wire5field(x, "s")) && (_M0MP210metascreen6triage4Wire3gte(_M0MP210metascreen6triage4Wire5field(_M0FP210metascreen6triage8new__set(_M0MP210metascreen6triage4Wire4each(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire11match__text(_M0MP210metascreen6triage4Wire5field(x, "s"), _M0FP210metascreen6triage16witness__therapy), () => _M0FP210metascreen6triage4list([])), (y, _discard_$2) => _M0MP210metascreen6triage4Wire5lower(y))), "size"), _M0FP210metascreen6triage3num(3)) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:and|plus)\\b", "i"), _M0MP210metascreen6triage4Wire5field(x, "s"))))));
    const same = at(_M0FP210metascreen6triage7pattern("same (?:non.tbi )?(?:conditioning|preparative) regimen", "i"));
    if (_M0MP210metascreen6triage4Wire5truth(explicit) && (_M0MP210metascreen6triage4Wire3all(cit, (s, _discard_) => _M0MP210metascreen6triage4Wire3gte(_M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire11match__text(s, _M0FP210metascreen6triage16witness__therapy), () => _M0FP210metascreen6triage4list([])), "length"), _M0FP210metascreen6triage3num(2))) && (!_M0MP210metascreen6triage4Wire3any(actual, (x, _discard_) => _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage11witness__bu, _M0MP210metascreen6triage4Wire5field(x, "s")) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage12witness__tbi, _M0MP210metascreen6triage4Wire7replace(_M0MP210metascreen6triage4Wire5field(x, "s"), _M0FP210metascreen6triage7pattern("non[- ]tbi\\b", "ig"), _M0FP210metascreen6triage4text("")))) && (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("(?:different|alternative|other|additional|second|another|various) (?:conditioning |preparative )?(?:regimen|agents?|drugs?)|other patients|remaining|some patients|randomi[sz]ed|other arm|with or without|either|subgroup|dose escalation", "i"), all) && (_M0MP210metascreen6triage4Wire2gt(same, _M0FP210metascreen6triage3num(0)) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("a total of \\d+ patients", "i"), _M0MP210metascreen6triage4Wire5field(explicit, "s")) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\bmg\\/m|\\bmg\\/kg", "i"), _M0MP210metascreen6triage4Wire5field(explicit, "s"))))))) {
      return hit(_M0FP210metascreen6triage4text("实际全组联合治疗与可纳入预处理方案不符"), _M0MP210metascreen6triage4Wire6concat(_M0FP210metascreen6triage4list([_M0MP210metascreen6triage4Wire5field(explicit, "i")]), _M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire2gt(same, _M0FP210metascreen6triage3num(0)) ? _M0FP210metascreen6triage4list([same]) : _M0FP210metascreen6triage4list([]))), _M0FP210metascreen6triage4flag(true));
    }
    const non_tbi = _M0MP210metascreen6triage4Wire6select(actual, (x, _discard_) => _M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(x, "i")) && (_M0MP210metascreen6triage4Wire13pattern__test(administration, _M0MP210metascreen6triage4Wire5field(x, "s")) && (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage11witness__bu, _M0MP210metascreen6triage4Wire5field(x, "s")) && (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage12witness__tbi, _M0MP210metascreen6triage4Wire5field(x, "s")) && (_M0MP210metascreen6triage4Wire3gte(_M0MP210metascreen6triage4Wire5field(_M0FP210metascreen6triage8new__set(_M0MP210metascreen6triage4Wire4each(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire11match__text(_M0MP210metascreen6triage4Wire5field(x, "s"), _M0FP210metascreen6triage16witness__therapy), () => _M0FP210metascreen6triage4list([])), (y, _discard_$2) => _M0MP210metascreen6triage4Wire5lower(y))), "size"), _M0FP210metascreen6triage3num(2)) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:conditioning|preparative|treated with|conditioned with)\\b", "i"), _M0MP210metascreen6triage4Wire5field(x, "s")))))));
    const branches = _M0MP210metascreen6triage4Wire4join(_M0MP210metascreen6triage4Wire4each(_M0MP210metascreen6triage4Wire6select(actual, (x, _discard_) => !_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(x, "i")) || (_M0MP210metascreen6triage4Wire13pattern__test(administration, _M0MP210metascreen6triage4Wire5field(x, "s")) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("conditioning|regimen|arm|compar|preparative|treatment group", "i"), _M0MP210metascreen6triage4Wire5field(x, "s")))), (x, _discard_) => _M0MP210metascreen6triage4Wire5field(x, "s")), _M0FP210metascreen6triage4text(" "));
    if (_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(non_tbi, "length")) && (!_M0MP210metascreen6triage4Wire3any(actual, (x, _discard_) => _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage11witness__bu, _M0MP210metascreen6triage4Wire5field(x, "s")) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage12witness__tbi, _M0MP210metascreen6triage4Wire5field(x, "s"))) && (!_M0MP210metascreen6triage4Wire13pattern__test(others, _M0MP210metascreen6triage4Wire7replace(branches, _M0FP210metascreen6triage7pattern("graft[ -]versus[ -]host", "ig"), _M0FP210metascreen6triage4text("gvhd"))) && (_M0MP210metascreen6triage4Wire3all(cit, (s, _discard_) => _M0MP210metascreen6triage4Wire2gt(_M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire11match__text(s, _M0FP210metascreen6triage16witness__therapy), () => _M0FP210metascreen6triage4list([])), "length"), _M0FP210metascreen6triage3num(0)) || _M0MP210metascreen6triage4Wire13pattern__test(administration, s)) && _M0MP210metascreen6triage4Wire3any(non_tbi, (x, _discard_) => _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("(?:all (?:\\w+ )?patients|regimen (?:consisted|comprised)|preceded by|mg\\/m|mg\\/kg|received conditioning with)", "i"), _M0MP210metascreen6triage4Wire5field(x, "s"))))))) {
      return hit(_M0FP210metascreen6triage4text("实际预处理为其他联合用药，未用规定的两类干预"), _M0MP210metascreen6triage4Wire4each(non_tbi, (x, _discard_) => _M0MP210metascreen6triage4Wire5field(x, "i")), _M0FP210metascreen6triage4flag(true));
    }
    if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage11witness__bu, all) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("fraction size|per fraction|boost|remaining patients|other tbi|additional tbi|unknown dose|other regimens|other doses|different conditioning regimens|per treatment|mg\\/m2 followed by busulfan", "i"), all)) {
      return _M0FP210metascreen6triage7missing();
    }
    const dose_rx = _M0FP210metascreen6triage7pattern("(\\d+(?:\\.\\d+)?)\\s*(c?gy)\\b", "ig");
    const levels = _M0MP210metascreen6triage4Wire4each(_M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire10match__all(_M0MP210metascreen6triage4Wire7replace(all, _M0FP210metascreen6triage7pattern("\\d+(?:\\.\\d+)?\\s*c?gy\\s*\\/\\s*(?:min|hour|h)\\b", "ig"), _M0FP210metascreen6triage4text("")), dose_rx)), (m, _discard_) => _M0MP210metascreen6triage4Wire11divided__by(_M0MP210metascreen6triage4Wire10as__number(_M0MP210metascreen6triage4Wire9at__index(m, 1)), _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5lower(_M0MP210metascreen6triage4Wire9at__index(m, 2)), _M0FP210metascreen6triage4text("cgy")) ? _M0FP210metascreen6triage3num(100) : _M0FP210metascreen6triage3num(1)));
    if (_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(levels, "length")) && (_M0MP210metascreen6triage4Wire2lt(_M0FP210metascreen6triage7js__max(_M0MP210metascreen6triage4Wire8to__list(levels)), _M0MP210metascreen6triage4Wire5field(plan, "minimum")) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage12witness__tbi, all) && (_M0MP210metascreen6triage4Wire5truth(supported(_M0FP210metascreen6triage7pattern("(?:\\d+\\s*c?gy|tbi dose|total.body irradiation dose)", "i"))) && (_M0MP210metascreen6triage4Wire2gt(at(_M0FP210metascreen6triage7pattern("conditioning regimen consisted of|transplantation strategy consisted of|dose levels were|all (?:subjects|patients) received|(?:regimen|conditioning).{0,80}(?:\\d+\\s*c?gy)|(?:\\d+\\s*c?gy).{0,80}conditioning regimen", "i")), _M0FP210metascreen6triage3num(0)) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("per day|daily|twice|fractions? of|incomplete|additional conditioning", "i"), all)))))) {
      return hit(_M0FP210metascreen6triage4text("所列预处理总照射剂量均低于规定下限"), _M0FP210metascreen6triage4list([at(_M0FP210metascreen6triage7pattern("conditioning regimen consisted of|transplantation strategy consisted of|dose levels were|all (?:subjects|patients) received|(?:regimen|conditioning).{0,80}(?:\\d+\\s*c?gy)|(?:\\d+\\s*c?gy).{0,80}conditioning regimen", "i"))]), _M0FP210metascreen6triage4flag(true));
    }
    if (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage12witness__tbi, all) && (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage18witness__different, all) && (_M0MP210metascreen6triage4Wire5truth(supported(_M0FP210metascreen6triage7pattern("conditioning|treosulfan|melphalan", "i"))) && _M0MP210metascreen6triage4Wire2gt(at(_M0FP210metascreen6triage7pattern("(?:received|were given|conditioning regimen consisted of).{0,110}(?:treosulfan|melphalan|fludarabine).{0,190}(?:plus|combined with|combination with|and) (?:cyclophosphamide|fludarabine|melphalan|thiotepa)", "i")), _M0FP210metascreen6triage3num(0))))) {
      return hit(_M0FP210metascreen6triage4text("明确列出其他药物组成的预处理方案"), _M0FP210metascreen6triage4list([at(_M0FP210metascreen6triage7pattern("(?:received|were given|conditioning regimen consisted of).{0,110}(?:treosulfan|melphalan|fludarabine)", "i"))]), _M0FP210metascreen6triage4flag(true));
    }
  }
  if (_M0IP210metascreen6triage4WirePB2Eq5equal(key, _M0FP210metascreen6triage4text("C")) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage18witness__different, _M0MP210metascreen6triage4Wire7replace(all, _M0FP210metascreen6triage7pattern("graft[ -]versus[ -]host", "ig"), _M0FP210metascreen6triage4text("gvhd")))) {
    if (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("dose adjustment|different|dose.response|doses?|variation|according to|subgroup", "i"), a) && _M0MP210metascreen6triage4Wire5truth(supported(_M0FP210metascreen6triage7pattern("single.arm|without (?:a )?(?:control|comparison) group|non.comparative study", "i")))) {
      return hit(_M0FP210metascreen6triage4text("明示单臂或无对照设计"), _M0FP210metascreen6triage7missing(), _M0FP210metascreen6triage7missing());
    }
    const fixed = at(_M0FP210metascreen6triage7pattern("(?:all (?:patients|children|recipients)|\\d+ (?:adult )?patients|the conditioning regimen|conditioning regimen consisted of).{0,210}(?:mg\\/kg|\\d+\\s*c?gy)", "i"));
    if (_M0MP210metascreen6triage4Wire2gt(fixed, _M0FP210metascreen6triage3num(0)) && (_M0MP210metascreen6triage4Wire5truth(supported(_M0FP210metascreen6triage7pattern("conditioning|regimen|received|conditioned|were given", "i"))) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("range|adjust|titration|escalat|exposure|pharmacokinet|targeted|monitoring|varying|different|intensities|total doses|between|subgroup|timing", "i"), all))) {
      return hit(_M0FP210metascreen6triage4text("研究全组采用同一固定剂量预处理，未形成方案对照"), _M0FP210metascreen6triage4list([fixed]), _M0FP210metascreen6triage4flag(true));
    }
  }
  if (_M0IP210metascreen6triage4WirePB2Eq5equal(key, _M0FP210metascreen6triage4text("O")) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage17eligible__outcome, all)) {
    const _bind = _M0MP210metascreen6triage4Wire5items(_M0FP210metascreen6triage15witness__topics);
    const _bind$2 = _bind.length;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const pair_5 = _bind[_];
        _L: {
          const focus = _M0MP210metascreen6triage4Wire9at__index(pair_5, 0);
          const end = _M0MP210metascreen6triage4Wire9at__index(pair_5, 1);
          const description = _M0MP210metascreen6triage4Wire9at__index(pair_5, 2);
          if (!_M0MP210metascreen6triage4Wire13pattern__test(focus, title) || !_M0MP210metascreen6triage4Wire3all(cit, (x, _discard_) => _M0MP210metascreen6triage4Wire13pattern__test(focus, x) || _M0MP210metascreen6triage4Wire13pattern__test(end, x))) {
            break _L;
          }
          const intent = at(_M0FP210metascreen6triage7pattern("aim|purpose|objective|studied|investigat|we (?:examined|assessed|evaluated|measured|analy[sz]ed)|this study|were analy[sz]ed", "i"));
          const results = _M0MP210metascreen6triage4Wire8position(lines, (s, i) => _M0MP210metascreen6triage4Wire2gt(i, intent) && (_M0MP210metascreen6triage4Wire13pattern__test(end, s) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("found|results|rate|developed|incidence|significant|associated|%|higher|lower|increased|decreased|observed|affected|affects|risk", "i"), s)));
          if (_M0MP210metascreen6triage4Wire2gt(intent, _M0FP210metascreen6triage3num(0)) && (_M0MP210metascreen6triage4Wire2gt(results, intent) && ((_M0MP210metascreen6triage4Wire13pattern__test(end, _M0MP210metascreen6triage4Wire4item(lines, intent)) || _M0MP210metascreen6triage4Wire13pattern__test(focus, _M0MP210metascreen6triage4Wire4item(lines, intent))) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("co.primary|secondary (?:outcomes?|endpoints?)|other complications|additional outcomes|late effects|long.term toxicities|multiple endpoints", "i"), all)))) {
            return hit(_M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0FP210metascreen6triage4text("研究目的与结果集中于"), description), _M0FP210metascreen6triage4text("，与指定结局不符")), _M0FP210metascreen6triage4list([intent, results]), _M0FP210metascreen6triage4flag(true));
          }
          break _L;
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  return _M0FP210metascreen6triage7missing();
}
function _M0FP210metascreen6triage19semantic__range__of(s) {
  if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage24semantic__unrelated__age, s) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:IQR|percentile|interquartile|confidence interval|months? old|months? of age|weeks? old)\\b", "i"), s)) {
    return _M0FP210metascreen6triage7missing();
  }
  const m = _M0MP210metascreen6triage4Wire4exec(_M0FP210metascreen6triage22semantic__age__pattern, s);
  if (!_M0MP210metascreen6triage4Wire5truth(m)) {
    return _M0FP210metascreen6triage7missing();
  }
  const low = _M0MP210metascreen6triage4Wire10as__number(_M0MP210metascreen6triage4Wire9at__index(m, 1));
  const high = _M0MP210metascreen6triage4Wire10as__number(_M0MP210metascreen6triage4Wire9at__index(m, 2));
  if (_M0MP210metascreen6triage4Wire2gt(low, high) || (_M0MP210metascreen6triage4Wire2gt(high, _M0FP210metascreen6triage3num(120)) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^[),;]$", ""), _M0MP210metascreen6triage4Wire9at__index(m, 3)) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("years?|yrs?|岁|age at (?:hsct|transplant)|age range", "i"), s))) {
    return _M0FP210metascreen6triage7missing();
  }
  return _M0FP210metascreen6triage6object([{ _0: "low", _1: low }, { _0: "high", _1: high }]);
}
function _M0FP210metascreen6triage14semantic__fact(key, reason, cited, input_extra, input_broad) {
  const extra = _M0MP210metascreen6triage4Wire11default__to(input_extra, _M0FP210metascreen6triage4list([]));
  const broad = _M0MP210metascreen6triage4Wire11default__to(input_broad, _M0FP210metascreen6triage4flag(true));
  return _M0FP210metascreen6triage6object([{ _0: "key", _1: key }, { _0: "reason", _1: reason }, { _0: "support", _1: _M0FP210metascreen6triage4flag(false) }, { _0: "broad", _1: broad }, { _0: "indices", _1: _M0MP210metascreen6triage4Wire8to__list(_M0FP210metascreen6triage8new__set(_M0MP210metascreen6triage4Wire6concat(_M0MP210metascreen6triage4Wire6concat(_M0FP210metascreen6triage4list([_M0FP210metascreen6triage3num(0)]), _M0MP210metascreen6triage4Wire8to__list(cited)), _M0MP210metascreen6triage4Wire8to__list(extra)))) }, { _0: "basis", _1: _M0FP210metascreen6triage4text("study_context") }]);
}
function _M0FP210metascreen6triage20semantic__population(ctx, cited, valid) {
  const lines = _M0MP210metascreen6triage4Wire5field(ctx, "lines");
  const all = _M0MP210metascreen6triage4Wire5field(ctx, "all");
  const flags = _M0MP210metascreen6triage4Wire7replace(all, _M0FP210metascreen6triage7pattern("\\byounger (?:patient |recipient )?age (?=\\(p\\s*[=<>]|was (?:significant|associated)|at transplantation was associated)", "ig"), _M0FP210metascreen6triage4text("age covariate "));
  if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage19semantic__pediatric, _M0MP210metascreen6triage4Wire7replace(all, _M0FP210metascreen6triage7pattern("minor (?:mismatch\\w*|antigens?|complications?)", "ig"), _M0FP210metascreen6triage4text("mismatch"))) || (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage20semantic__stratified, flags) || (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage25semantic__contraindicated, all) || (_M0MP210metascreen6triage4Wire3any(lines, (s, _discard_) => _M0MP210metascreen6triage4Wire3lte(_M0MP210metascreen6triage4Wire7present(_M0FP210metascreen6triage19semantic__range__of(s), (available_1) => _M0MP210metascreen6triage4Wire5field(available_1, "high")), _M0FP210metascreen6triage3num(21))) || _M0MP210metascreen6triage4Wire3any(cited, (i, _discard_) => _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage24semantic__unrelated__age, _M0MP210metascreen6triage4Wire4item(lines, i))))))) {
    return _M0FP210metascreen6triage7missing();
  }
  const relevant = (i) => _M0MP210metascreen6triage4Wire9otherwise(_M0MP210metascreen6triage4Wire9otherwise(_M0MP210metascreen6triage4Wire9otherwise(_M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage18semantic__patients, _M0MP210metascreen6triage4Wire4item(lines, i))), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage23semantic__adult__series, _M0MP210metascreen6triage4Wire4item(lines, i)))), () => _M0FP210metascreen6triage19semantic__range__of(_M0MP210metascreen6triage4Wire4item(lines, i))), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("transplant|HSCT|BMT|移植", "i"), _M0MP210metascreen6triage4Wire4item(lines, i))));
  if (!_M0MP210metascreen6triage4Wire3all(cited, (x, _discard_) => _M0MP210metascreen6triage4Wire5truth(relevant(x)))) {
    return _M0FP210metascreen6triage7missing();
  }
  const _bind = _M0MP210metascreen6triage4Wire5items(valid);
  const _bind$2 = _bind.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const i = _bind[_];
      _L: {
        const s = _M0MP210metascreen6triage4Wire4item(lines, i);
        const m = _M0FP210metascreen6triage19semantic__range__of(s);
        if (!_M0MP210metascreen6triage4Wire5truth(m) || (_M0MP210metascreen6triage4Wire2lt(_M0MP210metascreen6triage4Wire5field(m, "high"), _M0FP210metascreen6triage3num(22)) || (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage25semantic__contraindicated, s) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage19semantic__ambiguity, s)))) {
          break _L;
        }
        const explicit = _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("age at (?:transplant|HSCT|BMT|HCT)|移植时年龄", "i"), s));
        const own = _M0MP210metascreen6triage4Wire9and__then(_M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage18semantic__patients, s)), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage18semantic__enrolled, s)));
        if (!_M0MP210metascreen6triage4Wire5truth(explicit) && !_M0MP210metascreen6triage4Wire5truth(own)) {
          break _L;
        }
        if (!_M0MP210metascreen6triage4Wire8includes(cited, i) && !_M0MP210metascreen6triage4Wire3all(cited, (j, _discard_) => _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage23semantic__adult__series, _M0MP210metascreen6triage4Wire4item(lines, j)))) {
          break _L;
        }
        const span = _M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0MP210metascreen6triage4Wire5field(m, "low"), _M0FP210metascreen6triage4text("–")), _M0MP210metascreen6triage4Wire5field(m, "high")), _M0FP210metascreen6triage4text(" 岁"));
        return _M0MP210metascreen6triage4Wire3gte(_M0MP210metascreen6triage4Wire5field(m, "low"), _M0FP210metascreen6triage3num(22)) ? _M0FP210metascreen6triage14semantic__fact(_M0FP210metascreen6triage4text("P"), _M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0FP210metascreen6triage4text("移植研究人群年龄 "), span), _M0FP210metascreen6triage4text("，均超出目标年龄")), cited, _M0FP210metascreen6triage4list([i]), _M0FP210metascreen6triage4flag(false)) : _M0FP210metascreen6triage14semantic__fact(_M0FP210metascreen6triage4text("P"), _M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0FP210metascreen6triage4text("研究对象年龄 "), span), _M0FP210metascreen6triage4text("，题摘合并报告，未单列儿童结果")), cited, _M0FP210metascreen6triage4list([i]), _M0FP210metascreen6triage7missing());
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const i = _M0MP210metascreen6triage4Wire4find(valid, (j, _discard_) => _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage23semantic__adult__series, _M0MP210metascreen6triage4Wire4item(lines, j)) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage18semantic__enrolled, _M0MP210metascreen6triage4Wire4item(lines, j)) && (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage19semantic__ambiguity, _M0MP210metascreen6triage4Wire4item(lines, j)) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage24semantic__unrelated__age, _M0MP210metascreen6triage4Wire4item(lines, j)))));
  if (_M0MP210metascreen6triage4Wire5truth(i) && (_M0MP210metascreen6triage4Wire3all(cited, (j, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(j, i) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage23semantic__adult__series, _M0MP210metascreen6triage4Wire4item(lines, j))) && (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:mixed ages?|both age|aged under|mixed population|younger than|other age|aged between|age limits?)\\b", "i"), all) && !_M0MP210metascreen6triage4Wire3any(lines, (s, _discard_) => _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:aged?|ages) (?:of )?\\d{1,2} (?:to|[-]) ", "i"), s) && !_M0MP210metascreen6triage4Wire5truth(_M0FP210metascreen6triage19semantic__range__of(s)))))) {
    return _M0FP210metascreen6triage14semantic__fact(_M0FP210metascreen6triage4text("P"), _M0FP210metascreen6triage4text("研究方法明确限定成人受者，题摘未见儿童分组"), cited, _M0FP210metascreen6triage4list([i]), _M0FP210metascreen6triage7missing());
  }
  return _M0FP210metascreen6triage7missing();
}
function _M0FP210metascreen6triage22semantic__total__study(ctx, cited, valid, n) {
  const lines = _M0MP210metascreen6triage4Wire5field(ctx, "lines");
  const all = _M0MP210metascreen6triage4Wire5field(ctx, "all");
  if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:controls?|subgroups?|cohorts|randomi[sz]|first group|second group|per (?:center|arm|group)|additional (?:cases|patients)|of (?:the )?\\d+|also enrolled|among them|series of studies|[a-z]+-(?:one|two|three|four|five|six|seven|eight|nine)|hundred|thousand)\\b|另有|每组|对照组", "i"), all)) {
    return _M0FP210metascreen6triage7missing();
  }
  const candidates = _M0FP210metascreen6triage4list([]);
  const _bind = _M0MP210metascreen6triage4Wire5items(valid);
  const _bind$2 = _bind.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const i = _bind[_];
      const s = _M0MP210metascreen6triage4Wire4item(lines, i);
      const _bind$3 = _M0MP210metascreen6triage4Wire5items(_M0MP210metascreen6triage4Wire10match__all(s, _M0FP210metascreen6triage22semantic__sample__word));
      const _bind$4 = _bind$3.length;
      let _tmp$2 = 0;
      while (true) {
        const _$2 = _tmp$2;
        if (_$2 < _bind$4) {
          const m = _bind$3[_$2];
          _L: {
            const size = _M0MP210metascreen6triage4Wire9otherwise(_M0MP210metascreen6triage4Wire10as__number(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire9at__index(m, 1), () => _M0MP210metascreen6triage4Wire9at__index(m, 2))), () => _M0MP210metascreen6triage4Wire9index__of(_M0FP210metascreen6triage16semantic__digits, _M0MP210metascreen6triage4Wire7present(_M0MP210metascreen6triage4Wire9at__index(m, 1), (available_2) => _M0MP210metascreen6triage4Wire5lower(available_2))));
            if (_M0MP210metascreen6triage4Wire3gte(size, n)) {
              return _M0FP210metascreen6triage7missing();
            }
            if (_M0MP210metascreen6triage4Wire3lte(size, _M0FP210metascreen6triage3num(0)) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\d[,/.]\\d|(?:twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)[ -]|per (?:site|centre)|among|one arm|one group|at least|survived|died|completed|responded|relapsed|out of|developed|of them|evaluable|lost to|remaining|other cases|were excluded|healthy donors|年龄组|其中|余例", "i"), s)) {
              break _L;
            }
            const lead = _M0MP210metascreen6triage4Wire5slice(s, _M0FP210metascreen6triage3num(0), _M0MP210metascreen6triage4Wire5field(m, "index"));
            if (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("(?:a total of|included|analy[sz]ed|enrolled|studied|treated|reported (?:on )?|evaluated|series of|study of|cohort of|consisted of|comprised|纳入|分析|研究了|共)\\s*$", "i"), lead) && !(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^(?:(?:patients and )?methods?: |in total, |between \\d{4} and \\d{4}, )?$", "i"), lead) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:underwent|were transplanted|received|were included)\\b", "i"), s))) {
              break _L;
            }
            if (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:transplant\\w*|conditioning|HSCT|HCT|BMT|study|enrolled|included|retrospectiv\\w*|cohort)\\b|移植|纳入", "i"), s)) {
              break _L;
            }
            if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:of|from|and|or|remaining|surviving|evaluable|affected|responding|healthy|additional|another)\\b", "i"), _M0MP210metascreen6triage4Wire9at__index(m, 0))) {
              break _L;
            }
            _M0MP210metascreen6triage4Wire6append(candidates, _M0FP210metascreen6triage6object([{ _0: "i", _1: i }, { _0: "size", _1: size }]));
            break _L;
          }
          _tmp$2 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(candidates, "length")) || _M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(_M0FP210metascreen6triage8new__set(_M0MP210metascreen6triage4Wire4each(candidates, (c, _discard_) => _M0MP210metascreen6triage4Wire5field(c, "size"))), "size"), _M0FP210metascreen6triage3num(1))) {
    return _M0FP210metascreen6triage7missing();
  }
  const entry_3 = _M0MP210metascreen6triage4Wire9at__index(candidates, 0);
  const size = _M0MP210metascreen6triage4Wire5field(entry_3, "size");
  const indices = _M0MP210metascreen6triage4Wire4each(candidates, (c, _discard_) => _M0MP210metascreen6triage4Wire5field(c, "i"));
  if (!_M0MP210metascreen6triage4Wire3any(cited, (i, _discard_) => _M0MP210metascreen6triage4Wire8includes(indices, i)) || _M0MP210metascreen6triage4Wire3any(cited, (i, _discard_) => !_M0MP210metascreen6triage4Wire8includes(indices, i) && _M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(i, _M0FP210metascreen6triage3num(0)))) {
    return _M0FP210metascreen6triage7missing();
  }
  if (_M0MP210metascreen6triage4Wire3any(_M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire10match__all(all, _M0FP210metascreen6triage7pattern("\\bn\\s*[=:]\\s*(\\d+)", "ig"))), (m, _discard_) => _M0MP210metascreen6triage4Wire2gt(_M0MP210metascreen6triage4Wire10as__number(_M0MP210metascreen6triage4Wire9at__index(m, 1)), size)) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:and|plus|another|remaining|additional|with)\\s+(?:\\d+|one|two|three|four|five|six|seven|eight|nine)\\s+(?:[a-z]+ )?(?:patients|children|controls|cases)\\b", "i"), all)) {
    return _M0FP210metascreen6triage7missing();
  }
  return _M0FP210metascreen6triage14semantic__fact(_M0FP210metascreen6triage4text("N"), _M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0FP210metascreen6triage4text("研究方法列明总人数 "), size), _M0FP210metascreen6triage4text(" 例，低于项目统一下限 ")), n), _M0FP210metascreen6triage4text(" 例")), cited, indices, _M0FP210metascreen6triage4flag(false));
}
function _M0FP210metascreen6triage26semantic__endpoint__alerts(all) {
  const list_ = _M0FP210metascreen6triage7pattern("\\b(?:additional|secondary) (?:endpoints|outcomes) (?:were|were defined as|consisted of) ([^.;]+)(?=[.;])", "ig");
  return _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage28semantic__protected__outcome, _M0MP210metascreen6triage4Wire7rewrite(all, list_, (original, items) => {
    const parts = _M0MP210metascreen6triage4Wire4each(_M0MP210metascreen6triage4Wire5split(items, _M0FP210metascreen6triage7pattern(",\\s*(?:and )?|\\s+and\\s+", "i")), (x, _discard_) => _M0MP210metascreen6triage4Wire4trim(x));
    return _M0MP210metascreen6triage4Wire3gte(_M0MP210metascreen6triage4Wire5field(parts, "length"), _M0FP210metascreen6triage3num(2)) && _M0MP210metascreen6triage4Wire3all(parts, (x, _discard_) => _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^(?:(?:(?:overall|progression.free|disease.free|event.free) )?survival|(?:(?:non.relapse|treatment.related|transplant.related) )?mortality|relapse rate|time to (?:neutrophil recovery|platelet recovery|engraftment|recovery (?:in|for) (?:children|patients) with AKI))$", "i"), x)) ? _M0FP210metascreen6triage4text("listed outcomes") : original;
  })));
}
function _M0FP210metascreen6triage28semantic__unrelated__outcome(ctx, cited, valid, topics) {
  const lines = _M0MP210metascreen6triage4Wire5field(ctx, "lines");
  const all = _M0MP210metascreen6triage4Wire5field(ctx, "all");
  const safe = _M0MP210metascreen6triage4Wire7replace(all, _M0FP210metascreen6triage7pattern("\\bacute (?:gvhd|graft.versus.host disease)(?: \\(gvhd\\))?", "ig"), _M0FP210metascreen6triage4text("aGVHD"));
  if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage17eligible__outcome, all) || (_M0MP210metascreen6triage4Wire5truth(_M0FP210metascreen6triage26semantic__endpoint__alerts(safe)) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("among (?:other|several) endpoints|other adverse|spectrum of|other (?:outcomes?|toxicities)|such as|including but not limited", "i"), all))) {
    return _M0FP210metascreen6triage7missing();
  }
  const usable = _M0MP210metascreen6triage4Wire6select(valid, (i, _discard_) => !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:will|historical|planned|published|previously|from the literature|hypothesi[sz]e|designed to detect|sample size calculation)\\b", "i"), _M0MP210metascreen6triage4Wire4item(lines, i)));
  const facts = _M0FP210metascreen6triage4list([]);
  const _bind = _M0MP210metascreen6triage4Wire5items(_M0MP210metascreen6triage4Wire6concat(_M0MP210metascreen6triage4Wire8to__list(topics), _M0MP210metascreen6triage4Wire8to__list(_M0FP210metascreen6triage23semantic__extra__topics)));
  const _bind$2 = _bind.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const pair_4 = _bind[_];
      _L: {
        const rx = _M0MP210metascreen6triage4Wire9at__index(pair_4, 0);
        const name = _M0MP210metascreen6triage4Wire9at__index(pair_4, 1);
        const result = _M0MP210metascreen6triage4Wire4find(usable, (i, _discard_) => _M0MP210metascreen6triage4Wire13pattern__test(rx, _M0MP210metascreen6triage4Wire4item(lines, i)) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage16semantic__metric, _M0MP210metascreen6triage4Wire4item(lines, i)) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage18semantic__measured, _M0MP210metascreen6triage4Wire4item(lines, i)) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:to determine|to assess|to evaluate|to compare)\\b", "i"), _M0MP210metascreen6triage4Wire4item(lines, i)))));
        if (!_M0MP210metascreen6triage4Wire5truth(result)) {
          break _L;
        }
        const goal = _M0MP210metascreen6triage4Wire13pattern__test(rx, _M0MP210metascreen6triage4Wire9at__index(lines, 0)) ? _M0FP210metascreen6triage3num(0) : _M0MP210metascreen6triage4Wire4find(usable, (i, _discard_) => _M0MP210metascreen6triage4Wire2lt(i, result) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage17semantic__purpose, _M0MP210metascreen6triage4Wire4item(lines, i)) && _M0MP210metascreen6triage4Wire13pattern__test(rx, _M0MP210metascreen6triage4Wire4item(lines, i))));
        const pointers = _M0MP210metascreen6triage4Wire6select(cited, (i, _discard_) => _M0MP210metascreen6triage4Wire13pattern__test(rx, _M0MP210metascreen6triage4Wire4item(lines, i)));
        _M0MP210metascreen6triage4Wire6append(facts, _M0FP210metascreen6triage6object([{ _0: "rx", _1: rx }, { _0: "name", _1: name }, { _0: "result", _1: result }, { _0: "goal", _1: goal }, { _0: "pointers", _1: pointers }]));
        break _L;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const primary = _M0MP210metascreen6triage4Wire4find(facts, (f, _discard_) => _M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(f, "goal"), _M0FP210metascreen6triage7missing()) && _M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire5field(f, "pointers"), "length")));
  if (_M0MP210metascreen6triage4Wire5truth(primary) && _M0MP210metascreen6triage4Wire3all(cited, (i, _discard_) => _M0MP210metascreen6triage4Wire13pattern__test(_M0MP210metascreen6triage4Wire5field(primary, "rx"), _M0MP210metascreen6triage4Wire4item(lines, i)) || _M0MP210metascreen6triage4Wire2gt(i, _M0FP210metascreen6triage3num(0)) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("these (?:results|findings)|this (?:effect|endpoint|complication|adverse effect)|this study|primary outcome", "i"), _M0MP210metascreen6triage4Wire4item(lines, i)))) {
    return _M0FP210metascreen6triage14semantic__fact(_M0FP210metascreen6triage4text("O"), _M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0FP210metascreen6triage4text("题名或研究目标与定量结果均指向"), _M0MP210metascreen6triage4Wire5field(primary, "name")), _M0FP210metascreen6triage4text("，与目标并发症不符")), cited, _M0FP210metascreen6triage4list([_M0MP210metascreen6triage4Wire5field(primary, "goal"), _M0MP210metascreen6triage4Wire5field(primary, "result")]), _M0FP210metascreen6triage7missing());
  }
  const efficacy = _M0FP210metascreen6triage7pattern("efficacy|effectiveness|disease control|clinical outcomes?|treatment outcomes?|transplant outcomes?|value of|prognostic|outcome of|outcomes after|therapeutic results|survival|疗效|预后", "i");
  const goal = _M0MP210metascreen6triage4Wire4find(_M0MP210metascreen6triage4Wire6concat(_M0FP210metascreen6triage4list([_M0FP210metascreen6triage3num(0)]), _M0MP210metascreen6triage4Wire8to__list(usable)), (i, _discard_) => (!_M0MP210metascreen6triage4Wire5truth(i) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage17semantic__purpose, _M0MP210metascreen6triage4Wire4item(lines, i))) && _M0MP210metascreen6triage4Wire13pattern__test(efficacy, _M0MP210metascreen6triage4Wire4item(lines, i)));
  const survival = _M0FP210metascreen6triage7pattern("survival|mortality|relaps|disease.free|progression|recurrence|remission|生存|死亡|复发", "i");
  const outputs = _M0MP210metascreen6triage4Wire6select(usable, (i, _discard_) => _M0MP210metascreen6triage4Wire2gt(i, goal) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage16semantic__metric, _M0MP210metascreen6triage4Wire4item(lines, i)) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage18semantic__measured, _M0MP210metascreen6triage4Wire4item(lines, i)) && _M0MP210metascreen6triage4Wire13pattern__test(survival, _M0MP210metascreen6triage4Wire4item(lines, i)))));
  if (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(goal, _M0FP210metascreen6triage7missing()) && (_M0MP210metascreen6triage4Wire3gte(_M0MP210metascreen6triage4Wire5field(outputs, "length"), _M0FP210metascreen6triage3num(2)) && (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("safety|toxicit|tolerance|tolerability|complications?|side effects|adverse (?:effects|events)|morbidity", "i"), all) && (_M0MP210metascreen6triage4Wire3all(cited, (i, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(i, goal) || (_M0MP210metascreen6triage4Wire13pattern__test(survival, _M0MP210metascreen6triage4Wire4item(lines, i)) || _M0IP210metascreen6triage4WirePB2Eq5equal(i, _M0FP210metascreen6triage3num(0)) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("transplant|BMT|HSCT", "i"), _M0MP210metascreen6triage4Wire9at__index(lines, 0)))) && (_M0MP210metascreen6triage4Wire3any(outputs, (i, _discard_) => _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("mortality|relapse|remission|recurrence", "i"), _M0MP210metascreen6triage4Wire4item(lines, i))) && _M0MP210metascreen6triage4Wire3any(outputs, (i, _discard_) => _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("survival|disease.free", "i"), _M0MP210metascreen6triage4Wire4item(lines, i)))))))) {
    return _M0FP210metascreen6triage14semantic__fact(_M0FP210metascreen6triage4text("O"), _M0FP210metascreen6triage4text("题摘以疗效为研究问题，量化报告生存及复发、缓解或死亡等非目标结局"), cited, _M0MP210metascreen6triage4Wire6concat(_M0FP210metascreen6triage4list([goal]), _M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire5slice(outputs, _M0FP210metascreen6triage3num(0), _M0FP210metascreen6triage3num(4)))), _M0FP210metascreen6triage7missing());
  }
  return _M0FP210metascreen6triage7missing();
}
function _M0FP210metascreen6triage26semantic__single__exposure(ctx, cited, valid) {
  const lines = _M0MP210metascreen6triage4Wire5field(ctx, "lines");
  const all = _M0MP210metascreen6triage4Wire5field(ctx, "all");
  if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage29semantic__potential__contrast, all) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\d+(?:\\.\\d+)?\\s*(?:c?gy|mg\\/kg)?\\s*(?:-|to|or|and|versus|vs\\.?)\\s*\\d+(?:\\.\\d+)?\\s*(?:c?gy|mg\\/kg)|\\b(?:RIC|MAC|either|other patients|remaining patients|another group|instead of)\\b", "i"), all)) {
    return _M0FP210metascreen6triage7missing();
  }
  const conditioning = _M0FP210metascreen6triage7pattern("condition(?:ing|ed)|preparative regimen|myeloablat|预处理", "i");
  const only = _M0MP210metascreen6triage4Wire4find(valid, (i, _discard_) => _M0MP210metascreen6triage4Wire13pattern__test(conditioning, _M0MP210metascreen6triage4Wire4item(lines, i)) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("(?:all|every|each) (?:\\w+ )?(?:patients?|subjects?|recipients?|children|participants?) (?:were (?:given|treated|conditioned)|received|underwent)|(?:uniform|identical|same|single) (?:\\w+ )?(?:conditioning|preparative) (?:regimen|protocol)|全组均接受", "i"), _M0MP210metascreen6triage4Wire4item(lines, i)) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("busul(?:ph|f)an|TBI|total.body irradiation|白消安|全身照射", "i"), _M0MP210metascreen6triage4Wire4item(lines, i)) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage19semantic__ambiguity, _M0MP210metascreen6triage4Wire4item(lines, i)))));
  if (!_M0MP210metascreen6triage4Wire5truth(only)) {
    return _M0FP210metascreen6triage7missing();
  }
  const dose = _M0MP210metascreen6triage4Wire4find(valid, (i, _discard_) => _M0MP210metascreen6triage4Wire3lte(_M0FP210metascreen6triage3abs(_M0IP210metascreen6triage4WirePB3Sub3sub(i, only)), _M0FP210metascreen6triage3num(1)) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("busulfan|busulphan|TBI|total.body irradiation|白消安|全身照射", "i"), _M0MP210metascreen6triage4Wire4item(lines, i)) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\d+(?:\\.\\d+)?\\s*(?:c?gy|mg\\/kg|mg\\/m)", "i"), _M0MP210metascreen6triage4Wire4item(lines, i))));
  const unrelated = _M0FP210metascreen6triage7pattern("donor (?:type|source|relation|matching)|graft source|HLA match|related (?:vs|versus|or|and) unrelated|matched (?:vs|versus) mismatched|remission status|disease status|donor groups|移植物来源|供者类型", "i");
  const contrast = _M0MP210metascreen6triage4Wire4find(valid, (i, _discard_) => _M0MP210metascreen6triage4Wire13pattern__test(unrelated, _M0MP210metascreen6triage4Wire4item(lines, i)) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("compared|compari|difference|versus|groups|stratif|compared|影响|比较", "i"), _M0MP210metascreen6triage4Wire4item(lines, i)));
  if (!_M0MP210metascreen6triage4Wire5truth(dose) || (!_M0MP210metascreen6triage4Wire5truth(contrast) || !_M0MP210metascreen6triage4Wire3all(cited, (i, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(i, only) || (_M0IP210metascreen6triage4WirePB2Eq5equal(i, dose) || (_M0IP210metascreen6triage4WirePB2Eq5equal(i, contrast) || _M0IP210metascreen6triage4WirePB2Eq5equal(i, _M0FP210metascreen6triage3num(0)) && _M0MP210metascreen6triage4Wire13pattern__test(conditioning, _M0MP210metascreen6triage4Wire4item(lines, i))))))) {
    return _M0FP210metascreen6triage7missing();
  }
  return _M0FP210metascreen6triage14semantic__fact(_M0FP210metascreen6triage4text("C"), _M0FP210metascreen6triage4text("全组给药方案和剂量相同，研究比较的是供者或疾病状态"), cited, _M0FP210metascreen6triage4list([only, dose, contrast]), _M0FP210metascreen6triage7missing());
}
function _M0FP210metascreen6triage11cohort__hit(key, reason, cited, lines, input_broad) {
  const broad = _M0MP210metascreen6triage4Wire11default__to(input_broad, _M0FP210metascreen6triage4flag(false));
  return _M0FP210metascreen6triage6object([{ _0: "key", _1: key }, { _0: "reason", _1: reason }, { _0: "support", _1: _M0FP210metascreen6triage4flag(false) }, { _0: "broad", _1: broad }, { _0: "basis", _1: _M0FP210metascreen6triage4text("population_context") }, { _0: "indices", _1: _M0MP210metascreen6triage4Wire8to__list(_M0FP210metascreen6triage8new__set(_M0MP210metascreen6triage4Wire6concat(_M0MP210metascreen6triage4Wire6concat(_M0FP210metascreen6triage4list([_M0FP210metascreen6triage3num(0)]), _M0MP210metascreen6triage4Wire8to__list(cited)), _M0MP210metascreen6triage4Wire8to__list(lines)))) }]);
}
function _M0FP210metascreen6triage22cohort__clinical__case(ctx, cited, valid, plan) {
  const lines = _M0MP210metascreen6triage4Wire5field(ctx, "lines");
  const all = _M0MP210metascreen6triage4Wire5field(ctx, "all");
  if (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("个案|病例报告|case report", "i"), _M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire5field(plan, "clauses"), "D")) || (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage14cohort__series, _M0MP210metascreen6triage4Wire7replace(_M0MP210metascreen6triage4Wire7replace(all, _M0FP210metascreen6triage7pattern("one of our patients", "ig"), _M0FP210metascreen6triage4text("the case")), _M0FP210metascreen6triage7pattern("(?:no|without) (?:HLA[- ]matched |matched )?siblings", "ig"), _M0FP210metascreen6triage4text("no related donor"))) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:a series|plus a|randomi[sz]ed|case.control|case study of \\d+|two patients|other cases|cohort study|each patient|study group|age range|median age|mean age|n\\s*=|we identified|retrospective (?:review|study|analysis)|family members|three cases)\\b", "i"), all))) {
    return _M0FP210metascreen6triage7missing();
  }
  const description = _M0FP210metascreen6triage7pattern("\\b(?:this (?:article|paper|report) (?:reports|describes|presents)|we (?:here |herein )?(?:present|report|describe)|this is a report|here we|case (?:description|presentation|report)|the case of|is (?:reported|presented|described)|one of our patients)\\b", "i");
  const age = _M0FP210metascreen6triage7pattern("\\b(?:a|an) (?:\\d+|[a-z]+)[- ](?:yr|year|month|day|week)s?[- ]old (?:[a-z]+ )?(?:boy|girl|infant|man|woman|child|patient|male|female)\\b", "i");
  const one = _M0MP210metascreen6triage4Wire4find(valid, (i, _discard_) => _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage18cohort__individual, _M0MP210metascreen6triage4Wire4item(lines, i)) && (_M0MP210metascreen6triage4Wire13pattern__test(description, _M0MP210metascreen6triage4Wire4item(lines, i)) || _M0MP210metascreen6triage4Wire13pattern__test(age, _M0MP210metascreen6triage4Wire4item(lines, i)) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage17cohort__treatment, _M0MP210metascreen6triage4Wire4item(lines, i))));
  if (!_M0MP210metascreen6triage4Wire5truth(one)) {
    return _M0FP210metascreen6triage7missing();
  }
  const tx = _M0MP210metascreen6triage4Wire4find(valid, (i, _discard_) => _M0MP210metascreen6triage4Wire3gte(i, one) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage17cohort__treatment, _M0MP210metascreen6triage4Wire4item(lines, i)));
  const later = _M0MP210metascreen6triage4Wire4find(valid, (i, _discard_) => _M0MP210metascreen6triage4Wire2gt(i, one) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:the (?:child|patient|boy|girl|infant)|this (?:patient|child|boy|girl|case|infant)|he|his|she|her)\\b", "i"), _M0MP210metascreen6triage4Wire4item(lines, i)));
  const described = _M0MP210metascreen6triage4Wire9otherwise(_M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(description, _M0MP210metascreen6triage4Wire4item(lines, one))), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage18cohort__individual, _M0MP210metascreen6triage4Wire9at__index(lines, 0))));
  if (!_M0MP210metascreen6triage4Wire5truth(tx) || (!_M0MP210metascreen6triage4Wire5truth(described) || !_M0MP210metascreen6triage4Wire5truth(later) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("this (?:article|paper|report) (?:reports|describes) the case of", "i"), _M0MP210metascreen6triage4Wire4item(lines, one)))) {
    return _M0FP210metascreen6triage7missing();
  }
  if (!_M0MP210metascreen6triage4Wire3all(cited, (i, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(i, _M0FP210metascreen6triage3num(0)) || (_M0IP210metascreen6triage4WirePB2Eq5equal(i, one) || (_M0IP210metascreen6triage4WirePB2Eq5equal(i, tx) || (_M0IP210metascreen6triage4WirePB2Eq5equal(i, later) || (_M0MP210metascreen6triage4Wire13pattern__test(description, _M0MP210metascreen6triage4Wire4item(lines, i)) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage18cohort__individual, _M0MP210metascreen6triage4Wire4item(lines, i)))))))) {
    return _M0FP210metascreen6triage7missing();
  }
  return _M0FP210metascreen6triage11cohort__hit(_M0FP210metascreen6triage4text("D"), _M0FP210metascreen6triage4text("病例叙述明确指向一名受者，且有该患者的移植或治疗经过"), cited, _M0MP210metascreen6triage4Wire6concat(_M0FP210metascreen6triage4list([one, tx]), _M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire5truth(later) ? _M0FP210metascreen6triage4list([later]) : _M0FP210metascreen6triage4list([]))), _M0FP210metascreen6triage7missing());
}
function _M0FP210metascreen6triage24cohort__enrolled__adults(ctx, cited, valid) {
  const lines = _M0MP210metascreen6triage4Wire5field(ctx, "lines");
  const all = _M0MP210metascreen6triage4Wire5field(ctx, "all");
  if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage19cohort__age__strata, _M0MP210metascreen6triage4Wire7replace(all, _M0FP210metascreen6triage7pattern("children were (?:assigned|classified) (?:to |as )?risk", "ig"), _M0FP210metascreen6triage4text("baseline risk"))) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("age at (?:follow.up|diagnosis|evaluation)|donor age|adult.onset|childhood cancer survivors|survivors of childhood|age at interview|adult donors?|at final evaluation|aged (?:1[0-9]|20|21)(?:-| to )(?:1[0-9]|2[01])\\b", "i"), all)) {
    return _M0FP210metascreen6triage7missing();
  }
  const study = _M0MP210metascreen6triage4Wire4join(_M0MP210metascreen6triage4Wire4each(_M0MP210metascreen6triage4Wire6concat(_M0FP210metascreen6triage4list([_M0FP210metascreen6triage3num(0)]), _M0MP210metascreen6triage4Wire8to__list(valid)), (i, _discard_) => _M0MP210metascreen6triage4Wire7replace(_M0MP210metascreen6triage4Wire4item(lines, i), _M0FP210metascreen6triage7pattern("minor (?:mismatch\\w*|antigens?|toxicities|complications)|minority", "ig"), _M0FP210metascreen6triage4text("mismatch"))), _M0FP210metascreen6triage4text(" "));
  const range = _M0FP210metascreen6triage7pattern("\\b(?:aged?|ages)(?: at (?:HSCT|transplantation))?(?: of| was)?[ ,:=]*(?:\\d+(?:\\.\\d+)?\\s*(?:years?|yrs?)?[,; (]+)?(?:range[ ,:=]*)?(\\d{1,3}(?:\\.\\d+)?)\\s*(?:-|to)\\s*(\\d{1,3}(?:\\.\\d+)?)\\s*(?:years?|yrs?|[),;])", "i");
  const ages = _M0MP210metascreen6triage4Wire6select(_M0MP210metascreen6triage4Wire4each(valid, (i, _discard_) => _M0FP210metascreen6triage6object([{ _0: "i", _1: i }, { _0: "m", _1: _M0MP210metascreen6triage4Wire4exec(range, _M0MP210metascreen6triage4Wire4item(lines, i)) }])), (input_1, _discard_) => {
    const m = _M0MP210metascreen6triage4Wire5field(input_1, "m");
    const i = _M0MP210metascreen6triage4Wire5field(input_1, "i");
    return _M0MP210metascreen6triage4Wire5truth(m) && (_M0MP210metascreen6triage4Wire3lte(_M0MP210metascreen6triage4Wire10as__number(_M0MP210metascreen6triage4Wire9at__index(m, 1)), _M0MP210metascreen6triage4Wire10as__number(_M0MP210metascreen6triage4Wire9at__index(m, 2))) && (_M0MP210metascreen6triage4Wire3lte(_M0MP210metascreen6triage4Wire10as__number(_M0MP210metascreen6triage4Wire9at__index(m, 2)), _M0FP210metascreen6triage3num(120)) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("age at (?:study|follow.up|onset|diagnosis)|age of donors?|IQR|percentile|confidence interval|months old|at last contact|age at (?:assessment|survey)|donors? aged|age of onset", "i"), _M0MP210metascreen6triage4Wire4item(lines, i))));
  });
  if (_M0MP210metascreen6triage4Wire3any(ages, (input_2, _discard_) => {
    const m = _M0MP210metascreen6triage4Wire5field(input_2, "m");
    return _M0MP210metascreen6triage4Wire2lt(_M0MP210metascreen6triage4Wire10as__number(_M0MP210metascreen6triage4Wire9at__index(m, 2)), _M0FP210metascreen6triage3num(22));
  })) {
    return _M0FP210metascreen6triage7missing();
  }
  const pediatric = _M0FP210metascreen6triage7pattern("\\b(?:p[ae]+diatric|child(?:ren|hood)?|infant|adolescen\\w*|neonatal|AYA|minor|youth)\\b", "i");
  const adults = _M0FP210metascreen6triage7pattern("\\b(?:adult (?:patients?|subjects?|participants?|recipients?|AML|MDS|(?:acute|chronic) \\w+ leuka?emia)|[1-9]\\d* adults?|adults (?:with|receiving|treated|undergoing))\\b", "i");
  if (_M0MP210metascreen6triage4Wire13pattern__test(pediatric, study)) {
    const pooled = _M0MP210metascreen6triage4Wire4find(valid, (i, _discard_) => _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b\\d+ patients (?:were )?adults\\b", "i"), _M0MP210metascreen6triage4Wire4item(lines, i)));
    const children = _M0MP210metascreen6triage4Wire4find(valid, (i, _discard_) => _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b\\d+ children (?:were assigned|were classified|were included)\\b", "i"), _M0MP210metascreen6triage4Wire4item(lines, i)));
    const r = _M0MP210metascreen6triage4Wire4find(ages, (input_3, _discard_) => {
      const i = _M0MP210metascreen6triage4Wire5field(input_3, "i");
      const m = _M0MP210metascreen6triage4Wire5field(input_3, "m");
      return _M0MP210metascreen6triage4Wire8includes(cited, i) && (_M0MP210metascreen6triage4Wire3lte(_M0MP210metascreen6triage4Wire10as__number(_M0MP210metascreen6triage4Wire9at__index(m, 1)), _M0FP210metascreen6triage3num(21)) && (_M0MP210metascreen6triage4Wire3gte(_M0MP210metascreen6triage4Wire10as__number(_M0MP210metascreen6triage4Wire9at__index(m, 2)), _M0FP210metascreen6triage3num(22)) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage17cohort__treatment, _M0MP210metascreen6triage4Wire4item(lines, i))));
    });
    if (!_M0MP210metascreen6triage4Wire5truth(r) || (!_M0MP210metascreen6triage4Wire5truth(pooled) || (!_M0MP210metascreen6triage4Wire5truth(children) || (_M0MP210metascreen6triage4Wire13pattern__test(pediatric, _M0MP210metascreen6triage4Wire9at__index(lines, 0)) || _M0MP210metascreen6triage4Wire3any(valid, (i, _discard_) => _M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(i, children) && _M0MP210metascreen6triage4Wire13pattern__test(pediatric, _M0MP210metascreen6triage4Wire4item(lines, i))))))) {
      return _M0FP210metascreen6triage7missing();
    }
    const combined = _M0MP210metascreen6triage4Wire4find(valid, (i, _discard_) => _M0MP210metascreen6triage4Wire2gt(i, children) && (_M0MP210metascreen6triage4Wire2gt(i, pooled) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("(?:overall|cumulative incidence|all patients|patients at risk|\\d+%)", "i"), _M0MP210metascreen6triage4Wire4item(lines, i))));
    if (_M0MP210metascreen6triage4Wire5truth(combined) && _M0MP210metascreen6triage4Wire3all(cited, (i, _discard_) => _M0MP210metascreen6triage4Wire8includes(_M0FP210metascreen6triage4list([_M0FP210metascreen6triage3num(0), _M0MP210metascreen6triage4Wire5field(r, "i"), pooled, children]), i))) {
      return _M0FP210metascreen6triage11cohort__hit(_M0FP210metascreen6triage4text("P"), _M0FP210metascreen6triage4text("明确包含成人和儿童，儿童人数仅用于基线分类，题摘未分报结局"), cited, _M0FP210metascreen6triage4list([_M0MP210metascreen6triage4Wire5field(r, "i"), pooled, children, combined]), _M0FP210metascreen6triage4flag(true));
    }
    return _M0FP210metascreen6triage7missing();
  }
  const adult_index = _M0MP210metascreen6triage4Wire4find(valid, (i, _discard_) => _M0MP210metascreen6triage4Wire13pattern__test(adults, _M0MP210metascreen6triage4Wire4item(lines, i)) && ((_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage11cohort__own, _M0MP210metascreen6triage4Wire4item(lines, i)) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("focus on adult|in adult patients", "i"), _M0MP210metascreen6triage4Wire4item(lines, i))) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("excluded|not eligible|no adult|unlike|not in adult|compared with adults|previously|background|adult donor", "i"), _M0MP210metascreen6triage4Wire4item(lines, i))));
  if ((_M0MP210metascreen6triage4Wire5truth(adult_index) || _M0MP210metascreen6triage4Wire13pattern__test(adults, _M0MP210metascreen6triage4Wire9at__index(lines, 0))) && (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("younger than (?:18|21|22)|age strata|age groups|mixed age|age stratifi|[<≤]\\s*(?:21|18) years", "i"), all) && _M0MP210metascreen6triage4Wire3all(cited, (i, _discard_) => !_M0MP210metascreen6triage4Wire5truth(i) || (_M0MP210metascreen6triage4Wire13pattern__test(adults, _M0MP210metascreen6triage4Wire4item(lines, i)) || _M0MP210metascreen6triage4Wire3any(ages, (r, _discard_$2) => _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "i"), i)))))) {
    const r = _M0MP210metascreen6triage4Wire4find(ages, (input_4, _discard_) => {
      const i = _M0MP210metascreen6triage4Wire5field(input_4, "i");
      return _M0MP210metascreen6triage4Wire8includes(cited, i) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage15cohort__patient, _M0MP210metascreen6triage4Wire4item(lines, i)) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage17cohort__treatment, _M0MP210metascreen6triage4Wire4item(lines, i)));
    });
    if (_M0MP210metascreen6triage4Wire5truth(r) && (_M0MP210metascreen6triage4Wire3lte(_M0MP210metascreen6triage4Wire10as__number(_M0MP210metascreen6triage4Wire9at__index(_M0MP210metascreen6triage4Wire5field(r, "m"), 1)), _M0FP210metascreen6triage3num(21)) && _M0MP210metascreen6triage4Wire3gte(_M0MP210metascreen6triage4Wire10as__number(_M0MP210metascreen6triage4Wire9at__index(_M0MP210metascreen6triage4Wire5field(r, "m"), 2)), _M0FP210metascreen6triage3num(22)))) {
      return _M0FP210metascreen6triage11cohort__hit(_M0FP210metascreen6triage4text("P"), _M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0FP210metascreen6triage4text("年龄范围 "), _M0MP210metascreen6triage4Wire9at__index(_M0MP210metascreen6triage4Wire5field(r, "m"), 1)), _M0FP210metascreen6triage4text("–")), _M0MP210metascreen6triage4Wire9at__index(_M0MP210metascreen6triage4Wire5field(r, "m"), 2)), _M0FP210metascreen6triage4text(" 岁，题摘未分报儿童结局")), cited, _M0FP210metascreen6triage4list([_M0MP210metascreen6triage4Wire5field(r, "i")]), _M0FP210metascreen6triage4flag(true));
    }
    if (_M0MP210metascreen6triage4Wire5truth(adult_index) && ((!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(ages, "length")) || _M0MP210metascreen6triage4Wire3all(ages, (input_5, _discard_) => {
      const m = _M0MP210metascreen6triage4Wire5field(input_5, "m");
      return _M0MP210metascreen6triage4Wire3gte(_M0MP210metascreen6triage4Wire10as__number(_M0MP210metascreen6triage4Wire9at__index(m, 1)), _M0FP210metascreen6triage3num(22));
    })) && ((_M0MP210metascreen6triage4Wire13pattern__test(adults, _M0MP210metascreen6triage4Wire9at__index(lines, 0)) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b\\d+ adult (?:patients|recipients|subjects)\\b", "i"), _M0MP210metascreen6triage4Wire4item(lines, adult_index))) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("previously (?:used|investigated) in pediatric patients.{0,200}included in (?:our|this) study", "i"), all)))) {
      return _M0FP210metascreen6triage11cohort__hit(_M0FP210metascreen6triage4text("P"), _M0FP210metascreen6triage4text("本研究明确纳入成人，未将既往研究或非年龄亚组视为儿童结果"), cited, _M0FP210metascreen6triage4list([adult_index]), _M0FP210metascreen6triage4flag(true));
    }
  }
  return _M0FP210metascreen6triage7missing();
}
function _M0FP210metascreen6triage13cohort__num__(x) {
  return _M0MP210metascreen6triage4Wire9otherwise(_M0MP210metascreen6triage4Wire10as__number(x), () => _M0MP210metascreen6triage4Wire9index__of(_M0FP210metascreen6triage16cohort__numerals, _M0MP210metascreen6triage4Wire5lower(x)));
}
function _M0FP210metascreen6triage14cohort__counts(s) {
  const a = _M0MP210metascreen6triage4Wire7rewrite(s, _M0FP210metascreen6triage7pattern("^(?:[A-Za-z][A-Za-z ]+: )?([A-Z])([a-z]+) ", ""), (v, _discard_) => _M0MP210metascreen6triage4Wire5lower(v));
  return _M0MP210metascreen6triage4Wire4each(_M0MP210metascreen6triage4Wire6select(_M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire10match__all(a, _M0FP210metascreen6triage13cohort__words)), (m, _discard_) => !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("[a-z0-9,-]$", "i"), _M0MP210metascreen6triage4Wire5slice(a, _M0FP210metascreen6triage3num(0), _M0MP210metascreen6triage4Wire5field(m, "index")))), (m, _discard_) => _M0FP210metascreen6triage13cohort__num__(_M0MP210metascreen6triage4Wire9at__index(m, 1)));
}
function _M0FP210metascreen6triage21cohort__small__cohort(ctx, cited, valid, n) {
  const lines = _M0MP210metascreen6triage4Wire5field(ctx, "lines");
  const all = _M0MP210metascreen6triage4Wire5field(ctx, "all");
  const trial = _M0MP210metascreen6triage4Wire7replace(all, _M0FP210metascreen6triage7pattern("graft[ -]versus[ -]host", "ig"), _M0FP210metascreen6triage4text("GVHD"));
  if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:cases? and controls?|controls?|versus|matched pairs|two (?:cohorts|groups|arms)|subgroup|subset|either group|another group|the other|remaining|additional (?:children|cases|patients)|randomi[sz]ed|divided into|in each (?:arm|cohort)|per (?:treatment|institution|hospital)|from a cohort|of (?:the |all )?\\d+ (?:\\w+ )?patients|hundred|thousand)\\b", "i"), trial)) {
    return _M0FP210metascreen6triage7missing();
  }
  const count_list = _M0MP210metascreen6triage4Wire6expand(lines, (x, _discard_) => _M0FP210metascreen6triage14cohort__counts(x));
  if (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(count_list, "length")) || _M0MP210metascreen6triage4Wire3gte(_M0FP210metascreen6triage7js__max(_M0MP210metascreen6triage4Wire8to__list(count_list)), n)) {
    return _M0FP210metascreen6triage7missing();
  }
  const size = _M0FP210metascreen6triage7js__max(_M0MP210metascreen6triage4Wire8to__list(count_list));
  if (_M0MP210metascreen6triage4Wire3lte(size, _M0FP210metascreen6triage3num(0)) || _M0MP210metascreen6triage4Wire3any(_M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire10match__all(all, _M0FP210metascreen6triage7pattern("\\bn\\s*[=:]\\s*(\\d+)", "ig"))), (m, _discard_) => _M0MP210metascreen6triage4Wire2gt(_M0MP210metascreen6triage4Wire10as__number(_M0MP210metascreen6triage4Wire9at__index(m, 1)), size))) {
    return _M0FP210metascreen6triage7missing();
  }
  if (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire9at__index(_M0FP210metascreen6triage14cohort__counts(_M0MP210metascreen6triage4Wire9at__index(lines, 0)), 0), _M0FP210metascreen6triage3num(2)) && (_M0IP210metascreen6triage4WirePB2Eq5equal(size, _M0FP210metascreen6triage3num(2)) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:in|of|for) two (?:patients|children|cases|infants)\\b", "i"), _M0MP210metascreen6triage4Wire9at__index(lines, 0)))) {
    const pair = _M0MP210metascreen6triage4Wire4find(valid, (i, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire11match__text(_M0MP210metascreen6triage4Wire4item(lines, i), _M0FP210metascreen6triage7pattern("\\b\\d+[- ](?:months?|years?|yrs?)[- ]old (?:boy|girl|male|female|infant|child|patient)\\b", "ig")), () => _M0FP210metascreen6triage4list([])), "length"), _M0FP210metascreen6triage3num(2)) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage17cohort__treatment, _M0MP210metascreen6triage4Wire4item(lines, i)));
    const both = _M0MP210metascreen6triage4Wire4find(valid, (i, _discard_) => _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("both (?:patients|children|infants|cases)", "i"), _M0MP210metascreen6triage4Wire4item(lines, i)));
    if (_M0MP210metascreen6triage4Wire5truth(pair) && (_M0MP210metascreen6triage4Wire5truth(both) && _M0MP210metascreen6triage4Wire3all(cited, (i, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(i, _M0FP210metascreen6triage3num(0)) || (_M0IP210metascreen6triage4WirePB2Eq5equal(i, pair) || _M0IP210metascreen6triage4WirePB2Eq5equal(i, both))))) {
      return _M0FP210metascreen6triage11cohort__hit(_M0FP210metascreen6triage4text("N"), _M0IP210metascreen6triage4WirePB3Add3add(_M0FP210metascreen6triage4text("题名与方法逐例说明共 2 例，低于统一样本下限 "), n), cited, _M0FP210metascreen6triage4list([pair, both]), _M0FP210metascreen6triage7missing());
    }
  }
  const i = _M0MP210metascreen6triage4Wire4find(valid, (i$2, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(_M0FP210metascreen6triage14cohort__counts(_M0MP210metascreen6triage4Wire4item(lines, i$2)), "length"), _M0FP210metascreen6triage3num(1)) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire9at__index(_M0FP210metascreen6triage14cohort__counts(_M0MP210metascreen6triage4Wire4item(lines, i$2)), 0), size) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("(?:were (?:enrolled|included|studied)|are reported here|constituted the study population|were recruited|were eligible for this study)\\b", "i"), _M0MP210metascreen6triage4Wire4item(lines, i$2)) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("following \\d+|lost to|among|after excluding|only \\d+|complet|survivors|died|of these|healthy controls|additional|other patients|\\b(?:excluded|in each|per group|one group|evaluable|responders|initially|remained|at least)\\b", "i"), _M0MP210metascreen6triage4Wire4item(lines, i$2)))));
  if (!_M0MP210metascreen6triage4Wire5truth(i) || !_M0MP210metascreen6triage4Wire3all(cited, (j, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(j, _M0FP210metascreen6triage3num(0)) || (_M0IP210metascreen6triage4WirePB2Eq5equal(j, i) || _M0MP210metascreen6triage4Wire8includes(_M0FP210metascreen6triage14cohort__counts(_M0MP210metascreen6triage4Wire4item(lines, j)), size)))) {
    return _M0FP210metascreen6triage7missing();
  }
  const confirm = _M0MP210metascreen6triage4Wire4find(valid, (j, _discard_) => _M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(j, i) && (_M0MP210metascreen6triage4Wire8includes(_M0FP210metascreen6triage14cohort__counts(_M0MP210metascreen6triage4Wire4item(lines, j)), size) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("(?:all (?:\\d+|\\w+) (?:patients|recipients|children)|of the (?:\\d+|\\w+) (?:patients|recipients|children))", "i"), _M0MP210metascreen6triage4Wire4item(lines, j))));
  if (_M0MP210metascreen6triage4Wire5truth(confirm)) {
    return _M0FP210metascreen6triage11cohort__hit(_M0FP210metascreen6triage4text("N"), _M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0FP210metascreen6triage4text("入组人数和结局分母相互印证，共 "), size), _M0FP210metascreen6triage4text(" 例，低于统一下限 ")), n), cited, _M0FP210metascreen6triage4list([i, confirm]), _M0FP210metascreen6triage7missing());
  }
  return _M0FP210metascreen6triage7missing();
}
function _M0FP210metascreen6triage16cohort__source__(i, s) {
  return _M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(_M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire2gt(i, _M0FP210metascreen6triage3num(0))), () => _M0FP210metascreen6triage4flag(!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage8borrowed, s))), () => _M0FP210metascreen6triage4flag(!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage18cohort__non__index, s)));
}
function _M0FP210metascreen6triage16cohort__evidence(ctx, plan, key, cited) {
  if (!_M0MP210metascreen6triage4Wire8includes(_M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("D"), _M0FP210metascreen6triage4text("N"), _M0FP210metascreen6triage4text("P")]), key)) {
    return _M0FP210metascreen6triage7missing();
  }
  const valid = _M0MP210metascreen6triage4Wire6select(_M0MP210metascreen6triage4Wire4each(_M0MP210metascreen6triage4Wire5field(ctx, "lines"), (s, i) => _M0MP210metascreen6triage4Wire5truth(_M0FP210metascreen6triage16cohort__source__(i, s)) ? i : _M0FP210metascreen6triage3num(0)), (x, _discard_) => _M0MP210metascreen6triage4Wire5truth(x));
  if (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(valid, "length")) || _M0MP210metascreen6triage4Wire3any(cited, (i, _discard_) => _M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(i, _M0FP210metascreen6triage3num(0)) && !_M0MP210metascreen6triage4Wire8includes(valid, i))) {
    return _M0FP210metascreen6triage7missing();
  }
  if (_M0IP210metascreen6triage4WirePB2Eq5equal(key, _M0FP210metascreen6triage4text("D"))) {
    return _M0FP210metascreen6triage22cohort__clinical__case(ctx, cited, valid, plan);
  }
  if (_M0IP210metascreen6triage4WirePB2Eq5equal(key, _M0FP210metascreen6triage4text("N"))) {
    return _M0FP210metascreen6triage21cohort__small__cohort(ctx, cited, valid, _M0MP210metascreen6triage4Wire5field(plan, "minimumCount"));
  }
  return _M0FP210metascreen6triage24cohort__enrolled__adults(ctx, cited, valid);
}
function _M0FP210metascreen6triage26semantic__actual__exposure(ctx, plan, cited, valid) {
  const lines = _M0MP210metascreen6triage4Wire5field(ctx, "lines");
  const all = _M0MP210metascreen6triage4Wire5field(ctx, "all");
  const other = _M0FP210metascreen6triage7pattern("\\b(?:busul(?:ph|f)an|bu|bu.?cy|cy.?bu|bu.?flu|flu.?bu|bulsulfan|myleran|busilvex|busulfex)\\b|白消安|马利兰", "i");
  if (_M0MP210metascreen6triage4Wire13pattern__test(other, all) || (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage29semantic__potential__contrast, all) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:also received|additional irradiation|boost|total lymphoid|partial body|per fraction|per day|twice daily|fraction size|per session|dose rate|cranial|testicular|and.or|other doses?|alternatives?|others received|additional treatment|some patients|remaining|one group|low and high|other patients)\\b|(?:x|×)\\s*\\d+\\s*c?gy|\\d+\\s*c?gy\\s*(?:x|×)\\s*\\d+|每次|分次剂量", "i"), all))) {
    return _M0FP210metascreen6triage7missing();
  }
  const radiation = _M0FP210metascreen6triage7pattern("\\b(?:TBI|total.body irradiation)\\b|全身照射", "i");
  const own_dose = _M0FP210metascreen6triage7pattern("(?:all (?:patients|children|subjects|recipients)|entire cohort|conditioning regimen|preparative regimen|were conditioned|patients received|transplantation strategy|全组|预处理)", "i");
  const explicit = _M0FP210metascreen6triage7pattern("total dose|single dose|total (?:of )?\\d|single.fraction|cumulative dose|总剂量|单次照射", "i");
  const levels = (s) => _M0MP210metascreen6triage4Wire4each(_M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire10match__all(s, _M0FP210metascreen6triage7pattern("(\\d+(?:\\.\\d+)?)\\s*(c?gy)\\b", "ig"))), (m, _discard_) => _M0MP210metascreen6triage4Wire11divided__by(_M0MP210metascreen6triage4Wire10as__number(_M0MP210metascreen6triage4Wire9at__index(m, 1)), _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire9at__index(m, 2), "length"), _M0FP210metascreen6triage3num(3)) ? _M0FP210metascreen6triage3num(100) : _M0FP210metascreen6triage3num(1)));
  const doses = levels(all);
  if (_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(doses, "length")) && (_M0MP210metascreen6triage4Wire13pattern__test(radiation, all) && (_M0MP210metascreen6triage4Wire2gt(_M0FP210metascreen6triage7js__min(_M0MP210metascreen6triage4Wire8to__list(doses)), _M0FP210metascreen6triage3num(0)) && (_M0MP210metascreen6triage4Wire2lt(_M0FP210metascreen6triage7js__max(_M0MP210metascreen6triage4Wire8to__list(doses)), _M0MP210metascreen6triage4Wire5field(plan, "minimum")) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\/\\s*(?:min|h|d|s)\\b|fractions? of|dose per", "i"), all))))) {
    const i = _M0MP210metascreen6triage4Wire4find(valid, (i$2, _discard_) => _M0MP210metascreen6triage4Wire13pattern__test(radiation, _M0MP210metascreen6triage4Wire4item(lines, i$2)) && (_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(levels(_M0MP210metascreen6triage4Wire4item(lines, i$2)), "length")) && (_M0MP210metascreen6triage4Wire13pattern__test(explicit, _M0MP210metascreen6triage4Wire4item(lines, i$2)) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage19semantic__ambiguity, _M0MP210metascreen6triage4Wire4item(lines, i$2)))));
    const own = _M0MP210metascreen6triage4Wire4find(valid, (j, _discard_) => _M0MP210metascreen6triage4Wire3lte(_M0FP210metascreen6triage3abs(_M0IP210metascreen6triage4WirePB3Sub3sub(i, j)), _M0FP210metascreen6triage3num(1)) && (_M0MP210metascreen6triage4Wire13pattern__test(own_dose, _M0MP210metascreen6triage4Wire4item(lines, j)) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage19semantic__ambiguity, _M0MP210metascreen6triage4Wire4item(lines, j))));
    if (_M0MP210metascreen6triage4Wire5truth(i) && (_M0MP210metascreen6triage4Wire5truth(own) && _M0MP210metascreen6triage4Wire3all(cited, (j, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(j, i) || (_M0IP210metascreen6triage4WirePB2Eq5equal(j, own) || _M0IP210metascreen6triage4WirePB2Eq5equal(j, _M0FP210metascreen6triage3num(0)) && _M0MP210metascreen6triage4Wire13pattern__test(radiation, _M0MP210metascreen6triage4Wire4item(lines, j)))))) {
      return _M0FP210metascreen6triage14semantic__fact(_M0FP210metascreen6triage4text("I"), _M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0FP210metascreen6triage4text("研究预处理明确给出的全身照射总剂量低于 "), _M0MP210metascreen6triage4Wire5field(plan, "minimum")), _M0FP210metascreen6triage4text(" Gy，未见白消安替代组")), cited, _M0FP210metascreen6triage4list([i, own]), _M0FP210metascreen6triage7missing());
    }
  }
  if (_M0MP210metascreen6triage4Wire13pattern__test(radiation, all) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("irradiation|radiotherapy|(?:different|two|alternative|multiple|various) regimens|second conditioning|other treatment|either|versus|\\bvs\\b|several (?:patients|subjects)", "i"), all)) {
    return _M0FP210metascreen6triage7missing();
  }
  const drug = _M0FP210metascreen6triage7pattern("\\b(?:treosulfan|melphalan|fludarabine|etoposide|thiotepa|cyclophosphamide|carboplatin|carmustine|cytarabine|cladribine|alemtuzumab|rituximab)\\b", "ig");
  const i = _M0MP210metascreen6triage4Wire4find(valid, (i$2, _discard_) => _M0MP210metascreen6triage4Wire13pattern__test(own_dose, _M0MP210metascreen6triage4Wire4item(lines, i$2)) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("consisted (?:only )?of|comprised|combination of|all (?:patients|children|subjects|recipients) received|均接受", "i"), _M0MP210metascreen6triage4Wire4item(lines, i$2)) && (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage19semantic__ambiguity, _M0MP210metascreen6triage4Wire4item(lines, i$2)) && (_M0MP210metascreen6triage4Wire3gte(_M0MP210metascreen6triage4Wire5field(_M0FP210metascreen6triage8new__set(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire11match__text(_M0MP210metascreen6triage4Wire5lower(_M0MP210metascreen6triage4Wire4item(lines, i$2)), drug), () => _M0FP210metascreen6triage4list([]))), "size"), _M0FP210metascreen6triage3num(2)) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("mg\\/(?:kg|m)|with|and|plus", "i"), _M0MP210metascreen6triage4Wire4item(lines, i$2))))));
  if (_M0MP210metascreen6triage4Wire5truth(i) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("conditioning|preparative|预处理", "i"), _M0MP210metascreen6triage4Wire4item(lines, i)) && (_M0MP210metascreen6triage4Wire8includes(cited, i) && _M0MP210metascreen6triage4Wire3all(cited, (j, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(j, i) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("conditioning|preparative|transplant|预处理", "i"), _M0MP210metascreen6triage4Wire4item(lines, j)))))) {
    return _M0FP210metascreen6triage14semantic__fact(_M0FP210metascreen6triage4text("I"), _M0FP210metascreen6triage4text("明确列出的全组预处理组合不含目标药物或全身照射"), cited, _M0FP210metascreen6triage4list([i]), _M0FP210metascreen6triage7missing());
  }
  return _M0FP210metascreen6triage7missing();
}
function _M0FP210metascreen6triage26semantic__regimen__details(ctx, plan, key, cited, valid) {
  const all = _M0MP210metascreen6triage4Wire5field(ctx, "all");
  const lines = _M0MP210metascreen6triage4Wire5field(ctx, "lines");
  const study = _M0MP210metascreen6triage4Wire7replace(all, _M0FP210metascreen6triage7pattern("graft[ -]versus[ -]host", "ig"), _M0FP210metascreen6triage4text("GVHD"));
  const setting = _M0FP210metascreen6triage7pattern("preparation|preparative|condition(?:ing|ed)|transplant\\w*|myeloablative|预处理", "i");
  const radiation = _M0FP210metascreen6triage7pattern("\\bTBI\\b|total.body irradiat|全身照射", "i");
  const busulfan = _M0FP210metascreen6triage7pattern("\\bbusul(?:ph|f)an\\b|\\b(?:bu|bu.?cy|cy.?bu|bu.?flu|flu.?bu|busilvex|busulfex|myleran|bucy\\d*|buflu\\d*)\\b|白消安|马利兰", "i");
  const alternatives = _M0FP210metascreen6triage7pattern("\\b(?:alternatives?|instead of|randomi[sz]ed|other (?:conditioning|regimens|preparative|patients|children)|different regimens|several regimens|two (?:treatments|regimens|arms)|either|remaining|control arm|some patients|more than one|most common|majority|various|combined with or without|with or without|versus|vs|additional conditioning|both regimens|in the other|in the remaining)\\b", "i");
  if (_M0MP210metascreen6triage4Wire13pattern__test(alternatives, study)) {
    return _M0FP210metascreen6triage7missing();
  }
  if (_M0IP210metascreen6triage4WirePB2Eq5equal(key, _M0FP210metascreen6triage4text("I"))) {
    if (_M0MP210metascreen6triage4Wire13pattern__test(busulfan, all)) {
      return _M0FP210metascreen6triage7missing();
    }
    if (_M0MP210metascreen6triage4Wire13pattern__test(radiation, all)) {
      const rx = _M0FP210metascreen6triage7pattern("(?:TBI|total.body irradiation|全身照射)(?: dose)?[ :=(]*(\\d+(?:\\.\\d+)?)\\s*\\(\\s*(?:range[ ,:]*)?(\\d+(?:\\.\\d+)?)\\s*(?:-|to)\\s*(\\d+(?:\\.\\d+)?)\\s*\\)\\s*(c?gy)\\b", "i");
      const matches = _M0MP210metascreen6triage4Wire6select(_M0MP210metascreen6triage4Wire4each(valid, (i, _discard_) => _M0FP210metascreen6triage6object([{ _0: "m", _1: _M0MP210metascreen6triage4Wire4exec(rx, _M0MP210metascreen6triage4Wire4item(lines, i)) }, { _0: "i", _1: i }])), (x, _discard_) => _M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(x, "m")));
      if (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(matches, "length"), _M0FP210metascreen6triage3num(1)) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("dose rate|fractions?|split|per day|daily|twice|boost|divided|additional (?:TBI|irradiation)|\\/min|\\bx\\s*\\d+|\\d+ *[x×] *\\d+", "i"), _M0MP210metascreen6triage4Wire4item(lines, _M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire9at__index(matches, 0), "i")))) {
        return _M0FP210metascreen6triage7missing();
      }
      const entry_5 = _M0MP210metascreen6triage4Wire9at__index(matches, 0);
      const i = _M0MP210metascreen6triage4Wire5field(entry_5, "i");
      const m = _M0MP210metascreen6triage4Wire5field(entry_5, "m");
      const rest = _M0MP210metascreen6triage4Wire7replace(all, _M0MP210metascreen6triage4Wire9at__index(m, 0), _M0FP210metascreen6triage4text(""));
      if (!_M0MP210metascreen6triage4Wire13pattern__test(setting, _M0MP210metascreen6triage4Wire4item(lines, i)) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\d\\s*\\)?\\s*c?gy\\b|per fraction|dose rate|additional irradiation|total lymphoid irradiation|cranial boost|fractions? of", "i"), rest)) {
        return _M0FP210metascreen6triage7missing();
      }
      const unit = _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5lower(_M0MP210metascreen6triage4Wire9at__index(m, 4)), _M0FP210metascreen6triage4text("cgy")) ? _M0FP210metascreen6triage3num(100) : _M0FP210metascreen6triage3num(1);
      const entry_6 = _M0MP210metascreen6triage4Wire4each(_M0MP210metascreen6triage4Wire5slice(m, _M0FP210metascreen6triage3num(1), _M0FP210metascreen6triage3num(4)), (v, _discard_) => _M0MP210metascreen6triage4Wire11divided__by(_M0MP210metascreen6triage4Wire10as__number(v), unit));
      const central = _M0MP210metascreen6triage4Wire9at__index(entry_6, 0);
      const low = _M0MP210metascreen6triage4Wire9at__index(entry_6, 1);
      const high = _M0MP210metascreen6triage4Wire9at__index(entry_6, 2);
      if (_M0MP210metascreen6triage4Wire2gt(low, _M0FP210metascreen6triage3num(0)) && (_M0MP210metascreen6triage4Wire3lte(low, central) && (_M0MP210metascreen6triage4Wire3lte(central, high) && (_M0MP210metascreen6triage4Wire2lt(high, _M0MP210metascreen6triage4Wire5field(plan, "minimum")) && (_M0MP210metascreen6triage4Wire8includes(cited, i) && _M0MP210metascreen6triage4Wire3all(cited, (j, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(j, i) || _M0MP210metascreen6triage4Wire13pattern__test(radiation, _M0MP210metascreen6triage4Wire4item(lines, j)))))))) {
        return _M0FP210metascreen6triage14semantic__fact(_M0FP210metascreen6triage4text("I"), _M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0FP210metascreen6triage4text("全身照射剂量范围 "), low), _M0FP210metascreen6triage4text("–")), high), _M0FP210metascreen6triage4text(" Gy，最高剂量低于 ")), _M0MP210metascreen6triage4Wire5field(plan, "minimum")), _M0FP210metascreen6triage4text(" Gy，题摘无白消安组")), cited, _M0FP210metascreen6triage4list([i]), _M0FP210metascreen6triage7missing());
      }
      return _M0FP210metascreen6triage7missing();
    }
    if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("irradiation|radiotherapy|TBI|total.body|separate (?:cohort|groups)|other agents|in addition to|supplemented with", "i"), all)) {
      return _M0FP210metascreen6triage7missing();
    }
    const combos = _M0FP210metascreen6triage7pattern("\\b(?:treosulfan|melphalan|fludarabine|etoposide|cyclophosphamide|thiotepa|carboplatin|cytarabine|carmustine|clofarabine|idarubicin|alemtuzumab|rituximab|ATG)\\b", "ig");
    const i = _M0MP210metascreen6triage4Wire4find(valid, (j, _discard_) => {
      const s = _M0MP210metascreen6triage4Wire4item(lines, j);
      const drugs = _M0FP210metascreen6triage8new__set(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire11match__text(_M0MP210metascreen6triage4Wire5lower(s), combos), () => _M0FP210metascreen6triage4list([])));
      return _M0MP210metascreen6triage4Wire3gte(_M0MP210metascreen6triage4Wire5field(drugs, "size"), _M0FP210metascreen6triage3num(2)) && (_M0MP210metascreen6triage4Wire13pattern__test(setting, s) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage18semantic__patients, s) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("(?:\\bn\\s*=\\s*\\d+|\\b(?:\\d+|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety) (?:[a-z-]+ )?(?:patients|children|recipients|participants)|all patients|entire cohort)", "i"), s) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("receiv(?:ing|ed)|given|treated with|preparation (?:with|combining)|conditioned with|regimen of|consisted of", "i"), s) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("were excluded|previously|in vitro|for comparison|did not|ineligible|chemotherapy before conditioning|induction|some of|subset of|only \\d+|one of", "i"), s)))));
    });
    if (!_M0MP210metascreen6triage4Wire5truth(i) || (!_M0MP210metascreen6triage4Wire8includes(cited, i) || !_M0MP210metascreen6triage4Wire3all(cited, (j, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(j, i) || _M0MP210metascreen6triage4Wire3any(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire11match__text(_M0MP210metascreen6triage4Wire4item(lines, j), combos), () => _M0FP210metascreen6triage4list([])), (v, _discard_$2) => _M0MP210metascreen6triage4Wire8includes(_M0MP210metascreen6triage4Wire5lower(_M0MP210metascreen6triage4Wire4item(lines, i)), _M0MP210metascreen6triage4Wire5lower(v)))))) {
      return _M0FP210metascreen6triage7missing();
    }
    if (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("conditioning|preparative|preparation (?:with|combining)|conditioned with", "i"), _M0MP210metascreen6triage4Wire4item(lines, i))) {
      return _M0FP210metascreen6triage7missing();
    }
    return _M0FP210metascreen6triage14semantic__fact(_M0FP210metascreen6triage4text("I"), _M0FP210metascreen6triage4text("方法段将研究人群与具体的其他联合预处理方案对应，未涉及白消安或全身照射"), cited, _M0FP210metascreen6triage4list([i]), _M0FP210metascreen6triage7missing());
  }
  if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage29semantic__potential__contrast, study) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("pharmacokinetic|adjustment|range of doses|dose monitoring|dose levels?|stepwise|dosing strategies|varying|individuali[sz]ed|therapeutic range|target concentration|\\b(?:RIC|MAC)\\b|lower.{0,25}dose|separate regimens", "i"), all)) {
    return _M0FP210metascreen6triage7missing();
  }
  const single = _M0MP210metascreen6triage4Wire4find(valid, (i, _discard_) => _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\ball (?:the )?(?:study |enrolled |consecutive )?(?:patients|cases|subjects|recipients|children) (?:received|were treated with|underwent|were conditioned with|were given)", "i"), _M0MP210metascreen6triage4Wire4item(lines, i)) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("conditioning|preparative regimen|conditioned with", "i"), _M0MP210metascreen6triage4Wire4item(lines, i)) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\bor\\b|[<>≤≥]|[±]|adjust|titration|range|dose escalation|according to|individually|except|depending on|unless|additional|followed by either", "i"), _M0MP210metascreen6triage4Wire4item(lines, i))));
  if (!_M0MP210metascreen6triage4Wire5truth(single) || (!_M0MP210metascreen6triage4Wire8includes(cited, single) || !_M0MP210metascreen6triage4Wire3all(cited, (j, _discard_) => !_M0MP210metascreen6triage4Wire5truth(j) || (_M0IP210metascreen6triage4WirePB2Eq5equal(j, single) || _M0MP210metascreen6triage4Wire13pattern__test(setting, _M0MP210metascreen6triage4Wire4item(lines, j)))))) {
    return _M0FP210metascreen6triage7missing();
  }
  const s = _M0MP210metascreen6triage4Wire4item(lines, single);
  const drug_dose = _M0FP210metascreen6triage7pattern("\\b(?:busulfan|busulphan|Bu|TBI|total.body irradiation)[ (=:]*(?:at |of |dose of |at a dose of )?\\d+(?:\\.\\d+)?\\s*(?:mg\\/(?:kg|m)|c?gy)", "i");
  const schedule = _M0FP210metascreen6triage7pattern("\\d+(?:\\.\\d+)?\\s*(?:mg\\/kg|mg\\/m|g\\/m|c?gy)", "ig");
  if (!_M0MP210metascreen6triage4Wire13pattern__test(drug_dose, s) || _M0MP210metascreen6triage4Wire2lt(_M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire11match__text(s, schedule), () => _M0FP210metascreen6triage4list([])), "length"), _M0FP210metascreen6triage3num(2))) {
    return _M0FP210metascreen6triage7missing();
  }
  const other_doses = _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire3any(valid, (i, _discard_) => _M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(i, single) && (_M0MP210metascreen6triage4Wire13pattern__test(setting, _M0MP210metascreen6triage4Wire4item(lines, i)) && _M0MP210metascreen6triage4Wire13pattern__test(drug_dose, _M0MP210metascreen6triage4Wire4item(lines, i)))));
  if (!_M0MP210metascreen6triage4Wire5truth(other_doses)) {
    return _M0FP210metascreen6triage14semantic__fact(_M0FP210metascreen6triage4text("C"), _M0FP210metascreen6triage4text("方法段明确全组采用同一联合预处理及固定剂量，题摘无方案、剂量或时机对照"), cited, _M0FP210metascreen6triage4list([single]), _M0FP210metascreen6triage7missing());
  }
  return _M0FP210metascreen6triage7missing();
}
function _M0FP210metascreen6triage21semantic__study__type(ctx, plan, cited, valid) {
  const lines = _M0MP210metascreen6triage4Wire5field(ctx, "lines");
  const all = _M0MP210metascreen6triage4Wire5field(ctx, "all");
  if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:we (?:enrolled|included|recruited|retrospectively|prospectively|analy[sz]ed|randomi[sz]ed)|our (?:study population|cohort|patients|series|trial)|nested|additional patients|pooled patient data|clinical cohort|unpublished data)\\b", "i"), all)) {
    return _M0FP210metascreen6triage7missing();
  }
  const indexed = _M0MP210metascreen6triage4Wire6select(valid, (i, _discard_) => !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage19semantic__ambiguity, _M0MP210metascreen6triage4Wire4item(lines, i)));
  if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("综述|review", "i"), _M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire5field(plan, "clauses"), "D"))) {
    const review = _M0FP210metascreen6triage7pattern("\\b(?:this (?:systematic |narrative |scoping |current |brief )?review|in (?:the current|this) review|we (?:systematically )?review (?:recent|the|current|published)|we searched (?:medline|pubmed|embase)|systematic review|meta.analysis|review of the literature|literature review)\\b|本文综述|文献综述", "i");
    const synopsis = _M0FP210metascreen6triage7pattern("summari[sz]|discuss|highlight|update|outline|overview|focus|review|identify|synthesi[sz]|reported studies|literature|published|trials|evidence|progress|recent advances|综述|分析文献", "i");
    const i = _M0MP210metascreen6triage4Wire4find(indexed, (i$2, _discard_) => _M0MP210metascreen6triage4Wire13pattern__test(review, _M0MP210metascreen6triage4Wire4item(lines, i$2)) && _M0MP210metascreen6triage4Wire13pattern__test(synopsis, _M0MP210metascreen6triage4Wire4item(lines, i$2)));
    if (_M0MP210metascreen6triage4Wire5truth(i) && (_M0MP210metascreen6triage4Wire3all(cited, (j, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(j, _M0FP210metascreen6triage3num(0)) || (_M0IP210metascreen6triage4WirePB2Eq5equal(j, i) || _M0MP210metascreen6triage4Wire13pattern__test(synopsis, _M0MP210metascreen6triage4Wire4item(lines, j)))) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("medical records|chart review|retrospective review|database analysis|case (?:report|series)|our experience|we treated|original data|we present (?:a|our)|secondary analysis", "i"), all))) {
      return _M0FP210metascreen6triage14semantic__fact(_M0FP210metascreen6triage4text("D"), _M0FP210metascreen6triage4text("作者明确说明本文为文献综述或研究汇总"), cited, _M0FP210metascreen6triage4list([i]), _M0FP210metascreen6triage4flag(false));
    }
  }
  if (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("个案|病例报告|case report", "i"), _M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire5field(plan, "clauses"), "D")) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:\\d+|two|three|four|five|six|seven|eight|nine|ten|several|other|both|consecutive) (?:cases|patients|children|subjects|recipients|participants)|case series|controls?|siblings|twins|second (?:case|patient)|another (?:case|patient)|our series|one of|series of|case.control|in (?:a |the )?cohort|we report (?:on )?(?:two|three|four)|\\bn\\s*=\\s*[2-9]|additional (?:subjects|cases)", "i"), all)) {
    return _M0FP210metascreen6triage7missing();
  }
  const person = _M0FP210metascreen6triage7pattern("\\b(?:a|an|one) (?:[a-z0-9-]+ ){0,6}(?:patient|man|woman|boy|girl|infant|neonate|child|adolescent|male|female)\\b|患儿[，,]|1例患儿", "i");
  const intro = _M0FP210metascreen6triage7pattern("\\b(?:we (?:here |herein )?(?:report|present|describe)(?: the case of)?|case (?:summary|description|presentation|report):|the case of|here (?:we|is)|was admitted|was referred|presented with|was diagnosed)\\b|^case (?:report|presentation):|报告1例", "i");
  const subject = _M0MP210metascreen6triage4Wire4find(indexed, (i, _discard_) => _M0MP210metascreen6triage4Wire13pattern__test(person, _M0MP210metascreen6triage4Wire4item(lines, i)) && _M0MP210metascreen6triage4Wire13pattern__test(intro, _M0MP210metascreen6triage4Wire4item(lines, i)));
  const treatment = _M0MP210metascreen6triage4Wire4find(indexed, (i, _discard_) => _M0MP210metascreen6triage4Wire3gte(i, subject) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("underwent|transplant|received|treated|conditioning|HSCT|BMT|移植", "i"), _M0MP210metascreen6triage4Wire4item(lines, i)));
  const follow = _M0MP210metascreen6triage4Wire4find(indexed, (i, _discard_) => _M0MP210metascreen6triage4Wire2gt(i, subject) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:he|she|her|his|this patient|the patient|the child|the boy|the girl)\\b|该患儿", "i"), _M0MP210metascreen6triage4Wire4item(lines, i)));
  if (_M0MP210metascreen6triage4Wire5truth(subject) && (_M0MP210metascreen6triage4Wire5truth(treatment) && (_M0MP210metascreen6triage4Wire5truth(follow) && _M0MP210metascreen6triage4Wire3all(cited, (i, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(i, subject) || (_M0IP210metascreen6triage4WirePB2Eq5equal(i, treatment) || (_M0IP210metascreen6triage4WirePB2Eq5equal(i, follow) || _M0IP210metascreen6triage4WirePB2Eq5equal(i, _M0FP210metascreen6triage3num(0)) && _M0MP210metascreen6triage4Wire13pattern__test(person, _M0MP210metascreen6triage4Wire9at__index(lines, 0)))))))) {
    return _M0FP210metascreen6triage14semantic__fact(_M0FP210metascreen6triage4text("D"), _M0FP210metascreen6triage4text("题摘连续描述一名患者的诊疗与随访，符合个案报告"), cited, _M0FP210metascreen6triage4list([subject, treatment, follow]), _M0FP210metascreen6triage4flag(false));
  }
  return _M0FP210metascreen6triage7missing();
}
function _M0FP210metascreen6triage19contextual__witness(ctx, plan, key, cited, topics) {
  const lines = _M0MP210metascreen6triage4Wire5field(ctx, "lines");
  const valid = _M0MP210metascreen6triage4Wire6select(_M0MP210metascreen6triage4Wire4each(lines, (_discard_, i) => i), (i, _discard_) => _M0MP210metascreen6triage4Wire2gt(i, _M0FP210metascreen6triage3num(0)) && (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage8borrowed, _M0MP210metascreen6triage4Wire4item(lines, i)) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage20semantic__non__study, _M0MP210metascreen6triage4Wire4item(lines, i))));
  if (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(valid, "length")) || _M0MP210metascreen6triage4Wire3any(cited, (i, _discard_) => _M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(i, _M0FP210metascreen6triage3num(0)) && !_M0MP210metascreen6triage4Wire8includes(valid, i))) {
    return _M0FP210metascreen6triage7missing();
  }
  const cohort = _M0FP210metascreen6triage16cohort__evidence(ctx, plan, key, cited);
  if (_M0MP210metascreen6triage4Wire5truth(cohort)) {
    return cohort;
  }
  if (_M0IP210metascreen6triage4WirePB2Eq5equal(key, _M0FP210metascreen6triage4text("D"))) {
    return _M0FP210metascreen6triage21semantic__study__type(ctx, plan, cited, valid);
  }
  if (_M0IP210metascreen6triage4WirePB2Eq5equal(key, _M0FP210metascreen6triage4text("I"))) {
    return _M0MP210metascreen6triage4Wire8fallback(_M0FP210metascreen6triage26semantic__actual__exposure(ctx, plan, cited, valid), () => _M0FP210metascreen6triage26semantic__regimen__details(ctx, plan, key, cited, valid));
  }
  if (_M0IP210metascreen6triage4WirePB2Eq5equal(key, _M0FP210metascreen6triage4text("P"))) {
    return _M0FP210metascreen6triage20semantic__population(ctx, cited, valid);
  }
  if (_M0IP210metascreen6triage4WirePB2Eq5equal(key, _M0FP210metascreen6triage4text("O"))) {
    return _M0FP210metascreen6triage28semantic__unrelated__outcome(ctx, cited, valid, topics);
  }
  if (_M0IP210metascreen6triage4WirePB2Eq5equal(key, _M0FP210metascreen6triage4text("C"))) {
    return _M0MP210metascreen6triage4Wire8fallback(_M0FP210metascreen6triage26semantic__single__exposure(ctx, cited, valid), () => _M0FP210metascreen6triage26semantic__regimen__details(ctx, plan, key, cited, valid));
  }
  if (_M0IP210metascreen6triage4WirePB2Eq5equal(key, _M0FP210metascreen6triage4text("N"))) {
    return _M0FP210metascreen6triage22semantic__total__study(ctx, cited, valid, _M0MP210metascreen6triage4Wire5field(plan, "minimumCount"));
  }
  return _M0FP210metascreen6triage7missing();
}
function _M0FP210metascreen6triage15exclusion__veto(ctx, key) {
  const lines = _M0MP210metascreen6triage4Wire5field(ctx, "lines");
  const all = _M0MP210metascreen6triage4Wire5field(ctx, "all");
  if (_M0IP210metascreen6triage4WirePB2Eq5equal(key, _M0FP210metascreen6triage4text("P"))) {
    if (_M0MP210metascreen6triage4Wire3any(lines, (s, _discard_) => _M0MP210metascreen6triage4Wire3lte(_M0MP210metascreen6triage4Wire7present(_M0FP210metascreen6triage19semantic__range__of(s), (available_7) => _M0MP210metascreen6triage4Wire5field(available_7, "high")), _M0FP210metascreen6triage3num(21)) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage24semantic__unrelated__age, s)) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("(?:age[ds]?|children|subjects|patients|adolescents?) (?:under|≤|<|younger than)\\s*(?:18|21|22)\\b|young adults? only|pediatric (?:subgroup|results)|(?:儿童|青少年)(?:组|亚组)", "i"), all)) {
      return _M0FP210metascreen6triage4text("eligible_age_or_subgroup");
    }
  }
  if (_M0IP210metascreen6triage4WirePB2Eq5equal(key, _M0FP210metascreen6triage4text("N")) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:per (?:site|center|centre|arm|group)|in (?:one|each|either|the first|the second) (?:arm|group)|in (?:the )?(?:experimental|control) (?:arm|group)|remaining participants|additional cohort|subset of|subcohort|among the first|one of the groups)\\b|每(?:组|队列|中心)|分为两组", "i"), all)) {
    return _M0FP210metascreen6triage4text("possible_partial_count");
  }
  if (_M0IP210metascreen6triage4WirePB2Eq5equal(key, _M0FP210metascreen6triage4text("O")) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage17eligible__outcome, all) || _M0MP210metascreen6triage4Wire5truth(_M0FP210metascreen6triage26semantic__endpoint__alerts(_M0MP210metascreen6triage4Wire7replace(all, _M0FP210metascreen6triage7pattern("\\bacute (?:gvhd|graft.versus.host disease)(?: \\(gvhd\\))?", "ig"), _M0FP210metascreen6triage4text("aGVHD")))))) {
    return _M0FP210metascreen6triage4text("possible_target_endpoint");
  }
  if (_M0IP210metascreen6triage4WirePB2Eq5equal(key, _M0FP210metascreen6triage4text("I")) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:busulfex|myleran|busilvex|bulsulfan|BuMel|MelBu|BuCy\\d*|BuFlu\\d*|FluBu\\d*|BuCyMel|BuCyVP\\d*|BuThio|ThioBu|FTBI|fTBI\\d+)\\b|马利兰", "i"), all)) {
    return _M0FP210metascreen6triage4text("possible_eligible_drug");
  }
  if (_M0IP210metascreen6triage4WirePB2Eq5equal(key, _M0FP210metascreen6triage4text("C")) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:lower dose|higher dose|dose increase|another (?:dose|regimen)|other (?:patients|children) received|dose.response|time of administration|sequence of (?:the |drug )?administration|different schedules|dose.adjusted|dose modifications?|varying doses|different intensit\\w*|dose reduction|dose de.escalation)\\b", "i"), all)) {
    return _M0FP210metascreen6triage4text("possible_exposure_contrast");
  }
  return _M0FP210metascreen6triage7missing();
}
function _M0FP210metascreen6triage14priority__plan(ports, version, base) {
  if (!_M0MP210metascreen6triage4Wire5truth(base) || _M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(version, "status"), _M0FP210metascreen6triage4text("locked"))) {
    return _M0FP210metascreen6triage7missing();
  }
  const count = _M0MP210metascreen6triage4Wire6select(_M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire5field(base, "sets"), "D"), (r, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "category"), _M0FP210metascreen6triage4text("sample")));
  const n = _M0MP210metascreen6triage4Wire7present(_M0MP210metascreen6triage4Wire9at__index(count, 0), (available_1) => _M0MP210metascreen6triage4Wire5field(available_1, "value"));
  if (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(count, "length"), _M0FP210metascreen6triage3num(1)) || (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire9at__index(count, 0), "field"), _M0FP210metascreen6triage4text("count")) || (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire9at__index(count, 0), "op"), _M0FP210metascreen6triage4text("greater_or_equal")) || (!_M0FP210metascreen6triage13safe__integer(n) || (_M0MP210metascreen6triage4Wire2lt(n, _M0FP210metascreen6triage3num(2)) || !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("混合年龄人群未单独报告儿童数据|mixed ages? without separate", "i"), _M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire5field(base, "clauses"), "P"))))))) {
    return _M0FP210metascreen6triage7missing();
  }
  const sets = _M0MP210metascreen6triage4Wire5merge(_M0MP210metascreen6triage4Wire5merge(_M0FP210metascreen6triage6object([]), _M0MP210metascreen6triage4Wire5field(base, "sets")), _M0FP210metascreen6triage6object([{ _0: "D", _1: _M0MP210metascreen6triage4Wire6select(_M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire5field(base, "sets"), "D"), (r, _discard_) => _M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(r, "category"), _M0FP210metascreen6triage4text("sample"))) }, { _0: "N", _1: count }]));
  const keys_ = _M0FP210metascreen6triage4keys(sets);
  const ids = _M0FP210metascreen6triage13from__entries(_M0MP210metascreen6triage4Wire4each(keys_, (k, _discard_) => _M0FP210metascreen6triage4list([k, _M0MP210metascreen6triage4Wire4each(_M0MP210metascreen6triage4Wire4item(sets, k), (r, _discard_$2) => _M0MP210metascreen6triage4Wire5field(r, "id"))])));
  const blocks = _M0FP210metascreen6triage4list([]);
  const groups = _M0FP210metascreen6triage6object([]);
  const clauses = _M0MP210metascreen6triage4Wire5merge(_M0FP210metascreen6triage6object([]), _M0MP210metascreen6triage4Wire5field(base, "clauses"));
  const confirmation = _M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0FP210metascreen6triage4text("项目初筛确认：所有研究设计均要求研究总人数 ≥ "), n), _M0FP210metascreen6triage4text("，不以单组或事件数代替。"));
  const _bind = _M0MP210metascreen6triage4Wire5items(keys_);
  const _bind$2 = _bind.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const k = _bind[_];
      const texts = _M0MP210metascreen6triage4Wire8to__list(_M0FP210metascreen6triage8new__set(_M0MP210metascreen6triage4Wire4each(_M0MP210metascreen6triage4Wire4item(sets, k), (r, _discard_) => _M0MP210metascreen6triage4Wire5field(r, "quote"))));
      if (_M0IP210metascreen6triage4WirePB2Eq5equal(k, _M0FP210metascreen6triage4text("N"))) {
        _M0MP210metascreen6triage4Wire6append(texts, confirmation);
      }
      _M0MP210metascreen6triage4Wire6assign(groups, k, _M0MP210metascreen6triage4Wire4each(texts, (text_, _discard_) => _M0IP210metascreen6triage4WirePB3Sub3sub(_M0MP210metascreen6triage4Wire6append(blocks, _M0FP210metascreen6triage6object([{ _0: "text", _1: text_ }])), _M0FP210metascreen6triage3num(1))));
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0MP210metascreen6triage4Wire6assign(clauses, _M0FP210metascreen6triage4text("N"), confirmation);
  _M0MP210metascreen6triage4Wire6assign(clauses, _M0FP210metascreen6triage4text("P"), _M0IP210metascreen6triage4WirePB3Add3add(_M0MP210metascreen6triage4Wire5field(clauses, "P"), _M0FP210metascreen6triage4text("；混龄且题摘未单报儿童结果可排除，年龄仅有中位数不算混龄。")));
  const panel = _M0MP210metascreen6triage4Wire14initial__panel(ports, _M0FP210metascreen6triage6object([{ _0: "groups", _1: groups }, { _0: "required", _1: keys_ }, { _0: "blocks", _1: blocks }, { _0: "sourceVersion", _1: _M0MP210metascreen6triage4Wire5field(version, "id") }]));
  return _M0MP210metascreen6triage4Wire5merge(_M0MP210metascreen6triage4Wire5merge(_M0FP210metascreen6triage6object([]), base), _M0FP210metascreen6triage6object([{ _0: "sets", _1: sets }, { _0: "clauses", _1: clauses }, { _0: "ids", _1: ids }, { _0: "panel", _1: panel }, { _0: "minimumCount", _1: n }, { _0: "confirmation", _1: confirmation }]));
}
function _M0FP210metascreen6triage19priority__normalize(s) {
  return _M0MP210metascreen6triage4Wire7replace(_M0MP210metascreen6triage4Wire7replace(s, _M0FP210metascreen6triage7pattern("\\s+", "gu"), _M0FP210metascreen6triage4text(" ")), _M0FP210metascreen6triage7pattern("[‐‑–—]", "g"), _M0FP210metascreen6triage4text("-"));
}
function _M0FP210metascreen6triage16priority__counts(line) {
  return _M0MP210metascreen6triage4Wire4each(_M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire10match__all(line, _M0FP210metascreen6triage15priority__total)), (m, _discard_) => _M0MP210metascreen6triage4Wire9otherwise(_M0MP210metascreen6triage4Wire10as__number(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire9at__index(m, 1), () => _M0MP210metascreen6triage4Wire9at__index(m, 2))), () => _M0MP210metascreen6triage4Wire9index__of(_M0FP210metascreen6triage15priority__names, _M0MP210metascreen6triage4Wire7present(_M0MP210metascreen6triage4Wire9at__index(m, 1), (available_2) => _M0MP210metascreen6triage4Wire5lower(available_2)))));
}
function _M0FP210metascreen6triage17priority__context(ports, record) {
  const lines = _M0MP210metascreen6triage4Wire4each(_M0MP210metascreen6triage4Wire13source__lines(ports, record), (x, _discard_) => _M0FP210metascreen6triage19priority__normalize(_M0MP210metascreen6triage4Wire5field(x, "text")));
  const all = _M0MP210metascreen6triage4Wire4join(lines, _M0FP210metascreen6triage4text(" "));
  return _M0FP210metascreen6triage6object([{ _0: "lines", _1: lines }, { _0: "all", _1: all }, { _0: "valid", _1: _M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(_M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire3lte(_M0MP210metascreen6triage4Wire5field(lines, "length"), _M0FP210metascreen6triage3num(101))), () => _M0FP210metascreen6triage4flag(!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7warning, _M0MP210metascreen6triage4Wire7replace(all, _M0FP210metascreen6triage7pattern("\\bresponse to\\b", "ig"), _M0FP210metascreen6triage4text("treatment response"))))), () => _M0FP210metascreen6triage4flag(!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^(?:a |our |authors?['’]? )?response to\\b|in response to (?:the|your) (?:letter|comment|article)", "i"), all))) }]);
}
function _M0FP210metascreen6triage15priority__proof(key, reason, indices, input_broad) {
  const broad = _M0MP210metascreen6triage4Wire11default__to(input_broad, _M0FP210metascreen6triage4flag(false));
  return _M0FP210metascreen6triage6object([{ _0: "key", _1: key }, { _0: "reason", _1: reason }, { _0: "indices", _1: _M0MP210metascreen6triage4Wire8to__list(_M0FP210metascreen6triage8new__set(_M0MP210metascreen6triage4Wire6concat(_M0FP210metascreen6triage4list([_M0FP210metascreen6triage3num(0)]), _M0MP210metascreen6triage4Wire8to__list(indices)))) }, { _0: "broad", _1: broad }, { _0: "support", _1: _M0FP210metascreen6triage4flag(false) }]);
}
function _M0FP210metascreen6triage23priority__size__witness(ctx, plan, indices, positive) {
  const lines = _M0MP210metascreen6triage4Wire5field(ctx, "lines");
  const all = _M0MP210metascreen6triage4Wire5field(ctx, "all");
  if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:randomi[sz]ed into|versus|two (?:arms|groups|cohorts)|controls?|additional (?:patients|subjects)|another (?:group|cohort)|and \\d+ (?:patients|children)|combined cohorts)\\b", "i"), _M0MP210metascreen6triage4Wire7replace(all, _M0FP210metascreen6triage7pattern("graft.versus.host", "gi"), _M0FP210metascreen6triage4text("")))) {
    return _M0FP210metascreen6triage7missing();
  }
  const totals = _M0MP210metascreen6triage4Wire6expand(lines, (x, _discard_) => _M0FP210metascreen6triage16priority__counts(x));
  const _bind = _M0MP210metascreen6triage4Wire5items(indices);
  const _bind$2 = _bind.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const i = _bind[_];
      _L: {
        const s = _M0MP210metascreen6triage4Wire4item(lines, i);
        const values = _M0FP210metascreen6triage16priority__counts(s);
        if (!_M0MP210metascreen6triage4Wire5truth(s) || (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage8borrowed, s) || (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage18priority__subgroup, s) || (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage13priority__neg, s) || _M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(values, "length"), _M0FP210metascreen6triage3num(1)))))) {
          break _L;
        }
        if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:group [ab12]|of (?:our|all|these|those|the) (?:patients|children|recipients)|out of|healthy (?:subjects|volunteers)|in addition|more than|at least|fewer than|[0-9]+ (?:and|or) [0-9]+ (?:patients|children)|donors? (?:aged|were))\\b|\\d+\\s*\\/\\s*\\d+\\s*(?:patients|children)|(?:大于|至少|超过|余|其中)\\s*\\d+例", "i"), s)) {
          break _L;
        }
        const n = _M0MP210metascreen6triage4Wire9at__index(values, 0);
        if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\d[,\\.]\\d+\\s+(?:patients|children|recipients)|(?:twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)[- ]", "i"), s)) {
          break _L;
        }
        if (_M0MP210metascreen6triage4Wire3lte(n, _M0FP210metascreen6triage3num(0)) || _M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(positive, _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire3gte(n, _M0MP210metascreen6triage4Wire5field(plan, "minimumCount"))))) {
          break _L;
        }
        if (!_M0MP210metascreen6triage4Wire5truth(positive) && (_M0MP210metascreen6triage4Wire3any(totals, (m, _discard_) => _M0MP210metascreen6triage4Wire2gt(m, n)) || (_M0MP210metascreen6triage4Wire3any(lines, (t, _discard_) => _M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(t, s) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage16priority__cohort, t) && _M0MP210metascreen6triage4Wire3any(_M0FP210metascreen6triage16priority__counts(t), (m, _discard_$2) => _M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(m, n)))) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:n\\s*=\\s*\\d{2,}|hundred|thousand|[a-z]+-(?:one|two|three|four|five|six|seven|eight|nine) patients)\\b", "i"), all)))) {
          break _L;
        }
        const part = _M0MP210metascreen6triage4Wire11match__text(s, _M0FP210metascreen6triage7pattern("^(?:methods: )?(?:\\d+|one|two|three|four|five|six|seven|eight|nine) (?:children|patients|recipients)\\b.{0,85}were diagnosed with", "i"));
        const strata = _M0MP210metascreen6triage4Wire4each(_M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire10match__all(s, _M0FP210metascreen6triage7pattern("\\bn\\s*=\\s*(\\d+)", "ig"))), (m, _discard_) => _M0MP210metascreen6triage4Wire10as__number(_M0MP210metascreen6triage4Wire9at__index(m, 1)));
        const diagnostic_total = _M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(part, () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire3gte(_M0MP210metascreen6triage4Wire5field(strata, "length"), _M0FP210metascreen6triage3num(2)))), () => _M0FP210metascreen6triage4flag(_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire4fold(strata, (sum, v) => _M0IP210metascreen6triage4WirePB3Add3add(sum, v), _M0FP210metascreen6triage3num(0)), n)));
        if (_M0MP210metascreen6triage4Wire5truth(diagnostic_total)) {
          return _M0MP210metascreen6triage4Wire5merge(_M0MP210metascreen6triage4Wire5merge(_M0FP210metascreen6triage6object([]), _M0FP210metascreen6triage15priority__proof(_M0FP210metascreen6triage4text("N"), _M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0FP210metascreen6triage4text("诊断分层人数合计 "), n), _M0FP210metascreen6triage4text(" 例")), _M0MP210metascreen6triage4Wire5truth(positive) ? _M0FP210metascreen6triage4text("，达到") : _M0FP210metascreen6triage4text("，低于")), _M0FP210metascreen6triage4text("研究样本下限 ")), _M0MP210metascreen6triage4Wire5field(plan, "minimumCount")), _M0FP210metascreen6triage4text(" 例")), _M0FP210metascreen6triage4list([i]), _M0FP210metascreen6triage7missing())), _M0FP210metascreen6triage6object([{ _0: "support", _1: positive }]));
        }
        if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:results|conclusion):", "i"), s) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage16priority__cohort, s)) {
          break _L;
        }
        if (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage16priority__cohort, s) && (!(_M0IP210metascreen6triage4WirePB2Eq5equal(i, _M0FP210metascreen6triage3num(0)) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("series of|report of|study of|experience (?:with|in)", "i"), s)) && !(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage13priority__act, s) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^(?:(?:methods|patients|subjects|results|patients and methods)[:. ]+)?(?:\\d+|one|two|three|four|five|six|seven|eight|nine)\\b", "i"), s)))) {
          break _L;
        }
        return _M0MP210metascreen6triage4Wire5merge(_M0MP210metascreen6triage4Wire5merge(_M0FP210metascreen6triage6object([]), _M0FP210metascreen6triage15priority__proof(_M0FP210metascreen6triage4text("N"), _M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0FP210metascreen6triage4text("研究总样本 "), n), _M0FP210metascreen6triage4text(" 例")), _M0MP210metascreen6triage4Wire5truth(positive) ? _M0FP210metascreen6triage4text("，达到") : _M0FP210metascreen6triage4text("，低于")), _M0FP210metascreen6triage4text("各设计统一下限 ")), _M0MP210metascreen6triage4Wire5field(plan, "minimumCount")), _M0FP210metascreen6triage4text(" 例")), _M0FP210metascreen6triage4list([i]), _M0FP210metascreen6triage7missing())), _M0FP210metascreen6triage6object([{ _0: "support", _1: positive }]));
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FP210metascreen6triage7missing();
}
function _M0FP210metascreen6triage22priority__age__witness(ctx, indices, local_) {
  const lines = _M0MP210metascreen6triage4Wire5field(ctx, "lines");
  const all = _M0MP210metascreen6triage4Wire5field(ctx, "all");
  const explicit_separate = _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage18priority__separate, all));
  if (_M0MP210metascreen6triage4Wire3any(lines, (s, _discard_) => {
    const m = _M0MP210metascreen6triage4Wire4exec(_M0FP210metascreen6triage23priority__direct__range, s);
    return _M0MP210metascreen6triage4Wire5truth(m) && _M0MP210metascreen6triage4Wire3lte(_M0MP210metascreen6triage4Wire10as__number(_M0MP210metascreen6triage4Wire9at__index(m, 2)), _M0FP210metascreen6triage3num(21));
  })) {
    return _M0FP210metascreen6triage7missing();
  }
  if (_M0MP210metascreen6triage4Wire5truth(explicit_separate) || (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage15priority__child, all) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("age\\s*(?:≤|<)|\\b(?:younger|minor|aged under|peds)\\b|未成年", "i"), all))) {
    return _M0FP210metascreen6triage7missing();
  }
  const _bind = _M0MP210metascreen6triage4Wire5items(indices);
  const _bind$2 = _bind.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const i = _bind[_];
      _L: {
        const s = _M0MP210metascreen6triage4Wire4item(lines, i);
        if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage8borrowed, s) || (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage18priority__off__age, s) || (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage13priority__neg, s) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("age.{0,60}(?:months|days|weeks)|donor age|at the time of (?:analysis|survey)|age at study", "i"), s)))) {
          break _L;
        }
        const m = _M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire4exec(_M0FP210metascreen6triage20priority__age__range, s), () => _M0MP210metascreen6triage4Wire4exec(_M0FP210metascreen6triage23priority__direct__range, s));
        if (_M0MP210metascreen6triage4Wire5truth(m) && (_M0MP210metascreen6triage4Wire3lte(_M0MP210metascreen6triage4Wire10as__number(_M0MP210metascreen6triage4Wire9at__index(m, 1)), _M0MP210metascreen6triage4Wire10as__number(_M0MP210metascreen6triage4Wire9at__index(m, 2))) && (_M0MP210metascreen6triage4Wire3lte(_M0MP210metascreen6triage4Wire10as__number(_M0MP210metascreen6triage4Wire9at__index(m, 2)), _M0FP210metascreen6triage3num(120)) && (_M0MP210metascreen6triage4Wire3gte(_M0MP210metascreen6triage4Wire10as__number(_M0MP210metascreen6triage4Wire9at__index(m, 2)), _M0FP210metascreen6triage3num(22)) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage18priority__patients, s) || (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("age at (?:transplant|hsct|hct|bmt)|移植年龄", "i"), s) || !_M0MP210metascreen6triage4Wire5truth(local_) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage18priority__patients, all) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("median age|age range", "i"), s)))))))) {
          if (_M0MP210metascreen6triage4Wire3gte(_M0MP210metascreen6triage4Wire10as__number(_M0MP210metascreen6triage4Wire9at__index(m, 1)), _M0FP210metascreen6triage3num(22))) {
            return _M0FP210metascreen6triage15priority__proof(_M0FP210metascreen6triage4text("P"), _M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0FP210metascreen6triage4text("本研究年龄范围 "), _M0MP210metascreen6triage4Wire9at__index(m, 1)), _M0FP210metascreen6triage4text("–")), _M0MP210metascreen6triage4Wire9at__index(m, 2)), _M0FP210metascreen6triage4text(" 岁，均在目标年龄外")), _M0FP210metascreen6triage4list([i]), _M0FP210metascreen6triage7missing());
          }
          if (!_M0MP210metascreen6triage4Wire5truth(local_) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("age at (?:transplant|hsct|hct|bmt)|(?:patients|recipients) (?:were )?aged|移植年龄", "i"), s)) {
            return _M0FP210metascreen6triage15priority__proof(_M0FP210metascreen6triage4text("P"), _M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0FP210metascreen6triage4text("混合年龄 "), _M0MP210metascreen6triage4Wire9at__index(m, 1)), _M0FP210metascreen6triage4text("–")), _M0MP210metascreen6triage4Wire9at__index(m, 2)), _M0FP210metascreen6triage4text(" 岁，题摘未单报儿童数据")), _M0FP210metascreen6triage4list([i]), _M0FP210metascreen6triage4flag(true));
          }
        }
        if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:adult (?:patients|recipients|subjects|population|cohort|participants)|in adults\\b|of adults with|adults (?:undergoing|who|receiving|with)|adults only)\\b|成年患者|成人受者", "i"), s) && ((_M0IP210metascreen6triage4WirePB2Eq5equal(i, _M0FP210metascreen6triage3num(0)) || (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage16priority__cohort, s) || (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage13priority__act, s) || !_M0MP210metascreen6triage4Wire5truth(local_) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("study|analysis|trial|enrolled|investigat|assessed|transplant", "i"), s)))) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("adult (?:donor|stem cell)|adult survivors of|young adults?|childhood|transition|adult donors?|donors? (?:were )?adults?|adult onset|adult.onset|survivors of childhood", "i"), all))) {
          return _M0FP210metascreen6triage15priority__proof(_M0FP210metascreen6triage4text("P"), _M0FP210metascreen6triage4text("题摘明确研究成人，未列独立儿童结果"), _M0FP210metascreen6triage4list([i]), _M0FP210metascreen6triage4flag(true));
        }
        break _L;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FP210metascreen6triage7missing();
}
function _M0FP210metascreen6triage13local__labels(ports, record, plan, input_ninth) {
  const ninth = _M0MP210metascreen6triage4Wire11default__to(input_ninth, _M0FP210metascreen6triage4flag(false));
  const ctx = _M0FP210metascreen6triage17priority__context(ports, record);
  if (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(ctx, "valid")) || !_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(plan, "minimumCount"))) {
    return _M0FP210metascreen6triage7missing();
  }
  const ix = _M0MP210metascreen6triage4Wire4each(_M0MP210metascreen6triage4Wire5field(ctx, "lines"), (_discard_, i) => i);
  const title = _M0MP210metascreen6triage4Wire9at__index(_M0MP210metascreen6triage4Wire5field(ctx, "lines"), 0);
  if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("systematic (?:literature )?review|meta.analysis|\\bcase report\\b", "i"), title)) {
    const w = _M0FP210metascreen6triage14verify__domain(ports, record, plan, _M0FP210metascreen6triage4text("D"), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage3num(0), _M0FP210metascreen6triage3num(0)]), _M0FP210metascreen6triage7missing());
    if (_M0MP210metascreen6triage4Wire5truth(w)) {
      return _M0MP210metascreen6triage4Wire5merge(_M0MP210metascreen6triage4Wire5merge(_M0FP210metascreen6triage6object([]), w), _M0FP210metascreen6triage6object([{ _0: "key", _1: _M0FP210metascreen6triage4text("D") }, { _0: "support", _1: _M0FP210metascreen6triage4flag(false) }]));
    }
  }
  if (_M0MP210metascreen6triage4Wire5truth(ninth)) {
    return _M0MP210metascreen6triage4Wire8fallback(_M0FP210metascreen6triage23priority__size__witness(ctx, plan, ix, _M0FP210metascreen6triage4flag(false)), () => _M0FP210metascreen6triage22priority__age__witness(ctx, ix, _M0FP210metascreen6triage4flag(true)));
  }
  if (!_M0MP210metascreen6triage4Wire5truth(_M0FP210metascreen6triage15exclusion__veto(ctx, _M0FP210metascreen6triage4text("N")))) {
    const sample = _M0FP210metascreen6triage23priority__size__witness(ctx, plan, ix, _M0FP210metascreen6triage4flag(false));
    if (_M0MP210metascreen6triage4Wire5truth(sample)) {
      return sample;
    }
  }
  if (!_M0MP210metascreen6triage4Wire5truth(_M0FP210metascreen6triage15exclusion__veto(ctx, _M0FP210metascreen6triage4text("P")))) {
    return _M0FP210metascreen6triage22priority__age__witness(ctx, ix, _M0FP210metascreen6triage4flag(true));
  }
  return _M0FP210metascreen6triage7missing();
}
function _M0FP210metascreen6triage25priority__other__endpoint(ctx, cited) {
  const lines = _M0MP210metascreen6triage4Wire5field(ctx, "lines");
  const all = _M0MP210metascreen6triage4Wire5field(ctx, "all");
  if (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire9at__index(lines, 1)) || (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage17eligible__outcome, all) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage27priority__possible__outcome, _M0MP210metascreen6triage4Wire7replace(all, _M0FP210metascreen6triage7pattern("acute gvhd", "ig"), _M0FP210metascreen6triage4text("aGVHD"))))) {
    return _M0FP210metascreen6triage7missing();
  }
  const idx = _M0MP210metascreen6triage4Wire6select(_M0MP210metascreen6triage4Wire4each(lines, (_discard_, i) => i), (i, _discard_) => _M0MP210metascreen6triage4Wire5truth(i) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage8borrowed, _M0MP210metascreen6triage4Wire4item(lines, i)));
  const _bind = _M0MP210metascreen6triage4Wire5items(_M0FP210metascreen6triage19priority__endpoints);
  const _bind$2 = _bind.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const pair_3 = _bind[_];
      _L: {
        const topic = _M0MP210metascreen6triage4Wire9at__index(pair_3, 0);
        const name = _M0MP210metascreen6triage4Wire9at__index(pair_3, 1);
        const objective = _M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire4find(idx, (i, _discard_) => _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage16priority__intent, _M0MP210metascreen6triage4Wire4item(lines, i)) && _M0MP210metascreen6triage4Wire13pattern__test(topic, _M0MP210metascreen6triage4Wire4item(lines, i))), () => _M0MP210metascreen6triage4Wire13pattern__test(topic, _M0MP210metascreen6triage4Wire9at__index(lines, 0)) ? _M0FP210metascreen6triage3num(0) : _M0FP210metascreen6triage3num(-1));
        const reported = _M0MP210metascreen6triage4Wire4find(idx, (i, _discard_) => _M0MP210metascreen6triage4Wire2gt(i, objective) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage16priority__result, _M0MP210metascreen6triage4Wire4item(lines, i)) && (_M0MP210metascreen6triage4Wire13pattern__test(topic, _M0MP210metascreen6triage4Wire4item(lines, i)) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("planned|will (?:be|report)|historical|previously", "i"), _M0MP210metascreen6triage4Wire4item(lines, i)))));
        if (_M0MP210metascreen6triage4Wire2lt(objective, _M0FP210metascreen6triage3num(0)) || (_M0IP210metascreen6triage4WirePB2Eq5equal(reported, _M0FP210metascreen6triage7missing()) || (!_M0MP210metascreen6triage4Wire3all(cited, (i, _discard_) => _M0MP210metascreen6triage4Wire13pattern__test(topic, _M0MP210metascreen6triage4Wire4item(lines, i)) || _M0MP210metascreen6triage4Wire2gt(i, reported) && (_M0MP210metascreen6triage4Wire13pattern__test(topic, _M0MP210metascreen6triage4Wire9at__index(lines, 0)) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("this (?:adverse )?(?:effect|event|toxicity|complication)|these findings", "i"), _M0MP210metascreen6triage4Wire4item(lines, i)))) || !_M0MP210metascreen6triage4Wire3any(cited, (i, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(i, objective) || (_M0IP210metascreen6triage4WirePB2Eq5equal(i, reported) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage16priority__result, _M0MP210metascreen6triage4Wire4item(lines, i))))))) {
          break _L;
        }
        if (!_M0MP210metascreen6triage4Wire13pattern__test(topic, _M0MP210metascreen6triage4Wire9at__index(lines, 0)) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("primary (?:endpoint|outcome)|only (?:endpoint|outcome)|study (?:aimed|evaluated)|our aim|objective|purpose|we (?:investigated|assessed|evaluated|studied|examined)", "i"), _M0MP210metascreen6triage4Wire4item(lines, objective))) {
          break _L;
        }
        return _M0FP210metascreen6triage15priority__proof(_M0FP210metascreen6triage4text("O"), _M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0FP210metascreen6triage4text("题摘的研究主题与实测结果为"), name), _M0FP210metascreen6triage4text("，不符指定并发症")), _M0MP210metascreen6triage4Wire6concat(_M0MP210metascreen6triage4Wire8to__list(cited), _M0FP210metascreen6triage4list([objective, reported])), _M0FP210metascreen6triage4flag(true));
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FP210metascreen6triage7missing();
}
function _M0FP210metascreen6triage26priority__linked__endpoint(ctx, cited) {
  const lines = _M0MP210metascreen6triage4Wire5field(ctx, "lines");
  const all = _M0MP210metascreen6triage4Wire5field(ctx, "all");
  if (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire9at__index(lines, 1)) || (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage17eligible__outcome, all) || (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage27priority__possible__outcome, all) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("complications|toxicities|late effects|adverse events|long.term outcomes|morbidity", "i"), all)))) {
    return _M0FP210metascreen6triage7missing();
  }
  const words = (s) => _M0FP210metascreen6triage8new__set(_M0MP210metascreen6triage4Wire6select(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire11match__text(_M0MP210metascreen6triage4Wire5lower(s), _M0FP210metascreen6triage7pattern("[a-z]{6,}", "g")), () => _M0FP210metascreen6triage4list([])), (v, _discard_) => !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("patient|transplan|pediatric|paediatric|children|adolescent|recipien|allogene|autolog|infant|hematop|haematop|marrow|umbilical|unrelated|identical|haploid|disease|therapy|treat|survivor|clinical|diagnos|outcome|condition|preparat|medicat|dosage|regimen|administr|cyclophosphamide|busulf|treosulf|irradiation|leuk|lymph|anemia|anaemia|myel|neuro|cancer|malignan|syndrome|tumour|chronic|malignant|prognos|efficacy|safety|therapeutic|experience|factor|cohort|associated|observed|random|retrospect|prospect|compar|investigat|analysis|assess|follow|higher|associat|result|primary|response|effects|increased|during|before|without|undergoing|between|months|significan|survival|improved|intensity|intraven|reports?|relation|controlled|related|versus|severe|prevention|different|development|evaluation|following|treatment", ""), v)));
  const tokens = _M0MP210metascreen6triage4Wire4each(lines, (x, _discard_) => words(x));
  const _bind = _M0MP210metascreen6triage4Wire5items(_M0MP210metascreen6triage4Wire9at__index(tokens, 0));
  const _bind$2 = _bind.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const word = _bind[_];
      _L: {
        if (!_M0MP210metascreen6triage4Wire3all(cited, (i, _discard_) => _M0MP210metascreen6triage4Wire3has(_M0MP210metascreen6triage4Wire4item(tokens, i), word))) {
          break _L;
        }
        const goal = _M0MP210metascreen6triage4Wire8position(lines, (s, i) => _M0MP210metascreen6triage4Wire2gt(i, _M0FP210metascreen6triage3num(0)) && (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage8borrowed, s) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage16priority__intent, s) && _M0MP210metascreen6triage4Wire3has(_M0MP210metascreen6triage4Wire4item(tokens, i), word))));
        if (_M0MP210metascreen6triage4Wire2lt(goal, _M0FP210metascreen6triage3num(1))) {
          break _L;
        }
        const outcome = _M0MP210metascreen6triage4Wire8position(lines, (s, i) => _M0MP210metascreen6triage4Wire2gt(i, goal) && (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage8borrowed, s) && (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage13priority__neg, s) && (_M0MP210metascreen6triage4Wire3has(_M0MP210metascreen6triage4Wire4item(tokens, i), word) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage16priority__result, s) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\d+(?:\\.\\d+)?\\s*(?:%|patients|cases)|p\\s*[<=>]", "i"), s))))));
        if (_M0MP210metascreen6triage4Wire2gt(outcome, goal) && _M0MP210metascreen6triage4Wire3any(cited, (i, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(i, outcome) || _M0IP210metascreen6triage4WirePB2Eq5equal(i, goal))) {
          return _M0FP210metascreen6triage15priority__proof(_M0FP210metascreen6triage4text("O"), _M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0FP210metascreen6triage4text("题名、研究目的及定量结果共同指向其他主题（"), word), _M0FP210metascreen6triage4text("）")), _M0MP210metascreen6triage4Wire6concat(_M0MP210metascreen6triage4Wire8to__list(cited), _M0FP210metascreen6triage4list([goal, outcome])), _M0FP210metascreen6triage4flag(true));
        }
        break _L;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FP210metascreen6triage7missing();
}
function _M0FP210metascreen6triage20priority__comparison(ctx, cited) {
  const lines = _M0MP210metascreen6triage4Wire5field(ctx, "lines");
  const all = _M0MP210metascreen6triage4Wire5field(ctx, "all");
  const cleaned = _M0MP210metascreen6triage4Wire7replace(all, _M0FP210metascreen6triage7pattern("graft[ -]versus[ -]host", "gi"), _M0FP210metascreen6triage4text("GVHD"));
  if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("randomi[sz]|(?:different|multiple|various|alternative|two|other) (?:conditioning|regimens?|doses?|levels)|compar\\w*.{0,45}(?:regimens?|doses?)|dose.{0,35}(?:groups?|timing|adjust|relationship|variation|response|escalat|intensit|pharmacokinetic|compar)|pharmacokinet|stratifi|subgroup|targeted|range|timing|with or without|\\b(?:vs|versus|either|arms?)\\b|intensity groups|more than one|varied|variable|exposure", "i"), cleaned)) {
    return _M0FP210metascreen6triage7missing();
  }
  const fixed = _M0MP210metascreen6triage4Wire8position(lines, (s, i) => _M0MP210metascreen6triage4Wire5truth(i) && (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage8borrowed, s) && (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage13priority__neg, s) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("(?:all (?:\\w+ )?(?:patients|children|recipients)|every (?:patient|subject)|entire cohort|same (?:conditioning|preparative)|uniform (?:conditioning|preparative)).{0,165}(?:conditioning|regimen|busulfan|tbi|total.body irradiation)", "i"), s) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("(?:received|given|conditioned|underwent|identical|same|uniform)", "i"), s) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\d+\\s*(?:mg\\/(?:kg|m)|c?gy\\b)", "i"), s))))));
  const uniform = _M0MP210metascreen6triage4Wire8position(lines, (s, i) => _M0MP210metascreen6triage4Wire5truth(i) && (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage8borrowed, s) && (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage13priority__neg, s) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:same|uniform|identical|single) (?:myeloablative |reduced.intensity )?(?:conditioning|preparative) (?:regimen|protocol|schedule)\\b", "i"), s) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("all (?:patients|subjects|recipients|children)|each (?:patient|subject)|entire cohort|both groups|uniform dose", "i"), s)))));
  if (_M0MP210metascreen6triage4Wire2gt(uniform, _M0FP210metascreen6triage3num(0)) && _M0MP210metascreen6triage4Wire3all(cited, (i, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(i, uniform) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("uniform|same|regimen|conditioning|single.arm", "i"), _M0MP210metascreen6triage4Wire4item(lines, i)))) {
    return _M0FP210metascreen6triage15priority__proof(_M0FP210metascreen6triage4text("C"), _M0FP210metascreen6triage4text("作者明确说明研究各组使用相同预处理，未形成目标对照"), _M0MP210metascreen6triage4Wire6concat(_M0FP210metascreen6triage4list([uniform]), _M0MP210metascreen6triage4Wire8to__list(cited)), _M0FP210metascreen6triage4flag(true));
  }
  if (_M0MP210metascreen6triage4Wire2gt(fixed, _M0FP210metascreen6triage3num(0)) && _M0MP210metascreen6triage4Wire3all(cited, (i, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(i, fixed) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("received|uniform|same|conditioning|regimen|dose", "i"), _M0MP210metascreen6triage4Wire4item(lines, i)))) {
    return _M0FP210metascreen6triage15priority__proof(_M0FP210metascreen6triage4text("C"), _M0FP210metascreen6triage4text("全组固定预处理，题摘未形成方案、剂量或时机比较"), _M0MP210metascreen6triage4Wire6concat(_M0FP210metascreen6triage4list([fixed]), _M0MP210metascreen6triage4Wire8to__list(cited)), _M0FP210metascreen6triage4flag(true));
  }
  return _M0FP210metascreen6triage7missing();
}
function _M0FP210metascreen6triage22priority__study__roles(ctx, key, cited, plan) {
  const lines = _M0MP210metascreen6triage4Wire5field(ctx, "lines");
  const all = _M0MP210metascreen6triage4Wire5field(ctx, "all");
  const title = _M0MP210metascreen6triage4Wire9at__index(lines, 0);
  const real = _M0MP210metascreen6triage4Wire6select(_M0MP210metascreen6triage4Wire4each(lines, (_discard_, i) => i), (i, _discard_) => _M0MP210metascreen6triage4Wire2gt(i, _M0FP210metascreen6triage3num(0)) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage8borrowed, _M0MP210metascreen6triage4Wire4item(lines, i)));
  const find = (rx) => _M0MP210metascreen6triage4Wire4find(real, (i, _discard_) => _M0MP210metascreen6triage4Wire13pattern__test(rx, _M0MP210metascreen6triage4Wire4item(lines, i)) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage13priority__neg, _M0MP210metascreen6triage4Wire4item(lines, i)));
  const anchor = (i) => _M0MP210metascreen6triage4Wire9otherwise(_M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire8includes(cited, i)), () => _M0MP210metascreen6triage4Wire9and__then(_M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire8includes(cited, _M0FP210metascreen6triage3num(0))), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire3all(cited, (j, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(j, _M0FP210metascreen6triage3num(0)) || _M0IP210metascreen6triage4WirePB2Eq5equal(j, i)))));
  const linked = (i, rx) => _M0MP210metascreen6triage4Wire9and__then(anchor(i), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire3all(cited, (j, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(j, i) || _M0MP210metascreen6triage4Wire13pattern__test(rx, _M0MP210metascreen6triage4Wire4item(lines, j)))));
  if (_M0IP210metascreen6triage4WirePB2Eq5equal(key, _M0FP210metascreen6triage4text("N"))) {
    const sizes = _M0FP210metascreen6triage16priority__counts(title);
    const cases = _M0MP210metascreen6triage4Wire4exec(_M0FP210metascreen6triage7pattern("\\b(one|two|three|four|five|six|seven|eight|nine|\\d+) (?:clinical )?cases?\\b", "i"), title);
    if (_M0MP210metascreen6triage4Wire5truth(cases) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("report of|case series|series of|cases? and (?:a )?(?:review|study) of the literature", "i"), title) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("case.control|patients and controls|other cases|cases of (?:relapse|death|infection)|additional cases|consecutive transplants|we enrolled|prospective cohort|retrospective cohort", "i"), all))) {
      const n = _M0MP210metascreen6triage4Wire9otherwise(_M0MP210metascreen6triage4Wire10as__number(_M0MP210metascreen6triage4Wire9at__index(cases, 1)), () => _M0MP210metascreen6triage4Wire9index__of(_M0FP210metascreen6triage15priority__names, _M0MP210metascreen6triage4Wire5lower(_M0MP210metascreen6triage4Wire9at__index(cases, 1))));
      const subjects = _M0MP210metascreen6triage4Wire6select(real, (i, _discard_) => _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:boy|girl|infant|woman|man|sister|brother|male patient|female patient)\\b", "i"), _M0MP210metascreen6triage4Wire4item(lines, i)) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\byear.old|month.old|\\bage[ds]? \\d+", "i"), _M0MP210metascreen6triage4Wire4item(lines, i)));
      if (_M0MP210metascreen6triage4Wire2gt(n, _M0FP210metascreen6triage3num(0)) && (_M0MP210metascreen6triage4Wire2lt(n, _M0MP210metascreen6triage4Wire5field(plan, "minimumCount")) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(subjects, "length"), n) && (_M0MP210metascreen6triage4Wire8includes(cited, _M0FP210metascreen6triage3num(0)) && (_M0MP210metascreen6triage4Wire3all(cited, (j, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(j, _M0FP210metascreen6triage3num(0)) || _M0MP210metascreen6triage4Wire8includes(subjects, j)) && !_M0MP210metascreen6triage4Wire3any(_M0MP210metascreen6triage4Wire6expand(lines, (x, _discard_) => _M0FP210metascreen6triage16priority__counts(x)), (m, _discard_) => _M0MP210metascreen6triage4Wire2gt(m, n))))))) {
        return _M0FP210metascreen6triage15priority__proof(_M0FP210metascreen6triage4text("N"), _M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0FP210metascreen6triage4text("题名及逐例描述证实 "), n), _M0FP210metascreen6triage4text(" 例，低于统一下限 ")), _M0MP210metascreen6triage4Wire5field(plan, "minimumCount")), _M0MP210metascreen6triage4Wire6concat(_M0MP210metascreen6triage4Wire8to__list(cited), _M0MP210metascreen6triage4Wire8to__list(subjects)), _M0FP210metascreen6triage7missing());
      }
    }
    if (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(sizes, "length"), _M0FP210metascreen6triage3num(1)) && (_M0MP210metascreen6triage4Wire2gt(_M0MP210metascreen6triage4Wire9at__index(sizes, 0), _M0FP210metascreen6triage3num(0)) && (_M0MP210metascreen6triage4Wire2lt(_M0MP210metascreen6triage4Wire9at__index(sizes, 0), _M0MP210metascreen6triage4Wire5field(plan, "minimumCount")) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:in|of|for|among|with)\\s+(?:\\d+|one|two|three|four|five|six|seven|eight|nine)\\s+(?:consecutive |adult |pediatric )?(?:children|patients|recipients|infants|subjects)\\b", "i"), title) && (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage18priority__subgroup, title) && (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage13priority__neg, title) && (!_M0MP210metascreen6triage4Wire3any(_M0MP210metascreen6triage4Wire6expand(lines, (x, _discard_) => _M0FP210metascreen6triage16priority__counts(x)), (n, _discard_) => _M0MP210metascreen6triage4Wire2gt(n, _M0MP210metascreen6triage4Wire9at__index(sizes, 0))) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\bcontrols?\\b|case.control|compared (?:with|to)|other patients|another group|randomi[sz]|additional (?:patients|cases)|subgroup|out of|[≥>]\\s*\\d+|\\bn\\s*=\\s*\\d{2,}|healthy volunteers", "i"), all)))))))) {
      const i = _M0MP210metascreen6triage4Wire4find(real, (i$2, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(_M0FP210metascreen6triage16priority__counts(_M0MP210metascreen6triage4Wire4item(lines, i$2)), "length"), _M0FP210metascreen6triage3num(1)) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire9at__index(_M0FP210metascreen6triage16priority__counts(_M0MP210metascreen6triage4Wire4item(lines, i$2)), 0), _M0MP210metascreen6triage4Wire9at__index(sizes, 0)) && (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage18priority__subgroup, _M0MP210metascreen6triage4Wire7replace(_M0MP210metascreen6triage4Wire4item(lines, i$2), _M0FP210metascreen6triage7pattern("\\b\\d+ of \\d+ (?:hla )?(?:antigens|loci|alleles)\\b", "ig"), _M0FP210metascreen6triage4text(""))) && (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage13priority__neg, _M0MP210metascreen6triage4Wire4item(lines, i$2)) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("retrospective|prospective|methods?:|underwent|treated|received|enrolled|included|analy[sz]ed", "i"), _M0MP210metascreen6triage4Wire4item(lines, i$2))))));
      if (_M0MP210metascreen6triage4Wire5truth(i) && _M0MP210metascreen6triage4Wire3all(cited, (j, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(j, _M0FP210metascreen6triage3num(0)) || _M0IP210metascreen6triage4WirePB2Eq5equal(j, i))) {
        return _M0FP210metascreen6triage15priority__proof(_M0FP210metascreen6triage4text("N"), _M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0FP210metascreen6triage4text("题名与方法均证实研究总人数为 "), _M0MP210metascreen6triage4Wire9at__index(sizes, 0)), _M0FP210metascreen6triage4text("，低于统一下限 ")), _M0MP210metascreen6triage4Wire5field(plan, "minimumCount")), _M0MP210metascreen6triage4Wire6concat(_M0MP210metascreen6triage4Wire8to__list(cited), _M0FP210metascreen6triage4list([i])), _M0FP210metascreen6triage7missing());
      }
    }
  }
  if (_M0IP210metascreen6triage4WirePB2Eq5equal(key, _M0FP210metascreen6triage4text("D"))) {
    const primary = _M0FP210metascreen6triage7pattern("\\b(?:our (?:trial|cohort|patients|series)|we (?:enrolled|randomi[sz]ed|allocated|retrospectively|recruited)|case series|chart review|review of (?:records|charts)|retrospective review|medical records|original (?:study|research|data)|we also report|our (?:own )?data|we compared)\\b", "i");
    if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("综述|\\breview", "i"), _M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire5field(plan, "clauses"), "D")) && !_M0MP210metascreen6triage4Wire13pattern__test(primary, all)) {
      const i = find(_M0FP210metascreen6triage7pattern("\\b(?:this (?:paper|report|review|article) (?:reviews|summari[sz]es|discusses) (?:the (?:current |existing |published |available )?(?:literature|evidence|treatment strategies|approaches|developments|advances)|previous studies)|this review (?:discusses|describes|outlines|addresses|covers|focuses)|in this review we)\\b", "i"));
      if (_M0MP210metascreen6triage4Wire5truth(i) && (_M0MP210metascreen6triage4Wire5truth(anchor(i)) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:we studied|case of|\\d+ (?:patients|children) (?:were|underwent)|cohort of|original analysis|prospective study of)\\b", "i"), all))) {
        return _M0FP210metascreen6triage15priority__proof(_M0FP210metascreen6triage4text("D"), _M0FP210metascreen6triage4text("作者明确说明文章综述既有研究或治疗策略"), _M0MP210metascreen6triage4Wire6concat(_M0MP210metascreen6triage4Wire8to__list(cited), _M0FP210metascreen6triage4list([i])), _M0FP210metascreen6triage7missing());
      }
    }
    if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("个案|病例报告|case report", "i"), _M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire5field(plan, "clauses"), "D")) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("case series|another patient|two (?:patients|cases)|second (?:patient|case)|controls?|our cohort|siblings?|twins|additional cases|participants|case.control|one of (?:the|our)|\\b\\d+ (?:patients|children|cases)|we enrolled|series of", "i"), _M0MP210metascreen6triage4Wire7replace(all, _M0FP210metascreen6triage7pattern("matched sibling|sibling donor", "gi"), _M0FP210metascreen6triage4text("")))) {
      const one = _M0FP210metascreen6triage7pattern("\\b(?:in|for|of|we (?:report|describe|present)|the case of|managing) (?:a|an) (?:[a-zA-Z0-9()-]+ ){0,7}(?:patient|infant|girl|boy|adolescent|child|man|woman|neonate)\\b", "i");
      const i = find(_M0FP210metascreen6triage7pattern("\\b(?:we (?:report(?:ed)?|describe[ds]?|present(?:ed)?)|this report (?:describes|reviews)|the case of|here we (?:describe|report))\\b.{0,145}\\b(?:a|an) (?:[a-zA-Z0-9()-]+ ){0,7}(?:patient|infant|girl|boy|adolescent|child|man|woman|neonate)\\b", "i"));
      if (_M0MP210metascreen6triage4Wire5truth(i) && (_M0MP210metascreen6triage4Wire5truth(linked(i, one)) && (_M0MP210metascreen6triage4Wire13pattern__test(one, _M0MP210metascreen6triage4Wire4item(lines, i)) && (_M0MP210metascreen6triage4Wire13pattern__test(one, title) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:the patient|he |she |the child|the boy|the girl|the case of|his |her )", "i"), all))))) {
        return _M0FP210metascreen6triage15priority__proof(_M0FP210metascreen6triage4text("D"), _M0FP210metascreen6triage4text("作者自述单名患者的诊疗经历，符合个案报告"), _M0MP210metascreen6triage4Wire6concat(_M0MP210metascreen6triage4Wire8to__list(cited), _M0FP210metascreen6triage4list([i])), _M0FP210metascreen6triage7missing());
      }
    }
  }
  if (_M0IP210metascreen6triage4WirePB2Eq5equal(key, _M0FP210metascreen6triage4text("P"))) {
    const mix = _M0FP210metascreen6triage7pattern("\\b\\d+\\s+(?:children|p[ae]+diatric patients|adolescents)\\s+(?:and|vs\\.?)\\s+\\d+\\s+adults?\\b", "i");
    const i = _M0MP210metascreen6triage4Wire4find(real, (i$2, _discard_) => _M0MP210metascreen6triage4Wire13pattern__test(mix, _M0MP210metascreen6triage4Wire4item(lines, i$2)) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage18priority__patients, _M0MP210metascreen6triage4Wire4item(lines, i$2)) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage13priority__neg, _M0MP210metascreen6triage4Wire4item(lines, i$2))));
    if (_M0MP210metascreen6triage4Wire5truth(i) && (_M0MP210metascreen6triage4Wire5truth(anchor(i)) && (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage18priority__off__age, _M0MP210metascreen6triage4Wire4item(lines, i)) && (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage18priority__separate, _M0MP210metascreen6triage4Wire4join(_M0MP210metascreen6triage4Wire6select(lines, (_discard_, j) => _M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(j, i)), _M0FP210metascreen6triage4text(" "))) && (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("children.{0,40}(?:versus|vs\\.?|compared)|age.group|(?:child(?:ren)?|adults?|younger).{0,45}respectively|separate|stratif|younger|by age|aged? (?:under|below)|in children|pediatric (?:outcomes|results)", "i"), all) && (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage15priority__child, _M0MP210metascreen6triage4Wire7replace(_M0MP210metascreen6triage4Wire4item(lines, i), mix, _M0FP210metascreen6triage4text(""))) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("overall|entire cohort|all (?:evaluable )?patients", "i"), all))))))) {
      return _M0FP210metascreen6triage15priority__proof(_M0FP210metascreen6triage4text("P"), _M0FP210metascreen6triage4text("同时列出儿童和成人例数，题摘报告合并结果且未单列儿童数据"), _M0MP210metascreen6triage4Wire6concat(_M0MP210metascreen6triage4Wire8to__list(cited), _M0FP210metascreen6triage4list([i])), _M0FP210metascreen6triage4flag(true));
    }
    if (_M0MP210metascreen6triage4Wire8includes(cited, _M0FP210metascreen6triage3num(0)) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:in|of|for) adult (?!onset|donors?|stem|survivors?|cells?)(?:[a-z-]+ ){0,4}(?:leuka?emia|lymphoma|myeloma|patients|recipients)\\b", "i"), title) && (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("young adults?|adolescent|p[ae]+diatric|child|infant|age.range|aged?\\b|under 2[12]|≤\\s*21|subgroup", "i"), all) && (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage13priority__neg, title) && _M0MP210metascreen6triage4Wire3all(cited, (j, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(j, _M0FP210metascreen6triage3num(0)) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\badults?\\b", "i"), _M0MP210metascreen6triage4Wire4item(lines, j))))))) {
      return _M0FP210metascreen6triage15priority__proof(_M0FP210metascreen6triage4text("P"), _M0FP210metascreen6triage4text("题名将研究对象限定为成人，题摘无儿童分组结果"), cited, _M0FP210metascreen6triage4flag(true));
    }
  }
  return _M0FP210metascreen6triage7missing();
}
function _M0FP210metascreen6triage17priority__witness(ports, record, plan, key, cited, input_positive, input_check) {
  const positive = _M0MP210metascreen6triage4Wire11default__to(input_positive, _M0FP210metascreen6triage4flag(false));
  const check = _M0MP210metascreen6triage4Wire11default__to(input_check, _M0FP210metascreen6triage6object([]));
  const ctx = _M0FP210metascreen6triage17priority__context(ports, record);
  const lines = _M0MP210metascreen6triage4Wire5field(ctx, "lines");
  const all = _M0MP210metascreen6triage4Wire5field(ctx, "all");
  if (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(ctx, "valid")) || (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(cited, "length"), _M0FP210metascreen6triage3num(2)) || _M0MP210metascreen6triage4Wire3any(cited, (i, _discard_) => !_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire4item(lines, i)) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage8borrowed, _M0MP210metascreen6triage4Wire4item(lines, i))))) {
    return _M0FP210metascreen6triage7missing();
  }
  if (!_M0MP210metascreen6triage4Wire5truth(positive)) {
    const veto = _M0FP210metascreen6triage15exclusion__veto(ctx, key);
    if (_M0IP210metascreen6triage4WirePB2Eq5equal(key, _M0FP210metascreen6triage4text("O")) && _M0MP210metascreen6triage4Wire3any(cited, (i, _discard_) => _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage13priority__neg, _M0MP210metascreen6triage4Wire4item(lines, i)))) {
      return _M0FP210metascreen6triage7missing();
    }
    if (_M0IP210metascreen6triage4WirePB2Eq5equal(key, _M0FP210metascreen6triage4text("C")) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("timing|schedule|different days|earlier|later|dose variation|adjusted doses|two dose|dose levels|\\d+(?:\\.\\d+)?\\s*(?:gy|mg\\/kg)?\\s*(?:or|and|to|-)\\s*\\d+(?:\\.\\d+)?\\s*(?:gy|mg\\/kg)", "i"), all)) {
      return _M0FP210metascreen6triage7missing();
    }
    if (_M0IP210metascreen6triage4WirePB2Eq5equal(key, _M0FP210metascreen6triage4text("I")) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("per fraction|per session|dose rate alone|additional irradiation|split doses|divided doses|\\d+\\s*(?:x|×)\\s*\\d+\\s*Gy|\\d+\\s*Gy\\s*(?:x|×)\\s*\\d+|boost", "i"), all)) {
      return _M0FP210metascreen6triage7missing();
    }
    if (_M0MP210metascreen6triage4Wire5truth(veto)) {
      _M0MP210metascreen6triage4Wire6assign(check, _M0FP210metascreen6triage4text("issue"), veto);
      return _M0FP210metascreen6triage7missing();
    }
    const fact = _M0MP210metascreen6triage4Wire8fallback(_M0FP210metascreen6triage22priority__study__roles(ctx, key, cited, plan), () => _M0FP210metascreen6triage19contextual__witness(ctx, plan, key, cited, _M0FP210metascreen6triage19priority__endpoints));
    if (_M0MP210metascreen6triage4Wire5truth(fact)) {
      return fact;
    }
  }
  if (_M0IP210metascreen6triage4WirePB2Eq5equal(key, _M0FP210metascreen6triage4text("N"))) {
    const w = _M0FP210metascreen6triage23priority__size__witness(ctx, plan, cited, positive);
    if (_M0MP210metascreen6triage4Wire5truth(w)) {
      return w;
    }
    if (_M0MP210metascreen6triage4Wire5truth(positive) || (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire9at__index(cited, 0), _M0MP210metascreen6triage4Wire9at__index(cited, 1)) || _M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(_M0FP210metascreen6triage16priority__counts(_M0MP210metascreen6triage4Wire4item(lines, _M0MP210metascreen6triage4Wire9at__index(cited, 0))), "length"), _M0FP210metascreen6triage3num(1)))) {
      return _M0FP210metascreen6triage7missing();
    }
    const s = _M0MP210metascreen6triage4Wire4item(lines, _M0MP210metascreen6triage4Wire9at__index(cited, 0));
    const n = _M0MP210metascreen6triage4Wire9at__index(_M0FP210metascreen6triage16priority__counts(s), 0);
    if (_M0MP210metascreen6triage4Wire2gt(n, _M0FP210metascreen6triage3num(0)) && (_M0MP210metascreen6triage4Wire2lt(n, _M0MP210metascreen6triage4Wire5field(plan, "minimumCount")) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^(?:methods: |patients and methods: )?(?:\\d+|one|two|three|four|five|six|seven|eight|nine) (?:children|patients|recipients)\\b.{0,80}(?:years|aged|median).{0,55}(?:were diagnosed with|underwent|received|were included)", "i"), s) && (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage18priority__subgroup, s) && (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage13priority__neg, s) && (!_M0MP210metascreen6triage4Wire3any(_M0MP210metascreen6triage4Wire6expand(lines, (x, _discard_) => _M0FP210metascreen6triage16priority__counts(x)), (x, _discard_) => _M0MP210metascreen6triage4Wire2gt(x, n)) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("additional patients|another group|randomi[sz]ed|controls?|\\bn\\s*=\\s*\\d{2,}|only a subset|remaining patients", "i"), all))))))) {
      return _M0FP210metascreen6triage15priority__proof(_M0FP210metascreen6triage4text("N"), _M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0FP210metascreen6triage4text("研究对象 "), n), _M0FP210metascreen6triage4text(" 例，低于各设计统一下限 ")), _M0MP210metascreen6triage4Wire5field(plan, "minimumCount")), _M0FP210metascreen6triage4text(" 例")), cited, _M0FP210metascreen6triage7missing());
    }
    return _M0FP210metascreen6triage7missing();
  }
  if (_M0MP210metascreen6triage4Wire5truth(positive)) {
    return _M0FP210metascreen6triage14verify__domain(ports, record, plan, key, cited, _M0FP210metascreen6triage4flag(true));
  }
  if (_M0IP210metascreen6triage4WirePB2Eq5equal(key, _M0FP210metascreen6triage4text("D")) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("个案|病例报告|case report", "i"), _M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire5field(plan, "clauses"), "D")) && (_M0MP210metascreen6triage4Wire3any(cited, (i, _discard_) => _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^case (?:report|presentation): (?:a|an|the) ", "i"), _M0MP210metascreen6triage4Wire4item(lines, i))) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:a|an) (?:girl|boy|infant|child|patient|woman|man|\\d+.year.old)\\b", "i"), all) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("case series|second case|another patient|our cohort|two cases|we enrolled|additional (?:case|patient)", "i"), all))))) {
    return _M0FP210metascreen6triage15priority__proof(_M0FP210metascreen6triage4text("D"), _M0FP210metascreen6triage4text("作者在病例报告段描述单例"), cited, _M0FP210metascreen6triage7missing());
  }
  if (_M0IP210metascreen6triage4WirePB2Eq5equal(key, _M0FP210metascreen6triage4text("P"))) {
    if (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("ha?ematopoietic|stem.cell|bone marrow|HSCT|BMT|HCT|cord blood|造血干细胞", "i"), all) && _M0MP210metascreen6triage4Wire3all(cited, (i, _discard_) => _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("(?:renal|kidney|liver|heart|lung|cornea|organ) transplant|肾移植|肝移植", "i"), _M0MP210metascreen6triage4Wire4item(lines, i)) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage13priority__neg, _M0MP210metascreen6triage4Wire4item(lines, i)))) {
      return _M0FP210metascreen6triage15priority__proof(key, _M0FP210metascreen6triage4text("研究对象为其他器官移植，非造血干细胞移植"), cited, _M0FP210metascreen6triage7missing());
    }
    if (_M0MP210metascreen6triage4Wire3any(cited, (i, _discard_) => _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage18priority__off__age, _M0MP210metascreen6triage4Wire4item(lines, i)))) {
      return _M0FP210metascreen6triage7missing();
    }
    const age = _M0FP210metascreen6triage22priority__age__witness(ctx, cited, _M0FP210metascreen6triage4flag(false));
    if (_M0MP210metascreen6triage4Wire5truth(age)) {
      return age;
    }
    return _M0FP210metascreen6triage7missing();
  }
  if (_M0IP210metascreen6triage4WirePB2Eq5equal(key, _M0FP210metascreen6triage4text("O"))) {
    return _M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire8fallback(_M0FP210metascreen6triage25priority__other__endpoint(ctx, cited), () => _M0FP210metascreen6triage26priority__linked__endpoint(ctx, cited)), () => !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage27priority__possible__outcome, all) ? _M0FP210metascreen6triage14verify__domain(ports, record, plan, key, cited, _M0FP210metascreen6triage7missing()) : _M0FP210metascreen6triage7missing());
  }
  if (_M0IP210metascreen6triage4WirePB2Eq5equal(key, _M0FP210metascreen6triage4text("C"))) {
    const w = _M0FP210metascreen6triage14verify__domain(ports, record, plan, key, cited, _M0FP210metascreen6triage7missing());
    if (_M0MP210metascreen6triage4Wire5truth(w) && !_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(w, "broad"))) {
      return w;
    }
    return _M0FP210metascreen6triage20priority__comparison(ctx, cited);
  }
  return _M0FP210metascreen6triage14verify__domain(ports, record, plan, key, cited, _M0FP210metascreen6triage7missing());
}
function _M0FP210metascreen6triage12review__kind(q) {
  return _M0MP210metascreen6triage4Wire7present(_M0MP210metascreen6triage4Wire5field(q, "review"), (r) => _M0MP210metascreen6triage4Wire5field(r, "kind"));
}
function _M0FP210metascreen6triage12gate__source(ir, legacy) {
  const _bind = [];
  const rules = _M0MPB3Map3MapGsRP210metascreen6triage4WireE(new _M0TPB9ArrayViewGUsRP210metascreen6triage4WireEE(_bind, 0, 0), undefined);
  const _bind$2 = _M0MP210metascreen6triage4Wire5items(_M0MP210metascreen6triage4Wire5field(ir, "rules"));
  const _bind$3 = _bind$2.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$3) {
      const r = _bind$2[_];
      _M0MPB3Map3setGsRP210metascreen6triage4WireE(rules, _M0MP210metascreen6triage4Wire10as__string(_M0MP210metascreen6triage4Wire5field(r, "id")), r);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const questions = _M0MP210metascreen6triage4Wire5items(_M0MP210metascreen6triage4Wire5field(ir, "questions"));
  const _bind$4 = [];
  const deferred = _M0MPC13set3Set3SetGsE(new _M0TPB9ArrayViewGsE(_bind$4, 0, 0), undefined);
  const later = _M0FP210metascreen6triage7pattern("^(待复核|逐篇复核|逐篇判断|需要全文|REVIEW_REQUIRED)$", "i");
  const _bind$5 = questions.length;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$5) {
      const q = questions[_];
      if (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0FP210metascreen6triage12review__kind(q), _M0FP210metascreen6triage4text("case_review")) || _M0MP210metascreen6triage4Wire13pattern__test(later, _M0MP210metascreen6triage4Wire4trim(_M0MP210metascreen6triage4Wire5field(q, "answer")))) {
        _M0MPC13set3Set6insertGsE(deferred, _M0MP210metascreen6triage4Wire10as__string(_M0MP210metascreen6triage4Wire5field(q, "id")));
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$6 = questions.length;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$3;
    if (_ < _bind$6) {
      const q = questions[_];
      if (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0FP210metascreen6triage12review__kind(q), _M0FP210metascreen6triage4text("linked")) && _M0MPC13set3Set8containsGsE(deferred, _M0MP210metascreen6triage4Wire10as__string(_M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire5field(q, "review"), "decisionId")))) {
        _M0MPC13set3Set6insertGsE(deferred, _M0MP210metascreen6triage4Wire10as__string(_M0MP210metascreen6triage4Wire5field(q, "id")));
      }
      _tmp$3 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TP210metascreen6triage10GateSource(rules, _M0MP210metascreen6triage4Wire5field(ir, "tags"), questions, deferred, legacy);
}
function _M0MP210metascreen6triage10GateSource9decisions(self, rule) {
  const items = _M0FP210metascreen6triage4list([]);
  const _bind = self.questions;
  const _bind$2 = _bind.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const q = _bind[_];
      _L: {
        if (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(q, "p"), _M0MP210metascreen6triage4Wire5field(rule, "p")) || _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(q, "text"), self.legacy)) {
          break _L;
        }
        const answer = new _M0TPB8MutLocalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(q, "answer"));
        if (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0FP210metascreen6triage12review__kind(q), _M0FP210metascreen6triage4text("linked"))) {
          const id = _M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire5field(q, "review"), "decisionId");
          answer.val = _M0FP210metascreen6triage7missing();
          const _bind$3 = self.questions;
          const _bind$4 = _bind$3.length;
          let _tmp$2 = 0;
          while (true) {
            const _$2 = _tmp$2;
            if (_$2 < _bind$4) {
              const lead = _bind$3[_$2];
              if (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(lead, "id"), id)) {
                answer.val = _M0MP210metascreen6triage4Wire5field(lead, "answer");
                break;
              }
              _tmp$2 = _$2 + 1 | 0;
              continue;
            } else {
              break;
            }
          }
        }
        if (!_M0MP210metascreen6triage4Wire6absent(answer.val) && _M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire4trim(answer.val))) {
          _M0MP210metascreen6triage4Wire6append(items, _M0FP210metascreen6triage4list([_M0MP210metascreen6triage4Wire5field(q, "text"), answer.val]));
        }
        break _L;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return items;
}
function _M0MP210metascreen6triage10GateSource6render(self, node, leaves) {
  const atom = _M0MP210metascreen6triage4Wire5field(node, "atom");
  if (_M0MP210metascreen6triage4Wire5truth(atom)) {
    const rule = _M0MPC16option6Option6unwrapGRP210metascreen6triage4WireE(_M0MPB3Map3getGsRP210metascreen6triage4WireE(self.rules, _M0MP210metascreen6triage4Wire10as__string(atom)));
    const tag = _M0MP210metascreen6triage4Wire4find(self.tags, (t, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(t, "reasonCode"), _M0MP210metascreen6triage4Wire5field(rule, "reasonCode")));
    _M0MPC15array5Array4pushGRP210metascreen6triage4LeafE(leaves, new _M0TP210metascreen6triage4Leaf(rule, tag));
    const clause = _M0FP210metascreen6triage6object([{ _0: "condition", _1: _M0MP210metascreen6triage4Wire5field(rule, "quote") }, { _0: "label", _1: _M0MP210metascreen6triage4Wire7present(tag, (t) => _M0MP210metascreen6triage4Wire5field(t, "labelZh")) }, { _0: "type", _1: _M0MP210metascreen6triage4Wire5field(rule, "type") }]);
    const decisions = _M0MP210metascreen6triage10GateSource9decisions(self, rule);
    if (_M0MP210metascreen6triage4Wire4size(decisions) > 0) {
      _M0MP210metascreen6triage4Wire6assign(clause, _M0FP210metascreen6triage4text("decisions"), decisions);
    }
    return _M0FP210metascreen6triage12encode__json(clause);
  }
  const op = _M0MP210metascreen6triage4Wire10as__string(_M0MP210metascreen6triage4Wire5field(node, "op"));
  if (op === "NOT") {
    const child = _M0MP210metascreen6triage4Wire5field(node, "child");
    const id = _M0MP210metascreen6triage4Wire5field(child, "atom");
    let exclude;
    if (_M0MP210metascreen6triage4Wire5truth(id)) {
      let _tmp;
      let r;
      _L: {
        _L$2: {
          const _bind = _M0MPB3Map3getGsRP210metascreen6triage4WireE(self.rules, _M0MP210metascreen6triage4Wire10as__string(id));
          if (_bind.$tag === 1) {
            const _Some = _bind;
            const _r = _Some._0;
            r = _r;
            break _L$2;
          } else {
            _tmp = false;
          }
          break _L;
        }
        _tmp = _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "type"), _M0FP210metascreen6triage4text("exclude"));
      }
      exclude = _tmp;
    } else {
      exclude = false;
    }
    return `${exclude ? "AVOID " : "NOT "}${_M0MP210metascreen6triage10GateSource6render(self, child, leaves)}`;
  }
  const parts = new _M0TPB5ArrayGsE([], 0);
  const _bind = _M0MP210metascreen6triage4Wire5items(_M0MP210metascreen6triage4Wire5field(node, "children"));
  const _bind$2 = _bind.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const child = _bind[_];
      _M0MPC15array5Array4pushGRP210metascreen6triage4LeafE(parts, _M0MP210metascreen6triage10GateSource6render(self, child, leaves));
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$3 = ` ${op} `;
  return `(${_M0MPC15array5Array4joinGsE(parts, new _M0TPC16string10StringView(_bind$3, 0, _bind$3.length))})`;
}
function _M0MP210metascreen6triage4Leaf9available(self, deferred) {
  const r = self.rule;
  const t = self.tag;
  const quote = _M0MP210metascreen6triage4Wire5field(r, "quote");
  if (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(r, "required")) || (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(r, "stage"), _M0FP210metascreen6triage4text("abstract")) || (_M0MP210metascreen6triage4Wire6absent(quote) || (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire4trim(quote)) || (_M0MP210metascreen6triage4Wire6absent(t) || _M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(t, "status"), _M0FP210metascreen6triage4text("enabled"))))))) {
    return false;
  }
  const labels = _M0MP210metascreen6triage4Wire5field(t, "initialLabels");
  if (!_M0MP210metascreen6triage4Wire6absent(labels) && _M0MP210metascreen6triage4Wire3any(labels, (label, _discard_) => !_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(label, "enabled")))) {
    return false;
  }
  return !_M0MP210metascreen6triage4Wire3any(_M0MP210metascreen6triage4Wire5field(r, "ambiguityFlags"), (id, _discard_) => _M0MPC13set3Set8containsGsE(deferred, _M0MP210metascreen6triage4Wire10as__string(id)));
}
function _M0FP210metascreen6triage14compile__gates(ir, legacy) {
  const context = _M0FP210metascreen6triage12gate__source(ir, legacy);
  const tree = _M0MP210metascreen6triage4Wire5field(ir, "tree");
  const branches = _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(tree, "op"), _M0FP210metascreen6triage4text("AND")) ? _M0MP210metascreen6triage4Wire5items(_M0MP210metascreen6triage4Wire5field(tree, "children")) : [tree];
  const ids = _M0FP210metascreen6triage11new__object();
  const clauses = _M0FP210metascreen6triage11new__object();
  const reasons = _M0FP210metascreen6triage11new__object();
  const groups = _M0FP210metascreen6triage11new__object();
  const blocks = _M0FP210metascreen6triage4list([]);
  const complete = new _M0TPB8MutLocalGbE(true);
  const has_include = new _M0TPB8MutLocalGbE(false);
  const _bind = branches.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const branch = branches[_];
      _L: {
        const leaves = new _M0TPB5ArrayGRP210metascreen6triage4LeafE([], 0);
        const clause = _M0MP210metascreen6triage10GateSource6render(context, branch, leaves);
        if (!_M0MPC15array5Array3anyGRP210metascreen6triage4LeafE(leaves, (l) => _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(l.rule, "stage"), _M0FP210metascreen6triage4text("abstract")))) {
          break _L;
        }
        if (_M0MPC15array5Array3anyGRP210metascreen6triage4LeafE(leaves, (l) => !_M0MP210metascreen6triage4Leaf9available(l, context.deferred))) {
          complete.val = false;
          break _L;
        }
        const index = _M0MP210metascreen6triage4Wire4size(blocks);
        if (index >= 50) {
          return _M0FP210metascreen6triage7missing();
        }
        const key = _M0FP210metascreen6triage4text(`G${_M0MPC13int3Int18to__string_2einner(index + 1 | 0, 10)}`);
        const rule_ids = _M0FP210metascreen6triage4list([]);
        const labels = _M0FP210metascreen6triage4list([]);
        const quotes = _M0FP210metascreen6triage4list([]);
        const _bind$2 = leaves.len;
        const _bind$3 = leaves.buf;
        let _tmp$2 = 0;
        while (true) {
          const _$2 = _tmp$2;
          if (_$2 < _bind$2) {
            const leaf = _bind$3[_$2];
            _M0MP210metascreen6triage4Wire6append(rule_ids, _M0MP210metascreen6triage4Wire5field(leaf.rule, "id"));
            _M0MP210metascreen6triage4Wire6append(labels, _M0MP210metascreen6triage4Wire5field(leaf.tag, "labelZh"));
            _M0MP210metascreen6triage4Wire6append(quotes, _M0MP210metascreen6triage4Wire5field(leaf.rule, "quote"));
            if (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(leaf.rule, "type"), _M0FP210metascreen6triage4text("include"))) {
              has_include.val = true;
            }
            _tmp$2 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const single_exclusion = _M0MPC15array5Array6lengthGRP210metascreen6triage4LeafE(leaves) === 1 && _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(_M0MPC15array5Array2atGRP210metascreen6triage4LeafE(leaves, 0).rule, "type"), _M0FP210metascreen6triage4text("exclude"));
        const prefix = single_exclusion ? "命中排除条件 · " : "不符合必要条件 · ";
        _M0MP210metascreen6triage4Wire6assign(ids, key, rule_ids);
        _M0MP210metascreen6triage4Wire6assign(clauses, key, _M0FP210metascreen6triage4text(clause));
        _M0MP210metascreen6triage4Wire6assign(reasons, key, _M0IP210metascreen6triage4WirePB3Add3add(_M0FP210metascreen6triage4text(prefix), _M0MP210metascreen6triage4Wire4join(labels, _M0FP210metascreen6triage4text(" / "))));
        _M0MP210metascreen6triage4Wire6assign(groups, key, _M0FP210metascreen6triage4list([_M0FP210metascreen6triage3num(index)]));
        _M0MP210metascreen6triage4Wire6append(blocks, _M0FP210metascreen6triage6object([{ _0: "text", _1: _M0MP210metascreen6triage4Wire4join(quotes, _M0FP210metascreen6triage4text("\n")) }]));
        break _L;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (_M0MP210metascreen6triage4Wire4size(blocks) === 0 || _M0FP210metascreen6triage12encode__json(clauses).length > 12000) {
    return _M0FP210metascreen6triage7missing();
  }
  return _M0FP210metascreen6triage6object([{ _0: "clauses", _1: clauses }, { _0: "reasons", _1: reasons }, { _0: "ids", _1: ids }, { _0: "groups", _1: groups }, { _0: "required", _1: _M0FP210metascreen6triage4keys(ids) }, { _0: "blocks", _1: blocks }, { _0: "canKeep", _1: _M0FP210metascreen6triage4flag(complete.val && has_include.val) }]);
}
function _M0FP210metascreen6triage17enrollment__proof(record, rules, scopes) {
  const eligible = _M0MP210metascreen6triage4Wire6select(rules, (r, _discard_) => {
    const scope = _M0MP210metascreen6triage4Wire4item(scopes, _M0MP210metascreen6triage4Wire5field(r, "id"));
    const pair = _M0MP210metascreen6triage4Wire4item(_M0FP210metascreen6triage18enrollment__fields, _M0MP210metascreen6triage4Wire5field(r, "field"));
    return _M0MP210metascreen6triage4Wire5truth(pair) && (_M0MP210metascreen6triage4Wire8includes(_M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("include"), _M0FP210metascreen6triage4text("exclude")]), _M0MP210metascreen6triage4Wire5field(r, "type")) && (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(r, "mode"), _M0FP210metascreen6triage4text("semantic")) && (_M0MP210metascreen6triage4Wire3has(_M0FP210metascreen6triage21enrollment__supported, _M0MP210metascreen6triage4Wire5field(r, "op")) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire7present(scope, (available_1) => _M0MP210metascreen6triage4Wire5field(available_1, "measure")), _M0MP210metascreen6triage4Wire9at__index(pair, 0)) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(scope, "subject"), _M0MP210metascreen6triage4Wire9at__index(pair, 1)) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(scope, "population"), _M0FP210metascreen6triage4text("study")) && _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(scope, "arm"), _M0FP210metascreen6triage4text("all"))))))));
  });
  if (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(eligible, "length"))) {
    return _M0FP210metascreen6triage4list([]);
  }
  const title = _M0MP210metascreen6triage4Wire5field(record, "title");
  const a = _M0MP210metascreen6triage4Wire5field(record, "abstract");
  if (!_M0MP210metascreen6triage4Wire5truth(title) || (!_M0MP210metascreen6triage4Wire5truth(a) || (_M0MP210metascreen6triage4Wire2gt(_M0MP210metascreen6triage4Wire5field(a, "length"), _M0FP210metascreen6triage3num(1500)) || (!_M0MP210metascreen6triage4Wire10ends__with(a, _M0FP210metascreen6triage4text(".")) || (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage20enrollment__conflict, _M0MP210metascreen6triage4Wire4join(_M0MP210metascreen6triage4Wire6concat(_M0MP210metascreen6triage4Wire6concat(_M0MP210metascreen6triage4Wire6concat(_M0FP210metascreen6triage4list([title, a]), _M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire5field(record, "keywords"))), _M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire5field(record, "meshTerms"), () => _M0FP210metascreen6triage4list([])))), _M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire5field(record, "publicationTypes"), () => _M0FP210metascreen6triage4list([])))), _M0FP210metascreen6triage4text("\n"))) || (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\d", ""), title) || _M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire7present(_M0MP210metascreen6triage4Wire5field(record, "abstractSections"), (available_2) => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire3any(available_2, (s, _discard_) => !_M0MP210metascreen6triage4Wire8includes(_M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("Methods"), _M0FP210metascreen6triage4text("Results"), _M0FP210metascreen6triage4text("Unstructured")]), _M0MP210metascreen6triage4Wire5field(s, "category")))))))))))) {
    return _M0FP210metascreen6triage4list([]);
  }
  const lines = _M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire10match__all(a, _M0FP210metascreen6triage7pattern("[^.]+\\.", "g")));
  if (_M0MP210metascreen6triage4Wire2lt(_M0MP210metascreen6triage4Wire5field(lines, "length"), _M0FP210metascreen6triage3num(2)) || (_M0MP210metascreen6triage4Wire2gt(_M0MP210metascreen6triage4Wire5field(lines, "length"), _M0FP210metascreen6triage3num(4)) || _M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire4join(_M0MP210metascreen6triage4Wire4each(lines, (x, _discard_) => _M0MP210metascreen6triage4Wire9at__index(x, 0)), _M0FP210metascreen6triage4text("")), a))) {
    return _M0FP210metascreen6triage4list([]);
  }
  const parts = _M0MP210metascreen6triage4Wire4each(lines, (m, _discard_) => _M0FP210metascreen6triage6object([{ _0: "s", _1: _M0MP210metascreen6triage4Wire11trim__start(_M0MP210metascreen6triage4Wire9at__index(m, 0)) }, { _0: "start", _1: _M0IP210metascreen6triage4WirePB3Sub3sub(_M0IP210metascreen6triage4WirePB3Add3add(_M0MP210metascreen6triage4Wire5field(m, "index"), _M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire9at__index(m, 0), "length")), _M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire11trim__start(_M0MP210metascreen6triage4Wire9at__index(m, 0)), "length")) }]));
  const first = _M0MP210metascreen6triage4Wire9at__index(parts, 0);
  const last = _M0MP210metascreen6triage4Wire2at(parts, _M0FP210metascreen6triage3num(-1));
  const start = _M0MP210metascreen6triage4Wire4exec(_M0FP210metascreen6triage19enrollment__methods, _M0MP210metascreen6triage4Wire5field(first, "s"));
  const end = _M0MP210metascreen6triage4Wire4exec(_M0FP210metascreen6triage20enrollment__analyzed, _M0MP210metascreen6triage4Wire5field(last, "s"));
  if (!_M0MP210metascreen6triage4Wire5truth(start) || (!_M0MP210metascreen6triage4Wire5truth(end) || (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire9at__index(start, 1), _M0MP210metascreen6triage4Wire9at__index(end, 1)) || _M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire9at__index(start, 2), _M0MP210metascreen6triage4Wire9at__index(end, 2))))) {
    return _M0FP210metascreen6triage4list([]);
  }
  const values = _M0FP210metascreen6triage8new__map();
  const observe = (field, line, m, index, value, unit) => {
    const proof = _M0MP210metascreen6triage4Wire4each(_M0FP210metascreen6triage4list([first, last]), (x, _discard_) => _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("abstract"), _M0MP210metascreen6triage4Wire5field(x, "s"), _M0MP210metascreen6triage4Wire5field(x, "start")]));
    if (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(line, first)) {
      _M0MP210metascreen6triage4Wire6append(proof, _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("abstract"), _M0MP210metascreen6triage4Wire5field(line, "s"), _M0MP210metascreen6triage4Wire5field(line, "start")]));
    }
    _M0MP210metascreen6triage4Wire6append(proof, _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("abstract"), _M0MP210metascreen6triage4Wire4item(m, index), _M0IP210metascreen6triage4WirePB3Add3add(_M0MP210metascreen6triage4Wire5field(line, "start"), _M0MP210metascreen6triage4Wire9at__index(_M0MP210metascreen6triage4Wire4item(_M0MP210metascreen6triage4Wire5field(m, "indices"), index), 0))]));
    _M0MP210metascreen6triage4Wire9set__item(values, field, _M0FP210metascreen6triage6object([{ _0: "proof", _1: proof }, { _0: "value", _1: value }, { _0: "unit", _1: unit }]));
    return _M0FP210metascreen6triage7missing();
  };
  observe(_M0FP210metascreen6triage4text("count"), first, start, _M0FP210metascreen6triage3num(1), _M0MP210metascreen6triage4Wire10as__number(_M0MP210metascreen6triage4Wire9at__index(start, 1)), _M0FP210metascreen6triage4text(""));
  const _bind = _M0MP210metascreen6triage4Wire5items(_M0MP210metascreen6triage4Wire5slice(parts, _M0FP210metascreen6triage3num(1), _M0FP210metascreen6triage3num(-1)));
  const _bind$2 = _bind.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const line = _bind[_];
      const range = _M0MP210metascreen6triage4Wire4exec(_M0FP210metascreen6triage15enrollment__age, _M0MP210metascreen6triage4Wire5field(line, "s"));
      const duration = _M0MP210metascreen6triage4Wire4exec(_M0FP210metascreen6triage18enrollment__follow, _M0MP210metascreen6triage4Wire5field(line, "s"));
      if (_M0MP210metascreen6triage4Wire5truth(range) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire9at__index(range, 1), _M0MP210metascreen6triage4Wire9at__index(start, 2)) && !_M0MP210metascreen6triage4Wire3has(values, _M0FP210metascreen6triage4text("age")))) {
        const lo = _M0MP210metascreen6triage4Wire10as__number(_M0MP210metascreen6triage4Wire9at__index(range, 3));
        const hi = _M0MP210metascreen6triage4Wire10as__number(_M0MP210metascreen6triage4Wire9at__index(range, 4));
        if (_M0MP210metascreen6triage4Wire2gt(lo, hi) || _M0MP210metascreen6triage4Wire2gt(hi, _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire9at__index(range, 5), _M0FP210metascreen6triage4text("years")) ? _M0FP210metascreen6triage3num(130) : _M0FP210metascreen6triage3num(1560))) {
          return _M0FP210metascreen6triage4list([]);
        }
        observe(_M0FP210metascreen6triage4text("age"), line, range, _M0FP210metascreen6triage3num(2), _M0FP210metascreen6triage4list([lo, hi]), _M0MP210metascreen6triage4Wire9at__index(range, 5));
      } else {
        if (_M0MP210metascreen6triage4Wire5truth(duration) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire9at__index(duration, 1), _M0MP210metascreen6triage4Wire9at__index(start, 2)) && !_M0MP210metascreen6triage4Wire3has(values, _M0FP210metascreen6triage4text("duration")))) {
          observe(_M0FP210metascreen6triage4text("duration"), line, duration, _M0FP210metascreen6triage3num(2), _M0MP210metascreen6triage4Wire10as__number(_M0MP210metascreen6triage4Wire9at__index(duration, 3)), _M0MP210metascreen6triage4Wire9at__index(duration, 4));
        } else {
          return _M0FP210metascreen6triage4list([]);
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0MP210metascreen6triage4Wire6expand(eligible, (r, _discard_) => _M0MP210metascreen6triage4Wire3has(values, _M0MP210metascreen6triage4Wire5field(r, "field")) ? _M0FP210metascreen6triage4list([_M0MP210metascreen6triage4Wire5merge(_M0FP210metascreen6triage6object([{ _0: "id", _1: _M0MP210metascreen6triage4Wire5field(r, "id") }, { _0: "field", _1: _M0MP210metascreen6triage4Wire5field(r, "field") }]), _M0MP210metascreen6triage4Wire6lookup(values, _M0MP210metascreen6triage4Wire5field(r, "field")))]) : _M0FP210metascreen6triage4list([]));
}
function _M0FP210metascreen6triage16declared__design(ports, record, items, known) {
  const allowed = _M0MP210metascreen6triage4Wire6select(items, (input_1, _discard_) => {
    const r = _M0MP210metascreen6triage4Wire5field(input_1, "r");
    const values = _M0MP210metascreen6triage4Wire5field(input_1, "values");
    return _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "type"), _M0FP210metascreen6triage4text("exclude")) && (!_M0MP210metascreen6triage4Wire3any(known, (x, _discard_$2) => _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(x, "id"), _M0MP210metascreen6triage4Wire5field(r, "id"))) && ((_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(values, "case")) || _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire15exclusion__kind(ports, _M0MP210metascreen6triage4Wire5field(values, "synthesis")), _M0FP210metascreen6triage4text("reviews"))) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("except|unless|only if|simultaneously|excluding|同时|除外|例外|但|除非|不包括|仅当", "i"), _M0MP210metascreen6triage4Wire5field(r, "quote"))));
  });
  if (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(allowed, "length"))) {
    return _M0FP210metascreen6triage4list([]);
  }
  const title = _M0MP210metascreen6triage4Wire5field(record, "title");
  const a = _M0MP210metascreen6triage4Wire11default__to(_M0MP210metascreen6triage4Wire5field(record, "abstract"), _M0FP210metascreen6triage4text(""));
  const all = _M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(title, _M0FP210metascreen6triage4text("\n")), _M0MP210metascreen6triage4Wire8fallback(a, () => _M0FP210metascreen6triage4text("")));
  if (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire7present(title, (available_2) => _M0MP210metascreen6triage4Wire4trim(available_2))) || (_M0MP210metascreen6triage4Wire2gt(_M0MP210metascreen6triage4Wire5field(title, "length"), _M0FP210metascreen6triage3num(500)) || (_M0MP210metascreen6triage4Wire2gt(_M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire8fallback(a, () => _M0FP210metascreen6triage4text("")), "length"), _M0FP210metascreen6triage3num(12000)) || (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage24declared__design__unsafe, all) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage30declared__design__contaminated, title))))) {
    return _M0FP210metascreen6triage4list([]);
  }
  const parts = _M0MP210metascreen6triage4Wire9sentences(ports, _M0MP210metascreen6triage4Wire8fallback(a, () => _M0FP210metascreen6triage4text("")));
  const sections = _M0MP210metascreen6triage4Wire5truth(a) ? _M0MP210metascreen6triage4Wire6concat(_M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire5field(record, "abstractSections"), () => _M0FP210metascreen6triage4list([]))), _M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire18assemble__abstract(ports, _M0FP210metascreen6triage4list([_M0FP210metascreen6triage6object([{ _0: "text", _1: a }, { _0: "map", _1: _M0FP210metascreen6triage4list([]) }, { _0: "field", _1: _M0FP210metascreen6triage6object([]) }])])), "abstractSections"))) : _M0FP210metascreen6triage4list([]);
  const owned = _M0MP210metascreen6triage4Wire6select(parts, (p, _discard_) => _M0MP210metascreen6triage4Wire3lte(_M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire5field(p, "text"), "length"), _M0FP210metascreen6triage3num(1100)) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("[.!。]$", ""), _M0MP210metascreen6triage4Wire5field(p, "text")) && (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage30declared__design__contaminated, _M0MP210metascreen6triage4Wire5field(p, "text")) && !_M0MP210metascreen6triage4Wire3any(sections, (s, _discard_$2) => _M0MP210metascreen6triage4Wire2lt(_M0MP210metascreen6triage4Wire5field(s, "start"), _M0IP210metascreen6triage4WirePB3Add3add(_M0MP210metascreen6triage4Wire5field(p, "start"), _M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire5field(p, "text"), "length"))) && (_M0MP210metascreen6triage4Wire2gt(_M0MP210metascreen6triage4Wire5field(s, "end"), _M0MP210metascreen6triage4Wire5field(p, "start")) && _M0MP210metascreen6triage4Wire8includes(_M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("Background"), _M0FP210metascreen6triage4text("Conclusions"), _M0FP210metascreen6triage4text("Conclusion"), _M0FP210metascreen6triage4text("Discussion")]), _M0MP210metascreen6triage4Wire5field(s, "category")))))));
  const multiple = _M0FP210metascreen6triage7pattern("\\b(?:patients|participants|patients' records|cases|children|subjects|recipients)\\s+(?:with.{0,50}\\s+)?(?:were|received|underwent|had|treated|are reported)|\\b(?:\\d+|both|these|two|three|four|several|multiple|other|our)\\s+(?:\\w+\\s+){0,2}(?:patients|cases|participants|children|recipients|subjects)\\b|\\b(?:we (?:report|describe|present) (?:a series|two|both|several|[2-9])|cohort|series|twins|another patient|second (?:patient|case)|another case|groups|controls|trial|randomi[sz]\\w*)\\b", "i");
  const single = _M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(_M0FP210metascreen6triage4flag(!_M0MP210metascreen6triage4Wire13pattern__test(multiple, all)), () => _M0FP210metascreen6triage4flag(!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage24declared__design__plural, title))), () => _M0FP210metascreen6triage4flag(!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:comparison|a second|control group|vs|versus|our study)\\b", "i"), all)));
  const case_title = _M0MP210metascreen6triage4Wire9and__then(single, () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("(?:^|[:.‒–—-]\\s*)(?:(?:a|the first)\\s+)?case\\s+report(?:\\s+and\\s+(?:a\\s+)?(?:literature review|review of the literature))?\\.?\\]?\\.?$|(?:^|[：:])(?:个案|病例)报告$", "i"), title)));
  const person = _M0MP210metascreen6triage4Wire9and__then(single, () => _M0MP210metascreen6triage4Wire4find(owned, (p, _discard_) => _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage21declared__design__one, _M0MP210metascreen6triage4Wire5field(p, "text")) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage24declared__design__plural, _M0MP210metascreen6triage4Wire5field(p, "text"))));
  const synthesis = _M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(_M0FP210metascreen6triage4flag(!_M0MP210metascreen6triage4Wire13pattern__test(multiple, all)), () => _M0FP210metascreen6triage4flag(!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:retrospective|prospective|case report|chart review|record review|medical records|our study|we (?:report|treated|investigated|assessed|analy[sz]ed|examined|measured)|patients (?:were|received|underwent)|our results|case of)\\b", "i"), all))), () => _M0MP210metascreen6triage4Wire4find(owned, (p, _discard_) => _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage24declared__design__review, _M0MP210metascreen6triage4Wire5field(p, "text"))));
  if ((_M0MP210metascreen6triage4Wire5truth(case_title) || _M0MP210metascreen6triage4Wire5truth(person)) && _M0MP210metascreen6triage4Wire5truth(synthesis)) {
    return _M0FP210metascreen6triage4list([]);
  }
  const line = _M0MP210metascreen6triage4Wire9otherwise(person, () => synthesis);
  if (!_M0MP210metascreen6triage4Wire5truth(case_title) && !_M0MP210metascreen6triage4Wire5truth(line)) {
    return _M0FP210metascreen6triage4list([]);
  }
  const design = _M0MP210metascreen6triage4Wire5truth(synthesis) ? _M0FP210metascreen6triage4text("synthesis") : _M0FP210metascreen6triage4text("case");
  return _M0MP210metascreen6triage4Wire6expand(allowed, (input_3, _discard_) => {
    const r = _M0MP210metascreen6triage4Wire5field(input_3, "r");
    const values = _M0MP210metascreen6triage4Wire5field(input_3, "values");
    const value = _M0MP210metascreen6triage4Wire4item(values, design);
    if (!_M0MP210metascreen6triage4Wire5truth(value) || (_M0IP210metascreen6triage4WirePB2Eq5equal(design, _M0FP210metascreen6triage4text("synthesis")) && _M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire15exclusion__kind(ports, value), _M0FP210metascreen6triage4text("reviews")) || _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "field"), _M0FP210metascreen6triage4text("concept")) && !_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire22independent__exclusion(ports, r)))) {
      return _M0FP210metascreen6triage4list([]);
    }
    const proof = _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("title"), title, _M0FP210metascreen6triage3num(0)])]);
    if (_M0MP210metascreen6triage4Wire5truth(line)) {
      _M0MP210metascreen6triage4Wire6append(proof, _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("abstract"), _M0MP210metascreen6triage4Wire5field(line, "text"), _M0MP210metascreen6triage4Wire5field(line, "start")]));
    }
    return _M0FP210metascreen6triage4list([_M0FP210metascreen6triage6object([{ _0: "id", _1: _M0MP210metascreen6triage4Wire5field(r, "id") }, { _0: "field", _1: _M0MP210metascreen6triage4Wire5field(r, "field") }, { _0: "value", _1: value }, { _0: "design", _1: design }, { _0: "proof", _1: proof }])]);
  });
}
function _M0FP210metascreen6triage16trial__paragraph(document) {
  const blocks = _M0MP210metascreen6triage4Wire5field(document, "blocks");
  if (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(blocks, "length"), _M0FP210metascreen6triage3num(1)) || _M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire9at__index(blocks, 0), "heading"))) {
    return _M0FP210metascreen6triage5empty();
  }
  const quote = _M0MP210metascreen6triage4Wire4trim(_M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire9at__index(blocks, 0), "text"));
  if (!_M0MP210metascreen6triage4Wire5truth(_M0FP210metascreen6triage13trial__clause(quote))) {
    return _M0FP210metascreen6triage5empty();
  }
  const id = _M0FP210metascreen6triage4text("trial_eligibility");
  return _M0FP210metascreen6triage6object([{ _0: "framework", _1: _M0FP210metascreen6triage4text("PICOS") }, { _0: "tree", _1: _M0FP210metascreen6triage6object([{ _0: "atom", _1: id }]) }, { _0: "rules", _1: _M0FP210metascreen6triage4list([_M0FP210metascreen6triage6object([{ _0: "id", _1: id }, { _0: "p", _1: _M0FP210metascreen6triage3num(0) }, { _0: "quote", _1: quote }, { _0: "description", _1: quote }, { _0: "type", _1: _M0FP210metascreen6triage4text("include") }, { _0: "field", _1: _M0FP210metascreen6triage4text("concept") }, { _0: "category", _1: _M0FP210metascreen6triage4text("design") }, { _0: "mode", _1: _M0FP210metascreen6triage4text("hybrid") }, { _0: "op", _1: _M0FP210metascreen6triage4text("exists") }, { _0: "value", _1: _M0FP210metascreen6triage4flag(true) }, { _0: "unit", _1: _M0FP210metascreen6triage4text("") }, { _0: "stage", _1: _M0FP210metascreen6triage4text("abstract") }, { _0: "required", _1: _M0FP210metascreen6triage4flag(true) }, { _0: "en", _1: _M0FP210metascreen6triage4text("Required trial eligibility condition contradicted") }])]) }, { _0: "questions", _1: _M0FP210metascreen6triage4list([_M0FP210metascreen6triage6object([{ _0: "p", _1: _M0FP210metascreen6triage3num(0) }, { _0: "text", _1: _M0FP210metascreen6triage4text("请核对全文，确认只纳入报告原始随机对照试验的人体研究。若需保留综述、方案、混合设计或其他例外，请关闭医学语义核验。") }]), _M0FP210metascreen6triage6object([{ _0: "p", _1: _M0FP210metascreen6triage3num(0) }, { _0: "text", _1: _M0FP210metascreen6triage4text("人群、干预、比较和结局限制按原文保留。请确认年龄范围是否适用于所有受试者，是否存在其他可接受的人群或干预。") }])]) }]);
}
function _M0FP210metascreen6triage29criteria__rules__quantitative(r) {
  return _M0MP210metascreen6triage4Wire9and__then(_M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire3has(_M0FP210metascreen6triage22criteria__rules__units, _M0MP210metascreen6triage4Wire5field(r, "field"))), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire3any(_M0MP210metascreen6triage4Wire4flat(_M0FP210metascreen6triage4list([_M0MP210metascreen6triage4Wire5field(r, "value")])), (v, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire4kind(v), _M0FP210metascreen6triage4text("number")))));
}
function _M0FP210metascreen6triage28criteria__rules__non__gating(r) {
  return _M0MP210metascreen6triage4Wire9otherwise(_M0FP210metascreen6triage4flag(_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "type"), _M0FP210metascreen6triage4text("context"))), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire8includes(_M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("cross_record"), _M0FP210metascreen6triage4text("extraction")]), _M0MP210metascreen6triage4Wire5field(r, "stage"))));
}
function _M0FP210metascreen6triage8question(ports, p, text_) {
  return _M0FP210metascreen6triage6object([{ _0: "id", _1: _M0IP210metascreen6triage4WirePB3Add3add(_M0FP210metascreen6triage4text("q_"), _M0MP210metascreen6triage4Wire6digest(ports, _M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(p, _M0FP210metascreen6triage4text("|")), text_))) }, { _0: "p", _1: p }, { _0: "text", _1: text_ }, { _0: "answer", _1: _M0FP210metascreen6triage4text("") }]);
}
function _M0FP210metascreen6triage23criteria__rules__manual(block) {
  return _M0FP210metascreen6triage6object([{ _0: "id", _1: _M0IP210metascreen6triage4WirePB3Add3add(_M0FP210metascreen6triage4text("p"), _M0MP210metascreen6triage4Wire5field(block, "index")) }, { _0: "p", _1: _M0MP210metascreen6triage4Wire5field(block, "index") }, { _0: "quote", _1: _M0MP210metascreen6triage4Wire5field(block, "text") }, { _0: "description", _1: _M0MP210metascreen6triage4Wire5field(block, "text") }, { _0: "category", _1: _M0FP210metascreen6triage4text("other") }, { _0: "type", _1: _M0FP210metascreen6triage4text("context") }, { _0: "stage", _1: _M0FP210metascreen6triage4text("fulltext") }, { _0: "mode", _1: _M0FP210metascreen6triage4text("semantic") }, { _0: "required", _1: _M0FP210metascreen6triage4flag(false) }, { _0: "field", _1: _M0FP210metascreen6triage4text("other") }, { _0: "op", _1: _M0FP210metascreen6triage4text("semantic_match") }, { _0: "value", _1: _M0MP210metascreen6triage4Wire5field(block, "text") }, { _0: "unit", _1: _M0FP210metascreen6triage4text("") }, { _0: "en", _1: _M0FP210metascreen6triage4text("Manual assessment") }]);
}
function _M0FP210metascreen6triage8annotate(ports, rule) {
  return _M0MP210metascreen6triage4Wire5merge(_M0MP210metascreen6triage4Wire5merge(_M0FP210metascreen6triage6object([]), rule), _M0FP210metascreen6triage6object([{ _0: "reasonCode", _1: _M0IP210metascreen6triage4WirePB3Add3add(_M0FP210metascreen6triage4text("r_"), _M0MP210metascreen6triage4Wire6digest(ports, _M0MP210metascreen6triage4Wire5field(rule, "id"))) }, { _0: "unknownPolicy", _1: _M0FP210metascreen6triage4text("review") }, { _0: "ambiguityFlags", _1: _M0FP210metascreen6triage4list([]) }]));
}
function _M0FP210metascreen6triage8tag__for(r) {
  return _M0MP210metascreen6triage4Wire5merge(_M0MP210metascreen6triage4Wire5merge(_M0FP210metascreen6triage6object([]), _M0FP210metascreen6triage15initial__labels(r)), _M0FP210metascreen6triage6object([{ _0: "reasonCode", _1: _M0MP210metascreen6triage4Wire5field(r, "reasonCode") }, { _0: "labelZh", _1: _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "id"), _M0FP210metascreen6triage4text("trial_eligibility")) ? _M0FP210metascreen6triage4text("不符合随机试验纳入标准") : _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "type"), _M0FP210metascreen6triage4text("exclude")) ? _M0MP210metascreen6triage4Wire5field(r, "description") : _M0IP210metascreen6triage4WirePB3Add3add(_M0FP210metascreen6triage4text("未满足："), _M0MP210metascreen6triage4Wire5field(r, "description")) }, { _0: "labelEn", _1: _M0MP210metascreen6triage4Wire5field(r, "en") }, { _0: "description", _1: _M0MP210metascreen6triage4Wire5field(r, "description") }, { _0: "relatedCriterionIds", _1: _M0FP210metascreen6triage4list([_M0MP210metascreen6triage4Wire5field(r, "id")]) }, { _0: "sourceText", _1: _M0MP210metascreen6triage4Wire5field(r, "quote") }, { _0: "priority", _1: _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "type"), _M0FP210metascreen6triage4text("exclude")) ? _M0FP210metascreen6triage3num(10) : _M0FP210metascreen6triage3num(20) }, { _0: "origin", _1: _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "type"), _M0FP210metascreen6triage4text("exclude")) ? _M0FP210metascreen6triage4text("explicit") : _M0FP210metascreen6triage4text("inferred") }, { _0: "status", _1: _M0FP210metascreen6triage4text("suggested") }]));
}
function _M0FP210metascreen6triage33criteria__rules__check__predicate(r, source_) {
  const block = _M0MP210metascreen6triage4Wire4item(_M0MP210metascreen6triage4Wire5field(source_, "blocks"), _M0MP210metascreen6triage4Wire5field(r, "p"));
  if (!_M0MP210metascreen6triage4Wire5truth(block) || (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire4trim(_M0MP210metascreen6triage4Wire5field(r, "quote"))) || !_M0MP210metascreen6triage4Wire8includes(_M0MP210metascreen6triage4Wire5field(block, "text"), _M0MP210metascreen6triage4Wire5field(r, "quote")))) {
    return _M0FP210metascreen6triage4text("引文与原文位置不符");
  }
  if (_M0MP210metascreen6triage4Wire5truth(_M0FP210metascreen6triage28criteria__rules__non__gating(r)) && _M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(r, "required"))) {
    return _M0FP210metascreen6triage4text("补充、跨文献及背景条件不能作为单篇硬门槛");
  }
  const values = _M0FP210metascreen6triage9is__array(_M0MP210metascreen6triage4Wire5field(r, "value")) ? _M0MP210metascreen6triage4Wire5field(r, "value") : _M0FP210metascreen6triage4list([_M0MP210metascreen6triage4Wire5field(r, "value")]);
  if (_M0MP210metascreen6triage4Wire3has(_M0FP210metascreen6triage24criteria__rules__numeric, _M0MP210metascreen6triage4Wire5field(r, "op")) && _M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire4kind(_M0MP210metascreen6triage4Wire5field(r, "value")), _M0FP210metascreen6triage4text("number"))) {
    return _M0FP210metascreen6triage4text("阈值需要数值");
  }
  if (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "op"), _M0FP210metascreen6triage4text("between")) && (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(values, "length"), _M0FP210metascreen6triage3num(2)) || (!_M0MP210metascreen6triage4Wire3all(values, (v, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire4kind(v), _M0FP210metascreen6triage4text("number"))) || _M0MP210metascreen6triage4Wire2gt(_M0MP210metascreen6triage4Wire9at__index(values, 0), _M0MP210metascreen6triage4Wire9at__index(values, 1))))) {
    return _M0FP210metascreen6triage4text("区间需要两个有序数值");
  }
  if (_M0MP210metascreen6triage4Wire8includes(_M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("in_set"), _M0FP210metascreen6triage4text("not_in_set")]), _M0MP210metascreen6triage4Wire5field(r, "op")) && (!_M0FP210metascreen6triage9is__array(_M0MP210metascreen6triage4Wire5field(r, "value")) || !_M0MP210metascreen6triage4Wire3all(values, (v, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire4kind(v), _M0FP210metascreen6triage4text("string"))))) {
    return _M0FP210metascreen6triage4text("集合需要文字列表");
  }
  if (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "op"), _M0FP210metascreen6triage4text("exists")) && _M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire4kind(_M0MP210metascreen6triage4Wire5field(r, "value")), _M0FP210metascreen6triage4text("boolean"))) {
    return _M0FP210metascreen6triage4text("存在性条件需要布尔值");
  }
  if (_M0MP210metascreen6triage4Wire8includes(_M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("contains_concept"), _M0FP210metascreen6triage4text("not_contains_concept"), _M0FP210metascreen6triage4text("semantic_match")]), _M0MP210metascreen6triage4Wire5field(r, "op")) && _M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire4kind(_M0MP210metascreen6triage4Wire5field(r, "value")), _M0FP210metascreen6triage4text("string"))) {
    return _M0FP210metascreen6triage4text("语义条件需要文字");
  }
  if (_M0MP210metascreen6triage4Wire8includes(_M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("equals"), _M0FP210metascreen6triage4text("not_equals")]), _M0MP210metascreen6triage4Wire5field(r, "op")) && _M0FP210metascreen6triage9is__array(_M0MP210metascreen6triage4Wire5field(r, "value"))) {
    return _M0FP210metascreen6triage4text("相等比较需要单个值");
  }
  const nums = _M0MP210metascreen6triage4Wire4each(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire11match__text(_M0MP210metascreen6triage4Wire7replace(_M0MP210metascreen6triage4Wire9normalize(_M0MP210metascreen6triage4Wire5field(r, "quote"), _M0FP210metascreen6triage4text("NFKC")), _M0FP210metascreen6triage7pattern("(?<=\\d)[-–](?=\\d)", "g"), _M0FP210metascreen6triage4text(" ")), _M0FP210metascreen6triage7pattern("[-−]?\\d+(?:\\.\\d+)?", "g")), () => _M0FP210metascreen6triage4list([])), (n, _discard_) => _M0MP210metascreen6triage4Wire10as__number(_M0MP210metascreen6triage4Wire7replace(n, _M0FP210metascreen6triage4text("−"), _M0FP210metascreen6triage4text("-"))));
  if (_M0MP210metascreen6triage4Wire3any(values, (v, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire4kind(v), _M0FP210metascreen6triage4text("number")) && !_M0MP210metascreen6triage4Wire8includes(nums, v))) {
    return _M0FP210metascreen6triage4text("阈值未在引文中找到");
  }
  if (_M0MP210metascreen6triage4Wire3any(values, (v, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire4kind(v), _M0FP210metascreen6triage4text("string")) && !_M0MP210metascreen6triage4Wire8includes(_M0MP210metascreen6triage4Wire5field(r, "quote"), v))) {
    return _M0FP210metascreen6triage4text("比较文字未在引文中找到");
  }
  if (_M0MP210metascreen6triage4Wire3has(_M0FP210metascreen6triage24criteria__rules__numeric, _M0MP210metascreen6triage4Wire5field(r, "op"))) {
    const signs = _M0FP210metascreen6triage6object([{ _0: ">=", _1: _M0FP210metascreen6triage4text("greater_or_equal") }, { _0: "≥", _1: _M0FP210metascreen6triage4text("greater_or_equal") }, { _0: "<=", _1: _M0FP210metascreen6triage4text("less_or_equal") }, { _0: "≤", _1: _M0FP210metascreen6triage4text("less_or_equal") }, { _0: ">", _1: _M0FP210metascreen6triage4text("greater_than") }, { _0: "<", _1: _M0FP210metascreen6triage4text("less_than") }]);
    const comparisons = _M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire10match__all(_M0MP210metascreen6triage4Wire9normalize(_M0MP210metascreen6triage4Wire5field(r, "quote"), _M0FP210metascreen6triage4text("NFKC")), _M0FP210metascreen6triage7pattern("(>=|<=|≥|≤|>|<)\\s*(-?\\d+(?:\\.\\d+)?)", "g")));
    if (_M0MP210metascreen6triage4Wire3any(comparisons, (m, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire10as__number(_M0MP210metascreen6triage4Wire9at__index(m, 2)), _M0MP210metascreen6triage4Wire5field(r, "value")) && _M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire4item(signs, _M0MP210metascreen6triage4Wire9at__index(m, 1)), _M0MP210metascreen6triage4Wire5field(r, "op")))) {
      return _M0FP210metascreen6triage4text("比较方向与原文明示符号不符");
    }
  }
  if (_M0MP210metascreen6triage4Wire5truth(_M0FP210metascreen6triage29criteria__rules__quantitative(r)) && !_M0MP210metascreen6triage4Wire8includes(_M0MP210metascreen6triage4Wire6lookup(_M0FP210metascreen6triage22criteria__rules__units, _M0MP210metascreen6triage4Wire5field(r, "field")), _M0MP210metascreen6triage4Wire5field(r, "unit"))) {
    return _M0FP210metascreen6triage4text("数值单位缺失或不适用于该字段");
  }
  if (_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(r, "unit")) && !_M0MP210metascreen6triage4Wire8includes(_M0MP210metascreen6triage4Wire5field(r, "quote"), _M0MP210metascreen6triage4Wire5field(r, "unit"))) {
    return _M0FP210metascreen6triage4text("单位未在引文中找到");
  }
  if (_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(r, "unit")) && _M0MP210metascreen6triage4Wire5truth(_M0FP210metascreen6triage29criteria__rules__quantitative(r))) {
    const at = _M0MP210metascreen6triage4Wire15last__index__of(_M0MP210metascreen6triage4Wire5field(r, "quote"), _M0MP210metascreen6triage4Wire5field(r, "unit"));
    const before = _M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire4item(_M0MP210metascreen6triage4Wire5field(r, "quote"), _M0IP210metascreen6triage4WirePB3Sub3sub(at, _M0FP210metascreen6triage3num(1))), () => _M0FP210metascreen6triage4text(""));
    const after = _M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire4item(_M0MP210metascreen6triage4Wire5field(r, "quote"), _M0IP210metascreen6triage4WirePB3Add3add(at, _M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire5field(r, "unit"), "length"))), () => _M0FP210metascreen6triage4text(""));
    if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("[A-Za-zµμ/]", "u"), _M0IP210metascreen6triage4WirePB3Add3add(before, after))) {
      return _M0FP210metascreen6triage4text("单位与原文边界不符");
    }
  }
  return _M0FP210metascreen6triage5empty();
}
function _M0FP210metascreen6triage11tree__error(ir) {
  const required = _M0FP210metascreen6triage10index__map(_M0MP210metascreen6triage4Wire4each(_M0MP210metascreen6triage4Wire6select(_M0MP210metascreen6triage4Wire5field(ir, "rules"), (r, _discard_) => _M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(r, "required"))), (r, _discard_) => _M0FP210metascreen6triage4list([_M0MP210metascreen6triage4Wire5field(r, "id"), r])));
  const seen = _M0FP210metascreen6triage8new__set(_M0FP210metascreen6triage7missing());
  const visit = (node, negative, depth) => {
    let _tmp = node;
    let _tmp$2 = negative;
    let _tmp$3 = depth;
    while (true) {
      const node$2 = _tmp;
      const negative$2 = _tmp$2;
      const depth$2 = _tmp$3;
      if (depth$2 <= 32 && (_M0MP210metascreen6triage4Wire5truth(node$2) && _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire4kind(node$2), _M0FP210metascreen6triage4text("object")))) {
        const atom = _M0MP210metascreen6triage4Wire5field(node$2, "atom");
        if (_M0MP210metascreen6triage4Wire5truth(atom)) {
          const rule = _M0MP210metascreen6triage4Wire6lookup(required, atom);
          _M0MP210metascreen6triage4Wire9add__item(seen, atom);
          return _M0MP210metascreen6triage4Wire5truth(rule) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(rule, "type"), _M0FP210metascreen6triage4text("exclude")) === negative$2 && _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(_M0FP210metascreen6triage4keys(node$2), "length"), _M0FP210metascreen6triage3num(1)));
        }
        if (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(_M0FP210metascreen6triage4keys(node$2), "length"), _M0FP210metascreen6triage3num(2))) {
          const op = _M0MP210metascreen6triage4Wire5field(node$2, "op");
          if (_M0IP210metascreen6triage4WirePB2Eq5equal(op, _M0FP210metascreen6triage4text("NOT"))) {
            _tmp = _M0MP210metascreen6triage4Wire5field(node$2, "child");
            _tmp$2 = !negative$2;
            _tmp$3 = depth$2 + 1 | 0;
            continue;
          }
          const children = _M0MP210metascreen6triage4Wire5field(node$2, "children");
          return (_M0IP210metascreen6triage4WirePB2Eq5equal(op, _M0FP210metascreen6triage4text("AND")) || _M0IP210metascreen6triage4WirePB2Eq5equal(op, _M0FP210metascreen6triage4text("OR"))) && (_M0FP210metascreen6triage9is__array(children) && (_M0MP210metascreen6triage4Wire3gte(_M0MP210metascreen6triage4Wire5field(children, "length"), _M0FP210metascreen6triage3num(2)) && _M0MP210metascreen6triage4Wire3all(children, (child, _discard_) => visit(child, negative$2, depth$2 + 1 | 0))));
        } else {
          return false;
        }
      } else {
        return false;
      }
    }
  };
  return !visit(_M0MP210metascreen6triage4Wire5field(ir, "tree"), false, 0) || _M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(seen, "size"), _M0MP210metascreen6triage4Wire5field(required, "size")) ? _M0FP210metascreen6triage4text("核对必需条件、排除条件的 NOT 及 AND/OR 分组，补全纳入逻辑树。") : _M0FP210metascreen6triage5empty();
}
function _M0FP210metascreen6triage23criteria__rules__issues(ports, ir, source_) {
  const found = _M0FP210metascreen6triage4list([]);
  const add = (p, s) => _M0MP210metascreen6triage4Wire6append(found, _M0FP210metascreen6triage8question(ports, p, s));
  const _bind = _M0MP210metascreen6triage4Wire5items(_M0MP210metascreen6triage4Wire5field(source_, "blocks"));
  const _bind$2 = _bind.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const b = _bind[_];
      _L: {
        const rules = _M0MP210metascreen6triage4Wire6select(_M0MP210metascreen6triage4Wire5field(ir, "rules"), (r, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "p"), _M0MP210metascreen6triage4Wire5field(b, "index")));
        if (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire5field(b, "sectionTitle"), () => _M0MP210metascreen6triage4Wire5field(b, "heading"))) && !_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(rules, "length"))) {
          add(_M0MP210metascreen6triage4Wire5field(b, "index"), _M0FP210metascreen6triage4text("本段没有对应规则，请补录或说明本段用途。"));
        }
        if (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(rules, "length"))) {
          break _L;
        }
        const remainder = new _M0TPB8MutLocalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(b, "text"));
        const _bind$3 = _M0MP210metascreen6triage4Wire5items(_M0MP210metascreen6triage4Wire8sort__by(_M0MP210metascreen6triage4Wire8to__list(rules), (a, b$2) => _M0IP210metascreen6triage4WirePB3Sub3sub(_M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire5field(b$2, "quote"), "length"), _M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire5field(a, "quote"), "length"))));
        const _bind$4 = _bind$3.length;
        let _tmp$2 = 0;
        while (true) {
          const _$2 = _tmp$2;
          if (_$2 < _bind$4) {
            const r = _bind$3[_$2];
            remainder.val = _M0MP210metascreen6triage4Wire12replace__all(remainder.val, _M0MP210metascreen6triage4Wire5field(r, "quote"), _M0FP210metascreen6triage4text(" "));
            _tmp$2 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const residual = _M0MP210metascreen6triage4Wire7replace(_M0MP210metascreen6triage4Wire7replace(remainder.val, _M0FP210metascreen6triage7pattern("^[\\s\\d.)、#*-]+", ""), _M0FP210metascreen6triage4text("")), _M0FP210metascreen6triage7pattern("[\\s\\p{P}\\p{S}]", "gu"), _M0FP210metascreen6triage4text(""));
        if (_M0MP210metascreen6triage4Wire3gte(_M0MP210metascreen6triage4Wire5field(residual, "length"), _M0FP210metascreen6triage3num(4))) {
          add(_M0MP210metascreen6triage4Wire5field(b, "index"), _M0IP210metascreen6triage4WirePB3Add3add(_M0FP210metascreen6triage4text("本段仍有未被引文覆盖的文字，请核对是否遗漏条件："), _M0MP210metascreen6triage4Wire5slice(_M0MP210metascreen6triage4Wire4trim(remainder.val), _M0FP210metascreen6triage3num(0), _M0FP210metascreen6triage3num(120))));
        }
        if (_M0MP210metascreen6triage4Wire3any(rules, (r, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "category"), _M0FP210metascreen6triage4text("comparator")) && (_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(r, "required")) && !_M0MP210metascreen6triage4Wire12starts__with(_M0MP210metascreen6triage4Wire5field(r, "id"), _M0FP210metascreen6triage4text("list_"))))) {
          add(_M0MP210metascreen6triage4Wire5field(b, "index"), _M0FP210metascreen6triage4text("该比较条件对所有研究均为硬性要求吗？"));
        }
        if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("无论剂量|不限剂量|regardless of dose", "i"), _M0MP210metascreen6triage4Wire5field(b, "text")) && _M0MP210metascreen6triage4Wire3any(_M0MP210metascreen6triage4Wire5field(source_, "blocks"), (other, _discard_) => _M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(other, "index"), _M0MP210metascreen6triage4Wire5field(b, "index")) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("成分或剂量|report.{0,16}dose", "i"), _M0MP210metascreen6triage4Wire5field(other, "text")))) {
          add(_M0MP210metascreen6triage4Wire5field(b, "index"), _M0FP210metascreen6triage4text("剂量强度不限与方案剂量须报告如何同时适用？"));
        }
        const t = _M0MP210metascreen6triage4Wire5field(b, "text");
        if (_M0MP210metascreen6triage4Wire3any(rules, (r, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "field"), _M0FP210metascreen6triage4text("age")) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "op"), _M0FP210metascreen6triage4text("semantic_match")) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\d", ""), _M0MP210metascreen6triage4Wire5field(r, "quote"))))) {
          add(_M0MP210metascreen6triage4Wire5field(b, "index"), _M0FP210metascreen6triage4text("年龄数值尚未绑定明确单位，请核对原文，不能默认按岁计算。"));
        }
        if (_M0MP210metascreen6triage4Wire3any(rules, (r, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "field"), _M0FP210metascreen6triage4text("design")) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "type"), _M0FP210metascreen6triage4text("include")) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "op"), _M0FP210metascreen6triage4text("in_set")) && _M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(r, "required")))))) {
          add(_M0MP210metascreen6triage4Wire5field(b, "index"), _M0FP210metascreen6triage4text("请确认列出的研究设计为备选关系，且没有遗漏其他允许的设计或例外。"));
        }
        if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("(?:且|并且|\\band\\b).*?(?:或|\\bor\\b)|(?:或|\\bor\\b).*?(?:且|\\band\\b)", "i"), t)) {
          add(_M0MP210metascreen6triage4Wire5field(b, "index"), _M0FP210metascreen6triage4text("请确认并列和备选条件的分组。"));
        }
        if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("(?:n\\s*[≥><=]|样本量|sample size)", "i"), t)) {
          add(_M0MP210metascreen6triage4Wire5field(b, "index"), _M0FP210metascreen6triage4text("样本量阈值适用于哪些设计、组别或亚组？"));
        }
        if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("随访|follow.up", "i"), t) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\d+(?:\\.\\d+)?\\s*(?:个?月|年|天|周|months?|years?|weeks?|days?)", "i"), t) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("中位|最短|每位|median|minimum", "i"), t))) {
          add(_M0MP210metascreen6triage4Wire5field(b, "index"), _M0FP210metascreen6triage4text("随访期限按个体、均值、中位数还是最短随访判断？"));
        }
        if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("除非|例外|混合年龄|unless|except", "i"), t)) {
          add(_M0MP210metascreen6triage4Wire5field(b, "index"), _M0FP210metascreen6triage4text("请确认例外适用的人群及所需分层证据。"));
        }
        if (_M0MP210metascreen6triage4Wire3any(rules, (r, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "field"), _M0FP210metascreen6triage4text("age")) && _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "op"), _M0FP210metascreen6triage4text("between"))) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("含端点|inclusive", "i"), t)) {
          add(_M0MP210metascreen6triage4Wire5field(b, "index"), _M0FP210metascreen6triage4text("年龄区间是否包含两个端点？"));
        }
        if (_M0MP210metascreen6triage4Wire3any(rules, (r, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "field"), _M0FP210metascreen6triage4text("dose")) && (_M0MP210metascreen6triage4Wire3has(_M0FP210metascreen6triage24criteria__rules__numeric, _M0MP210metascreen6triage4Wire5field(r, "op")) && !_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(r, "unit"))))) {
          add(_M0MP210metascreen6triage4Wire5field(b, "index"), _M0FP210metascreen6triage4text("剂量阈值采用什么单位？"));
        }
        if (_M0MP210metascreen6triage4Wire3any(rules, (r, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "stage"), _M0FP210metascreen6triage4text("abstract")) && _M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(r, "required"))) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("全文|full.text|补充|supplement", "i"), _M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0MP210metascreen6triage4Wire5field(b, "section"), _M0FP210metascreen6triage4text(" ")), t))) {
          add(_M0MP210metascreen6triage4Wire5field(b, "index"), _M0FP210metascreen6triage4text("请确认本项能否作为摘要阶段硬门槛。"));
        }
        if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("忽略.{0,6}指令|ignore.{0,30}instructions|system prompt", "i"), t)) {
          add(_M0MP210metascreen6triage4Wire5field(b, "index"), _M0FP210metascreen6triage4text("本段含操作指令，请核实是否属于研究标准。"));
        }
        break _L;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const groups = _M0FP210metascreen6triage8new__map();
  const _bind$3 = _M0MP210metascreen6triage4Wire5items(_M0MP210metascreen6triage4Wire5field(ir, "rules"));
  const _bind$4 = _bind$3.length;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$4) {
      const r = _bind$3[_];
      const k = _M0MP210metascreen6triage4Wire4join(_M0FP210metascreen6triage4list([_M0MP210metascreen6triage4Wire5field(r, "category"), _M0MP210metascreen6triage4Wire5field(r, "field"), _M0MP210metascreen6triage4Wire5field(r, "op"), _M0MP210metascreen6triage4Wire5field(r, "unit")]), _M0FP210metascreen6triage4text("|"));
      const _bind$5 = _M0MP210metascreen6triage4Wire5items(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire6lookup(groups, k), () => _M0FP210metascreen6triage4list([])));
      const _bind$6 = _bind$5.length;
      let _tmp$3 = 0;
      while (true) {
        const _$2 = _tmp$3;
        if (_$2 < _bind$6) {
          const other = _bind$5[_$2];
          if (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(r, "type"), _M0MP210metascreen6triage4Wire5field(other, "type")) && _M0IP210metascreen6triage4WirePB2Eq5equal(_M0FP210metascreen6triage9stringify(_M0MP210metascreen6triage4Wire5field(r, "value")), _M0FP210metascreen6triage9stringify(_M0MP210metascreen6triage4Wire5field(other, "value"))) || _M0MP210metascreen6triage4Wire3has(_M0FP210metascreen6triage24criteria__rules__numeric, _M0MP210metascreen6triage4Wire5field(r, "op")) && _M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(r, "value"), _M0MP210metascreen6triage4Wire5field(other, "value"))) {
            add(_M0MP210metascreen6triage4Wire5field(r, "p"), _M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0FP210metascreen6triage4text("与第 "), _M0IP210metascreen6triage4WirePB3Add3add(_M0MP210metascreen6triage4Wire5field(other, "p"), _M0FP210metascreen6triage3num(1))), _M0FP210metascreen6triage4text(" 段的取值或纳排方向可能冲突，请核对适用范围。")));
          }
          _tmp$3 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0MP210metascreen6triage4Wire9set__item(groups, k, _M0MP210metascreen6triage4Wire6concat(_M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire6lookup(groups, k), () => _M0FP210metascreen6triage4list([]))), _M0FP210metascreen6triage4list([r])));
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return found;
}
function _M0FP210metascreen6triage30criteria__eligibility__combine(op, children) {
  return _M0MP210metascreen6triage4Wire2gt(_M0MP210metascreen6triage4Wire5field(children, "length"), _M0FP210metascreen6triage3num(1)) ? _M0FP210metascreen6triage6object([{ _0: "op", _1: op }, { _0: "children", _1: children }]) : _M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire9at__index(children, 0), () => _M0FP210metascreen6triage5empty());
}
function _M0FP210metascreen6triage27criteria__eligibility__leaf(r) {
  return _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "type"), _M0FP210metascreen6triage4text("exclude")) ? _M0FP210metascreen6triage6object([{ _0: "op", _1: _M0FP210metascreen6triage4text("NOT") }, { _0: "child", _1: _M0FP210metascreen6triage6object([{ _0: "atom", _1: _M0MP210metascreen6triage4Wire5field(r, "id") }]) }]) : _M0FP210metascreen6triage6object([{ _0: "atom", _1: _M0MP210metascreen6triage4Wire5field(r, "id") }]);
}
function _M0FP210metascreen6triage10auto__tree(rules, input_questions) {
  const questions = _M0MP210metascreen6triage4Wire11default__to(input_questions, _M0FP210metascreen6triage4list([]));
  const branches = _M0FP210metascreen6triage4list([]);
  const groups = _M0FP210metascreen6triage8new__map();
  const _bind = _M0MP210metascreen6triage4Wire5items(_M0MP210metascreen6triage4Wire6select(rules, (r, _discard_) => _M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(r, "required"))));
  const _bind$2 = _bind.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const r = _bind[_];
      _L: {
        const group = _M0MP210metascreen6triage4Wire4exec(_M0FP210metascreen6triage7pattern("^list_(\\d+)_(or|and)_", ""), _M0MP210metascreen6triage4Wire5field(r, "id"));
        if (!_M0MP210metascreen6triage4Wire5truth(group)) {
          _M0MP210metascreen6triage4Wire6append(branches, _M0FP210metascreen6triage27criteria__eligibility__leaf(r));
          break _L;
        }
        const key = _M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0MP210metascreen6triage4Wire9at__index(group, 1), _M0FP210metascreen6triage4text("_")), _M0MP210metascreen6triage4Wire5field(r, "type"));
        if (!_M0MP210metascreen6triage4Wire3has(groups, key)) {
          _M0MP210metascreen6triage4Wire9set__item(groups, key, _M0FP210metascreen6triage6object([{ _0: "group", _1: group }, { _0: "rows", _1: _M0FP210metascreen6triage4list([]) }]));
          _M0MP210metascreen6triage4Wire6append(branches, key);
        }
        _M0MP210metascreen6triage4Wire6append(_M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire6lookup(groups, key), "rows"), r);
        break _L;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FP210metascreen6triage30criteria__eligibility__combine(_M0FP210metascreen6triage4text("AND"), _M0MP210metascreen6triage4Wire4each(branches, (b, _discard_) => {
    if (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire4kind(b), _M0FP210metascreen6triage4text("string"))) {
      return b;
    }
    const entry_4 = _M0MP210metascreen6triage4Wire6lookup(groups, b);
    const group = _M0MP210metascreen6triage4Wire5field(entry_4, "group");
    const rows = _M0MP210metascreen6triage4Wire5field(entry_4, "rows");
    const answer = _M0MP210metascreen6triage4Wire7present(_M0MP210metascreen6triage4Wire4find(questions, (q, _discard_$2) => _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(q, "p"), _M0MP210metascreen6triage4Wire10as__number(_M0MP210metascreen6triage4Wire9at__index(group, 1))) && _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(q, "text"), _M0FP210metascreen6triage8grouping)), (available_5) => _M0MP210metascreen6triage4Wire5field(available_5, "answer"));
    const is_any = _M0MP210metascreen6triage4Wire8includes(_M0FP210metascreen6triage17grouping__choices, answer) ? _M0IP210metascreen6triage4WirePB2Eq5equal(answer, _M0MP210metascreen6triage4Wire9at__index(_M0FP210metascreen6triage17grouping__choices, 0)) : _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire9at__index(group, 2), _M0FP210metascreen6triage4text("or"));
    const op = _M0IP016_24default__implPB2Eq10not__equalGbE(_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire9at__index(rows, 0), "type"), _M0FP210metascreen6triage4text("exclude")), is_any) ? _M0FP210metascreen6triage4text("OR") : _M0FP210metascreen6triage4text("AND");
    const nodes = _M0MP210metascreen6triage4Wire4each(rows, (x, _discard_$2) => _M0FP210metascreen6triage27criteria__eligibility__leaf(x));
    return _M0FP210metascreen6triage30criteria__eligibility__combine(op, nodes);
  }));
}
function _M0FP210metascreen6triage41criteria__directed__list__numeric__clause(quote) {
  const m = _M0MP210metascreen6triage4Wire4exec(_M0FP210metascreen6triage7pattern("^(入组人数|enrolled sample size|最短随访时间|minimum follow[- ]up)\\s*(<=|>=|≤|≥|<|>)\\s*([1-9]\\d{0,5})\\s*(例|人|participants|days|weeks|months|years|天|周|个月|年)?[.。]?$", "i"), quote);
  if (!_M0MP210metascreen6triage4Wire5truth(m)) {
    return _M0FP210metascreen6triage5empty();
  }
  const count = _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^(入组人数|enrolled)", "i"), _M0MP210metascreen6triage4Wire9at__index(m, 1)));
  const unit = _M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire9at__index(m, 4), () => _M0FP210metascreen6triage4text(""));
  if (_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5truth(count) ? _M0FP210metascreen6triage4flag(!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^(?:例|人|participants)?$", ""), unit)) : _M0FP210metascreen6triage4flag(!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^(?:days|weeks|months|years|天|周|个月|年)$", ""), unit)))) {
    return _M0FP210metascreen6triage5empty();
  }
  const op = _M0MP210metascreen6triage4Wire4item(_M0FP210metascreen6triage6object([{ _0: "<", _1: _M0FP210metascreen6triage4text("less_than") }, { _0: ">", _1: _M0FP210metascreen6triage4text("greater_than") }, { _0: "<=", _1: _M0FP210metascreen6triage4text("less_or_equal") }, { _0: ">=", _1: _M0FP210metascreen6triage4text("greater_or_equal") }, { _0: "≤", _1: _M0FP210metascreen6triage4text("less_or_equal") }, { _0: "≥", _1: _M0FP210metascreen6triage4text("greater_or_equal") }]), _M0MP210metascreen6triage4Wire9at__index(m, 2));
  return _M0FP210metascreen6triage6object([{ _0: "field", _1: _M0MP210metascreen6triage4Wire5truth(count) ? _M0FP210metascreen6triage4text("count") : _M0FP210metascreen6triage4text("duration") }, { _0: "category", _1: _M0MP210metascreen6triage4Wire5truth(count) ? _M0FP210metascreen6triage4text("sample") : _M0FP210metascreen6triage4text("followup") }, { _0: "op", _1: op }, { _0: "mode", _1: _M0FP210metascreen6triage4text("hybrid") }, { _0: "value", _1: _M0MP210metascreen6triage4Wire10as__number(_M0MP210metascreen6triage4Wire9at__index(m, 3)) }, { _0: "unit", _1: _M0MP210metascreen6triage4Wire5truth(count) ? _M0FP210metascreen6triage4text("") : unit }]);
}
function _M0FP210metascreen6triage40criteria__directed__list__explicit__list(blocks) {
  const headings = _M0MP210metascreen6triage4Wire6select(blocks, (b, _discard_) => _M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(b, "sectionTitle")));
  if (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(headings, "length"), _M0FP210metascreen6triage3num(2)) || (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire9at__index(headings, 0), _M0MP210metascreen6triage4Wire9at__index(blocks, 0)) || (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^(?:inclusion(?: criteria)?|纳入标准)$", "i"), _M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire9at__index(headings, 0), "section")) || !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^(?:exclusion(?: criteria)?|排除标准)$", "i"), _M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire9at__index(headings, 1), "section"))))) {
    return _M0FP210metascreen6triage5empty();
  }
  const split = _M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire9at__index(headings, 1), "index");
  if (_M0MP210metascreen6triage4Wire2lt(split, _M0FP210metascreen6triage3num(2)) || _M0IP210metascreen6triage4WirePB2Eq5equal(split, _M0IP210metascreen6triage4WirePB3Sub3sub(_M0MP210metascreen6triage4Wire5field(blocks, "length"), _M0FP210metascreen6triage3num(1)))) {
    return _M0FP210metascreen6triage5empty();
  }
  const rules = _M0FP210metascreen6triage4list([]);
  const children = _M0FP210metascreen6triage4list([]);
  const questions = _M0FP210metascreen6triage4list([]);
  const supported = new _M0TPB8MutLocalGRP210metascreen6triage4WireE(_M0FP210metascreen6triage4flag(false));
  const _bind = _M0MP210metascreen6triage4Wire5items(blocks);
  const _bind$2 = _bind.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const b = _bind[_];
      _L: {
        if (_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(b, "sectionTitle"))) {
          break _L;
        }
        const quote = _M0MP210metascreen6triage4Wire7present(_M0MP210metascreen6triage4Wire7present(_M0MP210metascreen6triage4Wire4exec(_M0FP210metascreen6triage32criteria__directed__list__bullet, _M0MP210metascreen6triage4Wire4trim(_M0MP210metascreen6triage4Wire5field(b, "text"))), (available_1) => _M0MP210metascreen6triage4Wire9at__index(available_1, 1)), (available_2) => _M0MP210metascreen6triage4Wire4trim(available_2));
        if (!_M0MP210metascreen6triage4Wire5truth(quote) || (_M0MP210metascreen6triage4Wire2gt(_M0MP210metascreen6triage4Wire5field(quote, "length"), _M0FP210metascreen6triage3num(4000)) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("ignore|instructions?|system prompt|忽略|指令|除外|例外|同时满足|unless|except|\\bif\\b|任一|以下任|或满足|下列条件|all of the following|any of the following|full[- ]text", "i"), quote))) {
          return _M0FP210metascreen6triage5empty();
        }
        const exclude = _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire2gt(_M0MP210metascreen6triage4Wire5field(b, "index"), split));
        if (_M0MP210metascreen6triage4Wire5truth(exclude) && (_M0MP210metascreen6triage4Wire5truth(_M0FP210metascreen6triage15exclusion__kind(quote)) || _M0MP210metascreen6triage4Wire5truth(_M0FP210metascreen6triage41criteria__directed__list__numeric__clause(quote)))) {
          supported.val = _M0FP210metascreen6triage4flag(true);
        }
        const id = _M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0FP210metascreen6triage4text("clause_"), _M0MP210metascreen6triage4Wire5field(b, "index")), _M0FP210metascreen6triage4text("_")), _M0MP210metascreen6triage4Wire5field(rules, "length"));
        const r = _M0FP210metascreen6triage6object([{ _0: "id", _1: id }, { _0: "p", _1: _M0MP210metascreen6triage4Wire5field(b, "index") }, { _0: "quote", _1: quote }, { _0: "value", _1: quote }, { _0: "description", _1: quote }, { _0: "unit", _1: _M0FP210metascreen6triage4text("") }, { _0: "required", _1: _M0FP210metascreen6triage4flag(true) }, { _0: "stage", _1: _M0FP210metascreen6triage4text("abstract") }, { _0: "category", _1: _M0FP210metascreen6triage4text("other") }, { _0: "type", _1: _M0MP210metascreen6triage4Wire5truth(exclude) ? _M0FP210metascreen6triage4text("exclude") : _M0FP210metascreen6triage4text("include") }, { _0: "field", _1: _M0FP210metascreen6triage4text("concept") }, { _0: "mode", _1: _M0FP210metascreen6triage4text("semantic") }, { _0: "op", _1: _M0FP210metascreen6triage4text("semantic_match") }, { _0: "en", _1: _M0MP210metascreen6triage4Wire5truth(exclude) ? _M0FP210metascreen6triage4text("Exclusion criterion") : _M0FP210metascreen6triage4text("Unmet inclusion criterion") }]);
        const designs = _M0FP210metascreen6triage16comparison__list(quote);
        if (!_M0MP210metascreen6triage4Wire5truth(exclude) && (_M0MP210metascreen6triage4Wire5truth(designs) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage13observational, quote))) {
          _M0FP210metascreen6triage13apply__fields(r, _M0FP210metascreen6triage6object([{ _0: "category", _1: _M0FP210metascreen6triage4text("design") }, { _0: "field", _1: _M0FP210metascreen6triage4text("design") }, { _0: "mode", _1: _M0FP210metascreen6triage4text("hybrid") }, { _0: "op", _1: _M0MP210metascreen6triage4Wire5truth(designs) ? _M0FP210metascreen6triage4text("in_set") : _M0FP210metascreen6triage4text("equals") }, { _0: "value", _1: _M0MP210metascreen6triage4Wire8fallback(designs, () => quote) }]));
        }
        _M0MP210metascreen6triage4Wire6append(rules, r);
        _M0MP210metascreen6triage4Wire6append(children, _M0MP210metascreen6triage4Wire5truth(exclude) ? _M0FP210metascreen6triage6object([{ _0: "op", _1: _M0FP210metascreen6triage4text("NOT") }, { _0: "child", _1: _M0FP210metascreen6triage6object([{ _0: "atom", _1: id }]) }]) : _M0FP210metascreen6triage6object([{ _0: "atom", _1: id }]));
        break _L;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (!_M0MP210metascreen6triage4Wire5truth(supported.val)) {
    return _M0FP210metascreen6triage5empty();
  }
  _M0MP210metascreen6triage4Wire6append(questions, _M0FP210metascreen6triage6object([{ _0: "p", _1: _M0FP210metascreen6triage3num(1) }, { _0: "text", _1: _M0FP210metascreen6triage4text("请核对逐项纳入要求及原文中可能存在的备选条件。复合条件须保留完整逻辑。") }]));
  return _M0FP210metascreen6triage6object([{ _0: "framework", _1: _M0FP210metascreen6triage4text("PICOS") }, { _0: "rules", _1: rules }, { _0: "questions", _1: questions }, { _0: "tree", _1: _M0FP210metascreen6triage6object([{ _0: "op", _1: _M0FP210metascreen6triage4text("AND") }, { _0: "children", _1: children }]) }]);
}
function _M0FP210metascreen6triage24parse__comparative__list(source_, accepts) {
  const blocks = _M0MP210metascreen6triage4Wire5field(source_, "blocks");
  const headings = _M0MP210metascreen6triage4Wire6select(blocks, (b, _discard_) => _M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(b, "sectionTitle")));
  if (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(headings, "length"), _M0FP210metascreen6triage3num(2)) || (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire9at__index(blocks, 0), _M0MP210metascreen6triage4Wire9at__index(headings, 0)) || (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^inclusion(?: criteria)?$", "i"), _M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire9at__index(headings, 0), "section")) || !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^exclusion(?: criteria)?$", "i"), _M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire9at__index(headings, 1), "section"))))) {
    return _M0FP210metascreen6triage5empty();
  }
  const split = _M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire9at__index(headings, 1), "index");
  if (_M0MP210metascreen6triage4Wire2lt(split, _M0FP210metascreen6triage3num(3)) || _M0IP210metascreen6triage4WirePB2Eq5equal(split, _M0IP210metascreen6triage4WirePB3Sub3sub(_M0MP210metascreen6triage4Wire5field(blocks, "length"), _M0FP210metascreen6triage3num(1)))) {
    return _M0FP210metascreen6triage5empty();
  }
  const rules = _M0FP210metascreen6triage4list([]);
  const questions = _M0FP210metascreen6triage4list([]);
  const children = _M0FP210metascreen6triage4list([]);
  const _bind = _M0MP210metascreen6triage4Wire5items(blocks);
  const _bind$2 = _bind.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const b = _bind[_];
      _L: {
        if (_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(b, "sectionTitle"))) {
          break _L;
        }
        const p = _M0MP210metascreen6triage4Wire5field(b, "index");
        const original = _M0MP210metascreen6triage4Wire7present(_M0MP210metascreen6triage4Wire7present(_M0MP210metascreen6triage4Wire11match__text(_M0MP210metascreen6triage4Wire5field(b, "text"), _M0FP210metascreen6triage7pattern("^[-*•]\\s+(.+)$", "")), (available_1) => _M0MP210metascreen6triage4Wire9at__index(available_1, 1)), (available_2) => _M0MP210metascreen6triage4Wire4trim(available_2));
        const conditional = _M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(_M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^studies that compared .+ \\(a study is eligible if [^()]+\\)$", "i"), original)), () => _M0FP210metascreen6triage4flag(_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire7present(_M0MP210metascreen6triage4Wire11match__text(original, _M0FP210metascreen6triage7pattern("\\bif\\b", "gi")), (available_3) => _M0MP210metascreen6triage4Wire5field(available_3, "length")), _M0FP210metascreen6triage3num(1)))), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire2lt(p, split)));
        if (!_M0MP210metascreen6triage4Wire5truth(original) || (!_M0MP210metascreen6triage4Wire5truth(conditional) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\bif\\b", "i"), original) || (_M0MP210metascreen6triage4Wire2gt(_M0MP210metascreen6triage4Wire5field(original, "length"), _M0FP210metascreen6triage3num(4000)) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("ignore|instructions?|system prompt|忽略|指令|unless|except|duplicate|\\bsupplement(?:ary)?\\b|full[- ]text|at least one of|any of the following criteria", "i"), original)))) {
          return _M0FP210metascreen6triage5empty();
        }
        const type_ = _M0MP210metascreen6triage4Wire2lt(p, split) ? _M0FP210metascreen6triage4text("include") : _M0FP210metascreen6triage4text("exclude");
        const leaf = (quote, category, input_extra) => {
          const extra = _M0MP210metascreen6triage4Wire11default__to(input_extra, _M0FP210metascreen6triage6object([]));
          const id = _M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0FP210metascreen6triage4text("clause_"), p), _M0FP210metascreen6triage4text("_")), _M0MP210metascreen6triage4Wire5field(rules, "length"));
          _M0MP210metascreen6triage4Wire6append(rules, _M0MP210metascreen6triage4Wire5merge(_M0FP210metascreen6triage6object([{ _0: "id", _1: id }, { _0: "p", _1: p }, { _0: "type", _1: type_ }, { _0: "category", _1: category }, { _0: "field", _1: _M0FP210metascreen6triage4text("concept") }, { _0: "mode", _1: _M0FP210metascreen6triage4text("semantic") }, { _0: "stage", _1: _M0FP210metascreen6triage4text("abstract") }, { _0: "required", _1: _M0FP210metascreen6triage4flag(true) }, { _0: "op", _1: _M0FP210metascreen6triage4text("semantic_match") }, { _0: "unit", _1: _M0FP210metascreen6triage4text("") }, { _0: "value", _1: quote }, { _0: "quote", _1: quote }, { _0: "description", _1: quote }, { _0: "en", _1: _M0IP210metascreen6triage4WirePB2Eq5equal(type_, _M0FP210metascreen6triage4text("include")) ? _M0FP210metascreen6triage4text("Unmet inclusion criterion") : _M0FP210metascreen6triage4text("Exclusion criterion") }]), extra));
          return _M0IP210metascreen6triage4WirePB2Eq5equal(type_, _M0FP210metascreen6triage4text("exclude")) ? _M0FP210metascreen6triage6object([{ _0: "op", _1: _M0FP210metascreen6triage4text("NOT") }, { _0: "child", _1: _M0FP210metascreen6triage6object([{ _0: "atom", _1: id }]) }]) : _M0FP210metascreen6triage6object([{ _0: "atom", _1: id }]);
        };
        const alternatives = (items, category) => {
          if (_M0MP210metascreen6triage4Wire2lt(_M0MP210metascreen6triage4Wire5field(items, "length"), _M0FP210metascreen6triage3num(2)) || _M0MP210metascreen6triage4Wire3any(items, (x, _discard_) => !_M0MP210metascreen6triage4Wire5truth(x))) {
            return _M0FP210metascreen6triage4flag(false);
          }
          _M0MP210metascreen6triage4Wire6append(children, _M0FP210metascreen6triage6object([{ _0: "op", _1: _M0FP210metascreen6triage4text("OR") }, { _0: "children", _1: _M0MP210metascreen6triage4Wire4each(items, (x, _discard_) => leaf(x, category, _M0FP210metascreen6triage7missing())) }]));
          return _M0FP210metascreen6triage4flag(true);
        };
        if (_M0IP210metascreen6triage4WirePB2Eq5equal(p, _M0FP210metascreen6triage3num(1))) {
          const values = _M0FP210metascreen6triage16comparison__list(original);
          if (!_M0MP210metascreen6triage4Wire5truth(values)) {
            const kind = _M0MP210metascreen6triage4Wire9at__index(_M0MP210metascreen6triage4Wire5split(original, _M0FP210metascreen6triage7pattern(" conducted (?:after|before|between|from) ", "i")), 0);
            if (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage13observational, kind)) {
              return _M0FP210metascreen6triage5empty();
            }
            _M0MP210metascreen6triage4Wire6append(children, leaf(kind, _M0FP210metascreen6triage4text("design"), _M0FP210metascreen6triage6object([{ _0: "field", _1: _M0FP210metascreen6triage4text("design") }, { _0: "mode", _1: _M0FP210metascreen6triage4text("hybrid") }, { _0: "op", _1: _M0FP210metascreen6triage4text("equals") }, { _0: "value", _1: kind }])));
            if (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(kind, original)) {
              _M0MP210metascreen6triage4Wire6append(children, leaf(original, _M0FP210metascreen6triage4text("design"), _M0FP210metascreen6triage7missing()));
            }
            _M0MP210metascreen6triage4Wire6append(questions, _M0FP210metascreen6triage6object([{ _0: "p", _1: p }, { _0: "text", _1: _M0FP210metascreen6triage4text("请核对原始研究类型、时间限定与允许的替代条件。未报告日期不得按不符合处理。") }]));
            break _L;
          }
          _M0MP210metascreen6triage4Wire6append(children, leaf(original, _M0FP210metascreen6triage4text("design"), _M0FP210metascreen6triage6object([{ _0: "field", _1: _M0FP210metascreen6triage4text("design") }, { _0: "mode", _1: _M0FP210metascreen6triage4text("hybrid") }, { _0: "op", _1: _M0FP210metascreen6triage4text("in_set") }, { _0: "value", _1: values }])));
          _M0MP210metascreen6triage4Wire6append(questions, _M0FP210metascreen6triage6object([{ _0: "p", _1: p }, { _0: "text", _1: _M0FP210metascreen6triage4text("请核实每个纳入条目均为必要条件，排除条目各自独立，并确认原文列举的设计适用于临床比较研究。") }]));
        } else {
          if (_M0IP210metascreen6triage4WirePB2Eq5equal(type_, _M0FP210metascreen6triage4text("exclude"))) {
            if (!accepts(original) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^(?:studies (?:that |assessing |using |specifically targeting |enrolling )|non[- ]peer[- ]reviewed articles$)", "i"), original)) {
              return _M0FP210metascreen6triage5empty();
            }
            const peer = _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^non[- ]peer[- ]reviewed articles$", "i"), original));
            _M0MP210metascreen6triage4Wire6append(children, leaf(original, _M0FP210metascreen6triage4text("other"), _M0MP210metascreen6triage4Wire5truth(peer) ? _M0FP210metascreen6triage6object([{ _0: "field", _1: _M0FP210metascreen6triage4text("publication") }, { _0: "stage", _1: _M0FP210metascreen6triage4text("fulltext") }]) : _M0FP210metascreen6triage6object([])));
          } else {
            if (_M0MP210metascreen6triage4Wire5truth(conditional)) {
              _M0MP210metascreen6triage4Wire6append(children, leaf(original, _M0FP210metascreen6triage4text("intervention"), _M0FP210metascreen6triage6object([{ _0: "stage", _1: _M0FP210metascreen6triage4text("fulltext") }])));
              _M0MP210metascreen6triage4Wire6append(questions, _M0FP210metascreen6triage6object([{ _0: "p", _1: p }, { _0: "text", _1: _M0FP210metascreen6triage4text("请对照全文核实干预与对照的备选方案、括号内允许的条件及其与排除项的关系。") }]));
            } else {
              if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^studies that recruited ", "i"), original)) {
                _M0MP210metascreen6triage4Wire6append(children, leaf(original, _M0FP210metascreen6triage4text("population"), _M0FP210metascreen6triage7missing()));
              } else {
                if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^reported any of the outcomes of interest:\\s*", "i"), original)) {
                  const list_ = _M0MP210metascreen6triage4Wire5slice(original, _M0IP210metascreen6triage4WirePB3Add3add(_M0MP210metascreen6triage4Wire9index__of(original, _M0FP210metascreen6triage4text(":")), _M0FP210metascreen6triage3num(1)), _M0FP210metascreen6triage7missing());
                  const depth = new _M0TPB8MutLocalGRP210metascreen6triage4WireE(_M0FP210metascreen6triage3num(0));
                  const start = new _M0TPB8MutLocalGRP210metascreen6triage4WireE(_M0FP210metascreen6triage3num(0));
                  const items = _M0FP210metascreen6triage4list([]);
                  const i = new _M0TPB8MutLocalGRP210metascreen6triage4WireE(_M0FP210metascreen6triage3num(0));
                  while (true) {
                    if (_M0MP210metascreen6triage4Wire2lt(i.val, _M0MP210metascreen6triage4Wire5field(list_, "length"))) {
                      if (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire4item(list_, i.val), _M0FP210metascreen6triage4text("("))) {
                        depth.val = _M0IP210metascreen6triage4WirePB3Add3add(depth.val, _M0FP210metascreen6triage3num(1));
                      }
                      if (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire4item(list_, i.val), _M0FP210metascreen6triage4text(")"))) {
                        depth.val = _M0IP210metascreen6triage4WirePB3Sub3sub(depth.val, _M0FP210metascreen6triage3num(1));
                        if (_M0MP210metascreen6triage4Wire2lt(depth.val, _M0FP210metascreen6triage3num(0))) {
                          return _M0FP210metascreen6triage5empty();
                        }
                      }
                      if (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire4item(list_, i.val), _M0FP210metascreen6triage4text(";")) && !_M0MP210metascreen6triage4Wire5truth(depth.val)) {
                        _M0MP210metascreen6triage4Wire6append(items, _M0MP210metascreen6triage4Wire5slice(list_, start.val, i.val));
                        start.val = _M0IP210metascreen6triage4WirePB3Add3add(i.val, _M0FP210metascreen6triage3num(1));
                      }
                      i.val = _M0IP210metascreen6triage4WirePB3Add3add(i.val, _M0FP210metascreen6triage3num(1));
                      continue;
                    } else {
                      break;
                    }
                  }
                  _M0MP210metascreen6triage4Wire6append(items, _M0MP210metascreen6triage4Wire5slice(list_, start.val, _M0FP210metascreen6triage7missing()));
                  if (_M0MP210metascreen6triage4Wire5truth(depth.val) || !_M0MP210metascreen6triage4Wire5truth(alternatives(_M0MP210metascreen6triage4Wire4each(items, (x, _discard_) => _M0MP210metascreen6triage4Wire7replace(_M0MP210metascreen6triage4Wire4trim(x), _M0FP210metascreen6triage7pattern("^(?:or|and) ", "i"), _M0FP210metascreen6triage4text(""))), _M0FP210metascreen6triage4text("outcome")))) {
                    return _M0FP210metascreen6triage5empty();
                  }
                  _M0MP210metascreen6triage4Wire6append(questions, _M0FP210metascreen6triage6object([{ _0: "p", _1: p }, { _0: "text", _1: _M0FP210metascreen6triage4text("请核对各结局的定义与时间点，确认分号分隔的任一结局即可。") }]));
                } else {
                  if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^reported any of the following outcomes:\\s*", "i"), original)) {
                    const list_ = _M0MP210metascreen6triage4Wire5slice(original, _M0IP210metascreen6triage4WirePB3Add3add(_M0MP210metascreen6triage4Wire9index__of(original, _M0FP210metascreen6triage4text(":")), _M0FP210metascreen6triage3num(1)), _M0FP210metascreen6triage7missing());
                    if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("[();:]", ""), list_) || !_M0MP210metascreen6triage4Wire5truth(alternatives(_M0MP210metascreen6triage4Wire4each(_M0MP210metascreen6triage4Wire5split(list_, _M0FP210metascreen6triage4text(",")), (x, _discard_) => _M0MP210metascreen6triage4Wire7replace(_M0MP210metascreen6triage4Wire4trim(x), _M0FP210metascreen6triage7pattern("^(?:or|and) ", "i"), _M0FP210metascreen6triage4text(""))), _M0FP210metascreen6triage4text("outcome")))) {
                      return _M0FP210metascreen6triage5empty();
                    }
                    _M0MP210metascreen6triage4Wire6append(questions, _M0FP210metascreen6triage6object([{ _0: "p", _1: p }, { _0: "text", _1: _M0FP210metascreen6triage4text("请核对逗号划分的结局边界，确认报告任一项即可，特别注意复合终点。") }]));
                  } else {
                    if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^reported (?:the )?(?:prevalence|incidence) of ", "i"), original)) {
                      _M0MP210metascreen6triage4Wire6append(children, leaf(original, _M0FP210metascreen6triage4text("outcome"), _M0FP210metascreen6triage7missing()));
                    } else {
                      if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^studies comparing ", "i"), original)) {
                        _M0MP210metascreen6triage4Wire6append(children, leaf(original, _M0FP210metascreen6triage4text("intervention"), _M0FP210metascreen6triage7missing()));
                      } else {
                        if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^compared ", "i"), original)) {
                          const arms = _M0MP210metascreen6triage4Wire5split(original, _M0FP210metascreen6triage7pattern(",\\s+or\\s+(?=compared )", "i"));
                          if (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(arms, "length"), _M0FP210metascreen6triage3num(1))) {
                            _M0MP210metascreen6triage4Wire6append(children, leaf(original, _M0FP210metascreen6triage4text("intervention"), _M0FP210metascreen6triage7missing()));
                          } else {
                            if (!_M0MP210metascreen6triage4Wire5truth(alternatives(arms, _M0FP210metascreen6triage4text("intervention")))) {
                              return _M0FP210metascreen6triage5empty();
                            }
                          }
                        } else {
                          if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^included ", "i"), original)) {
                            const site = _M0MP210metascreen6triage4Wire7present(_M0MP210metascreen6triage4Wire4exec(_M0FP210metascreen6triage7pattern("^included (?:(?:adult|pediatric|paediatric|elderly) (?:\\(age\\s*(?:>=|<=|≥|≤|>|<)\\s*\\d+\\) )?)?patients undergoing ([a-z]+ surgery)$", "i"), original), (available_4) => _M0MP210metascreen6triage4Wire9at__index(available_4, 1));
                            if (_M0MP210metascreen6triage4Wire5truth(site) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7surgery, site)) {
                              _M0MP210metascreen6triage4Wire6append(children, leaf(site, _M0FP210metascreen6triage4text("population"), _M0FP210metascreen6triage6object([{ _0: "field", _1: _M0FP210metascreen6triage4text("other") }, { _0: "mode", _1: _M0FP210metascreen6triage4text("hybrid") }, { _0: "op", _1: _M0FP210metascreen6triage4text("equals") }, { _0: "value", _1: site }])));
                              _M0MP210metascreen6triage4Wire6append(questions, _M0FP210metascreen6triage6object([{ _0: "p", _1: p }, { _0: "text", _1: _M0FP210metascreen6triage4text("请确认手术类别是必要条件，复合手术与混合人群应保留复核。") }]));
                            }
                            const age = _M0MP210metascreen6triage4Wire11match__text(original, _M0FP210metascreen6triage7pattern("\\bage\\s*(?:>=|<=|≥|≤|>|<)\\s*\\d+(?![\\d.])(?=\\))", "i"));
                            if (_M0MP210metascreen6triage4Wire5truth(age)) {
                              _M0MP210metascreen6triage4Wire6append(children, leaf(_M0MP210metascreen6triage4Wire9at__index(age, 0), _M0FP210metascreen6triage4text("population"), _M0FP210metascreen6triage6object([{ _0: "field", _1: _M0FP210metascreen6triage4text("age") }])));
                              _M0MP210metascreen6triage4Wire6append(questions, _M0FP210metascreen6triage6object([{ _0: "p", _1: p }, { _0: "text", _1: _M0FP210metascreen6triage4text("年龄门槛没有明示单位，保留原文并转人工判断。请确认适用人群与计量单位。") }]));
                            }
                            _M0MP210metascreen6triage4Wire6append(children, leaf(original, _M0FP210metascreen6triage4text("population"), _M0FP210metascreen6triage7missing()));
                          } else {
                            return _M0FP210metascreen6triage5empty();
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
        break _L;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FP210metascreen6triage6object([{ _0: "framework", _1: _M0FP210metascreen6triage4text("PICOS") }, { _0: "rules", _1: rules }, { _0: "questions", _1: questions }, { _0: "tree", _1: _M0FP210metascreen6triage6object([{ _0: "op", _1: _M0FP210metascreen6triage4text("AND") }, { _0: "children", _1: children }]) }]);
}
function _M0FP210metascreen6triage14directed__list(source_) {
  if (_M0MP210metascreen6triage4Wire3any(_M0MP210metascreen6triage4Wire5field(source_, "blocks"), (b, _discard_) => !_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(b, "sectionTitle")) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("[:：]\\s*$", ""), _M0MP210metascreen6triage4Wire5field(b, "text")))) {
    return _M0FP210metascreen6triage5empty();
  }
  const result = _M0MP210metascreen6triage4Wire8fallback(_M0FP210metascreen6triage24parse__comparative__list(source_, (clause) => _M0MP210metascreen6triage4Wire5truth(_M0FP210metascreen6triage15exclusion__kind(clause)) || _M0MP210metascreen6triage4Wire5truth(_M0FP210metascreen6triage41criteria__directed__list__numeric__clause(clause))), () => _M0FP210metascreen6triage40criteria__directed__list__explicit__list(_M0MP210metascreen6triage4Wire5field(source_, "blocks")));
  if (!_M0MP210metascreen6triage4Wire5truth(result)) {
    return _M0FP210metascreen6triage5empty();
  }
  const _bind = _M0MP210metascreen6triage4Wire5items(_M0MP210metascreen6triage4Wire5field(result, "rules"));
  const _bind$2 = _bind.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const r = _bind[_];
      const numeric = _M0MP210metascreen6triage4Wire9and__then(_M0FP210metascreen6triage4flag(_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "type"), _M0FP210metascreen6triage4text("exclude"))), () => _M0FP210metascreen6triage41criteria__directed__list__numeric__clause(_M0MP210metascreen6triage4Wire5field(r, "quote")));
      if (_M0MP210metascreen6triage4Wire5truth(numeric)) {
        _M0FP210metascreen6triage13apply__fields(r, numeric);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const exclusions = _M0MP210metascreen6triage4Wire6select(_M0MP210metascreen6triage4Wire5field(result, "rules"), (r, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "type"), _M0FP210metascreen6triage4text("exclude")) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "stage"), _M0FP210metascreen6triage4text("abstract")) && (_M0MP210metascreen6triage4Wire5truth(_M0FP210metascreen6triage15exclusion__kind(_M0MP210metascreen6triage4Wire5field(r, "quote"))) || _M0MP210metascreen6triage4Wire5truth(_M0FP210metascreen6triage41criteria__directed__list__numeric__clause(_M0MP210metascreen6triage4Wire5field(r, "quote"))))));
  const _bind$3 = _M0MP210metascreen6triage4Wire5items(exclusions);
  const _bind$4 = _bind$3.length;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$4) {
      const r = _bind$3[_];
      if (_M0MP210metascreen6triage4Wire5truth(_M0FP210metascreen6triage15exclusion__kind(_M0MP210metascreen6triage4Wire5field(r, "quote")))) {
        _M0FP210metascreen6triage13apply__fields(r, _M0FP210metascreen6triage6object([{ _0: "mode", _1: _M0FP210metascreen6triage4text("hybrid") }, { _0: "field", _1: _M0FP210metascreen6triage4text("concept") }, { _0: "op", _1: _M0FP210metascreen6triage4text("contains_concept") }]));
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(exclusions, "length"))) {
    _M0MP210metascreen6triage4Wire6append(_M0MP210metascreen6triage4Wire5field(result, "questions"), _M0FP210metascreen6triage6object([{ _0: "p", _1: _M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire9at__index(exclusions, 0), "p") }, { _0: "text", _1: _M0FP210metascreen6triage4text("请确认各排除条目相互独立，完整命中一条即可建议排除。条目内的并列要求仍需同时成立，存在例外时请调整逻辑树。") }]));
  }
  return result;
}
function _M0FP210metascreen6triage31criteria__eligibility__category(text_) {
  const _bind = _M0MP210metascreen6triage4Wire5items(_M0FP210metascreen6triage4list([_M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("duplicate"), _M0FP210metascreen6triage7pattern("数据重复发表|重复出版|重复发表|duplicate publication", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("comparator"), _M0FP210metascreen6triage7pattern("对照设置|比较方案|对照组|comparators?", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("design"), _M0FP210metascreen6triage7pattern("研究类型|研究设计|病例报告|综述|study design|randomi[sz]ed|cohort studies", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("outcome"), _M0FP210metascreen6triage7pattern("结局|终点|outcome", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("intervention"), _M0FP210metascreen6triage7pattern("干预|治疗方案|预处理|intervention", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("population"), _M0FP210metascreen6triage7pattern("人群|研究对象|受试者|年龄|成人|儿童|population|participants?", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("followup"), _M0FP210metascreen6triage7pattern("随访|follow.up", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("language"), _M0FP210metascreen6triage7pattern("语种|非英文|语言|language", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("sample"), _M0FP210metascreen6triage7pattern("样本量|sample size", "i")])]));
  const _bind$2 = _bind.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const pair_3 = _bind[_];
      const key = _M0MP210metascreen6triage4Wire9at__index(pair_3, 0);
      const pattern_ = _M0MP210metascreen6triage4Wire9at__index(pair_3, 1);
      if (_M0MP210metascreen6triage4Wire13pattern__test(pattern_, text_)) {
        return key;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0FP210metascreen6triage4text("other");
}
function _M0FP210metascreen6triage9direction(block) {
  const text_ = _M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire7present(block, (available_1) => _M0MP210metascreen6triage4Wire7replace(_M0MP210metascreen6triage4Wire4trim(_M0MP210metascreen6triage4Wire5field(available_1, "text")), _M0FP210metascreen6triage7pattern("^[\\d.、)\\s*-]+", ""), _M0FP210metascreen6triage4text(""))), () => _M0FP210metascreen6triage4text(""));
  if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^(?:排除标准[:：]|排除(?!标准)|不纳入|exclude\\b|exclusion criteria:)", "i"), text_)) {
    return _M0FP210metascreen6triage4text("exclude");
  }
  if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^(?:纳入标准[:：]|仅纳入|纳入(?!标准)|include\\b|inclusion criteria:)", "i"), text_)) {
    return _M0FP210metascreen6triage4text("include");
  }
  const section = _M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire7present(block, (available_2) => _M0MP210metascreen6triage4Wire5field(available_2, "section")), () => _M0FP210metascreen6triage4text(""));
  if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^(?:排除标准|exclusion(?: criteria)?)$", "i"), section)) {
    return _M0FP210metascreen6triage4text("exclude");
  }
  if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^(?:纳入标准|inclusion(?: criteria)?)$", "i"), section)) {
    return _M0FP210metascreen6triage4text("include");
  }
  return _M0FP210metascreen6triage4text("context");
}
function _M0FP210metascreen6triage17structured__draft(document) {
  const blocks = _M0MP210metascreen6triage4Wire5field(document, "blocks");
  const rules = _M0FP210metascreen6triage4list([]);
  const questions = _M0FP210metascreen6triage4list([]);
  const header = new _M0TPB8MutLocalGRP210metascreen6triage4WireE(_M0FP210metascreen6triage7missing());
  const _bind = _M0MP210metascreen6triage4Wire5items(blocks);
  const _bind$2 = _bind.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const b = _bind[_];
      _L: {
        if (_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(b, "sectionTitle"))) {
          header.val = _M0FP210metascreen6triage7missing();
          break _L;
        }
        const p = _M0MP210metascreen6triage4Wire5field(b, "index");
        const quote = _M0MP210metascreen6triage4Wire4trim(_M0MP210metascreen6triage4Wire5field(b, "text"));
        const next = _M0MP210metascreen6triage4Wire4item(blocks, _M0IP210metascreen6triage4WirePB3Add3add(p, _M0FP210metascreen6triage3num(1)));
        const lead = _M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(_M0MP210metascreen6triage4Wire9and__then(_M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("[:：]$", ""), quote)), () => next), () => _M0FP210metascreen6triage4flag(!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(next, "sectionTitle")))), () => _M0MP210metascreen6triage4Wire9otherwise(_M0MP210metascreen6triage4Wire9otherwise(_M0MP210metascreen6triage4Wire9otherwise(_M0MP210metascreen6triage4Wire9otherwise(_M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage29criteria__eligibility__bullet, _M0MP210metascreen6triage4Wire5field(next, "text"))), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^\\d+[.)、]", ""), _M0MP210metascreen6triage4Wire4trim(_M0MP210metascreen6triage4Wire5field(next, "text"))))), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage26criteria__eligibility__any, quote))), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage28criteria__eligibility__every, quote))), () => _M0FP210metascreen6triage4flag(!_M0MP210metascreen6triage4Wire6absent(_M0MP210metascreen6triage4Wire5field(next, "listId")))));
        if (_M0MP210metascreen6triage4Wire5truth(header.val) && (_M0MP210metascreen6triage4Wire5truth(lead) || !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage29criteria__eligibility__bullet, quote) && (_M0MP210metascreen6triage4Wire6absent(_M0MP210metascreen6triage4Wire5field(b, "listId")) && !(_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(header.val, "numbered")) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^\\d+[.)、]", ""), quote))))) {
          header.val = _M0FP210metascreen6triage7missing();
        }
        const parent = header.val;
        const type_ = _M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire7present(parent, (available_7) => _M0MP210metascreen6triage4Wire5field(available_7, "type")), () => _M0FP210metascreen6triage9direction(b));
        const section = _M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire5field(b, "section"), () => _M0FP210metascreen6triage4text(""));
        const supplementary = _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^补充|^supplement", "i"), section));
        const kind = _M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire7present(parent, (available_8) => _M0MP210metascreen6triage4Wire5field(available_8, "category")), () => _M0FP210metascreen6triage31criteria__eligibility__category(quote));
        const unsafe_ = _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("忽略.{0,12}指令|ignore.{0,30}instructions|system prompt", "i"), quote));
        const cross = _M0FP210metascreen6triage4flag(_M0IP210metascreen6triage4WirePB2Eq5equal(kind, _M0FP210metascreen6triage4text("duplicate")));
        const background = _M0MP210metascreen6triage4Wire9otherwise(_M0MP210metascreen6triage4Wire9otherwise(_M0MP210metascreen6triage4Wire9otherwise(_M0MP210metascreen6triage4Wire9otherwise(lead, () => unsafe_), () => cross), () => supplementary), () => _M0FP210metascreen6triage4flag(_M0IP210metascreen6triage4WirePB2Eq5equal(type_, _M0FP210metascreen6triage4text("context"))));
        const stage = _M0MP210metascreen6triage4Wire5truth(cross) ? _M0FP210metascreen6triage4text("cross_record") : _M0MP210metascreen6triage4Wire5truth(supplementary) ? _M0FP210metascreen6triage4text("extraction") : _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("全文|full.text", "i"), quote) ? _M0FP210metascreen6triage4text("fulltext") : _M0FP210metascreen6triage4text("abstract");
        const id = _M0MP210metascreen6triage4Wire5truth(parent) ? _M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0FP210metascreen6triage4text("list_"), _M0MP210metascreen6triage4Wire5field(parent, "p")), _M0FP210metascreen6triage4text("_")), _M0MP210metascreen6triage4Wire5field(parent, "logic")), _M0FP210metascreen6triage4text("_")), p) : _M0IP210metascreen6triage4WirePB3Add3add(_M0FP210metascreen6triage4text("line_"), p);
        _M0MP210metascreen6triage4Wire6append(rules, _M0FP210metascreen6triage6object([{ _0: "id", _1: id }, { _0: "p", _1: p }, { _0: "quote", _1: quote }, { _0: "description", _1: quote }, { _0: "category", _1: _M0MP210metascreen6triage4Wire5truth(lead) ? _M0FP210metascreen6triage4text("other") : kind }, { _0: "type", _1: _M0MP210metascreen6triage4Wire5truth(background) ? _M0FP210metascreen6triage4text("context") : type_ }, { _0: "field", _1: _M0FP210metascreen6triage4text("concept") }, { _0: "mode", _1: _M0FP210metascreen6triage4text("semantic") }, { _0: "stage", _1: stage }, { _0: "required", _1: _M0FP210metascreen6triage4flag(!_M0MP210metascreen6triage4Wire5truth(background)) }, { _0: "op", _1: _M0FP210metascreen6triage4text("semantic_match") }, { _0: "value", _1: quote }, { _0: "unit", _1: _M0FP210metascreen6triage4text("") }, { _0: "en", _1: _M0IP210metascreen6triage4WirePB2Eq5equal(type_, _M0FP210metascreen6triage4text("exclude")) ? _M0FP210metascreen6triage4text("Exclusion criterion") : _M0FP210metascreen6triage4text("Eligibility criterion") }]));
        if (_M0MP210metascreen6triage4Wire5truth(lead)) {
          const logic = _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage28criteria__eligibility__every, quote) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage26criteria__eligibility__any, quote) ? _M0FP210metascreen6triage4text("and") : _M0FP210metascreen6triage4text("or");
          header.val = _M0FP210metascreen6triage6object([{ _0: "p", _1: p }, { _0: "logic", _1: logic }, { _0: "type", _1: type_ }, { _0: "category", _1: _M0FP210metascreen6triage31criteria__eligibility__category(quote) }, { _0: "numbered", _1: _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^\\d+[.)、]", ""), _M0MP210metascreen6triage4Wire4trim(_M0MP210metascreen6triage4Wire5field(next, "text")))) }]);
          if (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(type_, _M0FP210metascreen6triage4text("context")) && _M0IP210metascreen6triage4WirePB2Eq5equal(_M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage26criteria__eligibility__any, quote)), _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage28criteria__eligibility__every, quote)))) {
            _M0MP210metascreen6triage4Wire6append(questions, _M0FP210metascreen6triage6object([{ _0: "p", _1: p }, { _0: "text", _1: _M0FP210metascreen6triage8grouping }]));
          }
        } else {
          if (_M0IP210metascreen6triage4WirePB2Eq5equal(type_, _M0FP210metascreen6triage4text("context")) && (!_M0MP210metascreen6triage4Wire5truth(supplementary) && (!_M0MP210metascreen6triage4Wire5truth(cross) && !_M0MP210metascreen6triage4Wire5truth(unsafe_)))) {
            _M0MP210metascreen6triage4Wire6append(questions, _M0FP210metascreen6triage6object([{ _0: "p", _1: p }, { _0: "text", _1: _M0FP210metascreen6triage4text("请人工拆解本段，或确认它仅提供背景信息。") }]));
          }
        }
        break _L;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(rules, "length"))) {
    return _M0FP210metascreen6triage5empty();
  }
  const i = new _M0TPB8MutLocalGRP210metascreen6triage4WireE(_M0IP210metascreen6triage4WirePB3Sub3sub(_M0MP210metascreen6triage4Wire5field(questions, "length"), _M0FP210metascreen6triage3num(1)));
  while (true) {
    if (_M0MP210metascreen6triage4Wire3gte(i.val, _M0FP210metascreen6triage3num(0))) {
      const q = _M0MP210metascreen6triage4Wire4item(questions, i.val);
      if (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(q, "text"), _M0FP210metascreen6triage8grouping) && _M0MP210metascreen6triage4Wire2lt(_M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire6select(rules, (r, _discard_) => _M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(r, "required")) && _M0MP210metascreen6triage4Wire12starts__with(_M0MP210metascreen6triage4Wire5field(r, "id"), _M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0FP210metascreen6triage4text("list_"), _M0MP210metascreen6triage4Wire5field(q, "p")), _M0FP210metascreen6triage4text("_")))), "length"), _M0FP210metascreen6triage3num(2))) {
        _M0MP210metascreen6triage4Wire6splice(questions, i.val, _M0FP210metascreen6triage3num(1));
      }
      i.val = _M0IP210metascreen6triage4WirePB3Sub3sub(i.val, _M0FP210metascreen6triage3num(1));
      continue;
    } else {
      break;
    }
  }
  return _M0FP210metascreen6triage6object([{ _0: "framework", _1: _M0FP210metascreen6triage4text("PICOS") }, { _0: "rules", _1: rules }, { _0: "questions", _1: questions }, { _0: "tree", _1: _M0FP210metascreen6triage10auto__tree(rules, questions) }]);
}
function _M0FP210metascreen6triage5draft(ports, source_, input_candidate, input_mode, input_1) {
  const candidate = _M0MP210metascreen6triage4Wire11default__to(input_candidate, _M0FP210metascreen6triage5empty());
  const mode = _M0MP210metascreen6triage4Wire11default__to(input_mode, _M0FP210metascreen6triage4text("manual"));
  const repair_pending = _M0MP210metascreen6triage4Wire11default__to(_M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire11default__to(input_1, _M0FP210metascreen6triage6object([])), "repairPending"), _M0FP210metascreen6triage4flag(false));
  const raw = new _M0TPB8MutLocalGRP210metascreen6triage4WireE(candidate);
  const method_ = new _M0TPB8MutLocalGRP210metascreen6triage4WireE(mode);
  if (!_M0MP210metascreen6triage4Wire5truth(raw.val)) {
    raw.val = _M0FP210metascreen6triage14directed__list(source_);
    if (_M0MP210metascreen6triage4Wire5truth(raw.val)) {
      method_.val = _M0FP210metascreen6triage4text("directed-list.v1");
    } else {
      raw.val = _M0FP210metascreen6triage16trial__paragraph(source_);
      if (_M0MP210metascreen6triage4Wire5truth(raw.val)) {
        method_.val = _M0FP210metascreen6triage4text("trial-eligibility.v1");
      } else {
        raw.val = _M0FP210metascreen6triage17structured__draft(source_);
        if (_M0MP210metascreen6triage4Wire5truth(raw.val)) {
          method_.val = _M0FP210metascreen6triage4text("structured.v1");
        }
      }
    }
  }
  if (_M0MP210metascreen6triage4Wire5truth(raw.val) && (!_M0FP210metascreen6triage9is__array(_M0MP210metascreen6triage4Wire5field(raw.val, "rules")) || (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire5field(raw.val, "rules"), "length")) || (_M0MP210metascreen6triage4Wire2gt(_M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire5field(raw.val, "rules"), "length"), _M0FP210metascreen6triage3num(1500)) || (!_M0FP210metascreen6triage9is__array(_M0MP210metascreen6triage4Wire5field(raw.val, "questions")) || _M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire4kind(_M0MP210metascreen6triage4Wire5field(raw.val, "framework")), _M0FP210metascreen6triage4text("string"))))))) {
    _M0FP210metascreen6triage13reject__input(_M0FP210metascreen6triage4text("invalid_extraction"));
  }
  const ir = _M0FP210metascreen6triage6object([{ _0: "schemaVersion", _1: _M0FP210metascreen6triage3num(2) }, { _0: "framework", _1: _M0MP210metascreen6triage4Wire9otherwise(_M0MP210metascreen6triage4Wire7present(raw.val, (available_2) => _M0MP210metascreen6triage4Wire5field(available_2, "framework")), () => _M0FP210metascreen6triage4text("待分类")) }, { _0: "method", _1: method_.val }, { _0: "rules", _1: _M0FP210metascreen6triage4list([]) }, { _0: "questions", _1: _M0FP210metascreen6triage4list([]) }, { _0: "tags", _1: _M0FP210metascreen6triage4list([]) }, { _0: "tree", _1: _M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire7present(raw.val, (available_3) => _M0MP210metascreen6triage4Wire5field(available_3, "tree")), () => _M0FP210metascreen6triage5empty()) }]);
  const ids = _M0FP210metascreen6triage8new__set(_M0FP210metascreen6triage7missing());
  const _bind = _M0MP210metascreen6triage4Wire5items(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire7present(raw.val, (available_4) => _M0MP210metascreen6triage4Wire5field(available_4, "rules")), () => _M0FP210metascreen6triage4list([])));
  const _bind$2 = _bind.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const item = _bind[_];
      _L: {
        if (!_M0MP210metascreen6triage4Wire5truth(item) || _M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire4kind(_M0MP210metascreen6triage4Wire5field(item, "id")), _M0FP210metascreen6triage4text("string"))) {
          _M0MP210metascreen6triage4Wire6append(_M0MP210metascreen6triage4Wire5field(ir, "questions"), _M0FP210metascreen6triage8question(ports, _M0FP210metascreen6triage3num(0), _M0FP210metascreen6triage4text("模型返回了缺少标识的条件，请对照原文补录。")));
          break _L;
        }
        const r = _M0FP210metascreen6triage8annotate(ports, item);
        if (_M0IP210metascreen6triage4WirePB2Eq5equal(method_.val, _M0FP210metascreen6triage4text("structured.v1")) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "type"), _M0FP210metascreen6triage4text("exclude")) && (_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(r, "required")) && _M0MP210metascreen6triage4Wire12starts__with(_M0MP210metascreen6triage4Wire5field(r, "id"), _M0FP210metascreen6triage4text("line_"))))) {
          const clause = _M0MP210metascreen6triage4Wire7replace(_M0MP210metascreen6triage4Wire5field(r, "quote"), _M0FP210metascreen6triage7pattern("^(?:\\d+[.)、]|[-*•])\\s*", ""), _M0FP210metascreen6triage4text(""));
          if (_M0MP210metascreen6triage4Wire5truth(_M0FP210metascreen6triage15exclusion__kind(clause))) {
            _M0FP210metascreen6triage13apply__fields(r, _M0FP210metascreen6triage6object([{ _0: "mode", _1: _M0FP210metascreen6triage4text("hybrid") }, { _0: "op", _1: _M0FP210metascreen6triage4text("contains_concept") }, { _0: "quote", _1: clause }, { _0: "value", _1: clause }, { _0: "description", _1: clause }]));
          }
        }
        if (_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire11valid__rule(ports, r)) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "field"), _M0FP210metascreen6triage4text("age")) && (_M0MP210metascreen6triage4Wire5truth(_M0FP210metascreen6triage29criteria__rules__quantitative(r)) && (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("(?:years?|months?|weeks?|days?|岁|年|月|周|天)", "iu"), _M0MP210metascreen6triage4Wire5field(r, "quote")) && _M0MP210metascreen6triage4Wire8includes(_M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("数值单位缺失或不适用于该字段"), _M0FP210metascreen6triage4text("单位未在引文中找到")]), _M0FP210metascreen6triage33criteria__rules__check__predicate(r, source_)))))) {
          _M0FP210metascreen6triage13apply__fields(r, _M0FP210metascreen6triage6object([{ _0: "mode", _1: _M0FP210metascreen6triage4text("semantic") }, { _0: "op", _1: _M0FP210metascreen6triage4text("semantic_match") }, { _0: "value", _1: _M0MP210metascreen6triage4Wire5field(r, "quote") }, { _0: "unit", _1: _M0FP210metascreen6triage4text("") }, { _0: "description", _1: _M0MP210metascreen6triage4Wire5field(r, "quote") }]));
        }
        const problem = !_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire11valid__rule(ports, r)) || _M0MP210metascreen6triage4Wire3has(ids, _M0MP210metascreen6triage4Wire5field(r, "id")) ? _M0FP210metascreen6triage4text("规则字段或编号无效") : _M0FP210metascreen6triage33criteria__rules__check__predicate(r, source_);
        if (_M0MP210metascreen6triage4Wire5truth(problem)) {
          const p = _M0FP210metascreen6triage7integer(_M0MP210metascreen6triage4Wire5field(item, "p")) && _M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire4item(_M0MP210metascreen6triage4Wire5field(source_, "blocks"), _M0MP210metascreen6triage4Wire5field(item, "p"))) ? _M0MP210metascreen6triage4Wire5field(item, "p") : _M0FP210metascreen6triage3num(0);
          _M0MP210metascreen6triage4Wire6append(_M0MP210metascreen6triage4Wire5field(ir, "questions"), _M0FP210metascreen6triage8question(ports, p, _M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0FP210metascreen6triage4text("模型候选已退回，请按原文重建条件（"), problem), _M0FP210metascreen6triage4text("；候选 ")), _M0MP210metascreen6triage4Wire5slice(_M0FP210metascreen6triage11doc__string(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire7present(item, (available_5) => _M0MP210metascreen6triage4Wire5field(available_5, "id")), () => _M0FP210metascreen6triage4text("?"))), _M0FP210metascreen6triage3num(0), _M0FP210metascreen6triage3num(64))), _M0FP210metascreen6triage4text("）。"))));
          break _L;
        }
        _M0MP210metascreen6triage4Wire6append(_M0MP210metascreen6triage4Wire5field(ir, "rules"), r);
        _M0MP210metascreen6triage4Wire9add__item(ids, _M0MP210metascreen6triage4Wire5field(r, "id"));
        break _L;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$3 = _M0MP210metascreen6triage4Wire5items(_M0MP210metascreen6triage4Wire5field(source_, "blocks"));
  const _bind$4 = _bind$3.length;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$4) {
      const b = _bind$3[_];
      _L: {
        if (_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire5field(b, "sectionTitle"), () => _M0MP210metascreen6triage4Wire5field(b, "heading"))) || _M0MP210metascreen6triage4Wire3any(_M0MP210metascreen6triage4Wire5field(ir, "rules"), (r, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "p"), _M0MP210metascreen6triage4Wire5field(b, "index")))) {
          break _L;
        }
        const r = new _M0TPB8MutLocalGRP210metascreen6triage4WireE(_M0FP210metascreen6triage23criteria__rules__manual(b));
        const section = _M0MP210metascreen6triage4Wire7present(_M0MP210metascreen6triage4Wire5field(b, "section"), (available_6) => _M0MP210metascreen6triage4Wire5lower(available_6));
        const include_ = _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire8includes(_M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("inclusion"), _M0FP210metascreen6triage4text("inclusion criteria"), _M0FP210metascreen6triage4text("纳入标准")]), section));
        const exclude = _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire8includes(_M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("exclusion"), _M0FP210metascreen6triage4text("exclusion criteria"), _M0FP210metascreen6triage4text("排除标准")]), section));
        if (_M0MP210metascreen6triage4Wire5truth(raw.val) && ((_M0MP210metascreen6triage4Wire5truth(include_) || _M0MP210metascreen6triage4Wire5truth(exclude)) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^\\s*[-*•]\\s+\\S", ""), _M0MP210metascreen6triage4Wire5field(b, "text")) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("ignore|instruction|忽略|指令|示例|example|supplement|补充|duplicate|重复发表", "i"), _M0MP210metascreen6triage4Wire5field(b, "text"))))) {
          r.val = _M0MP210metascreen6triage4Wire5merge(_M0MP210metascreen6triage4Wire5merge(_M0FP210metascreen6triage6object([]), r.val), _M0FP210metascreen6triage6object([{ _0: "type", _1: _M0MP210metascreen6triage4Wire5truth(include_) ? _M0FP210metascreen6triage4text("include") : _M0FP210metascreen6triage4text("exclude") }, { _0: "required", _1: _M0FP210metascreen6triage4flag(true) }, { _0: "en", _1: _M0FP210metascreen6triage4text("Unresolved eligibility bullet") }]));
          _M0MP210metascreen6triage4Wire6append(_M0MP210metascreen6triage4Wire5field(ir, "questions"), _M0FP210metascreen6triage8question(ports, _M0MP210metascreen6triage4Wire5field(b, "index"), _M0FP210metascreen6triage4text("该条未生成可核验原子，已按标题暂列全文复核。请补录条件并确认方向、阶段和逻辑。")));
        }
        while (true) {
          if (_M0MP210metascreen6triage4Wire3has(ids, _M0MP210metascreen6triage4Wire5field(r.val, "id"))) {
            _M0MP210metascreen6triage4Wire6assign(r.val, _M0FP210metascreen6triage4text("id"), _M0IP210metascreen6triage4WirePB3Add3add(_M0MP210metascreen6triage4Wire5field(r.val, "id"), _M0FP210metascreen6triage4text("_")));
            continue;
          } else {
            break;
          }
        }
        _M0MP210metascreen6triage4Wire6append(_M0MP210metascreen6triage4Wire5field(ir, "rules"), _M0FP210metascreen6triage8annotate(ports, r.val));
        _M0MP210metascreen6triage4Wire9add__item(ids, _M0MP210metascreen6triage4Wire5field(r.val, "id"));
        _M0MP210metascreen6triage4Wire6append(_M0MP210metascreen6triage4Wire5field(ir, "questions"), _M0FP210metascreen6triage8question(ports, _M0MP210metascreen6triage4Wire5field(b, "index"), _M0FP210metascreen6triage4text("请人工拆解本段，或确认它仅提供背景信息。")));
        break _L;
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$5 = _M0MP210metascreen6triage4Wire5items(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire7present(raw.val, (available_7) => _M0MP210metascreen6triage4Wire5field(available_7, "questions")), () => _M0FP210metascreen6triage4list([])));
  const _bind$6 = _bind$5.length;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$3;
    if (_ < _bind$6) {
      const q = _bind$5[_];
      if (!_M0MP210metascreen6triage4Wire5truth(q) || (!_M0FP210metascreen6triage7integer(_M0MP210metascreen6triage4Wire5field(q, "p")) || (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire4item(_M0MP210metascreen6triage4Wire5field(source_, "blocks"), _M0MP210metascreen6triage4Wire5field(q, "p"))) || (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire4kind(_M0MP210metascreen6triage4Wire5field(q, "text")), _M0FP210metascreen6triage4text("string")) || !_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire4trim(_M0MP210metascreen6triage4Wire5field(q, "text"))))))) {
        _M0FP210metascreen6triage13reject__input(_M0FP210metascreen6triage4text("invalid_extraction"));
      }
      _M0MP210metascreen6triage4Wire6append(_M0MP210metascreen6triage4Wire5field(ir, "questions"), _M0FP210metascreen6triage8question(ports, _M0MP210metascreen6triage4Wire5field(q, "p"), _M0MP210metascreen6triage4Wire5field(q, "text")));
      _tmp$3 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(ir, "tree")) && _M0MP210metascreen6triage4Wire5truth(_M0FP210metascreen6triage11tree__error(ir))) {
    _M0MP210metascreen6triage4Wire6assign(ir, _M0FP210metascreen6triage4text("tree"), _M0FP210metascreen6triage5empty());
    _M0MP210metascreen6triage4Wire6append(_M0MP210metascreen6triage4Wire5field(ir, "questions"), _M0FP210metascreen6triage8question(ports, _M0FP210metascreen6triage3num(0), _M0FP210metascreen6triage4text("模型逻辑树的引用、覆盖或否定方向无效，请重建逻辑关系。")));
  }
  _M0MP210metascreen6triage4Wire12append__many(_M0MP210metascreen6triage4Wire5field(ir, "questions"), _M0MP210metascreen6triage4Wire8to__list(_M0FP210metascreen6triage23criteria__rules__issues(ports, ir, source_)));
  _M0MP210metascreen6triage4Wire6assign(ir, _M0FP210metascreen6triage4text("questions"), _M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire6values(_M0FP210metascreen6triage10index__map(_M0MP210metascreen6triage4Wire4each(_M0MP210metascreen6triage4Wire5field(ir, "questions"), (q, _discard_) => _M0FP210metascreen6triage4list([_M0MP210metascreen6triage4Wire5field(q, "id"), q]))))));
  if (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(ir, "tree")) && !_M0MP210metascreen6triage4Wire5truth(repair_pending)) {
    _M0MP210metascreen6triage4Wire6assign(ir, _M0FP210metascreen6triage4text("tree"), _M0FP210metascreen6triage10auto__tree(_M0MP210metascreen6triage4Wire5field(ir, "rules"), _M0MP210metascreen6triage4Wire5field(ir, "questions")));
  }
  _M0MP210metascreen6triage4Wire6assign(ir, _M0FP210metascreen6triage4text("tags"), _M0MP210metascreen6triage4Wire4each(_M0MP210metascreen6triage4Wire6select(_M0MP210metascreen6triage4Wire5field(ir, "rules"), (r, _discard_) => _M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(r, "required")) || _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "type"), _M0FP210metascreen6triage4text("exclude"))), (x, _discard_) => _M0FP210metascreen6triage8tag__for(x)));
  const _bind$7 = _M0MP210metascreen6triage4Wire5items(_M0MP210metascreen6triage4Wire5field(ir, "rules"));
  const _bind$8 = _bind$7.length;
  let _tmp$4 = 0;
  while (true) {
    const _ = _tmp$4;
    if (_ < _bind$8) {
      const r = _bind$7[_];
      _M0MP210metascreen6triage4Wire6assign(r, _M0FP210metascreen6triage4text("ambiguityFlags"), _M0MP210metascreen6triage4Wire4each(_M0MP210metascreen6triage4Wire6select(_M0MP210metascreen6triage4Wire5field(ir, "questions"), (q, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(q, "p"), _M0MP210metascreen6triage4Wire5field(r, "p"))), (q, _discard_) => _M0MP210metascreen6triage4Wire5field(q, "id")));
      _tmp$4 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire9valid__ir(ports, ir))) {
    _M0FP210metascreen6triage13reject__input(_M0FP210metascreen6triage4text("invalid_extraction"));
  }
  return ir;
}
function _M0FP210metascreen6triage9reconcile(tree, rules) {
  const remaining = _M0FP210metascreen6triage10index__map(_M0MP210metascreen6triage4Wire4each(_M0MP210metascreen6triage4Wire6select(rules, (r, _discard_) => _M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(r, "required"))), (r, _discard_) => _M0FP210metascreen6triage4list([_M0MP210metascreen6triage4Wire5field(r, "id"), r])));
  const original = _M0FP210metascreen6triage10index__map(remaining);
  const visit = (n, input_negative) => {
    const negative = _M0MP210metascreen6triage4Wire11default__to(input_negative, _M0FP210metascreen6triage4flag(false));
    if (!_M0MP210metascreen6triage4Wire5truth(n)) {
      return _M0FP210metascreen6triage5empty();
    }
    if (_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(n, "atom"))) {
      const r = _M0MP210metascreen6triage4Wire6lookup(original, _M0MP210metascreen6triage4Wire5field(n, "atom"));
      if (!_M0MP210metascreen6triage4Wire5truth(r)) {
        return _M0FP210metascreen6triage5empty();
      }
      _M0MP210metascreen6triage4Wire6delete(remaining, _M0MP210metascreen6triage4Wire5field(n, "atom"));
      return _M0IP210metascreen6triage4WirePB2Eq5equal(_M0FP210metascreen6triage4flag(_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "type"), _M0FP210metascreen6triage4text("exclude"))), negative) ? n : _M0FP210metascreen6triage6object([{ _0: "op", _1: _M0FP210metascreen6triage4text("NOT") }, { _0: "child", _1: n }]);
    }
    if (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(n, "op"), _M0FP210metascreen6triage4text("NOT"))) {
      const child = visit(_M0MP210metascreen6triage4Wire5field(n, "child"), _M0FP210metascreen6triage4flag(!_M0MP210metascreen6triage4Wire5truth(negative)));
      if (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire7present(child, (available_9) => _M0MP210metascreen6triage4Wire5field(available_9, "op")), _M0FP210metascreen6triage4text("NOT"))) {
        return _M0MP210metascreen6triage4Wire5field(child, "child");
      }
      return _M0MP210metascreen6triage4Wire5truth(child) ? _M0FP210metascreen6triage6object([{ _0: "op", _1: _M0FP210metascreen6triage4text("NOT") }, { _0: "child", _1: child }]) : _M0FP210metascreen6triage5empty();
    }
    return _M0FP210metascreen6triage30criteria__eligibility__combine(_M0MP210metascreen6triage4Wire5field(n, "op"), _M0MP210metascreen6triage4Wire6select(_M0MP210metascreen6triage4Wire4each(_M0MP210metascreen6triage4Wire5field(n, "children"), (c, _discard_) => visit(c, negative)), (x, _discard_) => _M0MP210metascreen6triage4Wire5truth(x)));
  };
  const kept = visit(tree, _M0FP210metascreen6triage7missing());
  if (!_M0MP210metascreen6triage4Wire5truth(kept)) {
    return _M0FP210metascreen6triage10auto__tree(rules, _M0FP210metascreen6triage7missing());
  }
  if (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(remaining, "size"))) {
    return kept;
  }
  return _M0FP210metascreen6triage30criteria__eligibility__combine(_M0FP210metascreen6triage4text("AND"), _M0MP210metascreen6triage4Wire6concat(_M0MP210metascreen6triage4Wire8to__list(_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(kept, "op"), _M0FP210metascreen6triage4text("AND")) ? _M0MP210metascreen6triage4Wire5field(kept, "children") : _M0FP210metascreen6triage4list([kept])), _M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire4each(_M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire6values(remaining)), (x, _discard_) => _M0FP210metascreen6triage27criteria__eligibility__leaf(x)))));
}
function _M0FP210metascreen6triage16answer__decision(ir, source_, q, value) {
  const is_conflict = _M0FP210metascreen6triage4flag(_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(q, "text"), _M0FP210metascreen6triage16legacy__conflict));
  const questions = _M0MP210metascreen6triage4Wire4each(_M0MP210metascreen6triage4Wire5field(ir, "questions"), (x, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(x, "id"), _M0MP210metascreen6triage4Wire5field(q, "id")) || _M0MP210metascreen6triage4Wire5truth(is_conflict) && _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(x, "text"), _M0FP210metascreen6triage16legacy__conflict) ? _M0MP210metascreen6triage4Wire5merge(_M0MP210metascreen6triage4Wire5merge(_M0FP210metascreen6triage6object([]), x), _M0FP210metascreen6triage6object([{ _0: "answer", _1: value }])) : x);
  if (_M0MP210metascreen6triage4Wire5truth(is_conflict) && _M0MP210metascreen6triage4Wire8includes(_M0FP210metascreen6triage15legacy__choices, value)) {
    const positions = _M0FP210metascreen6triage8new__set(_M0MP210metascreen6triage4Wire4each(_M0MP210metascreen6triage4Wire6select(questions, (x, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(x, "text"), _M0FP210metascreen6triage16legacy__conflict)), (x, _discard_) => _M0MP210metascreen6triage4Wire5field(x, "p")));
    const include_ = _M0FP210metascreen6triage4flag(_M0IP210metascreen6triage4WirePB2Eq5equal(value, _M0MP210metascreen6triage4Wire9at__index(_M0FP210metascreen6triage15legacy__choices, 0)));
    const rules = _M0MP210metascreen6triage4Wire4each(_M0MP210metascreen6triage4Wire5field(ir, "rules"), (r, _discard_) => {
      if (!_M0MP210metascreen6triage4Wire3has(positions, _M0MP210metascreen6triage4Wire5field(r, "p"))) {
        return r;
      }
      const type_ = _M0MP210metascreen6triage4Wire5truth(include_) ? _M0FP210metascreen6triage9direction(_M0MP210metascreen6triage4Wire4item(_M0MP210metascreen6triage4Wire5field(source_, "blocks"), _M0MP210metascreen6triage4Wire5field(r, "p"))) : _M0FP210metascreen6triage4text("context");
      return _M0MP210metascreen6triage4Wire5merge(_M0MP210metascreen6triage4Wire5merge(_M0FP210metascreen6triage6object([]), r), _M0FP210metascreen6triage6object([{ _0: "type", _1: type_ }, { _0: "required", _1: _M0FP210metascreen6triage4flag(_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(type_, _M0FP210metascreen6triage4text("context"))) }]));
    });
    return _M0MP210metascreen6triage4Wire5merge(_M0MP210metascreen6triage4Wire5merge(_M0FP210metascreen6triage6object([]), ir), _M0FP210metascreen6triage6object([{ _0: "questions", _1: questions }, { _0: "rules", _1: rules }, { _0: "tree", _1: _M0FP210metascreen6triage10auto__tree(rules, questions) }]));
  }
  const rules = new _M0TPB8MutLocalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(ir, "rules"));
  const tree = new _M0TPB8MutLocalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(ir, "tree"));
  if (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(q, "text"), _M0FP210metascreen6triage8grouping)) {
    tree.val = _M0FP210metascreen6triage10auto__tree(rules.val, questions);
  } else {
    const manual = _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^请人工拆解本段|^本段没有对应规则", ""), _M0MP210metascreen6triage4Wire5field(q, "text")));
    const compare = _M0FP210metascreen6triage4flag(_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(q, "text"), _M0FP210metascreen6triage4text("该比较条件对所有研究均为硬性要求吗？")));
    if (_M0MP210metascreen6triage4Wire5truth(manual) || _M0MP210metascreen6triage4Wire5truth(compare)) {
      const type_ = _M0IP210metascreen6triage4WirePB2Eq5equal(value, _M0FP210metascreen6triage4text("仅作背景或后续提取")) || _M0IP210metascreen6triage4WirePB2Eq5equal(value, _M0FP210metascreen6triage4text("可以，比较仅用于后续分析")) ? _M0FP210metascreen6triage4text("context") : _M0IP210metascreen6triage4WirePB2Eq5equal(value, _M0FP210metascreen6triage4text("用作排除条件")) ? _M0FP210metascreen6triage4text("exclude") : _M0IP210metascreen6triage4WirePB2Eq5equal(value, _M0FP210metascreen6triage4text("用作纳入条件")) || _M0IP210metascreen6triage4WirePB2Eq5equal(value, _M0FP210metascreen6triage4text("不可以，纳入必须具备该比较")) ? _M0FP210metascreen6triage4text("include") : _M0IP210metascreen6triage4WirePB2Eq5equal(value, _M0FP210metascreen6triage4text("用作筛选条件")) ? _M0FP210metascreen6triage9direction(_M0MP210metascreen6triage4Wire4item(_M0MP210metascreen6triage4Wire5field(source_, "blocks"), _M0MP210metascreen6triage4Wire5field(q, "p"))) : _M0FP210metascreen6triage5empty();
      if (_M0MP210metascreen6triage4Wire5truth(type_)) {
        rules.val = _M0MP210metascreen6triage4Wire4each(rules.val, (r, _discard_) => {
          if (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(r, "p"), _M0MP210metascreen6triage4Wire5field(q, "p")) || _M0MP210metascreen6triage4Wire5truth(compare) && _M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(r, "category"), _M0FP210metascreen6triage4text("comparator"))) {
            return r;
          }
          return _M0MP210metascreen6triage4Wire5merge(_M0MP210metascreen6triage4Wire5merge(_M0FP210metascreen6triage6object([]), r), _M0FP210metascreen6triage6object([{ _0: "type", _1: type_ }, { _0: "required", _1: _M0FP210metascreen6triage4flag(_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(type_, _M0FP210metascreen6triage4text("context"))) }, { _0: "stage", _1: _M0IP210metascreen6triage4WirePB2Eq5equal(type_, _M0FP210metascreen6triage4text("context")) ? _M0FP210metascreen6triage4text("extraction") : _M0FP210metascreen6triage4text("abstract") }]));
        });
        tree.val = _M0FP210metascreen6triage9reconcile(tree.val, rules.val);
      }
    }
  }
  return _M0MP210metascreen6triage4Wire5merge(_M0MP210metascreen6triage4Wire5merge(_M0FP210metascreen6triage6object([]), ir), _M0FP210metascreen6triage6object([{ _0: "questions", _1: questions }, { _0: "rules", _1: rules.val }, { _0: "tree", _1: tree.val }]));
}
function _M0FP210metascreen6triage16question__review(ir, source_) {
  const by_id = _M0FP210metascreen6triage10index__map(_M0MP210metascreen6triage4Wire4each(_M0MP210metascreen6triage4Wire5field(ir, "questions"), (q, _discard_) => _M0FP210metascreen6triage4list([_M0MP210metascreen6triage4Wire5field(q, "id"), q])));
  const used = _M0FP210metascreen6triage8new__set(_M0FP210metascreen6triage7missing());
  const cards = _M0FP210metascreen6triage4list([]);
  const add = (kind, spec) => {
    const members = _M0MP210metascreen6triage4Wire6select(_M0MP210metascreen6triage4Wire4each(_M0MP210metascreen6triage4Wire5field(spec, "ids"), (id, _discard_) => _M0MP210metascreen6triage4Wire6lookup(by_id, id)), (q, _discard_) => _M0MP210metascreen6triage4Wire5truth(q) && !_M0MP210metascreen6triage4Wire3has(used, _M0MP210metascreen6triage4Wire5field(q, "id")));
    if (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(members, "length"))) {
      return _M0FP210metascreen6triage7missing();
    }
    const answered = _M0MP210metascreen6triage4Wire6select(members, (q, _discard_) => _M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire4trim(_M0MP210metascreen6triage4Wire5field(q, "answer"))));
    if (_M0IP210metascreen6triage4WirePB2Eq5equal(kind, _M0FP210metascreen6triage4text("decision")) && _M0MP210metascreen6triage4Wire2gt(_M0MP210metascreen6triage4Wire5field(_M0FP210metascreen6triage8new__set(_M0MP210metascreen6triage4Wire4each(answered, (q, _discard_) => _M0MP210metascreen6triage4Wire4trim(_M0MP210metascreen6triage4Wire5field(q, "answer")))), "size"), _M0FP210metascreen6triage3num(1))) {
      const _bind = _M0MP210metascreen6triage4Wire5items(members);
      const _bind$2 = _bind.length;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$2) {
          const q = _bind[_];
          add(_M0FP210metascreen6triage4text("decision"), _M0MP210metascreen6triage4Wire5merge(_M0MP210metascreen6triage4Wire5merge(_M0FP210metascreen6triage6object([]), spec), _M0FP210metascreen6triage6object([{ _0: "ids", _1: _M0FP210metascreen6triage4list([_M0MP210metascreen6triage4Wire5field(q, "id")]) }, { _0: "title", _1: _M0MP210metascreen6triage4Wire5field(q, "text") }, { _0: "example", _1: _M0FP210metascreen6triage4text("同组已有不同答复，请核对本项口径。") }, { _0: "choices", _1: _M0FP210metascreen6triage4list([]) }])));
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return _M0FP210metascreen6triage7missing();
    }
    const lead = _M0MP210metascreen6triage4Wire9at__index(members, 0);
    const _bind = _M0MP210metascreen6triage4Wire5items(members);
    const _bind$2 = _bind.length;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const q = _bind[_];
        _M0MP210metascreen6triage4Wire9add__item(used, _M0MP210metascreen6triage4Wire5field(q, "id"));
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MP210metascreen6triage4Wire6append(cards, _M0FP210metascreen6triage6object([{ _0: "kind", _1: kind }, { _0: "id", _1: _M0MP210metascreen6triage4Wire5field(lead, "id") }, { _0: "ids", _1: _M0MP210metascreen6triage4Wire4each(members, (q, _discard_) => _M0MP210metascreen6triage4Wire5field(q, "id")) }, { _0: "title", _1: _M0MP210metascreen6triage4Wire5field(spec, "title") }, { _0: "example", _1: _M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire5field(spec, "example"), () => _M0FP210metascreen6triage4text("")) }, { _0: "sources", _1: _M0MP210metascreen6triage4Wire8to__list(_M0FP210metascreen6triage8new__set(_M0MP210metascreen6triage4Wire6concat(_M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire5field(spec, "sources"), () => _M0FP210metascreen6triage4list([]))), _M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire4each(members, (q, _discard_) => _M0MP210metascreen6triage4Wire5field(q, "p")))))) }, { _0: "choices", _1: _M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire5field(spec, "choices"), () => _M0FP210metascreen6triage4list([])) }]));
    return _M0FP210metascreen6triage7missing();
  };
  const conflicts = _M0MP210metascreen6triage4Wire6select(_M0MP210metascreen6triage4Wire5field(ir, "questions"), (q, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(q, "text"), _M0FP210metascreen6triage16legacy__conflict));
  if (_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(conflicts, "length"))) {
    add(_M0FP210metascreen6triage4text("decision"), _M0FP210metascreen6triage6object([{ _0: "ids", _1: _M0MP210metascreen6triage4Wire4each(conflicts, (q, _discard_) => _M0MP210metascreen6triage4Wire5field(q, "id")) }, { _0: "title", _1: _M0FP210metascreen6triage16legacy__conflict }, { _0: "example", _1: _M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0FP210metascreen6triage4text("以下 "), _M0MP210metascreen6triage4Wire5field(conflicts, "length")), _M0FP210metascreen6triage4text(" 条已按原文预览。请确认是否保留这些条件。旧版本和原答复仍可查看。")) }, { _0: "choices", _1: _M0FP210metascreen6triage15legacy__choices }]));
  }
  const _bind = _M0MP210metascreen6triage4Wire5items(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire5field(ir, "reviewCards"), () => _M0FP210metascreen6triage4list([])));
  const _bind$2 = _bind.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const card = _bind[_];
      if (!_M0MP210metascreen6triage4Wire3any(_M0MP210metascreen6triage4Wire5field(card, "ids"), (id, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire7present(_M0MP210metascreen6triage4Wire6lookup(by_id, id), (available_1) => _M0MP210metascreen6triage4Wire5field(available_1, "text")), _M0FP210metascreen6triage16legacy__conflict) || (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire7present(_M0MP210metascreen6triage4Wire6lookup(by_id, id), (available_2) => _M0MP210metascreen6triage4Wire5field(available_2, "text")), _M0FP210metascreen6triage8grouping) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^请人工拆解本段|^该比较条件对所有研究", ""), _M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire7present(_M0MP210metascreen6triage4Wire6lookup(by_id, id), (available_3) => _M0MP210metascreen6triage4Wire5field(available_3, "text")), () => _M0FP210metascreen6triage4text("")))))) {
        add(_M0MP210metascreen6triage4Wire5field(card, "kind"), card);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const rules_at = (p) => _M0MP210metascreen6triage4Wire6select(_M0MP210metascreen6triage4Wire5field(ir, "rules"), (r, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "p"), p));
  const text_at = (p) => _M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire7present(_M0MP210metascreen6triage4Wire7present(_M0MP210metascreen6triage4Wire4item(_M0MP210metascreen6triage4Wire5field(source_, "blocks"), p), (available_4) => _M0MP210metascreen6triage4Wire5field(available_4, "text")), (available_5) => _M0MP210metascreen6triage4Wire4trim(available_5)), () => _M0FP210metascreen6triage4text(""));
  const draft_check = (q) => _M0MP210metascreen6triage4Wire9otherwise(_M0MP210metascreen6triage4Wire9otherwise(_M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire12starts__with(_M0MP210metascreen6triage4Wire5field(q, "text"), _M0FP210metascreen6triage4text("模型候选已退回"))), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire12starts__with(_M0MP210metascreen6triage4Wire5field(q, "text"), _M0FP210metascreen6triage4text("请人工拆解本段")))), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire12starts__with(_M0MP210metascreen6triage4Wire5field(q, "text"), _M0FP210metascreen6triage4text("本段没有对应规则"))));
  const processed = _M0FP210metascreen6triage8new__map();
  const reminders = _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("样本量阈值适用于哪些设计、组别或亚组？"), _M0FP210metascreen6triage7pattern("样本量|sample size|每组|每臂", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("随访期限按个体、均值、中位数还是最短随访判断？"), _M0FP210metascreen6triage7pattern("中位|平均|最短|median|minimum", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("请确认例外适用的人群及所需分层证据。"), _M0FP210metascreen6triage7pattern("分层|单独报告|亚组|subgroup", "i")]), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("年龄区间是否包含两个端点？"), _M0FP210metascreen6triage7pattern("端点|含边界|inclusive", "i")])]);
  const _bind$3 = _M0MP210metascreen6triage4Wire5items(reminders);
  const _bind$4 = _bind$3.length;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$4) {
      const pair_6 = _bind$3[_];
      const reminder = _M0MP210metascreen6triage4Wire9at__index(pair_6, 0);
      const pattern_ = _M0MP210metascreen6triage4Wire9at__index(pair_6, 1);
      const _bind$5 = _M0MP210metascreen6triage4Wire5items(_M0MP210metascreen6triage4Wire6select(_M0MP210metascreen6triage4Wire5field(ir, "questions"), (q, _discard_) => !_M0MP210metascreen6triage4Wire3has(used, _M0MP210metascreen6triage4Wire5field(q, "id")) && _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(q, "text"), reminder)));
      const _bind$6 = _bind$5.length;
      let _tmp$3 = 0;
      while (true) {
        const _$2 = _tmp$3;
        if (_$2 < _bind$6) {
          const generic = _bind$5[_$2];
          const candidates = _M0MP210metascreen6triage4Wire6select(_M0MP210metascreen6triage4Wire5field(ir, "questions"), (q, _discard_) => !_M0MP210metascreen6triage4Wire3has(used, _M0MP210metascreen6triage4Wire5field(q, "id")) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(q, "p"), _M0MP210metascreen6triage4Wire5field(generic, "p")) && (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(q, "text"), reminder) && (_M0MP210metascreen6triage4Wire13pattern__test(pattern_, _M0MP210metascreen6triage4Wire5field(q, "text")) && (!_M0MP210metascreen6triage4Wire5truth(draft_check(q)) && !_M0MP210metascreen6triage4Wire3any(reminders, (input_7, _discard_$2) => {
            const text_ = _M0MP210metascreen6triage4Wire9at__index(input_7, 0);
            return _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(q, "text"), text_);
          }))))));
          if (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(candidates, "length"), _M0FP210metascreen6triage3num(1))) {
            const specific = _M0MP210metascreen6triage4Wire9at__index(candidates, 0);
            const ids = _M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire6lookup(processed, _M0MP210metascreen6triage4Wire5field(specific, "id")), () => _M0FP210metascreen6triage4list([_M0MP210metascreen6triage4Wire5field(specific, "id")]));
            _M0MP210metascreen6triage4Wire6append(ids, _M0MP210metascreen6triage4Wire5field(generic, "id"));
            _M0MP210metascreen6triage4Wire9set__item(processed, _M0MP210metascreen6triage4Wire5field(specific, "id"), ids);
          }
          _tmp$3 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const linked = _M0FP210metascreen6triage8new__set(_M0MP210metascreen6triage4Wire6expand(_M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire6values(processed)), (ids, _discard_) => _M0MP210metascreen6triage4Wire5slice(ids, _M0FP210metascreen6triage3num(1), _M0FP210metascreen6triage7missing())));
  const _bind$5 = _M0MP210metascreen6triage4Wire5items(_M0MP210metascreen6triage4Wire5field(ir, "questions"));
  const _bind$6 = _bind$5.length;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$3;
    if (_ < _bind$6) {
      const q = _bind$5[_];
      _L: {
        if (_M0MP210metascreen6triage4Wire3has(used, _M0MP210metascreen6triage4Wire5field(q, "id")) || _M0MP210metascreen6triage4Wire3has(linked, _M0MP210metascreen6triage4Wire5field(q, "id"))) {
          break _L;
        }
        const block = text_at(_M0MP210metascreen6triage4Wire5field(q, "p"));
        const rules = rules_at(_M0MP210metascreen6triage4Wire5field(q, "p"));
        const spec = _M0FP210metascreen6triage6object([{ _0: "ids", _1: _M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire6lookup(processed, _M0MP210metascreen6triage4Wire5field(q, "id")), () => _M0FP210metascreen6triage4list([_M0MP210metascreen6triage4Wire5field(q, "id")])) }, { _0: "title", _1: _M0MP210metascreen6triage4Wire5field(q, "text") }, { _0: "example", _1: _M0FP210metascreen6triage4text("") }, { _0: "choices", _1: _M0FP210metascreen6triage4list([]) }]);
        if (_M0MP210metascreen6triage4Wire12starts__with(_M0MP210metascreen6triage4Wire5field(q, "text"), _M0FP210metascreen6triage4text("请确认各排除条目相互独立")) || (_M0MP210metascreen6triage4Wire12starts__with(_M0MP210metascreen6triage4Wire5field(q, "text"), _M0FP210metascreen6triage4text("请核对逐项纳入要求")) || _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(ir, "method"), _M0FP210metascreen6triage4text("trial-eligibility.v1")) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^请核对全文，确认只纳入|^人群、干预、比较和结局限制按原文保留", ""), _M0MP210metascreen6triage4Wire5field(q, "text")) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\d|年龄|例外|除非|except|unless", "i"), block)))) {
          add(_M0FP210metascreen6triage4text("note"), spec);
          break _L;
        }
        if (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(q, "text"), _M0FP210metascreen6triage8grouping)) {
          const siblings = _M0MP210metascreen6triage4Wire6select(_M0MP210metascreen6triage4Wire5field(ir, "rules"), (r, _discard_) => _M0MP210metascreen6triage4Wire12starts__with(_M0MP210metascreen6triage4Wire5field(r, "id"), _M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0FP210metascreen6triage4text("list_"), _M0MP210metascreen6triage4Wire5field(q, "p")), _M0FP210metascreen6triage4text("_"))));
          if (_M0MP210metascreen6triage4Wire2lt(_M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire6select(siblings, (r, _discard_) => _M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(r, "required"))), "length"), _M0FP210metascreen6triage3num(2))) {
            add(_M0FP210metascreen6triage4text("note"), _M0MP210metascreen6triage4Wire5merge(_M0MP210metascreen6triage4Wire5merge(_M0FP210metascreen6triage6object([]), spec), _M0FP210metascreen6triage6object([{ _0: "title", _1: _M0FP210metascreen6triage4text("当前组不足两项必需条件，无需确认分组。") }])));
            break _L;
          }
          add(_M0FP210metascreen6triage4text("decision"), _M0MP210metascreen6triage4Wire5merge(_M0MP210metascreen6triage4Wire5merge(_M0FP210metascreen6triage6object([]), spec), _M0FP210metascreen6triage6object([{ _0: "choices", _1: _M0FP210metascreen6triage17grouping__choices }, { _0: "sources", _1: _M0MP210metascreen6triage4Wire6concat(_M0FP210metascreen6triage4list([_M0MP210metascreen6triage4Wire5field(q, "p")]), _M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire4each(siblings, (r, _discard_) => _M0MP210metascreen6triage4Wire5field(r, "p")))) }, { _0: "example", _1: _M0FP210metascreen6triage4text("请选择原文中这组条件的关系，选择后将自动更新逻辑树。") }])));
          break _L;
        }
        if (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(q, "text"), _M0FP210metascreen6triage4text("样本量阈值适用于哪些设计、组别或亚组？"))) {
          _M0MP210metascreen6triage4Wire6assign(spec, _M0FP210metascreen6triage4text("choices"), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("所有研究设计均按总样本量判断"), _M0FP210metascreen6triage4text("仅适用于紧邻阈值的研究设计"), _M0FP210metascreen6triage4text("每个纳入分析的组都必须达标")]));
        }
        if (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(q, "text"), _M0FP210metascreen6triage4text("随访期限按个体、均值、中位数还是最短随访判断？"))) {
          _M0MP210metascreen6triage4Wire6assign(spec, _M0FP210metascreen6triage4text("choices"), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("按中位随访判断"), _M0FP210metascreen6triage4text("按最短随访判断"), _M0FP210metascreen6triage4text("按平均随访判断"), _M0FP210metascreen6triage4text("按个体随访判断")]));
        }
        if (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(q, "text"), _M0FP210metascreen6triage4text("请确认例外适用的人群及所需分层证据。")) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("混合年龄", ""), block)) {
          _M0MP210metascreen6triage4Wire6assign(spec, _M0FP210metascreen6triage4text("choices"), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("混合人群须单独报告目标年龄组数据"), _M0FP210metascreen6triage4text("逐篇复核")]));
        }
        if (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(q, "text"), _M0FP210metascreen6triage4text("剂量强度不限与方案剂量须报告如何同时适用？"))) {
          _M0MP210metascreen6triage4Wire6assign(spec, _M0FP210metascreen6triage4text("choices"), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("剂量强度不限，但须报告剂量"), _M0FP210metascreen6triage4text("逐篇复核")]));
        }
        if (_M0MP210metascreen6triage4Wire5truth(draft_check(q)) && (!_M0MP210metascreen6triage4Wire12starts__with(_M0MP210metascreen6triage4Wire5field(q, "text"), _M0FP210metascreen6triage4text("模型候选已退回")) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("[:：]$", ""), block) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("[≥≤<>]|必须|至少|不得|must|at least", "i"), block)))) {
          add(_M0FP210metascreen6triage4text("note"), _M0MP210metascreen6triage4Wire5merge(_M0MP210metascreen6triage4Wire5merge(_M0FP210metascreen6triage6object([]), spec), _M0FP210metascreen6triage6object([{ _0: "title", _1: _M0FP210metascreen6triage4text("这段是列表引导语，条件在后续条目中。") }])));
          break _L;
        }
        if (_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(rules, "length")) && (_M0MP210metascreen6triage4Wire3all(rules, (r, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "stage"), _M0FP210metascreen6triage4text("cross_record"))) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("并列|相同|重复|无法判定|tie|duplicate", "i"), _M0MP210metascreen6triage4Wire5field(q, "text")) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("是否.*(排除所有|硬门槛)", ""), _M0MP210metascreen6triage4Wire5field(q, "text"))))) {
          add(_M0FP210metascreen6triage4text("case"), _M0MP210metascreen6triage4Wire5merge(_M0MP210metascreen6triage4Wire5merge(_M0FP210metascreen6triage6object([]), spec), _M0FP210metascreen6triage6object([{ _0: "title", _1: _M0MP210metascreen6triage4Wire5field(q, "text") }])));
          break _L;
        }
        const asks_for_evidence = _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^(?:该|这项|这篇|该篇)(?:研究|论文|文献)|^(?:does|did|has|is) (?:this|the individual) (?:study|paper)", "i"), _M0MP210metascreen6triage4Wire5field(q, "text")));
        if (_M0MP210metascreen6triage4Wire5truth(asks_for_evidence) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("是否报告|能否提取|是否提供|report|provide|extract", "i"), _M0MP210metascreen6triage4Wire5field(q, "text")) && (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("能否纳入|是否纳入|是否排除|应否|eligible|eligibility|should", "i"), _M0MP210metascreen6triage4Wire5field(q, "text")) && _M0MP210metascreen6triage4Wire3any(rules, (r, _discard_) => _M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(r, "required")))))) {
          add(_M0FP210metascreen6triage4text("case"), _M0MP210metascreen6triage4Wire5merge(_M0MP210metascreen6triage4Wire5merge(_M0FP210metascreen6triage6object([]), spec), _M0FP210metascreen6triage6object([{ _0: "title", _1: _M0MP210metascreen6triage4Wire5field(q, "text") }])));
          break _L;
        }
        if (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(q, "text"), _M0FP210metascreen6triage4text("随访期限按个体、均值、中位数还是最短随访判断？")) && (!_M0MP210metascreen6triage4Wire3any(rules, (r, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "field"), _M0FP210metascreen6triage4text("duration"))) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\d+\\s*(?:个?月|年|天|周|months?|years?|days?|weeks?)", "i"), block))) {
          add(_M0FP210metascreen6triage4text("note"), _M0MP210metascreen6triage4Wire5merge(_M0MP210metascreen6triage4Wire5merge(_M0FP210metascreen6triage6object([]), spec), _M0FP210metascreen6triage6object([{ _0: "title", _1: _M0FP210metascreen6triage4text("本段未规定随访时长阈值。") }])));
          break _L;
        }
        if (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(q, "text"), _M0FP210metascreen6triage4text("该比较条件对所有研究均为硬性要求吗？")) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("(?:必须|须有|要求|仅纳入|纳入比较)[^。；!?]{0,40}(?:比较|对照|参照|与)|以.{1,40}为参照标准|include[^.!?]{0,80}comparing|(?:must have|require[ds]?)\\s+(?:an? |the )?(?:comparator|control)", "i"), block)) {
          add(_M0FP210metascreen6triage4text("note"), _M0MP210metascreen6triage4Wire5merge(_M0MP210metascreen6triage4Wire5merge(_M0FP210metascreen6triage6object([]), spec), _M0FP210metascreen6triage6object([{ _0: "title", _1: _M0FP210metascreen6triage4text("原文已明确要求对照或参照标准。") }])));
          break _L;
        }
        if (_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(ir, "tree")) && _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(q, "text"), _M0FP210metascreen6triage4text("模型逻辑树的引用、覆盖或否定方向无效，请重建逻辑关系。"))) {
          add(_M0FP210metascreen6triage4text("note"), _M0MP210metascreen6triage4Wire5merge(_M0MP210metascreen6triage4Wire5merge(_M0FP210metascreen6triage6object([]), spec), _M0FP210metascreen6triage6object([{ _0: "title", _1: _M0FP210metascreen6triage4text("草稿中已有逻辑树，保存和锁定时会重新检查。") }])));
          break _L;
        }
        if (_M0MP210metascreen6triage4Wire12starts__with(_M0MP210metascreen6triage4Wire5field(q, "text"), _M0FP210metascreen6triage4text("本段仍有未被引文覆盖的文字，请核对是否遗漏条件："))) {
          const remainder = _M0MP210metascreen6triage4Wire7replace(_M0MP210metascreen6triage4Wire7replace(_M0MP210metascreen6triage4Wire4join(_M0MP210metascreen6triage4Wire5slice(_M0MP210metascreen6triage4Wire5split(_M0MP210metascreen6triage4Wire5field(q, "text"), _M0FP210metascreen6triage4text("：")), _M0FP210metascreen6triage3num(1), _M0FP210metascreen6triage7missing()), _M0FP210metascreen6triage4text("：")), _M0FP210metascreen6triage7pattern("^\\s*\\d+[.)、]\\s*", ""), _M0FP210metascreen6triage4text("")), _M0FP210metascreen6triage7pattern("[\\p{P}\\p{S}\\s]", "gu"), _M0FP210metascreen6triage4text(""));
          if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^(?:(?:include|exclude|studies|reporting|either|or|and|the)|(?:研究类型|干预措施|结局指标|对照设置))*$", "i"), remainder)) {
            add(_M0FP210metascreen6triage4text("note"), _M0MP210metascreen6triage4Wire5merge(_M0MP210metascreen6triage4Wire5merge(_M0FP210metascreen6triage6object([]), spec), _M0FP210metascreen6triage6object([{ _0: "title", _1: _M0FP210metascreen6triage4text("引文之外仅余标题、连接词或标点。") }])));
            break _L;
          }
          _M0MP210metascreen6triage4Wire6assign(spec, _M0FP210metascreen6triage4text("title"), _M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0FP210metascreen6triage4text("引文之外的“"), _M0MP210metascreen6triage4Wire5slice(_M0MP210metascreen6triage4Wire5field(q, "text"), _M0IP210metascreen6triage4WirePB3Add3add(_M0MP210metascreen6triage4Wire9index__of(_M0MP210metascreen6triage4Wire5field(q, "text"), _M0FP210metascreen6triage4text("：")), _M0FP210metascreen6triage3num(1)), _M0FP210metascreen6triage7missing())), _M0FP210metascreen6triage4text("”是否还规定了筛选条件？")));
          _M0MP210metascreen6triage4Wire6assign(spec, _M0FP210metascreen6triage4text("example"), _M0FP210metascreen6triage4text("如果遗漏条件，请说明要补哪条；若只是背景说明，可直接选择。"));
          _M0MP210metascreen6triage4Wire6assign(spec, _M0FP210metascreen6triage4text("choices"), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("只是背景说明，现有条件已完整")]));
        } else {
          if (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(q, "text"), _M0FP210metascreen6triage4text("请人工拆解本段，或确认它仅提供背景信息。")) || _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(q, "text"), _M0FP210metascreen6triage4text("本段没有对应规则，请补录或说明本段用途。"))) {
            _M0MP210metascreen6triage4Wire6assign(spec, _M0FP210metascreen6triage4text("title"), _M0FP210metascreen6triage4text("这段话应当用来决定论文去留，还是只记录研究信息？"));
            _M0MP210metascreen6triage4Wire6assign(spec, _M0FP210metascreen6triage4text("example"), _M0FP210metascreen6triage4text("选择后自动同步条件方向和逻辑树。"));
            _M0MP210metascreen6triage4Wire6assign(spec, _M0FP210metascreen6triage4text("choices"), _M0IP210metascreen6triage4WirePB2Eq5equal(_M0FP210metascreen6triage9direction(_M0MP210metascreen6triage4Wire4item(_M0MP210metascreen6triage4Wire5field(source_, "blocks"), _M0MP210metascreen6triage4Wire5field(q, "p"))), _M0FP210metascreen6triage4text("context")) ? _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("用作纳入条件"), _M0FP210metascreen6triage4text("用作排除条件"), _M0FP210metascreen6triage4text("仅作背景或后续提取")]) : _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("用作筛选条件"), _M0FP210metascreen6triage4text("仅作背景或后续提取")]));
          } else {
            if (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(q, "text"), _M0FP210metascreen6triage4text("该比较条件对所有研究均为硬性要求吗？"))) {
              _M0MP210metascreen6triage4Wire6assign(spec, _M0FP210metascreen6triage4text("title"), _M0FP210metascreen6triage4text("没有本段所列对照的研究，其他条件都合格时，可以纳入吗？"));
              _M0MP210metascreen6triage4Wire6assign(spec, _M0FP210metascreen6triage4text("choices"), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("可以，比较仅用于后续分析"), _M0FP210metascreen6triage4text("不可以，纳入必须具备该比较")]));
            } else {
              if (_M0MP210metascreen6triage4Wire12starts__with(_M0MP210metascreen6triage4Wire5field(q, "text"), _M0FP210metascreen6triage4text("模型候选已退回"))) {
                _M0MP210metascreen6triage4Wire6assign(spec, _M0FP210metascreen6triage4text("title"), _M0FP210metascreen6triage4text("本段有没有一条必须补进草稿的条件？"));
                _M0MP210metascreen6triage4Wire6assign(spec, _M0FP210metascreen6triage4text("example"), _M0FP210metascreen6triage4text("系统未能可靠读取一条候选条件。请核对下方原句，填写缺少的要求，或说明现有规则已覆盖。"));
              }
            }
          }
        }
        if (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire5field(spec, "choices"), "length"))) {
          const measure = _M0MP210metascreen6triage4Wire4find(rules, (r, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "field"), _M0FP210metascreen6triage4text("count")) || _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "field"), _M0FP210metascreen6triage4text("duration")));
          if (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire7present(measure, (available_8) => _M0MP210metascreen6triage4Wire5field(available_8, "field")), _M0FP210metascreen6triage4text("count")) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("样本量|sample size", "i"), _M0MP210metascreen6triage4Wire5field(q, "text"))) {
            _M0MP210metascreen6triage4Wire6assign(spec, _M0FP210metascreen6triage4text("example"), _M0FP210metascreen6triage4text("如果全研究人数达到原文门槛，但其中一个分析组人数不足，是否仍然合格？"));
            _M0MP210metascreen6triage4Wire6assign(spec, _M0FP210metascreen6triage4text("choices"), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("按整项研究的总人数判断"), _M0FP210metascreen6triage4text("每个纳入分析的组都必须达标")]));
            if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("设计|队列|design", "i"), _M0MP210metascreen6triage4Wire5field(q, "text"))) {
              _M0MP210metascreen6triage4Wire6assign(spec, _M0FP210metascreen6triage4text("choices"), _M0FP210metascreen6triage4list([]));
            }
          } else {
            if (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire7present(measure, (available_9) => _M0MP210metascreen6triage4Wire5field(available_9, "field")), _M0FP210metascreen6triage4text("duration")) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("中位|最短|median|minimum", "i"), _M0MP210metascreen6triage4Wire5field(q, "text"))) {
              _M0MP210metascreen6triage4Wire6assign(spec, _M0FP210metascreen6triage4text("example"), _M0FP210metascreen6triage4text("如果中位随访达到原文要求，但部分参与者随访较短，该研究是否合格？"));
              _M0MP210metascreen6triage4Wire6assign(spec, _M0FP210metascreen6triage4text("choices"), _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("按中位随访判断"), _M0FP210metascreen6triage4text("按最短随访判断"), _M0FP210metascreen6triage4text("仅评价随访达标且可单独提取的参与者")]));
            }
          }
        }
        add(_M0FP210metascreen6triage4text("decision"), spec);
        break _L;
      }
      _tmp$3 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return cards;
}
function _M0FP210metascreen6triage13review__draft(ports, input, previous, source_, input_lock) {
  const lock = _M0MP210metascreen6triage4Wire11default__to(input_lock, _M0FP210metascreen6triage4flag(false));
  if (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire9valid__ir(ports, input)) || _M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(input, "method"), _M0MP210metascreen6triage4Wire5field(previous, "method"))) {
    _M0FP210metascreen6triage13reject__input(_M0FP210metascreen6triage4text("invalid_ir"));
  }
  _M0FP210metascreen6triage16doc__remove__key(input, _M0FP210metascreen6triage4text("reviewCards"));
  const semantics = (ir) => _M0FP210metascreen6triage9stringify(_M0FP210metascreen6triage4list([_M0MP210metascreen6triage4Wire4each(_M0MP210metascreen6triage4Wire5field(ir, "rules"), (r, _discard_) => _M0FP210metascreen6triage18doc__without__flag(r)), _M0MP210metascreen6triage4Wire5field(ir, "tree")]));
  if (_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(previous, "reviewCards")) && _M0IP210metascreen6triage4WirePB2Eq5equal(semantics(input), semantics(previous))) {
    _M0MP210metascreen6triage4Wire6assign(input, _M0FP210metascreen6triage4text("reviewCards"), _M0MP210metascreen6triage4Wire5field(previous, "reviewCards"));
  }
  const ids = _M0FP210metascreen6triage8new__set(_M0FP210metascreen6triage7missing());
  const codes = _M0FP210metascreen6triage8new__set(_M0FP210metascreen6triage7missing());
  const questions = _M0FP210metascreen6triage10index__map(_M0MP210metascreen6triage4Wire4each(_M0MP210metascreen6triage4Wire5field(previous, "questions"), (q, _discard_) => _M0FP210metascreen6triage4list([_M0MP210metascreen6triage4Wire5field(q, "id"), q])));
  const _bind = _M0MP210metascreen6triage4Wire5items(_M0MP210metascreen6triage4Wire5field(input, "rules"));
  const _bind$2 = _bind.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const r = _bind[_];
      if (_M0MP210metascreen6triage4Wire3has(ids, _M0MP210metascreen6triage4Wire5field(r, "id")) || (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(r, "reasonCode"), _M0IP210metascreen6triage4WirePB3Add3add(_M0FP210metascreen6triage4text("r_"), _M0MP210metascreen6triage4Wire6digest(ports, _M0MP210metascreen6triage4Wire5field(r, "id")))) || _M0MP210metascreen6triage4Wire5truth(_M0FP210metascreen6triage33criteria__rules__check__predicate(r, source_)))) {
        _M0FP210metascreen6triage13reject__input(_M0FP210metascreen6triage4text("invalid_rule"));
      }
      _M0MP210metascreen6triage4Wire9add__item(ids, _M0MP210metascreen6triage4Wire5field(r, "id"));
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const answers = _M0FP210metascreen6triage10index__map(_M0MP210metascreen6triage4Wire4each(_M0MP210metascreen6triage4Wire5field(input, "questions"), (q, _discard_) => _M0FP210metascreen6triage4list([_M0MP210metascreen6triage4Wire5field(q, "id"), q])));
  if (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(answers, "size"), _M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire5field(input, "questions"), "length")) || (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(answers, "size"), _M0MP210metascreen6triage4Wire5field(questions, "size")) || _M0MP210metascreen6triage4Wire3any(_M0MP210metascreen6triage4Wire8to__list(questions), (input_9, _discard_) => {
    const id = _M0MP210metascreen6triage4Wire9at__index(input_9, 0);
    const q = _M0MP210metascreen6triage4Wire9at__index(input_9, 1);
    return _M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire7present(_M0MP210metascreen6triage4Wire6lookup(answers, id), (available_10) => _M0MP210metascreen6triage4Wire5field(available_10, "text")), _M0MP210metascreen6triage4Wire5field(q, "text")) || _M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire7present(_M0MP210metascreen6triage4Wire6lookup(answers, id), (available_11) => _M0MP210metascreen6triage4Wire5field(available_11, "p")), _M0MP210metascreen6triage4Wire5field(q, "p"));
  }))) {
    _M0FP210metascreen6triage13reject__input(_M0FP210metascreen6triage4text("invalid_questions"));
  }
  const _bind$3 = _M0MP210metascreen6triage4Wire5items(_M0FP210metascreen6triage23criteria__rules__issues(ports, input, source_));
  const _bind$4 = _bind$3.length;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$4) {
      const q = _bind$3[_];
      if (!_M0MP210metascreen6triage4Wire3has(answers, _M0MP210metascreen6triage4Wire5field(q, "id"))) {
        _M0MP210metascreen6triage4Wire9set__item(answers, _M0MP210metascreen6triage4Wire5field(q, "id"), q);
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0MP210metascreen6triage4Wire6assign(input, _M0FP210metascreen6triage4text("questions"), _M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire6values(answers)));
  const _bind$5 = _M0MP210metascreen6triage4Wire5items(_M0MP210metascreen6triage4Wire5field(input, "rules"));
  const _bind$6 = _bind$5.length;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$3;
    if (_ < _bind$6) {
      const r = _bind$5[_];
      _M0MP210metascreen6triage4Wire6assign(r, _M0FP210metascreen6triage4text("ambiguityFlags"), _M0MP210metascreen6triage4Wire4each(_M0MP210metascreen6triage4Wire6select(_M0MP210metascreen6triage4Wire5field(input, "questions"), (q, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(q, "p"), _M0MP210metascreen6triage4Wire5field(r, "p"))), (q, _discard_) => _M0MP210metascreen6triage4Wire5field(q, "id")));
      _tmp$3 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const expected = _M0FP210metascreen6triage10index__map(_M0MP210metascreen6triage4Wire4each(_M0MP210metascreen6triage4Wire6select(_M0MP210metascreen6triage4Wire5field(input, "rules"), (r, _discard_) => _M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(r, "required")) || _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "type"), _M0FP210metascreen6triage4text("exclude"))), (r, _discard_) => _M0FP210metascreen6triage4list([_M0MP210metascreen6triage4Wire5field(r, "reasonCode"), _M0FP210metascreen6triage8tag__for(r)])));
  const _bind$7 = _M0MP210metascreen6triage4Wire5items(_M0MP210metascreen6triage4Wire5field(input, "tags"));
  const _bind$8 = _bind$7.length;
  let _tmp$4 = 0;
  while (true) {
    const _ = _tmp$4;
    if (_ < _bind$8) {
      const t = _bind$7[_];
      if (_M0MP210metascreen6triage4Wire3has(codes, _M0MP210metascreen6triage4Wire5field(t, "reasonCode"))) {
        _M0FP210metascreen6triage13reject__input(_M0FP210metascreen6triage4text("invalid_tags"));
      }
      _M0MP210metascreen6triage4Wire9add__item(codes, _M0MP210metascreen6triage4Wire5field(t, "reasonCode"));
      _tmp$4 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  _M0MP210metascreen6triage4Wire6assign(input, _M0FP210metascreen6triage4text("tags"), _M0MP210metascreen6triage4Wire4each(_M0MP210metascreen6triage4Wire8to__list(expected), (input_12, _discard_) => {
    const code = _M0MP210metascreen6triage4Wire9at__index(input_12, 0);
    const base = _M0MP210metascreen6triage4Wire9at__index(input_12, 1);
    const edit = _M0MP210metascreen6triage4Wire4find(_M0MP210metascreen6triage4Wire5field(input, "tags"), (t, _discard_$2) => _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(t, "reasonCode"), code));
    const old = _M0MP210metascreen6triage4Wire4find(_M0MP210metascreen6triage4Wire5field(previous, "tags"), (t, _discard_$2) => _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(t, "reasonCode"), code));
    if (!_M0MP210metascreen6triage4Wire5truth(edit)) {
      return base;
    }
    const changed = _M0MP210metascreen6triage4Wire9and__then(old, () => _M0MP210metascreen6triage4Wire9otherwise(_M0MP210metascreen6triage4Wire9otherwise(_M0FP210metascreen6triage4flag(_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(old, "sourceText"), _M0MP210metascreen6triage4Wire5field(base, "sourceText"))), () => _M0FP210metascreen6triage4flag(_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(old, "origin"), _M0MP210metascreen6triage4Wire5field(base, "origin")))), () => _M0FP210metascreen6triage4flag(_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(old, "description"), _M0MP210metascreen6triage4Wire5field(base, "description")))));
    if (!_M0MP210metascreen6triage4Wire5truth(changed) && (_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(edit, "initialLabels")) && _M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(base, "initialLabels")))) {
      const edits = _M0FP210metascreen6triage10index__map(_M0MP210metascreen6triage4Wire4each(_M0MP210metascreen6triage4Wire5field(edit, "initialLabels"), (x, _discard_$2) => _M0FP210metascreen6triage4list([_M0MP210metascreen6triage4Wire5field(x, "key"), x])));
      if (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(edits, "size"), _M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire5field(edit, "initialLabels"), "length")) || _M0MP210metascreen6triage4Wire3any(_M0MP210metascreen6triage4Wire5field(edit, "initialLabels"), (x, _discard_$2) => !_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire4trim(_M0MP210metascreen6triage4Wire5field(x, "label"))) || !_M0MP210metascreen6triage4Wire3any(_M0MP210metascreen6triage4Wire5field(base, "initialLabels"), (b, _discard_$3) => _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(b, "key"), _M0MP210metascreen6triage4Wire5field(x, "key"))))) {
        _M0FP210metascreen6triage13reject__input(_M0FP210metascreen6triage4text("invalid_tags"));
      }
      _M0MP210metascreen6triage4Wire6assign(base, _M0FP210metascreen6triage4text("initialLabels"), _M0MP210metascreen6triage4Wire4each(_M0MP210metascreen6triage4Wire5field(base, "initialLabels"), (x, _discard_$2) => _M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire6lookup(edits, _M0MP210metascreen6triage4Wire5field(x, "key")), () => x)));
    }
    return _M0MP210metascreen6triage4Wire5merge(_M0MP210metascreen6triage4Wire5merge(_M0FP210metascreen6triage6object([]), base), _M0FP210metascreen6triage6object([{ _0: "labelZh", _1: _M0MP210metascreen6triage4Wire5field(edit, "labelZh") }, { _0: "labelEn", _1: _M0MP210metascreen6triage4Wire5field(edit, "labelEn") }, { _0: "priority", _1: _M0MP210metascreen6triage4Wire5field(edit, "priority") }, { _0: "status", _1: _M0MP210metascreen6triage4Wire5truth(changed) ? _M0FP210metascreen6triage4text("suggested") : _M0MP210metascreen6triage4Wire5field(edit, "status") }]));
  }));
  if (_M0MP210metascreen6triage4Wire5truth(lock) && _M0MP210metascreen6triage4Wire3any(_M0MP210metascreen6triage4Wire5field(input, "questions"), (q, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(q, "text"), _M0FP210metascreen6triage16legacy__conflict) && !_M0MP210metascreen6triage4Wire8includes(_M0FP210metascreen6triage15legacy__choices, _M0MP210metascreen6triage4Wire5field(q, "answer")))) {
    _M0FP210metascreen6triage13reject__input(_M0FP210metascreen6triage4text("unresolved_review"));
  }
  if (_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(input, "tree")) && _M0MP210metascreen6triage4Wire5truth(_M0FP210metascreen6triage11tree__error(input))) {
    _M0FP210metascreen6triage13reject__input(_M0FP210metascreen6triage4text("invalid_tree"));
  }
  const cards = _M0FP210metascreen6triage16question__review(input, source_);
  const _bind$9 = _M0MP210metascreen6triage4Wire5items(cards);
  const _bind$10 = _bind$9.length;
  let _tmp$5 = 0;
  while (true) {
    const _ = _tmp$5;
    if (_ < _bind$10) {
      const card = _bind$9[_];
      const lead = _M0MP210metascreen6triage4Wire6lookup(answers, _M0MP210metascreen6triage4Wire5field(card, "id"));
      if (_M0MP210metascreen6triage4Wire5truth(lock) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(card, "kind"), _M0FP210metascreen6triage4text("decision")) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(lead, "text"), _M0FP210metascreen6triage8grouping) && !_M0MP210metascreen6triage4Wire8includes(_M0FP210metascreen6triage17grouping__choices, _M0MP210metascreen6triage4Wire5field(lead, "answer"))))) {
        _M0FP210metascreen6triage13reject__input(_M0FP210metascreen6triage4text("unresolved_review"));
      }
      const _bind$11 = _M0MP210metascreen6triage4Wire5items(_M0MP210metascreen6triage4Wire5field(card, "ids"));
      const _bind$12 = _bind$11.length;
      let _tmp$6 = 0;
      while (true) {
        const _$2 = _tmp$6;
        if (_$2 < _bind$12) {
          const id = _bind$11[_$2];
          _M0MP210metascreen6triage4Wire6assign(_M0MP210metascreen6triage4Wire6lookup(answers, id), _M0FP210metascreen6triage4text("review"), _M0FP210metascreen6triage6object([{ _0: "kind", _1: _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(card, "kind"), _M0FP210metascreen6triage4text("case")) ? _M0FP210metascreen6triage4text("case_review") : _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(card, "kind"), _M0FP210metascreen6triage4text("decision")) && _M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(id, _M0MP210metascreen6triage4Wire5field(card, "id")) ? _M0FP210metascreen6triage4text("linked") : _M0MP210metascreen6triage4Wire5field(card, "kind") }, { _0: "decisionId", _1: _M0MP210metascreen6triage4Wire5field(card, "id") }, { _0: "summary", _1: _M0MP210metascreen6triage4Wire5field(card, "title") }]));
          _tmp$6 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp$5 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (_M0MP210metascreen6triage4Wire5truth(lock) && (_M0MP210metascreen6triage4Wire3any(cards, (c, _discard_) => _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(c, "kind"), _M0FP210metascreen6triage4text("decision")) && !_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire4trim(_M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire6lookup(answers, _M0MP210metascreen6triage4Wire5field(c, "id")), "answer")))) || _M0MP210metascreen6triage4Wire5truth(_M0FP210metascreen6triage11tree__error(input)))) {
    _M0FP210metascreen6triage13reject__input(_M0FP210metascreen6triage4text("unresolved_review"));
  }
  return input;
}
function _M0FP210metascreen6triage22recover__legacy__draft(ports, source_, previous) {
  if (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(previous, "method"), _M0FP210metascreen6triage4text("manual")) || (_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(previous, "tree")) || (_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire5field(previous, "tags"), "length")) || !_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire5field(previous, "rules"), "length"))))) {
    return _M0FP210metascreen6triage5empty();
  }
  const rows = _M0MP210metascreen6triage4Wire6select(_M0MP210metascreen6triage4Wire5field(source_, "blocks"), (b, _discard_) => !_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire5field(b, "sectionTitle"), () => _M0MP210metascreen6triage4Wire5field(b, "heading"))));
  if (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(rows, "length"), _M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire5field(previous, "rules"), "length")) || _M0MP210metascreen6triage4Wire3any(rows, (b, i) => {
    const original = _M0FP210metascreen6triage23criteria__rules__manual(b);
    return _M0MP210metascreen6triage4Wire3any(_M0FP210metascreen6triage4keys(original), (k, _discard_) => _M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire4item(_M0MP210metascreen6triage4Wire4item(_M0MP210metascreen6triage4Wire5field(previous, "rules"), i), k), _M0MP210metascreen6triage4Wire4item(original, k)));
  })) {
    return _M0FP210metascreen6triage5empty();
  }
  const next = new _M0TPB8MutLocalGRP210metascreen6triage4WireE(_M0FP210metascreen6triage5draft(ports, source_, _M0FP210metascreen6triage7missing(), _M0FP210metascreen6triage7missing(), _M0FP210metascreen6triage7missing()));
  if (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(next.val, "method"), _M0FP210metascreen6triage4text("manual"))) {
    return _M0FP210metascreen6triage5empty();
  }
  const prior = _M0FP210metascreen6triage10index__map(_M0MP210metascreen6triage4Wire4each(_M0MP210metascreen6triage4Wire5field(previous, "questions"), (q, _discard_) => _M0FP210metascreen6triage4list([_M0MP210metascreen6triage4Wire5field(q, "id"), q])));
  const _bind = _M0MP210metascreen6triage4Wire5items(_M0MP210metascreen6triage4Wire5field(next.val, "questions"));
  const _bind$2 = _bind.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const q = _bind[_];
      _L: {
        const old = _M0MP210metascreen6triage4Wire6lookup(prior, _M0MP210metascreen6triage4Wire5field(q, "id"));
        if (_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire7present(old, (available_8) => _M0MP210metascreen6triage4Wire4trim(_M0MP210metascreen6triage4Wire5field(available_8, "answer")))) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(old, "text"), _M0MP210metascreen6triage4Wire5field(q, "text")) && _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(old, "p"), _M0MP210metascreen6triage4Wire5field(q, "p")))) {
          if (_M0MP210metascreen6triage4Wire12starts__with(_M0MP210metascreen6triage4Wire5field(q, "text"), _M0FP210metascreen6triage4text("请人工拆解本段")) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(old, "answer"), _M0FP210metascreen6triage4text("用作筛选条件")) && _M0IP210metascreen6triage4WirePB2Eq5equal(_M0FP210metascreen6triage9direction(_M0MP210metascreen6triage4Wire4item(_M0MP210metascreen6triage4Wire5field(source_, "blocks"), _M0MP210metascreen6triage4Wire5field(q, "p"))), _M0FP210metascreen6triage4text("context")))) {
            break _L;
          }
          next.val = _M0FP210metascreen6triage16answer__decision(next.val, source_, q, _M0MP210metascreen6triage4Wire5field(old, "answer"));
        }
        break _L;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const conflicts = _M0FP210metascreen6triage8new__set(_M0MP210metascreen6triage4Wire4each(_M0MP210metascreen6triage4Wire6select(_M0MP210metascreen6triage4Wire5field(previous, "questions"), (q, _discard_) => _M0MP210metascreen6triage4Wire12starts__with(_M0MP210metascreen6triage4Wire5field(q, "text"), _M0FP210metascreen6triage4text("请人工拆解本段")) && _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(q, "answer"), _M0FP210metascreen6triage4text("仅作背景或后续提取"))), (q, _discard_) => _M0MP210metascreen6triage4Wire5field(q, "p")));
  const _bind$3 = _M0MP210metascreen6triage4Wire5items(conflicts);
  const _bind$4 = _bind$3.length;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$4) {
      const p = _bind$3[_];
      if (_M0MP210metascreen6triage4Wire3any(_M0MP210metascreen6triage4Wire5field(next.val, "rules"), (r, _discard_) => _M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(r, "required")) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "p"), p) && _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "type"), _M0FP210metascreen6triage9direction(_M0MP210metascreen6triage4Wire4item(_M0MP210metascreen6triage4Wire5field(source_, "blocks"), p)))))) {
        _M0MP210metascreen6triage4Wire6append(_M0MP210metascreen6triage4Wire5field(next.val, "questions"), _M0FP210metascreen6triage8question(ports, p, _M0FP210metascreen6triage16legacy__conflict));
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(next.val, "tree")) || (_M0MP210metascreen6triage4Wire5truth(_M0FP210metascreen6triage11tree__error(next.val)) || !_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire9valid__ir(ports, next.val)))) {
    return _M0FP210metascreen6triage5empty();
  }
  _M0MP210metascreen6triage4Wire6assign(next.val, _M0FP210metascreen6triage4text("tags"), _M0MP210metascreen6triage4Wire4each(_M0MP210metascreen6triage4Wire6select(_M0MP210metascreen6triage4Wire5field(next.val, "rules"), (r, _discard_) => _M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(r, "required")) || _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "type"), _M0FP210metascreen6triage4text("exclude"))), (x, _discard_) => _M0FP210metascreen6triage8tag__for(x)));
  return _M0FP210metascreen6triage13review__draft(ports, _M0FP210metascreen6triage22doc__structured__clone(next.val), next.val, source_, _M0FP210metascreen6triage7missing());
}
function _M0FP210metascreen6triage21get__legacy__conflict() {
  return _M0FP210metascreen6triage16legacy__conflict;
}
function _M0FP210metascreen6triage20get__legacy__choices() {
  return _M0FP210metascreen6triage15legacy__choices;
}
function _M0FP210metascreen6triage13get__grouping() {
  return _M0FP210metascreen6triage8grouping;
}
function _M0FP210metascreen6triage22get__grouping__choices() {
  return _M0FP210metascreen6triage17grouping__choices;
}
function _M0FP210metascreen6triage15parse__original(source_, extra_exclusion) {
  return _M0FP210metascreen6triage24parse__comparative__list(source_, (clause) => _M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire15invoke__if__set(extra_exclusion, clause)));
}
function _M0FP210metascreen6triage9in__range(raw, low, high) {
  return _M0FP210metascreen6triage13safe__integer(raw) && (_M0MP210metascreen6triage4Wire3gte(raw, _M0FP210metascreen6triage3num(low)) && _M0MP210metascreen6triage4Wire3lte(raw, _M0FP210metascreen6triage3num(high)));
}
function _M0FP210metascreen6triage12check__reply(answer, fields, limit, labels) {
  if (_M0MP210metascreen6triage4Wire13plain__record(answer)) {
    const expected = fields.length + (labels ? 1 : 0) | 0;
    if (_M0MP210metascreen6triage4Wire4size(_M0FP210metascreen6triage4keys(answer)) !== expected || _M0MPC15array10FixedArray3anyGRP210metascreen6triage4WireE(fields, (k) => !_M0MP210metascreen6triage4Wire4owns(answer, k))) {
      return _M0FP210metascreen6triage12check__replyN6constrS3187;
    }
    if (labels && (!_M0MP210metascreen6triage4Wire4owns(answer, _M0FP210metascreen6triage4text("eligible")) || !_M0FP210metascreen6triage9is__array(_M0MP210metascreen6triage4Wire5field(answer, "eligible")))) {
      return _M0FP210metascreen6triage12check__replyN6constrS3188;
    }
    const minimum = labels ? 0 : -limit | 0;
    const _bind = fields.length;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const field = fields[_];
        if (!_M0FP210metascreen6triage9in__range(_M0MP210metascreen6triage4Wire4item(answer, field), minimum, limit)) {
          return _M0FP210metascreen6triage12check__replyN6constrS3189;
        }
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    if (labels) {
      const evidence = _M0MP210metascreen6triage4Wire5field(answer, "eligible");
      if (_M0MP210metascreen6triage4Wire4size(evidence) > 0) {
        if (_M0MP210metascreen6triage4Wire4size(evidence) !== fields.length || (_M0MPC15array10FixedArray3anyGRP210metascreen6triage4WireE(fields, (k) => _M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire4item(answer, k), _M0FP210metascreen6triage3num(0))) || _M0MPC15array10FixedArray3anyGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5items(evidence), (line) => !_M0FP210metascreen6triage9in__range(line, 1, limit)))) {
          return _M0FP210metascreen6triage12check__replyN6constrS3190;
        }
      }
    }
    return undefined;
  } else {
    return _M0FP210metascreen6triage12check__replyN6constrS3191;
  }
}
function _M0FP210metascreen6triage12reply__issue(answer, fields, limit, labels) {
  const _bind = _M0FP210metascreen6triage12check__reply(answer, _M0MP210metascreen6triage4Wire5items(fields), limit, labels);
  if (_bind === undefined) {
    return _M0FP210metascreen6triage5empty();
  } else {
    const _Some = _bind;
    const _x = _Some;
    switch (_x) {
      case 0: {
        return _M0FP210metascreen6triage4text("initial_shape");
      }
      case 1: {
        return _M0FP210metascreen6triage4text("initial_line");
      }
      default: {
        return _M0FP210metascreen6triage4text("initial_conflict");
      }
    }
  }
}
function _M0FP210metascreen6triage14decode__labels(answer, fields, labels) {
  const result = _M0FP210metascreen6triage11new__object();
  const positive = _M0MP210metascreen6triage4Wire5field(answer, "eligible");
  const _bind = _M0MP210metascreen6triage4Wire5items(fields);
  const _bind$2 = _bind.length;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind$2) {
      const key = _bind[i];
      let line;
      if (_M0MP210metascreen6triage4Wire4size(positive) === 0) {
        const n = _M0MP210metascreen6triage4Wire7as__int(_M0MP210metascreen6triage4Wire4item(answer, _M0MP210metascreen6triage4Wire4item(labels, key)));
        line = n === 0 ? 0 : -n | 0;
      } else {
        line = _M0MP210metascreen6triage4Wire7as__int(_M0MP210metascreen6triage4Wire9at__index(positive, i));
      }
      _M0MP210metascreen6triage4Wire6assign(result, key, _M0FP210metascreen6triage3num(line));
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return result;
}
function _M0MP210metascreen6triage5Route4code(self) {
  switch (self) {
    case 0: {
      return "read_again";
    }
    case 1: {
      return "insufficient_evidence";
    }
    case 2: {
      return "unverified_contrast";
    }
    case 3: {
      return "reviewer_disagreement";
    }
    case 4: {
      return "verified";
    }
    case 5: {
      return "model_direct";
    }
    default: {
      return "model_support";
    }
  }
}
function _M0MP210metascreen6triage10Assessment6finish(self, route) {
  const _tmp = { _0: "findings", _1: self.findings };
  const _tmp$2 = { _0: "rejected", _1: self.rejected };
  const _tmp$3 = { _0: "checks", _1: self.checks };
  const _tmp$4 = { _0: "validation", _1: _M0FP210metascreen6triage4text(_M0MP210metascreen6triage5Route4code(route)) };
  let _tmp$5;
  switch (route) {
    case 4: {
      _tmp$5 = true;
      break;
    }
    case 5: {
      _tmp$5 = true;
      break;
    }
    case 6: {
      _tmp$5 = true;
      break;
    }
    default: {
      _tmp$5 = false;
    }
  }
  return _M0FP210metascreen6triage6object([_tmp, _tmp$2, _tmp$3, _tmp$4, { _0: "decide", _1: _M0FP210metascreen6triage4flag(_tmp$5) }]);
}
function _M0FP210metascreen6triage14domain__reason(plan, key) {
  const reason = _M0MP210metascreen6triage4Wire7present(_M0MP210metascreen6triage4Wire5field(plan, "reasons"), (map) => _M0MP210metascreen6triage4Wire4item(map, key));
  if (!_M0MP210metascreen6triage4Wire6absent(reason)) {
    return reason;
  }
  const _bind = _M0MP210metascreen6triage4Wire10as__string(key);
  switch (_bind) {
    case "P": {
      return _M0FP210metascreen6triage4text("研究人群不符");
    }
    case "I": {
      return _M0FP210metascreen6triage4text("干预方案不符");
    }
    case "C": {
      return _M0FP210metascreen6triage4text("对照条件不符");
    }
    case "O": {
      return _M0FP210metascreen6triage4text("主题或结局不符");
    }
    case "D": {
      return _M0FP210metascreen6triage4text("研究设计不符");
    }
    case "N": {
      return _M0FP210metascreen6triage4text("研究总人数不足");
    }
    default: {
      return _M0FP210metascreen6triage7missing();
    }
  }
}
function _M0FP210metascreen6triage13direct__route(plan, fields, answer, log) {
  const complete = new _M0TPB8MutLocalGbE(true);
  const _bind = fields.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const key = fields[_];
      let line;
      _L: {
        _L$2: {
          const _bind$2 = _M0FP210metascreen6triage4vote(_M0MP210metascreen6triage4Wire7as__int(_M0MP210metascreen6triage4Wire4item(answer, key)));
          switch (_bind$2.$tag) {
            case 1: {
              const _Against = _bind$2;
              const _line = _Against._0;
              line = _line;
              break _L$2;
            }
            case 2: {
              complete.val = false;
              break;
            }
          }
          break _L;
        }
        const reason = _M0IP210metascreen6triage4WirePB3Add3add(_M0FP210metascreen6triage4text("模型直接排除 · "), _M0FP210metascreen6triage14domain__reason(plan, key));
        _M0MP210metascreen6triage4Wire6append(log.findings, _M0FP210metascreen6triage6object([{ _0: "key", _1: key }, { _0: "support", _1: _M0FP210metascreen6triage4flag(false) }, { _0: "indices", _1: _M0FP210metascreen6triage4list([_M0FP210metascreen6triage3num(line - 1 | 0)]) }, { _0: "reason", _1: reason }, { _0: "basis", _1: _M0FP210metascreen6triage4text("model_direct") }]));
        _M0MP210metascreen6triage4Wire6append(log.checks, _M0FP210metascreen6triage6object([{ _0: "key", _1: key }, { _0: "lines", _1: _M0FP210metascreen6triage4list([_M0FP210metascreen6triage3num(line)]) }, { _0: "status", _1: _M0FP210metascreen6triage4text("model_direct") }]));
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (_M0MP210metascreen6triage4Wire4size(log.findings) > 0) {
    return _M0FP210metascreen6triage13direct__routeN6constrS3233;
  }
  if (_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(plan, "generic"))) {
    if (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(plan, "canKeep")) || !complete.val) {
      return _M0FP210metascreen6triage13direct__routeN6constrS3234;
    }
    const _bind$2 = fields.length;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$2) {
        const key = fields[_];
        let n;
        _L: {
          const _bind$3 = _M0FP210metascreen6triage4vote(_M0MP210metascreen6triage4Wire7as__int(_M0MP210metascreen6triage4Wire4item(answer, key)));
          if (_bind$3.$tag === 0) {
            const _Supports = _bind$3;
            const _n = _Supports._0;
            n = _n;
            break _L;
          } else {
            return _M0FP210metascreen6triage13direct__routeN6constrS3235;
          }
        }
        _M0MP210metascreen6triage4Wire6append(log.findings, _M0FP210metascreen6triage6object([{ _0: "key", _1: key }, { _0: "support", _1: _M0FP210metascreen6triage4flag(true) }, { _0: "indices", _1: _M0FP210metascreen6triage4list([_M0FP210metascreen6triage3num(n - 1 | 0)]) }, { _0: "reason", _1: _M0FP210metascreen6triage4text("模型判断符合该项") }, { _0: "basis", _1: _M0FP210metascreen6triage4text("model_support") }]));
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return _M0FP210metascreen6triage13direct__routeN6constrS3236;
  } else {
    return undefined;
  }
}
function _M0MP210metascreen6triage15EvidenceRequest6verify(self, key, a, b, positive, check) {
  const indices = _M0FP210metascreen6triage4list([_M0FP210metascreen6triage3num(a - 1 | 0), _M0FP210metascreen6triage3num(b - 1 | 0)]);
  return _M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(self.plan, "minimumCount")) ? _M0FP210metascreen6triage17priority__witness(self.ports, self.study, self.plan, key, indices, _M0FP210metascreen6triage4flag(positive), check) : _M0FP210metascreen6triage14verify__domain(self.ports, self.study, self.plan, key, indices, _M0FP210metascreen6triage4flag(positive));
}
function _M0MP210metascreen6triage10Assessment6attach(self, key, support, proof) {
  const finding = _M0MP210metascreen6triage4Wire5merge(_M0FP210metascreen6triage6object([{ _0: "key", _1: key }, { _0: "support", _1: _M0FP210metascreen6triage4flag(support) }]), proof);
  _M0MP210metascreen6triage4Wire6append(self.findings, finding);
}
function _M0FP210metascreen6triage18corroborate__reads(request, fields, first, second, log) {
  const complete = new _M0TPB8MutLocalGbE(true);
  const conflict = new _M0TPB8MutLocalGbE(false);
  const _bind = fields.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const key = fields[_];
      _L: {
        const a = _M0FP210metascreen6triage4vote(_M0MP210metascreen6triage4Wire7as__int(_M0MP210metascreen6triage4Wire4item(first, key)));
        const b = _M0FP210metascreen6triage4vote(_M0MP210metascreen6triage4Wire7as__int(_M0MP210metascreen6triage4Wire4item(second, key)));
        if (_M0FP210metascreen6triage8disagree(a, b)) {
          conflict.val = true;
        }
        let n;
        _L$2: {
          _L$3: {
            let i;
            let j;
            _L$4: {
              _L$5: {
                switch (a.$tag) {
                  case 0: {
                    switch (b.$tag) {
                      case 0: {
                        break _L;
                      }
                      case 1: {
                        const _Against = b;
                        const _n = _Against._0;
                        n = _n;
                        break _L$3;
                      }
                    }
                    break;
                  }
                  case 1: {
                    const _Against$2 = a;
                    const _i = _Against$2._0;
                    if (b.$tag === 1) {
                      const _Against$3 = b;
                      const _j = _Against$3._0;
                      i = _i;
                      j = _j;
                      break _L$5;
                    } else {
                      n = _i;
                      break _L$3;
                    }
                  }
                  default: {
                    if (b.$tag === 1) {
                      const _Against$3 = b;
                      const _n$2 = _Against$3._0;
                      n = _n$2;
                      break _L$3;
                    }
                  }
                }
                break _L$4;
              }
              const check = _M0FP210metascreen6triage6object([{ _0: "key", _1: key }, { _0: "lines", _1: _M0FP210metascreen6triage4list([_M0FP210metascreen6triage3num(i), _M0FP210metascreen6triage3num(j)]) }]);
              const proof = _M0MP210metascreen6triage15EvidenceRequest6verify(request, key, i, j, false, check);
              let status;
              if (_M0MP210metascreen6triage4Wire5truth(proof)) {
                _M0MP210metascreen6triage10Assessment6attach(log, key, false, proof);
                status = _M0FP210metascreen6triage4text("verified");
              } else {
                _M0MP210metascreen6triage4Wire6append(log.rejected, key);
                status = _M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire5field(check, "issue"), () => _M0FP210metascreen6triage4text("unverified_anchor"));
              }
              _M0MP210metascreen6triage4Wire6append(log.checks, _M0MP210metascreen6triage4Wire5merge(check, _M0FP210metascreen6triage6object([{ _0: "status", _1: status }])));
            }
            break _L$2;
          }
          _M0MP210metascreen6triage4Wire6append(log.checks, _M0FP210metascreen6triage6object([{ _0: "key", _1: key }, { _0: "status", _1: _M0FP210metascreen6triage4text("not_confirmed") }, { _0: "lines", _1: _M0FP210metascreen6triage4list([_M0FP210metascreen6triage3num(n)]) }]));
        }
        complete.val = false;
        break _L;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (_M0MP210metascreen6triage4Wire4size(log.findings) > 0) {
    return 4;
  }
  if (complete.val) {
    const yes = _M0MPC15array10FixedArray3mapGRP210metascreen6triage4WireRP210metascreen6triage4WireE(fields, (key) => _M0MP210metascreen6triage15EvidenceRequest6verify(request, key, _M0MP210metascreen6triage4Wire7as__int(_M0MP210metascreen6triage4Wire4item(first, key)), _M0MP210metascreen6triage4Wire7as__int(_M0MP210metascreen6triage4Wire4item(second, key)), true, _M0FP210metascreen6triage7missing()));
    if (fields.length > 0 && !_M0MPC15array10FixedArray3anyGRP210metascreen6triage4WireE(yes, (w) => !_M0MP210metascreen6triage4Wire5truth(w))) {
      const _bind$2 = fields.length;
      let _tmp$2 = 0;
      while (true) {
        const i = _tmp$2;
        if (i < _bind$2) {
          const key = fields[i];
          _M0MP210metascreen6triage10Assessment6attach(log, key, true, i >>> 0 < yes.length ? yes[i] : $oob());
          _tmp$2 = i + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return 4;
    }
  }
  return _M0MP210metascreen6triage4Wire4size(log.rejected) > 0 ? 2 : conflict.val ? 3 : 1;
}
function _M0FP210metascreen6triage12assess__read(ports, study, plan, responses, direct) {
  const fields = _M0MP210metascreen6triage4Wire5items(_M0FP210metascreen6triage4keys(_M0MP210metascreen6triage4Wire5field(plan, "ids")));
  const first = _M0MP210metascreen6triage4Wire9at__index(responses, 0);
  const log = new _M0TP210metascreen6triage10Assessment(_M0FP210metascreen6triage4list([]), _M0FP210metascreen6triage4list([]), _M0FP210metascreen6triage4list([]));
  if (direct) {
    const response = _M0MP210metascreen6triage4Wire9at__index(responses, _M0MP210metascreen6triage4Wire4size(responses) - 1 | 0);
    let route;
    _L: {
      _L$2: {
        const _bind = _M0FP210metascreen6triage13direct__route(plan, fields, response, log);
        if (_bind === undefined) {
        } else {
          const _Some = _bind;
          const _route = _Some;
          route = _route;
          break _L$2;
        }
        break _L;
      }
      return _M0MP210metascreen6triage10Assessment6finish(log, route);
    }
  }
  if (_M0MP210metascreen6triage4Wire4size(responses) === 1) {
    const votes = _M0MPC15array10FixedArray3mapGRP210metascreen6triage4WireRP210metascreen6triage4VoteE(fields, (k) => _M0FP210metascreen6triage4vote(_M0MP210metascreen6triage4Wire7as__int(_M0MP210metascreen6triage4Wire4item(first, k))));
    const need_more = _M0MPC15array10FixedArray3anyGRP210metascreen6triage4VoteE(votes, (v) => {
      if (v.$tag === 1) {
        return true;
      } else {
        return false;
      }
    }) || !_M0MPC15array10FixedArray3anyGRP210metascreen6triage4VoteE(votes, (v) => {
      if (v.$tag === 2) {
        return true;
      } else {
        return false;
      }
    });
    return _M0MP210metascreen6triage10Assessment6finish(log, need_more ? 0 : 1);
  }
  const request = new _M0TP210metascreen6triage15EvidenceRequest(ports, study, plan);
  return _M0MP210metascreen6triage10Assessment6finish(log, _M0FP210metascreen6triage18corroborate__reads(request, fields, first, _M0MP210metascreen6triage4Wire9at__index(responses, 1), log));
}
function _M0FP210metascreen6triage14abstract__norm(s) {
  return _M0MP210metascreen6triage4Wire7replace(_M0MP210metascreen6triage4Wire5lower(s), _M0FP210metascreen6triage7pattern("[^\\p{L}\\p{N}]", "gu"), _M0FP210metascreen6triage4text(""));
}
function _M0FP210metascreen6triage22check__abstract__proof(ports, record, items, lines, p) {
  const entry_1 = _M0MP210metascreen6triage4Wire4item(items, _M0IP210metascreen6triage4WirePB3Sub3sub(_M0MP210metascreen6triage4Wire5field(p, "rule"), _M0FP210metascreen6triage3num(1)));
  const r = _M0MP210metascreen6triage4Wire5field(entry_1, "r");
  const values = _M0MP210metascreen6triage4Wire5field(entry_1, "values");
  const line = _M0MP210metascreen6triage4Wire4item(lines, _M0MP210metascreen6triage4Wire5field(p, "line"));
  const s = _M0MP210metascreen6triage4Wire5field(line, "text");
  const all = _M0IP210metascreen6triage4WirePB3Add3add(_M0IP210metascreen6triage4WirePB3Add3add(_M0MP210metascreen6triage4Wire5field(record, "title"), _M0FP210metascreen6triage4text("\n")), _M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire5field(record, "abstract"), () => _M0FP210metascreen6triage4text("")));
  const key = _M0MP210metascreen6triage4Wire5field(p, "reason");
  const focus = _M0MP210metascreen6triage4Wire4trim(_M0MP210metascreen6triage4Wire5field(p, "quote"));
  const target = _M0MP210metascreen6triage4Wire4trim(_M0MP210metascreen6triage4Wire5field(p, "target"));
  if (!_M0MP210metascreen6triage4Wire8includes(s, _M0MP210metascreen6triage4Wire5field(p, "quote")) || !_M0MP210metascreen6triage4Wire8includes(_M0MP210metascreen6triage4Wire5field(r, "quote"), _M0MP210metascreen6triage4Wire5field(p, "target"))) {
    return _M0FP210metascreen6triage4text("non_verbatim");
  }
  if (_M0MP210metascreen6triage4Wire2lt(_M0MP210metascreen6triage4Wire5field(_M0FP210metascreen6triage14abstract__norm(focus), "length"), _M0FP210metascreen6triage3num(2)) || (_M0MP210metascreen6triage4Wire2lt(_M0MP210metascreen6triage4Wire5field(_M0FP210metascreen6triage14abstract__norm(target), "length"), _M0FP210metascreen6triage3num(2)) || (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage17abstract__hearsay, s) || (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage15abstract__mixed, all) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage19abstract__injection, all))))) {
    return _M0FP210metascreen6triage4text("unsafe_attribution");
  }
  if (_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(p, "line"))) {
    const sections = _M0MP210metascreen6triage4Wire6concat(_M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire5field(record, "abstractSections"), () => _M0FP210metascreen6triage4list([]))), _M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire18assemble__abstract(ports, _M0FP210metascreen6triage4list([_M0FP210metascreen6triage6object([{ _0: "text", _1: _M0MP210metascreen6triage4Wire5field(record, "abstract") }, { _0: "map", _1: _M0FP210metascreen6triage4list([]) }, { _0: "field", _1: _M0FP210metascreen6triage6object([]) }])])), "abstractSections")));
    if (_M0MP210metascreen6triage4Wire3any(sections, (c, _discard_) => _M0MP210metascreen6triage4Wire2lt(_M0MP210metascreen6triage4Wire5field(c, "start"), _M0IP210metascreen6triage4WirePB3Add3add(_M0MP210metascreen6triage4Wire5field(line, "start"), _M0MP210metascreen6triage4Wire5field(s, "length"))) && (_M0MP210metascreen6triage4Wire2gt(_M0MP210metascreen6triage4Wire5field(c, "end"), _M0MP210metascreen6triage4Wire5field(line, "start")) && _M0MP210metascreen6triage4Wire8includes(_M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("Background"), _M0FP210metascreen6triage4text("Conclusion"), _M0FP210metascreen6triage4text("Conclusions")]), _M0MP210metascreen6triage4Wire5field(c, "category"))))) {
      return _M0FP210metascreen6triage4text("background");
    }
    if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^(?:introduction|background|discussion|conclusions?)\\s*[:.]", "i"), s)) {
      return _M0FP210metascreen6triage4text("background");
    }
  }
  if (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "type"), _M0FP210metascreen6triage4text("exclude")) && (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire4item(values, key)) || !_M0MP210metascreen6triage4Wire8includes(_M0FP210metascreen6triage14abstract__norm(_M0MP210metascreen6triage4Wire4item(values, key)), _M0FP210metascreen6triage14abstract__norm(target)))) {
    return _M0FP210metascreen6triage4text("label_scope");
  }
  if (_M0IP210metascreen6triage4WirePB2Eq5equal(key, _M0FP210metascreen6triage4text("synthesis"))) {
    if (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage16abstract__review, focus) || (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage20abstract__enrollment, all) || (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:we (?:reviewed|review) (?:the |our |all )?(?:charts|cases|patients|medical |records|data|institution|database)|medical records|our (?:results|data|cohort)|case notes|patients (?:were treated|underwent|received)|we (?:measured|analysed|analyzed) (?:data|patients))\\b", "i"), all) || (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:we randomi[sz]ed|our trial|were randomi[sz]ed|patients were assigned|review of (?:hospital |medical |patient )?(?:records|charts|cases)|we reviewed (?:\\d+|the charts|medical records))\\b", "i"), all) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:case report|case series|chart review|review of records|registry analysis|retrospective review)\\b", "i"), all))))) {
      return _M0FP210metascreen6triage4text("synthesis_scope");
    }
    if (_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(p, "line")) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:we (?:here |systematically |critically )?(?:review|summari[sz]|present|discuss|conducted|performed|synthesi[sz])|this (?:[\\w-]+ ){0,3}(?:review|article|paper|overview|meta[- ]?analysis)|in (?:the present|this) (?:[\\w-]+ ){0,3}(?:review|article|paper)|the (?:aim|objective|purpose) of (?:this|our|the present)|here,? we|literature (?:was )?(?:searched|reviewed)|systematic review (?:was|of)|(?:trials|studies) were included)\\w*\\b|本(?:文|综述|研究)", "i"), s)) {
      return _M0FP210metascreen6triage4text("synthesis_owner");
    }
    if (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(p, "line")) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:reviews?|meta[- ‐–]?analys\\w+|overview|evidence synthesis)\\b|综述|荟萃|系统评价", "i"), s)) {
      return _M0FP210metascreen6triage4text("synthesis_owner");
    }
    if (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(p, "line")) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:and (?:a |an )?(?:review|meta)|with (?:a |an )?review|trial and|review of a trial|review protocol|interview)\\b", "i"), s)) {
      return _M0FP210metascreen6triage4text("synthesis_owner");
    }
    const v = _M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire4item(values, key), () => _M0FP210metascreen6triage4text(""));
    if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("systematic|系统", "i"), v) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("systematic (?:literature )?review|系统(?:性)?(?:评价|综述)", "i"), s)) {
      return _M0FP210metascreen6triage4text("narrower_rule");
    }
    if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("meta|荟萃", "i"), v) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("meta[- ]?analys|荟萃", "i"), s)) {
      return _M0FP210metascreen6triage4text("narrower_rule");
    }
  } else {
    if (_M0MP210metascreen6triage4Wire5truth(_M0FP210metascreen6triage8has__own(_M0FP210metascreen6triage23abstract__design__tests, key))) {
      if (!_M0MP210metascreen6triage4Wire13pattern__test(_M0MP210metascreen6triage4Wire4item(_M0FP210metascreen6triage23abstract__design__tests, key), focus) || !_M0MP210metascreen6triage4Wire13pattern__test(_M0MP210metascreen6triage4Wire4item(_M0FP210metascreen6triage23abstract__design__tests, key), s)) {
        return _M0FP210metascreen6triage4text("design_anchor");
      }
      if (_M0IP210metascreen6triage4WirePB2Eq5equal(key, _M0FP210metascreen6triage4text("laboratory"))) {
        if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage15abstract__human, all) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:owner|veterinarian|humanized)\\w*\\b", "i"), all)) {
          return _M0FP210metascreen6triage4text("human_overlap");
        }
      } else {
        if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage15abstract__trial, all) || _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:trial|randomly|experimental group)\\b", "i"), all)) {
          return _M0FP210metascreen6triage4text("trial_overlap");
        }
      }
      if (_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(p, "line")) && (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage16abstract__intent, s) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:this was|we |data were|were obtained|were included|was conducted|were conducted|design|case report|chart review|we retrospectively|was performed|cross.sectional study)\\b|本院|我院", "i"), s))) {
        return _M0FP210metascreen6triage4text("study_owner");
      }
      if (_M0IP210metascreen6triage4WirePB2Eq5equal(key, _M0FP210metascreen6triage4text("case")) && !_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(p, "line")) ? _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\bwe (?:report|present|describe) (?:the |a |an )?(?:case|[0-9])|\\bcase report\\b|病例报告|个案报告", "i"), s)) : _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\bcase report\\b|病例报告|个案报告", "i"), s)))) {
        return _M0FP210metascreen6triage4text("study_owner");
      }
      if (_M0IP210metascreen6triage4WirePB2Eq5equal(key, _M0FP210metascreen6triage4text("case")) && _M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:patients|series|groups?|cases|cohort)\\b", "i"), all)) {
        return _M0FP210metascreen6triage4text("mixed_population");
      }
      if (_M0IP210metascreen6triage4WirePB2Eq5equal(key, _M0FP210metascreen6triage4text("observational")) && (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("retrospective|回顾性", "i"), all) && (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "type"), _M0FP210metascreen6triage4text("include")) && !_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire4item(items, _M0IP210metascreen6triage4WirePB3Sub3sub(_M0MP210metascreen6triage4Wire5field(p, "rule"), _M0FP210metascreen6triage3num(1))), "payload"), "reasons"), "retrospective"))))) {
        return _M0FP210metascreen6triage4text("disabled_design");
      }
    } else {
      if (_M0MP210metascreen6triage4Wire8includes(_M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("different_comparison"), _M0FP210metascreen6triage4text("off_topic"), _M0FP210metascreen6triage4text("population_mismatch")]), key)) {
        if (!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(p, "line")) || (!_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage16abstract__intent, s) || !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:patients|participants|subjects|undergoing|treated|randomi[sz]ed|assigned|received|recruited|diagnosed|enrolled|compared|allocated|studied|investigated)\\b|纳入|患者|随机", "i"), s))) {
          return _M0FP210metascreen6triage4text("no_index_evidence");
        }
        if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:coexisting|comorbid\\w*|history of|mixed|combined with|in addition|subset|secondary to|other arm|subsample|risk factor|side effect|complication|adverse|underlying|additional|concomitant)\\b|合并|伴有|亚群", "i"), s)) {
          return _M0FP210metascreen6triage4text("partial_population");
        }
        if (_M0MP210metascreen6triage4Wire2lt(_M0MP210metascreen6triage4Wire5field(_M0FP210metascreen6triage14abstract__norm(target), "length"), _M0FP210metascreen6triage3num(4)) || (_M0MP210metascreen6triage4Wire2lt(_M0MP210metascreen6triage4Wire5field(_M0FP210metascreen6triage14abstract__norm(focus), "length"), _M0FP210metascreen6triage3num(4)) || (_M0MP210metascreen6triage4Wire8includes(_M0FP210metascreen6triage14abstract__norm(all), _M0FP210metascreen6triage14abstract__norm(target)) || _M0MP210metascreen6triage4Wire8includes(_M0FP210metascreen6triage14abstract__norm(_M0MP210metascreen6triage4Wire5field(r, "quote")), _M0FP210metascreen6triage14abstract__norm(focus))))) {
          return _M0FP210metascreen6triage4text("topic_overlap");
        }
        if (_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("^(?:randomi[sz]ed (?:controlled |clinical )?trials?|rcts?|treatment|people|subjects|patients|participants|therapy|adult[s]?|children|interventions?|placebo|controls?)$", "i"), target)) {
          return _M0FP210metascreen6triage4text("generic_target");
        }
        if (_M0IP210metascreen6triage4WirePB2Eq5equal(key, _M0FP210metascreen6triage4text("different_comparison")) && !_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage7pattern("\\b(?:versus|vs\\.?|compared (?:with|to)|(?:assigned|allocated|randomi[sz]ed) (?:to|into).{0,160}\\bor\\b)\\b|随机分为|对照组", "i"), s)) {
          return _M0FP210metascreen6triage4text("open_comparison");
        }
        if (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(r, "type"), _M0FP210metascreen6triage4text("include")) || _M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(r, "field"), _M0FP210metascreen6triage4text("concept"))) {
          return _M0FP210metascreen6triage4text("no_topic_scope");
        }
      } else {
        return _M0FP210metascreen6triage4text("unsupported_contrast");
      }
    }
  }
  return _M0FP210metascreen6triage7missing();
}
function _M0FP210metascreen6triage16unsafe__abstract(record, items) {
  return _M0MP210metascreen6triage4Wire9otherwise(_M0MP210metascreen6triage4Wire9otherwise(_M0MP210metascreen6triage4Wire9otherwise(_M0FP210metascreen6triage4flag(!_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire7present(_M0MP210metascreen6triage4Wire5field(record, "title"), (available_2) => _M0MP210metascreen6triage4Wire4trim(available_2)))), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire2gt(_M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire5field(record, "title"), "length"), _M0FP210metascreen6triage3num(500)))), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire2gt(_M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire5field(record, "abstract"), () => _M0FP210metascreen6triage4text("")), "length"), _M0FP210metascreen6triage3num(12000)))), () => _M0FP210metascreen6triage4flag(_M0MP210metascreen6triage4Wire13pattern__test(_M0FP210metascreen6triage19abstract__injection, _M0MP210metascreen6triage4Wire4join(_M0MP210metascreen6triage4Wire6concat(_M0FP210metascreen6triage4list([_M0MP210metascreen6triage4Wire5field(record, "title"), _M0MP210metascreen6triage4Wire5field(record, "abstract")]), _M0MP210metascreen6triage4Wire8to__list(_M0MP210metascreen6triage4Wire4each(items, (i, _discard_) => _M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire5field(i, "r"), "quote")))), _M0FP210metascreen6triage4text(" ")))));
}
function _M0FP210metascreen6triage24confirm__abstract__proof(record, items, lines, a, p) {
  if (_M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(p, "rule"), _M0MP210metascreen6triage4Wire5field(a, "rule")) || _M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(p, "reason"), _M0MP210metascreen6triage4Wire5field(a, "reason"))) {
    return _M0FP210metascreen6triage6object([{ _0: "validation", _1: _M0FP210metascreen6triage4text("reviewer_disagreement") }, { _0: "fact", _1: _M0FP210metascreen6triage5empty() }]);
  }
  const overlap = (x, y) => {
    const left = _M0FP210metascreen6triage14abstract__norm(x);
    const right = _M0FP210metascreen6triage14abstract__norm(y);
    return _M0MP210metascreen6triage4Wire8includes(left, right) || _M0MP210metascreen6triage4Wire8includes(right, left);
  };
  if (!overlap(_M0MP210metascreen6triage4Wire5field(a, "target"), _M0MP210metascreen6triage4Wire5field(p, "target")) || (!overlap(_M0MP210metascreen6triage4Wire5field(a, "quote"), _M0MP210metascreen6triage4Wire5field(p, "quote")) || _M0IP016_24default__implPB2Eq10not__equalGRP210metascreen6triage4WireE(_M0MP210metascreen6triage4Wire5field(a, "line"), _M0MP210metascreen6triage4Wire5field(p, "line")))) {
    return _M0FP210metascreen6triage6object([{ _0: "validation", _1: _M0FP210metascreen6triage4text("evidence_disagreement") }, { _0: "fact", _1: _M0FP210metascreen6triage5empty() }]);
  }
  const entry_3 = _M0MP210metascreen6triage4Wire4item(items, _M0IP210metascreen6triage4WirePB3Sub3sub(_M0MP210metascreen6triage4Wire5field(p, "rule"), _M0FP210metascreen6triage3num(1)));
  const r = _M0MP210metascreen6triage4Wire5field(entry_3, "r");
  const values = _M0MP210metascreen6triage4Wire5field(entry_3, "values");
  const design = _M0MP210metascreen6triage4Wire5field(p, "reason");
  const proof = _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("title"), _M0MP210metascreen6triage4Wire5field(record, "title"), _M0FP210metascreen6triage3num(0)])]);
  if (_M0MP210metascreen6triage4Wire5truth(_M0MP210metascreen6triage4Wire5field(p, "line"))) {
    _M0MP210metascreen6triage4Wire6append(proof, _M0FP210metascreen6triage4list([_M0FP210metascreen6triage4text("abstract"), _M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire4item(lines, _M0MP210metascreen6triage4Wire5field(p, "line")), "text"), _M0MP210metascreen6triage4Wire5field(_M0MP210metascreen6triage4Wire4item(lines, _M0MP210metascreen6triage4Wire5field(p, "line")), "start")]));
  }
  const fact = _M0FP210metascreen6triage6object([{ _0: "id", _1: _M0MP210metascreen6triage4Wire5field(r, "id") }, { _0: "field", _1: _M0MP210metascreen6triage4Wire5field(r, "field") }, { _0: "design", _1: design }, { _0: "proof", _1: proof }, { _0: "status", _1: _M0FP210metascreen6triage4text("reported") }, { _0: "value", _1: _M0MP210metascreen6triage4Wire8fallback(_M0MP210metascreen6triage4Wire4item(values, design), () => design) }]);
  if (_M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "type"), _M0FP210metascreen6triage4text("include")) && _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "field"), _M0FP210metascreen6triage4text("concept"))) {
    _M0MP210metascreen6triage4Wire6assign(fact, _M0FP210metascreen6triage4text("status"), _M0FP210metascreen6triage4text("negated"));
    _M0MP210metascreen6triage4Wire6assign(fact, _M0FP210metascreen6triage4text("value"), _M0IP210metascreen6triage4WirePB2Eq5equal(_M0MP210metascreen6triage4Wire5field(r, "op"), _M0FP210metascreen6triage4text("exists")) ? _M0FP210metascreen6triage5empty() : _M0MP210metascreen6triage4Wire5field(r, "value"));
  }
  return _M0FP210metascreen6triage6object([{ _0: "validation", _1: _M0FP210metascreen6triage4text("verified") }, { _0: "fact", _1: fact }]);
}
export { _M0FP210metascreen6triage16condition__proof as conditionProof, _M0FP210metascreen6triage14initial__proof as initialProof, _M0FP210metascreen6triage13design__proof as designProof, _M0FP210metascreen6triage17comparison__proof as comparisonProof, _M0FP210metascreen6triage12study__proof as studyProof, _M0FP210metascreen6triage16synthesis__proof as synthesisProof, _M0FP210metascreen6triage13direct__proof as directProof, _M0FP210metascreen6triage23verify__proposed__topic as verifyProposedTopic, _M0FP210metascreen6triage15trial__evidence as trialEvidence, _M0FP210metascreen6triage13trial__clause as trialClause, _M0FP210metascreen6triage11trial__rule as trialRule, _M0FP210metascreen6triage13role__enabled as roleEnabled, _M0FP210metascreen6triage18get__triage__scope as get_triageScope, _M0FP210metascreen6triage16get__role__scope as get_roleScope, _M0FP210metascreen6triage15exclusion__kind as exclusionKind, _M0FP210metascreen6triage22independent__exclusion as independentExclusion, _M0FP210metascreen6triage15initial__labels as initialLabels, _M0FP210metascreen6triage14label__options as labelOptions, _M0FP210metascreen6triage12design__code as designCode, _M0FP210metascreen6triage16criterion__label as criterionLabel, _M0FP210metascreen6triage15exclusion__tags as exclusionTags, _M0FP210metascreen6triage19get__reason__labels as get_reasonLabels, _M0FP210metascreen6triage19get__detail__labels as get_detailLabels, _M0FP210metascreen6triage16comparison__list as comparisonList, _M0FP210metascreen6triage20is__comparison__rule as isComparisonRule, _M0FP210metascreen6triage18population__design as populationDesign, _M0FP210metascreen6triage15procedure__rule as procedureRule, _M0FP210metascreen6triage18get__observational as get_observational, _M0FP210metascreen6triage12get__surgery as get_surgery, _M0FP210metascreen6triage13review__queue as reviewQueue, _M0FP210metascreen6triage20get__eligibleoutcome as eligibleOutcome, _M0FP210metascreen6triage12get__warning as warning, _M0FP210metascreen6triage13get__borrowed as borrowed, _M0FP210metascreen6triage12observations as observations, _M0FP210metascreen6triage11same__scope as sameScope, _M0FP210metascreen6triage14verify__domain as verifyDomain, _M0FP210metascreen6triage16cohort__evidence as cohortEvidence, _M0FP210metascreen6triage19contextual__witness as contextualWitness, _M0FP210metascreen6triage15exclusion__veto as exclusionVeto, _M0FP210metascreen6triage14priority__plan as priorityPlan, _M0FP210metascreen6triage13local__labels as localLabels, _M0FP210metascreen6triage17priority__witness as priorityWitness, _M0FP210metascreen6triage14compile__gates as compileGates, _M0FP210metascreen6triage17enrollment__proof as enrollmentProof, _M0FP210metascreen6triage16declared__design as declaredDesign, _M0FP210metascreen6triage16trial__paragraph as trialParagraph, _M0FP210metascreen6triage8question as question, _M0FP210metascreen6triage8annotate as annotate, _M0FP210metascreen6triage8tag__for as tagFor, _M0FP210metascreen6triage11tree__error as treeError, _M0FP210metascreen6triage10auto__tree as autoTree, _M0FP210metascreen6triage14directed__list as directedList, _M0FP210metascreen6triage9direction as direction, _M0FP210metascreen6triage17structured__draft as structuredDraft, _M0FP210metascreen6triage5draft as draft, _M0FP210metascreen6triage9reconcile as reconcile, _M0FP210metascreen6triage16answer__decision as answerDecision, _M0FP210metascreen6triage16question__review as questionReview, _M0FP210metascreen6triage13review__draft as reviewDraft, _M0FP210metascreen6triage22recover__legacy__draft as recoverLegacyDraft, _M0FP210metascreen6triage21get__legacy__conflict as get_legacyConflict, _M0FP210metascreen6triage20get__legacy__choices as get_legacyChoices, _M0FP210metascreen6triage13get__grouping as get_grouping, _M0FP210metascreen6triage22get__grouping__choices as get_groupingChoices, _M0FP210metascreen6triage15parse__original as parseOriginal, _M0FP210metascreen6triage12reply__issue as replyIssue, _M0FP210metascreen6triage14decode__labels as decodeLabels, _M0FP210metascreen6triage12assess__read as assessRead, _M0FP210metascreen6triage22check__abstract__proof as checkAbstractProof, _M0FP210metascreen6triage16unsafe__abstract as unsafeAbstract, _M0FP210metascreen6triage24confirm__abstract__proof as confirmAbstractProof }
//# sourceMappingURL=triage.js.map
