// Values crossing the Node boundary include RegExp match arrays, Sets, Maps and
// references to the same sentence. JSON conversion would lose identity, optional
// fields and UTF-16 match offsets. Only host primitives belong in this file.

///|
#external
pub type Wire

///|
extern "js" fn text(value : String) -> Wire =
  #| x=>x

///|
extern "js" fn num(value : Int32) -> Wire =
  #| x=>x

///|
extern "js" fn flag(value : Bool) -> Wire =
  #| x=>x

///|
extern "js" fn missing() -> Wire =
  #| ()=>undefined

///|
extern "js" fn empty() -> Wire =
  #| ()=>null

///|
extern "js" fn pattern(source : String, flags : String) -> Wire =
  #| (s,f)=>new RegExp(s,f)

///|
extern "js" fn compile_pattern(source : Wire, flags : Wire) -> Wire =
  #| (s,f)=>new RegExp(s,f)

///|
extern "js" fn Wire::pattern_test(self : Wire, value : Wire) -> Bool =
  #| (r,s)=>r.test(s)

///|
extern "js" fn Wire::field(self : Wire, key : String) -> Wire =
  #| (x,k)=>x[k]

///|
extern "js" fn Wire::item(self : Wire, key : Wire) -> Wire =
  #| (x,k)=>x[k]

///|
extern "js" fn Wire::at_index(self : Wire, key : Int32) -> Wire =
  #| (x,k)=>x[k]

///|
extern "js" fn Wire::assign(self : Wire, key : Wire, value : Wire) -> Unit =
  #| (x,k,v)=>{x[k]=v}

///|
extern "js" fn Wire::truth(self : Wire) -> Bool =
  #| x=>!!x

///|
extern "js" fn Wire::absent(self : Wire) -> Bool =
  #| x=>x==null

///|
extern "js" fn Wire::undefined_value(self : Wire) -> Bool =
  #| x=>x===undefined

///|
extern "js" fn Wire::same(self : Wire, other : Wire) -> Bool =
  #| (x,y)=>x===y

///|
extern "js" fn Wire::as_number(self : Wire) -> Wire =
  #| x=>+x

///|
extern "js" fn Wire::plus(self : Wire, v : Wire) -> Wire =
  #| (x,y)=>x+y

///|
extern "js" fn Wire::minus(self : Wire, v : Wire) -> Wire =
  #| (x,y)=>x-y

///|
extern "js" fn Wire::divided_by(self : Wire, v : Wire) -> Wire =
  #| (x,y)=>x/y

///|
extern "js" fn Wire::lt(self : Wire, v : Wire) -> Bool =
  #| (x,y)=>x<y

///|
extern "js" fn Wire::gt(self : Wire, v : Wire) -> Bool =
  #| (x,y)=>x>y

///|
extern "js" fn Wire::lte(self : Wire, v : Wire) -> Bool =
  #| (x,y)=>x<=y

///|
extern "js" fn Wire::gte(self : Wire, v : Wire) -> Bool =
  #| (x,y)=>x>=y

///|
extern "js" fn Wire::items(self : Wire) -> FixedArray[Wire] =
  #| xs=>Array.from(xs)

///|
extern "js" fn list(xs : FixedArray[Wire]) -> Wire =
  #| xs=>xs

///|
extern "js" fn new_object() -> Wire =
  #| ()=>({})

///|
fn object(pairs : FixedArray[(String, Wire)]) -> Wire {
  let obj = new_object()
  for pair in pairs {
    obj.assign(text(pair.0), pair.1)
  }
  obj
}

///|
extern "js" fn Wire::merge(self : Wire, other : Wire) -> Wire =
  #| (a,b)=>({...a,...b})

///|
extern "js" fn Wire::append(self : Wire, value : Wire) -> Wire =
  #| (xs,x)=>xs.push(x)

///|
extern "js" fn Wire::concat(self : Wire, values : Wire) -> Wire =
  #| (x,y)=>x.concat(y)

///|
extern "js" fn Wire::entries(self : Wire) -> Wire =
  #| x=>x.entries()

///|
extern "js" fn Wire::includes(self : Wire, value : Wire) -> Bool =
  #| (s,v)=>s.includes(v)

///|
extern "js" fn Wire::set_item(self : Wire, k : Wire, v : Wire) -> Wire =
  #| (m,k,v)=>m.set(k,v)

