// Document objects are also used by the editor. Preserve JS identity, absent
// properties, insertion order, Unicode normalization and the original ID service.

///|
extern "js" fn apply_fields(a : Wire, b : Wire) -> Wire =
  #| (a,b) => Object.assign(a,b)

///|
extern "js" fn index_map(pairs : Wire) -> Wire =
  #| (pairs) => new Map(pairs)

///|
extern "js" fn stringify(arg : Wire) -> Wire =
  #| (value) => JSON.stringify(value)

///|
extern "js" fn freeze(arg : Wire) -> Wire =
  #| (value) => Object.freeze(value)

///|
extern "js" fn has_own(obj : Wire, key : Wire) -> Wire =
  #| (obj,key) => Object.hasOwn(obj,key)

///|
extern "js" fn doc_structured_clone(arg : Wire) -> Wire =
  #| (value) => structuredClone(value)

///|
extern "js" fn doc_string(arg : Wire) -> Wire =
  #| (value) => String(value)

///|
extern "js" fn doc_remove_key(obj : Wire, key : Wire) -> Wire =
  #| (obj,key) => delete obj[key]

///|
extern "js" fn doc_without_flag(arg : Wire) -> Wire =
  #| (value) => (({ambiguityFlags,...rest})=>rest)(value)

///|
extern "js" fn reject_input(message : Wire) -> Unit =
  #| (message) => {throw Error(message)}

///|
extern "js" fn Wire::invoke_if_set(self : Wire, x : Wire) -> Wire =
  #| (fn,x) => fn===undefined?false:fn(x)

///|
extern "js" fn Wire::kind(self : Wire) -> Wire =
  #| (value) => typeof value

///|
extern "js" fn Wire::splice(self : Wire, offset : Wire, size : Wire) -> Wire =
  #| (a,offset,size) => a.splice(offset,size)

///|
extern "js" fn Wire::values(self : Wire) -> Wire =
  #| (items) => items.values()

///|
extern "js" fn Wire::flat(self : Wire) -> Wire =
  #| (xs) => xs.flat()

///|
extern "js" fn Wire::normalize(self : Wire, form : Wire) -> Wire =
  #| (value,form) => value.normalize(form)

///|
extern "js" fn Wire::last_index_of(self : Wire, token : Wire) -> Wire =
  #| (str,token) => str.lastIndexOf(token)

///|
extern "js" fn Wire::replace_all(
  self : Wire,
  target : Wire,
  replacement : Wire,
) -> Wire =
  #| (str,target,replacement) => str.replaceAll(target,replacement)

///|
extern "js" fn Wire::append_many(self : Wire, items : Wire) -> Wire =
  #| (arr,items) => arr.push(...items)

///|
extern "js" fn Wire::digest(self : Wire, arg : Wire) -> Wire =
  #| (services,value) => services.digest(value)

///|
extern "js" fn Wire::valid_rule(self : Wire, arg : Wire) -> Wire =
  #| (services,value) => services.validRule(value)

///|
extern "js" fn Wire::valid_ir(self : Wire, arg : Wire) -> Wire =
  #| (services,value) => services.validIR(value)

///|
extern "js" fn Wire::delete(self : Wire, key : Wire) -> Wire =
  #| (m,k)=>m.delete(k)