///|
extern "js" fn Wire::add_item(self : Wire, v : Wire) -> Wire =
  #| (s,x)=>s.add(x)

///|
extern "js" fn Wire::has(self : Wire, v : Wire) -> Bool =
  #| (s,x)=>s.has(x)

///|
extern "js" fn Wire::lookup(self : Wire, v : Wire) -> Wire =
  #| (s,x)=>s.get(x)

///|
extern "js" fn new_set(xs : Wire) -> Wire =
  #| xs=>new Set(xs)

///|
extern "js" fn new_map() -> Wire =
  #| ()=>new Map()

///|
extern "js" fn keys(obj : Wire) -> Wire =
  #| x=>Object.keys(x)

///|
extern "js" fn entries(obj : Wire) -> Wire =
  #| x=>Object.entries(x)

///|
extern "js" fn from_entries(xs : Wire) -> Wire =
  #| x=>Object.fromEntries(x)

///|
extern "js" fn js_max(xs : Wire) -> Wire =
  #| x=>Math.max(...x)

///|
extern "js" fn js_min(xs : Wire) -> Wire =
  #| x=>Math.min(...x)

///|
extern "js" fn abs(x : Wire) -> Wire =
  #| x=>Math.abs(x)

///|
extern "js" fn safe_integer(x : Wire) -> Bool =
  #| x=>Number.isSafeInteger(x)

///|
extern "js" fn integer(x : Wire) -> Bool =
  #| x=>Number.isInteger(x)

///|
extern "js" fn is_array(x : Wire) -> Bool =
  #| x=>Array.isArray(x)

///|
extern "js" fn Wire::sort_by(self : Wire, cmp : (Wire, Wire) -> Wire) -> Wire =
  #| (xs,cmp)=>xs.sort(cmp)

///|
extern "js" fn Wire::lower(self : Wire) -> Wire =
  #| s=>s.toLowerCase()

///|
extern "js" fn Wire::upper(self : Wire) -> Wire =
  #| s=>s.toUpperCase()

///|
extern "js" fn Wire::trim(self : Wire) -> Wire =
  #| s=>s.trim()

///|
extern "js" fn Wire::trim_start(self : Wire) -> Wire =
  #| s=>s.trimStart()

///|
extern "js" fn Wire::slice(self : Wire, start : Wire, end : Wire) -> Wire =
  #| (s,i,j)=>s.slice(i,j)

///|
extern "js" fn Wire::split(self : Wire, sep : Wire) -> Wire =
  #| (s,k)=>s.split(k)

///|
extern "js" fn Wire::join(self : Wire, sep : Wire) -> Wire =
  #| (xs,k)=>xs.join(k)

///|
extern "js" fn Wire::match_text(self : Wire, re : Wire) -> Wire =
  #| (s,r)=>s.match(r)

///|
extern "js" fn Wire::match_all(self : Wire, re : Wire) -> Wire =
  #| (s,r)=>s.matchAll(r)

///|
extern "js" fn Wire::exec(self : Wire, value : Wire) -> Wire =
  #| (r,s)=>r.exec(s)

///|
extern "js" fn Wire::search(self : Wire, re : Wire) -> Wire =
  #| (s,r)=>s.search(r)

///|
extern "js" fn Wire::replace(
  self : Wire,
  re : Wire,
  replacement : Wire,
) -> Wire =
  #| (s,r,v)=>s.replace(r,v)

///|
extern "js" fn Wire::rewrite(
  self : Wire,
  re : Wire,
  replacement : (Wire, Wire) -> Wire,
) -> Wire =
  #| (s,r,f)=>s.replace(r,f)

///|
extern "js" fn Wire::index_of(self : Wire, value : Wire) -> Wire =
  #| (s,x)=>s.indexOf(x)

///|
extern "js" fn Wire::at(self : Wire, index : Wire) -> Wire =
  #| (s,i)=>s.at(i)

///|
extern "js" fn Wire::ends_with(self : Wire, value : Wire) -> Bool =
  #| (s,x)=>s.endsWith(x)

///|
extern "js" fn Wire::starts_with(self : Wire, value : Wire) -> Bool =
  #| (s,x)=>s.startsWith(x)

///|
impl Eq for Wire with fn equal(self, other) {
  self.same(other)
}

///|
impl Add for Wire with fn add(self, other) {
  self.plus(other)
}

///|
impl Sub for Wire with fn sub(self, other) {
  self.minus(other)
}

///|
fn Wire::fallback(self : Wire, alternative : () -> Wire) -> Wire {
  if self.absent() {
    alternative()
  } else {
    self
  }
}

///|
fn Wire::otherwise(self : Wire, alternative : () -> Wire) -> Wire {
  if self.truth() {
    self
  } else {
    alternative()
  }
}

///|
fn Wire::and_then(self : Wire, next : () -> Wire) -> Wire {
  if self.truth() {
    next()
  } else {
    self
  }
}

///|
fn Wire::to_list(self : Wire) -> Wire {
  list(self.items())
}

///|
fn Wire::each(self : Wire, f : (Wire, Wire) -> Wire) -> Wire {
  let xs = self.items()
  list(FixedArray::makei(xs.length(), fn(i) { f(xs[i], num(i)) }))
}

///|
fn Wire::select(self : Wire, f : (Wire, Wire) -> Bool) -> Wire {
  let result = list([])
  for i, x in self.items() {
    if f(x, num(i)) {
      ignore(result.append(x))
    }
  }
  result
}

///|
fn Wire::expand(self : Wire, f : (Wire, Wire) -> Wire) -> Wire {
  let result = list([])
  for i, x in self.items() {
    let y = f(x, num(i))
    if is_array(y) {
      for item in y.items() {
        ignore(result.append(item))
      }
    } else {
      ignore(result.append(y))
    }
  }
  result
}

///|
fn Wire::any(self : Wire, f : (Wire, Wire) -> Bool) -> Bool {
  for i, x in self.items() {
    if f(x, num(i)) {
      return true
    }
  }
  false
}

///|
fn Wire::all(self : Wire, f : (Wire, Wire) -> Bool) -> Bool {
  for i, x in self.items() {
    if !f(x, num(i)) {
      return false
    }
  }
  true
}

///|
fn Wire::find(self : Wire, f : (Wire, Wire) -> Bool) -> Wire {
  for i, x in self.items() {
    if f(x, num(i)) {
      return x
    }
  }
  missing()
}

///|
fn Wire::position(self : Wire, f : (Wire, Wire) -> Bool) -> Wire {
  for i, x in self.items() {
    if f(x, num(i)) {
      return num(i)
    }
  }
  num(-1)
}

///|
fn Wire::fold(self : Wire, f : (Wire, Wire) -> Wire, initial : Wire) -> Wire {
  let mut acc = initial
  for x in self.items() {
    acc = f(acc, x)
  }
  acc
}

///|
fn Wire::default_to(self : Wire, default_value : Wire) -> Wire {
  if self.undefined_value() {
    default_value
  } else {
    self
  }
}

///|
fn Wire::present(self : Wire, f : (Wire) -> Wire) -> Wire {
  if self.absent() {
    missing()
  } else {
    f(self)
  }
}

// Host services maintain the original document coordinates and locked project schema.

///|
extern "js" fn Wire::sentences(self : Wire, x : Wire) -> Wire =
  #| (host,x,y)=>host.sentences(x)

///|
extern "js" fn Wire::assemble_abstract(self : Wire, x : Wire) -> Wire =
  #| (host,x,y)=>host.assembleAbstract(x)

///|
extern "js" fn Wire::is_comparison_rule(self : Wire, x : Wire) -> Wire =
  #| (host,x,y)=>host.isComparisonRule(x)

///|
extern "js" fn Wire::exclusion_kind(self : Wire, x : Wire) -> Wire =
  #| (host,x,y)=>host.exclusionKind(x)

///|
extern "js" fn Wire::independent_exclusion(self : Wire, x : Wire) -> Wire =
  #| (host,x,y)=>host.independentExclusion(x)

///|
extern "js" fn Wire::population_design(self : Wire, x : Wire) -> Wire =
  #| (host,x,y)=>host.populationDesign(x)

///|
extern "js" fn Wire::procedure_rule(self : Wire, x : Wire) -> Wire =
  #| (host,x,y)=>host.procedureRule(x)

///|
extern "js" fn Wire::initial_panel(self : Wire, x : Wire) -> Wire =
  #| (host,x,y)=>host.initialPanel(x)

///|
extern "js" fn Wire::source_lines(self : Wire, x : Wire) -> Wire =
  #| (host,x,y)=>host.sourceLines(x)

///|
extern "js" fn Wire::role_enabled(self : Wire, x : Wire, y : Wire) -> Wire =
  #| (host,x,y)=>host.roleEnabled(x,y)
