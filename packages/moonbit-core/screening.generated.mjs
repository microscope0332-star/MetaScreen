var $reinterpret_view = new DataView(new ArrayBuffer(8));
function $i64_reinterpret_f64(a) {
  $reinterpret_view.setBigUint64(0, BigInt.asUintN(64, a), false);
  return $reinterpret_view.getFloat64(0, false);
}
function _M0TPC28internal7strconv9FloatInfo(param0, param1, param2) {
  this.mantissa_bits = param0;
  this.exponent_bits = param1;
  this.bias = param2;
}
function _M0DTPC14json4Json4Null() {}
_M0DTPC14json4Json4Null.prototype.$tag = 0;
var _M0DTPC14json4Json4Null__ = new _M0DTPC14json4Json4Null();
function _M0DTPC14json4Json4True() {}
_M0DTPC14json4Json4True.prototype.$tag = 1;
var _M0DTPC14json4Json4True__ = new _M0DTPC14json4Json4True();
function _M0DTPC14json4Json5False() {}
_M0DTPC14json4Json5False.prototype.$tag = 2;
var _M0DTPC14json4Json5False__ = new _M0DTPC14json4Json5False();
function _M0DTPC14json4Json6Number(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json4Json6Number.prototype.$tag = 3;
function _M0DTPC14json4Json6String(param0) {
  this._0 = param0;
}
_M0DTPC14json4Json6String.prototype.$tag = 4;
function _M0DTPC14json4Json5Array(param0) {
  this._0 = param0;
}
_M0DTPC14json4Json5Array.prototype.$tag = 5;
function _M0DTPC14json4Json6Object(param0) {
  this._0 = param0;
}
_M0DTPC14json4Json6Object.prototype.$tag = 6;
function _M0TPB5ArrayGUsRP221microscope0332_2dstar10metascreen11StudyDesignEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPC16string10StringView(param0, param1, param2) {
  this.str = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP221microscope0332_2dstar10metascreen15ValidationError(param0, param1) {
  this.code = param0;
  this.path = param1;
}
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
function $compare_int(a, b) {
  return (a >= b) - (a <= b);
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
function _M0TPB6Hasher(param0) {
  this.acc = param0;
}
var _M0FPB19int__to__string__js = (x, radix) => {
  return x.toString(radix);
};
function _M0TPB4IterGUsRP221microscope0332_2dstar10metascreen5ScopeEE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function _M0TPB4IterGcE(param0, param1) {
  this.f = param0;
  this.size_hint = param1;
}
function $make_array_len_and_init(a, b) {
  const arr = new Array(a);
  arr.fill(b);
  return arr;
}
function _M0TPB9ArrayViewGkE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function $makebytes(a, b) {
  const arr = new Uint8Array(a);
  if (b !== 0) {
    arr.fill(b);
  }
  return arr;
}
var _M0FPB13js__index__of = (s, start, end, p) => {
  if (end - start < p.length) return -1;
  if (end === s.length) return s.indexOf(p, start);
  const i = s.substring(start, end).indexOf(p);
  return i < 0 ? i : start + i;
};
var _M0FPB13js__substring = (s, start, end) => start === 0 && end === s.length ? s : s.substring(start, end);
var _M0FPB22js__code__unit__string = (c) => String.fromCharCode(c);
function _M0TPB5ArrayGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGiE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB8MutLocalGiE(param0) {
  this.val = param0;
}
function _M0TPB9ArrayViewGRPC14json4JsonE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGRPC14json4JsonE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB3MapGssE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB3MapGsiE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB3MapGibE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB3MapGsbE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB3MapGUccEiE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB3MapGUiiEbE(param0, param1, param2, param3, param4, param5, param6) {
  this.entries = param0;
  this.size = param1;
  this.capacity = param2;
  this.capacity_mask = param3;
  this.grow_at = param4;
  this.head = param5;
  this.tail = param6;
}
function _M0TPB5EntryGsiE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGssE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsRPC14json4JsonE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGUsRP221microscope0332_2dstar10metascreen5ScopeERPB5ArrayGRP221microscope0332_2dstar10metascreen14LiteratureFactEE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsRPB5ArrayGiEE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGibE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsbE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGUccEiE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGUiiEbE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsRPB5ArrayGRP221microscope0332_2dstar10metascreen14LiteratureFactEE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsRP221microscope0332_2dstar10metascreen12EvidenceSpanE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsRP221microscope0332_2dstar10metascreen15AtomicCriterionE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsRP221microscope0332_2dstar10metascreen5ScopeE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGUsiERPB5ArrayGiEE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB5EntryGsRP221microscope0332_2dstar10metascreen3TagE(param0, param1, param2, param3, param4, param5) {
  this.prev = param0;
  this.next = param1;
  this.psl = param2;
  this.hash = param3;
  this.key = param4;
  this.value = param5;
}
function _M0TPB8MutLocalGORPB5EntryGssEE(param0) {
  this.val = param0;
}
function _M0TPB8MutLocalGORPB5EntryGibEE(param0) {
  this.val = param0;
}
function _M0TPB8MutLocalGORPB5EntryGsbEE(param0) {
  this.val = param0;
}
function _M0TPB8MutLocalGORPB5EntryGUccEiEE(param0) {
  this.val = param0;
}
function _M0TPB12MutArrayViewGUisEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB12MutArrayViewGiE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGRPB5ArrayGiEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC16result6ResultGuRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC15error5Error59microscope0332_2dstar_2fmetascreen_2eCompileError_2eInvalid(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error59microscope0332_2dstar_2fmetascreen_2eCompileError_2eInvalid.prototype.$tag = 8;
function _M0DTPC15error5Error61moonbitlang_2fcore_2fjson_2eJsonDecodeError_2eJsonDecodeError(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error61moonbitlang_2fcore_2fjson_2eJsonDecodeError_2eJsonDecodeError.prototype.$tag = 7;
function _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar.prototype.$tag = 6;
function _M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof() {}
_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof.prototype.$tag = 5;
var _M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__ = new _M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof();
function _M0DTPC15error5Error54moonbitlang_2fcore_2fjson_2eParseError_2eInvalidNumber(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error54moonbitlang_2fcore_2fjson_2eParseError_2eInvalidNumber.prototype.$tag = 4;
function _M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eInvalidIdentEscape(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eInvalidIdentEscape.prototype.$tag = 3;
function _M0DTPC15error5Error53moonbitlang_2fcore_2fjson_2eParseError_2eDuplicateKey(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC15error5Error53moonbitlang_2fcore_2fjson_2eParseError_2eDuplicateKey.prototype.$tag = 2;
function _M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eDepthLimitExceeded() {}
_M0DTPC15error5Error59moonbitlang_2fcore_2fjson_2eParseError_2eDepthLimitExceeded.prototype.$tag = 1;
function _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(param0) {
  this._0 = param0;
}
_M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGdRPB7FailureE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPB7FailureE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGdRPB7FailureE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPB7FailureE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0TPC28internal7strconv6Number(param0, param1, param2, param3) {
  this.exponent = param0;
  this.mantissa = param1;
  this.negative = param2;
  this.many_digits = param3;
}
function _M0DTPC16result6ResultGdRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGdRPC15error5ErrorE2Ok.prototype.$tag = 1;
function $i64_clz(a) {
  a = BigInt.asUintN(64, a);
  if (a === 0n) return 64;
  const hi = Number(a >> 32n);
  if (hi !== 0) {
    return Math.clz32(hi);
  }
  return 32 + Math.clz32(Number(a & 0xffffffffn));
}
function _M0TPC28internal7strconv12EiselProduct(param0, param1) {
  this.lo = param0;
  this.hi = param1;
}
function _M0TPC28internal7strconv7Decimal(param0, param1, param2, param3, param4, param5) {
  this.digits = param0;
  this.digits_num = param1;
  this.decimal_point = param2;
  this.negative = param3;
  this.truncated = param4;
  this.overflowed = param5;
}
function _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE2Ok.prototype.$tag = 1;
function $f64_convert_i64_u(a) {
  return Number(a);
}
function _M0DTPC16option6OptionGdE4None() {}
_M0DTPC16option6OptionGdE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGdE4None__ = new _M0DTPC16option6OptionGdE4None();
function _M0DTPC16option6OptionGdE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGdE4Some.prototype.$tag = 1;
function _M0TPC14json8Position(param0, param1) {
  this.line = param0;
  this.column = param1;
}
function _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGcRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGcRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGiRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC14json13DecodeContext4Root() {}
_M0DTPC14json13DecodeContext4Root.prototype.$tag = 0;
var _M0DTPC14json13DecodeContext4Root__ = new _M0DTPC14json13DecodeContext4Root();
function _M0DTPC14json13DecodeContext3Key(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json13DecodeContext3Key.prototype.$tag = 1;
function _M0DTPC14json13DecodeContext5Index(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json13DecodeContext5Index.prototype.$tag = 2;
function _M0DTPC16result6ResultGRPB3MapGsRP221microscope0332_2dstar10metascreen5ScopeERPC14json15JsonDecodeErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB3MapGsRP221microscope0332_2dstar10metascreen5ScopeERPC14json15JsonDecodeErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPB3MapGsRP221microscope0332_2dstar10metascreen5ScopeERPC14json15JsonDecodeErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB3MapGsRP221microscope0332_2dstar10metascreen5ScopeERPC14json15JsonDecodeErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGiRPC14json15JsonDecodeErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRPC14json15JsonDecodeErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGiRPC14json15JsonDecodeErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGiRPC14json15JsonDecodeErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGuRPC14json15JsonDecodeErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPC14json15JsonDecodeErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRPC14json15JsonDecodeErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRPC14json15JsonDecodeErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGbRPC14json15JsonDecodeErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGbRPC14json15JsonDecodeErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGbRPC14json15JsonDecodeErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGbRPC14json15JsonDecodeErrorE2Ok.prototype.$tag = 1;
function _M0TPB9ArrayViewGUsRPC14json4JsonEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function $f64_convert_i64(a) {
  return Number(BigInt.asIntN(64, a));
}
function _M0TPC14json11LexedNumber(param0, param1) {
  this.repr = param0;
  this.value = param1;
}
function _M0TPC14json14JsonNumberScan(param0, param1, param2, param3, param4) {
  this.negative = param0;
  this.is_integer = param1;
  this.mantissa = param2;
  this.exponent = param3;
  this.many_digits = param4;
}
function _M0TPC14json12ParseContext(param0, param1, param2, param3, param4) {
  this.offset = param0;
  this.input = param1;
  this.end_offset = param2;
  this.reject_duplicate_keys = param3;
  this.preserve_number_repr = param4;
}
function _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok.prototype.$tag = 1;
function _M0DTPC14json11ParserStack9Outermost() {}
_M0DTPC14json11ParserStack9Outermost.prototype.$tag = 0;
var _M0DTPC14json11ParserStack9Outermost__ = new _M0DTPC14json11ParserStack9Outermost();
function _M0DTPC14json11ParserStack11InsideArray(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json11ParserStack11InsideArray.prototype.$tag = 1;
function _M0DTPC14json11ParserStack12InsideObject(param0, param1, param2) {
  this._0 = param0;
  this._1 = param1;
  this._2 = param2;
}
_M0DTPC14json11ParserStack12InsideObject.prototype.$tag = 2;
function _M0TPB5ArrayGsE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRPC14json10WriteFrameE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC14json10WriteFrame5Array(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json10WriteFrame5Array.prototype.$tag = 0;
function _M0DTPC14json10WriteFrame6Object(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTPC14json10WriteFrame6Object.prototype.$tag = 1;
function _M0DTPC16result6ResultGsRPC14json15JsonDecodeErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGsRPC14json15JsonDecodeErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGsRPC14json15JsonDecodeErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGsRPC14json15JsonDecodeErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRPB5ArrayGRP221microscope0332_2dstar10metascreen12EvidenceSpanERPC14json15JsonDecodeErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRP221microscope0332_2dstar10metascreen12EvidenceSpanERPC14json15JsonDecodeErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPB5ArrayGRP221microscope0332_2dstar10metascreen12EvidenceSpanERPC14json15JsonDecodeErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRP221microscope0332_2dstar10metascreen12EvidenceSpanERPC14json15JsonDecodeErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRPB5ArrayGRP221microscope0332_2dstar10metascreen3TagERPC14json15JsonDecodeErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRP221microscope0332_2dstar10metascreen3TagERPC14json15JsonDecodeErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPB5ArrayGRP221microscope0332_2dstar10metascreen3TagERPC14json15JsonDecodeErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRP221microscope0332_2dstar10metascreen3TagERPC14json15JsonDecodeErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRPB5ArrayGiERPC14json15JsonDecodeErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGiERPC14json15JsonDecodeErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPB5ArrayGiERPC14json15JsonDecodeErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGiERPC14json15JsonDecodeErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRPB5ArrayGRPC14json4JsonERPC14json15JsonDecodeErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRPC14json4JsonERPC14json15JsonDecodeErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPB5ArrayGRPC14json4JsonERPC14json15JsonDecodeErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRPC14json4JsonERPC14json15JsonDecodeErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRPB5ArrayGsERPC14json15JsonDecodeErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGsERPC14json15JsonDecodeErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPB5ArrayGsERPC14json15JsonDecodeErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGsERPC14json15JsonDecodeErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRPB5ArrayGRPB5ArrayGRPB5ArrayGiEEERPC14json15JsonDecodeErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRPB5ArrayGRPB5ArrayGiEEERPC14json15JsonDecodeErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPB5ArrayGRPB5ArrayGRPB5ArrayGiEEERPC14json15JsonDecodeErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRPB5ArrayGRPB5ArrayGiEEERPC14json15JsonDecodeErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRPB5ArrayGRP221microscope0332_2dstar10metascreen8WireFactERPC14json15JsonDecodeErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRP221microscope0332_2dstar10metascreen8WireFactERPC14json15JsonDecodeErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPB5ArrayGRP221microscope0332_2dstar10metascreen8WireFactERPC14json15JsonDecodeErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRP221microscope0332_2dstar10metascreen8WireFactERPC14json15JsonDecodeErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRPB5ArrayGRPB5ArrayGiEERPC14json15JsonDecodeErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRPB5ArrayGiEERPC14json15JsonDecodeErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPB5ArrayGRPB5ArrayGiEERPC14json15JsonDecodeErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB5ArrayGRPB5ArrayGiEERPC14json15JsonDecodeErrorE2Ok.prototype.$tag = 1;
function _M0TPB9ArrayViewGUsRP221microscope0332_2dstar10metascreen5ScopeEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB9ArrayViewGUssEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0DTPC16result6ResultGRPB3MapGssERPC14json15JsonDecodeErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB3MapGssERPC14json15JsonDecodeErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPB3MapGssERPC14json15JsonDecodeErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPB3MapGssERPC14json15JsonDecodeErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRPC14json4JsonRPC14json15JsonDecodeErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC14json4JsonRPC14json15JsonDecodeErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC14json4JsonRPC14json15JsonDecodeErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC14json4JsonRPC14json15JsonDecodeErrorE2Ok.prototype.$tag = 1;
function _M0TPC13ref3RefGiE(param0) {
  this.val = param0;
}
function _M0TPB8MutLocalGORPB3MapGssEE(param0) {
  this.val = param0;
}
function _M0TPB8MutLocalGORPB5ArrayGsEE(param0) {
  this.val = param0;
}
function _M0TPB8MutLocalGOsE(param0) {
  this.val = param0;
}
function _M0TPB8MutLocalGOObE(param0) {
  this.val = param0;
}
function _M0DTPC16option6OptionGObE4None() {}
_M0DTPC16option6OptionGObE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGObE4None__ = new _M0DTPC16option6OptionGObE4None();
function _M0DTPC16option6OptionGObE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGObE4Some.prototype.$tag = 1;
function _M0TPB8MutLocalGORPB5ArrayGRP221microscope0332_2dstar10metascreen12EvidenceSpanEE(param0) {
  this.val = param0;
}
function _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen11HybridInputRPC14json15JsonDecodeErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen11HybridInputRPC14json15JsonDecodeErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen11HybridInputRPC14json15JsonDecodeErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen11HybridInputRPC14json15JsonDecodeErrorE2Ok.prototype.$tag = 1;
function _M0TP221microscope0332_2dstar10metascreen11HybridInput(param0, param1, param2, param3, param4) {
  this.recordId = param0;
  this.sources = param1;
  this.evidence = param2;
  this.reviews = param3;
  this.initial = param4;
}
function _M0TPB8MutLocalGOiE(param0) {
  this.val = param0;
}
function _M0TPB8MutLocalGORP221microscope0332_2dstar10metascreen14DecisionCountsE(param0) {
  this.val = param0;
}
function _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen13WorkloadInputRPC14json15JsonDecodeErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen13WorkloadInputRPC14json15JsonDecodeErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen13WorkloadInputRPC14json15JsonDecodeErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen13WorkloadInputRPC14json15JsonDecodeErrorE2Ok.prototype.$tag = 1;
function _M0TP221microscope0332_2dstar10metascreen13WorkloadInput(param0, param1, param2, param3) {
  this.total = param0;
  this.failed = param1;
  this.decisions = param2;
  this.live = param3;
}
function _M0TPB8MutLocalGOORP221microscope0332_2dstar10metascreen11HybridInputE(param0) {
  this.val = param0;
}
function _M0DTPC16option6OptionGORP221microscope0332_2dstar10metascreen11HybridInputE4None() {}
_M0DTPC16option6OptionGORP221microscope0332_2dstar10metascreen11HybridInputE4None.prototype.$tag = 0;
var _M0DTPC16option6OptionGORP221microscope0332_2dstar10metascreen11HybridInputE4None__ = new _M0DTPC16option6OptionGORP221microscope0332_2dstar10metascreen11HybridInputE4None();
function _M0DTPC16option6OptionGORP221microscope0332_2dstar10metascreen11HybridInputE4Some(param0) {
  this._0 = param0;
}
_M0DTPC16option6OptionGORP221microscope0332_2dstar10metascreen11HybridInputE4Some.prototype.$tag = 1;
function _M0TPB8MutLocalGORPB5ArrayGRP221microscope0332_2dstar10metascreen8WireFactEE(param0) {
  this.val = param0;
}
function _M0TPB8MutLocalGObE(param0) {
  this.val = param0;
}
function _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen17EvaluationRequestRPC14json15JsonDecodeErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen17EvaluationRequestRPC14json15JsonDecodeErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen17EvaluationRequestRPC14json15JsonDecodeErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen17EvaluationRequestRPC14json15JsonDecodeErrorE2Ok.prototype.$tag = 1;
function _M0TP221microscope0332_2dstar10metascreen17EvaluationRequest(param0, param1, param2, param3) {
  this.facts = param0;
  this.stage = param1;
  this.evidenceInvalid = param2;
  this.hybrid = param3;
}
function _M0TPB8MutLocalGORPC14json4JsonE(param0) {
  this.val = param0;
}
function _M0TPB8MutLocalGORPB5ArrayGRP221microscope0332_2dstar10metascreen3TagEE(param0) {
  this.val = param0;
}
function _M0TPB8MutLocalGORPB5ArrayGRPC14json4JsonEE(param0) {
  this.val = param0;
}
function _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen10CriteriaIRRPC14json15JsonDecodeErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen10CriteriaIRRPC14json15JsonDecodeErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen10CriteriaIRRPC14json15JsonDecodeErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen10CriteriaIRRPC14json15JsonDecodeErrorE2Ok.prototype.$tag = 1;
function _M0TP221microscope0332_2dstar10metascreen10CriteriaIR(param0, param1, param2, param3) {
  this.schemaVersion = param0;
  this.rules = param1;
  this.tree = param2;
  this.tags = param3;
}
function _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen12EvidenceSpanRPC14json15JsonDecodeErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen12EvidenceSpanRPC14json15JsonDecodeErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen12EvidenceSpanRPC14json15JsonDecodeErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen12EvidenceSpanRPC14json15JsonDecodeErrorE2Ok.prototype.$tag = 1;
function _M0TP221microscope0332_2dstar10metascreen12EvidenceSpan(param0, param1, param2, param3, param4, param5, param6) {
  this.id = param0;
  this.recordId = param1;
  this.criterionId = param2;
  this.field = param3;
  this.start = param4;
  this.end = param5;
  this.quote = param6;
}
function _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen14DecisionCountsRPC14json15JsonDecodeErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen14DecisionCountsRPC14json15JsonDecodeErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen14DecisionCountsRPC14json15JsonDecodeErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen14DecisionCountsRPC14json15JsonDecodeErrorE2Ok.prototype.$tag = 1;
function _M0TP221microscope0332_2dstar10metascreen14DecisionCounts(param0, param1, param2) {
  this.keep = param0;
  this.exclude = param1;
  this.review = param2;
}
function _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen3TagRPC14json15JsonDecodeErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen3TagRPC14json15JsonDecodeErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen3TagRPC14json15JsonDecodeErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen3TagRPC14json15JsonDecodeErrorE2Ok.prototype.$tag = 1;
function _M0TP221microscope0332_2dstar10metascreen3Tag(param0, param1, param2, param3) {
  this.reasonCode = param0;
  this.relatedCriterionIds = param1;
  this.status = param2;
  this.priority = param3;
}
function _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen5ScopeRPC14json15JsonDecodeErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen5ScopeRPC14json15JsonDecodeErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen5ScopeRPC14json15JsonDecodeErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen5ScopeRPC14json15JsonDecodeErrorE2Ok.prototype.$tag = 1;
function _M0TP221microscope0332_2dstar10metascreen5Scope(param0, param1, param2, param3) {
  this.measure = param0;
  this.subject = param1;
  this.population = param2;
  this.arm = param3;
}
function _M0TPB8MutLocalGORPB3MapGsRP221microscope0332_2dstar10metascreen5ScopeEE(param0) {
  this.val = param0;
}
function _M0TPB8MutLocalGORP221microscope0332_2dstar10metascreen10CriteriaIRE(param0) {
  this.val = param0;
}
function _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen14CompileRequestRPC14json15JsonDecodeErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen14CompileRequestRPC14json15JsonDecodeErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen14CompileRequestRPC14json15JsonDecodeErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen14CompileRequestRPC14json15JsonDecodeErrorE2Ok.prototype.$tag = 1;
function _M0TP221microscope0332_2dstar10metascreen14CompileRequest(param0, param1, param2) {
  this.ir = param0;
  this.scopes = param1;
  this.caseReviewIds = param2;
}
function _M0TPB8MutLocalGORP221microscope0332_2dstar10metascreen5ScopeE(param0) {
  this.val = param0;
}
function _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen8WireFactRPC14json15JsonDecodeErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen8WireFactRPC14json15JsonDecodeErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen8WireFactRPC14json15JsonDecodeErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen8WireFactRPC14json15JsonDecodeErrorE2Ok.prototype.$tag = 1;
function _M0TP221microscope0332_2dstar10metascreen8WireFact(param0, param1, param2, param3, param4, param5, param6, param7) {
  this.criterionId = param0;
  this.field = param1;
  this.scope = param2;
  this.status = param3;
  this.value = param4;
  this.unit = param5;
  this.eligible = param6;
  this.evidenceIds = param7;
}
function _M0TP221microscope0332_2dstar10metascreen11TriageAudit(param0, param1, param2, param3, param4, param5, param6, param7) {
  this.records = param0;
  this.kept = param1;
  this.excluded = param2;
  this.pending = param3;
  this.positives = param4;
  this.positive_kept = param5;
  this.positive_excluded = param6;
  this.positive_pending = param7;
}
function _M0TP221microscope0332_2dstar10metascreen12ObservedRate(param0, param1, param2, param3, param4) {
  this.numerator = param0;
  this.denominator = param1;
  this.estimate = param2;
  this.lower = param3;
  this.upper = param4;
}
function _M0TP221microscope0332_2dstar10metascreen16ReferenceMetrics(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
  this.counts = param0;
  this.review = param1;
  this.exclusion = param2;
  this.retention = param3;
  this.automatic_recall = param4;
  this.automatic_precision = param5;
  this.false_omission = param6;
  this.eligible_referrals = param7;
  this.excluded_negatives = param8;
}
function _M0TPB5ArrayGRPB5ArrayGRPB5ArrayGiEEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0DTPC16result6ResultGuRP221microscope0332_2dstar10metascreen12CompileErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRP221microscope0332_2dstar10metascreen12CompileErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGuRP221microscope0332_2dstar10metascreen12CompileErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGuRP221microscope0332_2dstar10metascreen12CompileErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGUsssRPC14json4JsonsERP221microscope0332_2dstar10metascreen12CompileErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGUsssRPC14json4JsonsERP221microscope0332_2dstar10metascreen12CompileErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGUsssRPC14json4JsonsERP221microscope0332_2dstar10metascreen12CompileErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGUsssRPC14json4JsonsERP221microscope0332_2dstar10metascreen12CompileErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen14RuleExpressionRP221microscope0332_2dstar10metascreen12CompileErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen14RuleExpressionRP221microscope0332_2dstar10metascreen12CompileErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen14RuleExpressionRP221microscope0332_2dstar10metascreen12CompileErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen14RuleExpressionRP221microscope0332_2dstar10metascreen12CompileErrorE2Ok.prototype.$tag = 1;
function _M0DTP221microscope0332_2dstar10metascreen14RuleExpression4Atom(param0) {
  this._0 = param0;
}
_M0DTP221microscope0332_2dstar10metascreen14RuleExpression4Atom.prototype.$tag = 0;
function _M0DTP221microscope0332_2dstar10metascreen14RuleExpression9Composite(param0) {
  this._0 = param0;
}
_M0DTP221microscope0332_2dstar10metascreen14RuleExpression9Composite.prototype.$tag = 1;
function _M0DTP221microscope0332_2dstar10metascreen18CompositeCriterion3And(param0) {
  this._0 = param0;
}
_M0DTP221microscope0332_2dstar10metascreen18CompositeCriterion3And.prototype.$tag = 0;
function _M0DTP221microscope0332_2dstar10metascreen18CompositeCriterion2Or(param0) {
  this._0 = param0;
}
_M0DTP221microscope0332_2dstar10metascreen18CompositeCriterion2Or.prototype.$tag = 1;
function _M0DTP221microscope0332_2dstar10metascreen18CompositeCriterion3Not(param0) {
  this._0 = param0;
}
_M0DTP221microscope0332_2dstar10metascreen18CompositeCriterion3Not.prototype.$tag = 2;
function _M0TPB5ArrayGRP221microscope0332_2dstar10metascreen14RuleExpressionE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB9ArrayViewGUsRP221microscope0332_2dstar10metascreen3TagEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen7ProgramRP221microscope0332_2dstar10metascreen12CompileErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen7ProgramRP221microscope0332_2dstar10metascreen12CompileErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen7ProgramRP221microscope0332_2dstar10metascreen12CompileErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen7ProgramRP221microscope0332_2dstar10metascreen12CompileErrorE2Ok.prototype.$tag = 1;
function _M0TPB9ArrayViewGUsbEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB9ArrayViewGUibEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP221microscope0332_2dstar10metascreen7Program(param0, param1, param2) {
  this.rules = param0;
  this.tree = param1;
  this.tags = param2;
}
function _M0TPB5ArrayGRP221microscope0332_2dstar10metascreen15AtomicCriterionE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGRP221microscope0332_2dstar10metascreen3TagE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB9ArrayViewGUsiEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP221microscope0332_2dstar10metascreen15AtomicCriterion(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
  this.id = param0;
  this.direction = param1;
  this.field = param2;
  this.stage = param3;
  this.mode = param4;
  this.required = param5;
  this.op = param6;
  this.value = param7;
  this.unit = param8;
  this.reasonCode = param9;
  this.scope = param10;
  this.caseReview = param11;
}
function _M0DTP221microscope0332_2dstar10metascreen9FactState8Reported(param0) {
  this._0 = param0;
}
_M0DTP221microscope0332_2dstar10metascreen9FactState8Reported.prototype.$tag = 0;
function _M0DTP221microscope0332_2dstar10metascreen9FactState7Negated(param0) {
  this._0 = param0;
}
_M0DTP221microscope0332_2dstar10metascreen9FactState7Negated.prototype.$tag = 1;
function _M0DTP221microscope0332_2dstar10metascreen9FactState10Unreported() {}
_M0DTP221microscope0332_2dstar10metascreen9FactState10Unreported.prototype.$tag = 2;
var _M0DTP221microscope0332_2dstar10metascreen9FactState10Unreported__ = new _M0DTP221microscope0332_2dstar10metascreen9FactState10Unreported();
function _M0DTP221microscope0332_2dstar10metascreen9FactState8Conflict() {}
_M0DTP221microscope0332_2dstar10metascreen9FactState8Conflict.prototype.$tag = 3;
var _M0DTP221microscope0332_2dstar10metascreen9FactState8Conflict__ = new _M0DTP221microscope0332_2dstar10metascreen9FactState8Conflict();
function _M0DTP221microscope0332_2dstar10metascreen9FactState11Unparseable() {}
_M0DTP221microscope0332_2dstar10metascreen9FactState11Unparseable.prototype.$tag = 4;
var _M0DTP221microscope0332_2dstar10metascreen9FactState11Unparseable__ = new _M0DTP221microscope0332_2dstar10metascreen9FactState11Unparseable();
function _M0TP221microscope0332_2dstar10metascreen19CriterionEvaluation(param0, param1, param2, param3) {
  this.criterionId = param0;
  this.truth = param1;
  this.reason = param2;
  this.evidenceIds = param3;
}
function _M0TPB8MutLocalGRP221microscope0332_2dstar10metascreen10TruthValueE(param0) {
  this.val = param0;
}
function _M0TPB8MutLocalGbE(param0) {
  this.val = param0;
}
function _M0TPB8MutLocalGsE(param0) {
  this.val = param0;
}
function _M0TPB5ArrayGRP221microscope0332_2dstar10metascreen14LiteratureFactE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB9ArrayViewGUsRPB5ArrayGRP221microscope0332_2dstar10metascreen14LiteratureFactEEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB9ArrayViewGUUsRP221microscope0332_2dstar10metascreen5ScopeERPB5ArrayGRP221microscope0332_2dstar10metascreen14LiteratureFactEEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGUisEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP221microscope0332_2dstar10metascreen17ScreeningDecision(param0, param1, param2, param3, param4, param5, param6, param7, param8) {
  this.status = param0;
  this.truth = param1;
  this.reasonCodes = param2;
  this.primaryReason = param3;
  this.secondaryReasons = param4;
  this.evaluations = param5;
  this.reviewReasons = param6;
  this.crossRecord = param7;
  this.engineVersion = param8;
}
function _M0TPB9ArrayViewGUsRP221microscope0332_2dstar10metascreen15AtomicCriterionEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP221microscope0332_2dstar10metascreen14LiteratureFact(param0, param1, param2, param3, param4, param5, param6) {
  this.criterionId = param0;
  this.field = param1;
  this.scope = param2;
  this.state = param3;
  this.unit = param4;
  this.eligible = param5;
  this.evidenceIds = param6;
}
function _M0TP221microscope0332_2dstar10metascreen8Workload(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10, param11) {
  this.total = param0;
  this.completed = param1;
  this.failed = param2;
  this.remaining = param3;
  this.live = param4;
  this.live_decisions = param5;
  this.other_decisions = param6;
  this.review_rate = param7;
  this.live_review_rate = param8;
  this.live_exclusion_rate = param9;
  this.coverage = param10;
  this.unresolved_rate = param11;
}
function _M0TP221microscope0332_2dstar10metascreen11PairedAudit(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9, param10) {
  this.records = param0;
  this.changed = param1;
  this.reference_included = param2;
  this.newly_missed = param3;
  this.recovered = param4;
  this.missed_by_both = param5;
  this.review_resolved = param6;
  this.review_added = param7;
  this.before_retention = param8;
  this.after_retention = param9;
  this.after_automatic_recall = param10;
}
function _M0TPB5ArrayGRP221microscope0332_2dstar10metascreen14PairedDecisionE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP221microscope0332_2dstar10metascreen14PairedDecision(param0, param1, param2) {
  this.included = param0;
  this.before = param1;
  this.after = param2;
}
function _M0TPB9ArrayViewGUUccEiEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB8MutLocalGOcE(param0) {
  this.val = param0;
}
function _M0TPB9ArrayViewGUsRP221microscope0332_2dstar10metascreen12EvidenceSpanEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0DTPC16result6ResultGRPC14json4JsonRP221microscope0332_2dstar10metascreen12CompileErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC14json4JsonRP221microscope0332_2dstar10metascreen12CompileErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRPC14json4JsonRP221microscope0332_2dstar10metascreen12CompileErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRPC14json4JsonRP221microscope0332_2dstar10metascreen12CompileErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen15AtomicCriterionRP221microscope0332_2dstar10metascreen12CompileErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen15AtomicCriterionRP221microscope0332_2dstar10metascreen12CompileErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen15AtomicCriterionRP221microscope0332_2dstar10metascreen12CompileErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen15AtomicCriterionRP221microscope0332_2dstar10metascreen12CompileErrorE2Ok.prototype.$tag = 1;
function _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen15AtomicCriterionRPC15error5ErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen15AtomicCriterionRPC15error5ErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen15AtomicCriterionRPC15error5ErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen15AtomicCriterionRPC15error5ErrorE2Ok.prototype.$tag = 1;
function _M0TP221microscope0332_2dstar10metascreen8Compiled(param0, param1) {
  this.program = param0;
  this.errors = param1;
}
function _M0TPB5ArrayGRP221microscope0332_2dstar10metascreen15ValidationErrorE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB9ArrayViewGUUsiERPB5ArrayGiEEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB9ArrayViewGUsRPB5ArrayGiEEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TP221microscope0332_2dstar10metascreen18DuplicateCandidate(param0, param1, param2) {
  this.members = param0;
  this.kind = param1;
  this.score = param2;
}
function _M0TP221microscope0332_2dstar10metascreen12CandidateSet(param0, param1, param2, param3) {
  this.rows = param0;
  this.emitted = param1;
  this.pairs = param2;
  this.output = param3;
}
function _M0TPB9ArrayViewGUUiiEbEE(param0, param1, param2) {
  this.buf = param0;
  this.start = param1;
  this.end = param2;
}
function _M0TPB5ArrayGRP221microscope0332_2dstar10metascreen18DuplicateCandidateE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TPB5ArrayGWRP221microscope0332_2dstar10metascreen11CitationKeyEsE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP221microscope0332_2dstar10metascreen13CitationIndex(param0) {
  this.rows = param0;
}
function _M0TPB5ArrayGRP221microscope0332_2dstar10metascreen11CitationKeyE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP221microscope0332_2dstar10metascreen11CitationKey(param0, param1, param2, param3, param4, param5, param6, param7, param8, param9) {
  this.title = param0;
  this.authors = param1;
  this.lead = param2;
  this.year = param3;
  this.journal = param4;
  this.doi = param5;
  this.pmid = param6;
  this.conflict = param7;
  this.conference = param8;
  this.followup = param9;
}
function _M0TPB5ArrayGRP221microscope0332_2dstar10metascreen11StudyDesignE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP221microscope0332_2dstar10metascreen9Condition(param0, param1, param2, param3) {
  this.id = param0;
  this.direction = param1;
  this.stage = param2;
  this.predicate = param3;
}
function _M0DTP221microscope0332_2dstar10metascreen9Predicate13SampleAtLeast(param0) {
  this._0 = param0;
}
_M0DTP221microscope0332_2dstar10metascreen9Predicate13SampleAtLeast.prototype.$tag = 0;
function _M0DTP221microscope0332_2dstar10metascreen9Predicate14AgeWithinYears(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP221microscope0332_2dstar10metascreen9Predicate14AgeWithinYears.prototype.$tag = 1;
function _M0DTP221microscope0332_2dstar10metascreen9Predicate8DesignIs(param0) {
  this._0 = param0;
}
_M0DTP221microscope0332_2dstar10metascreen9Predicate8DesignIs.prototype.$tag = 2;
function _M0DTP221microscope0332_2dstar10metascreen9Predicate18TotalDoseAtLeastGy(param0) {
  this._0 = param0;
}
_M0DTP221microscope0332_2dstar10metascreen9Predicate18TotalDoseAtLeastGy.prototype.$tag = 3;
function _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen10DesignGateRP221microscope0332_2dstar10metascreen12CompileErrorE3Err(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen10DesignGateRP221microscope0332_2dstar10metascreen12CompileErrorE3Err.prototype.$tag = 0;
function _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen10DesignGateRP221microscope0332_2dstar10metascreen12CompileErrorE2Ok(param0) {
  this._0 = param0;
}
_M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen10DesignGateRP221microscope0332_2dstar10metascreen12CompileErrorE2Ok.prototype.$tag = 1;
function _M0TP221microscope0332_2dstar10metascreen10DesignGate(param0) {
  this.program = param0;
}
function _M0TP221microscope0332_2dstar10metascreen14DesignCitation(param0, param1, param2, param3, param4) {
  this.field = param0;
  this.start = param1;
  this.end = param2;
  this.quote = param3;
  this.design = param4;
}
function _M0TPB5ArrayGRP221microscope0332_2dstar10metascreen14DesignCitationE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP221microscope0332_2dstar10metascreen12DesignResult(param0, param1, param2) {
  this.status = param0;
  this.reason = param1;
  this.evidence = param2;
}
function _M0TPB8MutLocalGORP221microscope0332_2dstar10metascreen11StudyDesignE(param0) {
  this.val = param0;
}
function _M0TPB5ArrayGOURP221microscope0332_2dstar10metascreen11StudyDesignRP221microscope0332_2dstar10metascreen14DesignCitationEE(param0, param1) {
  this.buf = param0;
  this.len = param1;
}
function _M0TP221microscope0332_2dstar10metascreen11Observation(param0, param1, param2, param3) {
  this.criterion = param0;
  this.measurement = param1;
  this.line = param2;
  this.quote = param3;
}
function _M0DTP221microscope0332_2dstar10metascreen11Measurement12Participants(param0) {
  this._0 = param0;
}
_M0DTP221microscope0332_2dstar10metascreen11Measurement12Participants.prototype.$tag = 0;
function _M0DTP221microscope0332_2dstar10metascreen11Measurement8AgeYears(param0, param1) {
  this._0 = param0;
  this._1 = param1;
}
_M0DTP221microscope0332_2dstar10metascreen11Measurement8AgeYears.prototype.$tag = 1;
function _M0DTP221microscope0332_2dstar10metascreen11Measurement11StudyDesign(param0) {
  this._0 = param0;
}
_M0DTP221microscope0332_2dstar10metascreen11Measurement11StudyDesign.prototype.$tag = 2;
function _M0DTP221microscope0332_2dstar10metascreen11Measurement5Grays(param0) {
  this._0 = param0;
}
_M0DTP221microscope0332_2dstar10metascreen11Measurement5Grays.prototype.$tag = 3;
function _M0DTP221microscope0332_2dstar10metascreen11Measurement10Centigrays(param0) {
  this._0 = param0;
}
_M0DTP221microscope0332_2dstar10metascreen11Measurement10Centigrays.prototype.$tag = 4;
var _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger = { method_0: _M0IPB13StringBuilderPB6Logger13write__string, method_1: _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE, method_2: _M0IPB13StringBuilderPB6Logger11write__view, method_3: _M0IPB13StringBuilderPB6Logger11write__char, method_4: _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE, method_5: _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE };
var _M0FPB18double__max__value = $i64_reinterpret_f64(9218868437227405311n);
var _M0FPB18double__min__value = $i64_reinterpret_f64(18442240474082181119n);
var _M0MPC16uint646UInt647mul__hiN4maskS620 = 4294967295n;
var _M0MPB4Iter4nextN6constrS744GUsRP221microscope0332_2dstar10metascreen5ScopeEE = 0;
var _M0MPB4Iter4nextN6constrS745GUsRP221microscope0332_2dstar10metascreen5ScopeEE = 0;
var _M0MPB4Iter4nextN6constrS768GcE = 0;
var _M0MPB4Iter4nextN6constrS769GcE = 0;
var _M0MPB4Iter4IterN6constrS826GUsRP221microscope0332_2dstar10metascreen5ScopeEE = 0;
var _M0MPB4Iter4IterN6constrS844GcE = 0;
var _M0FPC16double14not__a__number = $i64_reinterpret_f64(9221120237041090561n);
var _M0FPC16double8infinity = $i64_reinterpret_f64(9218868437227405312n);
var _M0FPC16double13neg__infinity = $i64_reinterpret_f64(18442240474082181120n);
var _M0FPC28internal7strconv15range__err__str = "value out of range";
var _M0FPC28internal7strconv16syntax__err__str = "invalid syntax";
var _M0FPC28internal7strconv17min__19digit__int = 1000000000000000000n;
var _M0FPC28internal7strconv27eisel__lemire__pow10__table = [18054884314459144840n, 1671618768450675795n, 11284302696536965525n, 1044761730281672372n, 14105378370671206906n, 5917638181279478369n, 17631722963339008632n, 16620419763454123769n, 11019826852086880395n, 10387762352158827356n, 13774783565108600494n, 8373016921771146291n, 17218479456385750618n, 1242899115359157055n, 10761549660241094136n, 5388497965526861063n, 13451937075301367670n, 6735622456908576329n, 16814921344126709587n, 17642900107990496220n, 10509325840079193492n, 8720969558280366185n, 13136657300098991865n, 10901211947850457732n, 16420821625123739831n, 18238200953240460069n, 10263013515702337394n, 18316404623416369399n, 12828766894627921743n, 13672133742415685941n, 16035958618284902179n, 12478481159592219522n, 10022474136428063862n, 5493207715531443249n, 12528092670535079827n, 16089881681269079869n, 15660115838168849784n, 15500666083158961933n, 9787572398855531115n, 9687916301974351208n, 12234465498569413894n, 7498209359040551106n, 15293081873211767368n, 149389661945913074n, 9558176170757354605n, 93368538716195671n, 11947720213446693256n, 4728396691822632493n, 14934650266808366570n, 5910495864778290617n, 9334156416755229106n, 8305745933913819539n, 11667695520944036383n, 1158810380537498616n, 14584619401180045478n, 15283571030954036982n, 18230774251475056848n, 9881091751837770420n, 11394233907171910530n, 6175682344898606512n, 14242792383964888162n, 16942974967978033949n, 17803490479956110203n, 11955346673117766628n, 11127181549972568877n, 5166248661484910190n, 13908976937465711096n, 11069496845283525642n, 17386221171832138870n, 13836871056604407053n, 10866388232395086794n, 4036358391950366504n, 13582985290493858492n, 14268820026792733938n, 16978731613117323115n, 17836025033490917422n, 10611707258198326947n, 8841672636718129437n, 13264634072747908684n, 6440404777470273892n, 16580792590934885855n, 8050505971837842365n, 10362995369334303659n, 11949095260039733334n, 12953744211667879574n, 10324683056622278764n, 16192180264584849468n, 3682481783923072647n, 10120112665365530917n, 11524923151806696212n, 12650140831706913647n, 571095884476206553n, 15812676039633642058n, 14548927910877421904n, 9882922524771026286n, 13704765962725776594n, 12353653155963782858n, 7907585416552444934n, 15442066444954728573n, 661109733835780360n, 9651291528096705358n, 2719036592861056677n, 12064114410120881697n, 12622167777931096654n, 15080143012651102122n, 1942651667131707105n, 9425089382906938826n, 5825843310384704845n, 11781361728633673532n, 16505676174835656864n, 14726702160792091916n, 2185351144835019464n, 18408377700990114895n, 2731688931043774330n, 11505236063118821809n, 8624834609543440812n, 14381545078898527261n, 15392729280356688919n, 17976931348623159077n, 5405853545163697437n, 11235582092889474423n, 5684501474941004850n, 14044477616111843029n, 2493940825248868159n, 17555597020139803786n, 7729112049988473103n, 10972248137587377366n, 9442381049670183593n, 13715310171984221708n, 2579604275232953683n, 17144137714980277135n, 3224505344041192104n, 10715086071862673209n, 8932844867666826921n, 13393857589828341511n, 15777742103010921555n, 16742321987285426889n, 15110491610336264040n, 10463951242053391806n, 2526528228819083169n, 13079939052566739757n, 12381532322878629770n, 16349923815708424697n, 1641857348316123500n, 10218702384817765435n, 12555375888766046947n, 12773377981022206794n, 11082533842530170780n, 15966722476277758493n, 4629795266307937667n, 9979201547673599058n, 5199465050656154994n, 12474001934591998822n, 15722703350174969551n, 15592502418239998528n, 10430007150863936130n, 9745314011399999080n, 6518754469289960081n, 12181642514249998850n, 8148443086612450102n, 15227053142812498563n, 962181821410786819n, 9516908214257811601n, 16742264702877599426n, 11896135267822264502n, 7092772823314835570n, 14870169084777830627n, 18089338065998320271n, 9293855677986144142n, 8999993282035256217n, 11617319597482680178n, 2026619565689294464n, 14521649496853350222n, 11756646493966393888n, 18152061871066687778n, 5472436080603216552n, 11345038669416679861n, 8031958568804398249n, 14181298336770849826n, 14651634229432885715n, 17726622920963562283n, 9091170749936331336n, 11079139325602226427n, 3376138709496513133n, 13848924157002783033n, 18055231442152805128n, 17311155196253478792n, 8733981247408842698n, 10819471997658424245n, 5458738279630526686n, 13524339997073030306n, 11435108867965546262n, 16905424996341287883n, 5070514048102157020n, 10565890622713304927n, 863228270850154185n, 13207363278391631158n, 14914093393844856443n, 16509204097989538948n, 9419244705451294746n, 10318252561243461842n, 15110399977761835024n, 12897815701554327303n, 9664627935347517973n, 16122269626942909129n, 7469098900757009562n, 10076418516839318205n, 16197401859041600736n, 12595523146049147757n, 6411694268519837208n, 15744403932561434696n, 12626303854077184414n, 9840252457850896685n, 7891439908798240259n, 12300315572313620856n, 14475985904425188227n, 15375394465392026070n, 18094982380531485284n, 9609621540870016294n, 6697677969404790399n, 12012026926087520367n, 17595469498610763806n, 15015033657609400459n, 17382650854836066854n, 9384396036005875287n, 8558313775058847832n, 11730495045007344109n, 6086206200396171886n, 14663118806259180136n, 12219443768922602761n, 18328898507823975170n, 15274304711153253452n, 11455561567389984481n, 14158126462898171311n, 14319451959237480602n, 3862600023340550427n, 17899314949046850752n, 14051622066030463842n, 11187071843154281720n, 8782263791269039901n, 13983839803942852150n, 10977829739086299876n, 17479799754928565188n, 4498915137003099037n, 10924874846830353242n, 12035193997481712706n, 13656093558537941553n, 5820620459997365075n, 17070116948172426941n, 11887461593424094248n, 10668823092607766838n, 9735506505103752857n, 13336028865759708548n, 2946011094524915263n, 16670036082199635685n, 3682513868156144079n, 10418772551374772303n, 4607414176811284001n, 13023465689218465379n, 1147581702586717097n, 16279332111523081723n, 15269535183515560084n, 10174582569701926077n, 7237616480483531100n, 12718228212127407596n, 13658706619031801779n, 15897785265159259495n, 17073383273789752224n, 9936115790724537184n, 17588393573759676996n, 12420144738405671481n, 3538747893490044629n, 15525180923007089351n, 9035120885289943691n, 9703238076879430844n, 12564479580947296663n, 12129047596099288555n, 15705599476184120828n, 15161309495124110694n, 15020313326802763131n, 9475818434452569184n, 4776009810824339053n, 11844773043065711480n, 5970012263530423816n, 14805966303832139350n, 7462515329413029771n, 9253728939895087094n, 52386062455755702n, 11567161174868858867n, 9288854614924470436n, 14458951468586073584n, 6999382250228200141n, 18073689335732591980n, 8749227812785250177n, 11296055834832869987n, 14691639419845557168n, 14120069793541087484n, 13752863256379558556n, 17650087241926359355n, 17191079070474448196n, 11031304526203974597n, 8438581409832836170n, 13789130657754968246n, 15159912780718433117n, 17236413322193710308n, 9726518939043265588n, 10772758326371068942n, 15302446373756816800n, 13465947907963836178n, 9904685930341245193n, 16832434884954795223n, 3157485376071780683n, 10520271803096747014n, 8890957387685944783n, 13150339753870933768n, 1890324697752655170n, 16437924692338667210n, 2362905872190818963n, 10273702932711667006n, 6088502188546649756n, 12842128665889583757n, 16833999772538088003n, 16052660832361979697n, 7207441660390446292n, 10032913020226237310n, 16033866083812498692n, 12541141275282796638n, 10818960567910847557n, 15676426594103495798n, 4300328673033783639n, 9797766621314684873n, 16522763475928278486n, 12247208276643356092n, 6818396289628184396n, 15309010345804195115n, 8522995362035230495n, 9568131466127621947n, 3021029092058325107n, 11960164332659527433n, 17611344420355070096n, 14950205415824409292n, 8179122470161673908n, 9343878384890255807n, 14335323580705822000n, 11679847981112819759n, 13307468457454889596n, 14599809976391024699n, 12022649553391224092n, 18249762470488780874n, 10416625923311642211n, 11406101544055488046n, 11122077220497164286n, 14257626930069360058n, 4679224488766679549n, 17822033662586700072n, 15072402647813125244n, 11138771039116687545n, 9420251654883203278n, 13923463798895859431n, 16387000587031392001n, 17404329748619824289n, 15872064715361852097n, 10877706092887390181n, 3002511419460075705n, 13597132616109237726n, 8364825292752482535n, 16996415770136547158n, 1232659579085827361n, 10622759856335341973n, 14605470292210805812n, 13278449820419177467n, 4421779809981343554n, 16598062275523971834n, 915538744049291538n, 10373788922202482396n, 5183897733458195115n, 12967236152753102995n, 6479872166822743894n, 16209045190941378744n, 3488154190101041964n, 10130653244338361715n, 2180096368813151227n, 12663316555422952143n, 16560178516298602746n, 15829145694278690179n, 16088537126945865529n, 9893216058924181362n, 7749492695127472003n, 12366520073655226703n, 463493832054564196n, 15458150092069033378n, 14414425345350368957n, 9661343807543145861n, 13620701859271368502n, 12076679759428932327n, 3190819268807046916n, 15095849699286165408n, 17823582141290972357n, 9434906062053853380n, 11139738838306857723n, 11793632577567316725n, 13924673547883572154n, 14742040721959145907n, 3570783879572301480n, 18427550902448932383n, 18298537904747540562n, 11517219314030582739n, 18354115218108294707n, 14396524142538228424n, 18330958004207980480n, 17995655178172785531n, 4466953431550423984n, 11247284486357990957n, 486002885505321038n, 14059105607947488696n, 5219189625309039202n, 17573882009934360870n, 6523987031636299002n, 10983676256208975543n, 17912549950054850588n, 13729595320261219429n, 17779001419141175331n, 17161994150326524287n, 8388693718644305452n, 10726246343954077679n, 12160462601793772764n, 13407807929942597099n, 10588892233814828051n, 16759759912428246374n, 8624429273841147159n, 10474849945267653984n, 778582277723329070n, 13093562431584567480n, 973227847154161338n, 16366953039480709350n, 1216534808942701673n, 10229345649675443343n, 14595392310871352257n, 12786682062094304179n, 13632554370161802418n, 15983352577617880224n, 12429006944274865118n, 9989595361011175140n, 7768129340171790699n, 12486994201263968925n, 9710161675214738374n, 15608742751579961156n, 16749388112445810871n, 9755464219737475723n, 1244995533423855986n, 12194330274671844653n, 15391302472061983695n, 15242912843339805817n, 5404070034795315907n, 9526820527087378635n, 14906758817815542202n, 11908525658859223294n, 14021762503842039848n, 14885657073574029118n, 8303831092947774002n, 9303535670983768199n, 578208414664970847n, 11629419588729710248n, 14557818573613377271n, 14536774485912137810n, 18197273217016721589n, 18170968107390172263n, 13523219484416126178n, 11356855067118857664n, 15369541205401160717n, 14196068833898572081n, 765182433041899281n, 17745086042373215101n, 5568164059729762005n, 11090678776483259438n, 5785945546544795205n, 13863348470604074297n, 16455803970035769814n, 17329185588255092872n, 6734696907262548556n, 10830740992659433045n, 4209185567039092847n, 13538426240824291306n, 9873167977226253963n, 16923032801030364133n, 3118087934678041646n, 10576895500643977583n, 4254647968387469981n, 13221119375804971979n, 706623942056949572n, 16526399219756214973n, 14718337982853350677n, 10328999512347634358n, 11504804248497038125n, 12911249390434542948n, 5157633273766521849n, 16139061738043178685n, 6447041592208152311n, 10086913586276986678n, 6335244004343789146n, 12608641982846233347n, 17142427042284512241n, 15760802478557791684n, 16816347784428252397n, 9850501549098619803n, 1286845328412881940n, 12313126936373274753n, 15443614715798266137n, 15391408670466593442n, 5469460339465668959n, 9619630419041620901n, 8030098730593431003n, 12024538023802026126n, 14649309431669176658n, 15030672529752532658n, 9088264752731695015n, 9394170331095332911n, 10291851488884697288n, 11742712913869166139n, 8253128342678483706n, 14678391142336457674n, 5704724409920716729n, 18347988927920572092n, 16354277549255671720n, 11467493079950357558n, 998051431430019017n, 14334366349937946947n, 10470936326142299579n, 17917957937422433684n, 8476984389250486570n, 11198723710889021052n, 14521487280136329914n, 13998404638611276315n, 18151859100170412392n, 17498005798264095394n, 18078137856785627587n, 10936253623915059621n, 15910522178918405146n, 13670317029893824527n, 6053094668365842720n, 17087896287367280659n, 2954682317029915496n, 10679935179604550411n, 17987577512639554849n, 13349918974505688014n, 17872785872372055657n, 16687398718132110018n, 13117610303610293764n, 10429624198832568761n, 12810192458183821506n, 13037030248540710952n, 2177682517447613171n, 16296287810675888690n, 2722103146809516464n, 10185179881672430431n, 6313000485183335694n, 12731474852090538039n, 3279564588051781713n, 15914343565113172548n, 17934513790346890853n, 9946464728195732843n, 1985699082112030975n, 12433080910244666053n, 16317181907922202431n, 15541351137805832567n, 6561419329620589327n, 9713344461128645354n, 11018416108653950185n, 12141680576410806693n, 4549648098962661924n, 15177100720513508366n, 10298746142130715309n, 9485687950320942729n, 1825030320404309164n, 11857109937901178411n, 6892973918932774359n, 14821387422376473014n, 4004531380238580045n, 9263367138985295633n, 16337890167931276240n, 11579208923731619542n, 6587304654631931588n, 14474011154664524427n, 17457502855144690293n, 18092513943330655534n, 17210192550503474962n, 11307821214581659709n, 6144684325637283947n, 14134776518227074636n, 12292541425473992838n, 17668470647783843295n, 15365676781842491048n, 11042794154864902059n, 16521077016292638761n, 13803492693581127574n, 16039660251938410547n, 17254365866976409468n, 10826203278068237376n, 10783978666860255917n, 15989749085647424168n, 13479973333575319897n, 6152128301777116498n, 16849966666969149871n, 12301846395648783526n, 10531229166855718669n, 14606183024921571560n, 13164036458569648337n, 4422670725869800738n, 16455045573212060421n, 10140024425764638826n, 10284403483257537763n, 8643358275316593218n, 12855504354071922204n, 6192511825718353619n, 16069380442589902755n, 7740639782147942024n, 10043362776618689222n, 2532056854628769813n, 12554203470773361527n, 12388443105140738074n, 15692754338466701909n, 10873867862998534689n, 9807971461541688693n, 9102010423587778132n, 12259964326927110866n, 15989199047912110569n, 15324955408658888583n, 10763126773035362404n, 9578097130411805364n, 13644483260788183358n, 11972621413014756705n, 17055604075985229198n, 14965776766268445882n, 7484447039699372786n, 9353610478917778676n, 9289465418239495895n, 11692013098647223345n, 11611831772799369869n, 14615016373309029182n, 679731660717048624n, 18268770466636286477n, 10073036612751086588n, 11417981541647679048n, 8601490892183123069n, 14272476927059598810n, 10751863615228903837n, 17840596158824498513n, 4216457482181353988n, 11150372599265311570n, 14164500972431816002n, 13937965749081639463n, 8482254178684994195n, 17422457186352049329n, 5991131704928854840n, 10889035741470030830n, 15273672361649004035n, 13611294676837538538n, 9868718415206479236n, 17014118346046923173n, 3112525982153323237n, 10633823966279326983n, 4251171748059520975n, 13292279957849158729n, 702278666647013314n, 16615349947311448411n, 5489534351736154547n, 10384593717069655257n, 1125115960621402640n, 12980742146337069071n, 6018080969204141204n, 16225927682921336339n, 2910915193077788601n, 10141204801825835211n, 17960223060169475539n, 12676506002282294014n, 17838592806784456520n, 15845632502852867518n, 13074868971625794843n, 9903520314283042199n, 3560107088838733872n, 12379400392853802748n, 18285191916330581053n, 15474250491067253436n, 4409745821703674700n, 9671406556917033397n, 11979463175419572495n, 12089258196146291747n, 1139270913992301907n, 15111572745182864683n, 15259146697772541096n, 9444732965739290427n, 7231123676894144233n, 11805916207174113034n, 4427218577690292387n, 14757395258967641292n, 14757395258967641292n, 9223372036854775808n, 0n, 11529215046068469760n, 0n, 14411518807585587200n, 0n, 18014398509481984000n, 0n, 11258999068426240000n, 0n, 14073748835532800000n, 0n, 17592186044416000000n, 0n, 10995116277760000000n, 0n, 13743895347200000000n, 0n, 17179869184000000000n, 0n, 10737418240000000000n, 0n, 13421772800000000000n, 0n, 16777216000000000000n, 0n, 10485760000000000000n, 0n, 13107200000000000000n, 0n, 16384000000000000000n, 0n, 10240000000000000000n, 0n, 12800000000000000000n, 0n, 16000000000000000000n, 0n, 10000000000000000000n, 0n, 12500000000000000000n, 0n, 15625000000000000000n, 0n, 9765625000000000000n, 0n, 12207031250000000000n, 0n, 15258789062500000000n, 0n, 9536743164062500000n, 0n, 11920928955078125000n, 0n, 14901161193847656250n, 0n, 9313225746154785156n, 4611686018427387904n, 11641532182693481445n, 5764607523034234880n, 14551915228366851806n, 11817445422220181504n, 18189894035458564758n, 5548434740920451072n, 11368683772161602973n, 17302829768357445632n, 14210854715202003717n, 7793479155164643328n, 17763568394002504646n, 14353534962383192064n, 11102230246251565404n, 4359273333062107136n, 13877787807814456755n, 5449091666327633920n, 17347234759768070944n, 2199678564482154496n, 10842021724855044340n, 1374799102801346560n, 13552527156068805425n, 1718498878501683200n, 16940658945086006781n, 6759809616554491904n, 10587911840678754238n, 6530724019560251392n, 13234889800848442797n, 17386777061305090048n, 16543612251060553497n, 7898413271349198848n, 10339757656912845935n, 16465723340661719040n, 12924697071141057419n, 15970468157399760896n, 16155871338926321774n, 15351399178322313216n, 10097419586828951109n, 4982938468024057856n, 12621774483536188886n, 10840359103457460224n, 15777218104420236108n, 4327076842467049472n, 9860761315262647567n, 11927795063396681728n, 12325951644078309459n, 10298057810818464256n, 15407439555097886824n, 8260886245095692416n, 9629649721936179265n, 5163053903184807760n, 12037062152420224081n, 11065503397408397604n, 15046327690525280101n, 18443565265187884909n, 9403954806578300063n, 13833071299956122020n, 11754943508222875079n, 12679653106517764621n, 14693679385278593849n, 11237880364719817872n, 18367099231598242312n, 212292400617608628n, 11479437019748901445n, 132682750386005392n, 14349296274686126806n, 4777539456409894645n, 17936620343357658507n, 15195296357367144114n, 11210387714598536567n, 7191217214140771119n, 14012984643248170709n, 4377335499248575995n, 17516230804060213386n, 10083355392488107898n, 10947644252537633366n, 10913783138732455340n, 13684555315672041708n, 4418856886560793367n, 17105694144590052135n, 5523571108200991709n, 10691058840368782584n, 10369760970266701674n, 13363823550460978230n, 12962201212833377092n, 16704779438076222788n, 6979379479186945558n, 10440487148797639242n, 13585484211346616781n, 13050608935997049053n, 7758483227328495169n, 16313261169996311316n, 14309790052588006865n, 10195788231247694572n, 18166990819722280098n, 12744735289059618216n, 4261994450943298507n, 15930919111324522770n, 5327493063679123134n, 9956824444577826731n, 7941369183226839863n, 12446030555722283414n, 5315025460606161924n, 15557538194652854267n, 15867153862612478214n, 9723461371658033917n, 7611128154919104931n, 12154326714572542396n, 14125596212076269068n, 15192908393215677995n, 17656995265095336336n, 9495567745759798747n, 8729779031470891258n, 11869459682199748434n, 6300537770911226168n, 14836824602749685542n, 17099044250493808518n, 9273015376718553464n, 6075216638131242420n, 11591269220898191830n, 7594020797664053025n, 14489086526122739788n, 269153960225290473n, 18111358157653424735n, 336442450281613091n, 11319598848533390459n, 7127805559067090038n, 14149498560666738074n, 4298070930406474644n, 17686873200833422592n, 14595960699862869113n, 11054295750520889120n, 9122475437414293195n, 13817869688151111400n, 11403094296767866494n, 17272337110188889250n, 14253867870959833118n, 10795210693868055781n, 13520353437777283602n, 13494013367335069727n, 3065383741939440791n, 16867516709168837158n, 17666787732706464701n, 10542197943230523224n, 6430056314514152534n, 13177747429038154030n, 8037570393142690668n, 16472184286297692538n, 823590954573587527n, 10295115178936057836n, 5126430365035880108n, 12868893973670072295n, 6408037956294850135n, 16086117467087590369n, 3398361426941174765n, 10053823416929743980n, 13653190937906703988n, 12567279271162179975n, 17066488672383379985n, 15709099088952724969n, 16721424822051837077n, 9818186930595453106n, 3533361486141316317n, 12272733663244316382n, 13640073894531421205n, 15340917079055395478n, 7826720331309500698n, 9588073174409622174n, 280014188641050032n, 11985091468012027717n, 9573389772656088348n, 14981364335015034646n, 16578423234247498339n, 9363352709384396654n, 5749828502977298558n, 11704190886730495817n, 16410657665576399005n, 14630238608413119772n, 6678264026688335045n, 18287798260516399715n, 8347830033360418806n, 11429873912822749822n, 2911550761636567802n, 14287342391028437277n, 12862810488900485560n, 17859177988785546597n, 2243455055843443238n, 11161986242990966623n, 3708002419115845976n, 13952482803738708279n, 23317005467419566n, 17440603504673385348n, 13864204312116438170n, 10900377190420865842n, 17888499731927549664n, 13625471488026082303n, 13137252628054661272n, 17031839360032602879n, 11809879766640938686n, 10644899600020376799n, 14298703881791668535n, 13306124500025470999n, 13261693833812197764n, 16632655625031838749n, 11965431273837859301n, 10395409765644899218n, 9784237555362356015n, 12994262207056124023n, 3006924907348169211n, 16242827758820155028n, 17593714189467375226n, 10151767349262596893n, 1772699331562333708n, 12689709186578246116n, 6827560182880305039n, 15862136483222807645n, 8534450228600381299n, 9913835302014254778n, 7639874402088932264n, 12392294127517818473n, 326470965756389522n, 15490367659397273091n, 5019774725622874806n, 9681479787123295682n, 831516194300602802n, 12101849733904119602n, 10262767279730529310n, 15127312167380149503n, 3605087062808385830n, 9454570104612593439n, 9170708441896323000n, 11818212630765741799n, 6851699533943015846n, 14772765788457177249n, 3952938399001381903n, 9232978617785735780n, 13999801545444333449n, 11541223272232169725n, 17499751931805416812n, 14426529090290212157n, 8039631859474607303n, 18033161362862765196n, 14661225842770647033n, 11270725851789228247n, 18386638188586430203n, 14088407314736535309n, 18371611717305649850n, 17610509143420669137n, 9129456591349898601n, 11006568214637918210n, 17235125415662156385n, 13758210268297397763n, 12320534732722919674n, 17197762835371747204n, 10788982397476261688n, 10748601772107342002n, 15966486035277439363n, 13435752215134177503n, 10734735507242023396n, 16794690268917721879n, 8806733365625141341n, 10496681418073576174n, 12421737381156795194n, 13120851772591970218n, 6303799689591218185n, 16401064715739962772n, 17103121648843798539n, 10250665447337476733n, 1466078993672598279n, 12813331809171845916n, 6444284760518135752n, 16016664761464807395n, 8055355950647669691n, 10010415475915504622n, 2728754459941099604n, 12513019344894380777n, 12634315111781150314n, 15641274181117975972n, 1957835834444274180n, 9775796363198734982n, 10447019433382447170n, 12219745453998418728n, 3835402254873283155n, 15274681817498023410n, 4794252818591603944n, 9546676135936264631n, 7608094030047140369n, 11933345169920330789n, 4898431519131537557n, 14916681462400413486n, 10734725417341809851n, 9322925914000258429n, 2097517367411243253n, 11653657392500323036n, 7233582727691441970n, 14567071740625403795n, 9041978409614302462n, 18208839675781754744n, 6690786993590490174n, 11380524797363596715n, 4181741870994056359n, 14225655996704495894n, 615491320315182544n, 17782069995880619867n, 9992736187248753989n, 11113793747425387417n, 3939617107816777291n, 13892242184281734271n, 9536207403198359517n, 17365302730352167839n, 7308573235570561493n, 10853314206470104899n, 11485387299872682789n, 13566642758087631124n, 9745048106413465582n, 16958303447609538905n, 12181310133016831978n, 10598939654755961816n, 695789805494438130n, 13248674568444952270n, 869737256868047663n, 16560843210556190337n, 10310543607939835386n, 10350527006597618960n, 17973304801030866876n, 12938158758247023701n, 4019886927579031980n, 16172698447808779626n, 9636544677901177879n, 10107936529880487266n, 10634526442115624078n, 12634920662350609083n, 4069786015789754290n, 15793650827938261354n, 475546501309804958n, 9871031767461413346n, 4908902581746016003n, 12338789709326766682n, 15359500264037295811n, 15423487136658458353n, 9976003293191843956n, 9639679460411536470n, 17764217104313372233n, 12049599325514420588n, 12981899343536939483n, 15061999156893025735n, 16227374179421174354n, 9413749473058141084n, 17059637889779315827n, 11767186841322676356n, 2877803288514593168n, 14708983551653345445n, 3597254110643241460n, 18386229439566681806n, 9108253656731439729n, 11491393399729176129n, 1080972517029761926n, 14364241749661470161n, 5962901664714590312n, 17955302187076837701n, 12065313099320625794n, 11222063866923023563n, 9846663696289085073n, 14027579833653779454n, 7696643601933968437n, 17534474792067224318n, 397432465562684739n, 10959046745042015198n, 14083453346258841674n, 13698808431302518998n, 8380944645968776284n, 17123510539128148748n, 1252808770606194547n, 10702194086955092967n, 10006377518483647400n, 13377742608693866209n, 7896285879677171346n, 16722178260867332761n, 14482043368023852087n, 10451361413042082976n, 2133748077373825698n, 13064201766302603720n, 2667185096717282123n, 16330252207878254650n, 3333981370896602653n, 10206407629923909156n, 6695424375237764562n, 12758009537404886445n, 8369280469047205703n, 15947511921756108056n, 15073286604736395033n, 9967194951097567535n, 9420804127960246895n, 12458993688871959419n, 7164319141522920715n, 15573742111089949274n, 4343712908476262990n, 9733588819431218296n, 7326506586225052273n, 12166986024289022870n, 9158133232781315341n, 15208732530361278588n, 2224294504121868368n, 9505457831475799117n, 10613556101930943538n, 11881822289344748896n, 17878631145841067327n, 14852277861680936121n, 3901544858591782542n, 9282673663550585075n, 13967680582688333849n, 11603342079438231344n, 12847914709933029407n, 14504177599297789180n, 16059893387416286759n, 18130221999122236476n, 1628122660560806833n, 11331388749451397797n, 10240948699705280078n, 14164235936814247246n, 17412871893058988002n, 17705294921017809058n, 12542717829468959195n, 11065809325636130661n, 12450884661845487401n, 13832261657045163327n, 1728547772024695539n, 17290327071306454158n, 15995742770313033136n, 10806454419566533849n, 5385653213018257806n, 13508068024458167311n, 11343752534700210161n, 16885085030572709139n, 9568004649947874797n, 10553178144107943212n, 3674159897003727796n, 13191472680134929015n, 4592699871254659745n, 16489340850168661269n, 1129188820640936778n, 10305838031355413293n, 3011586022114279438n, 12882297539194266616n, 8376168546070237202n, 16102871923992833270n, 10470210682587796502n, 10064294952495520794n, 1932195658189984910n, 12580368690619400992n, 11638616609592256945n, 15725460863274251240n, 14548270761990321182n, 9828413039546407025n, 9092669226243950738n, 12285516299433008781n, 15977522551232326327n, 15356895374291260977n, 6136845133758244197n, 9598059608932038110n, 15364743254667372383n, 11997574511165047638n, 9982557031479439671n, 14996968138956309548n, 3254824252494523781n, 9373105086847693467n, 11257637194663853171n, 11716381358559616834n, 9460360474902428559n, 14645476698199521043n, 2602078556773259891n, 18306845872749401303n, 17087656251248738576n, 11441778670468375814n, 17597314184671543466n, 14302223338085469768n, 12773270693984653525n, 17877779172606837210n, 15966588367480816906n, 11173611982879273256n, 14590803748102898470n, 13967014978599091570n, 18238504685128623088n, 17458768723248864463n, 13574758819556003052n, 10911730452030540289n, 15401753289863583763n, 13639663065038175362n, 5417133557047315992n, 17049578831297719202n, 15994788983163920798n, 10655986769561074501n, 14608429132904838403n, 13319983461951343127n, 4425478360848884291n, 16649979327439178909n, 920161932633717460n, 10406237079649486818n, 2880944217109767365n, 13007796349561858522n, 12824552308241985014n, 16259745436952323153n, 6807318348447705459n, 10162340898095201970n, 15783789013848285672n, 12702926122619002463n, 10506364230455581282n, 15878657653273753079n, 8521269269642088699n, 9924161033296095674n, 12243322321167387293n, 12405201291620119593n, 6080780864604458308n, 15506501614525149491n, 12212662099182960789n, 9691563509078218432n, 5327070802775656541n, 12114454386347773040n, 6658838503469570676n, 15143067982934716300n, 8323548129336963345n, 9464417489334197687n, 14425589617690377899n, 11830521861667747109n, 13420301003685584469n, 14788152327084683887n, 2940318199324816875n, 9242595204427927429n, 8755227902219092403n, 11553244005534909286n, 15555720896201253407n, 14441555006918636608n, 10221279083396790951n, 18051943758648295760n, 12776598854245988689n, 11282464849155184850n, 7985374283903742931n, 14103081061443981063n, 758345818024902856n, 17628851326804976328n, 14782990327813292282n, 11018032079253110205n, 9239368954883307676n, 13772540099066387756n, 16160897212031522499n, 17215675123832984696n, 1754377441329851508n, 10759796952395615435n, 1096485900831157192n, 13449746190494519293n, 15205665431321110202n, 16812182738118149117n, 5172023733869224041n, 10507614211323843198n, 5538357842881958977n, 13134517764154803997n, 16146319340457224530n, 16418147205193504997n, 6347841120289366950n, 10261342003245940623n, 6273243709394548296n, 12826677504057425779n, 3229868618315797466n, 16033346880071782223n, 17872393828176910545n, 10020841800044863889n, 18087775170251650946n, 12526052250056079862n, 8774660907532399971n, 15657565312570099828n, 1744954097560724156n, 9785978320356312392n, 10313968347830228405n, 12232472900445390490n, 12892460434787785506n, 15290591125556738113n, 6892203506629956075n, 9556619453472961320n, 15836842237712192307n, 11945774316841201651n, 1349308723430688768n, 14932217896051502063n, 15521693959570524672n, 9332636185032188789n, 16618587752372659776n, 11665795231290235987n, 6938176635183661008n, 14582244039112794984n, 4061034775552188356n, 18227805048890993730n, 5076293469440235445n, 11392378155556871081n, 7784369436827535057n, 14240472694446088851n, 14342147814461806725n, 17800590868057611064n, 13315998749649870503n, 11125369292536006915n, 8322499218531169064n, 13906711615670008644n, 5791438004736573426n, 17383389519587510805n, 7239297505920716783n, 10864618449742194253n, 6830403950414141941n, 13580773062177742816n, 13149690956445065330n, 16975966327722178520n, 16437113695556331663n, 10609978954826361575n, 10273196059722707289n, 13262473693532951969n, 8229809056225996208n, 16578092116916189961n, 14898947338709883164n, 10361307573072618726n, 2394313059052595121n, 12951634466340773407n, 12216263360670519709n, 16189543082925966759n, 10658643182410761733n, 10118464426828729224n, 13579181016647807939n, 12648080533535911530n, 16973976270809759924n, 15810100666919889413n, 11994098301657424097n, 9881312916824930883n, 9802154447749584012n, 12351641146031163604n, 7641007041259592112n, 15439551432538954505n, 9551258801574490140n, 9649719645336846565n, 17498751797052526097n, 12062149556671058207n, 8038381691033493909n, 15077686945838822759n, 5436291095364479483n];
var _M0FPC28internal7strconv12double__info = new _M0TPC28internal7strconv9FloatInfo(52, 11, -1023);
var _M0FPC28internal7strconv25min__exponent__fast__path = 18446744073709551594n;
var _M0FPC28internal7strconv25max__exponent__fast__path = 22n;
var _M0FPC28internal7strconv36max__exponent__disguised__fast__path = 37n;
var _M0FPC28internal7strconv25max__mantissa__fast__path = 9007199254740992n;
var _M0FPC28internal7strconv6powtab = [1, 3, 6, 9, 13, 16, 19, 23, 26, 29, 33, 36, 39, 43, 46, 49, 53, 56, 59];
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3692 = { _0: 0, _1: "" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3693 = { _0: 1, _1: "5" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3694 = { _0: 1, _1: "25" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3695 = { _0: 1, _1: "125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3696 = { _0: 2, _1: "625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3697 = { _0: 2, _1: "3125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3698 = { _0: 2, _1: "15625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3699 = { _0: 3, _1: "78125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3700 = { _0: 3, _1: "390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3701 = { _0: 3, _1: "1953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3702 = { _0: 4, _1: "9765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3703 = { _0: 4, _1: "48828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3704 = { _0: 4, _1: "244140625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3705 = { _0: 4, _1: "1220703125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3706 = { _0: 5, _1: "6103515625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3707 = { _0: 5, _1: "30517578125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3708 = { _0: 5, _1: "152587890625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3709 = { _0: 6, _1: "762939453125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3710 = { _0: 6, _1: "3814697265625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3711 = { _0: 6, _1: "19073486328125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3712 = { _0: 7, _1: "95367431640625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3713 = { _0: 7, _1: "476837158203125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3714 = { _0: 7, _1: "2384185791015625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3715 = { _0: 7, _1: "11920928955078125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3716 = { _0: 8, _1: "59604644775390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3717 = { _0: 8, _1: "298023223876953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3718 = { _0: 8, _1: "1490116119384765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3719 = { _0: 9, _1: "7450580596923828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3720 = { _0: 9, _1: "37252902984619140625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3721 = { _0: 9, _1: "186264514923095703125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3722 = { _0: 10, _1: "931322574615478515625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3723 = { _0: 10, _1: "4656612873077392578125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3724 = { _0: 10, _1: "23283064365386962890625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3725 = { _0: 10, _1: "116415321826934814453125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3726 = { _0: 11, _1: "582076609134674072265625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3727 = { _0: 11, _1: "2910383045673370361328125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3728 = { _0: 11, _1: "14551915228366851806640625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3729 = { _0: 12, _1: "72759576141834259033203125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3730 = { _0: 12, _1: "363797880709171295166015625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3731 = { _0: 12, _1: "1818989403545856475830078125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3732 = { _0: 13, _1: "9094947017729282379150390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3733 = { _0: 13, _1: "45474735088646411895751953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3734 = { _0: 13, _1: "227373675443232059478759765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3735 = { _0: 13, _1: "1136868377216160297393798828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3736 = { _0: 14, _1: "5684341886080801486968994140625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3737 = { _0: 14, _1: "28421709430404007434844970703125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3738 = { _0: 14, _1: "142108547152020037174224853515625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3739 = { _0: 15, _1: "710542735760100185871124267578125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3740 = { _0: 15, _1: "3552713678800500929355621337890625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3741 = { _0: 15, _1: "17763568394002504646778106689453125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3742 = { _0: 16, _1: "88817841970012523233890533447265625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3743 = { _0: 16, _1: "444089209850062616169452667236328125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3744 = { _0: 16, _1: "2220446049250313080847263336181640625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3745 = { _0: 16, _1: "11102230246251565404236316680908203125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3746 = { _0: 17, _1: "55511151231257827021181583404541015625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3747 = { _0: 17, _1: "277555756156289135105907917022705078125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3748 = { _0: 17, _1: "1387778780781445675529539585113525390625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3749 = { _0: 18, _1: "6938893903907228377647697925567626953125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3750 = { _0: 18, _1: "34694469519536141888238489627838134765625" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3751 = { _0: 18, _1: "173472347597680709441192448139190673828125" };
var _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3752 = { _0: 19, _1: "867361737988403547205962240695953369140625" };
var _M0FPC28internal7strconv19left__shift__cheats = [_M0FPC28internal7strconv19left__shift__cheatsN5tupleS3692, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3693, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3694, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3695, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3696, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3697, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3698, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3699, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3700, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3701, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3702, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3703, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3704, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3705, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3706, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3707, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3708, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3709, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3710, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3711, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3712, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3713, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3714, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3715, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3716, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3717, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3718, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3719, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3720, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3721, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3722, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3723, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3724, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3725, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3726, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3727, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3728, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3729, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3730, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3731, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3732, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3733, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3734, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3735, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3736, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3737, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3738, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3739, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3740, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3741, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3742, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3743, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3744, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3745, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3746, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3747, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3748, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3749, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3750, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3751, _M0FPC28internal7strconv19left__shift__cheatsN5tupleS3752];
var _M0FPC28internal7strconv10int__pow10 = [1n, 10n, 100n, 1000n, 10000n, 100000n, 1000000n, 10000000n, 100000000n, 1000000000n, 10000000000n, 100000000000n, 1000000000000n, 10000000000000n, 100000000000000n, 1000000000000000n];
var _M0FPC28internal7strconv5table = [1, 10, 100, 1000, 10000, 100000, 1000000, 10000000, 100000000, 1000000000, 10000000000, 100000000000, 1e+012, 1e+013, 1e+014, 1e+015, 1e+016, 1e+017, 1e+018, 1e+019, 1e+020, 1e+021, 1e+022, 0, 0, 0, 0, 0, 0, 0, 0, 0];
var _M0FPC28internal7strconv12checked__mulN6constrS3918 = 0n;
var _M0FPC14json4null = _M0DTPC14json4Json4Null__;
var _M0FPC14json17int__pow10__table = [1n, 10n, 100n, 1000n, 10000n, 100000n, 1000000n, 10000000n, 100000000n, 1000000000n, 10000000000n, 100000000000n, 1000000000000n, 10000000000000n, 100000000000000n, 1000000000000000n];
var _M0FPC14json12pow10__table = [1, 10, 100, 1000, 10000, 100000, 1000000, 10000000, 100000000, 1000000000, 10000000000, 100000000000, 1e+012, 1e+013, 1e+014, 1e+015, 1e+016, 1e+017, 1e+018, 1e+019, 1e+020, 1e+021, 1e+022, 0, 0, 0, 0, 0, 0, 0, 0, 0];
var _M0FPC14json12checked__mulN6constrS4287 = 0n;
var _M0FP221microscope0332_2dstar10metascreen15engine__version = "0.5.0";
var _M0FP221microscope0332_2dstar10metascreen14title__designsN5tupleS4981 = { _0: "randomized controlled trial", _1: 0 };
var _M0FP221microscope0332_2dstar10metascreen14title__designsN5tupleS4982 = { _0: "randomised controlled trial", _1: 0 };
var _M0FP221microscope0332_2dstar10metascreen14title__designsN5tupleS4983 = { _0: "randomized clinical trial", _1: 0 };
var _M0FP221microscope0332_2dstar10metascreen14title__designsN5tupleS4984 = { _0: "randomised clinical trial", _1: 0 };
var _M0FP221microscope0332_2dstar10metascreen14title__designsN5tupleS4985 = { _0: "retrospective cohort", _1: 1 };
var _M0FP221microscope0332_2dstar10metascreen14title__designsN5tupleS4986 = { _0: "retrospective cohort study", _1: 1 };
var _M0FP221microscope0332_2dstar10metascreen14title__designsN5tupleS4987 = { _0: "systematic review", _1: 2 };
var _M0FP221microscope0332_2dstar10metascreen14title__designsN5tupleS4988 = { _0: "meta-analysis", _1: 2 };
var _M0FP221microscope0332_2dstar10metascreen14title__designsN5tupleS4989 = { _0: "systematic review and meta-analysis", _1: 2 };
var _M0FP221microscope0332_2dstar10metascreen14title__designsN5tupleS4990 = { _0: "systematic review and meta-analyses", _1: 2 };
var _M0FP221microscope0332_2dstar10metascreen14title__designsN5tupleS4991 = { _0: "qualitative study", _1: 3 };
var _M0FP221microscope0332_2dstar10metascreen14title__designsN5tupleS4992 = { _0: "case report", _1: 4 };
var _M0FP221microscope0332_2dstar10metascreen14title__designs = new _M0TPB5ArrayGUsRP221microscope0332_2dstar10metascreen11StudyDesignEE([_M0FP221microscope0332_2dstar10metascreen14title__designsN5tupleS4981, _M0FP221microscope0332_2dstar10metascreen14title__designsN5tupleS4982, _M0FP221microscope0332_2dstar10metascreen14title__designsN5tupleS4983, _M0FP221microscope0332_2dstar10metascreen14title__designsN5tupleS4984, _M0FP221microscope0332_2dstar10metascreen14title__designsN5tupleS4985, _M0FP221microscope0332_2dstar10metascreen14title__designsN5tupleS4986, _M0FP221microscope0332_2dstar10metascreen14title__designsN5tupleS4987, _M0FP221microscope0332_2dstar10metascreen14title__designsN5tupleS4988, _M0FP221microscope0332_2dstar10metascreen14title__designsN5tupleS4989, _M0FP221microscope0332_2dstar10metascreen14title__designsN5tupleS4990, _M0FP221microscope0332_2dstar10metascreen14title__designsN5tupleS4991, _M0FP221microscope0332_2dstar10metascreen14title__designsN5tupleS4992], 12);
var _M0FP221microscope0332_2dstar10metascreen17abstract__designsN5tupleS4993 = { _0: "we randomly assigned ", _1: 0 };
var _M0FP221microscope0332_2dstar10metascreen17abstract__designsN5tupleS4994 = { _0: "we randomly allocated ", _1: 0 };
var _M0FP221microscope0332_2dstar10metascreen17abstract__designsN5tupleS4995 = { _0: "we conducted a randomized controlled trial", _1: 0 };
var _M0FP221microscope0332_2dstar10metascreen17abstract__designsN5tupleS4996 = { _0: "we conducted a randomised controlled trial", _1: 0 };
var _M0FP221microscope0332_2dstar10metascreen17abstract__designsN5tupleS4997 = { _0: "we conducted a retrospective cohort study", _1: 1 };
var _M0FP221microscope0332_2dstar10metascreen17abstract__designsN5tupleS4998 = { _0: "we conducted a systematic review", _1: 2 };
var _M0FP221microscope0332_2dstar10metascreen17abstract__designsN5tupleS4999 = { _0: "we performed a systematic review", _1: 2 };
var _M0FP221microscope0332_2dstar10metascreen17abstract__designsN5tupleS5000 = { _0: "we conducted a qualitative study", _1: 3 };
var _M0FP221microscope0332_2dstar10metascreen17abstract__designsN5tupleS5001 = { _0: "we report a case of ", _1: 4 };
var _M0FP221microscope0332_2dstar10metascreen17abstract__designs = new _M0TPB5ArrayGUsRP221microscope0332_2dstar10metascreen11StudyDesignEE([_M0FP221microscope0332_2dstar10metascreen17abstract__designsN5tupleS4993, _M0FP221microscope0332_2dstar10metascreen17abstract__designsN5tupleS4994, _M0FP221microscope0332_2dstar10metascreen17abstract__designsN5tupleS4995, _M0FP221microscope0332_2dstar10metascreen17abstract__designsN5tupleS4996, _M0FP221microscope0332_2dstar10metascreen17abstract__designsN5tupleS4997, _M0FP221microscope0332_2dstar10metascreen17abstract__designsN5tupleS4998, _M0FP221microscope0332_2dstar10metascreen17abstract__designsN5tupleS4999, _M0FP221microscope0332_2dstar10metascreen17abstract__designsN5tupleS5000, _M0FP221microscope0332_2dstar10metascreen17abstract__designsN5tupleS5001], 9);
var _M0FP221microscope0332_2dstar10metascreen5scaleN5tupleS6004 = { _0: "days", _1: 1 };
var _M0FP221microscope0332_2dstar10metascreen5scaleN6constrS6005 = _M0FP221microscope0332_2dstar10metascreen5scaleN5tupleS6004;
var _M0FP221microscope0332_2dstar10metascreen5scaleN5tupleS6006 = { _0: "days", _1: 7 };
var _M0FP221microscope0332_2dstar10metascreen5scaleN6constrS6007 = _M0FP221microscope0332_2dstar10metascreen5scaleN5tupleS6006;
var _M0FP221microscope0332_2dstar10metascreen5scaleN5tupleS6008 = { _0: "calendar", _1: 1 };
var _M0FP221microscope0332_2dstar10metascreen5scaleN6constrS6009 = _M0FP221microscope0332_2dstar10metascreen5scaleN5tupleS6008;
var _M0FP221microscope0332_2dstar10metascreen5scaleN5tupleS6010 = { _0: "calendar", _1: 12 };
var _M0FP221microscope0332_2dstar10metascreen5scaleN6constrS6011 = _M0FP221microscope0332_2dstar10metascreen5scaleN5tupleS6010;
var _M0FP221microscope0332_2dstar10metascreen5scaleN5tupleS6012 = { _0: "mass_per_kg", _1: 1 };
var _M0FP221microscope0332_2dstar10metascreen5scaleN6constrS6013 = _M0FP221microscope0332_2dstar10metascreen5scaleN5tupleS6012;
var _M0FP221microscope0332_2dstar10metascreen5scaleN5tupleS6014 = { _0: "mass", _1: 1 };
var _M0FP221microscope0332_2dstar10metascreen5scaleN6constrS6015 = _M0FP221microscope0332_2dstar10metascreen5scaleN5tupleS6014;
var _M0FP221microscope0332_2dstar10metascreen5scaleN5tupleS6016 = { _0: "persons", _1: 1 };
var _M0FP221microscope0332_2dstar10metascreen5scaleN6constrS6017 = _M0FP221microscope0332_2dstar10metascreen5scaleN5tupleS6016;
var _M0FP221microscope0332_2dstar10metascreen5scaleN5tupleS6018 = { _0: "radiation", _1: 1000 };
var _M0FP221microscope0332_2dstar10metascreen5scaleN6constrS6019 = _M0FP221microscope0332_2dstar10metascreen5scaleN5tupleS6018;
var _M0FP221microscope0332_2dstar10metascreen5scaleN5tupleS6020 = { _0: "radiation", _1: 10 };
var _M0FP221microscope0332_2dstar10metascreen5scaleN6constrS6021 = _M0FP221microscope0332_2dstar10metascreen5scaleN5tupleS6020;
var _M0FP221microscope0332_2dstar10metascreen5scaleN5tupleS6022 = { _0: "radiation", _1: 1 };
var _M0FP221microscope0332_2dstar10metascreen5scaleN6constrS6023 = _M0FP221microscope0332_2dstar10metascreen5scaleN5tupleS6022;
var _M0FP221microscope0332_2dstar10metascreen5scaleN5tupleS6024 = { _0: "mass", _1: 1000000 };
var _M0FP221microscope0332_2dstar10metascreen5scaleN6constrS6025 = _M0FP221microscope0332_2dstar10metascreen5scaleN5tupleS6024;
var _M0FP221microscope0332_2dstar10metascreen5scaleN5tupleS6026 = { _0: "mass", _1: 1000 };
var _M0FP221microscope0332_2dstar10metascreen5scaleN6constrS6027 = _M0FP221microscope0332_2dstar10metascreen5scaleN5tupleS6026;
var _M0FP221microscope0332_2dstar10metascreen5scaleN5tupleS6028 = { _0: "mass_per_kg", _1: 1000 };
var _M0FP221microscope0332_2dstar10metascreen5scaleN6constrS6029 = _M0FP221microscope0332_2dstar10metascreen5scaleN5tupleS6028;
var _M0FP221microscope0332_2dstar10metascreen5scaleN5tupleS6030 = { _0: "percent", _1: 1 };
var _M0FP221microscope0332_2dstar10metascreen5scaleN6constrS6031 = _M0FP221microscope0332_2dstar10metascreen5scaleN5tupleS6030;
var _M0FP221microscope0332_2dstar10metascreen5scaleN5tupleS6032 = { _0: "percent", _1: 100 };
var _M0FP221microscope0332_2dstar10metascreen5scaleN6constrS6033 = _M0FP221microscope0332_2dstar10metascreen5scaleN5tupleS6032;
var _M0FP221microscope0332_2dstar10metascreen8deferredN6constrS6390 = "cross_record";
var _M0FP221microscope0332_2dstar10metascreen8deferredN6constrS6391 = "extraction";
var _M0FP221microscope0332_2dstar10metascreen8deferredN6constrS6392 = "fulltext_deferred";
var _M0FP221microscope0332_2dstar10metascreen14triage__actionN6constrS6927 = 0;
var _M0FP221microscope0332_2dstar10metascreen14triage__actionN6constrS6928 = 1;
var _M0FP221microscope0332_2dstar10metascreen14triage__actionN6constrS6929 = 2;
var _M0FPB4seed = _M0FPB12random__seed();
var _M0FPC28internal7strconv17parse__scientificN8exp__numS3790 = 0n;
var _M0MPC16string6String4trimN6recordS1533 = new _M0TPC16string10StringView("\t\n\r ", 0, 4);
var _M0MPC16string10StringView4trimN6recordS1526 = new _M0TPC16string10StringView("\t\n\r ", 0, 4);
var _M0MPC16string10StringView4findN6constrS1066 = 0;
var _M0FP221microscope0332_2dstar10metascreen4readN6recordS7129 = new _M0TP221microscope0332_2dstar10metascreen15ValidationError("payload_limit", "$");
var _M0FP221microscope0332_2dstar10metascreen10read__ruleN6recordS7131 = new _M0TP221microscope0332_2dstar10metascreen15ValidationError("invalid_rule", "ir.rules");
var _M0FP221microscope0332_2dstar10metascreen11build__treeN6recordS5862 = new _M0TP221microscope0332_2dstar10metascreen15ValidationError("invalid_tree", "ir.tree");
var _M0FP221microscope0332_2dstar10metascreen11build__treeN6recordS5863 = new _M0TP221microscope0332_2dstar10metascreen15ValidationError("invalid_tree", "ir.tree");
var _M0FP221microscope0332_2dstar10metascreen18prepare__screeningN6recordS7172 = new _M0TP221microscope0332_2dstar10metascreen15ValidationError("invalid_input", "$");
var _M0FP221microscope0332_2dstar10metascreen17quantity__literalN6recordS6345 = new _M0TPC16string10StringView("n=", 0, 2);
var _M0FP221microscope0332_2dstar10metascreen17quantity__literalN6recordS6346 = new _M0TPC16string10StringView("N=", 0, 2);
var _M0FP221microscope0332_2dstar10metascreen14failed__leavesN6constrS6694 = 1;
var _M0FP221microscope0332_2dstar10metascreen14run__screeningN6recordS7192 = new _M0TP221microscope0332_2dstar10metascreen15ValidationError("invalid_evaluation_input", "$");
var _M0FP221microscope0332_2dstar10metascreen14run__screeningN6recordS7193 = new _M0TP221microscope0332_2dstar10metascreen15ValidationError("invalid_program", "$");
var _M0MP221microscope0332_2dstar10metascreen12CandidateSet5exactN6constrS7294 = 1000;
var _M0FP221microscope0332_2dstar10metascreen21identify__declarationN6recordS7412 = new _M0TPC16string10StringView(".", 0, 1);
var _M0FP221microscope0332_2dstar10metascreen21identify__declarationN6recordS7413 = new _M0TPC16string10StringView(" ", 0, 1);
function _M0MPC15array5Array6bufferGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(self) {
  return self.buf;
}
function _M0MPC15array5Array6bufferGiE(self) {
  return self.buf;
}
function _M0MPC15array5Array6bufferGRP221microscope0332_2dstar10metascreen11StudyDesignE(self) {
  return self.buf;
}
function _M0MPC16string10StringView12unsafe__view(self, start, end) {
  return new _M0TPC16string10StringView(self.str, self.start + start | 0, self.start + end | 0);
}
function _M0FPB4rotl(x, r) {
  return x << r | (x >>> (32 - r | 0) | 0);
}
function _M0FPB13consume4__acc(acc, input) {
  return Math.imul(_M0FPB4rotl((acc >>> 0) + ((Math.imul(input, -1028477379) | 0) >>> 0) | 0, 17), 668265263) | 0;
}
function _M0MPB6Hasher8consume4(self, input) {
  self.acc = _M0FPB13consume4__acc(self.acc, input);
}
function _M0MPB6Hasher13combine__uint(self, value) {
  self.acc = (self.acc >>> 0) + (4 >>> 0) | 0;
  _M0MPB6Hasher8consume4(self, value);
}
function _M0MPB18UninitializedArray6lengthGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(self) {
  return self.length;
}
function _M0MPB18UninitializedArray6lengthGiE(self) {
  return self.length;
}
function _M0MPB18UninitializedArray6lengthGRP221microscope0332_2dstar10metascreen11StudyDesignE(self) {
  return self.length;
}
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP221microscope0332_2dstar10metascreen15AtomicCriterionEE(dst, dst_offset, src, src_offset, len) {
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
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len) {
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
function _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP221microscope0332_2dstar10metascreen11StudyDesignEE(dst, dst_offset, src, src_offset, len) {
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
function _M0MPB18UninitializedArray12unsafe__blitGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP221microscope0332_2dstar10metascreen15AtomicCriterionEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray12unsafe__blitGRP221microscope0332_2dstar10metascreen11StudyDesignE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGRP221microscope0332_2dstar10metascreen11StudyDesignEE(dst, dst_offset, src, src_offset, len);
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGiE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0MPB18UninitializedArray23unsafe__make__and__blitGRP221microscope0332_2dstar10metascreen11StudyDesignE(src, allocate_len, src_offset, dst_offset, blit_len) {
  const dst = new Array(allocate_len);
  _M0MPB18UninitializedArray12unsafe__blitGRP221microscope0332_2dstar10metascreen11StudyDesignE(dst, dst_offset, src, src_offset, blit_len);
  return dst;
}
function _M0FPB11range__fits(offset, len, length) {
  return offset >= 0 && offset <= (length - len | 0);
}
function _M0MPB13StringBuilder13write__objectGiE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGiE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGsE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGsE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB13StringBuilder13write__objectGdE(self, obj) {
  _M0IP016_24default__implPB4Show6outputGdE(obj, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(src, allocate_len, len, src_offset, dst_offset) {
  if (allocate_len >= 0 && (len >= 0 && (_M0FPB11range__fits(src_offset, len, _M0MPB18UninitializedArray6lengthGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(src)) && _M0FPB11range__fits(dst_offset, len, allocate_len)))) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(src, allocate_len, src_offset, dst_offset, len);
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
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, _M0MPB18UninitializedArray6lengthGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(src));
    return $panic(_M0MPB13StringBuilder10to__string(_string_builder));
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(src, allocate_len, len, src_offset, dst_offset) {
  if (allocate_len >= 0 && (len >= 0 && (_M0FPB11range__fits(src_offset, len, _M0MPB18UninitializedArray6lengthGiE(src)) && _M0FPB11range__fits(dst_offset, len, allocate_len)))) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGiE(src, allocate_len, src_offset, dst_offset, len);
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
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, _M0MPB18UninitializedArray6lengthGiE(src));
    return $panic(_M0MPB13StringBuilder10to__string(_string_builder));
  }
}
function _M0MPB18UninitializedArray23make__and__blit_2einnerGRP221microscope0332_2dstar10metascreen11StudyDesignE(src, allocate_len, len, src_offset, dst_offset) {
  if (allocate_len >= 0 && (len >= 0 && (_M0FPB11range__fits(src_offset, len, _M0MPB18UninitializedArray6lengthGRP221microscope0332_2dstar10metascreen11StudyDesignE(src)) && _M0FPB11range__fits(dst_offset, len, allocate_len)))) {
    return _M0MPB18UninitializedArray23unsafe__make__and__blitGRP221microscope0332_2dstar10metascreen11StudyDesignE(src, allocate_len, src_offset, dst_offset, len);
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
    _M0MPB13StringBuilder13write__objectGiE(_string_builder, _M0MPB18UninitializedArray6lengthGRP221microscope0332_2dstar10metascreen11StudyDesignE(src));
    return $panic(_M0MPB13StringBuilder10to__string(_string_builder));
  }
}
function _M0MPC13int3Int16unsafe__to__char(self) {
  return self;
}
function _M0MPC14byte4Byte8to__char(self) {
  return self;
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
function _M0FPB32code__point__of__surrogate__pair(leading, trailing) {
  return (((Math.imul(leading - 55296 | 0, 1024) | 0) + trailing | 0) - 56320 | 0) + 65536 | 0;
}
function _M0MPC16uint166UInt1616unsafe__to__char(self) {
  return self;
}
function _M0MPC16string6String16unsafe__char__at(self, index) {
  const c1 = self.charCodeAt(index);
  if (_M0MPC16uint166UInt1622is__leading__surrogate(c1)) {
    const c2 = self.charCodeAt(index + 1 | 0);
    return _M0FPB32code__point__of__surrogate__pair(c1, c2);
  } else {
    return _M0MPC16uint166UInt1616unsafe__to__char(c1);
  }
}
function _M0IPC14byte4BytePB3Add3add(self, that) {
  return (self + that | 0) & 255;
}
function _M0IPC14byte4BytePB3Div3div(self, that) {
  if (that === 0) {
    $panic();
  }
  return (self / that | 0) & 255;
}
function _M0IPC14byte4BytePB3Mod3mod(self, that) {
  if (that === 0) {
    $panic();
  }
  return (self % that | 0) & 255;
}
function _M0IPC14byte4BytePB3Sub3sub(self, that) {
  return (self - that | 0) & 255;
}
function _M0MPC14byte4Byte7to__hexN14to__hex__digitS600(i) {
  return i < 10 ? _M0MPC14byte4Byte8to__char(_M0IPC14byte4BytePB3Add3add(i, 48)) : _M0MPC14byte4Byte8to__char(_M0IPC14byte4BytePB3Sub3sub(_M0IPC14byte4BytePB3Add3add(i, 97), 10));
}
function _M0MPC14byte4Byte7to__hex(b) {
  const _self = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  _M0IPB13StringBuilderPB6Logger11write__char(_self, _M0MPC14byte4Byte7to__hexN14to__hex__digitS600(_M0IPC14byte4BytePB3Div3div(b, 16)));
  _M0IPB13StringBuilderPB6Logger11write__char(_self, _M0MPC14byte4Byte7to__hexN14to__hex__digitS600(_M0IPC14byte4BytePB3Mod3mod(b, 16)));
  return _M0MPB13StringBuilder10to__string(_self);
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
function _M0MPC16string10StringView6length(self) {
  return self.end - self.start | 0;
}
function _M0MPC16uint646UInt648to__byte(self) {
  return (Number(BigInt.asIntN(32, self)) | 0) & 255;
}
function _M0MPC16uint646UInt647mul__hi(self, other) {
  const a_lo = BigInt.asUintN(64, self & _M0MPC16uint646UInt647mul__hiN4maskS620);
  const a_hi = BigInt.asUintN(64, BigInt.asUintN(64, self) >> BigInt(32 & 63));
  const b_lo = BigInt.asUintN(64, other & _M0MPC16uint646UInt647mul__hiN4maskS620);
  const b_hi = BigInt.asUintN(64, BigInt.asUintN(64, other) >> BigInt(32 & 63));
  const x = BigInt.asUintN(64, a_lo * b_lo);
  const y = BigInt.asUintN(64, BigInt.asUintN(64, a_hi * b_lo) + BigInt.asUintN(64, BigInt.asUintN(64, x) >> BigInt(32 & 63)));
  const z = BigInt.asUintN(64, BigInt.asUintN(64, a_lo * b_hi) + BigInt.asUintN(64, y & _M0MPC16uint646UInt647mul__hiN4maskS620));
  return BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, a_hi * b_hi) + BigInt.asUintN(64, BigInt.asUintN(64, y) >> BigInt(32 & 63))) + BigInt.asUintN(64, BigInt.asUintN(64, z) >> BigInt(32 & 63)));
}
function _M0MPC16uint166UInt166UInt16(self) {
  return self;
}
function _M0IPC16uint166UInt16PB7Compare7compare(self, that) {
  return $compare_int(self, that);
}
function _M0MPB6Hasher12combine__int(self, value) {
  _M0MPB6Hasher13combine__uint(self, value);
}
function _M0MPC16uint166UInt168to__uint(self) {
  return self;
}
function _M0MPB6Hasher7combineGUsRP221microscope0332_2dstar10metascreen5ScopeEE(self, value) {
  _M0IPC15tuple6Tuple2PB4Hash13hash__combineGsRP221microscope0332_2dstar10metascreen5ScopeE(value, self);
}
function _M0MPB6Hasher7combineGUsiEE(self, value) {
  _M0IPC15tuple6Tuple2PB4Hash13hash__combineGsiE(value, self);
}
function _M0MPB6Hasher7combineGUiiEE(self, value) {
  _M0IPC15tuple6Tuple2PB4Hash13hash__combineGiiE(value, self);
}
function _M0MPB6Hasher7combineGUccEE(self, value) {
  _M0IPC15tuple6Tuple2PB4Hash13hash__combineGccE(value, self);
}
function _M0MPB6Hasher7combineGcE(self, value) {
  _M0IPC14char4CharPB4Hash13hash__combine(value, self);
}
function _M0MPB6Hasher7combineGRP221microscope0332_2dstar10metascreen5ScopeE(self, value) {
  _M0IP221microscope0332_2dstar10metascreen5ScopePB4Hash13hash__combine(value, self);
}
function _M0MPB6Hasher7combineGiE(self, value) {
  _M0IPC13int3IntPB4Hash13hash__combine(value, self);
}
function _M0MPB6Hasher7combineGsE(self, value) {
  _M0IPC16string6StringPB4Hash13hash__combine(value, self);
}
function _M0IPC15tuple6Tuple2PB4Hash13hash__combineGsiE(self, hasher) {
  const _a = self._0;
  const _b = self._1;
  _M0MPB6Hasher7combineGsE(hasher, _a);
  _M0MPB6Hasher7combineGiE(hasher, _b);
}
function _M0IPC15tuple6Tuple2PB4Hash13hash__combineGiiE(self, hasher) {
  const _a = self._0;
  const _b = self._1;
  _M0MPB6Hasher7combineGiE(hasher, _a);
  _M0MPB6Hasher7combineGiE(hasher, _b);
}
function _M0IPC15tuple6Tuple2PB4Hash13hash__combineGccE(self, hasher) {
  const _a = self._0;
  const _b = self._1;
  _M0MPB6Hasher7combineGcE(hasher, _a);
  _M0MPB6Hasher7combineGcE(hasher, _b);
}
function _M0IPC15tuple6Tuple2PB4Hash13hash__combineGsRP221microscope0332_2dstar10metascreen5ScopeE(self, hasher) {
  const _a = self._0;
  const _b = self._1;
  _M0MPB6Hasher7combineGsE(hasher, _a);
  _M0MPB6Hasher7combineGRP221microscope0332_2dstar10metascreen5ScopeE(hasher, _b);
}
function _M0IPC15tuple6Tuple2PB2Eq5equalGddE(self, other) {
  return self._0 === other._0 && self._1 === other._1;
}
function _M0IPC15tuple6Tuple2PB2Eq5equalGsiE(self, other) {
  return self._0 === other._0 && self._1 === other._1;
}
function _M0IPC15tuple6Tuple2PB2Eq5equalGiiE(self, other) {
  return self._0 === other._0 && self._1 === other._1;
}
function _M0IPC15tuple6Tuple2PB2Eq5equalGccE(self, other) {
  return self._0 === other._0 && self._1 === other._1;
}
function _M0IPC15tuple6Tuple2PB2Eq5equalGsRP221microscope0332_2dstar10metascreen5ScopeE(self, other) {
  return self._0 === other._0 && _M0IP221microscope0332_2dstar10metascreen5ScopePB2Eq5equal(self._1, other._1);
}
function _M0IP016_24default__implPB2Eq10not__equalGORP221microscope0332_2dstar10metascreen10TruthValueE(x, y) {
  return !_M0IPC16option6OptionPB2Eq5equalGRP221microscope0332_2dstar10metascreen10TruthValueE(x, y);
}
function _M0IP016_24default__implPB2Eq10not__equalGRP221microscope0332_2dstar10metascreen12TriageActionE(x, y) {
  return !_M0IP221microscope0332_2dstar10metascreen12TriageActionPB2Eq5equal(x, y);
}
function _M0IP016_24default__implPB2Eq10not__equalGRP221microscope0332_2dstar10metascreen10TruthValueE(x, y) {
  return !_M0IP221microscope0332_2dstar10metascreen10TruthValuePB2Eq5equal(x, y);
}
function _M0IP016_24default__implPB2Eq10not__equalGORP221microscope0332_2dstar10metascreen5ScopeE(x, y) {
  return !_M0IPC16option6OptionPB2Eq5equalGRP221microscope0332_2dstar10metascreen5ScopeE(x, y);
}
function _M0IP016_24default__implPB2Eq10not__equalGOsE(x, y) {
  return !_M0IPC16option6OptionPB2Eq5equalGsE(x, y);
}
function _M0IP016_24default__implPB2Eq10not__equalGRP221microscope0332_2dstar10metascreen5ScopeE(x, y) {
  return !_M0IP221microscope0332_2dstar10metascreen5ScopePB2Eq5equal(x, y);
}
function _M0IP016_24default__implPB2Eq10not__equalGRPC14json4JsonE(x, y) {
  return !_M0IPC14json4JsonPB2Eq5equal(x, y);
}
function _M0IP016_24default__implPB2Eq10not__equalGsE(x, y) {
  return !(x === y);
}
function _M0IP016_24default__implPB2Eq10not__equalGRP221microscope0332_2dstar10metascreen11StudyDesignE(x, y) {
  return !_M0IP221microscope0332_2dstar10metascreen11StudyDesignPB2Eq5equal(x, y);
}
function _M0IP016_24default__implPB2Eq10not__equalGbE(x, y) {
  return !(x === y);
}
function _M0IP016_24default__implPB7Compare2leGsE(x, y) {
  return _M0IPC16string6StringPB7Compare7compare(x, y) <= 0;
}
function _M0MPB6Hasher14Hasher_2einner(seed) {
  return new _M0TPB6Hasher((seed >>> 0) + (374761393 >>> 0) | 0);
}
function _M0MPB6Hasher6Hasher(seed$46$opt) {
  let seed;
  if (seed$46$opt === undefined) {
    seed = _M0FPB4seed;
  } else {
    const _Some = seed$46$opt;
    seed = _Some;
  }
  return _M0MPB6Hasher14Hasher_2einner(seed);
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
function _M0MPB6Hasher8finalize(self) {
  return _M0FPB13finalize__acc(self.acc);
}
function _M0IP016_24default__implPB4Hash4hashGUsRP221microscope0332_2dstar10metascreen5ScopeEE(self) {
  const h = _M0MPB6Hasher6Hasher(undefined);
  _M0MPB6Hasher7combineGUsRP221microscope0332_2dstar10metascreen5ScopeEE(h, self);
  return _M0MPB6Hasher8finalize(h);
}
function _M0IP016_24default__implPB4Hash4hashGUsiEE(self) {
  const h = _M0MPB6Hasher6Hasher(undefined);
  _M0MPB6Hasher7combineGUsiEE(h, self);
  return _M0MPB6Hasher8finalize(h);
}
function _M0IP016_24default__implPB4Hash4hashGUiiEE(self) {
  const h = _M0MPB6Hasher6Hasher(undefined);
  _M0MPB6Hasher7combineGUiiEE(h, self);
  return _M0MPB6Hasher8finalize(h);
}
function _M0IP016_24default__implPB4Hash4hashGUccEE(self) {
  const h = _M0MPB6Hasher6Hasher(undefined);
  _M0MPB6Hasher7combineGUccEE(h, self);
  return _M0MPB6Hasher8finalize(h);
}
function _M0IP016_24default__implPB6Logger28write__string__interpolationGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0IP016_24default__implPB6Logger5writeGRPB13StringBuilderE(self, show) {
  show.method_table.method_0(show.self, { self: self, method_table: _M0FP092moonbitlang_2fcore_2fbuiltin_2fStringBuilder_24as_24_40moonbitlang_2fcore_2fbuiltin_2eLogger });
}
function _M0MPC16string6String21clamped__view_2einner(self, start, end) {
  const len = self.length;
  const lo = _M0MPC16string6String28unsafe__clamp__start__offset(self, 0, len, start);
  let hi;
  if (end === undefined) {
    hi = len;
  } else {
    const _Some = end;
    const _e = _Some;
    hi = _M0MPC16string6String26unsafe__clamp__end__offset(self, 0, lo, len, _e);
  }
  return new _M0TPC16string10StringView(self, lo, hi);
}
function _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(self, value, start, len) {
  const _bind = start + len | 0;
  const _bind$2 = value.length;
  const _bind$3 = _M0MPC16string6String28unsafe__clamp__start__offset(value, 0, _bind$2, start);
  const _bind$4 = _M0MPC16string6String26unsafe__clamp__end__offset(value, 0, _bind$3, _bind$2, _bind);
  _M0IPB13StringBuilderPB6Logger11write__view(self, new _M0TPC16string10StringView(value, _bind$3, _bind$4));
}
function _M0MPC16string10StringView4data(self) {
  return self.str;
}
function _M0MPC16string10StringView13start__offset(self) {
  return self.start;
}
function _M0IP016_24default__implPB4Show6outputGiE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC13int3IntPB4Show10to__string(self));
}
function _M0IP016_24default__implPB4Show6outputGsE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC16string6StringPB4Show10to__string(self));
}
function _M0IP016_24default__implPB4Show6outputGdE(self, logger) {
  logger.method_table.method_0(logger.self, _M0IPC16double6DoublePB4Show10to__string(self));
}
function _M0MPB4Iter4nextGUsRP221microscope0332_2dstar10metascreen5ScopeEE(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === undefined) {
    self.size_hint = _M0MPB4Iter4nextN6constrS745GUsRP221microscope0332_2dstar10metascreen5ScopeEE;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS744GUsRP221microscope0332_2dstar10metascreen5ScopeEE;
    }
  }
  return result;
}
function _M0MPB4Iter4nextGcE(self) {
  const _func = self.f;
  const result = _func();
  const _bind = self.size_hint;
  if (result === -1) {
    self.size_hint = _M0MPB4Iter4nextN6constrS769GcE;
  } else {
    if (_bind === undefined) {
    } else {
      const _Some = _bind;
      const _n = _Some;
      self.size_hint = _n > 0 ? _n - 1 | 0 : _M0MPB4Iter4nextN6constrS768GcE;
    }
  }
  return result;
}
function _M0MPC13int3Int18to__string_2einner(self, radix) {
  return _M0FPB19int__to__string__js(self, radix);
}
function _M0MPB4Iter4IterGUsRP221microscope0332_2dstar10metascreen5ScopeEE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS826GUsRP221microscope0332_2dstar10metascreen5ScopeEE;
  }
  return new _M0TPB4IterGUsRP221microscope0332_2dstar10metascreen5ScopeEE(f, size_hint$2);
}
function _M0MPB4Iter4IterGcE(f, size_hint) {
  let size_hint$2;
  if (size_hint === undefined) {
    size_hint$2 = undefined;
  } else {
    const _Some = size_hint;
    const _n = _Some;
    size_hint$2 = _n > 0 ? _n : _M0MPB4Iter4IterN6constrS844GcE;
  }
  return new _M0TPB4IterGcE(f, size_hint$2);
}
function _M0MPC15array10FixedArray5makeiGkE(length, value) {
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
function _M0MPC16string10StringView11code__units(self) {
  const _bind = _M0MPC15array10FixedArray5makeiGkE(self.str.length, (i) => self.str.charCodeAt(i));
  const _bind$2 = self.start;
  const _bind$3 = self.end;
  const _bind$4 = _bind.length;
  const _bind$5 = _bind$2 < 0 ? 0 : _bind$2 > _bind$4 ? _bind$4 : _bind$2;
  const _bind$6 = _bind$3 < 0 ? 0 : _bind$3 > _bind$4 ? _bind$4 : _bind$3;
  return new _M0TPB9ArrayViewGkE(_bind, _bind$5, _bind$6 > _bind$5 ? _bind$6 : _bind$5);
}
function _M0MPC16string10StringView9to__owned(self) {
  return self.str.substring(self.start, self.end);
}
function _M0MPC16string6String20unsafe__range__equal(self, start, other, other_start, len) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      if (self.charCodeAt(start + i | 0) === other.charCodeAt(other_start + i | 0)) {
      } else {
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
function _M0IPC16string10StringViewPB2Eq5equal(self, other) {
  const len = self.end - self.start | 0;
  if (len === (other.end - other.start | 0)) {
    if (self.str === other.str && self.start === other.start) {
      return true;
    }
    return _M0MPC16string6String20unsafe__range__equal(self.str, self.start, other.str, other.start, len);
  } else {
    return false;
  }
}
function _M0MPC16string6String28unsafe__exact__start__offset(self, base, end_bound, start) {
  const len = end_bound - base | 0;
  if (start >= 0 && start <= len) {
    const pos = base + start | 0;
    if (start > 0 && start < len) {
      if (!_M0MPC16uint166UInt1623is__trailing__surrogate(self.charCodeAt(pos))) {
      } else {
        $panic();
      }
    }
    return pos;
  } else {
    return $panic();
  }
}
function _M0MPC16string6String26unsafe__exact__end__offset(self, base, lo, end_bound, end) {
  const rel_lo = lo - base | 0;
  const len = end_bound - base | 0;
  if (end >= rel_lo && end <= len) {
    const pos = base + end | 0;
    if (end > rel_lo && end < len) {
      if (!_M0MPC16uint166UInt1623is__trailing__surrogate(self.charCodeAt(pos))) {
      } else {
        $panic();
      }
    }
    return pos;
  } else {
    return $panic();
  }
}
function _M0MPC16string6String24char__length__ge_2einner(self, len, start, end) {
  let end$2;
  if (end === undefined) {
    end$2 = self.length;
  } else {
    const _Some = end;
    end$2 = _Some;
  }
  let _tmp = start;
  let _tmp$2 = 0;
  while (true) {
    const index = _tmp;
    const count = _tmp$2;
    if (index < end$2 && count < len) {
      const c1 = self.charCodeAt(index);
      if (_M0MPC16uint166UInt1622is__leading__surrogate(c1) && (index + 1 | 0) < end$2) {
        const c2 = self.charCodeAt(index + 1 | 0);
        if (_M0MPC16uint166UInt1623is__trailing__surrogate(c2)) {
          _tmp = index + 2 | 0;
          _tmp$2 = count + 1 | 0;
          continue;
        } else {
          $panic("invalid surrogate pair");
        }
      }
      _tmp = index + 1 | 0;
      _tmp$2 = count + 1 | 0;
      continue;
    } else {
      return count >= len;
    }
  }
}
function _M0MPC16string6String31offset__of__nth__char__backward(self, n, start_offset, end_offset) {
  let _tmp = end_offset;
  let _tmp$2 = 0;
  while (true) {
    const utf16_offset = _tmp;
    const char_count = _tmp$2;
    if ((utf16_offset - 1 | 0) >= start_offset && char_count < n) {
      const c = self.charCodeAt(utf16_offset - 1 | 0);
      if (_M0MPC16uint166UInt1623is__trailing__surrogate(c)) {
        _tmp = utf16_offset - 2 | 0;
        _tmp$2 = char_count + 1 | 0;
        continue;
      } else {
        _tmp = utf16_offset - 1 | 0;
        _tmp$2 = char_count + 1 | 0;
        continue;
      }
    } else {
      return char_count < n || utf16_offset < start_offset ? undefined : utf16_offset;
    }
  }
}
function _M0MPC16string6String30offset__of__nth__char__forward(self, n, start_offset, end_offset) {
  if (start_offset >= 0 && start_offset <= end_offset) {
    let _tmp = start_offset;
    let _tmp$2 = 0;
    while (true) {
      const utf16_offset = _tmp;
      const char_count = _tmp$2;
      if (utf16_offset < end_offset && char_count < n) {
        const c = self.charCodeAt(utf16_offset);
        if (_M0MPC16uint166UInt1622is__leading__surrogate(c)) {
          _tmp = utf16_offset + 2 | 0;
          _tmp$2 = char_count + 1 | 0;
          continue;
        } else {
          _tmp = utf16_offset + 1 | 0;
          _tmp$2 = char_count + 1 | 0;
          continue;
        }
      } else {
        return char_count < n || utf16_offset >= end_offset ? undefined : utf16_offset;
      }
    }
  } else {
    return $panic("Invalid start index");
  }
}
function _M0MPC16string6String29offset__of__nth__char_2einner(self, i, start, end) {
  let end$2;
  if (end === undefined) {
    end$2 = self.length;
  } else {
    const _Some = end;
    end$2 = _Some;
  }
  return i >= 0 ? _M0MPC16string6String30offset__of__nth__char__forward(self, i, start, end$2) : i < (start - end$2 | 0) ? undefined : _M0MPC16string6String31offset__of__nth__char__backward(self, -i | 0, start, end$2);
}
function _M0IPB13StringBuilderPB6Logger11write__view(self, str) {
  self.val = `${self.val}${_M0MPC16string10StringView9to__owned(str)}`;
}
function _M0FPB19kmp__failure__table(pattern) {
  const m = pattern.end - pattern.start | 0;
  const table = $make_array_len_and_init(m, 0);
  let k = 0;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < m) {
      const c = pattern.str.charCodeAt(pattern.start + i | 0);
      while (true) {
        if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
          const _tmp$2 = k - 1 | 0;
          k = _tmp$2 >>> 0 < table.length ? table[_tmp$2] : $oob();
          continue;
        } else {
          break;
        }
      }
      if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
        k = k + 1 | 0;
      }
      if (i >>> 0 < table.length) {
        table[i] = k;
      } else {
        $oob();
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return table;
}
function _M0FPB24find__pattern__kmp__from(target, pattern, start) {
  const n = target.end - target.start | 0;
  const m = pattern.end - pattern.start | 0;
  const table = _M0FPB19kmp__failure__table(pattern);
  let k = 0;
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < n) {
      const c = target.str.charCodeAt(target.start + i | 0);
      while (true) {
        if (k > 0 && c !== pattern.str.charCodeAt(pattern.start + k | 0)) {
          const _tmp$2 = k - 1 | 0;
          k = _tmp$2 >>> 0 < table.length ? table[_tmp$2] : $oob();
          continue;
        } else {
          break;
        }
      }
      if (c === pattern.str.charCodeAt(pattern.start + k | 0)) {
        k = k + 1 | 0;
      }
      if (k === m) {
        return (i - m | 0) + 1 | 0;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return undefined;
}
function _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    if (pos < candidate_end) {
      if (data.charCodeAt(pos) === first && data.charCodeAt(pos + last_offset | 0) === last) {
        return pos;
      }
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return -1;
    }
  }
}
function _M0FPB42find__two__anchor__candidate__from__string(data, start, candidate_end, first, last_offset, last) {
  return _M0FPB36find__two__anchor__candidate__scalar(data, start, candidate_end, first, last_offset, last);
}
function _M0FPB21string__ranges__equal(left, left_start, right, right_start, length) {
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < length) {
      if (left.charCodeAt(left_start + i | 0) !== right.charCodeAt(right_start + i | 0)) {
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
function _M0FPB29two__anchor__should__fallback(failures, scanned) {
  if (failures > 64) {
    return true;
  } else {
    if (8 === 0) {
      $panic();
    }
    return failures > (4 + (scanned / 8 | 0) | 0);
  }
}
function _M0FPB22find__by__two__anchors(target, pattern) {
  const target_len = target.end - target.start | 0;
  const pattern_len = pattern.end - pattern.start | 0;
  const target_start = _M0MPC16string10StringView13start__offset(target);
  const pattern_start = _M0MPC16string10StringView13start__offset(pattern);
  const last_offset = pattern_len - 1 | 0;
  const candidate_end = ((target_start + target_len | 0) - pattern_len | 0) + 1 | 0;
  const first = pattern.str.charCodeAt(pattern.start);
  const last = pattern.str.charCodeAt(pattern.start + last_offset | 0);
  const middle_len = last_offset - 1 | 0;
  let _tmp = target_start;
  let _tmp$2 = 0;
  while (true) {
    const pos = _tmp;
    const failures = _tmp$2;
    if (pos < candidate_end) {
      const found = _M0FPB42find__two__anchor__candidate__from__string(_M0MPC16string10StringView4data(target), pos, candidate_end, first, last_offset, last);
      if (found < 0) {
        return undefined;
      }
      if (_M0FPB21string__ranges__equal(_M0MPC16string10StringView4data(target), found + 1 | 0, _M0MPC16string10StringView4data(pattern), pattern_start + 1 | 0, middle_len)) {
        return found - target_start | 0;
      }
      const failures$2 = failures + 1 | 0;
      const scanned = found - target_start | 0;
      if (_M0FPB29two__anchor__should__fallback(failures$2, scanned)) {
        return _M0FPB24find__pattern__kmp__from(target, pattern, scanned + 1 | 0);
      }
      _tmp = found + 1 | 0;
      _tmp$2 = failures$2;
      continue;
    } else {
      return undefined;
    }
  }
}
function _M0FPB13find__pattern(target, pattern) {
  if ((pattern.end - pattern.start | 0) <= 250) {
    const target_start = _M0MPC16string10StringView13start__offset(target);
    const pattern_start = _M0MPC16string10StringView13start__offset(pattern);
    const found = _M0FPB13js__index__of(_M0MPC16string10StringView4data(target), target_start, target_start + (target.end - target.start | 0) | 0, _M0FPB13js__substring(_M0MPC16string10StringView4data(pattern), pattern_start, pattern_start + (pattern.end - pattern.start | 0) | 0));
    return found < 0 ? undefined : found - target_start | 0;
  } else {
    return _M0FPB22find__by__two__anchors(target, pattern);
  }
}
function _M0FPB24find__code__unit__scalar(data, start, end, code) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    if (pos < end) {
      if (data.charCodeAt(pos) === code) {
        return pos;
      }
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return -1;
    }
  }
}
function _M0FPB30find__code__unit__from__string(data, start, end, code) {
  return (end - start | 0) <= 8 ? _M0FPB24find__code__unit__scalar(data, start, end, code) : _M0FPB13js__index__of(data, start, end, _M0FPB22js__code__unit__string(code));
}
function _M0FPB28find__code__unit__from__view(target, start, end, code) {
  const target_start = _M0MPC16string10StringView13start__offset(target);
  const found = _M0FPB30find__code__unit__from__string(_M0MPC16string10StringView4data(target), target_start + start | 0, target_start + end | 0, code);
  return found < 0 ? -1 : found - target_start | 0;
}
function _M0MPC16string10StringView16find__code__unit(self, code) {
  const found = _M0FPB28find__code__unit__from__view(self, 0, self.end - self.start | 0, code);
  return found < 0 ? undefined : found;
}
function _M0MPC16string10StringView4find(self, str) {
  const pattern_len = str.end - str.start | 0;
  switch (pattern_len) {
    case 0: {
      return _M0MPC16string10StringView4findN6constrS1066;
    }
    case 1: {
      return _M0MPC16string10StringView16find__code__unit(self, str.str.charCodeAt(str.start));
    }
    default: {
      return pattern_len > (self.end - self.start | 0) ? undefined : _M0FPB13find__pattern(self, str);
    }
  }
}
function _M0IPC16string6StringPB4Show10to__string(self) {
  return self;
}
function _M0MPC16string6String6repeat(self, n) {
  if (n < 0) {
    return $panic("negative repeat count");
  } else {
    if (n === 0) {
      return "";
    } else {
      if (n === 1) {
        return self;
      } else {
        const len = self.length;
        const total = Math.imul(len, n) | 0;
        let _tmp;
        if (len === 0) {
          _tmp = true;
        } else {
          if (n === 0) {
            $panic();
          }
          _tmp = (total / n | 0) === len;
        }
        if (_tmp) {
          const buf = _M0MPB13StringBuilder21StringBuilder_2einner(total);
          const str = _M0IPC16string6StringPB4Show10to__string(self);
          let _tmp$2 = 0;
          while (true) {
            const _ = _tmp$2;
            if (_ < n) {
              _M0IPB13StringBuilderPB6Logger13write__string(buf, str);
              _tmp$2 = _ + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          return _M0MPB13StringBuilder10to__string(buf);
        } else {
          return $panic("repeat result too large");
        }
      }
    }
  }
}
function _M0MPC14char4Char10utf16__len(self) {
  const code = self;
  return code <= 65535 ? 1 : 2;
}
function _M0MPC16string10StringView8find__by(self, pred) {
  const _bind = self.str;
  const _bind$2 = self.start;
  const _bind$3 = self.end;
  let _tmp = _bind$2;
  let _tmp$2 = 0;
  while (true) {
    const _string_index = _tmp;
    const offset = _tmp$2;
    if (_string_index < _bind$3) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$4 = _bind.charCodeAt(_string_index);
        if (_bind$4 >= 55296 && _bind$4 <= 56319 && (_string_index + 1 | 0) < _bind$3) {
          const _bind$5 = _bind.charCodeAt(_string_index + 1 | 0);
          if (_bind$5 >= 56320 && _bind$5 <= 57343) {
            _decoded_next_string_index = _string_index + 2 | 0;
            _decoded_char = _M0MPC13int3Int16unsafe__to__char((((Math.imul(_bind$4 - 55296 | 0, 1024) | 0) + _bind$5 | 0) - 56320 | 0) + 65536 | 0);
            break _L;
          } else {
            _decoded_next_string_index = _string_index + 1 | 0;
            _decoded_char = _M0MPC13int3Int16unsafe__to__char(_bind$4);
            break _L;
          }
        } else {
          _decoded_next_string_index = _string_index + 1 | 0;
          _decoded_char = _M0MPC13int3Int16unsafe__to__char(_bind$4);
          break _L;
        }
      }
      if (pred(_decoded_char)) {
        return offset;
      }
      _tmp = _decoded_next_string_index;
      _tmp$2 = offset + _M0MPC14char4Char10utf16__len(_decoded_char) | 0;
      continue;
    } else {
      return undefined;
    }
  }
}
function _M0MPC16string6String8find__by(self, pred) {
  return _M0MPC16string10StringView8find__by(new _M0TPC16string10StringView(self, 0, self.length), pred);
}
function _M0MPC16string10StringView11has__suffix(self, str) {
  const self_len = self.end - self.start | 0;
  const str_len = str.end - str.start | 0;
  if (str_len <= self_len) {
    const start = self_len - str_len | 0;
    return str_len === 0 || self.str.charCodeAt(self.start + start | 0) === str.str.charCodeAt(str.start) ? _M0MPC16string6String20unsafe__range__equal(self.str, self.start + start | 0, str.str, str.start, str_len) : false;
  } else {
    return false;
  }
}
function _M0MPC16string6String11has__suffix(self, str) {
  return _M0MPC16string10StringView11has__suffix(new _M0TPC16string10StringView(self, 0, self.length), str);
}
function _M0MPC16string10StringView11has__prefix(self, str) {
  const str_len = str.end - str.start | 0;
  return str_len <= (self.end - self.start | 0) ? (str_len === 0 || self.str.charCodeAt(self.start) === str.str.charCodeAt(str.start) ? _M0MPC16string6String20unsafe__range__equal(self.str, self.start, str.str, str.start, str_len) : false) : false;
}
function _M0MPC16string6String11has__prefix(self, str) {
  return _M0MPC16string10StringView11has__prefix(new _M0TPC16string10StringView(self, 0, self.length), str);
}
function _M0MPC16string10StringView13strip__suffix(self, suffix) {
  const self_len = self.end - self.start | 0;
  const suffix_len = suffix.end - suffix.start | 0;
  return self_len >= suffix_len && _M0IPC16string10StringViewPB2Eq5equal(_M0MPC16string10StringView12unsafe__view(self, self_len - suffix_len | 0, self.end - self.start | 0), suffix) ? _M0MPC16string10StringView12unsafe__view(self, 0, self_len - suffix_len | 0) : undefined;
}
function _M0MPC16string6String13strip__suffix(self, suffix) {
  return _M0MPC16string10StringView13strip__suffix(new _M0TPC16string10StringView(self, 0, self.length), suffix);
}
function _M0MPC16string10StringView13strip__prefix(self, prefix) {
  const prefix_len = prefix.end - prefix.start | 0;
  return (self.end - self.start | 0) >= prefix_len && _M0IPC16string10StringViewPB2Eq5equal(_M0MPC16string10StringView12unsafe__view(self, 0, prefix_len), prefix) ? _M0MPC16string10StringView12unsafe__view(self, prefix_len, self.end - self.start | 0) : undefined;
}
function _M0MPC16string6String13strip__prefix(self, prefix) {
  return _M0MPC16string10StringView13strip__prefix(new _M0TPC16string10StringView(self, 0, self.length), prefix);
}
function _M0MPC15array5Array13Array_2einnerGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(capacity) {
  return capacity >= 0 ? (capacity === 0 ? new _M0TPB5ArrayGRP221microscope0332_2dstar10metascreen12EvidenceSpanE([], 0) : new _M0TPB5ArrayGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(new Array(capacity), 0)) : $panic("capacity must be non-negative");
}
function _M0MPC15array5Array13Array_2einnerGiE(capacity) {
  return capacity >= 0 ? (capacity === 0 ? new _M0TPB5ArrayGiE([], 0) : new _M0TPB5ArrayGiE(new Array(capacity), 0)) : $panic("capacity must be non-negative");
}
function _M0MPC15array5Array6lengthGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(self) {
  return self.len;
}
function _M0MPC15array5Array6lengthGiE(self) {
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
function _M0MPC15array5Array8capacityGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(self) {
  return _M0MPC15array5Array6bufferGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(self).length;
}
function _M0MPC15array5Array8capacityGiE(self) {
  return _M0MPC15array5Array6bufferGiE(self).length;
}
function _M0MPC15array5Array8capacityGRP221microscope0332_2dstar10metascreen11StudyDesignE(self) {
  return _M0MPC15array5Array6bufferGRP221microscope0332_2dstar10metascreen11StudyDesignE(self).length;
}
function _M0MPC15array5Array14resize__bufferGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGiE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGiE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array14resize__bufferGRP221microscope0332_2dstar10metascreen11StudyDesignE(self, new_capacity) {
  const old_buf = self.buf;
  self.buf = [];
  const len = self.len;
  const copy_len = len < new_capacity ? len : new_capacity;
  const new_buf = _M0MPB18UninitializedArray23make__and__blit_2einnerGRP221microscope0332_2dstar10metascreen11StudyDesignE(old_buf, new_capacity, copy_len, 0, 0);
  self.buf = new_buf;
}
function _M0MPC15array5Array7reallocGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(self, new_cap);
}
function _M0MPC15array5Array7reallocGiE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGiE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGiE(self, new_cap);
}
function _M0MPC15array5Array7reallocGRP221microscope0332_2dstar10metascreen11StudyDesignE(self, required) {
  const old_cap = _M0MPC15array5Array8capacityGRP221microscope0332_2dstar10metascreen11StudyDesignE(self);
  const new_cap = _M0FPB23array__growth__capacity(old_cap, self.len, required);
  _M0MPC15array5Array14resize__bufferGRP221microscope0332_2dstar10metascreen11StudyDesignE(self, new_cap);
}
function _M0MPC15array5Array4pushGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(self, value) {
  if (self.len === _M0MPC15array5Array6bufferGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(self).length) {
    _M0MPC15array5Array7reallocGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGiE(self, value) {
  if (self.len === _M0MPC15array5Array6bufferGiE(self).length) {
    _M0MPC15array5Array7reallocGiE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0MPC15array5Array4pushGRP221microscope0332_2dstar10metascreen11StudyDesignE(self, value) {
  if (self.len === _M0MPC15array5Array6bufferGRP221microscope0332_2dstar10metascreen11StudyDesignE(self).length) {
    _M0MPC15array5Array7reallocGRP221microscope0332_2dstar10metascreen11StudyDesignE(self, self.len + 1 | 0);
  }
  const length = self.len;
  self.buf[length] = value;
  self.len = length + 1 | 0;
}
function _M0FPB36string__contains__code__unit__scalar(str, start, end, code) {
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      if (str.charCodeAt(i) === code) {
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
function _M0FPB28string__contains__code__unit(str, start, end, code) {
  return _M0FPB36string__contains__code__unit__scalar(str, start, end, code);
}
function _M0MPC16string10StringView20contains__code__unit(self, code) {
  return _M0FPB28string__contains__code__unit(self.str, self.start, self.end, code);
}
function _M0MPC16string10StringView8contains(self, str) {
  const _bind = str.end - str.start | 0;
  switch (_bind) {
    case 0: {
      return true;
    }
    case 1: {
      return _M0MPC16string10StringView20contains__code__unit(self, str.str.charCodeAt(str.start));
    }
    default: {
      const _bind$2 = _M0MPC16string10StringView4find(self, str);
      return !(_bind$2 === undefined);
    }
  }
}
function _M0MPC16string6String8contains(self, str) {
  return _M0MPC16string10StringView8contains(new _M0TPC16string10StringView(self, 0, self.length), str);
}
function _M0MPC14char4Char8to__uint(self) {
  return self;
}
function _M0FPB23build__ascii__char__set(chars) {
  let bits0 = 0;
  let bits1 = 0;
  let bits2 = 0;
  let bits3 = 0;
  const _bind = chars.str;
  const _bind$2 = chars.start;
  const _bind$3 = chars.end;
  let _tmp = _bind$2;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind$3) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$4 = _bind.charCodeAt(_string_index);
        if (_bind$4 >= 55296 && _bind$4 <= 56319 && (_string_index + 1 | 0) < _bind$3) {
          const _bind$5 = _bind.charCodeAt(_string_index + 1 | 0);
          if (_bind$5 >= 56320 && _bind$5 <= 57343) {
            _decoded_next_string_index = _string_index + 2 | 0;
            _decoded_char = _M0MPC13int3Int16unsafe__to__char((((Math.imul(_bind$4 - 55296 | 0, 1024) | 0) + _bind$5 | 0) - 56320 | 0) + 65536 | 0);
            break _L;
          } else {
            _decoded_next_string_index = _string_index + 1 | 0;
            _decoded_char = _M0MPC13int3Int16unsafe__to__char(_bind$4);
            break _L;
          }
        } else {
          _decoded_next_string_index = _string_index + 1 | 0;
          _decoded_char = _M0MPC13int3Int16unsafe__to__char(_bind$4);
          break _L;
        }
      }
      const code = _M0MPC14char4Char8to__uint(_decoded_char);
      if (code >>> 0 < 128 >>> 0) {
        const bit = 1 << (code & 31);
        const _bind$4 = code >>> 5 | 0;
        switch (_bind$4) {
          case 0: {
            bits0 = bits0 | bit;
            break;
          }
          case 1: {
            bits1 = bits1 | bit;
            break;
          }
          case 2: {
            bits2 = bits2 | bit;
            break;
          }
          default: {
            bits3 = bits3 | bit;
          }
        }
      } else {
        return undefined;
      }
      _tmp = _decoded_next_string_index;
      continue;
    } else {
      break;
    }
  }
  return { _0: bits0, _1: bits1, _2: bits2, _3: bits3 };
}
function _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, code) {
  if (code >>> 0 < 128 >>> 0) {
    const bit = 1 << (code & 31);
    const _bind = code >>> 5 | 0;
    switch (_bind) {
      case 0: {
        return (bits0 & bit) !== 0;
      }
      case 1: {
        return (bits1 & bit) !== 0;
      }
      case 2: {
        return (bits2 & bit) !== 0;
      }
      default: {
        return (bits3 & bit) !== 0;
      }
    }
  } else {
    return false;
  }
}
function _M0FPB34string__trim__start__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3) {
  let _tmp = start;
  while (true) {
    const pos = _tmp;
    if (pos < end && _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, _M0MPC16uint166UInt168to__uint(str.charCodeAt(pos)))) {
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return pos;
    }
  }
}
function _M0FPB32string__trim__end__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3) {
  let _tmp = end;
  while (true) {
    const pos = _tmp;
    if (pos > start && _M0FPB26ascii__char__set__contains(bits0, bits1, bits2, bits3, _M0MPC16uint166UInt168to__uint(str.charCodeAt(pos - 1 | 0)))) {
      _tmp = pos - 1 | 0;
      continue;
    } else {
      return pos;
    }
  }
}
function _M0FPB26string__trim__start__ascii(str, start, end, _chars, bits0, bits1, bits2, bits3) {
  return _M0FPB34string__trim__start__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3);
}
function _M0FPB24string__trim__end__ascii(str, start, end, _chars, bits0, bits1, bits2, bits3) {
  return _M0FPB32string__trim__end__ascii__scalar(str, start, end, bits0, bits1, bits2, bits3);
}
function _M0MPC16string10StringView14contains__char(self, c) {
  const len = self.end - self.start | 0;
  if (len > 0) {
    const c$2 = c;
    if (c$2 >= 0 && c$2 <= 65535) {
      return _M0MPC16string10StringView20contains__code__unit(self, c$2 & 65535);
    } else {
      if (c$2 < 0) {
        return false;
      } else {
        if (len >= 2) {
          const adj = c$2 - 65536 | 0;
          const high = 55296 + (adj >> 10) | 0;
          if (high <= 65535) {
            const high$2 = high & 65535;
            const low = (56320 + (adj & 1023) | 0) & 65535;
            let _tmp = 0;
            while (true) {
              const i = _tmp;
              if (i < (len - 1 | 0)) {
                if (self.str.charCodeAt(self.start + i | 0) === high$2) {
                  if (self.str.charCodeAt(self.start + (i + 1 | 0) | 0) === low) {
                    return true;
                  }
                  _tmp = i + 2 | 0;
                  continue;
                }
                _tmp = i + 1 | 0;
                continue;
              } else {
                break;
              }
            }
          } else {
            return false;
          }
        } else {
          return false;
        }
      }
    }
    return false;
  } else {
    return false;
  }
}
function _M0MPC16string10StringView24trim__start__with__chars(self, chars) {
  let _tmp = self;
  while (true) {
    const x = _tmp;
    if ((x.end - x.start | 0) === 0) {
      return x;
    } else {
      const _c = _M0MPC16string6String16unsafe__char__at(x.str, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, 0, x.start, x.end));
      const _tmp$2 = x.str;
      const _bind = _M0MPC16string6String29offset__of__nth__char_2einner(x.str, 1, x.start, x.end);
      let _tmp$3;
      if (_bind === undefined) {
        _tmp$3 = x.end;
      } else {
        const _Some = _bind;
        _tmp$3 = _Some;
      }
      const _x = new _M0TPC16string10StringView(_tmp$2, _tmp$3, x.end);
      if (_M0MPC16string10StringView14contains__char(chars, _c)) {
        _tmp = _x;
        continue;
      } else {
        return x;
      }
    }
  }
}
function _M0MPC16string10StringView22trim__end__with__chars(self, chars) {
  let _tmp = self;
  while (true) {
    const x = _tmp;
    if ((x.end - x.start | 0) === 0) {
      return x;
    } else {
      const _c = _M0MPC16string6String16unsafe__char__at(x.str, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, -1, x.start, x.end));
      const _x = new _M0TPC16string10StringView(x.str, x.start, _M0MPC16string6String29offset__of__nth__char_2einner(x.str, -1, x.start, x.end));
      if (_M0MPC16string10StringView14contains__char(chars, _c)) {
        _tmp = _x;
        continue;
      } else {
        return x;
      }
    }
  }
}
function _M0MPC16string10StringView12trim_2einner(self, chars) {
  const _bind = _M0FPB23build__ascii__char__set(chars);
  if (_bind === undefined) {
    return _M0MPC16string10StringView22trim__end__with__chars(_M0MPC16string10StringView24trim__start__with__chars(self, chars), chars);
  } else {
    const _Some = _bind;
    const _x = _Some;
    const _bits0 = _x._0;
    const _bits1 = _x._1;
    const _bits2 = _x._2;
    const _bits3 = _x._3;
    const start = _M0FPB26string__trim__start__ascii(self.str, self.start, self.end, chars, _bits0, _bits1, _bits2, _bits3);
    const end = _M0FPB24string__trim__end__ascii(self.str, start, self.end, chars, _bits0, _bits1, _bits2, _bits3);
    return new _M0TPC16string10StringView(self.str, start, end);
  }
}
function _M0MPC16string10StringView4trim(self, chars$46$opt) {
  let chars;
  if (chars$46$opt === undefined) {
    chars = _M0MPC16string10StringView4trimN6recordS1526;
  } else {
    const _Some = chars$46$opt;
    chars = _Some;
  }
  return _M0MPC16string10StringView12trim_2einner(self, chars);
}
function _M0MPC16string6String12trim_2einner(self, chars) {
  return _M0MPC16string10StringView12trim_2einner(new _M0TPC16string10StringView(self, 0, self.length), chars);
}
function _M0MPC16string6String4trim(self, chars$46$opt) {
  let chars;
  if (chars$46$opt === undefined) {
    chars = _M0MPC16string6String4trimN6recordS1533;
  } else {
    const _Some = chars$46$opt;
    chars = _Some;
  }
  return _M0MPC16string6String12trim_2einner(self, chars);
}
function _M0MPC16string10StringView9is__empty(self) {
  return (self.end - self.start | 0) === 0;
}
function _M0MPC16string6String9is__empty(self) {
  return self === "";
}
function _M0MPC16string6String4iter(self) {
  const len = self.length;
  const index = new _M0TPB8MutLocalGiE(0);
  return _M0MPB4Iter4IterGcE(() => {
    if (index.val < len) {
      const c1 = self.charCodeAt(index.val);
      if (_M0MPC16uint166UInt1622is__leading__surrogate(c1) && (index.val + 1 | 0) < len) {
        const c2 = self.charCodeAt(index.val + 1 | 0);
        if (_M0MPC16uint166UInt1623is__trailing__surrogate(c2)) {
          const c = _M0FPB32code__point__of__surrogate__pair(c1, c2);
          index.val = index.val + 2 | 0;
          return c;
        }
      }
      index.val = index.val + 1 | 0;
      return _M0MPC16uint166UInt1616unsafe__to__char(c1);
    } else {
      return -1;
    }
  }, undefined);
}
function _M0MPC16string10StringView11split__once(self, needle) {
  const _bind = _M0MPC16string10StringView4find(self, needle);
  if (_bind === undefined) {
    return undefined;
  } else {
    const _Some = _bind;
    const _index = _Some;
    return { _0: _M0MPC16string10StringView12unsafe__view(self, 0, _index), _1: _M0MPC16string10StringView12unsafe__view(self, _index + (needle.end - needle.start | 0) | 0, self.end - self.start | 0) };
  }
}
function _M0MPC16string6String11split__once(self, needle) {
  return _M0MPC16string10StringView11split__once(new _M0TPC16string10StringView(self, 0, self.length), needle);
}
function _M0MPC14char4Char20is__ascii__uppercase(self) {
  return self >= 65 && self <= 90;
}
function _M0MPC16string10StringView9to__lower(self) {
  const _bind = _M0MPC16string10StringView8find__by(self, (c) => _M0MPC14char4Char20is__ascii__uppercase(c));
  if (_bind === undefined) {
    return self;
  } else {
    const _Some = _bind;
    const _idx = _Some;
    const buf = _M0MPB13StringBuilder21StringBuilder_2einner(self.end - self.start | 0);
    const head = _M0MPC16string10StringView12unsafe__view(self, 0, _idx);
    _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(buf, _M0MPC16string10StringView4data(head), _M0MPC16string10StringView13start__offset(head), head.end - head.start | 0);
    const _bind$2 = _M0MPC16string10StringView12unsafe__view(self, _idx, self.end - self.start | 0);
    const _bind$3 = _bind$2.str;
    const _bind$4 = _bind$2.start;
    const _bind$5 = _bind$2.end;
    let _tmp = _bind$4;
    while (true) {
      const _string_index = _tmp;
      if (_string_index < _bind$5) {
        let _decoded_next_string_index;
        let _decoded_char;
        _L: {
          const _bind$6 = _bind$3.charCodeAt(_string_index);
          if (_bind$6 >= 55296 && _bind$6 <= 56319 && (_string_index + 1 | 0) < _bind$5) {
            const _bind$7 = _bind$3.charCodeAt(_string_index + 1 | 0);
            if (_bind$7 >= 56320 && _bind$7 <= 57343) {
              _decoded_next_string_index = _string_index + 2 | 0;
              _decoded_char = _M0MPC13int3Int16unsafe__to__char((((Math.imul(_bind$6 - 55296 | 0, 1024) | 0) + _bind$7 | 0) - 56320 | 0) + 65536 | 0);
              break _L;
            } else {
              _decoded_next_string_index = _string_index + 1 | 0;
              _decoded_char = _M0MPC13int3Int16unsafe__to__char(_bind$6);
              break _L;
            }
          } else {
            _decoded_next_string_index = _string_index + 1 | 0;
            _decoded_char = _M0MPC13int3Int16unsafe__to__char(_bind$6);
            break _L;
          }
        }
        if (_M0MPC14char4Char20is__ascii__uppercase(_decoded_char)) {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char + 32 | 0);
        } else {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
        }
        _tmp = _decoded_next_string_index;
        continue;
      } else {
        break;
      }
    }
    const _bind$6 = _M0MPB13StringBuilder10to__string(buf);
    return new _M0TPC16string10StringView(_bind$6, 0, _bind$6.length);
  }
}
function _M0MPC16string6String9to__lower(self) {
  const _bind = _M0MPC16string6String8find__by(self, (c) => _M0MPC14char4Char20is__ascii__uppercase(c));
  if (_bind === undefined) {
    return self;
  } else {
    const _Some = _bind;
    const _idx = _Some;
    const buf = _M0MPB13StringBuilder21StringBuilder_2einner(self.length);
    const head = new _M0TPC16string10StringView(self, 0, _idx);
    _M0IP016_24default__implPB6Logger16write__substringGRPB13StringBuilderE(buf, _M0MPC16string10StringView4data(head), _M0MPC16string10StringView13start__offset(head), _idx);
    const _bind_end = self.length;
    let _tmp = _idx;
    while (true) {
      const _string_index = _tmp;
      if (_string_index < _bind_end) {
        let _decoded_next_string_index;
        let _decoded_char;
        _L: {
          const _bind$2 = self.charCodeAt(_string_index);
          if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind_end) {
            const _bind$3 = self.charCodeAt(_string_index + 1 | 0);
            if (_bind$3 >= 56320 && _bind$3 <= 57343) {
              _decoded_next_string_index = _string_index + 2 | 0;
              _decoded_char = _M0MPC13int3Int16unsafe__to__char((((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0);
              break _L;
            } else {
              _decoded_next_string_index = _string_index + 1 | 0;
              _decoded_char = _M0MPC13int3Int16unsafe__to__char(_bind$2);
              break _L;
            }
          } else {
            _decoded_next_string_index = _string_index + 1 | 0;
            _decoded_char = _M0MPC13int3Int16unsafe__to__char(_bind$2);
            break _L;
          }
        }
        if (_M0MPC14char4Char20is__ascii__uppercase(_decoded_char)) {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char + 32 | 0);
        } else {
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _decoded_char);
        }
        _tmp = _decoded_next_string_index;
        continue;
      } else {
        break;
      }
    }
    return _M0MPB13StringBuilder10to__string(buf);
  }
}
function _M0MPC16string10StringView3get(self, idx) {
  return idx >= 0 && idx < (self.end - self.start | 0) ? self.str.charCodeAt(self.start + idx | 0) : -1;
}
function _M0MPC16string10StringView9get__char(self, idx) {
  if (idx >= 0 && idx < (self.end - self.start | 0)) {
    const c = self.str.charCodeAt(self.start + idx | 0);
    if (_M0MPC16uint166UInt1622is__leading__surrogate(c)) {
      if ((idx + 1 | 0) < (self.end - self.start | 0)) {
        const next = self.str.charCodeAt(self.start + (idx + 1 | 0) | 0);
        return _M0MPC16uint166UInt1623is__trailing__surrogate(next) ? _M0FPB32code__point__of__surrogate__pair(c, next) : -1;
      } else {
        return -1;
      }
    } else {
      return _M0MPC16uint166UInt1623is__trailing__surrogate(c) ? -1 : _M0MPC16uint166UInt1616unsafe__to__char(c);
    }
  } else {
    return -1;
  }
}
function _M0IPC16string6StringPB7Compare7compare(self, other) {
  const len = self.length;
  const _bind = $compare_int(len, other.length);
  if (_bind === 0) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < len) {
        const x = self.charCodeAt(i);
        const y = other.charCodeAt(i);
        if (x !== y) {
          return x < y ? -1 : 1;
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return 0;
  } else {
    return _bind;
  }
}
function _M0IPC13int3IntPB4Show10to__string(self) {
  return _M0MPC13int3Int18to__string_2einner(self, 10);
}
function _M0MPC15array9ArrayView4iterGRPC14json4JsonE(self) {
  const i = new _M0TPB8MutLocalGiE(0);
  const len = self.end - self.start | 0;
  return _M0MPB4Iter4IterGUsRP221microscope0332_2dstar10metascreen5ScopeEE(() => {
    if (i.val < len) {
      const elem = self.buf[self.start + i.val | 0];
      i.val = i.val + 1 | 0;
      return elem;
    } else {
      return undefined;
    }
  }, len);
}
function _M0MPC15array5Array4iterGRPC14json4JsonE(self) {
  return _M0MPC15array9ArrayView4iterGRPC14json4JsonE(new _M0TPB9ArrayViewGRPC14json4JsonE(self.buf, 0, self.len));
}
function _M0MPC15array13ReadOnlyArray2atGUisEE(self, index) {
  return index >>> 0 < self.length ? self[index] : $oob();
}
function _M0MPC15array13ReadOnlyArray2atGiE(self, index) {
  return index >>> 0 < self.length ? self[index] : $oob();
}
function _M0MPC15array13ReadOnlyArray2atGdE(self, index) {
  return index >>> 0 < self.length ? self[index] : $oob();
}
function _M0MPC15array13ReadOnlyArray6lengthGiE(self) {
  return self.length;
}
function _M0MPC13int3Int3min(self, other) {
  return self < other ? self : other;
}
function _M0MPC15array5Array20unsafe__make__uninitGRPC14json4JsonE(len) {
  return new _M0TPB5ArrayGRPC14json4JsonE(new Array(len), len);
}
function _M0MPC15array5Array20unsafe__make__uninitGiE(len) {
  return new _M0TPB5ArrayGiE(new Array(len), len);
}
function _M0MPC15array5Array5makeiGiE(length, f) {
  if (length <= 0) {
    return new _M0TPB5ArrayGiE([], 0);
  } else {
    const array = _M0MPC15array5Array20unsafe__make__uninitGiE(length);
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < length) {
        const _bind = f(i);
        array.buf[i] = _bind;
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return array;
  }
}
function _M0IPC16option6OptionPB2Eq5equalGUddEE(self, other) {
  if (self === undefined) {
    return other === undefined;
  } else {
    const _Some = self;
    const _x = _Some;
    if (other === undefined) {
      return false;
    } else {
      const _Some$2 = other;
      const _y = _Some$2;
      return _M0IPC15tuple6Tuple2PB2Eq5equalGddE(_x, _y);
    }
  }
}
function _M0IPC16option6OptionPB2Eq5equalGRP221microscope0332_2dstar10metascreen10TruthValueE(self, other) {
  if (self === undefined) {
    return other === undefined;
  } else {
    const _Some = self;
    const _x = _Some;
    if (other === undefined) {
      return false;
    } else {
      const _Some$2 = other;
      const _y = _Some$2;
      return _M0IP221microscope0332_2dstar10metascreen10TruthValuePB2Eq5equal(_x, _y);
    }
  }
}
function _M0IPC16option6OptionPB2Eq5equalGRP221microscope0332_2dstar10metascreen5ScopeE(self, other) {
  if (self === undefined) {
    return other === undefined;
  } else {
    const _Some = self;
    const _x = _Some;
    if (other === undefined) {
      return false;
    } else {
      const _Some$2 = other;
      const _y = _Some$2;
      return _M0IP221microscope0332_2dstar10metascreen5ScopePB2Eq5equal(_x, _y);
    }
  }
}
function _M0IPC16option6OptionPB2Eq5equalGsE(self, other) {
  if (self === undefined) {
    return other === undefined;
  } else {
    const _Some = self;
    const _x = _Some;
    if (other === undefined) {
      return false;
    } else {
      const _Some$2 = other;
      const _y = _Some$2;
      return _x === _y;
    }
  }
}
function _M0MPC16option6Option6unwrapGRPB5EntryGUsiERPB5ArrayGiEEE(self) {
  if (self === undefined) {
    return $panic();
  } else {
    const _Some = self;
    return _Some;
  }
}
function _M0MPC16option6Option10unwrap__orGRPB5ArrayGRP221microscope0332_2dstar10metascreen14LiteratureFactEE(self, default$$) {
  if (self === undefined) {
    return default$$;
  } else {
    const _Some = self;
    const _t = _Some;
    return _t;
  }
}
function _M0MPC16option6Option10unwrap__orGRP221microscope0332_2dstar10metascreen10TruthValueE(self, default$$) {
  if (self === undefined) {
    return default$$;
  } else {
    const _Some = self;
    const _t = _Some;
    return _t;
  }
}
function _M0MPC16option6Option10unwrap__orGcE(self, default$$) {
  if (self === -1) {
    return default$$;
  } else {
    const _Some = self;
    const _t = _Some;
    return _t;
  }
}
function _M0MPC16option6Option10unwrap__orGiE(self, default$$) {
  if (self === undefined) {
    return default$$;
  } else {
    const _Some = self;
    const _t = _Some;
    return _t;
  }
}
function _M0MPC16option6Option19unwrap__or__defaultGRPC14json4JsonE(self) {
  if (self === undefined) {
    const t = _M0IPC14json4JsonPB7Default7default();
    return t;
  } else {
    const _Some = self;
    const _t = _Some;
    return _t;
  }
}
function _M0MPC16option6Option3mapGRPC16string10StringViewsE(self, f) {
  if (self === undefined) {
    return undefined;
  } else {
    const _Some = self;
    const _t = _Some;
    return f(_t);
  }
}
function _M0MPC16option6Option3mapGUsiEsE(self, f) {
  if (self === undefined) {
    return undefined;
  } else {
    const _Some = self;
    const _t = _Some;
    return f(_t);
  }
}
function _M0MPC16option6Option3mapGRP221microscope0332_2dstar10metascreen11HybridInputRPB5ArrayGsEE(self, f) {
  if (self === undefined) {
    return undefined;
  } else {
    const _Some = self;
    const _t = _Some;
    return f(_t);
  }
}
function _M0MPC16option6Option4bindGRP221microscope0332_2dstar10metascreen5ScopeRPB5ArrayGRP221microscope0332_2dstar10metascreen14LiteratureFactEE(self, f) {
  if (self === undefined) {
    return undefined;
  } else {
    const _Some = self;
    const _t = _Some;
    return f(_t);
  }
}
function _M0MPC16option6Option4bindGRP221microscope0332_2dstar10metascreen11HybridInputbE(self, f) {
  if (self === undefined) {
    return -1;
  } else {
    const _Some = self;
    const _t = _Some;
    return f(_t);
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
function _M0FPB8new__mapGssE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGssE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB8new__mapGsiE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGsiE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB8new__mapGibE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGibE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB8new__mapGsbE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGsbE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB8new__mapGUccEiE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGUccEiE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
}
function _M0FPB8new__mapGUiiEbE(capacity) {
  const capacity$2 = _M0MPC13int3Int20next__power__of__two(capacity);
  const _bind = capacity$2 - 1 | 0;
  const _bind$2 = _M0FPB21calc__grow__threshold(capacity$2);
  const _bind$3 = $make_array_len_and_init(capacity$2, undefined);
  const _bind$4 = undefined;
  return new _M0TPB3MapGUiiEbE(_bind$3, 0, capacity$2, _bind, _bind$2, _bind$4, -1);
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
function _M0MPB3Map20add__entry__to__tailGsiE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    _M0MPC16option6Option6unwrapGRPB5EntryGUsiERPB5ArrayGiEEE(_bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob()).next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    _M0MPC16option6Option6unwrapGRPB5EntryGUsiERPB5ArrayGiEEE(_bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob()).next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map20add__entry__to__tailGibE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    _M0MPC16option6Option6unwrapGRPB5EntryGUsiERPB5ArrayGiEEE(_bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob()).next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map20add__entry__to__tailGsbE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    _M0MPC16option6Option6unwrapGRPB5EntryGUsiERPB5ArrayGiEEE(_bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob()).next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map20add__entry__to__tailGUccEiE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    _M0MPC16option6Option6unwrapGRPB5EntryGUsiERPB5ArrayGiEEE(_bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob()).next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map20add__entry__to__tailGUiiEbE(self, idx, entry) {
  const _bind = self.tail;
  if (_bind === -1) {
    self.head = entry;
  } else {
    const _tmp = self.entries;
    _M0MPC16option6Option6unwrapGRPB5EntryGUsiERPB5ArrayGiEEE(_bind >>> 0 < _tmp.length ? _tmp[_bind] : $oob()).next = entry;
  }
  self.tail = idx;
  self.entries[idx] = entry;
  self.size = self.size + 1 | 0;
}
function _M0MPB3Map10set__entryGsiE(self, entry, new_idx) {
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
function _M0MPB3Map10set__entryGssE(self, entry, new_idx) {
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
function _M0MPB3Map10set__entryGibE(self, entry, new_idx) {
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
function _M0MPB3Map10set__entryGsbE(self, entry, new_idx) {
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
function _M0MPB3Map10set__entryGUccEiE(self, entry, new_idx) {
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
function _M0MPB3Map10set__entryGUiiEbE(self, entry, new_idx) {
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
function _M0MPB3Map10push__awayGsiE(self, idx, entry) {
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
      _M0MPB3Map10set__entryGsiE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsiE(self, entry$2, idx$2);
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
function _M0MPB3Map10push__awayGssE(self, idx, entry) {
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
      _M0MPB3Map10set__entryGssE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGssE(self, entry$2, idx$2);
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
function _M0MPB3Map10push__awayGibE(self, idx, entry) {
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
      _M0MPB3Map10set__entryGibE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGibE(self, entry$2, idx$2);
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
function _M0MPB3Map10push__awayGsbE(self, idx, entry) {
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
      _M0MPB3Map10set__entryGsbE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGsbE(self, entry$2, idx$2);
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
function _M0MPB3Map10push__awayGUccEiE(self, idx, entry) {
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
      _M0MPB3Map10set__entryGUccEiE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGUccEiE(self, entry$2, idx$2);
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
function _M0MPB3Map10push__awayGUiiEbE(self, idx, entry) {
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
      _M0MPB3Map10set__entryGUiiEbE(self, entry$2, idx$2);
      return;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (psl > _curr_entry.psl) {
        entry$2.psl = psl;
        _M0MPB3Map10set__entryGUiiEbE(self, entry$2, idx$2);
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
function _M0MPB3Map20rehash__place__entryGsiE(self, outer) {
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
      _M0MPB3Map20add__entry__to__tailGsiE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGsiE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsiE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = (idx + 1 | 0) & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGssE(self, outer) {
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
      _M0MPB3Map20add__entry__to__tailGssE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGssE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGssE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = (idx + 1 | 0) & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGibE(self, outer) {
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
      _M0MPB3Map20add__entry__to__tailGibE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGibE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGibE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = (idx + 1 | 0) & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGsbE(self, outer) {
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
      _M0MPB3Map20add__entry__to__tailGsbE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGsbE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGsbE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = (idx + 1 | 0) & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGUccEiE(self, outer) {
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
      _M0MPB3Map20add__entry__to__tailGUccEiE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGUccEiE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGUccEiE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = (idx + 1 | 0) & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map20rehash__place__entryGUiiEbE(self, outer) {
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
      _M0MPB3Map20add__entry__to__tailGUiiEbE(self, idx, outer);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr = _Some;
      if (psl > _curr.psl) {
        _M0MPB3Map10push__awayGUiiEbE(self, idx, _curr);
        outer.psl = psl;
        outer.prev = self.tail;
        _M0MPB3Map20add__entry__to__tailGUiiEbE(self, idx, outer);
        return undefined;
      } else {
        _tmp = psl + 1 | 0;
        _tmp$2 = (idx + 1 | 0) & self.capacity_mask;
        continue;
      }
    }
  }
}
function _M0MPB3Map4growGsiE(self) {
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
      _M0MPB3Map20rehash__place__entryGsiE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map4growGssE(self) {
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
      _M0MPB3Map20rehash__place__entryGssE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map4growGibE(self) {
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
      _M0MPB3Map20rehash__place__entryGibE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map4growGsbE(self) {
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
      _M0MPB3Map20rehash__place__entryGsbE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map4growGUccEiE(self) {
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
      _M0MPB3Map20rehash__place__entryGUccEiE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map4growGUiiEbE(self) {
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
      _M0MPB3Map20rehash__place__entryGUiiEbE(self, _e);
      _tmp = next_in_chain;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsiE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsiE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsiE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsiE(self, idx, entry);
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
          _M0MPB3Map4growGsiE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsiE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsiE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsiE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = (idx + 1 | 0) & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGssE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGssE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGssE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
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
          _M0MPB3Map4growGssE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGssE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGssE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = (idx + 1 | 0) & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRPC14json4JsonE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGssE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRPC14json4JsonE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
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
          _M0MPB3Map4growGssE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGssE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRPC14json4JsonE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = (idx + 1 | 0) & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGUsRP221microscope0332_2dstar10metascreen5ScopeERPB5ArrayGRP221microscope0332_2dstar10metascreen14LiteratureFactEE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGssE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGUsRP221microscope0332_2dstar10metascreen5ScopeERPB5ArrayGRP221microscope0332_2dstar10metascreen14LiteratureFactEE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _M0IPC15tuple6Tuple2PB2Eq5equalGsRP221microscope0332_2dstar10metascreen5ScopeE(_curr_entry.key, key)) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGssE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGssE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGUsRP221microscope0332_2dstar10metascreen5ScopeERPB5ArrayGRP221microscope0332_2dstar10metascreen14LiteratureFactEE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = (idx + 1 | 0) & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRPB5ArrayGiEE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGssE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRPB5ArrayGiEE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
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
          _M0MPB3Map4growGssE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGssE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRPB5ArrayGiEE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = (idx + 1 | 0) & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGibE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGibE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGibE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGibE(self, idx, entry);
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
          _M0MPB3Map4growGibE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGibE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGibE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGibE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = (idx + 1 | 0) & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsbE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGsbE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsbE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGsbE(self, idx, entry);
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
          _M0MPB3Map4growGsbE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGsbE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsbE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGsbE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = (idx + 1 | 0) & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGUccEiE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGUccEiE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGUccEiE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGUccEiE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _M0IPC15tuple6Tuple2PB2Eq5equalGccE(_curr_entry.key, key)) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGUccEiE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGUccEiE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGUccEiE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGUccEiE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = (idx + 1 | 0) & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGUiiEbE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGUiiEbE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGUiiEbE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGUiiEbE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _M0IPC15tuple6Tuple2PB2Eq5equalGiiE(_curr_entry.key, key)) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGUiiEbE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGUiiEbE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGUiiEbE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGUiiEbE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = (idx + 1 | 0) & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRPB5ArrayGRP221microscope0332_2dstar10metascreen14LiteratureFactEE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGssE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRPB5ArrayGRP221microscope0332_2dstar10metascreen14LiteratureFactEE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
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
          _M0MPB3Map4growGssE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGssE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRPB5ArrayGRP221microscope0332_2dstar10metascreen14LiteratureFactEE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = (idx + 1 | 0) & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRP221microscope0332_2dstar10metascreen12EvidenceSpanE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGssE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRP221microscope0332_2dstar10metascreen12EvidenceSpanE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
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
          _M0MPB3Map4growGssE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGssE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRP221microscope0332_2dstar10metascreen12EvidenceSpanE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = (idx + 1 | 0) & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRP221microscope0332_2dstar10metascreen15AtomicCriterionE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGssE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRP221microscope0332_2dstar10metascreen15AtomicCriterionE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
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
          _M0MPB3Map4growGssE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGssE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRP221microscope0332_2dstar10metascreen15AtomicCriterionE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = (idx + 1 | 0) & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRP221microscope0332_2dstar10metascreen5ScopeE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGssE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRP221microscope0332_2dstar10metascreen5ScopeE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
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
          _M0MPB3Map4growGssE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGssE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRP221microscope0332_2dstar10metascreen5ScopeE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = (idx + 1 | 0) & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGUsiERPB5ArrayGiEE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGssE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGUsiERPB5ArrayGiEE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
      return undefined;
    } else {
      const _Some = _bind;
      const _curr_entry = _Some;
      if (_curr_entry.hash === hash && _M0IPC15tuple6Tuple2PB2Eq5equalGsiE(_curr_entry.key, key)) {
        _curr_entry.value = value;
        return undefined;
      }
      if (psl > _curr_entry.psl) {
        if (self.size >= self.grow_at) {
          _M0MPB3Map4growGssE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGssE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGUsiERPB5ArrayGiEE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = (idx + 1 | 0) & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map15set__with__hashGsRP221microscope0332_2dstar10metascreen3TagE(self, key, value, hash) {
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const psl = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      if (self.size >= self.grow_at) {
        _M0MPB3Map4growGssE(self);
        _tmp = 0;
        _tmp$2 = hash & self.capacity_mask;
        continue;
      }
      const _bind$2 = self.tail;
      const _bind$3 = undefined;
      const entry = new _M0TPB5EntryGsRP221microscope0332_2dstar10metascreen3TagE(_bind$2, _bind$3, psl, hash, key, value);
      _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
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
          _M0MPB3Map4growGssE(self);
          _tmp = 0;
          _tmp$2 = hash & self.capacity_mask;
          continue;
        }
        _M0MPB3Map10push__awayGssE(self, idx, _curr_entry);
        const _bind$2 = self.tail;
        const _bind$3 = undefined;
        const entry = new _M0TPB5EntryGsRP221microscope0332_2dstar10metascreen3TagE(_bind$2, _bind$3, psl, hash, key, value);
        _M0MPB3Map20add__entry__to__tailGssE(self, idx, entry);
        return undefined;
      }
      _tmp = psl + 1 | 0;
      _tmp$2 = (idx + 1 | 0) & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3setGsiE(self, key, value) {
  _M0MPB3Map15set__with__hashGsiE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGssE(self, key, value) {
  _M0MPB3Map15set__with__hashGssE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsRPC14json4JsonE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRPC14json4JsonE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGUsRP221microscope0332_2dstar10metascreen5ScopeERPB5ArrayGRP221microscope0332_2dstar10metascreen14LiteratureFactEE(self, key, value) {
  _M0MPB3Map15set__with__hashGUsRP221microscope0332_2dstar10metascreen5ScopeERPB5ArrayGRP221microscope0332_2dstar10metascreen14LiteratureFactEE(self, key, value, _M0IP016_24default__implPB4Hash4hashGUsRP221microscope0332_2dstar10metascreen5ScopeEE(key));
}
function _M0MPB3Map3setGsRPB5ArrayGiEE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRPB5ArrayGiEE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGibE(self, key, value) {
  _M0MPB3Map15set__with__hashGibE(self, key, value, _M0IPC13int3IntPB4Hash4hash(key));
}
function _M0MPB3Map3setGsbE(self, key, value) {
  _M0MPB3Map15set__with__hashGsbE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGUccEiE(self, key, value) {
  _M0MPB3Map15set__with__hashGUccEiE(self, key, value, _M0IP016_24default__implPB4Hash4hashGUccEE(key));
}
function _M0MPB3Map3setGUiiEbE(self, key, value) {
  _M0MPB3Map15set__with__hashGUiiEbE(self, key, value, _M0IP016_24default__implPB4Hash4hashGUiiEE(key));
}
function _M0MPB3Map3setGsRPB5ArrayGRP221microscope0332_2dstar10metascreen14LiteratureFactEE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRPB5ArrayGRP221microscope0332_2dstar10metascreen14LiteratureFactEE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsRP221microscope0332_2dstar10metascreen12EvidenceSpanE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRP221microscope0332_2dstar10metascreen12EvidenceSpanE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsRP221microscope0332_2dstar10metascreen15AtomicCriterionE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRP221microscope0332_2dstar10metascreen15AtomicCriterionE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGsRP221microscope0332_2dstar10metascreen5ScopeE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRP221microscope0332_2dstar10metascreen5ScopeE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3setGUsiERPB5ArrayGiEE(self, key, value) {
  _M0MPB3Map15set__with__hashGUsiERPB5ArrayGiEE(self, key, value, _M0IP016_24default__implPB4Hash4hashGUsiEE(key));
}
function _M0MPB3Map3setGsRP221microscope0332_2dstar10metascreen3TagE(self, key, value) {
  _M0MPB3Map15set__with__hashGsRP221microscope0332_2dstar10metascreen3TagE(self, key, value, _M0IPC16string6StringPB4Hash4hash(key));
}
function _M0MPB3Map3MapGssE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_M0MPC13int3Int3max(_capacity, length)) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGssE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGssE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsiE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_M0MPC13int3Int3max(_capacity, length)) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsiE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsiE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsRPC14json4JsonE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_M0MPC13int3Int3max(_capacity, length)) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGssE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRPC14json4JsonE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGUsRP221microscope0332_2dstar10metascreen5ScopeERPB5ArrayGRP221microscope0332_2dstar10metascreen14LiteratureFactEE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_M0MPC13int3Int3max(_capacity, length)) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGssE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGUsRP221microscope0332_2dstar10metascreen5ScopeERPB5ArrayGRP221microscope0332_2dstar10metascreen14LiteratureFactEE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsRPB5ArrayGiEE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_M0MPC13int3Int3max(_capacity, length)) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGssE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRPB5ArrayGiEE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGibE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_M0MPC13int3Int3max(_capacity, length)) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGibE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGibE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsbE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_M0MPC13int3Int3max(_capacity, length)) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGsbE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsbE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGUccEiE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_M0MPC13int3Int3max(_capacity, length)) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGUccEiE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGUccEiE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGUiiEbE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_M0MPC13int3Int3max(_capacity, length)) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGUiiEbE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGUiiEbE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsRPB5ArrayGRP221microscope0332_2dstar10metascreen14LiteratureFactEE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_M0MPC13int3Int3max(_capacity, length)) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGssE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRPB5ArrayGRP221microscope0332_2dstar10metascreen14LiteratureFactEE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsRP221microscope0332_2dstar10metascreen12EvidenceSpanE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_M0MPC13int3Int3max(_capacity, length)) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGssE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRP221microscope0332_2dstar10metascreen12EvidenceSpanE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsRP221microscope0332_2dstar10metascreen15AtomicCriterionE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_M0MPC13int3Int3max(_capacity, length)) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGssE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRP221microscope0332_2dstar10metascreen15AtomicCriterionE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsRP221microscope0332_2dstar10metascreen5ScopeE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_M0MPC13int3Int3max(_capacity, length)) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGssE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRP221microscope0332_2dstar10metascreen5ScopeE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGUsiERPB5ArrayGiEE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_M0MPC13int3Int3max(_capacity, length)) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGssE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGUsiERPB5ArrayGiEE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3MapGsRP221microscope0332_2dstar10metascreen3TagE(arr, capacity) {
  const length = arr.end - arr.start | 0;
  let capacity$2;
  if (capacity === undefined) {
    capacity$2 = length === 0 ? 8 : _M0FPB21capacity__for__length(length);
  } else {
    const _Some = capacity;
    const _capacity = _Some;
    capacity$2 = _capacity >= 0 ? _M0FPB21capacity__for__length(_M0MPC13int3Int3max(_capacity, length)) : $panic("capacity must be non-negative");
  }
  const m = _M0FPB8new__mapGssE(capacity$2);
  const _bind = arr.end - arr.start | 0;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const e = arr.buf[arr.start + _ | 0];
      _M0MPB3Map3setGsRP221microscope0332_2dstar10metascreen3TagE(m, e._0, e._1);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return m;
}
function _M0MPB3Map3getGsiE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = (idx + 1 | 0) & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGsRPC14json4JsonE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = (idx + 1 | 0) & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGssE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = (idx + 1 | 0) & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGUsRP221microscope0332_2dstar10metascreen5ScopeERPB5ArrayGRP221microscope0332_2dstar10metascreen14LiteratureFactEE(self, key) {
  const hash = _M0IP016_24default__implPB4Hash4hashGUsRP221microscope0332_2dstar10metascreen5ScopeEE(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _M0IPC15tuple6Tuple2PB2Eq5equalGsRP221microscope0332_2dstar10metascreen5ScopeE(_entry.key, key)) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = (idx + 1 | 0) & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGsRPB5ArrayGiEE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = (idx + 1 | 0) & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGUccEiE(self, key) {
  const hash = _M0IP016_24default__implPB4Hash4hashGUccEE(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _M0IPC15tuple6Tuple2PB2Eq5equalGccE(_entry.key, key)) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = (idx + 1 | 0) & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGsRPB5ArrayGRP221microscope0332_2dstar10metascreen14LiteratureFactEE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = (idx + 1 | 0) & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGsRP221microscope0332_2dstar10metascreen12EvidenceSpanE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = (idx + 1 | 0) & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGsRP221microscope0332_2dstar10metascreen15AtomicCriterionE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = (idx + 1 | 0) & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGUsiERPB5ArrayGiEE(self, key) {
  const hash = _M0IP016_24default__implPB4Hash4hashGUsiEE(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _M0IPC15tuple6Tuple2PB2Eq5equalGsiE(_entry.key, key)) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = (idx + 1 | 0) & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGsRP221microscope0332_2dstar10metascreen5ScopeE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = (idx + 1 | 0) & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map3getGsRP221microscope0332_2dstar10metascreen3TagE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
  let _tmp = 0;
  let _tmp$2 = hash & self.capacity_mask;
  while (true) {
    const i = _tmp;
    const idx = _tmp$2;
    const _bind = self.entries[idx];
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _entry = _Some;
      if (_entry.hash === hash && _entry.key === key) {
        return _entry.value;
      }
      if (i > _entry.psl) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      _tmp$2 = (idx + 1 | 0) & self.capacity_mask;
      continue;
    }
  }
}
function _M0MPB3Map8containsGsRPC14json4JsonE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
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
function _M0MPB3Map8containsGsiE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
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
function _M0MPB3Map8containsGibE(self, key) {
  const hash = _M0IPC13int3IntPB4Hash4hash(key);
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
function _M0MPB3Map8containsGsbE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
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
function _M0MPB3Map8containsGUiiEbE(self, key) {
  const hash = _M0IP016_24default__implPB4Hash4hashGUiiEE(key);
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
      if (_entry.hash === hash && _M0IPC15tuple6Tuple2PB2Eq5equalGiiE(_entry.key, key)) {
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
function _M0MPB3Map8containsGsRP221microscope0332_2dstar10metascreen12EvidenceSpanE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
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
function _M0MPB3Map8containsGsRP221microscope0332_2dstar10metascreen15AtomicCriterionE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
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
function _M0MPB3Map8containsGsRP221microscope0332_2dstar10metascreen3TagE(self, key) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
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
function _M0MPB3Map12contains__kvGsRPC14json4JsonE(self, key, value) {
  const hash = _M0IPC16string6StringPB4Hash4hash(key);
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
      if (_entry.hash === hash && (_entry.key === key && _M0IPC14json4JsonPB2Eq5equal(_entry.value, value))) {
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
function _M0MPB3Map6lengthGssE(self) {
  return self.size;
}
function _M0MPB3Map9is__emptyGsRPC14json4JsonE(self) {
  return self.size === 0;
}
function _M0MPB3Map4iterGssE(self) {
  const curr_entry = new _M0TPB8MutLocalGORPB5EntryGssEE(self.head);
  const len = self.size;
  const remaining = new _M0TPB8MutLocalGiE(len);
  return _M0MPB4Iter4IterGUsRP221microscope0332_2dstar10metascreen5ScopeEE(() => {
    _L: {
      if (remaining.val > 0) {
        const _bind = curr_entry.val;
        if (_bind === undefined) {
          break _L;
        } else {
          const _Some = _bind;
          const _x = _Some;
          const _key = _x.key;
          const _value = _x.value;
          const _next = _x.next;
          curr_entry.val = _next;
          remaining.val = remaining.val - 1 | 0;
          return { _0: _key, _1: _value };
        }
      } else {
        break _L;
      }
    }
    return undefined;
  }, len);
}
function _M0MPB3Map4iterGibE(self) {
  const curr_entry = new _M0TPB8MutLocalGORPB5EntryGibEE(self.head);
  const len = self.size;
  const remaining = new _M0TPB8MutLocalGiE(len);
  return _M0MPB4Iter4IterGUsRP221microscope0332_2dstar10metascreen5ScopeEE(() => {
    _L: {
      if (remaining.val > 0) {
        const _bind = curr_entry.val;
        if (_bind === undefined) {
          break _L;
        } else {
          const _Some = _bind;
          const _x = _Some;
          const _key = _x.key;
          const _value = _x.value;
          const _next = _x.next;
          curr_entry.val = _next;
          remaining.val = remaining.val - 1 | 0;
          return { _0: _key, _1: _value };
        }
      } else {
        break _L;
      }
    }
    return undefined;
  }, len);
}
function _M0MPB3Map4iterGsbE(self) {
  const curr_entry = new _M0TPB8MutLocalGORPB5EntryGsbEE(self.head);
  const len = self.size;
  const remaining = new _M0TPB8MutLocalGiE(len);
  return _M0MPB4Iter4IterGUsRP221microscope0332_2dstar10metascreen5ScopeEE(() => {
    _L: {
      if (remaining.val > 0) {
        const _bind = curr_entry.val;
        if (_bind === undefined) {
          break _L;
        } else {
          const _Some = _bind;
          const _x = _Some;
          const _key = _x.key;
          const _value = _x.value;
          const _next = _x.next;
          curr_entry.val = _next;
          remaining.val = remaining.val - 1 | 0;
          return { _0: _key, _1: _value };
        }
      } else {
        break _L;
      }
    }
    return undefined;
  }, len);
}
function _M0MPB3Map4iterGUccEiE(self) {
  const curr_entry = new _M0TPB8MutLocalGORPB5EntryGUccEiEE(self.head);
  const len = self.size;
  const remaining = new _M0TPB8MutLocalGiE(len);
  return _M0MPB4Iter4IterGUsRP221microscope0332_2dstar10metascreen5ScopeEE(() => {
    _L: {
      if (remaining.val > 0) {
        const _bind = curr_entry.val;
        if (_bind === undefined) {
          break _L;
        } else {
          const _Some = _bind;
          const _x = _Some;
          const _key = _x.key;
          const _value = _x.value;
          const _next = _x.next;
          curr_entry.val = _next;
          remaining.val = remaining.val - 1 | 0;
          return { _0: _key, _1: _value };
        }
      } else {
        break _L;
      }
    }
    return undefined;
  }, len);
}
function _M0MPB3Map5iter2GsRPC14json4JsonE(self) {
  return _M0MPB3Map4iterGssE(self);
}
function _M0MPB3Map5iter2GibE(self) {
  return _M0MPB3Map4iterGibE(self);
}
function _M0MPB3Map5iter2GsbE(self) {
  return _M0MPB3Map4iterGsbE(self);
}
function _M0MPB3Map5iter2GUccEiE(self) {
  return _M0MPB3Map4iterGUccEiE(self);
}
function _M0IPB3MapPB2Eq5equalGsRPC14json4JsonE(self, that) {
  if (self.size === that.size) {
    const _it = _M0MPB3Map5iter2GsRPC14json4JsonE(self);
    while (true) {
      const _bind = _M0MPB5Iter24nextGsRPC14json4JsonE(_it);
      if (_bind === undefined) {
        return true;
      } else {
        const _Some = _bind;
        const _x = _Some;
        const _k = _x._0;
        const _v = _x._1;
        if (_M0MPB3Map12contains__kvGsRPC14json4JsonE(that, _k, _v)) {
        } else {
          return false;
        }
        continue;
      }
    }
  } else {
    return false;
  }
}
function _M0MPC15array5Array9is__emptyGUisEE(self) {
  return self.len === 0;
}
function _M0MPB4Iter3anyGRPC14json4JsonE(self, f) {
  while (true) {
    const _bind = _M0MPB4Iter4nextGUsRP221microscope0332_2dstar10metascreen5ScopeEE(self);
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _x = _Some;
      if (f(_x)) {
        return true;
      }
      continue;
    }
  }
}
function _M0MPB4Iter3anyGRP221microscope0332_2dstar10metascreen14LiteratureFactE(self, f) {
  while (true) {
    const _bind = _M0MPB4Iter4nextGUsRP221microscope0332_2dstar10metascreen5ScopeEE(self);
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _x = _Some;
      if (f(_x)) {
        return true;
      }
      continue;
    }
  }
}
function _M0MPB4Iter3allGRPC14json4JsonE(self, f) {
  while (true) {
    const _bind = _M0MPB4Iter4nextGUsRP221microscope0332_2dstar10metascreen5ScopeEE(self);
    if (_bind === undefined) {
      return true;
    } else {
      const _Some = _bind;
      const _x = _Some;
      if (f(_x)) {
      } else {
        return false;
      }
      continue;
    }
  }
}
function _M0MPB4Iter3allGsE(self, f) {
  while (true) {
    const _bind = _M0MPB4Iter4nextGUsRP221microscope0332_2dstar10metascreen5ScopeEE(self);
    if (_bind === undefined) {
      return true;
    } else {
      const _Some = _bind;
      const _x = _Some;
      if (f(_x)) {
      } else {
        return false;
      }
      continue;
    }
  }
}
function _M0MPB5Iter24nextGsRPC14json4JsonE(self) {
  return _M0MPB4Iter4nextGUsRP221microscope0332_2dstar10metascreen5ScopeEE(self);
}
function _M0MPB5Iter24nextGibE(self) {
  return _M0MPB4Iter4nextGUsRP221microscope0332_2dstar10metascreen5ScopeEE(self);
}
function _M0MPB5Iter24nextGsbE(self) {
  return _M0MPB4Iter4nextGUsRP221microscope0332_2dstar10metascreen5ScopeEE(self);
}
function _M0MPB5Iter24nextGUccEiE(self) {
  return _M0MPB4Iter4nextGUsRP221microscope0332_2dstar10metascreen5ScopeEE(self);
}
function _M0MPC14byte4Byte9to__int64(self) {
  return BigInt.asUintN(64, BigInt(self));
}
function _M0MPB6Hasher15combine__string(self, value) {
  const _bind = value.length;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const cu = value.charCodeAt(_);
      _M0MPB6Hasher13combine__uint(self, _M0MPC16uint166UInt168to__uint(cu));
      _tmp = _ + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0MPB6Hasher13combine__char(self, value) {
  _M0MPB6Hasher13combine__uint(self, _M0MPC14char4Char8to__uint(value));
}
function _M0IPC16string6StringPB4Hash13hash__combine(self, hasher) {
  _M0MPB6Hasher15combine__string(hasher, self);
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
function _M0IPC13int3IntPB4Hash13hash__combine(self, hasher) {
  _M0MPB6Hasher12combine__int(hasher, self);
}
function _M0IPC13int3IntPB4Hash4hash(self) {
  const acc = (((_M0FPB4seed >>> 0) + (374761393 >>> 0) | 0) >>> 0) + (4 >>> 0) | 0;
  return _M0FPB13finalize__acc(_M0FPB13consume4__acc(acc, self));
}
function _M0MPC16double6Double7is__nan(self) {
  return self !== self;
}
function _M0MPC16double6Double7to__int(self) {
  return self !== self ? 0 : self >= 2147483647 ? 2147483647 : self <= -2147483648 ? -2147483648 : self | 0;
}
function _M0MPC16double6Double5floor(_tmp) {
  return Math.floor(_tmp);
}
function _M0MPC16double6Double5round(_tmp) {
  return Math.round(_tmp);
}
function _M0MPC16double6Double10is__finite(self) {
  return self >= _M0FPB18double__min__value && self <= _M0FPB18double__max__value;
}
function _M0IPC16double6DoublePB4Show10to__string(self) {
  return String(self);
}
function _M0MPC15array5Array2atGUisEE(self, index) {
  const len = self.len;
  return index >= 0 && index < len ? _M0MPC15array5Array6bufferGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(self)[index] : $panic();
}
function _M0MPC15array5Array2atGiE(self, index) {
  const len = self.len;
  return index >= 0 && index < len ? _M0MPC15array5Array6bufferGiE(self)[index] : $panic();
}
function _M0IPC14char4CharPB4Hash13hash__combine(self, hasher) {
  _M0MPB6Hasher13combine__char(hasher, self);
}
function _M0MPC14char4Char9is__ascii(self) {
  return self >= 0 && self <= 127;
}
function _M0MPC14char4Char21is__ascii__alphabetic(self) {
  return self >= 65 && self <= 90 ? true : self >= 97 && self <= 122;
}
function _M0MPC14char4Char16is__ascii__digit(self) {
  return self >= 48 && self <= 57;
}
function _M0FPB7minimum(x, y) {
  return x > y ? y : x;
}
function _M0MPC15array12MutArrayView4swapGUisEE(arr, i, j) {
  const temp = arr.buf[arr.start + i | 0];
  arr.buf[arr.start + i | 0] = arr.buf[arr.start + j | 0];
  arr.buf[arr.start + j | 0] = temp;
}
function _M0MPC15array12MutArrayView4swapGiE(arr, i, j) {
  const temp = arr.buf[arr.start + i | 0];
  arr.buf[arr.start + i | 0] = arr.buf[arr.start + j | 0];
  arr.buf[arr.start + j | 0] = temp;
}
function _M0MPC15array12MutArrayView5sliceGUisEE(arr, start, end) {
  const _bind = arr.end - arr.start | 0;
  if (start < 0 || (start > end || end > _bind)) {
    $panic();
  }
  return new _M0TPB12MutArrayViewGUisEE(arr.buf, start + arr.start | 0, end + arr.start | 0);
}
function _M0MPC15array12MutArrayView5sliceGiE(arr, start, end) {
  const _bind = arr.end - arr.start | 0;
  if (start < 0 || (start > end || end > _bind)) {
    $panic();
  }
  return new _M0TPB12MutArrayViewGiE(arr.buf, start + arr.start | 0, end + arr.start | 0);
}
function _M0MPC15array5Array3setGiE(self, index, value) {
  const len = self.len;
  if (index >= 0 && index < len) {
    _M0MPC15array5Array6bufferGiE(self)[index] = value;
    return;
  } else {
    $panic();
    return;
  }
}
function _M0MPC15array12MutArrayView14rev__in__placeGUisEE(arr) {
  const len = arr.end - arr.start | 0;
  if (2 === 0) {
    $panic();
  }
  const mid_len = len / 2 | 0;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < mid_len) {
      const j = (len - i | 0) - 1 | 0;
      const temp = arr.buf[arr.start + i | 0];
      arr.buf[arr.start + i | 0] = arr.buf[arr.start + j | 0];
      arr.buf[arr.start + j | 0] = temp;
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0MPC15array12MutArrayView14rev__in__placeGiE(arr) {
  const len = arr.end - arr.start | 0;
  if (2 === 0) {
    $panic();
  }
  const mid_len = len / 2 | 0;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < mid_len) {
      const j = (len - i | 0) - 1 | 0;
      const temp = arr.buf[arr.start + i | 0];
      arr.buf[arr.start + i | 0] = arr.buf[arr.start + j | 0];
      arr.buf[arr.start + j | 0] = temp;
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB17fixed__get__limit(len) {
  let _tmp = len;
  let _tmp$2 = 0;
  while (true) {
    const len$2 = _tmp;
    const limit = _tmp$2;
    if (len$2 > 0) {
      if (2 === 0) {
        $panic();
      }
      _tmp = len$2 / 2 | 0;
      _tmp$2 = limit + 1 | 0;
      continue;
    } else {
      return limit;
    }
  }
}
function _M0FPB19fixed__bubble__sortGiE(arr) {
  const _bind = arr.end - arr.start | 0;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      let _tmp$2 = i;
      while (true) {
        const j = _tmp$2;
        if (j > 0 && arr.buf[arr.start + (j - 1 | 0) | 0] > arr.buf[arr.start + j | 0]) {
          _M0MPC15array12MutArrayView4swapGiE(arr, j, j - 1 | 0);
          _tmp$2 = j - 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB20fixed__choose__pivotN7sort__2S3264GiE(arr, swaps, a, b) {
  if (arr.buf[arr.start + a | 0] > arr.buf[arr.start + b | 0]) {
    _M0MPC15array12MutArrayView4swapGiE(arr, a, b);
    swaps.val = swaps.val + 1 | 0;
    return;
  } else {
    return;
  }
}
function _M0FPB20fixed__choose__pivotN7sort__3S3265GiE(arr, swaps, a, b, c) {
  _M0FPB20fixed__choose__pivotN7sort__2S3264GiE(arr, swaps, a, b);
  _M0FPB20fixed__choose__pivotN7sort__2S3264GiE(arr, swaps, b, c);
  _M0FPB20fixed__choose__pivotN7sort__2S3264GiE(arr, swaps, a, b);
}
function _M0FPB20fixed__choose__pivotGiE(arr) {
  const len = arr.end - arr.start | 0;
  const swaps = new _M0TPB8MutLocalGiE(0);
  if (4 === 0) {
    $panic();
  }
  const b = Math.imul(len / 4 | 0, 2) | 0;
  if (len >= 8) {
    if (4 === 0) {
      $panic();
    }
    const a = Math.imul(len / 4 | 0, 1) | 0;
    if (4 === 0) {
      $panic();
    }
    const c = Math.imul(len / 4 | 0, 3) | 0;
    if (len > 50) {
      _M0FPB20fixed__choose__pivotN7sort__3S3265GiE(arr, swaps, a - 1 | 0, a, a + 1 | 0);
      _M0FPB20fixed__choose__pivotN7sort__3S3265GiE(arr, swaps, b - 1 | 0, b, b + 1 | 0);
      _M0FPB20fixed__choose__pivotN7sort__3S3265GiE(arr, swaps, c - 1 | 0, c, c + 1 | 0);
    }
    _M0FPB20fixed__choose__pivotN7sort__3S3265GiE(arr, swaps, a, b, c);
  }
  if (swaps.val === 12) {
    _M0MPC15array12MutArrayView14rev__in__placeGiE(arr);
    return { _0: (len - b | 0) - 1 | 0, _1: true };
  } else {
    return { _0: b, _1: swaps.val === 0 };
  }
}
function _M0FPB17fixed__sift__downGiE(arr, index) {
  const len = arr.end - arr.start | 0;
  if (2 === 0) {
    $panic();
  }
  const half = len / 2 | 0;
  let _tmp = index;
  while (true) {
    const index$2 = _tmp;
    if (index$2 < half) {
      const left = (Math.imul(index$2, 2) | 0) + 1 | 0;
      const right = left + 1 | 0;
      const child = right < len && arr.buf[arr.start + left | 0] < arr.buf[arr.start + right | 0] ? right : left;
      if (arr.buf[arr.start + index$2 | 0] >= arr.buf[arr.start + child | 0]) {
        return undefined;
      }
      _M0MPC15array12MutArrayView4swapGiE(arr, index$2, child);
      _tmp = child;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB17fixed__heap__sortGiE(arr) {
  const len = arr.end - arr.start | 0;
  if (2 === 0) {
    $panic();
  }
  const _bind = len / 2 | 0;
  let _tmp = _bind - 1 | 0;
  let _tmp$2 = _bind > 0;
  while (true) {
    const i = _tmp;
    const _more = _tmp$2;
    if (_more) {
      _M0FPB17fixed__sift__downGiE(arr, i);
      _tmp = i - 1 | 0;
      _tmp$2 = i > 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$3 = len - 1 | 0;
  let _tmp$4 = len > 1;
  while (true) {
    const i = _tmp$3;
    const _more = _tmp$4;
    if (_more) {
      _M0MPC15array12MutArrayView4swapGiE(arr, 0, i);
      _M0FPB17fixed__sift__downGiE(_M0MPC15array12MutArrayView5sliceGiE(arr, 0, i), 0);
      _tmp$3 = i - 1 | 0;
      _tmp$4 = i > 1;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB16fixed__partitionGiE(arr, pivot_index) {
  _M0MPC15array12MutArrayView4swapGiE(arr, pivot_index, (arr.end - arr.start | 0) - 1 | 0);
  const pivot = arr.buf[arr.start + ((arr.end - arr.start | 0) - 1 | 0) | 0];
  const _bind = (arr.end - arr.start | 0) - 1 | 0;
  let _tmp = 0;
  let _tmp$2 = 0;
  let _tmp$3 = true;
  while (true) {
    const j = _tmp;
    const i = _tmp$2;
    const partitioned = _tmp$3;
    if (j < _bind) {
      if (arr.buf[arr.start + j | 0] < pivot) {
        if (i !== j) {
          _M0MPC15array12MutArrayView4swapGiE(arr, i, j);
          _tmp = j + 1 | 0;
          _tmp$2 = i + 1 | 0;
          _tmp$3 = false;
          continue;
        } else {
          _tmp = j + 1 | 0;
          _tmp$2 = i + 1 | 0;
          continue;
        }
      } else {
        _tmp = j + 1 | 0;
        continue;
      }
    } else {
      _M0MPC15array12MutArrayView4swapGiE(arr, i, (arr.end - arr.start | 0) - 1 | 0);
      return { _0: i, _1: partitioned };
    }
  }
}
function _M0FPB24fixed__try__bubble__sortGiE(arr) {
  const _bind = arr.end - arr.start | 0;
  let _tmp = 1;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp;
    const tries = _tmp$2;
    if (i < _bind) {
      let sorted;
      let _tmp$3 = i;
      let _tmp$4 = true;
      while (true) {
        const j = _tmp$3;
        const sorted$2 = _tmp$4;
        if (j > 0 && arr.buf[arr.start + (j - 1 | 0) | 0] > arr.buf[arr.start + j | 0]) {
          _M0MPC15array12MutArrayView4swapGiE(arr, j, j - 1 | 0);
          _tmp$3 = j - 1 | 0;
          _tmp$4 = false;
          continue;
        } else {
          sorted = sorted$2;
          break;
        }
      }
      if (!sorted) {
        const tries$2 = tries + 1 | 0;
        if (tries$2 > 8) {
          return false;
        }
        _tmp = i + 1 | 0;
        _tmp$2 = tries$2;
        continue;
      } else {
        _tmp = i + 1 | 0;
        continue;
      }
    } else {
      return true;
    }
  }
}
function _M0FPB18fixed__quick__sortGiE(arr, pred, limit) {
  let _tmp = limit;
  let _tmp$2 = arr;
  let _tmp$3 = pred;
  let _tmp$4 = true;
  let _tmp$5 = true;
  while (true) {
    const limit$2 = _tmp;
    const arr$2 = _tmp$2;
    const pred$2 = _tmp$3;
    const was_partitioned = _tmp$4;
    const balanced = _tmp$5;
    const len = arr$2.end - arr$2.start | 0;
    if (len <= 16) {
      if (len >= 2) {
        _M0FPB19fixed__bubble__sortGiE(arr$2);
      }
      return undefined;
    }
    if (limit$2 === 0) {
      _M0FPB17fixed__heap__sortGiE(arr$2);
      return undefined;
    }
    const _bind = _M0FPB20fixed__choose__pivotGiE(arr$2);
    const _pivot_index = _bind._0;
    const _likely_sorted = _bind._1;
    if (was_partitioned && (balanced && _likely_sorted)) {
      if (_M0FPB24fixed__try__bubble__sortGiE(arr$2)) {
        return undefined;
      }
    }
    const _bind$2 = _M0FPB16fixed__partitionGiE(arr$2, _pivot_index);
    const _pivot = _bind$2._0;
    const _partitioned = _bind$2._1;
    const _tmp$6 = _M0FPB7minimum(_pivot, len - _pivot | 0);
    if (8 === 0) {
      $panic();
    }
    const balanced$2 = _tmp$6 >= (len / 8 | 0);
    const limit$3 = !balanced$2 ? limit$2 - 1 | 0 : limit$2;
    if (pred$2 === undefined) {
    } else {
      const _Some = pred$2;
      const _p = _Some;
      if (_p === arr$2.buf[arr$2.start + _pivot | 0]) {
        let i;
        let _tmp$7 = _pivot;
        while (true) {
          const i$2 = _tmp$7;
          if (i$2 < len && _p === arr$2.buf[arr$2.start + i$2 | 0]) {
            _tmp$7 = i$2 + 1 | 0;
            continue;
          } else {
            i = i$2;
            break;
          }
        }
        _tmp = limit$3;
        _tmp$2 = _M0MPC15array12MutArrayView5sliceGiE(arr$2, i, len);
        _tmp$4 = _partitioned;
        _tmp$5 = balanced$2;
        continue;
      }
    }
    const left = _M0MPC15array12MutArrayView5sliceGiE(arr$2, 0, _pivot);
    const right = _M0MPC15array12MutArrayView5sliceGiE(arr$2, _pivot + 1 | 0, len);
    if ((left.end - left.start | 0) < (right.end - right.start | 0)) {
      _M0FPB18fixed__quick__sortGiE(left, pred$2, limit$3);
      _tmp = limit$3;
      _tmp$2 = right;
      _tmp$3 = arr$2.buf[arr$2.start + _pivot | 0];
      _tmp$4 = _partitioned;
      _tmp$5 = balanced$2;
      continue;
    } else {
      _M0FPB18fixed__quick__sortGiE(right, arr$2.buf[arr$2.start + _pivot | 0], limit$3);
      _tmp = limit$3;
      _tmp$2 = left;
      _tmp$4 = _partitioned;
      _tmp$5 = balanced$2;
      continue;
    }
  }
}
function _M0MPC15array12MutArrayView4sortGiE(self) {
  _M0FPB18fixed__quick__sortGiE(self, undefined, _M0FPB17fixed__get__limit(self.end - self.start | 0));
}
function _M0FPB23fixed__bubble__sort__byGUisEE(arr, cmp) {
  const _bind = arr.end - arr.start | 0;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      let _tmp$2 = i;
      while (true) {
        const j = _tmp$2;
        if (j > 0 && cmp(arr.buf[arr.start + (j - 1 | 0) | 0], arr.buf[arr.start + j | 0]) > 0) {
          _M0MPC15array12MutArrayView4swapGUisEE(arr, j, j - 1 | 0);
          _tmp$2 = j - 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB23fixed__bubble__sort__byGiE(arr, cmp) {
  const _bind = arr.end - arr.start | 0;
  let _tmp = 1;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      let _tmp$2 = i;
      while (true) {
        const j = _tmp$2;
        if (j > 0 && cmp(arr.buf[arr.start + (j - 1 | 0) | 0], arr.buf[arr.start + j | 0]) > 0) {
          _M0MPC15array12MutArrayView4swapGiE(arr, j, j - 1 | 0);
          _tmp$2 = j - 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB24fixed__choose__pivot__byN7sort__2S3357GUisEE(arr, cmp, swaps, a, b) {
  if (cmp(arr.buf[arr.start + a | 0], arr.buf[arr.start + b | 0]) > 0) {
    _M0MPC15array12MutArrayView4swapGUisEE(arr, a, b);
    swaps.val = swaps.val + 1 | 0;
    return;
  } else {
    return;
  }
}
function _M0FPB24fixed__choose__pivot__byN7sort__3S3358GUisEE(arr, cmp, swaps, a, b, c) {
  _M0FPB24fixed__choose__pivot__byN7sort__2S3357GUisEE(arr, cmp, swaps, a, b);
  _M0FPB24fixed__choose__pivot__byN7sort__2S3357GUisEE(arr, cmp, swaps, b, c);
  _M0FPB24fixed__choose__pivot__byN7sort__2S3357GUisEE(arr, cmp, swaps, a, b);
}
function _M0FPB24fixed__choose__pivot__byN7sort__2S3377GiE(arr, cmp, swaps, a, b) {
  if (cmp(arr.buf[arr.start + a | 0], arr.buf[arr.start + b | 0]) > 0) {
    _M0MPC15array12MutArrayView4swapGiE(arr, a, b);
    swaps.val = swaps.val + 1 | 0;
    return;
  } else {
    return;
  }
}
function _M0FPB24fixed__choose__pivot__byN7sort__3S3378GiE(arr, cmp, swaps, a, b, c) {
  _M0FPB24fixed__choose__pivot__byN7sort__2S3377GiE(arr, cmp, swaps, a, b);
  _M0FPB24fixed__choose__pivot__byN7sort__2S3377GiE(arr, cmp, swaps, b, c);
  _M0FPB24fixed__choose__pivot__byN7sort__2S3377GiE(arr, cmp, swaps, a, b);
}
function _M0FPB24fixed__choose__pivot__byGUisEE(arr, cmp) {
  const len = arr.end - arr.start | 0;
  const swaps = new _M0TPB8MutLocalGiE(0);
  if (4 === 0) {
    $panic();
  }
  const b = Math.imul(len / 4 | 0, 2) | 0;
  if (len >= 8) {
    if (4 === 0) {
      $panic();
    }
    const a = Math.imul(len / 4 | 0, 1) | 0;
    if (4 === 0) {
      $panic();
    }
    const c = Math.imul(len / 4 | 0, 3) | 0;
    if (len > 50) {
      _M0FPB24fixed__choose__pivot__byN7sort__3S3358GUisEE(arr, cmp, swaps, a - 1 | 0, a, a + 1 | 0);
      _M0FPB24fixed__choose__pivot__byN7sort__3S3358GUisEE(arr, cmp, swaps, b - 1 | 0, b, b + 1 | 0);
      _M0FPB24fixed__choose__pivot__byN7sort__3S3358GUisEE(arr, cmp, swaps, c - 1 | 0, c, c + 1 | 0);
    }
    _M0FPB24fixed__choose__pivot__byN7sort__3S3358GUisEE(arr, cmp, swaps, a, b, c);
  }
  if (swaps.val === 12) {
    _M0MPC15array12MutArrayView14rev__in__placeGUisEE(arr);
    return { _0: (len - b | 0) - 1 | 0, _1: true };
  } else {
    return { _0: b, _1: swaps.val === 0 };
  }
}
function _M0FPB24fixed__choose__pivot__byGiE(arr, cmp) {
  const len = arr.end - arr.start | 0;
  const swaps = new _M0TPB8MutLocalGiE(0);
  if (4 === 0) {
    $panic();
  }
  const b = Math.imul(len / 4 | 0, 2) | 0;
  if (len >= 8) {
    if (4 === 0) {
      $panic();
    }
    const a = Math.imul(len / 4 | 0, 1) | 0;
    if (4 === 0) {
      $panic();
    }
    const c = Math.imul(len / 4 | 0, 3) | 0;
    if (len > 50) {
      _M0FPB24fixed__choose__pivot__byN7sort__3S3378GiE(arr, cmp, swaps, a - 1 | 0, a, a + 1 | 0);
      _M0FPB24fixed__choose__pivot__byN7sort__3S3378GiE(arr, cmp, swaps, b - 1 | 0, b, b + 1 | 0);
      _M0FPB24fixed__choose__pivot__byN7sort__3S3378GiE(arr, cmp, swaps, c - 1 | 0, c, c + 1 | 0);
    }
    _M0FPB24fixed__choose__pivot__byN7sort__3S3378GiE(arr, cmp, swaps, a, b, c);
  }
  if (swaps.val === 12) {
    _M0MPC15array12MutArrayView14rev__in__placeGiE(arr);
    return { _0: (len - b | 0) - 1 | 0, _1: true };
  } else {
    return { _0: b, _1: swaps.val === 0 };
  }
}
function _M0FPB21fixed__sift__down__byGUisEE(arr, index, cmp) {
  const len = arr.end - arr.start | 0;
  if (2 === 0) {
    $panic();
  }
  const half = len / 2 | 0;
  let _tmp = index;
  while (true) {
    const index$2 = _tmp;
    if (index$2 < half) {
      const left = (Math.imul(index$2, 2) | 0) + 1 | 0;
      const right = left + 1 | 0;
      const child = right < len && cmp(arr.buf[arr.start + left | 0], arr.buf[arr.start + right | 0]) < 0 ? right : left;
      if (cmp(arr.buf[arr.start + index$2 | 0], arr.buf[arr.start + child | 0]) >= 0) {
        return undefined;
      }
      _M0MPC15array12MutArrayView4swapGUisEE(arr, index$2, child);
      _tmp = child;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB21fixed__sift__down__byGiE(arr, index, cmp) {
  const len = arr.end - arr.start | 0;
  if (2 === 0) {
    $panic();
  }
  const half = len / 2 | 0;
  let _tmp = index;
  while (true) {
    const index$2 = _tmp;
    if (index$2 < half) {
      const left = (Math.imul(index$2, 2) | 0) + 1 | 0;
      const right = left + 1 | 0;
      const child = right < len && cmp(arr.buf[arr.start + left | 0], arr.buf[arr.start + right | 0]) < 0 ? right : left;
      if (cmp(arr.buf[arr.start + index$2 | 0], arr.buf[arr.start + child | 0]) >= 0) {
        return undefined;
      }
      _M0MPC15array12MutArrayView4swapGiE(arr, index$2, child);
      _tmp = child;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB21fixed__heap__sort__byGUisEE(arr, cmp) {
  const len = arr.end - arr.start | 0;
  if (2 === 0) {
    $panic();
  }
  const _bind = len / 2 | 0;
  let _tmp = _bind - 1 | 0;
  let _tmp$2 = _bind > 0;
  while (true) {
    const i = _tmp;
    const _more = _tmp$2;
    if (_more) {
      _M0FPB21fixed__sift__down__byGUisEE(arr, i, cmp);
      _tmp = i - 1 | 0;
      _tmp$2 = i > 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$3 = len - 1 | 0;
  let _tmp$4 = len > 1;
  while (true) {
    const i = _tmp$3;
    const _more = _tmp$4;
    if (_more) {
      _M0MPC15array12MutArrayView4swapGUisEE(arr, 0, i);
      _M0FPB21fixed__sift__down__byGUisEE(_M0MPC15array12MutArrayView5sliceGUisEE(arr, 0, i), 0, cmp);
      _tmp$3 = i - 1 | 0;
      _tmp$4 = i > 1;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB21fixed__heap__sort__byGiE(arr, cmp) {
  const len = arr.end - arr.start | 0;
  if (2 === 0) {
    $panic();
  }
  const _bind = len / 2 | 0;
  let _tmp = _bind - 1 | 0;
  let _tmp$2 = _bind > 0;
  while (true) {
    const i = _tmp;
    const _more = _tmp$2;
    if (_more) {
      _M0FPB21fixed__sift__down__byGiE(arr, i, cmp);
      _tmp = i - 1 | 0;
      _tmp$2 = i > 0;
      continue;
    } else {
      break;
    }
  }
  let _tmp$3 = len - 1 | 0;
  let _tmp$4 = len > 1;
  while (true) {
    const i = _tmp$3;
    const _more = _tmp$4;
    if (_more) {
      _M0MPC15array12MutArrayView4swapGiE(arr, 0, i);
      _M0FPB21fixed__sift__down__byGiE(_M0MPC15array12MutArrayView5sliceGiE(arr, 0, i), 0, cmp);
      _tmp$3 = i - 1 | 0;
      _tmp$4 = i > 1;
      continue;
    } else {
      return;
    }
  }
}
function _M0FPB20fixed__partition__byGUisEE(arr, cmp, pivot_index) {
  _M0MPC15array12MutArrayView4swapGUisEE(arr, pivot_index, (arr.end - arr.start | 0) - 1 | 0);
  const pivot = arr.buf[arr.start + ((arr.end - arr.start | 0) - 1 | 0) | 0];
  const _bind = (arr.end - arr.start | 0) - 1 | 0;
  let _tmp = 0;
  let _tmp$2 = 0;
  let _tmp$3 = true;
  while (true) {
    const j = _tmp;
    const i = _tmp$2;
    const partitioned = _tmp$3;
    if (j < _bind) {
      if (cmp(arr.buf[arr.start + j | 0], pivot) < 0) {
        if (i !== j) {
          _M0MPC15array12MutArrayView4swapGUisEE(arr, i, j);
          _tmp = j + 1 | 0;
          _tmp$2 = i + 1 | 0;
          _tmp$3 = false;
          continue;
        } else {
          _tmp = j + 1 | 0;
          _tmp$2 = i + 1 | 0;
          continue;
        }
      } else {
        _tmp = j + 1 | 0;
        continue;
      }
    } else {
      _M0MPC15array12MutArrayView4swapGUisEE(arr, i, (arr.end - arr.start | 0) - 1 | 0);
      return { _0: i, _1: partitioned };
    }
  }
}
function _M0FPB20fixed__partition__byGiE(arr, cmp, pivot_index) {
  _M0MPC15array12MutArrayView4swapGiE(arr, pivot_index, (arr.end - arr.start | 0) - 1 | 0);
  const pivot = arr.buf[arr.start + ((arr.end - arr.start | 0) - 1 | 0) | 0];
  const _bind = (arr.end - arr.start | 0) - 1 | 0;
  let _tmp = 0;
  let _tmp$2 = 0;
  let _tmp$3 = true;
  while (true) {
    const j = _tmp;
    const i = _tmp$2;
    const partitioned = _tmp$3;
    if (j < _bind) {
      if (cmp(arr.buf[arr.start + j | 0], pivot) < 0) {
        if (i !== j) {
          _M0MPC15array12MutArrayView4swapGiE(arr, i, j);
          _tmp = j + 1 | 0;
          _tmp$2 = i + 1 | 0;
          _tmp$3 = false;
          continue;
        } else {
          _tmp = j + 1 | 0;
          _tmp$2 = i + 1 | 0;
          continue;
        }
      } else {
        _tmp = j + 1 | 0;
        continue;
      }
    } else {
      _M0MPC15array12MutArrayView4swapGiE(arr, i, (arr.end - arr.start | 0) - 1 | 0);
      return { _0: i, _1: partitioned };
    }
  }
}
function _M0FPB28fixed__try__bubble__sort__byGUisEE(arr, cmp) {
  const _bind = arr.end - arr.start | 0;
  let _tmp = 1;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp;
    const tries = _tmp$2;
    if (i < _bind) {
      let sorted;
      let _tmp$3 = i;
      let _tmp$4 = true;
      while (true) {
        const j = _tmp$3;
        const sorted$2 = _tmp$4;
        if (j > 0 && cmp(arr.buf[arr.start + (j - 1 | 0) | 0], arr.buf[arr.start + j | 0]) > 0) {
          _M0MPC15array12MutArrayView4swapGUisEE(arr, j, j - 1 | 0);
          _tmp$3 = j - 1 | 0;
          _tmp$4 = false;
          continue;
        } else {
          sorted = sorted$2;
          break;
        }
      }
      if (!sorted) {
        const tries$2 = tries + 1 | 0;
        if (tries$2 > 8) {
          return false;
        }
        _tmp = i + 1 | 0;
        _tmp$2 = tries$2;
        continue;
      } else {
        _tmp = i + 1 | 0;
        continue;
      }
    } else {
      return true;
    }
  }
}
function _M0FPB28fixed__try__bubble__sort__byGiE(arr, cmp) {
  const _bind = arr.end - arr.start | 0;
  let _tmp = 1;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp;
    const tries = _tmp$2;
    if (i < _bind) {
      let sorted;
      let _tmp$3 = i;
      let _tmp$4 = true;
      while (true) {
        const j = _tmp$3;
        const sorted$2 = _tmp$4;
        if (j > 0 && cmp(arr.buf[arr.start + (j - 1 | 0) | 0], arr.buf[arr.start + j | 0]) > 0) {
          _M0MPC15array12MutArrayView4swapGiE(arr, j, j - 1 | 0);
          _tmp$3 = j - 1 | 0;
          _tmp$4 = false;
          continue;
        } else {
          sorted = sorted$2;
          break;
        }
      }
      if (!sorted) {
        const tries$2 = tries + 1 | 0;
        if (tries$2 > 8) {
          return false;
        }
        _tmp = i + 1 | 0;
        _tmp$2 = tries$2;
        continue;
      } else {
        _tmp = i + 1 | 0;
        continue;
      }
    } else {
      return true;
    }
  }
}
function _M0FPB22fixed__quick__sort__byGUisEE(arr, cmp, pred, limit) {
  let _tmp = limit;
  let _tmp$2 = arr;
  let _tmp$3 = pred;
  let _tmp$4 = true;
  let _tmp$5 = true;
  while (true) {
    const limit$2 = _tmp;
    const arr$2 = _tmp$2;
    const pred$2 = _tmp$3;
    const was_partitioned = _tmp$4;
    const balanced = _tmp$5;
    const len = arr$2.end - arr$2.start | 0;
    if (len <= 16) {
      if (len >= 2) {
        _M0FPB23fixed__bubble__sort__byGUisEE(arr$2, cmp);
      }
      return undefined;
    }
    if (limit$2 === 0) {
      _M0FPB21fixed__heap__sort__byGUisEE(arr$2, cmp);
      return undefined;
    }
    const _bind = _M0FPB24fixed__choose__pivot__byGUisEE(arr$2, cmp);
    const _pivot_index = _bind._0;
    const _likely_sorted = _bind._1;
    if (was_partitioned && (balanced && _likely_sorted)) {
      if (_M0FPB28fixed__try__bubble__sort__byGUisEE(arr$2, cmp)) {
        return undefined;
      }
    }
    const _bind$2 = _M0FPB20fixed__partition__byGUisEE(arr$2, cmp, _pivot_index);
    const _pivot = _bind$2._0;
    const _partitioned = _bind$2._1;
    const _tmp$6 = _M0FPB7minimum(_pivot, len - _pivot | 0);
    if (8 === 0) {
      $panic();
    }
    const balanced$2 = _tmp$6 >= (len / 8 | 0);
    const limit$3 = !balanced$2 ? limit$2 - 1 | 0 : limit$2;
    if (pred$2 === undefined) {
    } else {
      const _Some = pred$2;
      const _p = _Some;
      if (cmp(_p, arr$2.buf[arr$2.start + _pivot | 0]) === 0) {
        let i;
        let _tmp$7 = _pivot;
        while (true) {
          const i$2 = _tmp$7;
          if (i$2 < len && cmp(_p, arr$2.buf[arr$2.start + i$2 | 0]) === 0) {
            _tmp$7 = i$2 + 1 | 0;
            continue;
          } else {
            i = i$2;
            break;
          }
        }
        _tmp = limit$3;
        _tmp$2 = _M0MPC15array12MutArrayView5sliceGUisEE(arr$2, i, len);
        _tmp$4 = _partitioned;
        _tmp$5 = balanced$2;
        continue;
      }
    }
    const left = _M0MPC15array12MutArrayView5sliceGUisEE(arr$2, 0, _pivot);
    const right = _M0MPC15array12MutArrayView5sliceGUisEE(arr$2, _pivot + 1 | 0, len);
    if ((left.end - left.start | 0) < (right.end - right.start | 0)) {
      _M0FPB22fixed__quick__sort__byGUisEE(left, cmp, pred$2, limit$3);
      _tmp = limit$3;
      _tmp$2 = right;
      _tmp$3 = arr$2.buf[arr$2.start + _pivot | 0];
      _tmp$4 = _partitioned;
      _tmp$5 = balanced$2;
      continue;
    } else {
      _M0FPB22fixed__quick__sort__byGUisEE(right, cmp, arr$2.buf[arr$2.start + _pivot | 0], limit$3);
      _tmp = limit$3;
      _tmp$2 = left;
      _tmp$4 = _partitioned;
      _tmp$5 = balanced$2;
      continue;
    }
  }
}
function _M0FPB22fixed__quick__sort__byGiE(arr, cmp, pred, limit) {
  let _tmp = limit;
  let _tmp$2 = arr;
  let _tmp$3 = pred;
  let _tmp$4 = true;
  let _tmp$5 = true;
  while (true) {
    const limit$2 = _tmp;
    const arr$2 = _tmp$2;
    const pred$2 = _tmp$3;
    const was_partitioned = _tmp$4;
    const balanced = _tmp$5;
    const len = arr$2.end - arr$2.start | 0;
    if (len <= 16) {
      if (len >= 2) {
        _M0FPB23fixed__bubble__sort__byGiE(arr$2, cmp);
      }
      return undefined;
    }
    if (limit$2 === 0) {
      _M0FPB21fixed__heap__sort__byGiE(arr$2, cmp);
      return undefined;
    }
    const _bind = _M0FPB24fixed__choose__pivot__byGiE(arr$2, cmp);
    const _pivot_index = _bind._0;
    const _likely_sorted = _bind._1;
    if (was_partitioned && (balanced && _likely_sorted)) {
      if (_M0FPB28fixed__try__bubble__sort__byGiE(arr$2, cmp)) {
        return undefined;
      }
    }
    const _bind$2 = _M0FPB20fixed__partition__byGiE(arr$2, cmp, _pivot_index);
    const _pivot = _bind$2._0;
    const _partitioned = _bind$2._1;
    const _tmp$6 = _M0FPB7minimum(_pivot, len - _pivot | 0);
    if (8 === 0) {
      $panic();
    }
    const balanced$2 = _tmp$6 >= (len / 8 | 0);
    const limit$3 = !balanced$2 ? limit$2 - 1 | 0 : limit$2;
    if (pred$2 === undefined) {
    } else {
      const _Some = pred$2;
      const _p = _Some;
      if (cmp(_p, arr$2.buf[arr$2.start + _pivot | 0]) === 0) {
        let i;
        let _tmp$7 = _pivot;
        while (true) {
          const i$2 = _tmp$7;
          if (i$2 < len && cmp(_p, arr$2.buf[arr$2.start + i$2 | 0]) === 0) {
            _tmp$7 = i$2 + 1 | 0;
            continue;
          } else {
            i = i$2;
            break;
          }
        }
        _tmp = limit$3;
        _tmp$2 = _M0MPC15array12MutArrayView5sliceGiE(arr$2, i, len);
        _tmp$4 = _partitioned;
        _tmp$5 = balanced$2;
        continue;
      }
    }
    const left = _M0MPC15array12MutArrayView5sliceGiE(arr$2, 0, _pivot);
    const right = _M0MPC15array12MutArrayView5sliceGiE(arr$2, _pivot + 1 | 0, len);
    if ((left.end - left.start | 0) < (right.end - right.start | 0)) {
      _M0FPB22fixed__quick__sort__byGiE(left, cmp, pred$2, limit$3);
      _tmp = limit$3;
      _tmp$2 = right;
      _tmp$3 = arr$2.buf[arr$2.start + _pivot | 0];
      _tmp$4 = _partitioned;
      _tmp$5 = balanced$2;
      continue;
    } else {
      _M0FPB22fixed__quick__sort__byGiE(right, cmp, arr$2.buf[arr$2.start + _pivot | 0], limit$3);
      _tmp = limit$3;
      _tmp$2 = left;
      _tmp$4 = _partitioned;
      _tmp$5 = balanced$2;
      continue;
    }
  }
}
function _M0MPC15array12MutArrayView8sort__byGUisEE(self, cmp) {
  _M0FPB22fixed__quick__sort__byGUisEE(self, cmp, undefined, _M0FPB17fixed__get__limit(self.end - self.start | 0));
}
function _M0MPC15array12MutArrayView8sort__byGiE(self, cmp) {
  _M0FPB22fixed__quick__sort__byGiE(self, cmp, undefined, _M0FPB17fixed__get__limit(self.end - self.start | 0));
}
function _M0MPC15array5Array4sortGiE(self) {
  const _bind = self.len;
  _M0MPC15array12MutArrayView4sortGiE(new _M0TPB12MutArrayViewGiE(self.buf, 0, _bind));
}
function _M0MPC15array5Array8sort__byGUisEE(self, cmp) {
  const _bind = self.len;
  _M0MPC15array12MutArrayView8sort__byGUisEE(new _M0TPB12MutArrayViewGUisEE(self.buf, 0, _bind), cmp);
}
function _M0MPC15array5Array8sort__byGiE(self, cmp) {
  const _bind = self.len;
  _M0MPC15array12MutArrayView8sort__byGiE(new _M0TPB12MutArrayViewGiE(self.buf, 0, _bind), cmp);
}
function _M0MPC15array5Array12unsafe__blitGiE(dst, dst_offset, src, src_offset, len) {
  _M0MPC15array10FixedArray12unsafe__blitGRPB17UnsafeMaybeUninitGiEE(_M0MPC15array5Array6bufferGiE(dst), dst_offset, _M0MPC15array5Array6bufferGiE(src), src_offset, len);
}
function _M0MPC15array5Array4makeGiE(len, elem) {
  const arr = _M0MPC15array5Array20unsafe__make__uninitGiE(len);
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < len) {
      arr.buf[i] = elem;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return arr;
}
function _M0MPC15array5Array3popGRPC14json10WriteFrameE(self) {
  const len = self.len;
  if (len === 0) {
    return undefined;
  } else {
    const index = len - 1 | 0;
    const v = self.buf[index];
    self.len = index;
    return v;
  }
}
function _M0MPC15array5Array4copyGiE(self) {
  const len = self.len;
  if (len === 0) {
    return new _M0TPB5ArrayGiE([], 0);
  }
  const arr = _M0MPC15array5Array20unsafe__make__uninitGiE(len);
  _M0MPC15array5Array12unsafe__blitGiE(arr, 0, self, 0, len);
  return arr;
}
function _M0IPC15array5ArrayPB2Eq5equalGRPC14json4JsonE(self, other) {
  const self_len = self.len;
  const other_len = other.len;
  if (self_len === other_len) {
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < self_len) {
        if (_M0IPC14json4JsonPB2Eq5equal(self.buf[i], other.buf[i])) {
        } else {
          return false;
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        return true;
      }
    }
  } else {
    return false;
  }
}
function _M0MPC15array5Array3anyGiE(self, f) {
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
function _M0MPC15array5Array3mapGRPC14json4JsonRPC14json4JsonE(self, f) {
  const arr = _M0MPC15array5Array20unsafe__make__uninitGRPC14json4JsonE(self.len);
  const _bind = self.len;
  const _bind$2 = self.buf;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const v = _bind$2[i];
      const _bind$3 = f(v);
      arr.buf[i] = _bind$3;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return arr;
}
function _M0MPC15array5Array3mapGiRPC14json4JsonE(self, f) {
  const arr = _M0MPC15array5Array20unsafe__make__uninitGRPC14json4JsonE(self.len);
  const _bind = self.len;
  const _bind$2 = self.buf;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const v = _bind$2[i];
      const _bind$3 = f(v);
      arr.buf[i] = _bind$3;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return arr;
}
function _M0MPC15array5Array3mapGsRPC14json4JsonE(self, f) {
  const arr = _M0MPC15array5Array20unsafe__make__uninitGRPC14json4JsonE(self.len);
  const _bind = self.len;
  const _bind$2 = self.buf;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const v = _bind$2[i];
      const _bind$3 = f(v);
      arr.buf[i] = _bind$3;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return arr;
}
function _M0MPC15array5Array3mapGRP221microscope0332_2dstar10metascreen15ValidationErrorRPC14json4JsonE(self, f) {
  const arr = _M0MPC15array5Array20unsafe__make__uninitGRPC14json4JsonE(self.len);
  const _bind = self.len;
  const _bind$2 = self.buf;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const v = _bind$2[i];
      const _bind$3 = f(v);
      arr.buf[i] = _bind$3;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return arr;
}
function _M0MPC15array5Array3mapGRP221microscope0332_2dstar10metascreen11StudyDesignRP221microscope0332_2dstar10metascreen9ConditionE(self, f) {
  const arr = _M0MPC15array5Array20unsafe__make__uninitGRPC14json4JsonE(self.len);
  const _bind = self.len;
  const _bind$2 = self.buf;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const v = _bind$2[i];
      const _bind$3 = f(v);
      arr.buf[i] = _bind$3;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return arr;
}
function _M0MPC15array5Array3mapGRP221microscope0332_2dstar10metascreen8WireFactRP221microscope0332_2dstar10metascreen14LiteratureFactE(self, f) {
  const arr = _M0MPC15array5Array20unsafe__make__uninitGRPC14json4JsonE(self.len);
  const _bind = self.len;
  const _bind$2 = self.buf;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const v = _bind$2[i];
      const _bind$3 = f(v);
      arr.buf[i] = _bind$3;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return arr;
}
function _M0MPC15array5Array3mapGRP221microscope0332_2dstar10metascreen14DesignCitationRPC14json4JsonE(self, f) {
  const arr = _M0MPC15array5Array20unsafe__make__uninitGRPC14json4JsonE(self.len);
  const _bind = self.len;
  const _bind$2 = self.buf;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const v = _bind$2[i];
      const _bind$3 = f(v);
      arr.buf[i] = _bind$3;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return arr;
}
function _M0MPC15array5Array3mapGRP221microscope0332_2dstar10metascreen15AtomicCriterionRP221microscope0332_2dstar10metascreen11ObservationE(self, f) {
  const arr = _M0MPC15array5Array20unsafe__make__uninitGRPC14json4JsonE(self.len);
  const _bind = self.len;
  const _bind$2 = self.buf;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const v = _bind$2[i];
      const _bind$3 = f(v);
      arr.buf[i] = _bind$3;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return arr;
}
function _M0MPC15array5Array3mapGRP221microscope0332_2dstar10metascreen15AtomicCriterionRP221microscope0332_2dstar10metascreen19CriterionEvaluationE(self, f) {
  const arr = _M0MPC15array5Array20unsafe__make__uninitGRPC14json4JsonE(self.len);
  const _bind = self.len;
  const _bind$2 = self.buf;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const v = _bind$2[i];
      const _bind$3 = f(v);
      arr.buf[i] = _bind$3;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return arr;
}
function _M0MPC15array5Array3mapGRP221microscope0332_2dstar10metascreen18DuplicateCandidateRPC14json4JsonE(self, f) {
  const arr = _M0MPC15array5Array20unsafe__make__uninitGRPC14json4JsonE(self.len);
  const _bind = self.len;
  const _bind$2 = self.buf;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const v = _bind$2[i];
      const _bind$3 = f(v);
      arr.buf[i] = _bind$3;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return arr;
}
function _M0MPC15array5Array3mapGRP221microscope0332_2dstar10metascreen19CriterionEvaluationRPC14json4JsonE(self, f) {
  const arr = _M0MPC15array5Array20unsafe__make__uninitGRPC14json4JsonE(self.len);
  const _bind = self.len;
  const _bind$2 = self.buf;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const v = _bind$2[i];
      const _bind$3 = f(v);
      arr.buf[i] = _bind$3;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return arr;
}
function _M0MPC15array5Array6filterGRPB5ArrayGiEE(self, f) {
  const _acc = new _M0TPB5ArrayGRPB5ArrayGiEE([], 0);
  const _bind = self.len;
  const _bind$2 = self.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const v = _bind$2[_];
      if (f(v)) {
        _M0MPC15array5Array4pushGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(_acc, v);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      return _acc;
    }
  }
}
function _M0MPC15array5Array8containsGRPC14json4JsonE(self, value) {
  const _bind = self.len;
  const _bind$2 = self.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const v = _bind$2[_];
      if (_M0IPC14json4JsonPB2Eq5equal(v, value)) {
        return true;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      return false;
    }
  }
}
function _M0MPC15array5Array8containsGsE(self, value) {
  const _bind = self.len;
  const _bind$2 = self.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const v = _bind$2[_];
      if (v === value) {
        return true;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      return false;
    }
  }
}
function _M0FPC28internal7strconv10range__errGuE() {
  return new _M0DTPC16result6ResultGuRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv15range__err__str));
}
function _M0FPC28internal7strconv11syntax__errGRPC16string10StringViewE() {
  return new _M0DTPC16result6ResultGRPC16string10StringViewRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0FPC28internal7strconv11syntax__errGORPC28internal7strconv6NumberE() {
  return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0FPC28internal7strconv11syntax__errGuE() {
  return new _M0DTPC16result6ResultGuRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0FPC28internal7strconv11syntax__errGdE() {
  return new _M0DTPC16result6ResultGdRPB7FailureE3Err(new _M0DTPC15error5Error48moonbitlang_2fcore_2fbuiltin_2eFailure_2eFailure(_M0FPC28internal7strconv16syntax__err__str));
}
function _M0EPC16string10StringViewPC28internal7strconv12fold__digitsGlE(self, init, f) {
  let _tmp = self;
  let _tmp$2 = init;
  let _tmp$3 = 0;
  while (true) {
    const str = _tmp;
    const ret = _tmp$2;
    const len = _tmp$3;
    _L: {
      if ((str.end - str.start | 0) >= 1) {
        const _x = str.str.charCodeAt(str.start);
        if (_x >= 48 && _x <= 57) {
          const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
          _tmp = _x$2;
          _tmp$2 = f(_x - 48 | 0, ret);
          _tmp$3 = len + 1 | 0;
          continue;
        } else {
          if (_x === 95) {
            const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
            _tmp = _x$2;
            continue;
          } else {
            break _L;
          }
        }
      } else {
        break _L;
      }
    }
    return { _0: str, _1: ret, _2: len };
  }
}
function _M0FPC28internal7strconv13parse__digits(s, x) {
  return _M0EPC16string10StringViewPC28internal7strconv12fold__digitsGlE(s, x, (digit, acc) => BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + BigInt.asUintN(64, BigInt(digit >>> 0))));
}
function _M0FPC28internal7strconv20try__parse__19digits(s, x) {
  let _tmp = s;
  let _tmp$2 = x;
  let _tmp$3 = 0;
  while (true) {
    const s$2 = _tmp;
    const x$2 = _tmp$2;
    const len = _tmp$3;
    let s$3;
    _L: {
      if ((s$2.end - s$2.start | 0) >= 1) {
        const _x = s$2.str.charCodeAt(s$2.start);
        if (_x >= 48 && _x <= 57) {
          const _x$2 = new _M0TPC16string10StringView(s$2.str, s$2.start + 1 | 0, s$2.end);
          if (BigInt.asUintN(64, x$2) < BigInt.asUintN(64, _M0FPC28internal7strconv17min__19digit__int)) {
            _tmp = _x$2;
            _tmp$2 = BigInt.asUintN(64, BigInt.asUintN(64, x$2 * 10n) + BigInt.asUintN(64, BigInt((_x - 48 | 0) >>> 0)));
            _tmp$3 = len + 1 | 0;
            continue;
          } else {
            s$3 = s$2;
            break _L;
          }
        } else {
          if (_x === 95) {
            const _x$2 = new _M0TPC16string10StringView(s$2.str, s$2.start + 1 | 0, s$2.end);
            _tmp = _x$2;
            continue;
          } else {
            s$3 = s$2;
            break _L;
          }
        }
      } else {
        s$3 = s$2;
        break _L;
      }
    }
    return { _0: s$3, _1: x$2, _2: len };
  }
}
function _M0FPC28internal7strconv17parse__scientific(s) {
  let s$2 = s;
  let neg_exp = false;
  let rest;
  let ch;
  _L: {
    _L$2: {
      const _bind = s$2;
      if ((_bind.end - _bind.start | 0) >= 1) {
        const _x = _bind.str.charCodeAt(_bind.start);
        switch (_x) {
          case 43: {
            const _x$2 = new _M0TPC16string10StringView(_bind.str, _bind.start + 1 | 0, _bind.end);
            rest = _x$2;
            ch = _x;
            break _L$2;
          }
          case 45: {
            const _x$3 = new _M0TPC16string10StringView(_bind.str, _bind.start + 1 | 0, _bind.end);
            rest = _x$3;
            ch = _x;
            break _L$2;
          }
        }
      }
      break _L;
    }
    neg_exp = ch === 45;
    s$2 = rest;
  }
  _L$2: {
    const _bind = s$2;
    if ((_bind.end - _bind.start | 0) >= 1) {
      const _x = _bind.str.charCodeAt(_bind.start);
      if (_x >= 48 && _x <= 57) {
        const _bind$2 = _M0EPC16string10StringViewPC28internal7strconv12fold__digitsGlE(s$2, _M0FPC28internal7strconv17parse__scientificN8exp__numS3790, (digit, exp_num) => BigInt.asIntN(64, exp_num) < BigInt.asIntN(64, 65536n) ? BigInt.asUintN(64, BigInt.asUintN(64, 10n * exp_num) + BigInt.asUintN(64, BigInt(digit))) : exp_num);
        const _s = _bind$2._0;
        const _exp_num = _bind$2._1;
        return neg_exp ? { _0: _s, _1: BigInt.asUintN(64, -_exp_num) } : { _0: _s, _1: _exp_num };
      } else {
        break _L$2;
      }
    } else {
      break _L$2;
    }
  }
  return undefined;
}
function _M0FPC28internal7strconv13parse__number(s) {
  let s$2;
  let negative;
  _L: {
    let rest;
    _L$2: {
      if ((s.end - s.start | 0) >= 1) {
        const _x = s.str.charCodeAt(s.start);
        switch (_x) {
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(s.str, s.start + 1 | 0, s.end);
            s$2 = _x$2;
            negative = true;
            break _L;
          }
          case 43: {
            const _x$3 = new _M0TPC16string10StringView(s.str, s.start + 1 | 0, s.end);
            rest = _x$3;
            break _L$2;
          }
          default: {
            rest = s;
            break _L$2;
          }
        }
      } else {
        rest = s;
        break _L$2;
      }
    }
    s$2 = rest;
    negative = false;
    break _L;
  }
  if (_M0MPC16string10StringView9is__empty(s$2)) {
    return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
  }
  const _bind = _M0FPC28internal7strconv13parse__digits(s$2, 0n);
  const _s = _bind._0;
  const _mantissa = _bind._1;
  const _consumed = _bind._2;
  let mantissa = _mantissa;
  let s$3 = _s;
  let n_digits = _consumed;
  let n_after_dot = 0;
  let exponent = 0n;
  const _bind$2 = s$3;
  if ((_bind$2.end - _bind$2.start | 0) >= 1) {
    const _x = _bind$2.str.charCodeAt(_bind$2.start);
    if (_x === 46) {
      const _x$2 = new _M0TPC16string10StringView(_bind$2.str, _bind$2.start + 1 | 0, _bind$2.end);
      s$3 = _x$2;
      const _bind$3 = _M0FPC28internal7strconv13parse__digits(s$3, mantissa);
      const _new_s = _bind$3._0;
      const _new_mantissa = _bind$3._1;
      const _consumed_digit = _bind$3._2;
      s$3 = _new_s;
      mantissa = _new_mantissa;
      n_after_dot = _consumed_digit;
      exponent = BigInt.asUintN(64, -BigInt.asUintN(64, BigInt(n_after_dot)));
    }
  }
  n_digits = n_digits + n_after_dot | 0;
  if (n_digits === 0) {
    return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
  }
  let exp_number = 0n;
  let rest;
  _L$2: {
    _L$3: {
      const _bind$3 = s$3;
      if ((_bind$3.end - _bind$3.start | 0) >= 1) {
        const _x = _bind$3.str.charCodeAt(_bind$3.start);
        switch (_x) {
          case 101: {
            const _x$2 = new _M0TPC16string10StringView(_bind$3.str, _bind$3.start + 1 | 0, _bind$3.end);
            rest = _x$2;
            break _L$3;
          }
          case 69: {
            const _x$3 = new _M0TPC16string10StringView(_bind$3.str, _bind$3.start + 1 | 0, _bind$3.end);
            rest = _x$3;
            break _L$3;
          }
        }
      }
      break _L$2;
    }
    const _bind$3 = _M0FPC28internal7strconv17parse__scientific(rest);
    let _bind$4;
    if (_bind$3 === undefined) {
      return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
    } else {
      const _Some = _bind$3;
      _bind$4 = _Some;
    }
    const _new_s = _bind$4._0;
    const _exp_number_val = _bind$4._1;
    s$3 = _new_s;
    exp_number = _exp_number_val;
    exponent = BigInt.asUintN(64, exponent + exp_number);
  }
  const _bind$3 = s$3;
  if ((_bind$3.end - _bind$3.start | 0) === 0) {
    if (n_digits <= 19) {
      return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(new _M0TPC28internal7strconv6Number(exponent, mantissa, negative, false));
    }
    n_digits = n_digits - 19 | 0;
    let many_digits = false;
    let _tmp = s.str;
    let _tmp$2 = s.start;
    let _tmp$3 = s.end;
    _L$3: while (true) {
      const s_str = _tmp;
      const s_start = _tmp$2;
      const s_end = _tmp$3;
      _L$4: {
        let rest$2;
        let ch;
        _L$5: {
          if ((s_end - s_start | 0) >= 1) {
            const _x = s_str.charCodeAt(s_start);
            switch (_x) {
              case 48: {
                const _x$2 = new _M0TPC16string10StringView(s_str, s_start + 1 | 0, s_end);
                rest$2 = _x$2;
                ch = _x;
                break _L$5;
              }
              case 46: {
                const _x$3 = new _M0TPC16string10StringView(s_str, s_start + 1 | 0, s_end);
                rest$2 = _x$3;
                ch = _x;
                break _L$5;
              }
              default: {
                break _L$4;
              }
            }
          } else {
            break _L$4;
          }
        }
        const _tmp$4 = n_digits;
        const _tmp$5 = ch - 46 | 0;
        if (2 === 0) {
          $panic();
        }
        n_digits = _tmp$4 - (_tmp$5 / 2 | 0) | 0;
        _tmp = rest$2.str;
        _tmp$2 = rest$2.start;
        _tmp$3 = rest$2.end;
        continue;
      }
      break;
    }
    if (n_digits > 0) {
      many_digits = true;
      mantissa = 0n;
      const _bind$4 = _M0FPC28internal7strconv20try__parse__19digits(s, mantissa);
      const _s$2 = _bind$4._0;
      const _new_mantissa = _bind$4._1;
      const _consumed_digit = _bind$4._2;
      mantissa = _new_mantissa;
      let _tmp$4;
      if (BigInt.asUintN(64, mantissa) >= BigInt.asUintN(64, _M0FPC28internal7strconv17min__19digit__int)) {
        _tmp$4 = _consumed_digit;
      } else {
        if (_M0MPC16string6String24char__length__ge_2einner(_s$2.str, 1, _s$2.start, _s$2.end)) {
          const _tmp$5 = _s$2.str;
          const _bind$5 = _M0MPC16string6String29offset__of__nth__char_2einner(_s$2.str, 1, _s$2.start, _s$2.end);
          let _tmp$6;
          if (_bind$5 === undefined) {
            _tmp$6 = _s$2.end;
          } else {
            const _Some = _bind$5;
            _tmp$6 = _Some;
          }
          const _x = new _M0TPC16string10StringView(_tmp$5, _tmp$6, _s$2.end);
          const _bind$6 = _M0FPC28internal7strconv20try__parse__19digits(_x, mantissa);
          const _new_mantissa$2 = _bind$6._1;
          const _consumed_digit$2 = _bind$6._2;
          mantissa = _new_mantissa$2;
          _tmp$4 = _consumed_digit$2;
        } else {
          return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(undefined);
        }
      }
      exponent = BigInt.asUintN(64, BigInt(_tmp$4));
      exponent = BigInt.asUintN(64, exponent + exp_number);
    }
    return new _M0DTPC16result6ResultGORPC28internal7strconv6NumberRPC15error5ErrorE2Ok(new _M0TPC28internal7strconv6Number(exponent, mantissa, negative, many_digits));
  } else {
    return _M0FPC28internal7strconv11syntax__errGORPC28internal7strconv6NumberE();
  }
}
function _M0FPC28internal7strconv15parse__inf__nan(rest) {
  let pos;
  let rest$2;
  _L: {
    let rest$3;
    _L$2: {
      if ((rest.end - rest.start | 0) >= 1) {
        const _x = rest.str.charCodeAt(rest.start);
        switch (_x) {
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(rest.str, rest.start + 1 | 0, rest.end);
            pos = false;
            rest$2 = _x$2;
            break _L;
          }
          case 43: {
            const _x$3 = new _M0TPC16string10StringView(rest.str, rest.start + 1 | 0, rest.end);
            rest$3 = _x$3;
            break _L$2;
          }
          default: {
            rest$3 = rest;
            break _L$2;
          }
        }
      } else {
        rest$3 = rest;
        break _L$2;
      }
    }
    pos = true;
    rest$2 = rest$3;
    break _L;
  }
  let _cursor_297 = 0;
  const _input_end_299 = rest$2.end - rest$2.start | 0;
  let _accept_state_300 = -1;
  let _match_end_301 = -1;
  let _labelled_block_result;
  _L$2: {
    let _labelled_block_result$2;
    _L$3: {
      if ((_cursor_297 + 2 | 0) < _input_end_299) {
        let _labelled_block_result$3;
        _L$4: {
          let _labelled_block_result$4;
          _L$5: {
            const _next_char_322 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
            _cursor_297 = _cursor_297 + 1 | 0;
            if (_next_char_322 < 79) {
              if (_next_char_322 < 74) {
                if (_next_char_322 < 73) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$3 = undefined;
                  break _L$4;
                }
              } else {
                if (_next_char_322 > 77) {
                  _labelled_block_result$4 = undefined;
                  break _L$5;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            } else {
              if (_next_char_322 > 104) {
                if (_next_char_322 < 110) {
                  if (_next_char_322 < 106) {
                    _labelled_block_result$3 = undefined;
                    break _L$4;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  if (_next_char_322 > 110) {
                    _labelled_block_result = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  }
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          let _labelled_block_result$5;
          _L$6: {
            const _next_char_320 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
            _cursor_297 = _cursor_297 + 1 | 0;
            if (_next_char_320 < 66) {
              if (_next_char_320 < 65) {
                _labelled_block_result = undefined;
                break _L$2;
              } else {
                _labelled_block_result$5 = undefined;
                break _L$6;
              }
            } else {
              if (_next_char_320 > 96) {
                if (_next_char_320 < 98) {
                  _labelled_block_result$5 = undefined;
                  break _L$6;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          let _labelled_block_result$6;
          _L$7: {
            const _next_char_318 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
            _cursor_297 = _cursor_297 + 1 | 0;
            if (_next_char_318 < 79) {
              if (_next_char_318 < 78) {
                _labelled_block_result = undefined;
                break _L$2;
              } else {
                _labelled_block_result$6 = undefined;
                break _L$7;
              }
            } else {
              if (_next_char_318 > 109) {
                if (_next_char_318 < 111) {
                  _labelled_block_result$6 = undefined;
                  break _L$7;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          if (_cursor_297 < _input_end_299) {
            _labelled_block_result = undefined;
            break _L$2;
          } else {
            _accept_state_300 = 0;
            _match_end_301 = _cursor_297;
            _labelled_block_result = undefined;
            break _L$2;
          }
        }
        let _labelled_block_result$4;
        _L$5: {
          const _next_char_316 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
          _cursor_297 = _cursor_297 + 1 | 0;
          if (_next_char_316 < 79) {
            if (_next_char_316 < 78) {
              _labelled_block_result = undefined;
              break _L$2;
            } else {
              _labelled_block_result$4 = undefined;
              break _L$5;
            }
          } else {
            if (_next_char_316 > 109) {
              if (_next_char_316 < 111) {
                _labelled_block_result$4 = undefined;
                break _L$5;
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            } else {
              _labelled_block_result = undefined;
              break _L$2;
            }
          }
        }
        let _labelled_block_result$5;
        _L$6: {
          const _next_char_314 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
          _cursor_297 = _cursor_297 + 1 | 0;
          if (_next_char_314 < 71) {
            if (_next_char_314 < 70) {
              _labelled_block_result = undefined;
              break _L$2;
            } else {
              _labelled_block_result$5 = undefined;
              break _L$6;
            }
          } else {
            if (_next_char_314 > 101) {
              if (_next_char_314 < 103) {
                _labelled_block_result$5 = undefined;
                break _L$6;
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            } else {
              _labelled_block_result = undefined;
              break _L$2;
            }
          }
        }
        if (_cursor_297 < _input_end_299) {
          let _labelled_block_result$6;
          _L$7: {
            const _next_char_312 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
            _cursor_297 = _cursor_297 + 1 | 0;
            if (_next_char_312 < 74) {
              if (_next_char_312 < 73) {
                _labelled_block_result = undefined;
                break _L$2;
              } else {
                _labelled_block_result$6 = undefined;
                break _L$7;
              }
            } else {
              if (_next_char_312 > 104) {
                if (_next_char_312 < 106) {
                  _labelled_block_result$6 = undefined;
                  break _L$7;
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          }
          if ((_cursor_297 + 3 | 0) < _input_end_299) {
            let _labelled_block_result$7;
            _L$8: {
              const _next_char_310 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
              _cursor_297 = _cursor_297 + 1 | 0;
              if (_next_char_310 < 79) {
                if (_next_char_310 < 78) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$7 = undefined;
                  break _L$8;
                }
              } else {
                if (_next_char_310 > 109) {
                  if (_next_char_310 < 111) {
                    _labelled_block_result$7 = undefined;
                    break _L$8;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            let _labelled_block_result$8;
            _L$9: {
              const _next_char_308 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
              _cursor_297 = _cursor_297 + 1 | 0;
              if (_next_char_308 < 74) {
                if (_next_char_308 < 73) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$8 = undefined;
                  break _L$9;
                }
              } else {
                if (_next_char_308 > 104) {
                  if (_next_char_308 < 106) {
                    _labelled_block_result$8 = undefined;
                    break _L$9;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            let _labelled_block_result$9;
            _L$10: {
              const _next_char_306 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
              _cursor_297 = _cursor_297 + 1 | 0;
              if (_next_char_306 < 85) {
                if (_next_char_306 < 84) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$9 = undefined;
                  break _L$10;
                }
              } else {
                if (_next_char_306 > 115) {
                  if (_next_char_306 < 117) {
                    _labelled_block_result$9 = undefined;
                    break _L$10;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            let _labelled_block_result$10;
            _L$11: {
              const _next_char_304 = rest$2.str.charCodeAt(rest$2.start + _cursor_297 | 0);
              _cursor_297 = _cursor_297 + 1 | 0;
              if (_next_char_304 < 90) {
                if (_next_char_304 < 89) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$10 = undefined;
                  break _L$11;
                }
              } else {
                if (_next_char_304 > 120) {
                  if (_next_char_304 < 122) {
                    _labelled_block_result$10 = undefined;
                    break _L$11;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            if (_cursor_297 < _input_end_299) {
              _labelled_block_result = undefined;
              break _L$2;
            } else {
              _labelled_block_result$2 = undefined;
              break _L$3;
            }
          } else {
            _labelled_block_result = undefined;
            break _L$2;
          }
        } else {
          _labelled_block_result$2 = undefined;
          break _L$3;
        }
      } else {
        _labelled_block_result = undefined;
        break _L$2;
      }
    }
    _accept_state_300 = 1;
    _match_end_301 = _cursor_297;
    _labelled_block_result = undefined;
    break _L$2;
  }
  const _bind = _accept_state_300;
  switch (_bind) {
    case 0: {
      return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_M0FPC16double14not__a__number);
    }
    case 1: {
      return pos ? new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_M0FPC16double8infinity) : new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_M0FPC16double13neg__infinity);
    }
    default: {
      return _M0FPC28internal7strconv11syntax__errGdE();
    }
  }
}
function _M0FPC28internal7strconv12checked__mul(a, b) {
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 0n) || BigInt.asUintN(64, b) === BigInt.asUintN(64, 0n)) {
    return _M0FPC28internal7strconv12checked__mulN6constrS3918;
  }
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 1n)) {
    return b;
  }
  if (BigInt.asUintN(64, b) === BigInt.asUintN(64, 1n)) {
    return a;
  }
  if ($i64_clz(b) === 0 || $i64_clz(a) === 0) {
    return undefined;
  }
  if (b === 0n) {
    $panic();
  }
  const quotient = BigInt.asUintN(64, BigInt.asUintN(64, 18446744073709551615n) / BigInt.asUintN(64, b));
  if (BigInt.asUintN(64, a) > BigInt.asUintN(64, quotient)) {
    return undefined;
  }
  return BigInt.asUintN(64, a * b);
}
function _M0FPC28internal7strconv17check__underscore(str) {
  if (_M0MPC16string10StringView20contains__code__unit(str, _M0MPC16uint166UInt166UInt16(95))) {
    let rest;
    if ((str.end - str.start | 0) >= 1) {
      const _x = str.str.charCodeAt(str.start);
      switch (_x) {
        case 43: {
          const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
          rest = _x$2;
          break;
        }
        case 45: {
          const _x$3 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
          rest = _x$3;
          break;
        }
        default: {
          rest = str;
        }
      }
    } else {
      rest = str;
    }
    let rest$2;
    let allow_underscore;
    let hex;
    _L: {
      let _cursor_216 = 0;
      const _input_end_218 = rest.end - rest.start | 0;
      let _accept_state_219 = -1;
      let _match_end_220 = -1;
      let _labelled_block_result;
      _L$2: {
        if ((_cursor_216 + 1 | 0) < _input_end_218) {
          if (rest.str.charCodeAt(rest.start + _cursor_216 | 0) === 48) {
            _cursor_216 = _cursor_216 + 1 | 0;
            let _labelled_block_result$2;
            _L$3: {
              let _labelled_block_result$3;
              _L$4: {
                let _labelled_block_result$4;
                _L$5: {
                  const _next_char_222 = rest.str.charCodeAt(rest.start + _cursor_216 | 0);
                  _cursor_216 = _cursor_216 + 1 | 0;
                  if (_next_char_222 < 89) {
                    if (_next_char_222 < 79) {
                      if (_next_char_222 === 66) {
                        _labelled_block_result$2 = undefined;
                        break _L$3;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    } else {
                      if (_next_char_222 > 79) {
                        if (_next_char_222 < 88) {
                          _labelled_block_result = undefined;
                          break _L$2;
                        } else {
                          _labelled_block_result$4 = undefined;
                          break _L$5;
                        }
                      } else {
                        _labelled_block_result$3 = undefined;
                        break _L$4;
                      }
                    }
                  } else {
                    if (_next_char_222 > 97) {
                      if (_next_char_222 < 112) {
                        if (_next_char_222 < 99) {
                          _labelled_block_result$2 = undefined;
                          break _L$3;
                        } else {
                          if (_next_char_222 > 110) {
                            _labelled_block_result$3 = undefined;
                            break _L$4;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        }
                      } else {
                        if (_next_char_222 > 119) {
                          if (_next_char_222 < 121) {
                            _labelled_block_result$4 = undefined;
                            break _L$5;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      }
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  }
                }
                _accept_state_219 = 2;
                _match_end_220 = _cursor_216;
                _labelled_block_result = undefined;
                break _L$2;
              }
              _accept_state_219 = 1;
              _match_end_220 = _cursor_216;
              _labelled_block_result = undefined;
              break _L$2;
            }
            _accept_state_219 = 0;
            _match_end_220 = _cursor_216;
            _labelled_block_result = undefined;
            break _L$2;
          } else {
            _labelled_block_result = undefined;
            break _L$2;
          }
        } else {
          _labelled_block_result = undefined;
          break _L$2;
        }
      }
      const _bind = _accept_state_219;
      switch (_bind) {
        case 2: {
          const rest$3 = _M0MPC16string10StringView12unsafe__view(rest, _match_end_220, _input_end_218);
          rest$2 = rest$3;
          allow_underscore = true;
          hex = true;
          break _L;
        }
        case 1: {
          const rest$4 = _M0MPC16string10StringView12unsafe__view(rest, _match_end_220, _input_end_218);
          rest$2 = rest$4;
          allow_underscore = true;
          hex = false;
          break _L;
        }
        case 0: {
          const rest$5 = _M0MPC16string10StringView12unsafe__view(rest, _match_end_220, _input_end_218);
          rest$2 = rest$5;
          allow_underscore = true;
          hex = false;
          break _L;
        }
        default: {
          rest$2 = rest;
          allow_underscore = false;
          hex = false;
          break _L;
        }
      }
    }
    let _tmp = rest$2.str;
    let _tmp$2 = rest$2.start;
    let _tmp$3 = rest$2.end;
    let _tmp$4 = allow_underscore;
    let _tmp$5 = false;
    while (true) {
      const rest_str = _tmp;
      const rest_start = _tmp$2;
      const rest_end = _tmp$3;
      const allow_underscore$2 = _tmp$4;
      const follow_underscore = _tmp$5;
      let rest$3;
      _L$2: {
        _L$3: {
          let rest$4;
          _L$4: {
            _L$5: {
              let rest$5;
              _L$6: {
                let rest$6;
                _L$7: {
                  if ((rest_end - rest_start | 0) === 0) {
                    return true;
                  } else {
                    if ((rest_end - rest_start | 0) === 1) {
                      const _x = rest_str.charCodeAt(rest_start);
                      if (_x === 95) {
                        return false;
                      } else {
                        if (_x >= 48 && _x <= 57) {
                          const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                          rest$6 = _x$2;
                          break _L$7;
                        } else {
                          if (_x >= 97 && _x <= 102) {
                            const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                            if (hex) {
                              rest$5 = _x$2;
                              break _L$6;
                            } else {
                              if (_x === 101) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (follow_underscore === true) {
                                  break _L$3;
                                } else {
                                  rest$3 = _x$2;
                                  break _L$2;
                                }
                              }
                            }
                          } else {
                            if (_x >= 65 && _x <= 70) {
                              const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                              if (hex) {
                                rest$5 = _x$2;
                                break _L$6;
                              } else {
                                if (_x === 69) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (follow_underscore === true) {
                                    break _L$3;
                                  } else {
                                    rest$3 = _x$2;
                                    break _L$2;
                                  }
                                }
                              }
                            } else {
                              if (_x === 46) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (_x === 43) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (_x === 45) {
                                    if (follow_underscore === true) {
                                      break _L$5;
                                    } else {
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                      rest$4 = _x$2;
                                      break _L$4;
                                    }
                                  } else {
                                    if (follow_underscore === true) {
                                      break _L$3;
                                    } else {
                                      const _bind = _M0MPC16string6String29offset__of__nth__char_2einner(rest_str, 1, rest_start, rest_end);
                                      let _tmp$6;
                                      if (_bind === undefined) {
                                        _tmp$6 = rest_end;
                                      } else {
                                        const _Some = _bind;
                                        _tmp$6 = _Some;
                                      }
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, _tmp$6, rest_end);
                                      rest$3 = _x$2;
                                      break _L$2;
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    } else {
                      const _x = rest_str.charCodeAt(rest_start);
                      if (_x === 95) {
                        if (allow_underscore$2 === false) {
                          return false;
                        } else {
                          const _bind = rest_start + 1 | 0;
                          _tmp$2 = _bind;
                          _tmp$4 = false;
                          _tmp$5 = true;
                          continue;
                        }
                      } else {
                        if (_x >= 48 && _x <= 57) {
                          const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                          rest$6 = _x$2;
                          break _L$7;
                        } else {
                          if (_x >= 97 && _x <= 102) {
                            const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                            if (hex) {
                              rest$5 = _x$2;
                              break _L$6;
                            } else {
                              if (_x === 101) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (follow_underscore === true) {
                                  break _L$3;
                                } else {
                                  rest$3 = _x$2;
                                  break _L$2;
                                }
                              }
                            }
                          } else {
                            if (_x >= 65 && _x <= 70) {
                              const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                              if (hex) {
                                rest$5 = _x$2;
                                break _L$6;
                              } else {
                                if (_x === 69) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (follow_underscore === true) {
                                    break _L$3;
                                  } else {
                                    rest$3 = _x$2;
                                    break _L$2;
                                  }
                                }
                              }
                            } else {
                              if (_x === 46) {
                                if (follow_underscore === true) {
                                  break _L$5;
                                } else {
                                  const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                  rest$4 = _x$2;
                                  break _L$4;
                                }
                              } else {
                                if (_x === 43) {
                                  if (follow_underscore === true) {
                                    break _L$5;
                                  } else {
                                    const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                    rest$4 = _x$2;
                                    break _L$4;
                                  }
                                } else {
                                  if (_x === 45) {
                                    if (follow_underscore === true) {
                                      break _L$5;
                                    } else {
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, rest_start + 1 | 0, rest_end);
                                      rest$4 = _x$2;
                                      break _L$4;
                                    }
                                  } else {
                                    if (follow_underscore === true) {
                                      break _L$3;
                                    } else {
                                      const _bind = _M0MPC16string6String29offset__of__nth__char_2einner(rest_str, 1, rest_start, rest_end);
                                      let _tmp$6;
                                      if (_bind === undefined) {
                                        _tmp$6 = rest_end;
                                      } else {
                                        const _Some = _bind;
                                        _tmp$6 = _Some;
                                      }
                                      const _x$2 = new _M0TPC16string10StringView(rest_str, _tmp$6, rest_end);
                                      rest$3 = _x$2;
                                      break _L$2;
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
                _tmp = rest$6.str;
                _tmp$2 = rest$6.start;
                _tmp$3 = rest$6.end;
                _tmp$4 = true;
                _tmp$5 = false;
                continue;
              }
              _tmp = rest$5.str;
              _tmp$2 = rest$5.start;
              _tmp$3 = rest$5.end;
              _tmp$4 = true;
              _tmp$5 = false;
              continue;
            }
            return false;
          }
          _tmp = rest$4.str;
          _tmp$2 = rest$4.start;
          _tmp$3 = rest$4.end;
          _tmp$4 = false;
          _tmp$5 = false;
          continue;
        }
        return false;
      }
      _tmp = rest$3.str;
      _tmp$2 = rest$3.start;
      _tmp$3 = rest$3.end;
      _tmp$4 = false;
      _tmp$5 = false;
      continue;
    }
  } else {
    return true;
  }
}
function _M0FPC28internal7strconv14eisel__umul128(a, b) {
  return new _M0TPC28internal7strconv12EiselProduct(BigInt.asUintN(64, a * b), _M0MPC16uint646UInt647mul__hi(a, b));
}
function _M0FPC28internal7strconv20eisel__mul__log2__10(exponent) {
  return (Math.imul(exponent, 108853) | 0) >> 15;
}
function _M0FPC28internal7strconv20try__eisel__lemire64(mantissa, exponent, negative) {
  if (BigInt.asUintN(64, mantissa) === BigInt.asUintN(64, 0n)) {
    return negative ? $i64_reinterpret_f64(9223372036854775808n) : 0;
  }
  if (BigInt.asIntN(64, exponent) < BigInt.asIntN(64, 18446744073709551268n) || BigInt.asIntN(64, exponent) > BigInt.asIntN(64, 347n)) {
    return _M0FPC16double14not__a__number;
  }
  const exponent$2 = Number(BigInt.asIntN(32, exponent)) | 0;
  const table_index = Math.imul(exponent$2 - -348 | 0, 2) | 0;
  const pow_hi = _M0MPC15array13ReadOnlyArray2atGUisEE(_M0FPC28internal7strconv27eisel__lemire__pow10__table, table_index);
  const pow_lo = _M0MPC15array13ReadOnlyArray2atGUisEE(_M0FPC28internal7strconv27eisel__lemire__pow10__table, table_index + 1 | 0);
  const pow_exp2 = 1 + _M0FPC28internal7strconv20eisel__mul__log2__10(exponent$2) | 0;
  const leading_zeros = $i64_clz(mantissa);
  const normalized = BigInt.asUintN(64, mantissa << BigInt(leading_zeros & 63));
  let result_exp2 = ((pow_exp2 + 63 | 0) + 1023 | 0) - leading_zeros | 0;
  const product = _M0FPC28internal7strconv14eisel__umul128(normalized, pow_hi);
  let product_hi = product.hi;
  let product_lo = product.lo;
  if (BigInt.asUintN(64, BigInt.asUintN(64, product_hi & 511n)) === BigInt.asUintN(64, 511n) && BigInt.asUintN(64, BigInt.asUintN(64, product_lo + normalized)) < BigInt.asUintN(64, normalized)) {
    const wider = _M0FPC28internal7strconv14eisel__umul128(normalized, pow_lo);
    let merged_hi = product_hi;
    const merged_lo = BigInt.asUintN(64, product_lo + wider.hi);
    if (BigInt.asUintN(64, merged_lo) < BigInt.asUintN(64, product_lo)) {
      merged_hi = BigInt.asUintN(64, merged_hi + 1n);
    }
    if (BigInt.asUintN(64, BigInt.asUintN(64, merged_hi & 511n)) === BigInt.asUintN(64, 511n) && (BigInt.asUintN(64, BigInt.asUintN(64, merged_lo + 1n)) === BigInt.asUintN(64, 0n) && BigInt.asUintN(64, BigInt.asUintN(64, wider.lo + normalized)) < BigInt.asUintN(64, normalized))) {
      return _M0FPC16double14not__a__number;
    }
    product_hi = merged_hi;
    product_lo = merged_lo;
  }
  const top_bit = Number(BigInt.asIntN(32, BigInt.asUintN(64, BigInt.asUintN(64, product_hi) >> BigInt(63 & 63)))) | 0;
  let result_mantissa = BigInt.asUintN(64, BigInt.asUintN(64, product_hi) >> BigInt((top_bit + 9 | 0) & 63));
  result_exp2 = result_exp2 - (1 - top_bit | 0) | 0;
  if (BigInt.asUintN(64, product_lo) === BigInt.asUintN(64, 0n) && (BigInt.asUintN(64, BigInt.asUintN(64, product_hi & 511n)) === BigInt.asUintN(64, 0n) && BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa & 3n)) === BigInt.asUintN(64, 1n))) {
    return _M0FPC16double14not__a__number;
  }
  result_mantissa = BigInt.asUintN(64, result_mantissa + BigInt.asUintN(64, result_mantissa & 1n));
  result_mantissa = BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa) >> BigInt(1 & 63));
  if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa) >> BigInt(53 & 63))) > BigInt.asUintN(64, 0n)) {
    result_mantissa = BigInt.asUintN(64, BigInt.asUintN(64, result_mantissa) >> BigInt(1 & 63));
    result_exp2 = result_exp2 + 1 | 0;
  }
  if (result_exp2 <= 0 || result_exp2 >= 2047) {
    return _M0FPC16double14not__a__number;
  }
  const exponent_bits = BigInt.asUintN(64, BigInt.asUintN(64, BigInt(result_exp2 >>> 0)) << BigInt(52 & 63));
  let result_bits = BigInt.asUintN(64, exponent_bits | BigInt.asUintN(64, result_mantissa & 4503599627370495n));
  if (negative) {
    result_bits = BigInt.asUintN(64, result_bits | 9223372036854775808n);
  }
  return $i64_reinterpret_f64(result_bits);
}
function _M0MPC28internal7strconv7Decimal9new__priv() {
  return new _M0TPC28internal7strconv7Decimal($makebytes(800, 0), 0, 0, false, false, 0);
}
function _M0MPC28internal7strconv7Decimal4trim(self) {
  while (true) {
    let _tmp;
    if (self.digits_num > 0) {
      const _tmp$2 = self.digits;
      const _tmp$3 = self.digits_num - 1 | 0;
      _tmp = (_tmp$3 >>> 0 < _tmp$2.length ? _tmp$2[_tmp$3] : $oob()) === 0;
    } else {
      _tmp = false;
    }
    if (_tmp) {
      self.digits_num = self.digits_num - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (self.digits_num === 0) {
    self.decimal_point = 0;
    return;
  } else {
    return;
  }
}
function _M0FPC28internal7strconv26parse__decimal__from__view(str) {
  const d = _M0MPC28internal7strconv7Decimal9new__priv();
  let has_dp = false;
  let has_digits = false;
  let rest;
  _L: {
    _L$2: {
      if ((str.end - str.start | 0) >= 1) {
        const _x = str.str.charCodeAt(str.start);
        switch (_x) {
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
            d.negative = true;
            rest = _x$2;
            break;
          }
          case 43: {
            rest = new _M0TPC16string10StringView(str.str, str.start + 1 | 0, str.end);
            break;
          }
          default: {
            break _L$2;
          }
        }
      } else {
        break _L$2;
      }
      break _L;
    }
    rest = str;
  }
  let rest$2;
  let _tmp = rest;
  while (true) {
    const rest$3 = _tmp;
    let rest$4;
    _L$2: {
      _L$3: {
        if ((rest$3.end - rest$3.start | 0) >= 1) {
          const _x = rest$3.str.charCodeAt(rest$3.start);
          if (_x === 95) {
            const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
            _tmp = _x$2;
            continue;
          } else {
            if (_x === 46) {
              const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
              if (!has_dp) {
                has_dp = true;
                d.decimal_point = d.digits_num;
                _tmp = _x$2;
                continue;
              } else {
                const _bind = _M0FPC28internal7strconv11syntax__errGuE();
                if (_bind.$tag === 1) {
                  const _ok = _bind;
                  _ok._0;
                } else {
                  return _bind;
                }
              }
            } else {
              if (_x >= 48 && _x <= 57) {
                const _x$2 = new _M0TPC16string10StringView(rest$3.str, rest$3.start + 1 | 0, rest$3.end);
                has_digits = true;
                if (_x === 48 && d.digits_num === 0) {
                  d.decimal_point = d.decimal_point - 1 | 0;
                  _tmp = _x$2;
                  continue;
                }
                if (d.digits_num < d.digits.length) {
                  const _tmp$2 = d.digits;
                  const _tmp$3 = d.digits_num;
                  if (_tmp$3 >>> 0 < _tmp$2.length) {
                    _tmp$2[_tmp$3] = (_x - 48 | 0) & 255;
                  } else {
                    $oob();
                  }
                  d.digits_num = d.digits_num + 1 | 0;
                } else {
                  if (!has_dp) {
                    d.overflowed = d.overflowed + 1 | 0;
                  }
                  if (_x !== 48) {
                    d.truncated = true;
                  }
                }
                _tmp = _x$2;
                continue;
              } else {
                rest$4 = rest$3;
                break _L$3;
              }
            }
          }
        } else {
          rest$4 = rest$3;
          break _L$3;
        }
        break _L$2;
      }
      rest$2 = rest$4;
      break;
    }
    continue;
  }
  if (has_digits) {
    if (!has_dp) {
      d.decimal_point = d.digits_num;
    }
    let rest$3;
    let rest$4;
    _L$2: {
      _L$3: {
        if ((rest$2.end - rest$2.start | 0) >= 1) {
          const _x = rest$2.str.charCodeAt(rest$2.start);
          switch (_x) {
            case 101: {
              const _x$2 = new _M0TPC16string10StringView(rest$2.str, rest$2.start + 1 | 0, rest$2.end);
              rest$4 = _x$2;
              break _L$3;
            }
            case 69: {
              const _x$3 = new _M0TPC16string10StringView(rest$2.str, rest$2.start + 1 | 0, rest$2.end);
              rest$4 = _x$3;
              break _L$3;
            }
            default: {
              rest$3 = rest$2;
            }
          }
        } else {
          rest$3 = rest$2;
        }
        break _L$2;
      }
      let exp_sign = 1;
      let rest$5;
      if ((rest$4.end - rest$4.start | 0) >= 1) {
        const _x = rest$4.str.charCodeAt(rest$4.start);
        switch (_x) {
          case 43: {
            rest$5 = new _M0TPC16string10StringView(rest$4.str, rest$4.start + 1 | 0, rest$4.end);
            break;
          }
          case 45: {
            const _x$2 = new _M0TPC16string10StringView(rest$4.str, rest$4.start + 1 | 0, rest$4.end);
            exp_sign = -1;
            rest$5 = _x$2;
            break;
          }
          default: {
            rest$5 = rest$4;
          }
        }
      } else {
        rest$5 = rest$4;
      }
      _L$4: {
        _L$5: {
          if ((rest$5.end - rest$5.start | 0) >= 1) {
            const _x = rest$5.str.charCodeAt(rest$5.start);
            if (_x >= 48 && _x <= 57) {
              const effective_dp = d.decimal_point + d.overflowed | 0;
              const exp_limit = exp_sign > 0 ? (effective_dp < 311 ? 311 - effective_dp | 0 : 0) : effective_dp > -331 ? effective_dp + 331 | 0 : 0;
              let exp = 0;
              let rest$6;
              let _tmp$2 = rest$5;
              while (true) {
                const rest$7 = _tmp$2;
                let rest$8;
                _L$6: {
                  if ((rest$7.end - rest$7.start | 0) >= 1) {
                    const _x$2 = rest$7.str.charCodeAt(rest$7.start);
                    if (_x$2 === 95) {
                      const _x$3 = new _M0TPC16string10StringView(rest$7.str, rest$7.start + 1 | 0, rest$7.end);
                      _tmp$2 = _x$3;
                      continue;
                    } else {
                      if (_x$2 >= 48 && _x$2 <= 57) {
                        const _x$3 = new _M0TPC16string10StringView(rest$7.str, rest$7.start + 1 | 0, rest$7.end);
                        if (exp < exp_limit) {
                          exp = (Math.imul(exp, 10) | 0) + (_x$2 - 48 | 0) | 0;
                          if (exp > exp_limit) {
                            exp = exp_limit;
                          }
                        }
                        _tmp$2 = _x$3;
                        continue;
                      } else {
                        rest$8 = rest$7;
                        break _L$6;
                      }
                    }
                  } else {
                    rest$8 = rest$7;
                    break _L$6;
                  }
                }
                rest$6 = rest$8;
                break;
              }
              d.decimal_point = d.decimal_point + (Math.imul(exp_sign, exp) | 0) | 0;
              rest$3 = rest$6;
            } else {
              break _L$5;
            }
          } else {
            break _L$5;
          }
          break _L$4;
        }
        const _bind = _M0FPC28internal7strconv11syntax__errGRPC16string10StringViewE();
        if (_bind.$tag === 1) {
          const _ok = _bind;
          rest$3 = _ok._0;
        } else {
          return _bind;
        }
      }
    }
    if ((rest$3.end - rest$3.start | 0) === 0) {
      _M0MPC28internal7strconv7Decimal4trim(d);
      return new _M0DTPC16result6ResultGRPC28internal7strconv7DecimalRPC15error5ErrorE2Ok(d);
    } else {
      return _M0FPC28internal7strconv11syntax__errGRPC16string10StringViewE();
    }
  } else {
    return _M0FPC28internal7strconv11syntax__errGRPC16string10StringViewE();
  }
}
function _M0FPC28internal7strconv20parse__decimal__priv(str) {
  return _M0FPC28internal7strconv26parse__decimal__from__view(str);
}
function _M0FPC28internal7strconv14assemble__bits(mantissa, exponent, negative) {
  const biased_exp = exponent - _M0FPC28internal7strconv12double__info.bias | 0;
  let bits = BigInt.asUintN(64, mantissa & BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)) - 1n));
  const exp_bits = BigInt.asUintN(64, BigInt(biased_exp & ((1 << _M0FPC28internal7strconv12double__info.exponent_bits) - 1 | 0)));
  bits = BigInt.asUintN(64, bits | BigInt.asUintN(64, exp_bits << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)));
  if (negative) {
    bits = BigInt.asUintN(64, bits | BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)) << BigInt(_M0FPC28internal7strconv12double__info.exponent_bits & 63)));
  }
  return bits;
}
function _M0MPC28internal7strconv7Decimal17should__round__up(self, d) {
  if (d < 0 || d >= self.digits_num) {
    return false;
  }
  let _tmp;
  const _tmp$2 = self.digits;
  if ((d >>> 0 < _tmp$2.length ? _tmp$2[d] : $oob()) === 5) {
    _tmp = (d + 1 | 0) === self.digits_num;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    if (self.truncated) {
      return true;
    }
    let _tmp$3;
    if (d > 0) {
      const _tmp$4 = self.digits;
      const _tmp$5 = d - 1 | 0;
      const _tmp$6 = _tmp$5 >>> 0 < _tmp$4.length ? _tmp$4[_tmp$5] : $oob();
      if (2 === 0) {
        $panic();
      }
      _tmp$3 = (_tmp$6 % 2 | 0) !== 0;
    } else {
      _tmp$3 = false;
    }
    return _tmp$3;
  }
  const _tmp$3 = self.digits;
  return (d >>> 0 < _tmp$3.length ? _tmp$3[d] : $oob()) >= 5;
}
function _M0MPC28internal7strconv7Decimal16rounded__integer(self) {
  if (self.decimal_point > 20) {
    return 18446744073709551615n;
  }
  let _tmp = 0n;
  let _tmp$2 = 0;
  while (true) {
    const n = _tmp;
    const i = _tmp$2;
    if (i < self.decimal_point && i < self.digits_num) {
      const _tmp$3 = BigInt.asUintN(64, n * 10n);
      const _tmp$4 = self.digits;
      _tmp = BigInt.asUintN(64, _tmp$3 + _M0MPC14byte4Byte9to__int64(i >>> 0 < _tmp$4.length ? _tmp$4[i] : $oob()));
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      let n$2;
      let _tmp$3 = n;
      let _tmp$4 = i;
      while (true) {
        const n$3 = _tmp$3;
        const i$2 = _tmp$4;
        if (i$2 < self.decimal_point) {
          _tmp$3 = BigInt.asUintN(64, n$3 * 10n);
          _tmp$4 = i$2 + 1 | 0;
          continue;
        } else {
          n$2 = n$3;
          break;
        }
      }
      return _M0MPC28internal7strconv7Decimal17should__round__up(self, self.decimal_point) ? BigInt.asUintN(64, n$2 + 1n) : n$2;
    }
  }
}
function _M0MPC28internal7strconv7Decimal11new__digits(self, s) {
  const new_digits = _M0MPC15array13ReadOnlyArray2atGUisEE(_M0FPC28internal7strconv19left__shift__cheats, s)._0;
  const cheat_num = _M0MPC15array13ReadOnlyArray2atGUisEE(_M0FPC28internal7strconv19left__shift__cheats, s)._1;
  const _bind = cheat_num.length;
  let less;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const code_unit = cheat_num.charCodeAt(i);
      if (i >= self.digits_num) {
        less = true;
        break;
      }
      const d = code_unit - 48 | 0;
      const _tmp$2 = self.digits;
      if ((i >>> 0 < _tmp$2.length ? _tmp$2[i] : $oob()) !== d) {
        const _tmp$3 = self.digits;
        less = (i >>> 0 < _tmp$3.length ? _tmp$3[i] : $oob()) < d;
        break;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      less = false;
      break;
    }
  }
  return less ? new_digits - 1 | 0 : new_digits;
}
function _M0MPC28internal7strconv7Decimal11left__shift(self, s) {
  const new_digits = _M0MPC28internal7strconv7Decimal11new__digits(self, s);
  let read_index = self.digits_num - 1 | 0;
  let write_index = self.digits_num + new_digits | 0;
  let acc = 0n;
  while (true) {
    if (read_index >= 0) {
      const _tmp = self.digits;
      const _tmp$2 = read_index;
      const d = _M0MPC14byte4Byte9to__int64(_tmp$2 >>> 0 < _tmp.length ? _tmp[_tmp$2] : $oob());
      acc = BigInt.asUintN(64, acc + BigInt.asUintN(64, d << BigInt(s & 63)));
      const _tmp$3 = acc;
      if (10n === 0n) {
        $panic();
      }
      const quo = BigInt.asUintN(64, BigInt.asIntN(64, _tmp$3) / BigInt.asIntN(64, 10n));
      const rem = Number(BigInt.asIntN(32, BigInt.asUintN(64, acc - BigInt.asUintN(64, quo * 10n)))) | 0;
      write_index = write_index - 1 | 0;
      if (write_index < self.digits.length) {
        const _tmp$4 = self.digits;
        const _tmp$5 = write_index;
        if (_tmp$5 >>> 0 < _tmp$4.length) {
          _tmp$4[_tmp$5] = rem & 255;
        } else {
          $oob();
        }
      } else {
        if (rem !== 0) {
          self.truncated = true;
        }
      }
      acc = quo;
      read_index = read_index - 1 | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    if (BigInt.asIntN(64, acc) > BigInt.asIntN(64, 0n)) {
      const _tmp = acc;
      if (10n === 0n) {
        $panic();
      }
      const quo = BigInt.asUintN(64, BigInt.asIntN(64, _tmp) / BigInt.asIntN(64, 10n));
      const rem = Number(BigInt.asIntN(32, BigInt.asUintN(64, acc - BigInt.asUintN(64, 10n * quo)))) | 0;
      write_index = write_index - 1 | 0;
      if (write_index < self.digits.length) {
        const _tmp$2 = self.digits;
        const _tmp$3 = write_index;
        if (_tmp$3 >>> 0 < _tmp$2.length) {
          _tmp$2[_tmp$3] = rem & 255;
        } else {
          $oob();
        }
      } else {
        if (rem !== 0) {
          self.truncated = true;
        }
      }
      acc = quo;
      continue;
    } else {
      break;
    }
  }
  self.digits_num = self.digits_num + new_digits | 0;
  if (self.digits_num > self.digits.length) {
    self.digits_num = self.digits.length;
  }
  self.decimal_point = self.decimal_point + new_digits | 0;
  _M0MPC28internal7strconv7Decimal4trim(self);
}
function _M0MPC28internal7strconv7Decimal12right__shift(self, s) {
  let read_index = 0;
  let write_index = 0;
  let acc = 0n;
  while (true) {
    if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63))) === BigInt.asUintN(64, 0n)) {
      if (read_index >= self.digits_num) {
        while (true) {
          if (BigInt.asUintN(64, BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63))) === BigInt.asUintN(64, 0n)) {
            acc = BigInt.asUintN(64, acc * 10n);
            read_index = read_index + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        break;
      }
      const _tmp = self.digits;
      const _tmp$2 = read_index;
      const d = _tmp$2 >>> 0 < _tmp.length ? _tmp[_tmp$2] : $oob();
      acc = BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + _M0MPC14byte4Byte9to__int64(d));
      read_index = read_index + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  self.decimal_point = self.decimal_point - (read_index - 1 | 0) | 0;
  const mask = BigInt.asUintN(64, BigInt.asUintN(64, 1n << BigInt(s & 63)) - 1n);
  while (true) {
    if (read_index < self.digits_num) {
      const out = BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63));
      const _tmp = self.digits;
      const _tmp$2 = write_index;
      if (_tmp$2 >>> 0 < _tmp.length) {
        _tmp[_tmp$2] = _M0MPC16uint646UInt648to__byte(out);
      } else {
        $oob();
      }
      write_index = write_index + 1 | 0;
      acc = BigInt.asUintN(64, acc & mask);
      const _tmp$3 = self.digits;
      const _tmp$4 = read_index;
      const d = _tmp$4 >>> 0 < _tmp$3.length ? _tmp$3[_tmp$4] : $oob();
      acc = BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + _M0MPC14byte4Byte9to__int64(d));
      read_index = read_index + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    if (BigInt.asUintN(64, acc) > BigInt.asUintN(64, 0n)) {
      const out = BigInt.asUintN(64, BigInt.asUintN(64, acc) >> BigInt(s & 63));
      if (write_index < self.digits.length) {
        const _tmp = self.digits;
        const _tmp$2 = write_index;
        if (_tmp$2 >>> 0 < _tmp.length) {
          _tmp[_tmp$2] = _M0MPC16uint646UInt648to__byte(out);
        } else {
          $oob();
        }
        write_index = write_index + 1 | 0;
      } else {
        if (BigInt.asUintN(64, out) > BigInt.asUintN(64, 0n)) {
          self.truncated = true;
        }
      }
      acc = BigInt.asUintN(64, acc & mask);
      acc = BigInt.asUintN(64, acc * 10n);
      continue;
    } else {
      break;
    }
  }
  self.digits_num = write_index;
  _M0MPC28internal7strconv7Decimal4trim(self);
}
function _M0MPC28internal7strconv7Decimal11shift__priv(self, s) {
  if (self.digits_num === 0) {
    return undefined;
  }
  let s$2 = s;
  if (s$2 > 0) {
    while (true) {
      if (s$2 > 59) {
        _M0MPC28internal7strconv7Decimal11left__shift(self, 59);
        s$2 = s$2 - 59 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MPC28internal7strconv7Decimal11left__shift(self, s$2);
  }
  if (s$2 < 0) {
    while (true) {
      if (s$2 < -59) {
        _M0MPC28internal7strconv7Decimal12right__shift(self, 59);
        s$2 = s$2 + 59 | 0;
        continue;
      } else {
        break;
      }
    }
    _M0MPC28internal7strconv7Decimal12right__shift(self, -s$2 | 0);
    return;
  } else {
    return;
  }
}
function _M0MPC28internal7strconv7Decimal16to__double__priv(self) {
  let exponent = 0;
  let mantissa = 0n;
  const effective_dp = self.decimal_point + self.overflowed | 0;
  if (self.digits_num === 0 || effective_dp < -330) {
    mantissa = 0n;
    exponent = _M0FPC28internal7strconv12double__info.bias;
    const bits = _M0FPC28internal7strconv14assemble__bits(mantissa, exponent, self.negative);
    return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok($i64_reinterpret_f64(bits));
  }
  if (self.decimal_point > 310) {
    const _bind = _M0FPC28internal7strconv10range__errGuE();
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  self.decimal_point = self.decimal_point + self.overflowed | 0;
  while (true) {
    if (self.decimal_point > 0) {
      const n = self.decimal_point >= _M0MPC15array13ReadOnlyArray6lengthGiE(_M0FPC28internal7strconv6powtab) ? 60 : _M0MPC15array13ReadOnlyArray2atGiE(_M0FPC28internal7strconv6powtab, self.decimal_point);
      _M0MPC28internal7strconv7Decimal11shift__priv(self, -n | 0);
      exponent = exponent + n | 0;
      continue;
    } else {
      break;
    }
  }
  while (true) {
    let _tmp;
    if (self.decimal_point < 0) {
      _tmp = true;
    } else {
      let _tmp$2;
      if (self.decimal_point === 0) {
        const _tmp$3 = self.digits;
        _tmp$2 = (0 >>> 0 < _tmp$3.length ? _tmp$3[0] : $oob()) < 5;
      } else {
        _tmp$2 = false;
      }
      _tmp = _tmp$2;
    }
    if (_tmp) {
      const n = (-self.decimal_point | 0) >= _M0MPC15array13ReadOnlyArray6lengthGiE(_M0FPC28internal7strconv6powtab) ? 60 : _M0MPC15array13ReadOnlyArray2atGiE(_M0FPC28internal7strconv6powtab, -self.decimal_point | 0);
      _M0MPC28internal7strconv7Decimal11shift__priv(self, n);
      exponent = exponent - n | 0;
      continue;
    } else {
      break;
    }
  }
  exponent = exponent - 1 | 0;
  if (exponent < (_M0FPC28internal7strconv12double__info.bias + 1 | 0)) {
    const n = (_M0FPC28internal7strconv12double__info.bias + 1 | 0) - exponent | 0;
    _M0MPC28internal7strconv7Decimal11shift__priv(self, -n | 0);
    exponent = exponent + n | 0;
  }
  if ((exponent - _M0FPC28internal7strconv12double__info.bias | 0) >= ((1 << _M0FPC28internal7strconv12double__info.exponent_bits) - 1 | 0)) {
    const _bind = _M0FPC28internal7strconv10range__errGuE();
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  _M0MPC28internal7strconv7Decimal11shift__priv(self, _M0FPC28internal7strconv12double__info.mantissa_bits + 1 | 0);
  mantissa = _M0MPC28internal7strconv7Decimal16rounded__integer(self);
  if (BigInt.asUintN(64, mantissa) === BigInt.asUintN(64, BigInt.asUintN(64, 2n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)))) {
    mantissa = BigInt.asUintN(64, BigInt.asIntN(64, mantissa) >> BigInt(1 & 63));
    exponent = exponent + 1 | 0;
    if ((exponent - _M0FPC28internal7strconv12double__info.bias | 0) >= ((1 << _M0FPC28internal7strconv12double__info.exponent_bits) - 1 | 0)) {
      const _bind = _M0FPC28internal7strconv10range__errGuE();
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _ok._0;
      } else {
        return _bind;
      }
    }
  }
  if (BigInt.asUintN(64, BigInt.asUintN(64, mantissa & BigInt.asUintN(64, 1n << BigInt(_M0FPC28internal7strconv12double__info.mantissa_bits & 63)))) === BigInt.asUintN(64, 0n)) {
    exponent = _M0FPC28internal7strconv12double__info.bias;
  }
  const bits = _M0FPC28internal7strconv14assemble__bits(mantissa, exponent, self.negative);
  return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok($i64_reinterpret_f64(bits));
}
function _M0FPC28internal7strconv17pow10__fast__path(exponent) {
  return _M0MPC15array13ReadOnlyArray2atGdE(_M0FPC28internal7strconv5table, exponent & 31);
}
function _M0MPC28internal7strconv6Number14is__fast__path(self) {
  return BigInt.asIntN(64, _M0FPC28internal7strconv25min__exponent__fast__path) <= BigInt.asIntN(64, self.exponent) && (BigInt.asIntN(64, self.exponent) <= BigInt.asIntN(64, _M0FPC28internal7strconv36max__exponent__disguised__fast__path) && (BigInt.asUintN(64, self.mantissa) <= BigInt.asUintN(64, _M0FPC28internal7strconv25max__mantissa__fast__path) && !self.many_digits));
}
function _M0MPC28internal7strconv6Number15try__fast__path(self) {
  if (_M0MPC28internal7strconv6Number14is__fast__path(self)) {
    let value;
    if (BigInt.asIntN(64, self.exponent) <= BigInt.asIntN(64, _M0FPC28internal7strconv25max__exponent__fast__path)) {
      const value$2 = $f64_convert_i64_u(BigInt.asUintN(64, self.mantissa));
      value = BigInt.asIntN(64, self.exponent) < BigInt.asIntN(64, 0n) ? value$2 / _M0FPC28internal7strconv17pow10__fast__path(-(Number(BigInt.asIntN(32, self.exponent)) | 0) | 0) : value$2 * _M0FPC28internal7strconv17pow10__fast__path(Number(BigInt.asIntN(32, self.exponent)) | 0);
    } else {
      const shift = BigInt.asUintN(64, self.exponent - _M0FPC28internal7strconv25max__exponent__fast__path);
      const _bind = _M0FPC28internal7strconv12checked__mul(self.mantissa, _M0MPC15array13ReadOnlyArray2atGUisEE(_M0FPC28internal7strconv10int__pow10, Number(BigInt.asIntN(32, shift)) | 0));
      if (_bind === undefined) {
        return _M0DTPC16option6OptionGdE4None__;
      } else {
        const _Some = _bind;
        const _mantissa = _Some;
        if (BigInt.asUintN(64, _mantissa) > BigInt.asUintN(64, _M0FPC28internal7strconv25max__mantissa__fast__path)) {
          return _M0DTPC16option6OptionGdE4None__;
        }
        value = $f64_convert_i64_u(BigInt.asUintN(64, _mantissa)) * _M0FPC28internal7strconv17pow10__fast__path(Number(BigInt.asIntN(32, _M0FPC28internal7strconv25max__exponent__fast__path)) | 0);
      }
    }
    return new _M0DTPC16option6OptionGdE4Some(self.negative ? -value : value);
  } else {
    return _M0DTPC16option6OptionGdE4None__;
  }
}
function _M0FPC28internal7strconv13parse__double(str) {
  if (!_M0MPC16string10StringView9is__empty(str)) {
    if (_M0FPC28internal7strconv17check__underscore(str)) {
      const _bind = _M0FPC28internal7strconv13parse__number(str);
      let _bind$2;
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _bind$2 = _ok._0;
      } else {
        return _bind;
      }
      if (_bind$2 === undefined) {
        return _M0FPC28internal7strconv15parse__inf__nan(str);
      } else {
        const _Some = _bind$2;
        const _num = _Some;
        const _bind$3 = _M0MPC28internal7strconv6Number15try__fast__path(_num);
        if (_bind$3.$tag === 1) {
          const _Some$2 = _bind$3;
          const _value = _Some$2._0;
          return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(_value);
        } else {
          const fast = _num.many_digits ? _M0FPC16double14not__a__number : _M0FPC28internal7strconv20try__eisel__lemire64(_num.mantissa, _num.exponent, _num.negative);
          if (_M0MPC16double6Double7is__nan(fast)) {
            const _bind$4 = _M0FPC28internal7strconv20parse__decimal__priv(str);
            let _tmp;
            if (_bind$4.$tag === 1) {
              const _ok = _bind$4;
              _tmp = _ok._0;
            } else {
              return _bind$4;
            }
            return _M0MPC28internal7strconv7Decimal16to__double__priv(_tmp);
          } else {
            return new _M0DTPC16result6ResultGdRPC15error5ErrorE2Ok(fast);
          }
        }
      }
    } else {
      return _M0FPC28internal7strconv11syntax__errGdE();
    }
  } else {
    return _M0FPC28internal7strconv11syntax__errGdE();
  }
}
function _M0MPC14json4Json5array(array) {
  return new _M0DTPC14json4Json5Array(array);
}
function _M0MPC14json4Json6object(object) {
  return new _M0DTPC14json4Json6Object(object);
}
function _M0IPC14json4JsonPB2Eq5equal(a, b) {
  switch (a.$tag) {
    case 0: {
      if (b.$tag === 0) {
        return true;
      } else {
        return false;
      }
    }
    case 1: {
      if (b.$tag === 1) {
        return true;
      } else {
        return false;
      }
    }
    case 2: {
      if (b.$tag === 2) {
        return true;
      } else {
        return false;
      }
    }
    case 3: {
      const _Number = a;
      const _a_num = _Number._0;
      if (b.$tag === 3) {
        const _Number$2 = b;
        const _b_num = _Number$2._0;
        return _a_num === _b_num;
      } else {
        return false;
      }
    }
    case 4: {
      const _String = a;
      const _a_str = _String._0;
      if (b.$tag === 4) {
        const _String$2 = b;
        const _b_str = _String$2._0;
        return _a_str === _b_str;
      } else {
        return false;
      }
    }
    case 5: {
      const _Array = a;
      const _a_arr = _Array._0;
      if (b.$tag === 5) {
        const _Array$2 = b;
        const _b_arr = _Array$2._0;
        return _M0IPC15array5ArrayPB2Eq5equalGRPC14json4JsonE(_a_arr, _b_arr);
      } else {
        return false;
      }
    }
    default: {
      const _Object = a;
      const _a_obj = _Object._0;
      if (b.$tag === 6) {
        const _Object$2 = b;
        const _b_obj = _Object$2._0;
        return _M0IPB3MapPB2Eq5equalGsRPC14json4JsonE(_a_obj, _b_obj);
      } else {
        return false;
      }
    }
  }
}
function _M0MPC14json4Json6number(number, repr) {
  return new _M0DTPC14json4Json6Number(number, repr);
}
function _M0MPC14json4Json6string(string) {
  return new _M0DTPC14json4Json6String(string);
}
function _M0MPC14json4Json7boolean(boolean) {
  return boolean ? _M0DTPC14json4Json4True__ : _M0DTPC14json4Json5False__;
}
function _M0MPC14json4Json4JsonGdE(value) {
  return _M0IPC16double6DoublePC14json6ToJson8to__json(value);
}
function _M0IPC14json4JsonPB7Default7default() {
  return _M0MPC14json4Json7boolean(false);
}
function _M0FPC14json20offset__to__position(input, offset) {
  const _bind = _M0MPC16string10StringView11code__units(input);
  const _bind$2 = _bind.end - _bind.start | 0;
  const _bind$3 = offset < 0 ? 0 : offset > _bind$2 ? _bind$2 : offset;
  const _bind_buf = _bind.buf;
  const _bind_start = _bind.start;
  const _bind_end = _bind$3 + _bind.start | 0;
  const _bind$4 = _bind_end - _bind_start | 0;
  let _tmp = 0;
  let _tmp$2 = 1;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp;
    const line = _tmp$2;
    const column = _tmp$3;
    if (_ < _bind$4) {
      const code_unit = _bind_buf[_bind_start + _ | 0];
      if (code_unit === 10) {
        _tmp = _ + 1 | 0;
        _tmp$2 = line + 1 | 0;
        _tmp$3 = 0;
        continue;
      } else {
        _tmp = _ + 1 | 0;
        _tmp$3 = column + 1 | 0;
        continue;
      }
    } else {
      return new _M0TPC14json8Position(line, column);
    }
  }
}
function _M0MPC14json12ParseContext21invalid__char_2einnerGORPC14json4JsonE(ctx, shift) {
  const offset = ctx.offset + shift | 0;
  return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
}
function _M0MPC14json12ParseContext21invalid__char_2einnerGcE(ctx, shift) {
  const offset = ctx.offset + shift | 0;
  return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
}
function _M0MPC14json12ParseContext21invalid__char_2einnerGiE(ctx, shift) {
  const offset = ctx.offset + shift | 0;
  return new _M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
}
function _M0MPC14json12ParseContext21invalid__char_2einnerGsE(ctx, shift) {
  const offset = ctx.offset + shift | 0;
  return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
}
function _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, shift) {
  const offset = ctx.offset + shift | 0;
  return new _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error52moonbitlang_2fcore_2fjson_2eParseError_2eInvalidChar(_M0FPC14json20offset__to__position(ctx.input, offset), _M0MPC16option6Option10unwrap__orGcE(_M0MPC16string10StringView9get__char(ctx.input, offset), 65533)));
}
function _M0MPC14json13DecodeContext4copy(self) {
  switch (self.$tag) {
    case 0: {
      return _M0DTPC14json13DecodeContext4Root__;
    }
    case 1: {
      const _Key = self;
      const _parent = _Key._0;
      const _key = _Key._1;
      return new _M0DTPC14json13DecodeContext3Key(_M0MPC14json13DecodeContext4copy(_parent), _key);
    }
    default: {
      const _Index = self;
      const _parent$2 = _Index._0;
      const _index = _Index._1;
      return new _M0DTPC14json13DecodeContext5Index(_M0MPC14json13DecodeContext4copy(_parent$2), _index);
    }
  }
}
function _M0MPC14json13DecodeContext5error(self, message) {
  return new _M0DTPC15error5Error61moonbitlang_2fcore_2fjson_2eJsonDecodeError_2eJsonDecodeError({ _0: _M0MPC14json13DecodeContext4copy(self), _1: message });
}
function _M0FPC14json13decode__errorGRPB3MapGsRP221microscope0332_2dstar10metascreen5ScopeEE(path, msg) {
  return new _M0DTPC16result6ResultGRPB3MapGsRP221microscope0332_2dstar10metascreen5ScopeERPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(path, msg));
}
function _M0FPC14json13decode__errorGiE(path, msg) {
  return new _M0DTPC16result6ResultGiRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(path, msg));
}
function _M0FPC14json13decode__errorGuE(path, msg) {
  return new _M0DTPC16result6ResultGuRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(path, msg));
}
function _M0FPC14json13decode__errorGbE(path, msg) {
  return new _M0DTPC16result6ResultGbRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(path, msg));
}
function _M0FPC14json8to__jsonGRP221microscope0332_2dstar10metascreen17ScreeningDecisionE(value) {
  return _M0IP221microscope0332_2dstar10metascreen17ScreeningDecisionPC14json6ToJson8to__json(value);
}
function _M0FPC14json8to__jsonGRP221microscope0332_2dstar10metascreen16ReferenceMetricsE(value) {
  return _M0IP221microscope0332_2dstar10metascreen16ReferenceMetricsPC14json6ToJson8to__json(value);
}
function _M0FPC14json8to__jsonGRPB5ArrayGRP221microscope0332_2dstar10metascreen18DuplicateCandidateEE(value) {
  return _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRP221microscope0332_2dstar10metascreen18DuplicateCandidateE(value);
}
function _M0FPC14json8to__jsonGRP221microscope0332_2dstar10metascreen15ValidationErrorE(value) {
  return _M0IP221microscope0332_2dstar10metascreen15ValidationErrorPC14json6ToJson8to__json(value);
}
function _M0FPC14json8to__jsonGiE(value) {
  return _M0IPC13int3IntPC14json6ToJson8to__json(value);
}
function _M0FPC14json8to__jsonGsE(value) {
  return _M0IPC16string6StringPC14json6ToJson8to__json(value);
}
function _M0FPC14json8to__jsonGdE(value) {
  return _M0IPC16double6DoublePC14json6ToJson8to__json(value);
}
function _M0FPC14json8to__jsonGRPB5ArrayGRP221microscope0332_2dstar10metascreen15ValidationErrorEE(value) {
  return _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRP221microscope0332_2dstar10metascreen15ValidationErrorE(value);
}
function _M0FPC14json8to__jsonGRP221microscope0332_2dstar10metascreen8WorkloadE(value) {
  return _M0IP221microscope0332_2dstar10metascreen8WorkloadPC14json6ToJson8to__json(value);
}
function _M0FPC14json8to__jsonGRPB5ArrayGiEE(value) {
  return _M0IPC15array5ArrayPC14json6ToJson8to__jsonGiE(value);
}
function _M0FPC14json8to__jsonGRPB5ArrayGRPC14json4JsonEE(value) {
  return _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRPC14json4JsonE(value);
}
function _M0FPC14json8to__jsonGRP221microscope0332_2dstar10metascreen12DesignResultE(value) {
  return _M0IP221microscope0332_2dstar10metascreen12DesignResultPC14json6ToJson8to__json(value);
}
function _M0FPC14json8to__jsonGRP221microscope0332_2dstar10metascreen11PairedAuditE(value) {
  return _M0IP221microscope0332_2dstar10metascreen11PairedAuditPC14json6ToJson8to__json(value);
}
function _M0FPC14json8to__jsonGRP221microscope0332_2dstar10metascreen11TriageAuditE(value) {
  return _M0IP221microscope0332_2dstar10metascreen11TriageAuditPC14json6ToJson8to__json(value);
}
function _M0IPC14json4JsonPC14json6ToJson8to__json(self) {
  return self;
}
function _M0IPC13int3IntPC14json6ToJson8to__json(self) {
  return _M0MPC14json4Json6number(self + 0, undefined);
}
function _M0IPC16double6DoublePC14json6ToJson8to__json(self) {
  return self !== self ? _M0MPC14json4Json6string("NaN") : self > $i64_reinterpret_f64(9218868437227405311n) ? _M0MPC14json4Json6string("Infinity") : self < $i64_reinterpret_f64(18442240474082181119n) ? _M0MPC14json4Json6string("-Infinity") : _M0MPC14json4Json6number(self, undefined);
}
function _M0IPC16string6StringPC14json6ToJson8to__json(self) {
  return new _M0DTPC14json4Json6String(self);
}
function _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRP221microscope0332_2dstar10metascreen15ValidationErrorE(self) {
  return new _M0DTPC14json4Json5Array(_M0MPC15array5Array3mapGRP221microscope0332_2dstar10metascreen15ValidationErrorRPC14json4JsonE(self, (x) => _M0IP221microscope0332_2dstar10metascreen15ValidationErrorPC14json6ToJson8to__json(x)));
}
function _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRPC14json4JsonE(self) {
  return new _M0DTPC14json4Json5Array(_M0MPC15array5Array3mapGRPC14json4JsonRPC14json4JsonE(self, (x) => _M0IPC14json4JsonPC14json6ToJson8to__json(x)));
}
function _M0IPC15array5ArrayPC14json6ToJson8to__jsonGiE(self) {
  return new _M0DTPC14json4Json5Array(_M0MPC15array5Array3mapGiRPC14json4JsonE(self, (x) => _M0IPC13int3IntPC14json6ToJson8to__json(x)));
}
function _M0IPC15array5ArrayPC14json6ToJson8to__jsonGsE(self) {
  return new _M0DTPC14json4Json5Array(_M0MPC15array5Array3mapGsRPC14json4JsonE(self, (x) => _M0IPC16string6StringPC14json6ToJson8to__json(x)));
}
function _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRP221microscope0332_2dstar10metascreen19CriterionEvaluationE(self) {
  return new _M0DTPC14json4Json5Array(_M0MPC15array5Array3mapGRP221microscope0332_2dstar10metascreen19CriterionEvaluationRPC14json4JsonE(self, (x) => _M0IP221microscope0332_2dstar10metascreen19CriterionEvaluationPC14json6ToJson8to__json(x)));
}
function _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRP221microscope0332_2dstar10metascreen18DuplicateCandidateE(self) {
  return new _M0DTPC14json4Json5Array(_M0MPC15array5Array3mapGRP221microscope0332_2dstar10metascreen18DuplicateCandidateRPC14json4JsonE(self, (x) => _M0IP221microscope0332_2dstar10metascreen18DuplicateCandidatePC14json6ToJson8to__json(x)));
}
function _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRP221microscope0332_2dstar10metascreen14DesignCitationE(self) {
  return new _M0DTPC14json4Json5Array(_M0MPC15array5Array3mapGRP221microscope0332_2dstar10metascreen14DesignCitationRPC14json4JsonE(self, (x) => _M0IP221microscope0332_2dstar10metascreen14DesignCitationPC14json6ToJson8to__json(x)));
}
function _M0IPB3MapPC14json6ToJson8to__jsonGssE(self) {
  const _bind = [];
  const object = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), _M0MPB3Map6lengthGssE(self));
  const _it = _M0MPB3Map5iter2GsRPC14json4JsonE(self);
  while (true) {
    const _bind$2 = _M0MPB5Iter24nextGsRPC14json4JsonE(_it);
    if (_bind$2 === undefined) {
      break;
    } else {
      const _Some = _bind$2;
      const _x = _Some;
      const _k = _x._0;
      const _v = _x._1;
      _M0MPB3Map3setGsRPC14json4JsonE(object, _M0IPC16string6StringPB4Show10to__string(_k), _M0IPC16string6StringPC14json6ToJson8to__json(_v));
      continue;
    }
  }
  return new _M0DTPC14json4Json6Object(object);
}
function _M0MPC14json12ParseContext21lex__skip__whitespace(ctx) {
  const end = ctx.end_offset;
  let _tmp;
  let _tmp$2 = ctx.offset;
  _L: while (true) {
    const offset = _tmp$2;
    if (offset >= end) {
      _tmp = offset;
      break;
    }
    _L$2: {
      const _bind = ctx.input;
      const _bind$2 = _bind.str.charCodeAt(_bind.start + offset | 0);
      switch (_bind$2) {
        case 32: {
          break _L$2;
        }
        case 9: {
          break _L$2;
        }
        case 13: {
          break _L$2;
        }
        case 10: {
          break _L$2;
        }
        default: {
          _tmp = offset;
          break _L;
        }
      }
    }
    _tmp$2 = offset + 1 | 0;
    continue;
  }
  ctx.offset = _tmp;
}
function _M0FPC14json12checked__mul(a, b) {
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 0n) || BigInt.asUintN(64, b) === BigInt.asUintN(64, 0n)) {
    return _M0FPC14json12checked__mulN6constrS4287;
  }
  if (BigInt.asUintN(64, a) === BigInt.asUintN(64, 1n)) {
    return b;
  }
  if (BigInt.asUintN(64, b) === BigInt.asUintN(64, 1n)) {
    return a;
  }
  if ($i64_clz(b) === 0 || $i64_clz(a) === 0) {
    return undefined;
  }
  if (b === 0n) {
    $panic();
  }
  const quotient = BigInt.asUintN(64, BigInt.asUintN(64, 18446744073709551615n) / BigInt.asUintN(64, b));
  return BigInt.asUintN(64, a) > BigInt.asUintN(64, quotient) ? undefined : BigInt.asUintN(64, a * b);
}
function _M0FPC14json23json__pow10__fast__path(exponent) {
  return _M0MPC15array13ReadOnlyArray2atGdE(_M0FPC14json12pow10__table, exponent & 31);
}
function _M0MPC14json14JsonNumberScan17try__fast__double(self) {
  if (BigInt.asUintN(64, self.mantissa) === BigInt.asUintN(64, 0n)) {
    return self.negative ? -0 : 0;
  }
  if (self.many_digits || (BigInt.asIntN(64, self.exponent) < BigInt.asIntN(64, 18446744073709551594n) || (BigInt.asIntN(64, self.exponent) > BigInt.asIntN(64, 37n) || BigInt.asUintN(64, self.mantissa) > BigInt.asUintN(64, 9007199254740992n)))) {
    return _M0FPC16double14not__a__number;
  }
  let value;
  if (BigInt.asIntN(64, self.exponent) <= BigInt.asIntN(64, 22n)) {
    const value$2 = $f64_convert_i64_u(BigInt.asUintN(64, self.mantissa));
    value = BigInt.asIntN(64, self.exponent) < BigInt.asIntN(64, 0n) ? value$2 / _M0FPC14json23json__pow10__fast__path(-(Number(BigInt.asIntN(32, self.exponent)) | 0) | 0) : value$2 * _M0FPC14json23json__pow10__fast__path(Number(BigInt.asIntN(32, self.exponent)) | 0);
  } else {
    const shift = BigInt.asUintN(64, self.exponent - 22n);
    const _bind = _M0FPC14json12checked__mul(self.mantissa, _M0MPC15array13ReadOnlyArray2atGUisEE(_M0FPC14json17int__pow10__table, Number(BigInt.asIntN(32, shift)) | 0));
    if (_bind === undefined) {
      return _M0FPC16double14not__a__number;
    } else {
      const _Some = _bind;
      const _mantissa = _Some;
      if (BigInt.asUintN(64, _mantissa) > BigInt.asUintN(64, 9007199254740992n)) {
        return _M0FPC16double14not__a__number;
      }
      value = $f64_convert_i64_u(BigInt.asUintN(64, _mantissa)) * _M0FPC14json23json__pow10__fast__path(22);
    }
  }
  return self.negative ? -value : value;
}
function _M0MPC14json12ParseContext17lex__integer__end(ctx, start, end) {
  const _bind = ctx.input;
  const negative = _bind.str.charCodeAt(_bind.start + start | 0) === 45;
  const number_start = negative ? start + 1 | 0 : start;
  let _tmp = number_start;
  let _tmp$2 = 0n;
  while (true) {
    const i = _tmp;
    const acc = _tmp$2;
    if (i >= end) {
      const value = negative ? BigInt.asUintN(64, -acc) : acc;
      const _bind$2 = $f64_convert_i64(BigInt.asIntN(64, value));
      const _bind$3 = undefined;
      return new _M0TPC14json11LexedNumber(_bind$3, _bind$2);
    }
    const _bind$2 = ctx.input;
    const digit = BigInt.asUintN(64, BigInt(_bind$2.str.charCodeAt(_bind$2.start + i | 0) - 48 | 0));
    const _tmp$3 = BigInt.asUintN(64, 9007199254740991n - digit);
    if (10n === 0n) {
      $panic();
    }
    if (BigInt.asIntN(64, acc) > BigInt.asIntN(64, BigInt.asUintN(64, BigInt.asIntN(64, _tmp$3) / BigInt.asIntN(64, 10n)))) {
      const s = _M0MPC16string10StringView12unsafe__view(ctx.input, start, end);
      let _try_err;
      _L: {
        const _bind$3 = _M0FPC28internal7strconv13parse__double(s);
        let value;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          value = _ok._0;
        } else {
          const _err = _bind$3;
          _try_err = _err._0;
          break _L;
        }
        const _bind$4 = s;
        return new _M0TPC14json11LexedNumber(_bind$4, value);
      }
      let _tmp$4;
      if (negative) {
        const _bind$3 = s;
        _tmp$4 = new _M0TPC14json11LexedNumber(_bind$3, _M0FPC16double13neg__infinity);
      } else {
        const _bind$3 = s;
        _tmp$4 = new _M0TPC14json11LexedNumber(_bind$3, _M0FPC16double8infinity);
      }
      return _tmp$4;
    }
    _tmp = i + 1 | 0;
    _tmp$2 = BigInt.asUintN(64, BigInt.asUintN(64, acc * 10n) + digit);
    continue;
  }
}
function _M0MPC14json12ParseContext18scan__json__number(ctx, start, end) {
  const _bind = ctx.input;
  const negative = _bind.str.charCodeAt(_bind.start + start | 0) === 45;
  let has_decimal = false;
  let has_exponent = false;
  let exponent_negative = false;
  let exponent_part = 0n;
  let fractional_digits = 0;
  let mantissa = 0n;
  let significant_digits = 0;
  let seen_nonzero = false;
  const _bind$2 = negative ? start + 1 | 0 : start;
  let _tmp = _bind$2;
  while (true) {
    const i = _tmp;
    if (i < end) {
      _L: {
        _L$2: {
          const _bind$3 = ctx.input;
          const _bind$4 = _bind$3.str.charCodeAt(_bind$3.start + i | 0);
          if (_bind$4 >= 48 && _bind$4 <= 57) {
            const digit = _bind$4 - 48 | 0;
            if (has_exponent) {
              if (BigInt.asIntN(64, exponent_part) < BigInt.asIntN(64, 100000n)) {
                const next_exponent = BigInt.asUintN(64, BigInt.asUintN(64, exponent_part * 10n) + BigInt.asUintN(64, BigInt(digit)));
                exponent_part = BigInt.asIntN(64, next_exponent) > BigInt.asIntN(64, 100000n) ? 100000n : next_exponent;
              }
            } else {
              if (has_decimal) {
                fractional_digits = fractional_digits + 1 | 0;
              }
              if (digit !== 0 || seen_nonzero) {
                seen_nonzero = true;
                significant_digits = significant_digits + 1 | 0;
                if (significant_digits <= 19) {
                  mantissa = BigInt.asUintN(64, BigInt.asUintN(64, mantissa * 10n) + BigInt.asUintN(64, BigInt(digit >>> 0)));
                }
              }
            }
          } else {
            if (_bind$4 === 46) {
              has_decimal = true;
            } else {
              if (_bind$4 === 101) {
                break _L$2;
              } else {
                if (_bind$4 === 69) {
                  break _L$2;
                }
              }
            }
          }
          break _L;
        }
        has_exponent = true;
        if ((i + 1 | 0) < end) {
          const _bind$3 = ctx.input;
          const next = _bind$3.str.charCodeAt(_bind$3.start + (i + 1 | 0) | 0);
          if (next === 45) {
            exponent_negative = true;
          }
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const exponent_part$2 = exponent_negative ? BigInt.asUintN(64, -exponent_part) : exponent_part;
  return new _M0TPC14json14JsonNumberScan(negative, !has_decimal && !has_exponent, mantissa, BigInt.asUintN(64, exponent_part$2 - BigInt.asUintN(64, BigInt(fractional_digits))), significant_digits > 19);
}
function _M0MPC14json12ParseContext18lex__number__value(ctx, start, end) {
  const scan = _M0MPC14json12ParseContext18scan__json__number(ctx, start, end);
  if (scan.is_integer) {
    if (!scan.many_digits && (BigInt.asUintN(64, scan.exponent) === BigInt.asUintN(64, 0n) && BigInt.asUintN(64, scan.mantissa) <= BigInt.asUintN(64, 9007199254740991n))) {
      const v = $f64_convert_i64(BigInt.asIntN(64, scan.mantissa));
      const value = scan.negative ? -v : v;
      const _bind = undefined;
      return new _M0TPC14json11LexedNumber(_bind, value);
    }
    return _M0MPC14json12ParseContext17lex__integer__end(ctx, start, end);
  }
  const fast = _M0MPC14json14JsonNumberScan17try__fast__double(scan);
  if (!_M0MPC16double6Double7is__nan(fast)) {
    const _bind = undefined;
    return new _M0TPC14json11LexedNumber(_bind, fast);
  }
  if (!scan.many_digits) {
    const fast$2 = _M0FPC28internal7strconv20try__eisel__lemire64(scan.mantissa, scan.exponent, scan.negative);
    if (!_M0MPC16double6Double7is__nan(fast$2)) {
      const _bind = undefined;
      return new _M0TPC14json11LexedNumber(_bind, fast$2);
    }
  }
  const s = _M0MPC16string10StringView12unsafe__view(ctx.input, start, end);
  let _try_err;
  _L: {
    const _bind = _M0FPC28internal7strconv13parse__double(s);
    let d;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      d = _ok._0;
    } else {
      const _err = _bind;
      _try_err = _err._0;
      break _L;
    }
    const _bind$2 = undefined;
    return new _M0TPC14json11LexedNumber(_bind$2, d);
  }
  if (scan.negative) {
    const _bind = s;
    return new _M0TPC14json11LexedNumber(_bind, _M0FPC16double13neg__infinity);
  } else {
    const _bind = s;
    return new _M0TPC14json11LexedNumber(_bind, _M0FPC16double8infinity);
  }
}
function _M0MPC14json12ParseContext16lex__number__end(ctx, start, end) {
  const number = _M0MPC14json12ParseContext18lex__number__value(ctx, start, end);
  if (ctx.preserve_number_repr) {
    const _bind = number.value;
    const _bind$2 = _M0MPC16string10StringView12unsafe__view(ctx.input, start, end);
    return new _M0TPC14json11LexedNumber(_bind$2, _bind);
  } else {
    return number;
  }
}
function _M0MPC14json12ParseContext20reject__char_2einnerGcE(ctx, blame) {
  if (ctx.offset < ctx.end_offset) {
    const _tmp = ctx.offset;
    const _bind = _M0MPC16string10StringView9get__char(ctx.input, ctx.offset);
    let _tmp$2;
    if (_bind === -1) {
      _tmp$2 = 1;
    } else {
      const _Some = _bind;
      const _c = _Some;
      _tmp$2 = _M0MPC14char4Char10utf16__len(_c);
    }
    ctx.offset = _tmp + _tmp$2 | 0;
    return _M0MPC14json12ParseContext21invalid__char_2einnerGcE(ctx, blame - ctx.offset | 0);
  } else {
    return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext20reject__char_2einnerGiE(ctx, blame) {
  if (ctx.offset < ctx.end_offset) {
    const _tmp = ctx.offset;
    const _bind = _M0MPC16string10StringView9get__char(ctx.input, ctx.offset);
    let _tmp$2;
    if (_bind === -1) {
      _tmp$2 = 1;
    } else {
      const _Some = _bind;
      const _c = _Some;
      _tmp$2 = _M0MPC14char4Char10utf16__len(_c);
    }
    ctx.offset = _tmp + _tmp$2 | 0;
    return _M0MPC14json12ParseContext21invalid__char_2einnerGiE(ctx, blame - ctx.offset | 0);
  } else {
    return new _M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext20reject__char_2einnerGuE(ctx, blame) {
  if (ctx.offset < ctx.end_offset) {
    const _tmp = ctx.offset;
    const _bind = _M0MPC16string10StringView9get__char(ctx.input, ctx.offset);
    let _tmp$2;
    if (_bind === -1) {
      _tmp$2 = 1;
    } else {
      const _Some = _bind;
      const _c = _Some;
      _tmp$2 = _M0MPC14char4Char10utf16__len(_c);
    }
    ctx.offset = _tmp + _tmp$2 | 0;
    return _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, blame - ctx.offset | 0);
  } else {
    return new _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext12reject__charGcE(ctx, blame$46$opt) {
  let blame;
  if (blame$46$opt === undefined) {
    blame = ctx.offset;
  } else {
    const _Some = blame$46$opt;
    blame = _Some;
  }
  return _M0MPC14json12ParseContext20reject__char_2einnerGcE(ctx, blame);
}
function _M0MPC14json12ParseContext12reject__charGiE(ctx, blame$46$opt) {
  let blame;
  if (blame$46$opt === undefined) {
    blame = ctx.offset;
  } else {
    const _Some = blame$46$opt;
    blame = _Some;
  }
  return _M0MPC14json12ParseContext20reject__char_2einnerGiE(ctx, blame);
}
function _M0MPC14json12ParseContext16lex__hex__digits(ctx, n) {
  let _tmp;
  let _tmp$2 = 0;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$2;
    const r = _tmp$3;
    if (_ < n) {
      if (ctx.offset < ctx.end_offset) {
        const _bind = ctx.input;
        const unit = _bind.str.charCodeAt(_bind.start + ctx.offset | 0);
        let d;
        if (unit >= 48 && unit <= 57) {
          d = unit - 48 | 0;
        } else {
          if (unit >= 65 && unit <= 70) {
            d = (unit - 65 | 0) + 10 | 0;
          } else {
            if (unit >= 97 && unit <= 102) {
              d = (unit - 97 | 0) + 10 | 0;
            } else {
              const _bind$2 = _M0MPC14json12ParseContext12reject__charGiE(ctx, undefined);
              if (_bind$2.$tag === 1) {
                const _ok = _bind$2;
                d = _ok._0;
              } else {
                return _bind$2;
              }
            }
          }
        }
        ctx.offset = ctx.offset + 1 | 0;
        _tmp$2 = _ + 1 | 0;
        _tmp$3 = r << 4 | d;
        continue;
      } else {
        return new _M0DTPC16result6ResultGiRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
      }
    } else {
      _tmp = r;
      break;
    }
  }
  return new _M0DTPC16result6ResultGiRPC14json10ParseErrorE2Ok(_tmp);
}
function _M0MPC14json12ParseContext19unpaired__surrogateGcE(ctx, escape_start) {
  return _M0MPC14json12ParseContext21invalid__char_2einnerGcE(ctx, escape_start - ctx.offset | 0);
}
function _M0MPC14json12ParseContext20lex__unicode__escape(ctx) {
  const escape_start = ctx.offset - 2 | 0;
  const _bind = _M0MPC14json12ParseContext16lex__hex__digits(ctx, 4);
  let first;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    first = _ok._0;
  } else {
    return _bind;
  }
  if (first >= 55296 && first <= 56319) {
    _L: {
      const _bind$2 = _M0MPC16string10StringView3get(ctx.input, ctx.offset);
      if (_bind$2 === -1) {
        break _L;
      } else {
        const _Some = _bind$2;
        const _x = _Some;
        if (_x === 92) {
          const _scanner_data_447 = _M0IPC14json12ParseContextPC16lexbuf9Scannable11scan__input(ctx);
          const _scanner_data_start_448 = _M0MPC16string10StringView13start__offset(_scanner_data_447);
          const _scan_cursor_453 = _M0IPC14json12ParseContextPC16lexbuf9Scannable12scan__cursor(ctx);
          if (_scan_cursor_453 >>> 0 > (_scanner_data_447.end - _scanner_data_447.start | 0) >>> 0) {
            $panic("lexscan: cursor is out of range");
          }
          let _cursor_444 = _scanner_data_start_448 + _scan_cursor_453 | 0;
          const _input_end_446 = _scanner_data_start_448 + (_scanner_data_447.end - _scanner_data_447.start | 0) | 0;
          const _start_445 = _cursor_444;
          let _accept_state_449 = -1;
          let _match_end_450 = -1;
          let _labelled_block_result;
          _L$2: {
            if (_cursor_444 < _input_end_446) {
              const _next_char_452 = _M0MPC16string10StringView4data(_scanner_data_447).charCodeAt(_cursor_444);
              _cursor_444 = _cursor_444 + 1 | 0;
              if (_next_char_452 < 93) {
                if (_next_char_452 < 92) {
                  _labelled_block_result = undefined;
                  break _L$2;
                } else {
                  if (_cursor_444 < _input_end_446) {
                    if (_M0MPC16string10StringView4data(_scanner_data_447).charCodeAt(_cursor_444) === 117) {
                      _cursor_444 = _cursor_444 + 1 | 0;
                      _accept_state_449 = 1;
                      _match_end_450 = _cursor_444;
                      _labelled_block_result = undefined;
                      break _L$2;
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                }
              } else {
                if (_next_char_452 > 56319) {
                  if (_next_char_452 < 57344) {
                    _accept_state_449 = 0;
                    _match_end_450 = _cursor_444;
                    _labelled_block_result = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            } else {
              _labelled_block_result = undefined;
              break _L$2;
            }
          }
          const _bind$3 = _accept_state_449;
          switch (_bind$3) {
            case 1: {
              _M0IPC14json12ParseContextPC16lexbuf9Scannable17set__scan__cursor(ctx, _match_end_450 - _scanner_data_start_448 | 0);
              break;
            }
            case 0: {
              $panic("lexscan: cursor is inside a surrogate pair");
              break;
            }
            default: {
              _M0IPC14json12ParseContextPC16lexbuf9Scannable17set__scan__cursor(ctx, _start_445 - _scanner_data_start_448 | 0);
              ctx.offset = ctx.offset + 1 | 0;
              const _bind$4 = _M0MPC14json12ParseContext20reject__char_2einnerGuE(ctx, escape_start);
              if (_bind$4.$tag === 1) {
                const _ok = _bind$4;
                _ok._0;
              } else {
                return _bind$4;
              }
            }
          }
          const _bind$5 = _M0MPC14json12ParseContext16lex__hex__digits(ctx, 4);
          let second;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            second = _ok._0;
          } else {
            return _bind$5;
          }
          return second >= 56320 && second <= 57343 ? new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(((first << 10) + second | 0) - 56613888 | 0) : _M0MPC14json12ParseContext19unpaired__surrogateGcE(ctx, escape_start);
        } else {
          break _L;
        }
      }
    }
    return _M0MPC14json12ParseContext20reject__char_2einnerGcE(ctx, escape_start);
  } else {
    return first >= 56320 && first <= 57343 ? _M0MPC14json12ParseContext19unpaired__surrogateGcE(ctx, escape_start) : new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(first);
  }
}
function _M0MPC14json12ParseContext11lex__escape(ctx) {
  const i = ctx.offset;
  if (i < ctx.end_offset) {
    const _bind = ctx.input;
    const escape = _bind.str.charCodeAt(_bind.start + i | 0);
    ctx.offset = i + 1 | 0;
    _L: {
      switch (escape) {
        case 98: {
          return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(8);
        }
        case 102: {
          return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(12);
        }
        case 110: {
          return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(10);
        }
        case 114: {
          return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(13);
        }
        case 116: {
          return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(9);
        }
        case 34: {
          break _L;
        }
        case 92: {
          break _L;
        }
        case 47: {
          break _L;
        }
        case 117: {
          return _M0MPC14json12ParseContext20lex__unicode__escape(ctx);
        }
        default: {
          ctx.offset = i;
          return _M0MPC14json12ParseContext12reject__charGcE(ctx, undefined);
        }
      }
    }
    return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE2Ok(_M0MPC16uint166UInt1616unsafe__to__char(escape));
  } else {
    return new _M0DTPC16result6ResultGcRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext17lex__string__slow(ctx, run_start) {
  const end = ctx.end_offset;
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(_M0MPC13int3Int3min(end - run_start | 0, 32));
  const base = _M0MPC16string10StringView13start__offset(ctx.input);
  const input = _M0MPC16string10StringView4data(ctx.input);
  let _tmp = ctx.offset;
  let _tmp$2 = run_start;
  let _tmp$3 = 0;
  while (true) {
    const i = _tmp;
    const start = _tmp$2;
    if (i < end) {
      const unit = input.charCodeAt(base + i | 0);
      if (unit <= 92) {
        if (unit < 32) {
          ctx.offset = i + 1 | 0;
          const _bind = _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, -1);
          if (_bind.$tag === 1) {
            const _ok = _bind;
            _ok._0;
          } else {
            return _bind;
          }
        }
        if (unit === 34 || unit === 92) {
          if (start < i) {
            _M0IPB13StringBuilderPB6Logger11write__view(buf, new _M0TPC16string10StringView(input, base + start | 0, base + i | 0));
          }
          if (unit === 34) {
            ctx.offset = i + 1 | 0;
            break;
          }
          ctx.offset = i + 1 | 0;
          const _bind = _M0MPC14json12ParseContext11lex__escape(ctx);
          let _tmp$4;
          if (_bind.$tag === 1) {
            const _ok = _bind;
            _tmp$4 = _ok._0;
          } else {
            return _bind;
          }
          _M0IPB13StringBuilderPB6Logger11write__char(buf, _tmp$4);
          _tmp = ctx.offset;
          _tmp$2 = ctx.offset;
          _tmp$3 = ctx.offset + 32 | 0;
          continue;
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
    }
  }
  return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(_M0MPB13StringBuilder10to__string(buf));
}
function _M0MPC14json12ParseContext11lex__string(ctx) {
  const string_start = ctx.offset;
  const end = ctx.end_offset;
  let _tmp = string_start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      const _bind = ctx.input;
      const c = _bind.str.charCodeAt(_bind.start + i | 0);
      if (c === 34) {
        ctx.offset = i + 1 | 0;
        const base = _M0MPC16string10StringView13start__offset(ctx.input);
        return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(_M0MPC16string10StringView4data(ctx.input).substring(base + string_start | 0, base + i | 0));
      } else {
        if (c === 92) {
          ctx.offset = i;
          const _bind$2 = _M0MPC14json12ParseContext17lex__string__slow(ctx, string_start);
          let _tmp$2;
          if (_bind$2.$tag === 1) {
            const _ok = _bind$2;
            _tmp$2 = _ok._0;
          } else {
            return _bind$2;
          }
          return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(_tmp$2);
        } else {
          if (c < 32) {
            ctx.offset = i + 1 | 0;
            const _bind$2 = _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, -1);
            if (_bind$2.$tag === 1) {
              const _ok = _bind$2;
              _ok._0;
            } else {
              return _bind$2;
            }
          }
        }
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
}
function _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx) {
  if (ctx.offset < ctx.end_offset) {
    return _M0MPC14json12ParseContext21invalid__char_2einnerGORPC14json4JsonE(ctx, 0);
  } else {
    return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext16unexpected__charGsE(ctx) {
  if (ctx.offset < ctx.end_offset) {
    return _M0MPC14json12ParseContext21invalid__char_2einnerGsE(ctx, 0);
  } else {
    return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext16unexpected__charGuE(ctx) {
  if (ctx.offset < ctx.end_offset) {
    return _M0MPC14json12ParseContext21invalid__char_2einnerGuE(ctx, 0);
  } else {
    return new _M0DTPC16result6ResultGuRPC14json10ParseErrorE3Err(_M0DTPC15error5Error51moonbitlang_2fcore_2fjson_2eParseError_2eInvalidEof__);
  }
}
function _M0MPC14json12ParseContext17unexpected__tokenGORPC14json4JsonE(ctx) {
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
}
function _M0MPC14json12ParseContext17unexpected__tokenGsE(ctx) {
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  return _M0MPC14json12ParseContext16unexpected__charGsE(ctx);
}
function _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx) {
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  return _M0MPC14json12ParseContext16unexpected__charGuE(ctx);
}
function _M0MPC14json12ParseContext10lex__value(ctx) {
  const _scanner_data_266 = _M0IPC14json12ParseContextPC16lexbuf9Scannable11scan__input(ctx);
  const _scanner_data_start_267 = _M0MPC16string10StringView13start__offset(_scanner_data_266);
  const _scan_cursor_301 = _M0IPC14json12ParseContextPC16lexbuf9Scannable12scan__cursor(ctx);
  if (_scan_cursor_301 >>> 0 > (_scanner_data_266.end - _scanner_data_266.start | 0) >>> 0) {
    $panic("lexscan: cursor is out of range");
  }
  let _cursor_263 = _scanner_data_start_267 + _scan_cursor_301 | 0;
  const _input_end_265 = _scanner_data_start_267 + (_scanner_data_266.end - _scanner_data_266.start | 0) | 0;
  const _start_264 = _cursor_263;
  let _accept_state_268 = -1;
  let _match_end_269 = -1;
  let _match_tag_saver_0_270 = -1;
  let _tag_0_283 = -1;
  let _labelled_block_result;
  _L: {
    let _labelled_block_result$2;
    _L$2: {
      let _labelled_block_result$3;
      _L$3: {
        let _labelled_block_result$4;
        _L$4: {
          let _labelled_block_result$5;
          _L$5: {
            let _labelled_block_result$6;
            _L$6: {
              let _labelled_block_result$7;
              _L$7: {
                let _labelled_block_result$8;
                _L$8: {
                  let _labelled_block_result$9;
                  _L$9: {
                    let _labelled_block_result$10;
                    _L$10: {
                      let _labelled_block_result$11;
                      _L$11: {
                        let _labelled_block_result$12;
                        _L$12: {
                          _tag_0_283 = _cursor_263;
                          if (_cursor_263 < _input_end_265) {
                            let _labelled_block_result$13;
                            _L$13: {
                              const _next_char_287 = _M0MPC16string10StringView4data(_scanner_data_266).charCodeAt(_cursor_263);
                              _cursor_263 = _cursor_263 + 1 | 0;
                              if (_next_char_287 < 58) {
                                if (_next_char_287 < 33) {
                                  if (_next_char_287 < 13) {
                                    if (_next_char_287 >= 9 && _next_char_287 <= 10) {
                                      _labelled_block_result$13 = undefined;
                                      break _L$13;
                                    } else {
                                      _labelled_block_result = undefined;
                                      break _L;
                                    }
                                  } else {
                                    if (_next_char_287 > 13) {
                                      if (_next_char_287 < 32) {
                                        _labelled_block_result = undefined;
                                        break _L;
                                      } else {
                                        _labelled_block_result$13 = undefined;
                                        break _L$13;
                                      }
                                    } else {
                                      _labelled_block_result$13 = undefined;
                                      break _L$13;
                                    }
                                  }
                                } else {
                                  if (_next_char_287 > 33) {
                                    if (_next_char_287 < 46) {
                                      if (_next_char_287 < 35) {
                                        _labelled_block_result$10 = undefined;
                                        break _L$10;
                                      } else {
                                        if (_next_char_287 > 44) {
                                          _labelled_block_result$12 = undefined;
                                          break _L$12;
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      }
                                    } else {
                                      if (_next_char_287 > 47) {
                                        if (_next_char_287 < 49) {
                                          _labelled_block_result$9 = undefined;
                                          break _L$9;
                                        } else {
                                          _labelled_block_result$11 = undefined;
                                          break _L$11;
                                        }
                                      } else {
                                        _labelled_block_result = undefined;
                                        break _L;
                                      }
                                    }
                                  } else {
                                    _labelled_block_result = undefined;
                                    break _L;
                                  }
                                }
                              } else {
                                if (_next_char_287 > 90) {
                                  if (_next_char_287 < 116) {
                                    if (_next_char_287 < 103) {
                                      if (_next_char_287 < 92) {
                                        _labelled_block_result$3 = undefined;
                                        break _L$3;
                                      } else {
                                        if (_next_char_287 > 101) {
                                          _labelled_block_result$2 = undefined;
                                          break _L$2;
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      }
                                    } else {
                                      if (_next_char_287 > 109) {
                                        if (_next_char_287 < 111) {
                                          _labelled_block_result$4 = undefined;
                                          break _L$4;
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      } else {
                                        _labelled_block_result = undefined;
                                        break _L;
                                      }
                                    }
                                  } else {
                                    if (_next_char_287 > 116) {
                                      if (_next_char_287 < 124) {
                                        if (_next_char_287 < 123) {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        } else {
                                          _labelled_block_result$3 = undefined;
                                          break _L$3;
                                        }
                                      } else {
                                        if (_next_char_287 > 56319) {
                                          if (_next_char_287 < 57344) {
                                            _accept_state_268 = 0;
                                            _match_end_269 = _cursor_263;
                                            _labelled_block_result = undefined;
                                            break _L;
                                          } else {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          }
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      }
                                    } else {
                                      _labelled_block_result$7 = undefined;
                                      break _L$7;
                                    }
                                  }
                                } else {
                                  _labelled_block_result = undefined;
                                  break _L;
                                }
                              }
                            }
                            while (true) {
                              _tag_0_283 = _cursor_263;
                              if (_cursor_263 < _input_end_265) {
                                let _labelled_block_result$14;
                                _L$14: {
                                  const _next_char_285 = _M0MPC16string10StringView4data(_scanner_data_266).charCodeAt(_cursor_263);
                                  _cursor_263 = _cursor_263 + 1 | 0;
                                  if (_next_char_285 < 49) {
                                    if (_next_char_285 < 33) {
                                      if (_next_char_285 < 13) {
                                        if (_next_char_285 >= 9 && _next_char_285 <= 10) {
                                          _labelled_block_result$14 = undefined;
                                          break _L$14;
                                        } else {
                                          _labelled_block_result = undefined;
                                          break _L;
                                        }
                                      } else {
                                        if (_next_char_285 > 13) {
                                          if (_next_char_285 < 32) {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          } else {
                                            _labelled_block_result$14 = undefined;
                                            break _L$14;
                                          }
                                        } else {
                                          _labelled_block_result$14 = undefined;
                                          break _L$14;
                                        }
                                      }
                                    } else {
                                      if (_next_char_285 > 33) {
                                        if (_next_char_285 < 45) {
                                          if (_next_char_285 < 35) {
                                            _labelled_block_result$10 = undefined;
                                            break _L$10;
                                          } else {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          }
                                        } else {
                                          if (_next_char_285 > 45) {
                                            if (_next_char_285 < 48) {
                                              _labelled_block_result = undefined;
                                              break _L;
                                            } else {
                                              _labelled_block_result$9 = undefined;
                                              break _L$9;
                                            }
                                          } else {
                                            _labelled_block_result$12 = undefined;
                                            break _L$12;
                                          }
                                        }
                                      } else {
                                        _labelled_block_result = undefined;
                                        break _L;
                                      }
                                    }
                                  } else {
                                    if (_next_char_285 > 57) {
                                      if (_next_char_285 < 110) {
                                        if (_next_char_285 < 92) {
                                          if (_next_char_285 < 91) {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          } else {
                                            _labelled_block_result$3 = undefined;
                                            break _L$3;
                                          }
                                        } else {
                                          if (_next_char_285 > 101) {
                                            if (_next_char_285 < 103) {
                                              _labelled_block_result$2 = undefined;
                                              break _L$2;
                                            } else {
                                              _labelled_block_result = undefined;
                                              break _L;
                                            }
                                          } else {
                                            _labelled_block_result = undefined;
                                            break _L;
                                          }
                                        }
                                      } else {
                                        if (_next_char_285 > 110) {
                                          if (_next_char_285 < 117) {
                                            if (_next_char_285 < 116) {
                                              _labelled_block_result = undefined;
                                              break _L;
                                            } else {
                                              _labelled_block_result$7 = undefined;
                                              break _L$7;
                                            }
                                          } else {
                                            if (_next_char_285 > 122) {
                                              if (_next_char_285 < 124) {
                                                _labelled_block_result$3 = undefined;
                                                break _L$3;
                                              } else {
                                                _labelled_block_result = undefined;
                                                break _L;
                                              }
                                            } else {
                                              _labelled_block_result = undefined;
                                              break _L;
                                            }
                                          }
                                        } else {
                                          _labelled_block_result$4 = undefined;
                                          break _L$4;
                                        }
                                      }
                                    } else {
                                      _labelled_block_result$11 = undefined;
                                      break _L$11;
                                    }
                                  }
                                }
                                continue;
                              } else {
                                _labelled_block_result = undefined;
                                break _L;
                              }
                            }
                          } else {
                            _labelled_block_result = undefined;
                            break _L;
                          }
                        }
                        _accept_state_268 = 1;
                        _match_end_269 = _cursor_263;
                        if (_cursor_263 < _input_end_265) {
                          const _next_char_289 = _M0MPC16string10StringView4data(_scanner_data_266).charCodeAt(_cursor_263);
                          _cursor_263 = _cursor_263 + 1 | 0;
                          if (_next_char_289 < 49) {
                            if (_next_char_289 < 48) {
                              _labelled_block_result = undefined;
                              break _L;
                            } else {
                              _labelled_block_result$9 = undefined;
                              break _L$9;
                            }
                          } else {
                            if (_next_char_289 > 57) {
                              _labelled_block_result = undefined;
                              break _L;
                            } else {
                              _labelled_block_result$11 = undefined;
                              break _L$11;
                            }
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L;
                        }
                      }
                      while (true) {
                        _match_tag_saver_0_270 = _tag_0_283;
                        _accept_state_268 = 2;
                        _match_end_269 = _cursor_263;
                        if (_cursor_263 < _input_end_265) {
                          const _next_char_291 = _M0MPC16string10StringView4data(_scanner_data_266).charCodeAt(_cursor_263);
                          _cursor_263 = _cursor_263 + 1 | 0;
                          if (_next_char_291 < 58) {
                            if (_next_char_291 < 47) {
                              if (_next_char_291 < 46) {
                                _labelled_block_result = undefined;
                                break _L;
                              } else {
                                _labelled_block_result$8 = undefined;
                                break _L$8;
                              }
                            } else {
                              if (_next_char_291 > 47) {
                                continue;
                              } else {
                                _labelled_block_result = undefined;
                                break _L;
                              }
                            }
                          } else {
                            if (_next_char_291 > 68) {
                              if (_next_char_291 < 101) {
                                if (_next_char_291 < 70) {
                                  _labelled_block_result$6 = undefined;
                                  break _L$6;
                                } else {
                                  _labelled_block_result = undefined;
                                  break _L;
                                }
                              } else {
                                if (_next_char_291 > 101) {
                                  _labelled_block_result = undefined;
                                  break _L;
                                } else {
                                  _labelled_block_result$6 = undefined;
                                  break _L$6;
                                }
                              }
                            } else {
                              _labelled_block_result = undefined;
                              break _L;
                            }
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L;
                        }
                      }
                    }
                    _accept_state_268 = 3;
                    _match_end_269 = _cursor_263;
                    _labelled_block_result = undefined;
                    break _L;
                  }
                  _match_tag_saver_0_270 = _tag_0_283;
                  _accept_state_268 = 2;
                  _match_end_269 = _cursor_263;
                  if (_cursor_263 < _input_end_265) {
                    const _next_char_292 = _M0MPC16string10StringView4data(_scanner_data_266).charCodeAt(_cursor_263);
                    _cursor_263 = _cursor_263 + 1 | 0;
                    if (_next_char_292 < 69) {
                      if (_next_char_292 === 46) {
                        _labelled_block_result$8 = undefined;
                        break _L$8;
                      } else {
                        _labelled_block_result = undefined;
                        break _L;
                      }
                    } else {
                      if (_next_char_292 > 69) {
                        if (_next_char_292 === 101) {
                          _labelled_block_result$6 = undefined;
                          break _L$6;
                        } else {
                          _labelled_block_result = undefined;
                          break _L;
                        }
                      } else {
                        _labelled_block_result$6 = undefined;
                        break _L$6;
                      }
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                }
                _accept_state_268 = 4;
                _match_end_269 = _cursor_263;
                if (_cursor_263 < _input_end_265) {
                  const _next_char_295 = _M0MPC16string10StringView4data(_scanner_data_266).charCodeAt(_cursor_263);
                  _cursor_263 = _cursor_263 + 1 | 0;
                  if (_next_char_295 >= 48 && _next_char_295 <= 57) {
                    while (true) {
                      _match_tag_saver_0_270 = _tag_0_283;
                      _accept_state_268 = 2;
                      _match_end_269 = _cursor_263;
                      if (_cursor_263 < _input_end_265) {
                        const _next_char_294 = _M0MPC16string10StringView4data(_scanner_data_266).charCodeAt(_cursor_263);
                        _cursor_263 = _cursor_263 + 1 | 0;
                        if (_next_char_294 < 69) {
                          if (_next_char_294 >= 48 && _next_char_294 <= 57) {
                            continue;
                          } else {
                            _labelled_block_result = undefined;
                            break _L;
                          }
                        } else {
                          if (_next_char_294 > 69) {
                            if (_next_char_294 === 101) {
                              _labelled_block_result$6 = undefined;
                              break _L$6;
                            } else {
                              _labelled_block_result = undefined;
                              break _L;
                            }
                          } else {
                            _labelled_block_result$6 = undefined;
                            break _L$6;
                          }
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L;
                      }
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              }
              _accept_state_268 = 5;
              _match_end_269 = _cursor_263;
              if (_cursor_263 < _input_end_265) {
                if (_M0MPC16string10StringView4data(_scanner_data_266).charCodeAt(_cursor_263) === 114) {
                  _cursor_263 = _cursor_263 + 1 | 0;
                  _accept_state_268 = 5;
                  _match_end_269 = _cursor_263;
                  if (_cursor_263 < _input_end_265) {
                    if (_M0MPC16string10StringView4data(_scanner_data_266).charCodeAt(_cursor_263) === 117) {
                      _cursor_263 = _cursor_263 + 1 | 0;
                      _accept_state_268 = 5;
                      _match_end_269 = _cursor_263;
                      if (_cursor_263 < _input_end_265) {
                        if (_M0MPC16string10StringView4data(_scanner_data_266).charCodeAt(_cursor_263) === 101) {
                          _cursor_263 = _cursor_263 + 1 | 0;
                          _accept_state_268 = 6;
                          _match_end_269 = _cursor_263;
                          _labelled_block_result = undefined;
                          break _L;
                        } else {
                          _labelled_block_result = undefined;
                          break _L;
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L;
                      }
                    } else {
                      _labelled_block_result = undefined;
                      break _L;
                    }
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            }
            _accept_state_268 = 7;
            _match_end_269 = _cursor_263;
            if (_cursor_263 < _input_end_265) {
              let _labelled_block_result$7;
              _L$7: {
                const _next_char_297 = _M0MPC16string10StringView4data(_scanner_data_266).charCodeAt(_cursor_263);
                _cursor_263 = _cursor_263 + 1 | 0;
                if (_next_char_297 < 45) {
                  if (_next_char_297 === 43) {
                    _labelled_block_result$7 = undefined;
                    break _L$7;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  if (_next_char_297 > 45) {
                    if (_next_char_297 >= 48 && _next_char_297 <= 57) {
                      _labelled_block_result$5 = undefined;
                      break _L$5;
                    } else {
                      _labelled_block_result = undefined;
                      break _L;
                    }
                  } else {
                    _labelled_block_result$7 = undefined;
                    break _L$7;
                  }
                }
              }
              _accept_state_268 = 7;
              _match_end_269 = _cursor_263;
              if (_cursor_263 < _input_end_265) {
                const _next_char_296 = _M0MPC16string10StringView4data(_scanner_data_266).charCodeAt(_cursor_263);
                _cursor_263 = _cursor_263 + 1 | 0;
                if (_next_char_296 >= 48 && _next_char_296 <= 57) {
                  _labelled_block_result$5 = undefined;
                  break _L$5;
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            } else {
              _labelled_block_result = undefined;
              break _L;
            }
          }
          while (true) {
            _match_tag_saver_0_270 = _tag_0_283;
            _accept_state_268 = 2;
            _match_end_269 = _cursor_263;
            if (_cursor_263 < _input_end_265) {
              const _next_char_300 = _M0MPC16string10StringView4data(_scanner_data_266).charCodeAt(_cursor_263);
              _cursor_263 = _cursor_263 + 1 | 0;
              if (_next_char_300 >= 48 && _next_char_300 <= 57) {
                continue;
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            } else {
              _labelled_block_result = undefined;
              break _L;
            }
          }
        }
        _accept_state_268 = 5;
        _match_end_269 = _cursor_263;
        if (_cursor_263 < _input_end_265) {
          if (_M0MPC16string10StringView4data(_scanner_data_266).charCodeAt(_cursor_263) === 117) {
            _cursor_263 = _cursor_263 + 1 | 0;
            _accept_state_268 = 5;
            _match_end_269 = _cursor_263;
            if (_cursor_263 < _input_end_265) {
              if (_M0MPC16string10StringView4data(_scanner_data_266).charCodeAt(_cursor_263) === 108) {
                _cursor_263 = _cursor_263 + 1 | 0;
                _accept_state_268 = 5;
                _match_end_269 = _cursor_263;
                if (_cursor_263 < _input_end_265) {
                  if (_M0MPC16string10StringView4data(_scanner_data_266).charCodeAt(_cursor_263) === 108) {
                    _cursor_263 = _cursor_263 + 1 | 0;
                    _accept_state_268 = 8;
                    _match_end_269 = _cursor_263;
                    _labelled_block_result = undefined;
                    break _L;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            } else {
              _labelled_block_result = undefined;
              break _L;
            }
          } else {
            _labelled_block_result = undefined;
            break _L;
          }
        } else {
          _labelled_block_result = undefined;
          break _L;
        }
      }
      _accept_state_268 = 9;
      _match_end_269 = _cursor_263;
      _labelled_block_result = undefined;
      break _L;
    }
    _accept_state_268 = 5;
    _match_end_269 = _cursor_263;
    if (_cursor_263 < _input_end_265) {
      if (_M0MPC16string10StringView4data(_scanner_data_266).charCodeAt(_cursor_263) === 97) {
        _cursor_263 = _cursor_263 + 1 | 0;
        _accept_state_268 = 5;
        _match_end_269 = _cursor_263;
        if (_cursor_263 < _input_end_265) {
          if (_M0MPC16string10StringView4data(_scanner_data_266).charCodeAt(_cursor_263) === 108) {
            _cursor_263 = _cursor_263 + 1 | 0;
            _accept_state_268 = 5;
            _match_end_269 = _cursor_263;
            if (_cursor_263 < _input_end_265) {
              if (_M0MPC16string10StringView4data(_scanner_data_266).charCodeAt(_cursor_263) === 115) {
                _cursor_263 = _cursor_263 + 1 | 0;
                _accept_state_268 = 5;
                _match_end_269 = _cursor_263;
                if (_cursor_263 < _input_end_265) {
                  if (_M0MPC16string10StringView4data(_scanner_data_266).charCodeAt(_cursor_263) === 101) {
                    _cursor_263 = _cursor_263 + 1 | 0;
                    _accept_state_268 = 10;
                    _match_end_269 = _cursor_263;
                    _labelled_block_result = undefined;
                    break _L;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            } else {
              _labelled_block_result = undefined;
              break _L;
            }
          } else {
            _labelled_block_result = undefined;
            break _L;
          }
        } else {
          _labelled_block_result = undefined;
          break _L;
        }
      } else {
        _labelled_block_result = undefined;
        break _L;
      }
    } else {
      _labelled_block_result = undefined;
      break _L;
    }
  }
  const _bind = _accept_state_268;
  switch (_bind) {
    case 9: {
      _M0IPC14json12ParseContextPC16lexbuf9Scannable17set__scan__cursor(ctx, _match_end_269 - _scanner_data_start_267 | 0);
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(undefined);
    }
    case 3: {
      _M0IPC14json12ParseContextPC16lexbuf9Scannable17set__scan__cursor(ctx, _match_end_269 - _scanner_data_start_267 | 0);
      const _bind$2 = _M0MPC14json12ParseContext11lex__string(ctx);
      let _tmp;
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        _tmp = _ok._0;
      } else {
        return _bind$2;
      }
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(_M0MPC14json4Json6string(_tmp));
    }
    case 2: {
      _M0MPC16string10StringView4data(_scanner_data_266);
      const num_start = _match_tag_saver_0_270;
      const num_end = _match_end_269;
      _M0IPC14json12ParseContextPC16lexbuf9Scannable17set__scan__cursor(ctx, _match_end_269 - _scanner_data_start_267 | 0);
      const num_end$2 = ctx.offset;
      const _bind$3 = _M0MPC14json12ParseContext16lex__number__end(ctx, num_end$2 - (num_end - num_start | 0) | 0, num_end$2);
      const _n = _bind$3.value;
      const _repr = _bind$3.repr;
      const repr = _M0MPC16option6Option3mapGRPC16string10StringViewsE(_repr, (repr$2) => _M0MPC16string10StringView9to__owned(repr$2));
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(_M0MPC14json4Json6number(_n, repr));
    }
    case 8: {
      _M0IPC14json12ParseContextPC16lexbuf9Scannable17set__scan__cursor(ctx, _match_end_269 - _scanner_data_start_267 | 0);
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(_M0FPC14json4null);
    }
    case 6: {
      _M0IPC14json12ParseContextPC16lexbuf9Scannable17set__scan__cursor(ctx, _match_end_269 - _scanner_data_start_267 | 0);
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(_M0MPC14json4Json7boolean(true));
    }
    case 10: {
      _M0IPC14json12ParseContextPC16lexbuf9Scannable17set__scan__cursor(ctx, _match_end_269 - _scanner_data_start_267 | 0);
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok(_M0MPC14json4Json7boolean(false));
    }
    case 1: {
      _M0IPC14json12ParseContextPC16lexbuf9Scannable17set__scan__cursor(ctx, _match_end_269 - _scanner_data_start_267 | 0);
      return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
    }
    case 4: {
      _M0IPC14json12ParseContextPC16lexbuf9Scannable17set__scan__cursor(ctx, _match_end_269 - _scanner_data_start_267 | 0);
      return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
    }
    case 7: {
      _M0IPC14json12ParseContextPC16lexbuf9Scannable17set__scan__cursor(ctx, _match_end_269 - _scanner_data_start_267 | 0);
      return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
    }
    case 5: {
      _M0IPC14json12ParseContextPC16lexbuf9Scannable17set__scan__cursor(ctx, _match_end_269 - _scanner_data_start_267 | 0);
      return _M0MPC14json12ParseContext16unexpected__charGORPC14json4JsonE(ctx);
    }
    case 0: {
      return new _M0DTPC16result6ResultGORPC14json4JsonRPC14json10ParseErrorE2Ok($panic("lexscan: cursor is inside a surrogate pair"));
    }
    default: {
      _M0IPC14json12ParseContextPC16lexbuf9Scannable17set__scan__cursor(ctx, _start_264 - _scanner_data_start_267 | 0);
      return _M0MPC14json12ParseContext17unexpected__tokenGORPC14json4JsonE(ctx);
    }
  }
}
function _M0MPC14json12ParseContext12make_2einner(input, reject_duplicate_keys, preserve_number_repr) {
  return new _M0TPC14json12ParseContext(0, input, input.end - input.start | 0, reject_duplicate_keys, preserve_number_repr);
}
function _M0MPC14json12ParseContext26lex__empty__container__end(ctx, close) {
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  let _tmp;
  if (ctx.offset < ctx.end_offset) {
    const _bind = ctx.input;
    _tmp = _bind.str.charCodeAt(_bind.start + ctx.offset | 0) === close;
  } else {
    _tmp = false;
  }
  if (_tmp) {
    ctx.offset = ctx.offset + 1 | 0;
    return true;
  } else {
    return false;
  }
}
function _M0MPC14json12ParseContext19lex__property__name(ctx, map) {
  const _scanner_data_626 = _M0IPC14json12ParseContextPC16lexbuf9Scannable11scan__input(ctx);
  const _scanner_data_start_627 = _M0MPC16string10StringView13start__offset(_scanner_data_626);
  const _scan_cursor_637 = _M0IPC14json12ParseContextPC16lexbuf9Scannable12scan__cursor(ctx);
  if (_scan_cursor_637 >>> 0 > (_scanner_data_626.end - _scanner_data_626.start | 0) >>> 0) {
    $panic("lexscan: cursor is out of range");
  }
  let _cursor_623 = _scanner_data_start_627 + _scan_cursor_637 | 0;
  const _input_end_625 = _scanner_data_start_627 + (_scanner_data_626.end - _scanner_data_626.start | 0) | 0;
  const _start_624 = _cursor_623;
  let _accept_state_628 = -1;
  let _match_end_629 = -1;
  let _labelled_block_result;
  _L: {
    let _labelled_block_result$2;
    _L$2: {
      if (_cursor_623 < _input_end_625) {
        let _labelled_block_result$3;
        _L$3: {
          const _next_char_635 = _M0MPC16string10StringView4data(_scanner_data_626).charCodeAt(_cursor_623);
          _cursor_623 = _cursor_623 + 1 | 0;
          if (_next_char_635 < 32) {
            if (_next_char_635 < 11) {
              if (_next_char_635 < 9) {
                _labelled_block_result = undefined;
                break _L;
              } else {
                _labelled_block_result$3 = undefined;
                break _L$3;
              }
            } else {
              if (_next_char_635 > 12) {
                if (_next_char_635 < 14) {
                  _labelled_block_result$3 = undefined;
                  break _L$3;
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              } else {
                _labelled_block_result = undefined;
                break _L;
              }
            }
          } else {
            if (_next_char_635 > 32) {
              if (_next_char_635 < 35) {
                if (_next_char_635 < 34) {
                  _labelled_block_result = undefined;
                  break _L;
                } else {
                  _labelled_block_result$2 = undefined;
                  break _L$2;
                }
              } else {
                if (_next_char_635 > 56319) {
                  if (_next_char_635 < 57344) {
                    _accept_state_628 = 0;
                    _match_end_629 = _cursor_623;
                    _labelled_block_result = undefined;
                    break _L;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              }
            } else {
              _labelled_block_result$3 = undefined;
              break _L$3;
            }
          }
        }
        while (true) {
          if (_cursor_623 < _input_end_625) {
            let _labelled_block_result$4;
            _L$4: {
              const _next_char_633 = _M0MPC16string10StringView4data(_scanner_data_626).charCodeAt(_cursor_623);
              _cursor_623 = _cursor_623 + 1 | 0;
              if (_next_char_633 < 14) {
                if (_next_char_633 < 11) {
                  if (_next_char_633 < 9) {
                    _labelled_block_result = undefined;
                    break _L;
                  } else {
                    _labelled_block_result$4 = undefined;
                    break _L$4;
                  }
                } else {
                  if (_next_char_633 > 12) {
                    _labelled_block_result$4 = undefined;
                    break _L$4;
                  } else {
                    _labelled_block_result = undefined;
                    break _L;
                  }
                }
              } else {
                if (_next_char_633 > 31) {
                  if (_next_char_633 < 34) {
                    if (_next_char_633 < 33) {
                      _labelled_block_result$4 = undefined;
                      break _L$4;
                    } else {
                      _labelled_block_result = undefined;
                      break _L;
                    }
                  } else {
                    if (_next_char_633 > 34) {
                      _labelled_block_result = undefined;
                      break _L;
                    } else {
                      _labelled_block_result$2 = undefined;
                      break _L$2;
                    }
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L;
                }
              }
            }
            continue;
          } else {
            _labelled_block_result = undefined;
            break _L;
          }
        }
      } else {
        _labelled_block_result = undefined;
        break _L;
      }
    }
    _accept_state_628 = 1;
    _match_end_629 = _cursor_623;
    _labelled_block_result = undefined;
    break _L;
  }
  const _bind = _accept_state_628;
  switch (_bind) {
    case 1: {
      _M0IPC14json12ParseContextPC16lexbuf9Scannable17set__scan__cursor(ctx, _match_end_629 - _scanner_data_start_627 | 0);
      break;
    }
    case 0: {
      $panic("lexscan: cursor is inside a surrogate pair");
      break;
    }
    default: {
      _M0IPC14json12ParseContextPC16lexbuf9Scannable17set__scan__cursor(ctx, _start_624 - _scanner_data_start_627 | 0);
      const _bind$2 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        _ok._0;
      } else {
        return _bind$2;
      }
    }
  }
  const offset = ctx.offset - 1 | 0;
  const _bind$3 = _M0MPC14json12ParseContext11lex__string(ctx);
  let name;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    name = _ok._0;
  } else {
    return _bind$3;
  }
  if (ctx.reject_duplicate_keys && _M0MPB3Map8containsGsRPC14json4JsonE(map, name)) {
    return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE3Err(new _M0DTPC15error5Error53moonbitlang_2fcore_2fjson_2eParseError_2eDuplicateKey(_M0FPC14json20offset__to__position(ctx.input, offset), name));
  }
  const _scanner_data_660 = _M0IPC14json12ParseContextPC16lexbuf9Scannable11scan__input(ctx);
  const _scanner_data_start_661 = _M0MPC16string10StringView13start__offset(_scanner_data_660);
  const _scan_cursor_671 = _M0IPC14json12ParseContextPC16lexbuf9Scannable12scan__cursor(ctx);
  if (_scan_cursor_671 >>> 0 > (_scanner_data_660.end - _scanner_data_660.start | 0) >>> 0) {
    $panic("lexscan: cursor is out of range");
  }
  let _cursor_657 = _scanner_data_start_661 + _scan_cursor_671 | 0;
  const _input_end_659 = _scanner_data_start_661 + (_scanner_data_660.end - _scanner_data_660.start | 0) | 0;
  const _start_658 = _cursor_657;
  let _accept_state_662 = -1;
  let _match_end_663 = -1;
  let _labelled_block_result$2;
  _L$2: {
    let _labelled_block_result$3;
    _L$3: {
      if (_cursor_657 < _input_end_659) {
        let _labelled_block_result$4;
        _L$4: {
          const _next_char_669 = _M0MPC16string10StringView4data(_scanner_data_660).charCodeAt(_cursor_657);
          _cursor_657 = _cursor_657 + 1 | 0;
          if (_next_char_669 < 32) {
            if (_next_char_669 < 11) {
              if (_next_char_669 < 9) {
                _labelled_block_result$2 = undefined;
                break _L$2;
              } else {
                _labelled_block_result$4 = undefined;
                break _L$4;
              }
            } else {
              if (_next_char_669 > 12) {
                if (_next_char_669 < 14) {
                  _labelled_block_result$4 = undefined;
                  break _L$4;
                } else {
                  _labelled_block_result$2 = undefined;
                  break _L$2;
                }
              } else {
                _labelled_block_result$2 = undefined;
                break _L$2;
              }
            }
          } else {
            if (_next_char_669 > 32) {
              if (_next_char_669 < 59) {
                if (_next_char_669 < 58) {
                  _labelled_block_result$2 = undefined;
                  break _L$2;
                } else {
                  _labelled_block_result$3 = undefined;
                  break _L$3;
                }
              } else {
                if (_next_char_669 > 56319) {
                  if (_next_char_669 < 57344) {
                    _accept_state_662 = 0;
                    _match_end_663 = _cursor_657;
                    _labelled_block_result$2 = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result$2 = undefined;
                    break _L$2;
                  }
                } else {
                  _labelled_block_result$2 = undefined;
                  break _L$2;
                }
              }
            } else {
              _labelled_block_result$4 = undefined;
              break _L$4;
            }
          }
        }
        while (true) {
          if (_cursor_657 < _input_end_659) {
            let _labelled_block_result$5;
            _L$5: {
              const _next_char_667 = _M0MPC16string10StringView4data(_scanner_data_660).charCodeAt(_cursor_657);
              _cursor_657 = _cursor_657 + 1 | 0;
              if (_next_char_667 < 14) {
                if (_next_char_667 < 11) {
                  if (_next_char_667 < 9) {
                    _labelled_block_result$2 = undefined;
                    break _L$2;
                  } else {
                    _labelled_block_result$5 = undefined;
                    break _L$5;
                  }
                } else {
                  if (_next_char_667 > 12) {
                    _labelled_block_result$5 = undefined;
                    break _L$5;
                  } else {
                    _labelled_block_result$2 = undefined;
                    break _L$2;
                  }
                }
              } else {
                if (_next_char_667 > 31) {
                  if (_next_char_667 < 58) {
                    if (_next_char_667 < 33) {
                      _labelled_block_result$5 = undefined;
                      break _L$5;
                    } else {
                      _labelled_block_result$2 = undefined;
                      break _L$2;
                    }
                  } else {
                    if (_next_char_667 > 58) {
                      _labelled_block_result$2 = undefined;
                      break _L$2;
                    } else {
                      _labelled_block_result$3 = undefined;
                      break _L$3;
                    }
                  }
                } else {
                  _labelled_block_result$2 = undefined;
                  break _L$2;
                }
              }
            }
            continue;
          } else {
            _labelled_block_result$2 = undefined;
            break _L$2;
          }
        }
      } else {
        _labelled_block_result$2 = undefined;
        break _L$2;
      }
    }
    _accept_state_662 = 1;
    _match_end_663 = _cursor_657;
    _labelled_block_result$2 = undefined;
    break _L$2;
  }
  const _bind$4 = _accept_state_662;
  switch (_bind$4) {
    case 1: {
      _M0IPC14json12ParseContextPC16lexbuf9Scannable17set__scan__cursor(ctx, _match_end_663 - _scanner_data_start_661 | 0);
      return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok(name);
    }
    case 0: {
      return new _M0DTPC16result6ResultGsRPC14json10ParseErrorE2Ok($panic("lexscan: cursor is inside a surrogate pair"));
    }
    default: {
      _M0IPC14json12ParseContextPC16lexbuf9Scannable17set__scan__cursor(ctx, _start_658 - _scanner_data_start_661 | 0);
      return _M0MPC14json12ParseContext17unexpected__tokenGsE(ctx);
    }
  }
}
function _M0MPC14json12ParseContext18stack__safe__parse(ctx, stack) {
  let _tmp;
  let _tmp$2 = stack;
  _L: while (true) {
    const stack$2 = _tmp$2;
    const _bind = _M0MPC14json12ParseContext10lex__value(ctx);
    let _bind$2;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _bind$2 = _ok._0;
    } else {
      return _bind;
    }
    let value;
    if (_bind$2 === undefined) {
      const _bind$3 = ctx.input;
      if (_bind$3.str.charCodeAt(_bind$3.start + (ctx.offset - 1 | 0) | 0) === 123) {
        const _bind$4 = [];
        const map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$4, 0, 0), undefined);
        if (_M0MPC14json12ParseContext26lex__empty__container__end(ctx, 125)) {
          value = _M0MPC14json4Json6object(map);
        } else {
          const _bind$5 = _M0MPC14json12ParseContext19lex__property__name(ctx, map);
          let last_key;
          if (_bind$5.$tag === 1) {
            const _ok = _bind$5;
            last_key = _ok._0;
          } else {
            return _bind$5;
          }
          _tmp$2 = new _M0DTPC14json11ParserStack12InsideObject(map, last_key, stack$2);
          continue;
        }
      } else {
        const vec = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
        if (_M0MPC14json12ParseContext26lex__empty__container__end(ctx, 93)) {
          value = _M0MPC14json4Json5array(vec);
        } else {
          _tmp$2 = new _M0DTPC14json11ParserStack11InsideArray(vec, stack$2);
          continue;
        }
      }
    } else {
      const _Some = _bind$2;
      value = _Some;
    }
    let _tmp$3 = value;
    let _tmp$4 = stack$2;
    _L$2: while (true) {
      const value$2 = _tmp$3;
      const stack$3 = _tmp$4;
      switch (stack$3.$tag) {
        case 0: {
          _tmp = value$2;
          break _L;
        }
        case 1: {
          const _InsideArray = stack$3;
          const _vec = _InsideArray._0;
          const _next = _InsideArray._1;
          _M0MPC15array5Array4pushGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(_vec, value$2);
          const _scanner_data_510 = _M0IPC14json12ParseContextPC16lexbuf9Scannable11scan__input(ctx);
          const _scanner_data_start_511 = _M0MPC16string10StringView13start__offset(_scanner_data_510);
          const _scan_cursor_522 = _M0IPC14json12ParseContextPC16lexbuf9Scannable12scan__cursor(ctx);
          if (_scan_cursor_522 >>> 0 > (_scanner_data_510.end - _scanner_data_510.start | 0) >>> 0) {
            $panic("lexscan: cursor is out of range");
          }
          let _cursor_507 = _scanner_data_start_511 + _scan_cursor_522 | 0;
          const _input_end_509 = _scanner_data_start_511 + (_scanner_data_510.end - _scanner_data_510.start | 0) | 0;
          const _start_508 = _cursor_507;
          let _accept_state_512 = -1;
          let _match_end_513 = -1;
          let _labelled_block_result;
          _L$3: {
            let _labelled_block_result$2;
            _L$4: {
              let _labelled_block_result$3;
              _L$5: {
                if (_cursor_507 < _input_end_509) {
                  let _labelled_block_result$4;
                  _L$6: {
                    const _next_char_520 = _M0MPC16string10StringView4data(_scanner_data_510).charCodeAt(_cursor_507);
                    _cursor_507 = _cursor_507 + 1 | 0;
                    if (_next_char_520 < 33) {
                      if (_next_char_520 < 13) {
                        if (_next_char_520 >= 9 && _next_char_520 <= 10) {
                          _labelled_block_result$4 = undefined;
                          break _L$6;
                        } else {
                          _labelled_block_result = undefined;
                          break _L$3;
                        }
                      } else {
                        if (_next_char_520 > 13) {
                          if (_next_char_520 < 32) {
                            _labelled_block_result = undefined;
                            break _L$3;
                          } else {
                            _labelled_block_result$4 = undefined;
                            break _L$6;
                          }
                        } else {
                          _labelled_block_result$4 = undefined;
                          break _L$6;
                        }
                      }
                    } else {
                      if (_next_char_520 > 43) {
                        if (_next_char_520 < 94) {
                          if (_next_char_520 < 45) {
                            _labelled_block_result$2 = undefined;
                            break _L$4;
                          } else {
                            if (_next_char_520 > 92) {
                              _labelled_block_result$3 = undefined;
                              break _L$5;
                            } else {
                              _labelled_block_result = undefined;
                              break _L$3;
                            }
                          }
                        } else {
                          if (_next_char_520 > 56319) {
                            if (_next_char_520 < 57344) {
                              _accept_state_512 = 0;
                              _match_end_513 = _cursor_507;
                              _labelled_block_result = undefined;
                              break _L$3;
                            } else {
                              _labelled_block_result = undefined;
                              break _L$3;
                            }
                          } else {
                            _labelled_block_result = undefined;
                            break _L$3;
                          }
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L$3;
                      }
                    }
                  }
                  while (true) {
                    if (_cursor_507 < _input_end_509) {
                      let _labelled_block_result$5;
                      _L$7: {
                        const _next_char_518 = _M0MPC16string10StringView4data(_scanner_data_510).charCodeAt(_cursor_507);
                        _cursor_507 = _cursor_507 + 1 | 0;
                        if (_next_char_518 < 32) {
                          if (_next_char_518 < 11) {
                            if (_next_char_518 < 9) {
                              _labelled_block_result = undefined;
                              break _L$3;
                            } else {
                              _labelled_block_result$5 = undefined;
                              break _L$7;
                            }
                          } else {
                            if (_next_char_518 > 12) {
                              if (_next_char_518 < 14) {
                                _labelled_block_result$5 = undefined;
                                break _L$7;
                              } else {
                                _labelled_block_result = undefined;
                                break _L$3;
                              }
                            } else {
                              _labelled_block_result = undefined;
                              break _L$3;
                            }
                          }
                        } else {
                          if (_next_char_518 > 32) {
                            if (_next_char_518 < 45) {
                              if (_next_char_518 < 44) {
                                _labelled_block_result = undefined;
                                break _L$3;
                              } else {
                                _labelled_block_result$2 = undefined;
                                break _L$4;
                              }
                            } else {
                              if (_next_char_518 > 92) {
                                if (_next_char_518 < 94) {
                                  _labelled_block_result$3 = undefined;
                                  break _L$5;
                                } else {
                                  _labelled_block_result = undefined;
                                  break _L$3;
                                }
                              } else {
                                _labelled_block_result = undefined;
                                break _L$3;
                              }
                            }
                          } else {
                            _labelled_block_result$5 = undefined;
                            break _L$7;
                          }
                        }
                      }
                      continue;
                    } else {
                      _labelled_block_result = undefined;
                      break _L$3;
                    }
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$3;
                }
              }
              _accept_state_512 = 1;
              _match_end_513 = _cursor_507;
              _labelled_block_result = undefined;
              break _L$3;
            }
            _accept_state_512 = 2;
            _match_end_513 = _cursor_507;
            _labelled_block_result = undefined;
            break _L$3;
          }
          const _bind$3 = _accept_state_512;
          switch (_bind$3) {
            case 2: {
              _M0IPC14json12ParseContextPC16lexbuf9Scannable17set__scan__cursor(ctx, _match_end_513 - _scanner_data_start_511 | 0);
              _tmp$2 = stack$3;
              continue _L;
            }
            case 1: {
              _M0IPC14json12ParseContextPC16lexbuf9Scannable17set__scan__cursor(ctx, _match_end_513 - _scanner_data_start_511 | 0);
              _tmp$3 = _M0MPC14json4Json5array(_vec);
              _tmp$4 = _next;
              continue _L$2;
            }
            case 0: {
              $panic("lexscan: cursor is inside a surrogate pair");
              break;
            }
            default: {
              _M0IPC14json12ParseContextPC16lexbuf9Scannable17set__scan__cursor(ctx, _start_508 - _scanner_data_start_511 | 0);
              const _bind$4 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
              if (_bind$4.$tag === 1) {
                const _ok = _bind$4;
                _ok._0;
              } else {
                return _bind$4;
              }
            }
          }
          break;
        }
        default: {
          const _InsideObject = stack$3;
          const _map = _InsideObject._0;
          const _last_key = _InsideObject._1;
          const _next$2 = _InsideObject._2;
          _M0MPB3Map3setGsRPC14json4JsonE(_map, _last_key, value$2);
          const _scanner_data_548 = _M0IPC14json12ParseContextPC16lexbuf9Scannable11scan__input(ctx);
          const _scanner_data_start_549 = _M0MPC16string10StringView13start__offset(_scanner_data_548);
          const _scan_cursor_560 = _M0IPC14json12ParseContextPC16lexbuf9Scannable12scan__cursor(ctx);
          if (_scan_cursor_560 >>> 0 > (_scanner_data_548.end - _scanner_data_548.start | 0) >>> 0) {
            $panic("lexscan: cursor is out of range");
          }
          let _cursor_545 = _scanner_data_start_549 + _scan_cursor_560 | 0;
          const _input_end_547 = _scanner_data_start_549 + (_scanner_data_548.end - _scanner_data_548.start | 0) | 0;
          const _start_546 = _cursor_545;
          let _accept_state_550 = -1;
          let _match_end_551 = -1;
          let _labelled_block_result$2;
          _L$4: {
            let _labelled_block_result$3;
            _L$5: {
              let _labelled_block_result$4;
              _L$6: {
                if (_cursor_545 < _input_end_547) {
                  let _labelled_block_result$5;
                  _L$7: {
                    const _next_char_558 = _M0MPC16string10StringView4data(_scanner_data_548).charCodeAt(_cursor_545);
                    _cursor_545 = _cursor_545 + 1 | 0;
                    if (_next_char_558 < 33) {
                      if (_next_char_558 < 13) {
                        if (_next_char_558 >= 9 && _next_char_558 <= 10) {
                          _labelled_block_result$5 = undefined;
                          break _L$7;
                        } else {
                          _labelled_block_result$2 = undefined;
                          break _L$4;
                        }
                      } else {
                        if (_next_char_558 > 13) {
                          if (_next_char_558 < 32) {
                            _labelled_block_result$2 = undefined;
                            break _L$4;
                          } else {
                            _labelled_block_result$5 = undefined;
                            break _L$7;
                          }
                        } else {
                          _labelled_block_result$5 = undefined;
                          break _L$7;
                        }
                      }
                    } else {
                      if (_next_char_558 > 43) {
                        if (_next_char_558 < 126) {
                          if (_next_char_558 < 45) {
                            _labelled_block_result$3 = undefined;
                            break _L$5;
                          } else {
                            if (_next_char_558 > 124) {
                              _labelled_block_result$4 = undefined;
                              break _L$6;
                            } else {
                              _labelled_block_result$2 = undefined;
                              break _L$4;
                            }
                          }
                        } else {
                          if (_next_char_558 > 56319) {
                            if (_next_char_558 < 57344) {
                              _accept_state_550 = 0;
                              _match_end_551 = _cursor_545;
                              _labelled_block_result$2 = undefined;
                              break _L$4;
                            } else {
                              _labelled_block_result$2 = undefined;
                              break _L$4;
                            }
                          } else {
                            _labelled_block_result$2 = undefined;
                            break _L$4;
                          }
                        }
                      } else {
                        _labelled_block_result$2 = undefined;
                        break _L$4;
                      }
                    }
                  }
                  while (true) {
                    if (_cursor_545 < _input_end_547) {
                      let _labelled_block_result$6;
                      _L$8: {
                        const _next_char_556 = _M0MPC16string10StringView4data(_scanner_data_548).charCodeAt(_cursor_545);
                        _cursor_545 = _cursor_545 + 1 | 0;
                        if (_next_char_556 < 32) {
                          if (_next_char_556 < 11) {
                            if (_next_char_556 < 9) {
                              _labelled_block_result$2 = undefined;
                              break _L$4;
                            } else {
                              _labelled_block_result$6 = undefined;
                              break _L$8;
                            }
                          } else {
                            if (_next_char_556 > 12) {
                              if (_next_char_556 < 14) {
                                _labelled_block_result$6 = undefined;
                                break _L$8;
                              } else {
                                _labelled_block_result$2 = undefined;
                                break _L$4;
                              }
                            } else {
                              _labelled_block_result$2 = undefined;
                              break _L$4;
                            }
                          }
                        } else {
                          if (_next_char_556 > 32) {
                            if (_next_char_556 < 45) {
                              if (_next_char_556 < 44) {
                                _labelled_block_result$2 = undefined;
                                break _L$4;
                              } else {
                                _labelled_block_result$3 = undefined;
                                break _L$5;
                              }
                            } else {
                              if (_next_char_556 > 124) {
                                if (_next_char_556 < 126) {
                                  _labelled_block_result$4 = undefined;
                                  break _L$6;
                                } else {
                                  _labelled_block_result$2 = undefined;
                                  break _L$4;
                                }
                              } else {
                                _labelled_block_result$2 = undefined;
                                break _L$4;
                              }
                            }
                          } else {
                            _labelled_block_result$6 = undefined;
                            break _L$8;
                          }
                        }
                      }
                      continue;
                    } else {
                      _labelled_block_result$2 = undefined;
                      break _L$4;
                    }
                  }
                } else {
                  _labelled_block_result$2 = undefined;
                  break _L$4;
                }
              }
              _accept_state_550 = 1;
              _match_end_551 = _cursor_545;
              _labelled_block_result$2 = undefined;
              break _L$4;
            }
            _accept_state_550 = 2;
            _match_end_551 = _cursor_545;
            _labelled_block_result$2 = undefined;
            break _L$4;
          }
          const _bind$5 = _accept_state_550;
          switch (_bind$5) {
            case 2: {
              _M0IPC14json12ParseContextPC16lexbuf9Scannable17set__scan__cursor(ctx, _match_end_551 - _scanner_data_start_549 | 0);
              const _bind$6 = _M0MPC14json12ParseContext19lex__property__name(ctx, _map);
              let _tmp$5;
              if (_bind$6.$tag === 1) {
                const _ok = _bind$6;
                _tmp$5 = _ok._0;
              } else {
                return _bind$6;
              }
              _InsideObject._1 = _tmp$5;
              _tmp$2 = stack$3;
              continue _L;
            }
            case 1: {
              _M0IPC14json12ParseContextPC16lexbuf9Scannable17set__scan__cursor(ctx, _match_end_551 - _scanner_data_start_549 | 0);
              _tmp$3 = _M0MPC14json4Json6object(_map);
              _tmp$4 = _next$2;
              continue _L$2;
            }
            case 0: {
              $panic("lexscan: cursor is inside a surrogate pair");
              break;
            }
            default: {
              _M0IPC14json12ParseContextPC16lexbuf9Scannable17set__scan__cursor(ctx, _start_546 - _scanner_data_start_549 | 0);
              const _bind$7 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
              if (_bind$7.$tag === 1) {
                const _ok = _bind$7;
                _ok._0;
              } else {
                return _bind$7;
              }
            }
          }
        }
      }
      continue;
    }
    continue;
  }
  return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp);
}
function _M0MPC14json12ParseContext16parse__container(ctx, remaining_available_depth) {
  const _bind = ctx.input;
  if (_bind.str.charCodeAt(_bind.start + (ctx.offset - 1 | 0) | 0) === 123) {
    return _M0MPC14json12ParseContext13parse__object(ctx, remaining_available_depth);
  } else {
    return _M0MPC14json12ParseContext12parse__array(ctx, remaining_available_depth);
  }
}
function _M0MPC14json12ParseContext12parse__array(ctx, remaining_available_depth) {
  const vec = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
  if (_M0MPC14json12ParseContext26lex__empty__container__end(ctx, 93)) {
    return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_M0MPC14json4Json5array(vec));
  }
  if (remaining_available_depth <= 0) {
    const _bind = _M0MPC14json12ParseContext18stack__safe__parse(ctx, new _M0DTPC14json11ParserStack11InsideArray(vec, _M0DTPC14json11ParserStack9Outermost__));
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp);
  }
  const child_remaining_available_depth = remaining_available_depth - 1 | 0;
  let _tmp;
  _L: while (true) {
    const _bind = _M0MPC14json12ParseContext10lex__value(ctx);
    let _bind$2;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _bind$2 = _ok._0;
    } else {
      return _bind;
    }
    let value;
    if (_bind$2 === undefined) {
      const _bind$3 = _M0MPC14json12ParseContext16parse__container(ctx, child_remaining_available_depth);
      if (_bind$3.$tag === 1) {
        const _ok = _bind$3;
        value = _ok._0;
      } else {
        return _bind$3;
      }
    } else {
      const _Some = _bind$2;
      value = _Some;
    }
    _M0MPC15array5Array4pushGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(vec, value);
    const _scanner_data_590 = _M0IPC14json12ParseContextPC16lexbuf9Scannable11scan__input(ctx);
    const _scanner_data_start_591 = _M0MPC16string10StringView13start__offset(_scanner_data_590);
    const _scan_cursor_602 = _M0IPC14json12ParseContextPC16lexbuf9Scannable12scan__cursor(ctx);
    if (_scan_cursor_602 >>> 0 > (_scanner_data_590.end - _scanner_data_590.start | 0) >>> 0) {
      $panic("lexscan: cursor is out of range");
    }
    let _cursor_587 = _scanner_data_start_591 + _scan_cursor_602 | 0;
    const _input_end_589 = _scanner_data_start_591 + (_scanner_data_590.end - _scanner_data_590.start | 0) | 0;
    const _start_588 = _cursor_587;
    let _accept_state_592 = -1;
    let _match_end_593 = -1;
    let _labelled_block_result;
    _L$2: {
      let _labelled_block_result$2;
      _L$3: {
        let _labelled_block_result$3;
        _L$4: {
          if (_cursor_587 < _input_end_589) {
            let _labelled_block_result$4;
            _L$5: {
              const _next_char_600 = _M0MPC16string10StringView4data(_scanner_data_590).charCodeAt(_cursor_587);
              _cursor_587 = _cursor_587 + 1 | 0;
              if (_next_char_600 < 33) {
                if (_next_char_600 < 13) {
                  if (_next_char_600 >= 9 && _next_char_600 <= 10) {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  if (_next_char_600 > 13) {
                    if (_next_char_600 < 32) {
                      _labelled_block_result = undefined;
                      break _L$2;
                    } else {
                      _labelled_block_result$4 = undefined;
                      break _L$5;
                    }
                  } else {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  }
                }
              } else {
                if (_next_char_600 > 43) {
                  if (_next_char_600 < 94) {
                    if (_next_char_600 < 45) {
                      _labelled_block_result$2 = undefined;
                      break _L$3;
                    } else {
                      if (_next_char_600 > 92) {
                        _labelled_block_result$3 = undefined;
                        break _L$4;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    }
                  } else {
                    if (_next_char_600 > 56319) {
                      if (_next_char_600 < 57344) {
                        _accept_state_592 = 0;
                        _match_end_593 = _cursor_587;
                        _labelled_block_result = undefined;
                        break _L$2;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            while (true) {
              if (_cursor_587 < _input_end_589) {
                let _labelled_block_result$5;
                _L$6: {
                  const _next_char_598 = _M0MPC16string10StringView4data(_scanner_data_590).charCodeAt(_cursor_587);
                  _cursor_587 = _cursor_587 + 1 | 0;
                  if (_next_char_598 < 32) {
                    if (_next_char_598 < 11) {
                      if (_next_char_598 < 9) {
                        _labelled_block_result = undefined;
                        break _L$2;
                      } else {
                        _labelled_block_result$5 = undefined;
                        break _L$6;
                      }
                    } else {
                      if (_next_char_598 > 12) {
                        if (_next_char_598 < 14) {
                          _labelled_block_result$5 = undefined;
                          break _L$6;
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    }
                  } else {
                    if (_next_char_598 > 32) {
                      if (_next_char_598 < 45) {
                        if (_next_char_598 < 44) {
                          _labelled_block_result = undefined;
                          break _L$2;
                        } else {
                          _labelled_block_result$2 = undefined;
                          break _L$3;
                        }
                      } else {
                        if (_next_char_598 > 92) {
                          if (_next_char_598 < 94) {
                            _labelled_block_result$3 = undefined;
                            break _L$4;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      }
                    } else {
                      _labelled_block_result$5 = undefined;
                      break _L$6;
                    }
                  }
                }
                continue;
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          } else {
            _labelled_block_result = undefined;
            break _L$2;
          }
        }
        _accept_state_592 = 1;
        _match_end_593 = _cursor_587;
        _labelled_block_result = undefined;
        break _L$2;
      }
      _accept_state_592 = 2;
      _match_end_593 = _cursor_587;
      _labelled_block_result = undefined;
      break _L$2;
    }
    const _bind$3 = _accept_state_592;
    switch (_bind$3) {
      case 2: {
        _M0IPC14json12ParseContextPC16lexbuf9Scannable17set__scan__cursor(ctx, _match_end_593 - _scanner_data_start_591 | 0);
        continue _L;
      }
      case 1: {
        _M0IPC14json12ParseContextPC16lexbuf9Scannable17set__scan__cursor(ctx, _match_end_593 - _scanner_data_start_591 | 0);
        _tmp = _M0MPC14json4Json5array(vec);
        break _L;
      }
      case 0: {
        $panic("lexscan: cursor is inside a surrogate pair");
        break;
      }
      default: {
        _M0IPC14json12ParseContextPC16lexbuf9Scannable17set__scan__cursor(ctx, _start_588 - _scanner_data_start_591 | 0);
        const _bind$4 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
      }
    }
    continue;
  }
  return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp);
}
function _M0MPC14json12ParseContext13parse__object(ctx, remaining_available_depth) {
  const _bind = [];
  const map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  if (_M0MPC14json12ParseContext26lex__empty__container__end(ctx, 125)) {
    return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_M0MPC14json4Json6object(map));
  }
  if (remaining_available_depth <= 0) {
    const _bind$2 = _M0MPC14json12ParseContext19lex__property__name(ctx, map);
    let name;
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      name = _ok._0;
    } else {
      return _bind$2;
    }
    const _bind$3 = _M0MPC14json12ParseContext18stack__safe__parse(ctx, new _M0DTPC14json11ParserStack12InsideObject(map, name, _M0DTPC14json11ParserStack9Outermost__));
    let _tmp;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _tmp = _ok._0;
    } else {
      return _bind$3;
    }
    return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp);
  }
  const child_remaining_available_depth = remaining_available_depth - 1 | 0;
  let _tmp;
  _L: while (true) {
    const _bind$2 = _M0MPC14json12ParseContext19lex__property__name(ctx, map);
    let name;
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      name = _ok._0;
    } else {
      return _bind$2;
    }
    const _bind$3 = _M0MPC14json12ParseContext10lex__value(ctx);
    let _bind$4;
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      _bind$4 = _ok._0;
    } else {
      return _bind$3;
    }
    let _tmp$2;
    if (_bind$4 === undefined) {
      const _bind$5 = _M0MPC14json12ParseContext16parse__container(ctx, child_remaining_available_depth);
      if (_bind$5.$tag === 1) {
        const _ok = _bind$5;
        _tmp$2 = _ok._0;
      } else {
        return _bind$5;
      }
    } else {
      const _Some = _bind$4;
      _tmp$2 = _Some;
    }
    _M0MPB3Map3setGsRPC14json4JsonE(map, name, _tmp$2);
    const _scanner_data_699 = _M0IPC14json12ParseContextPC16lexbuf9Scannable11scan__input(ctx);
    const _scanner_data_start_700 = _M0MPC16string10StringView13start__offset(_scanner_data_699);
    const _scan_cursor_711 = _M0IPC14json12ParseContextPC16lexbuf9Scannable12scan__cursor(ctx);
    if (_scan_cursor_711 >>> 0 > (_scanner_data_699.end - _scanner_data_699.start | 0) >>> 0) {
      $panic("lexscan: cursor is out of range");
    }
    let _cursor_696 = _scanner_data_start_700 + _scan_cursor_711 | 0;
    const _input_end_698 = _scanner_data_start_700 + (_scanner_data_699.end - _scanner_data_699.start | 0) | 0;
    const _start_697 = _cursor_696;
    let _accept_state_701 = -1;
    let _match_end_702 = -1;
    let _labelled_block_result;
    _L$2: {
      let _labelled_block_result$2;
      _L$3: {
        let _labelled_block_result$3;
        _L$4: {
          if (_cursor_696 < _input_end_698) {
            let _labelled_block_result$4;
            _L$5: {
              const _next_char_709 = _M0MPC16string10StringView4data(_scanner_data_699).charCodeAt(_cursor_696);
              _cursor_696 = _cursor_696 + 1 | 0;
              if (_next_char_709 < 33) {
                if (_next_char_709 < 13) {
                  if (_next_char_709 >= 9 && _next_char_709 <= 10) {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  } else {
                    _labelled_block_result = undefined;
                    break _L$2;
                  }
                } else {
                  if (_next_char_709 > 13) {
                    if (_next_char_709 < 32) {
                      _labelled_block_result = undefined;
                      break _L$2;
                    } else {
                      _labelled_block_result$4 = undefined;
                      break _L$5;
                    }
                  } else {
                    _labelled_block_result$4 = undefined;
                    break _L$5;
                  }
                }
              } else {
                if (_next_char_709 > 43) {
                  if (_next_char_709 < 126) {
                    if (_next_char_709 < 45) {
                      _labelled_block_result$2 = undefined;
                      break _L$3;
                    } else {
                      if (_next_char_709 > 124) {
                        _labelled_block_result$3 = undefined;
                        break _L$4;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    }
                  } else {
                    if (_next_char_709 > 56319) {
                      if (_next_char_709 < 57344) {
                        _accept_state_701 = 0;
                        _match_end_702 = _cursor_696;
                        _labelled_block_result = undefined;
                        break _L$2;
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    } else {
                      _labelled_block_result = undefined;
                      break _L$2;
                    }
                  }
                } else {
                  _labelled_block_result = undefined;
                  break _L$2;
                }
              }
            }
            while (true) {
              if (_cursor_696 < _input_end_698) {
                let _labelled_block_result$5;
                _L$6: {
                  const _next_char_707 = _M0MPC16string10StringView4data(_scanner_data_699).charCodeAt(_cursor_696);
                  _cursor_696 = _cursor_696 + 1 | 0;
                  if (_next_char_707 < 32) {
                    if (_next_char_707 < 11) {
                      if (_next_char_707 < 9) {
                        _labelled_block_result = undefined;
                        break _L$2;
                      } else {
                        _labelled_block_result$5 = undefined;
                        break _L$6;
                      }
                    } else {
                      if (_next_char_707 > 12) {
                        if (_next_char_707 < 14) {
                          _labelled_block_result$5 = undefined;
                          break _L$6;
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      } else {
                        _labelled_block_result = undefined;
                        break _L$2;
                      }
                    }
                  } else {
                    if (_next_char_707 > 32) {
                      if (_next_char_707 < 45) {
                        if (_next_char_707 < 44) {
                          _labelled_block_result = undefined;
                          break _L$2;
                        } else {
                          _labelled_block_result$2 = undefined;
                          break _L$3;
                        }
                      } else {
                        if (_next_char_707 > 124) {
                          if (_next_char_707 < 126) {
                            _labelled_block_result$3 = undefined;
                            break _L$4;
                          } else {
                            _labelled_block_result = undefined;
                            break _L$2;
                          }
                        } else {
                          _labelled_block_result = undefined;
                          break _L$2;
                        }
                      }
                    } else {
                      _labelled_block_result$5 = undefined;
                      break _L$6;
                    }
                  }
                }
                continue;
              } else {
                _labelled_block_result = undefined;
                break _L$2;
              }
            }
          } else {
            _labelled_block_result = undefined;
            break _L$2;
          }
        }
        _accept_state_701 = 1;
        _match_end_702 = _cursor_696;
        _labelled_block_result = undefined;
        break _L$2;
      }
      _accept_state_701 = 2;
      _match_end_702 = _cursor_696;
      _labelled_block_result = undefined;
      break _L$2;
    }
    const _bind$5 = _accept_state_701;
    switch (_bind$5) {
      case 2: {
        _M0IPC14json12ParseContextPC16lexbuf9Scannable17set__scan__cursor(ctx, _match_end_702 - _scanner_data_start_700 | 0);
        continue _L;
      }
      case 1: {
        _M0IPC14json12ParseContextPC16lexbuf9Scannable17set__scan__cursor(ctx, _match_end_702 - _scanner_data_start_700 | 0);
        _tmp = _M0MPC14json4Json6object(map);
        break _L;
      }
      case 0: {
        $panic("lexscan: cursor is inside a surrogate pair");
        break;
      }
      default: {
        _M0IPC14json12ParseContextPC16lexbuf9Scannable17set__scan__cursor(ctx, _start_697 - _scanner_data_start_700 | 0);
        const _bind$6 = _M0MPC14json12ParseContext17unexpected__tokenGuE(ctx);
        if (_bind$6.$tag === 1) {
          const _ok = _bind$6;
          _ok._0;
        } else {
          return _bind$6;
        }
      }
    }
    continue;
  }
  return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(_tmp);
}
function _M0FPC14json13parse_2einner(input, max_nesting_depth, reject_duplicate_keys, preserve_number_repr) {
  const ctx = _M0MPC14json12ParseContext12make_2einner(input, reject_duplicate_keys, preserve_number_repr);
  const _bind = _M0MPC14json12ParseContext10lex__value(ctx);
  let _bind$2;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _bind$2 = _ok._0;
  } else {
    return _bind;
  }
  let val;
  if (_bind$2 === undefined) {
    const _bind$3 = _M0MPC14json12ParseContext16parse__container(ctx, max_nesting_depth);
    if (_bind$3.$tag === 1) {
      const _ok = _bind$3;
      val = _ok._0;
    } else {
      return _bind$3;
    }
  } else {
    const _Some = _bind$2;
    val = _Some;
  }
  _M0MPC14json12ParseContext21lex__skip__whitespace(ctx);
  return ctx.offset >= ctx.end_offset ? new _M0DTPC16result6ResultGRPC14json4JsonRPC14json10ParseErrorE2Ok(val) : _M0MPC14json12ParseContext21invalid__char_2einnerGsE(ctx, 0);
}
function _M0FPC14json19needs__escape__unit(code, escape_slash) {
  return code === 34 || (code === 92 || (code < 32 || escape_slash && code === 47));
}
function _M0FPC14json21first__escape__scalar(str, escape_slash, start, end) {
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < end) {
      if (_M0FPC14json19needs__escape__unit(str.charCodeAt(i), escape_slash)) {
        return i;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return end;
}
function _M0FPC14json13first__escape(str, escape_slash) {
  return _M0FPC14json21first__escape__scalar(str, escape_slash, 0, str.length);
}
function _M0FPC14json13write__escape(buf, code) {
  switch (code) {
    case 34: {
      _M0IPB13StringBuilderPB6Logger13write__string(buf, "\\\"");
      return;
    }
    case 92: {
      _M0IPB13StringBuilderPB6Logger13write__string(buf, "\\\\");
      return;
    }
    case 47: {
      _M0IPB13StringBuilderPB6Logger13write__string(buf, "\\/");
      return;
    }
    case 10: {
      _M0IPB13StringBuilderPB6Logger13write__string(buf, "\\n");
      return;
    }
    case 13: {
      _M0IPB13StringBuilderPB6Logger13write__string(buf, "\\r");
      return;
    }
    case 8: {
      _M0IPB13StringBuilderPB6Logger13write__string(buf, "\\b");
      return;
    }
    case 9: {
      _M0IPB13StringBuilderPB6Logger13write__string(buf, "\\t");
      return;
    }
    case 12: {
      _M0IPB13StringBuilderPB6Logger13write__string(buf, "\\f");
      return;
    }
    default: {
      _M0IPB13StringBuilderPB6Logger13write__string(buf, "\\u00");
      _M0MPB13StringBuilder13write__objectGsE(buf, _M0MPC14byte4Byte7to__hex(code & 255));
      return;
    }
  }
}
function _M0FPC14json14write__escaped(buf, str, escape_slash) {
  const first = _M0FPC14json13first__escape(str, escape_slash);
  if (first === str.length) {
    _M0IPB13StringBuilderPB6Logger13write__string(buf, str);
    return undefined;
  }
  let run_start = 0;
  const _bind = str.length;
  let _tmp = first;
  while (true) {
    const i = _tmp;
    if (i < _bind) {
      const code = str.charCodeAt(i);
      if (_M0FPC14json19needs__escape__unit(code, escape_slash)) {
        const _bind$2 = run_start;
        const _bind$3 = str.length;
        const _bind$4 = _M0MPC16string6String28unsafe__exact__start__offset(str, 0, _bind$3, _bind$2);
        const _bind$5 = _M0MPC16string6String26unsafe__exact__end__offset(str, 0, _bind$4, _bind$3, i);
        _M0IPB13StringBuilderPB6Logger11write__view(buf, new _M0TPC16string10StringView(str, _bind$4, _bind$5));
        _M0FPC14json13write__escape(buf, code);
        run_start = i + 1 | 0;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$2 = run_start;
  const _bind$3 = str.length;
  const _bind$4 = _M0MPC16string6String28unsafe__exact__start__offset(str, 0, _bind$3, _bind$2);
  _M0IPB13StringBuilderPB6Logger11write__view(buf, new _M0TPC16string10StringView(str, _bind$4, _bind$3));
}
function _M0FPC14json13write__indent(buf, cache, level, indent) {
  while (true) {
    if (cache.len <= level) {
      if (cache.len >= 1) {
        const _bind = cache.len - 1 | 0;
        const _last = cache.buf[_bind];
        _M0MPC15array5Array4pushGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(cache, `${_last}${_M0MPC16string6String6repeat(" ", indent)}`);
      } else {
        _M0MPC15array5Array4pushGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(cache, "\n");
      }
      continue;
    } else {
      break;
    }
  }
  if (level < 0 || level >= cache.len) {
    $panic();
  }
  _M0IPB13StringBuilderPB6Logger13write__string(buf, cache.buf[level]);
}
function _M0MPC14json4Json17stringify_2einner(self, escape_slash, indent, replacer) {
  const buf = _M0MPB13StringBuilder21StringBuilder_2einner(0);
  const indent_cache = new _M0TPB5ArrayGsE([], 0);
  const stack = new _M0TPB5ArrayGRPC14json10WriteFrameE([], 0);
  let depth = 0;
  let _tmp = self;
  _L: while (true) {
    const x = _tmp;
    if (x === undefined) {
      if (stack.len === 0) {
        break;
      } else {
        const _bind = stack.len - 1 | 0;
        const _x = stack.buf[_bind];
        if (_x.$tag === 0) {
          const _Array = _x;
          const _arr = _Array._0;
          const _i = _Array._1;
          if (_i < _arr.len) {
            if (_i < 0 || _i >= _arr.len) {
              $panic();
            }
            const element = _arr.buf[_i];
            _Array._1 = _i + 1 | 0;
            if (_i > 0) {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
              if (indent > 0) {
                _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
              }
            }
            _tmp = element;
            continue;
          } else {
            depth = depth - 1 | 0;
            _M0MPC15array5Array3popGRPC14json10WriteFrameE(stack);
            if (indent > 0) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 93);
            _tmp = undefined;
            continue;
          }
        } else {
          const _Object = _x;
          const _iterator = _Object._0;
          const _first = _Object._1;
          const _bind$2 = _M0MPB4Iter4nextGUsRP221microscope0332_2dstar10metascreen5ScopeEE(_iterator);
          if (_bind$2 === undefined) {
            depth = depth - 1 | 0;
            _M0MPC15array5Array3popGRPC14json10WriteFrameE(stack);
            if (indent > 0 && !_first) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 125);
            _tmp = undefined;
            continue;
          } else {
            const _Some = _bind$2;
            const _x$2 = _Some;
            const _k = _x$2._0;
            const _v = _x$2._1;
            let v2 = _v;
            if (replacer === undefined) {
            } else {
              const _Some$2 = replacer;
              const _replacer = _Some$2;
              const _func = _replacer.f;
              const _bind$3 = _func(_k, _v);
              if (_bind$3 === undefined) {
                _tmp = undefined;
                continue;
              } else {
                const _Some$3 = _bind$3;
                const _v$2 = _Some$3;
                v2 = _v$2;
              }
            }
            if (!_first) {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 44);
            }
            if (indent > 0) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
            _M0FPC14json14write__escaped(buf, _k, escape_slash);
            _M0IPB13StringBuilderPB6Logger13write__string(buf, "\":");
            if (indent > 0) {
              _M0IPB13StringBuilderPB6Logger11write__char(buf, 32);
            }
            _Object._1 = false;
            _tmp = v2;
            continue;
          }
        }
      }
    } else {
      const _Some = x;
      const _value = _Some;
      switch (_value.$tag) {
        case 6: {
          const _Object = _value;
          const _members = _Object._0;
          if (_M0MPB3Map9is__emptyGsRPC14json4JsonE(_members)) {
            _M0IPB13StringBuilderPB6Logger13write__string(buf, "{}");
          } else {
            depth = depth + 1 | 0;
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 123);
            _M0MPC15array5Array4pushGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(stack, new _M0DTPC14json10WriteFrame6Object(_M0MPB3Map4iterGssE(_members), true));
          }
          break;
        }
        case 5: {
          const _Array = _value;
          const _arr = _Array._0;
          if (_M0MPC15array5Array9is__emptyGUisEE(_arr)) {
            _M0IPB13StringBuilderPB6Logger13write__string(buf, "[]");
          } else {
            depth = depth + 1 | 0;
            _M0IPB13StringBuilderPB6Logger11write__char(buf, 91);
            if (indent > 0) {
              _M0FPC14json13write__indent(buf, indent_cache, depth, indent);
            }
            _M0MPC15array5Array4pushGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(stack, new _M0DTPC14json10WriteFrame5Array(_arr, 0));
          }
          break;
        }
        case 4: {
          const _String = _value;
          const _s = _String._0;
          _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
          _M0FPC14json14write__escaped(buf, _s, escape_slash);
          _M0IPB13StringBuilderPB6Logger11write__char(buf, 34);
          break;
        }
        case 3: {
          const _Number = _value;
          const _n = _Number._0;
          const _repr = _Number._1;
          if (_repr === undefined) {
            if (!_M0MPC16double6Double10is__finite(_n)) {
              _tmp = _M0MPC14json4Json4JsonGdE(_n);
              continue _L;
            } else {
              _M0MPB13StringBuilder13write__objectGdE(buf, _n);
            }
          } else {
            const _Some$2 = _repr;
            const _r = _Some$2;
            _M0IPB13StringBuilderPB6Logger13write__string(buf, _r);
          }
          break;
        }
        case 1: {
          _M0IPB13StringBuilderPB6Logger13write__string(buf, "true");
          break;
        }
        case 2: {
          _M0IPB13StringBuilderPB6Logger13write__string(buf, "false");
          break;
        }
        default: {
          _M0IPB13StringBuilderPB6Logger13write__string(buf, "null");
        }
      }
      _tmp = undefined;
      continue;
    }
  }
  return _M0MPB13StringBuilder10to__string(buf);
}
function _M0MPC14json13DecodeContext8add__key(self, key) {
  return new _M0DTPC14json13DecodeContext3Key(self, key);
}
function _M0IPC14json12ParseContextPC16lexbuf9Scannable11scan__input(self) {
  return self.input;
}
function _M0IPC14json12ParseContextPC16lexbuf9Scannable12scan__cursor(self) {
  return self.offset;
}
function _M0IPC14json12ParseContextPC16lexbuf9Scannable17set__scan__cursor(self, cursor) {
  self.offset = cursor;
}
function _M0FPC14json18from__json_2einnerGRP221microscope0332_2dstar10metascreen13WorkloadInputE(json, path) {
  return _M0IP221microscope0332_2dstar10metascreen13WorkloadInputPC14json8FromJson10from__json(json, path);
}
function _M0FPC14json18from__json_2einnerGRP221microscope0332_2dstar10metascreen17EvaluationRequestE(json, path) {
  return _M0IP221microscope0332_2dstar10metascreen17EvaluationRequestPC14json8FromJson10from__json(json, path);
}
function _M0FPC14json18from__json_2einnerGsE(json, path) {
  return _M0IPC16string6StringPC14json8FromJson10from__json(json, path);
}
function _M0FPC14json18from__json_2einnerGRP221microscope0332_2dstar10metascreen14CompileRequestE(json, path) {
  return _M0IP221microscope0332_2dstar10metascreen14CompileRequestPC14json8FromJson10from__json(json, path);
}
function _M0FPC14json18from__json_2einnerGbE(json, path) {
  return _M0IPC14bool4BoolPC14json8FromJson10from__json(json, path);
}
function _M0FPC14json18from__json_2einnerGRPB5ArrayGRPB5ArrayGRPB5ArrayGiEEEE(json, path) {
  return _M0IPC15array5ArrayPC14json8FromJson10from__jsonGRPB5ArrayGRPB5ArrayGiEEE(json, path);
}
function _M0FPC14json10from__jsonGRP221microscope0332_2dstar10metascreen13WorkloadInputE(json, path$46$opt) {
  let path;
  if (path$46$opt === undefined) {
    path = _M0DTPC14json13DecodeContext4Root__;
  } else {
    const _Some = path$46$opt;
    path = _Some;
  }
  return _M0FPC14json18from__json_2einnerGRP221microscope0332_2dstar10metascreen13WorkloadInputE(json, path);
}
function _M0FPC14json10from__jsonGRP221microscope0332_2dstar10metascreen17EvaluationRequestE(json, path$46$opt) {
  let path;
  if (path$46$opt === undefined) {
    path = _M0DTPC14json13DecodeContext4Root__;
  } else {
    const _Some = path$46$opt;
    path = _Some;
  }
  return _M0FPC14json18from__json_2einnerGRP221microscope0332_2dstar10metascreen17EvaluationRequestE(json, path);
}
function _M0FPC14json10from__jsonGsE(json, path$46$opt) {
  let path;
  if (path$46$opt === undefined) {
    path = _M0DTPC14json13DecodeContext4Root__;
  } else {
    const _Some = path$46$opt;
    path = _Some;
  }
  return _M0FPC14json18from__json_2einnerGsE(json, path);
}
function _M0FPC14json10from__jsonGRP221microscope0332_2dstar10metascreen14CompileRequestE(json, path$46$opt) {
  let path;
  if (path$46$opt === undefined) {
    path = _M0DTPC14json13DecodeContext4Root__;
  } else {
    const _Some = path$46$opt;
    path = _Some;
  }
  return _M0FPC14json18from__json_2einnerGRP221microscope0332_2dstar10metascreen14CompileRequestE(json, path);
}
function _M0FPC14json10from__jsonGbE(json, path$46$opt) {
  let path;
  if (path$46$opt === undefined) {
    path = _M0DTPC14json13DecodeContext4Root__;
  } else {
    const _Some = path$46$opt;
    path = _Some;
  }
  return _M0FPC14json18from__json_2einnerGbE(json, path);
}
function _M0FPC14json10from__jsonGRPB5ArrayGRPB5ArrayGRPB5ArrayGiEEEE(json, path$46$opt) {
  let path;
  if (path$46$opt === undefined) {
    path = _M0DTPC14json13DecodeContext4Root__;
  } else {
    const _Some = path$46$opt;
    path = _Some;
  }
  return _M0FPC14json18from__json_2einnerGRPB5ArrayGRPB5ArrayGRPB5ArrayGiEEEE(json, path);
}
function _M0IPC14bool4BoolPC14json8FromJson10from__json(json, path) {
  switch (json.$tag) {
    case 1: {
      return new _M0DTPC16result6ResultGbRPC14json15JsonDecodeErrorE2Ok(true);
    }
    case 2: {
      return new _M0DTPC16result6ResultGbRPC14json15JsonDecodeErrorE2Ok(false);
    }
    default: {
      return _M0FPC14json13decode__errorGbE(path, "Bool::from_json: expected boolean");
    }
  }
}
function _M0IPC13int3IntPC14json8FromJson10from__json(json, path) {
  _L: {
    if (json.$tag === 3) {
      const _Number = json;
      const _n = _Number._0;
      if (_n !== _M0FPC16double8infinity) {
        if (_n !== _M0FPC16double13neg__infinity) {
          if (_n === _M0MPC16double6Double5floor(_n)) {
            if (_n > 2147483647 || _n < -2147483648) {
              const _bind = _M0FPC14json13decode__errorGuE(path, "Int::from_json: overflow");
              if (_bind.$tag === 1) {
                const _ok = _bind;
                _ok._0;
              } else {
                return _bind;
              }
            }
            return new _M0DTPC16result6ResultGiRPC14json15JsonDecodeErrorE2Ok(_M0MPC16double6Double7to__int(_n));
          } else {
            return _M0FPC14json13decode__errorGiE(path, "Int::from_json: expected integer");
          }
        } else {
          break _L;
        }
      } else {
        break _L;
      }
    } else {
      break _L;
    }
  }
  return _M0FPC14json13decode__errorGiE(path, "Int::from_json: expected number");
}
function _M0IPC16string6StringPC14json8FromJson10from__json(json, path) {
  if (json.$tag === 4) {
    const _String = json;
    const _a = _String._0;
    return new _M0DTPC16result6ResultGsRPC14json15JsonDecodeErrorE2Ok(_a);
  } else {
    return _M0FPC14json13decode__errorGRPB3MapGsRP221microscope0332_2dstar10metascreen5ScopeEE(path, "String::from_json: expected string");
  }
}
function _M0FPC14json16decode__elementsGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(a, path) {
  const _bind = new _M0DTPC14json13DecodeContext5Index(path, 0);
  if (_bind.$tag === 2) {
    const _Index = _bind;
    const res = _M0MPC15array5Array13Array_2einnerGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(a.len);
    const _bind$2 = a.len;
    const _bind$3 = a.buf;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < _bind$2) {
        const x = _bind$3[i];
        _Index._1 = i;
        const _bind$4 = _M0IP221microscope0332_2dstar10metascreen12EvidenceSpanPC14json8FromJson10from__json(x, _Index);
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          return _bind$4;
        }
        _M0MPC15array5Array4pushGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(res, _tmp$2);
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPC16result6ResultGRPB5ArrayGRP221microscope0332_2dstar10metascreen12EvidenceSpanERPC14json15JsonDecodeErrorE2Ok(res);
  } else {
    return new _M0DTPC16result6ResultGRPB5ArrayGRP221microscope0332_2dstar10metascreen12EvidenceSpanERPC14json15JsonDecodeErrorE2Ok($panic());
  }
}
function _M0FPC14json16decode__elementsGRP221microscope0332_2dstar10metascreen3TagE(a, path) {
  const _bind = new _M0DTPC14json13DecodeContext5Index(path, 0);
  if (_bind.$tag === 2) {
    const _Index = _bind;
    const res = _M0MPC15array5Array13Array_2einnerGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(a.len);
    const _bind$2 = a.len;
    const _bind$3 = a.buf;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < _bind$2) {
        const x = _bind$3[i];
        _Index._1 = i;
        const _bind$4 = _M0IP221microscope0332_2dstar10metascreen3TagPC14json8FromJson10from__json(x, _Index);
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          return _bind$4;
        }
        _M0MPC15array5Array4pushGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(res, _tmp$2);
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPC16result6ResultGRPB5ArrayGRP221microscope0332_2dstar10metascreen3TagERPC14json15JsonDecodeErrorE2Ok(res);
  } else {
    return new _M0DTPC16result6ResultGRPB5ArrayGRP221microscope0332_2dstar10metascreen3TagERPC14json15JsonDecodeErrorE2Ok($panic());
  }
}
function _M0FPC14json16decode__elementsGiE(a, path) {
  const _bind = new _M0DTPC14json13DecodeContext5Index(path, 0);
  if (_bind.$tag === 2) {
    const _Index = _bind;
    const res = _M0MPC15array5Array13Array_2einnerGiE(a.len);
    const _bind$2 = a.len;
    const _bind$3 = a.buf;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < _bind$2) {
        const x = _bind$3[i];
        _Index._1 = i;
        const _bind$4 = _M0IPC13int3IntPC14json8FromJson10from__json(x, _Index);
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          return _bind$4;
        }
        _M0MPC15array5Array4pushGiE(res, _tmp$2);
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPC16result6ResultGRPB5ArrayGiERPC14json15JsonDecodeErrorE2Ok(res);
  } else {
    return new _M0DTPC16result6ResultGRPB5ArrayGiERPC14json15JsonDecodeErrorE2Ok($panic());
  }
}
function _M0FPC14json16decode__elementsGRPC14json4JsonE(a, path) {
  const _bind = new _M0DTPC14json13DecodeContext5Index(path, 0);
  if (_bind.$tag === 2) {
    const _Index = _bind;
    const res = _M0MPC15array5Array13Array_2einnerGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(a.len);
    const _bind$2 = a.len;
    const _bind$3 = a.buf;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < _bind$2) {
        const x = _bind$3[i];
        _Index._1 = i;
        const _bind$4 = _M0IPC14json4JsonPC14json8FromJson10from__json(x, _Index);
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          return _bind$4;
        }
        _M0MPC15array5Array4pushGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(res, _tmp$2);
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPC16result6ResultGRPB5ArrayGRPC14json4JsonERPC14json15JsonDecodeErrorE2Ok(res);
  } else {
    return new _M0DTPC16result6ResultGRPB5ArrayGRPC14json4JsonERPC14json15JsonDecodeErrorE2Ok($panic());
  }
}
function _M0FPC14json16decode__elementsGsE(a, path) {
  const _bind = new _M0DTPC14json13DecodeContext5Index(path, 0);
  if (_bind.$tag === 2) {
    const _Index = _bind;
    const res = _M0MPC15array5Array13Array_2einnerGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(a.len);
    const _bind$2 = a.len;
    const _bind$3 = a.buf;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < _bind$2) {
        const x = _bind$3[i];
        _Index._1 = i;
        const _bind$4 = _M0IPC16string6StringPC14json8FromJson10from__json(x, _Index);
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          return _bind$4;
        }
        _M0MPC15array5Array4pushGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(res, _tmp$2);
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPC16result6ResultGRPB5ArrayGsERPC14json15JsonDecodeErrorE2Ok(res);
  } else {
    return new _M0DTPC16result6ResultGRPB5ArrayGsERPC14json15JsonDecodeErrorE2Ok($panic());
  }
}
function _M0FPC14json16decode__elementsGRPB5ArrayGRPB5ArrayGiEEE(a, path) {
  const _bind = new _M0DTPC14json13DecodeContext5Index(path, 0);
  if (_bind.$tag === 2) {
    const _Index = _bind;
    const res = _M0MPC15array5Array13Array_2einnerGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(a.len);
    const _bind$2 = a.len;
    const _bind$3 = a.buf;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < _bind$2) {
        const x = _bind$3[i];
        _Index._1 = i;
        const _bind$4 = _M0IPC15array5ArrayPC14json8FromJson10from__jsonGRPB5ArrayGiEE(x, _Index);
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          return _bind$4;
        }
        _M0MPC15array5Array4pushGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(res, _tmp$2);
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPC16result6ResultGRPB5ArrayGRPB5ArrayGRPB5ArrayGiEEERPC14json15JsonDecodeErrorE2Ok(res);
  } else {
    return new _M0DTPC16result6ResultGRPB5ArrayGRPB5ArrayGRPB5ArrayGiEEERPC14json15JsonDecodeErrorE2Ok($panic());
  }
}
function _M0FPC14json16decode__elementsGRP221microscope0332_2dstar10metascreen8WireFactE(a, path) {
  const _bind = new _M0DTPC14json13DecodeContext5Index(path, 0);
  if (_bind.$tag === 2) {
    const _Index = _bind;
    const res = _M0MPC15array5Array13Array_2einnerGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(a.len);
    const _bind$2 = a.len;
    const _bind$3 = a.buf;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < _bind$2) {
        const x = _bind$3[i];
        _Index._1 = i;
        const _bind$4 = _M0IP221microscope0332_2dstar10metascreen8WireFactPC14json8FromJson10from__json(x, _Index);
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          return _bind$4;
        }
        _M0MPC15array5Array4pushGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(res, _tmp$2);
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPC16result6ResultGRPB5ArrayGRP221microscope0332_2dstar10metascreen8WireFactERPC14json15JsonDecodeErrorE2Ok(res);
  } else {
    return new _M0DTPC16result6ResultGRPB5ArrayGRP221microscope0332_2dstar10metascreen8WireFactERPC14json15JsonDecodeErrorE2Ok($panic());
  }
}
function _M0FPC14json16decode__elementsGRPB5ArrayGiEE(a, path) {
  const _bind = new _M0DTPC14json13DecodeContext5Index(path, 0);
  if (_bind.$tag === 2) {
    const _Index = _bind;
    const res = _M0MPC15array5Array13Array_2einnerGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(a.len);
    const _bind$2 = a.len;
    const _bind$3 = a.buf;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < _bind$2) {
        const x = _bind$3[i];
        _Index._1 = i;
        const _bind$4 = _M0IPC15array5ArrayPC14json8FromJson10from__jsonGiE(x, _Index);
        let _tmp$2;
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _tmp$2 = _ok._0;
        } else {
          return _bind$4;
        }
        _M0MPC15array5Array4pushGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(res, _tmp$2);
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPC16result6ResultGRPB5ArrayGRPB5ArrayGiEERPC14json15JsonDecodeErrorE2Ok(res);
  } else {
    return new _M0DTPC16result6ResultGRPB5ArrayGRPB5ArrayGiEERPC14json15JsonDecodeErrorE2Ok($panic());
  }
}
function _M0IPC15array5ArrayPC14json8FromJson10from__jsonGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(json, path) {
  if (json.$tag === 5) {
    const _Array = json;
    const _a = _Array._0;
    return _M0FPC14json16decode__elementsGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(_a, path);
  } else {
    return _M0FPC14json13decode__errorGRPB3MapGsRP221microscope0332_2dstar10metascreen5ScopeEE(path, "Array::from_json: expected array");
  }
}
function _M0IPC15array5ArrayPC14json8FromJson10from__jsonGRP221microscope0332_2dstar10metascreen3TagE(json, path) {
  if (json.$tag === 5) {
    const _Array = json;
    const _a = _Array._0;
    return _M0FPC14json16decode__elementsGRP221microscope0332_2dstar10metascreen3TagE(_a, path);
  } else {
    return _M0FPC14json13decode__errorGRPB3MapGsRP221microscope0332_2dstar10metascreen5ScopeEE(path, "Array::from_json: expected array");
  }
}
function _M0IPC15array5ArrayPC14json8FromJson10from__jsonGiE(json, path) {
  if (json.$tag === 5) {
    const _Array = json;
    const _a = _Array._0;
    return _M0FPC14json16decode__elementsGiE(_a, path);
  } else {
    return _M0FPC14json13decode__errorGRPB3MapGsRP221microscope0332_2dstar10metascreen5ScopeEE(path, "Array::from_json: expected array");
  }
}
function _M0IPC15array5ArrayPC14json8FromJson10from__jsonGRPC14json4JsonE(json, path) {
  if (json.$tag === 5) {
    const _Array = json;
    const _a = _Array._0;
    return _M0FPC14json16decode__elementsGRPC14json4JsonE(_a, path);
  } else {
    return _M0FPC14json13decode__errorGRPB3MapGsRP221microscope0332_2dstar10metascreen5ScopeEE(path, "Array::from_json: expected array");
  }
}
function _M0IPC15array5ArrayPC14json8FromJson10from__jsonGsE(json, path) {
  if (json.$tag === 5) {
    const _Array = json;
    const _a = _Array._0;
    return _M0FPC14json16decode__elementsGsE(_a, path);
  } else {
    return _M0FPC14json13decode__errorGRPB3MapGsRP221microscope0332_2dstar10metascreen5ScopeEE(path, "Array::from_json: expected array");
  }
}
function _M0IPC15array5ArrayPC14json8FromJson10from__jsonGRPB5ArrayGRPB5ArrayGiEEE(json, path) {
  if (json.$tag === 5) {
    const _Array = json;
    const _a = _Array._0;
    return _M0FPC14json16decode__elementsGRPB5ArrayGRPB5ArrayGiEEE(_a, path);
  } else {
    return _M0FPC14json13decode__errorGRPB3MapGsRP221microscope0332_2dstar10metascreen5ScopeEE(path, "Array::from_json: expected array");
  }
}
function _M0IPC15array5ArrayPC14json8FromJson10from__jsonGRP221microscope0332_2dstar10metascreen8WireFactE(json, path) {
  if (json.$tag === 5) {
    const _Array = json;
    const _a = _Array._0;
    return _M0FPC14json16decode__elementsGRP221microscope0332_2dstar10metascreen8WireFactE(_a, path);
  } else {
    return _M0FPC14json13decode__errorGRPB3MapGsRP221microscope0332_2dstar10metascreen5ScopeEE(path, "Array::from_json: expected array");
  }
}
function _M0IPC15array5ArrayPC14json8FromJson10from__jsonGRPB5ArrayGiEE(json, path) {
  if (json.$tag === 5) {
    const _Array = json;
    const _a = _Array._0;
    return _M0FPC14json16decode__elementsGRPB5ArrayGiEE(_a, path);
  } else {
    return _M0FPC14json13decode__errorGRPB3MapGsRP221microscope0332_2dstar10metascreen5ScopeEE(path, "Array::from_json: expected array");
  }
}
function _M0IPB3MapPC14json8FromJson10from__jsonGRP221microscope0332_2dstar10metascreen5ScopeE(json, path) {
  if (json.$tag === 6) {
    const _Object = json;
    const _obj = _Object._0;
    const _bind = [];
    const res = _M0MPB3Map3MapGsRP221microscope0332_2dstar10metascreen5ScopeE(new _M0TPB9ArrayViewGUsRP221microscope0332_2dstar10metascreen5ScopeEE(_bind, 0, 0), _M0MPB3Map6lengthGssE(_obj));
    const _bind$2 = new _M0DTPC14json13DecodeContext3Key(path, "");
    if (_bind$2.$tag === 1) {
      const _Key = _bind$2;
      const _it = _M0MPB3Map5iter2GsRPC14json4JsonE(_obj);
      while (true) {
        const _bind$3 = _M0MPB5Iter24nextGsRPC14json4JsonE(_it);
        if (_bind$3 === undefined) {
          break;
        } else {
          const _Some = _bind$3;
          const _x = _Some;
          const _k = _x._0;
          const _v = _x._1;
          _Key._1 = _k;
          const _bind$4 = _M0IP221microscope0332_2dstar10metascreen5ScopePC14json8FromJson10from__json(_v, _Key);
          let _tmp;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp = _ok._0;
          } else {
            return _bind$4;
          }
          _M0MPB3Map3setGsRP221microscope0332_2dstar10metascreen5ScopeE(res, _k, _tmp);
          continue;
        }
      }
      return new _M0DTPC16result6ResultGRPB3MapGsRP221microscope0332_2dstar10metascreen5ScopeERPC14json15JsonDecodeErrorE2Ok(res);
    } else {
      return new _M0DTPC16result6ResultGRPB3MapGsRP221microscope0332_2dstar10metascreen5ScopeERPC14json15JsonDecodeErrorE2Ok($panic());
    }
  } else {
    return _M0FPC14json13decode__errorGRPB3MapGsRP221microscope0332_2dstar10metascreen5ScopeEE(path, "Map::from_json: expected object");
  }
}
function _M0IPB3MapPC14json8FromJson10from__jsonGsE(json, path) {
  if (json.$tag === 6) {
    const _Object = json;
    const _obj = _Object._0;
    const _bind = [];
    const res = _M0MPB3Map3MapGssE(new _M0TPB9ArrayViewGUssEE(_bind, 0, 0), _M0MPB3Map6lengthGssE(_obj));
    const _bind$2 = new _M0DTPC14json13DecodeContext3Key(path, "");
    if (_bind$2.$tag === 1) {
      const _Key = _bind$2;
      const _it = _M0MPB3Map5iter2GsRPC14json4JsonE(_obj);
      while (true) {
        const _bind$3 = _M0MPB5Iter24nextGsRPC14json4JsonE(_it);
        if (_bind$3 === undefined) {
          break;
        } else {
          const _Some = _bind$3;
          const _x = _Some;
          const _k = _x._0;
          const _v = _x._1;
          _Key._1 = _k;
          const _bind$4 = _M0IPC16string6StringPC14json8FromJson10from__json(_v, _Key);
          let _tmp;
          if (_bind$4.$tag === 1) {
            const _ok = _bind$4;
            _tmp = _ok._0;
          } else {
            return _bind$4;
          }
          _M0MPB3Map3setGssE(res, _k, _tmp);
          continue;
        }
      }
      return new _M0DTPC16result6ResultGRPB3MapGssERPC14json15JsonDecodeErrorE2Ok(res);
    } else {
      return new _M0DTPC16result6ResultGRPB3MapGssERPC14json15JsonDecodeErrorE2Ok($panic());
    }
  } else {
    return _M0FPC14json13decode__errorGRPB3MapGsRP221microscope0332_2dstar10metascreen5ScopeEE(path, "Map::from_json: expected object");
  }
}
function _M0IPC14json4JsonPC14json8FromJson10from__json(json, _path) {
  return new _M0DTPC16result6ResultGRPC14json4JsonRPC14json15JsonDecodeErrorE2Ok(json);
}
function _M0MPC13ref3Ref3RefGiE(x) {
  return new _M0TPC13ref3RefGiE(x);
}
function _M0IP221microscope0332_2dstar10metascreen11HybridInputPC14json8FromJson10from__json(_x_1165, _x_1166) {
  const _de_sources_1171 = new _M0TPB8MutLocalGORPB3MapGssEE(undefined);
  const _de_reviews_1170 = new _M0TPB8MutLocalGORPB5ArrayGsEE(undefined);
  const _de_recordId_1169 = new _M0TPB8MutLocalGOsE(undefined);
  const _de_initial_1168 = new _M0TPB8MutLocalGOObE(_M0DTPC16option6OptionGObE4None__);
  const _de_evidence_1167 = new _M0TPB8MutLocalGORPB5ArrayGRP221microscope0332_2dstar10metascreen12EvidenceSpanEE(undefined);
  let _map;
  _L: {
    if (_x_1165.$tag === 6) {
      const _Object = _x_1165;
      const __map = _Object._0;
      _map = __map;
      break _L;
    } else {
      return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen11HybridInputRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_1166, "Expected object to deserialize HybridInput"));
    }
  }
  let _v;
  _L$2: {
    _L$3: {
      const _bind = _M0MPB3Map3getGsRPC14json4JsonE(_map, "recordId");
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const __v = _Some;
        _v = __v;
        break _L$3;
      }
      break _L$2;
    }
    const _bind = _M0IPC16string6StringPC14json8FromJson10from__json(_v, _M0MPC14json13DecodeContext8add__key(_x_1166, "recordId"));
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    _de_recordId_1169.val = _tmp;
  }
  let _v$2;
  _L$3: {
    _L$4: {
      const _bind = _M0MPB3Map3getGsRPC14json4JsonE(_map, "sources");
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const __v = _Some;
        _v$2 = __v;
        break _L$4;
      }
      break _L$3;
    }
    const _bind = _M0IPB3MapPC14json8FromJson10from__jsonGsE(_v$2, _M0MPC14json13DecodeContext8add__key(_x_1166, "sources"));
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    _de_sources_1171.val = _tmp;
  }
  let _v$3;
  _L$4: {
    _L$5: {
      const _bind = _M0MPB3Map3getGsRPC14json4JsonE(_map, "evidence");
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const __v = _Some;
        _v$3 = __v;
        break _L$5;
      }
      break _L$4;
    }
    const _bind = _M0IPC15array5ArrayPC14json8FromJson10from__jsonGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(_v$3, _M0MPC14json13DecodeContext8add__key(_x_1166, "evidence"));
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    _de_evidence_1167.val = _tmp;
  }
  let _v$4;
  _L$5: {
    _L$6: {
      const _bind = _M0MPB3Map3getGsRPC14json4JsonE(_map, "reviews");
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const __v = _Some;
        _v$4 = __v;
        break _L$6;
      }
      break _L$5;
    }
    const _bind = _M0IPC15array5ArrayPC14json8FromJson10from__jsonGsE(_v$4, _M0MPC14json13DecodeContext8add__key(_x_1166, "reviews"));
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    _de_reviews_1170.val = _tmp;
  }
  let _v$5;
  _L$6: {
    _L$7: {
      const _bind = _M0MPB3Map3getGsRPC14json4JsonE(_map, "initial");
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const __v = _Some;
        _v$5 = __v;
        break _L$7;
      }
      break _L$6;
    }
    const _bind = _M0IPC14bool4BoolPC14json8FromJson10from__json(_v$5, _M0MPC14json13DecodeContext8add__key(_x_1166, "initial"));
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    _de_initial_1168.val = new _M0DTPC16option6OptionGObE4Some(_tmp);
  }
  let _de_sources_1171$2;
  const _bind = _de_sources_1171.val;
  if (_bind === undefined) {
    return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen11HybridInputRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_1166, "Missing field sources"));
  } else {
    const _Some = _bind;
    const _v$6 = _Some;
    _de_sources_1171$2 = _v$6;
  }
  let _de_reviews_1170$2;
  const _bind$2 = _de_reviews_1170.val;
  if (_bind$2 === undefined) {
    return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen11HybridInputRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_1166, "Missing field reviews"));
  } else {
    const _Some = _bind$2;
    const _v$6 = _Some;
    _de_reviews_1170$2 = _v$6;
  }
  let _de_recordId_1169$2;
  const _bind$3 = _de_recordId_1169.val;
  if (_bind$3 === undefined) {
    return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen11HybridInputRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_1166, "Missing field recordId"));
  } else {
    const _Some = _bind$3;
    const _v$6 = _Some;
    _de_recordId_1169$2 = _v$6;
  }
  let _de_initial_1168$2;
  const _bind$4 = _de_initial_1168.val;
  if (_bind$4.$tag === 1) {
    const _Some = _bind$4;
    const _v$6 = _Some._0;
    _de_initial_1168$2 = _v$6;
  } else {
    _de_initial_1168$2 = -1;
  }
  let _de_evidence_1167$2;
  const _bind$5 = _de_evidence_1167.val;
  if (_bind$5 === undefined) {
    return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen11HybridInputRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_1166, "Missing field evidence"));
  } else {
    const _Some = _bind$5;
    const _v$6 = _Some;
    _de_evidence_1167$2 = _v$6;
  }
  return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen11HybridInputRPC14json15JsonDecodeErrorE2Ok(new _M0TP221microscope0332_2dstar10metascreen11HybridInput(_de_recordId_1169$2, _de_sources_1171$2, _de_evidence_1167$2, _de_reviews_1170$2, _de_initial_1168$2));
}
function _M0IP221microscope0332_2dstar10metascreen13WorkloadInputPC14json8FromJson10from__json(_x_1140, _x_1141) {
  const _de_total_1145 = new _M0TPB8MutLocalGOiE(undefined);
  const _de_live_1144 = new _M0TPB8MutLocalGORP221microscope0332_2dstar10metascreen14DecisionCountsE(undefined);
  const _de_failed_1143 = new _M0TPB8MutLocalGOiE(undefined);
  const _de_decisions_1142 = new _M0TPB8MutLocalGORP221microscope0332_2dstar10metascreen14DecisionCountsE(undefined);
  let _map;
  _L: {
    if (_x_1140.$tag === 6) {
      const _Object = _x_1140;
      const __map = _Object._0;
      _map = __map;
      break _L;
    } else {
      return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen13WorkloadInputRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_1141, "Expected object to deserialize WorkloadInput"));
    }
  }
  let _v;
  _L$2: {
    _L$3: {
      const _bind = _M0MPB3Map3getGsRPC14json4JsonE(_map, "total");
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const __v = _Some;
        _v = __v;
        break _L$3;
      }
      break _L$2;
    }
    const _bind = _M0IPC13int3IntPC14json8FromJson10from__json(_v, _M0MPC14json13DecodeContext8add__key(_x_1141, "total"));
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    _de_total_1145.val = _tmp;
  }
  let _v$2;
  _L$3: {
    _L$4: {
      const _bind = _M0MPB3Map3getGsRPC14json4JsonE(_map, "failed");
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const __v = _Some;
        _v$2 = __v;
        break _L$4;
      }
      break _L$3;
    }
    const _bind = _M0IPC13int3IntPC14json8FromJson10from__json(_v$2, _M0MPC14json13DecodeContext8add__key(_x_1141, "failed"));
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    _de_failed_1143.val = _tmp;
  }
  let _v$3;
  _L$4: {
    _L$5: {
      const _bind = _M0MPB3Map3getGsRPC14json4JsonE(_map, "decisions");
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const __v = _Some;
        _v$3 = __v;
        break _L$5;
      }
      break _L$4;
    }
    const _bind = _M0IP221microscope0332_2dstar10metascreen14DecisionCountsPC14json8FromJson10from__json(_v$3, _M0MPC14json13DecodeContext8add__key(_x_1141, "decisions"));
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    _de_decisions_1142.val = _tmp;
  }
  let _v$4;
  _L$5: {
    _L$6: {
      const _bind = _M0MPB3Map3getGsRPC14json4JsonE(_map, "live");
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const __v = _Some;
        _v$4 = __v;
        break _L$6;
      }
      break _L$5;
    }
    const _bind = _M0IP221microscope0332_2dstar10metascreen14DecisionCountsPC14json8FromJson10from__json(_v$4, _M0MPC14json13DecodeContext8add__key(_x_1141, "live"));
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    _de_live_1144.val = _tmp;
  }
  let _de_total_1145$2;
  const _bind = _de_total_1145.val;
  if (_bind === undefined) {
    return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen13WorkloadInputRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_1141, "Missing field total"));
  } else {
    const _Some = _bind;
    const _v$5 = _Some;
    _de_total_1145$2 = _v$5;
  }
  let _de_live_1144$2;
  const _bind$2 = _de_live_1144.val;
  if (_bind$2 === undefined) {
    return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen13WorkloadInputRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_1141, "Missing field live"));
  } else {
    const _Some = _bind$2;
    const _v$5 = _Some;
    _de_live_1144$2 = _v$5;
  }
  let _de_failed_1143$2;
  const _bind$3 = _de_failed_1143.val;
  if (_bind$3 === undefined) {
    return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen13WorkloadInputRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_1141, "Missing field failed"));
  } else {
    const _Some = _bind$3;
    const _v$5 = _Some;
    _de_failed_1143$2 = _v$5;
  }
  let _de_decisions_1142$2;
  const _bind$4 = _de_decisions_1142.val;
  if (_bind$4 === undefined) {
    return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen13WorkloadInputRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_1141, "Missing field decisions"));
  } else {
    const _Some = _bind$4;
    const _v$5 = _Some;
    _de_decisions_1142$2 = _v$5;
  }
  return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen13WorkloadInputRPC14json15JsonDecodeErrorE2Ok(new _M0TP221microscope0332_2dstar10metascreen13WorkloadInput(_de_total_1145$2, _de_failed_1143$2, _de_decisions_1142$2, _de_live_1144$2));
}
function _M0IP221microscope0332_2dstar10metascreen10TruthValuePB2Eq5equal(_x_1136, _x_1137) {
  switch (_x_1136) {
    case 0: {
      if (_x_1137 === 0) {
        return true;
      } else {
        return false;
      }
    }
    case 1: {
      if (_x_1137 === 1) {
        return true;
      } else {
        return false;
      }
    }
    default: {
      if (_x_1137 === 2) {
        return true;
      } else {
        return false;
      }
    }
  }
}
function _M0IP221microscope0332_2dstar10metascreen15ValidationErrorPC14json6ToJson8to__json(_x_1116) {
  const _bind = [];
  const $36$map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "code", _M0IPC16string6StringPC14json6ToJson8to__json(_x_1116.code));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "path", _M0IPC16string6StringPC14json6ToJson8to__json(_x_1116.path));
  return _M0MPC14json4Json6object($36$map);
}
function _M0IP221microscope0332_2dstar10metascreen17EvaluationRequestPC14json8FromJson10from__json(_x_1091, _x_1092) {
  const _de_stage_1096 = new _M0TPB8MutLocalGOsE(undefined);
  const _de_hybrid_1095 = new _M0TPB8MutLocalGOORP221microscope0332_2dstar10metascreen11HybridInputE(_M0DTPC16option6OptionGORP221microscope0332_2dstar10metascreen11HybridInputE4None__);
  const _de_facts_1094 = new _M0TPB8MutLocalGORPB5ArrayGRP221microscope0332_2dstar10metascreen8WireFactEE(undefined);
  const _de_evidenceInvalid_1093 = new _M0TPB8MutLocalGObE(-1);
  let _map;
  _L: {
    if (_x_1091.$tag === 6) {
      const _Object = _x_1091;
      const __map = _Object._0;
      _map = __map;
      break _L;
    } else {
      return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen17EvaluationRequestRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_1092, "Expected object to deserialize EvaluationRequest"));
    }
  }
  let _v;
  _L$2: {
    _L$3: {
      const _bind = _M0MPB3Map3getGsRPC14json4JsonE(_map, "facts");
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const __v = _Some;
        _v = __v;
        break _L$3;
      }
      break _L$2;
    }
    const _bind = _M0IPC15array5ArrayPC14json8FromJson10from__jsonGRP221microscope0332_2dstar10metascreen8WireFactE(_v, _M0MPC14json13DecodeContext8add__key(_x_1092, "facts"));
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    _de_facts_1094.val = _tmp;
  }
  let _v$2;
  _L$3: {
    _L$4: {
      const _bind = _M0MPB3Map3getGsRPC14json4JsonE(_map, "stage");
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const __v = _Some;
        _v$2 = __v;
        break _L$4;
      }
      break _L$3;
    }
    const _bind = _M0IPC16string6StringPC14json8FromJson10from__json(_v$2, _M0MPC14json13DecodeContext8add__key(_x_1092, "stage"));
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    _de_stage_1096.val = _tmp;
  }
  let _v$3;
  _L$4: {
    _L$5: {
      const _bind = _M0MPB3Map3getGsRPC14json4JsonE(_map, "evidenceInvalid");
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const __v = _Some;
        _v$3 = __v;
        break _L$5;
      }
      break _L$4;
    }
    const _bind = _M0IPC14bool4BoolPC14json8FromJson10from__json(_v$3, _M0MPC14json13DecodeContext8add__key(_x_1092, "evidenceInvalid"));
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    _de_evidenceInvalid_1093.val = _tmp;
  }
  let _v$4;
  _L$5: {
    _L$6: {
      const _bind = _M0MPB3Map3getGsRPC14json4JsonE(_map, "hybrid");
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const __v = _Some;
        _v$4 = __v;
        break _L$6;
      }
      break _L$5;
    }
    const _bind = _M0IP221microscope0332_2dstar10metascreen11HybridInputPC14json8FromJson10from__json(_v$4, _M0MPC14json13DecodeContext8add__key(_x_1092, "hybrid"));
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    _de_hybrid_1095.val = new _M0DTPC16option6OptionGORP221microscope0332_2dstar10metascreen11HybridInputE4Some(_tmp);
  }
  let _de_stage_1096$2;
  const _bind = _de_stage_1096.val;
  if (_bind === undefined) {
    return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen17EvaluationRequestRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_1092, "Missing field stage"));
  } else {
    const _Some = _bind;
    const _v$5 = _Some;
    _de_stage_1096$2 = _v$5;
  }
  let _de_hybrid_1095$2;
  const _bind$2 = _de_hybrid_1095.val;
  if (_bind$2.$tag === 1) {
    const _Some = _bind$2;
    const _v$5 = _Some._0;
    _de_hybrid_1095$2 = _v$5;
  } else {
    _de_hybrid_1095$2 = undefined;
  }
  let _de_facts_1094$2;
  const _bind$3 = _de_facts_1094.val;
  if (_bind$3 === undefined) {
    return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen17EvaluationRequestRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_1092, "Missing field facts"));
  } else {
    const _Some = _bind$3;
    const _v$5 = _Some;
    _de_facts_1094$2 = _v$5;
  }
  let _de_evidenceInvalid_1093$2;
  const _bind$4 = _de_evidenceInvalid_1093.val;
  if (_bind$4 === -1) {
    return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen17EvaluationRequestRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_1092, "Missing field evidenceInvalid"));
  } else {
    const _Some = _bind$4;
    const _v$5 = _Some;
    _de_evidenceInvalid_1093$2 = _v$5;
  }
  return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen17EvaluationRequestRPC14json15JsonDecodeErrorE2Ok(new _M0TP221microscope0332_2dstar10metascreen17EvaluationRequest(_de_facts_1094$2, _de_stage_1096$2, _de_evidenceInvalid_1093$2, _de_hybrid_1095$2));
}
function _M0IP221microscope0332_2dstar10metascreen8WorkloadPC14json6ToJson8to__json(_x_1083) {
  const _bind = [];
  const $36$map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "total", _M0IPC13int3IntPC14json6ToJson8to__json(_x_1083.total));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "completed", _M0IPC13int3IntPC14json6ToJson8to__json(_x_1083.completed));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "failed", _M0IPC13int3IntPC14json6ToJson8to__json(_x_1083.failed));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "remaining", _M0IPC13int3IntPC14json6ToJson8to__json(_x_1083.remaining));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "live", _M0IPC13int3IntPC14json6ToJson8to__json(_x_1083.live));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "live_decisions", _M0IP221microscope0332_2dstar10metascreen14DecisionCountsPC14json6ToJson8to__json(_x_1083.live_decisions));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "other_decisions", _M0IP221microscope0332_2dstar10metascreen14DecisionCountsPC14json6ToJson8to__json(_x_1083.other_decisions));
  let $36$inner;
  _L: {
    _L$2: {
      const _bind$2 = _x_1083.review_rate;
      if (_bind$2.$tag === 0) {
      } else {
        const _Some = _bind$2;
        const _$36$inner = _Some._0;
        $36$inner = _$36$inner;
        break _L$2;
      }
      break _L;
    }
    _M0MPB3Map3setGsRPC14json4JsonE($36$map, "review_rate", _M0IPC16double6DoublePC14json6ToJson8to__json($36$inner));
  }
  let $36$inner$2;
  _L$2: {
    _L$3: {
      const _bind$2 = _x_1083.live_review_rate;
      if (_bind$2.$tag === 0) {
      } else {
        const _Some = _bind$2;
        const _$36$inner = _Some._0;
        $36$inner$2 = _$36$inner;
        break _L$3;
      }
      break _L$2;
    }
    _M0MPB3Map3setGsRPC14json4JsonE($36$map, "live_review_rate", _M0IPC16double6DoublePC14json6ToJson8to__json($36$inner$2));
  }
  let $36$inner$3;
  _L$3: {
    _L$4: {
      const _bind$2 = _x_1083.live_exclusion_rate;
      if (_bind$2.$tag === 0) {
      } else {
        const _Some = _bind$2;
        const _$36$inner = _Some._0;
        $36$inner$3 = _$36$inner;
        break _L$4;
      }
      break _L$3;
    }
    _M0MPB3Map3setGsRPC14json4JsonE($36$map, "live_exclusion_rate", _M0IPC16double6DoublePC14json6ToJson8to__json($36$inner$3));
  }
  let $36$inner$4;
  _L$4: {
    _L$5: {
      const _bind$2 = _x_1083.coverage;
      if (_bind$2.$tag === 0) {
      } else {
        const _Some = _bind$2;
        const _$36$inner = _Some._0;
        $36$inner$4 = _$36$inner;
        break _L$5;
      }
      break _L$4;
    }
    _M0MPB3Map3setGsRPC14json4JsonE($36$map, "coverage", _M0IPC16double6DoublePC14json6ToJson8to__json($36$inner$4));
  }
  let $36$inner$5;
  _L$5: {
    _L$6: {
      const _bind$2 = _x_1083.unresolved_rate;
      if (_bind$2.$tag === 0) {
      } else {
        const _Some = _bind$2;
        const _$36$inner = _Some._0;
        $36$inner$5 = _$36$inner;
        break _L$6;
      }
      break _L$5;
    }
    _M0MPB3Map3setGsRPC14json4JsonE($36$map, "unresolved_rate", _M0IPC16double6DoublePC14json6ToJson8to__json($36$inner$5));
  }
  return _M0MPC14json4Json6object($36$map);
}
function _M0IP221microscope0332_2dstar10metascreen19CriterionEvaluationPC14json6ToJson8to__json(_x_1074) {
  const _bind = [];
  const $36$map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "criterionId", _M0IPC16string6StringPC14json6ToJson8to__json(_x_1074.criterionId));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "truth", _M0IP221microscope0332_2dstar10metascreen10TruthValuePC14json6ToJson8to__json(_x_1074.truth));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "reason", _M0IPC16string6StringPC14json6ToJson8to__json(_x_1074.reason));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "evidenceIds", _M0IPC15array5ArrayPC14json6ToJson8to__jsonGsE(_x_1074.evidenceIds));
  return _M0MPC14json4Json6object($36$map);
}
function _M0IP221microscope0332_2dstar10metascreen18DuplicateCandidatePC14json6ToJson8to__json(_x_1070) {
  const _bind = [];
  const $36$map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "members", _M0IPC15array5ArrayPC14json6ToJson8to__jsonGiE(_x_1070.members));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "kind", _M0IPC16string6StringPC14json6ToJson8to__json(_x_1070.kind));
  let $36$inner;
  _L: {
    _L$2: {
      const _bind$2 = _x_1070.score;
      if (_bind$2 === undefined) {
      } else {
        const _Some = _bind$2;
        const _$36$inner = _Some;
        $36$inner = _$36$inner;
        break _L$2;
      }
      break _L;
    }
    _M0MPB3Map3setGsRPC14json4JsonE($36$map, "score", _M0IPC13int3IntPC14json6ToJson8to__json($36$inner));
  }
  return _M0MPC14json4Json6object($36$map);
}
function _M0IP221microscope0332_2dstar10metascreen14DesignCitationPC14json6ToJson8to__json(_x_1067) {
  const _bind = [];
  const $36$map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "field", _M0IPC16string6StringPC14json6ToJson8to__json(_x_1067.field));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "start", _M0IPC13int3IntPC14json6ToJson8to__json(_x_1067.start));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "end", _M0IPC13int3IntPC14json6ToJson8to__json(_x_1067.end));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "quote", _M0IPC16string6StringPC14json6ToJson8to__json(_x_1067.quote));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "design", _M0IPC16string6StringPC14json6ToJson8to__json(_x_1067.design));
  return _M0MPC14json4Json6object($36$map);
}
function _M0IP221microscope0332_2dstar10metascreen11TriageAuditPC14json6ToJson8to__json(_x_1064) {
  const _bind = [];
  const $36$map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "records", _M0IPC13int3IntPC14json6ToJson8to__json(_x_1064.records));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "kept", _M0IPC13int3IntPC14json6ToJson8to__json(_x_1064.kept));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "excluded", _M0IPC13int3IntPC14json6ToJson8to__json(_x_1064.excluded));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "pending", _M0IPC13int3IntPC14json6ToJson8to__json(_x_1064.pending));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "positives", _M0IPC13int3IntPC14json6ToJson8to__json(_x_1064.positives));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "positive_kept", _M0IPC13int3IntPC14json6ToJson8to__json(_x_1064.positive_kept));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "positive_excluded", _M0IPC13int3IntPC14json6ToJson8to__json(_x_1064.positive_excluded));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "positive_pending", _M0IPC13int3IntPC14json6ToJson8to__json(_x_1064.positive_pending));
  return _M0MPC14json4Json6object($36$map);
}
function _M0IP221microscope0332_2dstar10metascreen17ScreeningDecisionPC14json6ToJson8to__json(_x_1054) {
  const _bind = [];
  const $36$map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "status", _M0IPC16string6StringPC14json6ToJson8to__json(_x_1054.status));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "truth", _M0IP221microscope0332_2dstar10metascreen10TruthValuePC14json6ToJson8to__json(_x_1054.truth));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "reasonCodes", _M0IPB3MapPC14json6ToJson8to__jsonGssE(_x_1054.reasonCodes));
  let $36$inner;
  _L: {
    _L$2: {
      const _bind$2 = _x_1054.primaryReason;
      if (_bind$2 === undefined) {
      } else {
        const _Some = _bind$2;
        const _$36$inner = _Some;
        $36$inner = _$36$inner;
        break _L$2;
      }
      break _L;
    }
    _M0MPB3Map3setGsRPC14json4JsonE($36$map, "primaryReason", _M0IPC16string6StringPC14json6ToJson8to__json($36$inner));
  }
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "secondaryReasons", _M0IPC15array5ArrayPC14json6ToJson8to__jsonGsE(_x_1054.secondaryReasons));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "evaluations", _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRP221microscope0332_2dstar10metascreen19CriterionEvaluationE(_x_1054.evaluations));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "reviewReasons", _M0IPC15array5ArrayPC14json6ToJson8to__jsonGsE(_x_1054.reviewReasons));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "crossRecord", _M0IPC15array5ArrayPC14json6ToJson8to__jsonGsE(_x_1054.crossRecord));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "engineVersion", _M0IPC16string6StringPC14json6ToJson8to__json(_x_1054.engineVersion));
  return _M0MPC14json4Json6object($36$map);
}
function _M0IP221microscope0332_2dstar10metascreen10CriteriaIRPC14json8FromJson10from__json(_x_1029, _x_1030) {
  const _de_tree_1034 = new _M0TPB8MutLocalGORPC14json4JsonE(undefined);
  const _de_tags_1033 = new _M0TPB8MutLocalGORPB5ArrayGRP221microscope0332_2dstar10metascreen3TagEE(undefined);
  const _de_schemaVersion_1032 = new _M0TPB8MutLocalGOiE(undefined);
  const _de_rules_1031 = new _M0TPB8MutLocalGORPB5ArrayGRPC14json4JsonEE(undefined);
  let _map;
  _L: {
    if (_x_1029.$tag === 6) {
      const _Object = _x_1029;
      const __map = _Object._0;
      _map = __map;
      break _L;
    } else {
      return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen10CriteriaIRRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_1030, "Expected object to deserialize CriteriaIR"));
    }
  }
  let _v;
  _L$2: {
    _L$3: {
      const _bind = _M0MPB3Map3getGsRPC14json4JsonE(_map, "schemaVersion");
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const __v = _Some;
        _v = __v;
        break _L$3;
      }
      break _L$2;
    }
    const _bind = _M0IPC13int3IntPC14json8FromJson10from__json(_v, _M0MPC14json13DecodeContext8add__key(_x_1030, "schemaVersion"));
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    _de_schemaVersion_1032.val = _tmp;
  }
  let _v$2;
  _L$3: {
    _L$4: {
      const _bind = _M0MPB3Map3getGsRPC14json4JsonE(_map, "rules");
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const __v = _Some;
        _v$2 = __v;
        break _L$4;
      }
      break _L$3;
    }
    const _bind = _M0IPC15array5ArrayPC14json8FromJson10from__jsonGRPC14json4JsonE(_v$2, _M0MPC14json13DecodeContext8add__key(_x_1030, "rules"));
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    _de_rules_1031.val = _tmp;
  }
  let _v$3;
  _L$4: {
    _L$5: {
      const _bind = _M0MPB3Map3getGsRPC14json4JsonE(_map, "tree");
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const __v = _Some;
        _v$3 = __v;
        break _L$5;
      }
      break _L$4;
    }
    const _bind = _M0IPC14json4JsonPC14json8FromJson10from__json(_v$3, _M0MPC14json13DecodeContext8add__key(_x_1030, "tree"));
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    _de_tree_1034.val = _tmp;
  }
  let _v$4;
  _L$5: {
    _L$6: {
      const _bind = _M0MPB3Map3getGsRPC14json4JsonE(_map, "tags");
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const __v = _Some;
        _v$4 = __v;
        break _L$6;
      }
      break _L$5;
    }
    const _bind = _M0IPC15array5ArrayPC14json8FromJson10from__jsonGRP221microscope0332_2dstar10metascreen3TagE(_v$4, _M0MPC14json13DecodeContext8add__key(_x_1030, "tags"));
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    _de_tags_1033.val = _tmp;
  }
  let _de_tree_1034$2;
  const _bind = _de_tree_1034.val;
  if (_bind === undefined) {
    return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen10CriteriaIRRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_1030, "Missing field tree"));
  } else {
    const _Some = _bind;
    const _v$5 = _Some;
    _de_tree_1034$2 = _v$5;
  }
  let _de_tags_1033$2;
  const _bind$2 = _de_tags_1033.val;
  if (_bind$2 === undefined) {
    return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen10CriteriaIRRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_1030, "Missing field tags"));
  } else {
    const _Some = _bind$2;
    const _v$5 = _Some;
    _de_tags_1033$2 = _v$5;
  }
  let _de_schemaVersion_1032$2;
  const _bind$3 = _de_schemaVersion_1032.val;
  if (_bind$3 === undefined) {
    return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen10CriteriaIRRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_1030, "Missing field schemaVersion"));
  } else {
    const _Some = _bind$3;
    const _v$5 = _Some;
    _de_schemaVersion_1032$2 = _v$5;
  }
  let _de_rules_1031$2;
  const _bind$4 = _de_rules_1031.val;
  if (_bind$4 === undefined) {
    return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen10CriteriaIRRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_1030, "Missing field rules"));
  } else {
    const _Some = _bind$4;
    const _v$5 = _Some;
    _de_rules_1031$2 = _v$5;
  }
  return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen10CriteriaIRRPC14json15JsonDecodeErrorE2Ok(new _M0TP221microscope0332_2dstar10metascreen10CriteriaIR(_de_schemaVersion_1032$2, _de_rules_1031$2, _de_tree_1034$2, _de_tags_1033$2));
}
function _M0IP221microscope0332_2dstar10metascreen16ReferenceMetricsPC14json6ToJson8to__json(_x_1018) {
  const _bind = [];
  const $36$map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "counts", _M0IP221microscope0332_2dstar10metascreen11TriageAuditPC14json6ToJson8to__json(_x_1018.counts));
  let $36$inner;
  _L: {
    _L$2: {
      const _bind$2 = _x_1018.review;
      if (_bind$2 === undefined) {
      } else {
        const _Some = _bind$2;
        const _$36$inner = _Some;
        $36$inner = _$36$inner;
        break _L$2;
      }
      break _L;
    }
    _M0MPB3Map3setGsRPC14json4JsonE($36$map, "review", _M0IP221microscope0332_2dstar10metascreen12ObservedRatePC14json6ToJson8to__json($36$inner));
  }
  let $36$inner$2;
  _L$2: {
    _L$3: {
      const _bind$2 = _x_1018.exclusion;
      if (_bind$2 === undefined) {
      } else {
        const _Some = _bind$2;
        const _$36$inner = _Some;
        $36$inner$2 = _$36$inner;
        break _L$3;
      }
      break _L$2;
    }
    _M0MPB3Map3setGsRPC14json4JsonE($36$map, "exclusion", _M0IP221microscope0332_2dstar10metascreen12ObservedRatePC14json6ToJson8to__json($36$inner$2));
  }
  let $36$inner$3;
  _L$3: {
    _L$4: {
      const _bind$2 = _x_1018.retention;
      if (_bind$2 === undefined) {
      } else {
        const _Some = _bind$2;
        const _$36$inner = _Some;
        $36$inner$3 = _$36$inner;
        break _L$4;
      }
      break _L$3;
    }
    _M0MPB3Map3setGsRPC14json4JsonE($36$map, "retention", _M0IP221microscope0332_2dstar10metascreen12ObservedRatePC14json6ToJson8to__json($36$inner$3));
  }
  let $36$inner$4;
  _L$4: {
    _L$5: {
      const _bind$2 = _x_1018.automatic_recall;
      if (_bind$2 === undefined) {
      } else {
        const _Some = _bind$2;
        const _$36$inner = _Some;
        $36$inner$4 = _$36$inner;
        break _L$5;
      }
      break _L$4;
    }
    _M0MPB3Map3setGsRPC14json4JsonE($36$map, "automatic_recall", _M0IP221microscope0332_2dstar10metascreen12ObservedRatePC14json6ToJson8to__json($36$inner$4));
  }
  let $36$inner$5;
  _L$5: {
    _L$6: {
      const _bind$2 = _x_1018.automatic_precision;
      if (_bind$2 === undefined) {
      } else {
        const _Some = _bind$2;
        const _$36$inner = _Some;
        $36$inner$5 = _$36$inner;
        break _L$6;
      }
      break _L$5;
    }
    _M0MPB3Map3setGsRPC14json4JsonE($36$map, "automatic_precision", _M0IP221microscope0332_2dstar10metascreen12ObservedRatePC14json6ToJson8to__json($36$inner$5));
  }
  let $36$inner$6;
  _L$6: {
    _L$7: {
      const _bind$2 = _x_1018.false_omission;
      if (_bind$2 === undefined) {
      } else {
        const _Some = _bind$2;
        const _$36$inner = _Some;
        $36$inner$6 = _$36$inner;
        break _L$7;
      }
      break _L$6;
    }
    _M0MPB3Map3setGsRPC14json4JsonE($36$map, "false_omission", _M0IP221microscope0332_2dstar10metascreen12ObservedRatePC14json6ToJson8to__json($36$inner$6));
  }
  let $36$inner$7;
  _L$7: {
    _L$8: {
      const _bind$2 = _x_1018.eligible_referrals;
      if (_bind$2 === undefined) {
      } else {
        const _Some = _bind$2;
        const _$36$inner = _Some;
        $36$inner$7 = _$36$inner;
        break _L$8;
      }
      break _L$7;
    }
    _M0MPB3Map3setGsRPC14json4JsonE($36$map, "eligible_referrals", _M0IP221microscope0332_2dstar10metascreen12ObservedRatePC14json6ToJson8to__json($36$inner$7));
  }
  let $36$inner$8;
  _L$8: {
    _L$9: {
      const _bind$2 = _x_1018.excluded_negatives;
      if (_bind$2 === undefined) {
      } else {
        const _Some = _bind$2;
        const _$36$inner = _Some;
        $36$inner$8 = _$36$inner;
        break _L$9;
      }
      break _L$8;
    }
    _M0MPB3Map3setGsRPC14json4JsonE($36$map, "excluded_negatives", _M0IP221microscope0332_2dstar10metascreen12ObservedRatePC14json6ToJson8to__json($36$inner$8));
  }
  return _M0MPC14json4Json6object($36$map);
}
function _M0IP221microscope0332_2dstar10metascreen12EvidenceSpanPC14json8FromJson10from__json(_x_972, _x_973) {
  const _de_start_980 = new _M0TPB8MutLocalGOiE(undefined);
  const _de_recordId_979 = new _M0TPB8MutLocalGOsE(undefined);
  const _de_quote_978 = new _M0TPB8MutLocalGOsE(undefined);
  const _de_id_977 = new _M0TPB8MutLocalGOsE(undefined);
  const _de_field_976 = new _M0TPB8MutLocalGOsE(undefined);
  const _de_end_975 = new _M0TPB8MutLocalGOiE(undefined);
  const _de_criterionId_974 = new _M0TPB8MutLocalGOsE(undefined);
  let _map;
  _L: {
    if (_x_972.$tag === 6) {
      const _Object = _x_972;
      const __map = _Object._0;
      _map = __map;
      break _L;
    } else {
      return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen12EvidenceSpanRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_973, "Expected object to deserialize EvidenceSpan"));
    }
  }
  let _v;
  _L$2: {
    _L$3: {
      const _bind = _M0MPB3Map3getGsRPC14json4JsonE(_map, "id");
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const __v = _Some;
        _v = __v;
        break _L$3;
      }
      break _L$2;
    }
    const _bind = _M0IPC16string6StringPC14json8FromJson10from__json(_v, _M0MPC14json13DecodeContext8add__key(_x_973, "id"));
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    _de_id_977.val = _tmp;
  }
  let _v$2;
  _L$3: {
    _L$4: {
      const _bind = _M0MPB3Map3getGsRPC14json4JsonE(_map, "recordId");
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const __v = _Some;
        _v$2 = __v;
        break _L$4;
      }
      break _L$3;
    }
    const _bind = _M0IPC16string6StringPC14json8FromJson10from__json(_v$2, _M0MPC14json13DecodeContext8add__key(_x_973, "recordId"));
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    _de_recordId_979.val = _tmp;
  }
  let _v$3;
  _L$4: {
    _L$5: {
      const _bind = _M0MPB3Map3getGsRPC14json4JsonE(_map, "criterionId");
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const __v = _Some;
        _v$3 = __v;
        break _L$5;
      }
      break _L$4;
    }
    const _bind = _M0IPC16string6StringPC14json8FromJson10from__json(_v$3, _M0MPC14json13DecodeContext8add__key(_x_973, "criterionId"));
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    _de_criterionId_974.val = _tmp;
  }
  let _v$4;
  _L$5: {
    _L$6: {
      const _bind = _M0MPB3Map3getGsRPC14json4JsonE(_map, "field");
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const __v = _Some;
        _v$4 = __v;
        break _L$6;
      }
      break _L$5;
    }
    const _bind = _M0IPC16string6StringPC14json8FromJson10from__json(_v$4, _M0MPC14json13DecodeContext8add__key(_x_973, "field"));
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    _de_field_976.val = _tmp;
  }
  let _v$5;
  _L$6: {
    _L$7: {
      const _bind = _M0MPB3Map3getGsRPC14json4JsonE(_map, "start");
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const __v = _Some;
        _v$5 = __v;
        break _L$7;
      }
      break _L$6;
    }
    const _bind = _M0IPC13int3IntPC14json8FromJson10from__json(_v$5, _M0MPC14json13DecodeContext8add__key(_x_973, "start"));
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    _de_start_980.val = _tmp;
  }
  let _v$6;
  _L$7: {
    _L$8: {
      const _bind = _M0MPB3Map3getGsRPC14json4JsonE(_map, "end");
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const __v = _Some;
        _v$6 = __v;
        break _L$8;
      }
      break _L$7;
    }
    const _bind = _M0IPC13int3IntPC14json8FromJson10from__json(_v$6, _M0MPC14json13DecodeContext8add__key(_x_973, "end"));
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    _de_end_975.val = _tmp;
  }
  let _v$7;
  _L$8: {
    _L$9: {
      const _bind = _M0MPB3Map3getGsRPC14json4JsonE(_map, "quote");
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const __v = _Some;
        _v$7 = __v;
        break _L$9;
      }
      break _L$8;
    }
    const _bind = _M0IPC16string6StringPC14json8FromJson10from__json(_v$7, _M0MPC14json13DecodeContext8add__key(_x_973, "quote"));
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    _de_quote_978.val = _tmp;
  }
  let _de_start_980$2;
  const _bind = _de_start_980.val;
  if (_bind === undefined) {
    return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen12EvidenceSpanRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_973, "Missing field start"));
  } else {
    const _Some = _bind;
    const _v$8 = _Some;
    _de_start_980$2 = _v$8;
  }
  let _de_recordId_979$2;
  const _bind$2 = _de_recordId_979.val;
  if (_bind$2 === undefined) {
    return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen12EvidenceSpanRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_973, "Missing field recordId"));
  } else {
    const _Some = _bind$2;
    const _v$8 = _Some;
    _de_recordId_979$2 = _v$8;
  }
  let _de_quote_978$2;
  const _bind$3 = _de_quote_978.val;
  if (_bind$3 === undefined) {
    return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen12EvidenceSpanRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_973, "Missing field quote"));
  } else {
    const _Some = _bind$3;
    const _v$8 = _Some;
    _de_quote_978$2 = _v$8;
  }
  let _de_id_977$2;
  const _bind$4 = _de_id_977.val;
  if (_bind$4 === undefined) {
    return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen12EvidenceSpanRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_973, "Missing field id"));
  } else {
    const _Some = _bind$4;
    const _v$8 = _Some;
    _de_id_977$2 = _v$8;
  }
  let _de_field_976$2;
  const _bind$5 = _de_field_976.val;
  if (_bind$5 === undefined) {
    return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen12EvidenceSpanRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_973, "Missing field field"));
  } else {
    const _Some = _bind$5;
    const _v$8 = _Some;
    _de_field_976$2 = _v$8;
  }
  let _de_end_975$2;
  const _bind$6 = _de_end_975.val;
  if (_bind$6 === undefined) {
    return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen12EvidenceSpanRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_973, "Missing field end"));
  } else {
    const _Some = _bind$6;
    const _v$8 = _Some;
    _de_end_975$2 = _v$8;
  }
  let _de_criterionId_974$2;
  const _bind$7 = _de_criterionId_974.val;
  if (_bind$7 === undefined) {
    return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen12EvidenceSpanRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_973, "Missing field criterionId"));
  } else {
    const _Some = _bind$7;
    const _v$8 = _Some;
    _de_criterionId_974$2 = _v$8;
  }
  return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen12EvidenceSpanRPC14json15JsonDecodeErrorE2Ok(new _M0TP221microscope0332_2dstar10metascreen12EvidenceSpan(_de_id_977$2, _de_recordId_979$2, _de_criterionId_974$2, _de_field_976$2, _de_start_980$2, _de_end_975$2, _de_quote_978$2));
}
function _M0IP221microscope0332_2dstar10metascreen12TriageActionPB2Eq5equal(_x_966, _x_967) {
  switch (_x_966) {
    case 0: {
      if (_x_967 === 0) {
        return true;
      } else {
        return false;
      }
    }
    case 1: {
      if (_x_967 === 1) {
        return true;
      } else {
        return false;
      }
    }
    default: {
      if (_x_967 === 2) {
        return true;
      } else {
        return false;
      }
    }
  }
}
function _M0IP221microscope0332_2dstar10metascreen14DecisionCountsPC14json6ToJson8to__json(_x_888) {
  const _bind = [];
  const $36$map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "keep", _M0IPC13int3IntPC14json6ToJson8to__json(_x_888.keep));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "exclude", _M0IPC13int3IntPC14json6ToJson8to__json(_x_888.exclude));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "review", _M0IPC13int3IntPC14json6ToJson8to__json(_x_888.review));
  return _M0MPC14json4Json6object($36$map);
}
function _M0IP221microscope0332_2dstar10metascreen14DecisionCountsPC14json8FromJson10from__json(_x_868, _x_869) {
  const _de_review_872 = new _M0TPB8MutLocalGOiE(undefined);
  const _de_keep_871 = new _M0TPB8MutLocalGOiE(undefined);
  const _de_exclude_870 = new _M0TPB8MutLocalGOiE(undefined);
  let _map;
  _L: {
    if (_x_868.$tag === 6) {
      const _Object = _x_868;
      const __map = _Object._0;
      _map = __map;
      break _L;
    } else {
      return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen14DecisionCountsRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_869, "Expected object to deserialize DecisionCounts"));
    }
  }
  let _v;
  _L$2: {
    _L$3: {
      const _bind = _M0MPB3Map3getGsRPC14json4JsonE(_map, "keep");
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const __v = _Some;
        _v = __v;
        break _L$3;
      }
      break _L$2;
    }
    const _bind = _M0IPC13int3IntPC14json8FromJson10from__json(_v, _M0MPC14json13DecodeContext8add__key(_x_869, "keep"));
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    _de_keep_871.val = _tmp;
  }
  let _v$2;
  _L$3: {
    _L$4: {
      const _bind = _M0MPB3Map3getGsRPC14json4JsonE(_map, "exclude");
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const __v = _Some;
        _v$2 = __v;
        break _L$4;
      }
      break _L$3;
    }
    const _bind = _M0IPC13int3IntPC14json8FromJson10from__json(_v$2, _M0MPC14json13DecodeContext8add__key(_x_869, "exclude"));
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    _de_exclude_870.val = _tmp;
  }
  let _v$3;
  _L$4: {
    _L$5: {
      const _bind = _M0MPB3Map3getGsRPC14json4JsonE(_map, "review");
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const __v = _Some;
        _v$3 = __v;
        break _L$5;
      }
      break _L$4;
    }
    const _bind = _M0IPC13int3IntPC14json8FromJson10from__json(_v$3, _M0MPC14json13DecodeContext8add__key(_x_869, "review"));
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    _de_review_872.val = _tmp;
  }
  let _de_review_872$2;
  const _bind = _de_review_872.val;
  if (_bind === undefined) {
    return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen14DecisionCountsRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_869, "Missing field review"));
  } else {
    const _Some = _bind;
    const _v$4 = _Some;
    _de_review_872$2 = _v$4;
  }
  let _de_keep_871$2;
  const _bind$2 = _de_keep_871.val;
  if (_bind$2 === undefined) {
    return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen14DecisionCountsRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_869, "Missing field keep"));
  } else {
    const _Some = _bind$2;
    const _v$4 = _Some;
    _de_keep_871$2 = _v$4;
  }
  let _de_exclude_870$2;
  const _bind$3 = _de_exclude_870.val;
  if (_bind$3 === undefined) {
    return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen14DecisionCountsRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_869, "Missing field exclude"));
  } else {
    const _Some = _bind$3;
    const _v$4 = _Some;
    _de_exclude_870$2 = _v$4;
  }
  return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen14DecisionCountsRPC14json15JsonDecodeErrorE2Ok(new _M0TP221microscope0332_2dstar10metascreen14DecisionCounts(_de_keep_871$2, _de_exclude_870$2, _de_review_872$2));
}
function _M0IP221microscope0332_2dstar10metascreen3TagPC14json8FromJson10from__json(_x_843, _x_844) {
  const _de_status_848 = new _M0TPB8MutLocalGOsE(undefined);
  const _de_relatedCriterionIds_847 = new _M0TPB8MutLocalGORPB5ArrayGsEE(undefined);
  const _de_reasonCode_846 = new _M0TPB8MutLocalGOsE(undefined);
  const _de_priority_845 = new _M0TPB8MutLocalGOiE(undefined);
  let _map;
  _L: {
    if (_x_843.$tag === 6) {
      const _Object = _x_843;
      const __map = _Object._0;
      _map = __map;
      break _L;
    } else {
      return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen3TagRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_844, "Expected object to deserialize Tag"));
    }
  }
  let _v;
  _L$2: {
    _L$3: {
      const _bind = _M0MPB3Map3getGsRPC14json4JsonE(_map, "reasonCode");
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const __v = _Some;
        _v = __v;
        break _L$3;
      }
      break _L$2;
    }
    const _bind = _M0IPC16string6StringPC14json8FromJson10from__json(_v, _M0MPC14json13DecodeContext8add__key(_x_844, "reasonCode"));
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    _de_reasonCode_846.val = _tmp;
  }
  let _v$2;
  _L$3: {
    _L$4: {
      const _bind = _M0MPB3Map3getGsRPC14json4JsonE(_map, "relatedCriterionIds");
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const __v = _Some;
        _v$2 = __v;
        break _L$4;
      }
      break _L$3;
    }
    const _bind = _M0IPC15array5ArrayPC14json8FromJson10from__jsonGsE(_v$2, _M0MPC14json13DecodeContext8add__key(_x_844, "relatedCriterionIds"));
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    _de_relatedCriterionIds_847.val = _tmp;
  }
  let _v$3;
  _L$4: {
    _L$5: {
      const _bind = _M0MPB3Map3getGsRPC14json4JsonE(_map, "status");
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const __v = _Some;
        _v$3 = __v;
        break _L$5;
      }
      break _L$4;
    }
    const _bind = _M0IPC16string6StringPC14json8FromJson10from__json(_v$3, _M0MPC14json13DecodeContext8add__key(_x_844, "status"));
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    _de_status_848.val = _tmp;
  }
  let _v$4;
  _L$5: {
    _L$6: {
      const _bind = _M0MPB3Map3getGsRPC14json4JsonE(_map, "priority");
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const __v = _Some;
        _v$4 = __v;
        break _L$6;
      }
      break _L$5;
    }
    const _bind = _M0IPC13int3IntPC14json8FromJson10from__json(_v$4, _M0MPC14json13DecodeContext8add__key(_x_844, "priority"));
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    _de_priority_845.val = _tmp;
  }
  let _de_status_848$2;
  const _bind = _de_status_848.val;
  if (_bind === undefined) {
    return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen3TagRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_844, "Missing field status"));
  } else {
    const _Some = _bind;
    const _v$5 = _Some;
    _de_status_848$2 = _v$5;
  }
  let _de_relatedCriterionIds_847$2;
  const _bind$2 = _de_relatedCriterionIds_847.val;
  if (_bind$2 === undefined) {
    return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen3TagRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_844, "Missing field relatedCriterionIds"));
  } else {
    const _Some = _bind$2;
    const _v$5 = _Some;
    _de_relatedCriterionIds_847$2 = _v$5;
  }
  let _de_reasonCode_846$2;
  const _bind$3 = _de_reasonCode_846.val;
  if (_bind$3 === undefined) {
    return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen3TagRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_844, "Missing field reasonCode"));
  } else {
    const _Some = _bind$3;
    const _v$5 = _Some;
    _de_reasonCode_846$2 = _v$5;
  }
  let _de_priority_845$2;
  const _bind$4 = _de_priority_845.val;
  if (_bind$4 === undefined) {
    return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen3TagRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_844, "Missing field priority"));
  } else {
    const _Some = _bind$4;
    const _v$5 = _Some;
    _de_priority_845$2 = _v$5;
  }
  return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen3TagRPC14json15JsonDecodeErrorE2Ok(new _M0TP221microscope0332_2dstar10metascreen3Tag(_de_reasonCode_846$2, _de_relatedCriterionIds_847$2, _de_status_848$2, _de_priority_845$2));
}
function _M0IP221microscope0332_2dstar10metascreen5ScopePC14json8FromJson10from__json(_x_815, _x_816) {
  const _de_subject_820 = new _M0TPB8MutLocalGOsE(undefined);
  const _de_population_819 = new _M0TPB8MutLocalGOsE(undefined);
  const _de_measure_818 = new _M0TPB8MutLocalGOsE(undefined);
  const _de_arm_817 = new _M0TPB8MutLocalGOsE(undefined);
  let _map;
  _L: {
    if (_x_815.$tag === 6) {
      const _Object = _x_815;
      const __map = _Object._0;
      _map = __map;
      break _L;
    } else {
      return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen5ScopeRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_816, "Expected object to deserialize Scope"));
    }
  }
  let _v;
  _L$2: {
    _L$3: {
      const _bind = _M0MPB3Map3getGsRPC14json4JsonE(_map, "measure");
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const __v = _Some;
        _v = __v;
        break _L$3;
      }
      break _L$2;
    }
    const _bind = _M0IPC16string6StringPC14json8FromJson10from__json(_v, _M0MPC14json13DecodeContext8add__key(_x_816, "measure"));
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    _de_measure_818.val = _tmp;
  }
  let _v$2;
  _L$3: {
    _L$4: {
      const _bind = _M0MPB3Map3getGsRPC14json4JsonE(_map, "subject");
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const __v = _Some;
        _v$2 = __v;
        break _L$4;
      }
      break _L$3;
    }
    const _bind = _M0IPC16string6StringPC14json8FromJson10from__json(_v$2, _M0MPC14json13DecodeContext8add__key(_x_816, "subject"));
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    _de_subject_820.val = _tmp;
  }
  let _v$3;
  _L$4: {
    _L$5: {
      const _bind = _M0MPB3Map3getGsRPC14json4JsonE(_map, "population");
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const __v = _Some;
        _v$3 = __v;
        break _L$5;
      }
      break _L$4;
    }
    const _bind = _M0IPC16string6StringPC14json8FromJson10from__json(_v$3, _M0MPC14json13DecodeContext8add__key(_x_816, "population"));
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    _de_population_819.val = _tmp;
  }
  let _v$4;
  _L$5: {
    _L$6: {
      const _bind = _M0MPB3Map3getGsRPC14json4JsonE(_map, "arm");
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const __v = _Some;
        _v$4 = __v;
        break _L$6;
      }
      break _L$5;
    }
    const _bind = _M0IPC16string6StringPC14json8FromJson10from__json(_v$4, _M0MPC14json13DecodeContext8add__key(_x_816, "arm"));
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    _de_arm_817.val = _tmp;
  }
  let _de_subject_820$2;
  const _bind = _de_subject_820.val;
  if (_bind === undefined) {
    return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen5ScopeRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_816, "Missing field subject"));
  } else {
    const _Some = _bind;
    const _v$5 = _Some;
    _de_subject_820$2 = _v$5;
  }
  let _de_population_819$2;
  const _bind$2 = _de_population_819.val;
  if (_bind$2 === undefined) {
    return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen5ScopeRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_816, "Missing field population"));
  } else {
    const _Some = _bind$2;
    const _v$5 = _Some;
    _de_population_819$2 = _v$5;
  }
  let _de_measure_818$2;
  const _bind$3 = _de_measure_818.val;
  if (_bind$3 === undefined) {
    return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen5ScopeRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_816, "Missing field measure"));
  } else {
    const _Some = _bind$3;
    const _v$5 = _Some;
    _de_measure_818$2 = _v$5;
  }
  let _de_arm_817$2;
  const _bind$4 = _de_arm_817.val;
  if (_bind$4 === undefined) {
    return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen5ScopeRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_816, "Missing field arm"));
  } else {
    const _Some = _bind$4;
    const _v$5 = _Some;
    _de_arm_817$2 = _v$5;
  }
  return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen5ScopeRPC14json15JsonDecodeErrorE2Ok(new _M0TP221microscope0332_2dstar10metascreen5Scope(_de_measure_818$2, _de_subject_820$2, _de_population_819$2, _de_arm_817$2));
}
function _M0IP221microscope0332_2dstar10metascreen5ScopePB2Eq5equal(_x_808, _x_809) {
  return _x_808.measure === _x_809.measure && _x_808.subject === _x_809.subject && _x_808.population === _x_809.population && _x_808.arm === _x_809.arm;
}
function _M0IP221microscope0332_2dstar10metascreen5ScopePB4Hash13hash__combine(_x_804, _x_805) {
  _M0IPC16string6StringPB4Hash13hash__combine(_x_804.measure, _x_805);
  _M0IPC16string6StringPB4Hash13hash__combine(_x_804.subject, _x_805);
  _M0IPC16string6StringPB4Hash13hash__combine(_x_804.population, _x_805);
  _M0IPC16string6StringPB4Hash13hash__combine(_x_804.arm, _x_805);
}
function _M0IP221microscope0332_2dstar10metascreen14CompileRequestPC14json8FromJson10from__json(_x_784, _x_785) {
  const _de_scopes_788 = new _M0TPB8MutLocalGORPB3MapGsRP221microscope0332_2dstar10metascreen5ScopeEE(undefined);
  const _de_ir_787 = new _M0TPB8MutLocalGORP221microscope0332_2dstar10metascreen10CriteriaIRE(undefined);
  const _de_caseReviewIds_786 = new _M0TPB8MutLocalGORPB5ArrayGsEE(undefined);
  let _map;
  _L: {
    if (_x_784.$tag === 6) {
      const _Object = _x_784;
      const __map = _Object._0;
      _map = __map;
      break _L;
    } else {
      return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen14CompileRequestRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_785, "Expected object to deserialize CompileRequest"));
    }
  }
  let _v;
  _L$2: {
    _L$3: {
      const _bind = _M0MPB3Map3getGsRPC14json4JsonE(_map, "ir");
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const __v = _Some;
        _v = __v;
        break _L$3;
      }
      break _L$2;
    }
    const _bind = _M0IP221microscope0332_2dstar10metascreen10CriteriaIRPC14json8FromJson10from__json(_v, _M0MPC14json13DecodeContext8add__key(_x_785, "ir"));
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    _de_ir_787.val = _tmp;
  }
  let _v$2;
  _L$3: {
    _L$4: {
      const _bind = _M0MPB3Map3getGsRPC14json4JsonE(_map, "scopes");
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const __v = _Some;
        _v$2 = __v;
        break _L$4;
      }
      break _L$3;
    }
    const _bind = _M0IPB3MapPC14json8FromJson10from__jsonGRP221microscope0332_2dstar10metascreen5ScopeE(_v$2, _M0MPC14json13DecodeContext8add__key(_x_785, "scopes"));
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    _de_scopes_788.val = _tmp;
  }
  let _v$3;
  _L$4: {
    _L$5: {
      const _bind = _M0MPB3Map3getGsRPC14json4JsonE(_map, "caseReviewIds");
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const __v = _Some;
        _v$3 = __v;
        break _L$5;
      }
      break _L$4;
    }
    const _bind = _M0IPC15array5ArrayPC14json8FromJson10from__jsonGsE(_v$3, _M0MPC14json13DecodeContext8add__key(_x_785, "caseReviewIds"));
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    _de_caseReviewIds_786.val = _tmp;
  }
  let _de_scopes_788$2;
  const _bind = _de_scopes_788.val;
  if (_bind === undefined) {
    return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen14CompileRequestRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_785, "Missing field scopes"));
  } else {
    const _Some = _bind;
    const _v$4 = _Some;
    _de_scopes_788$2 = _v$4;
  }
  let _de_ir_787$2;
  const _bind$2 = _de_ir_787.val;
  if (_bind$2 === undefined) {
    return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen14CompileRequestRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_785, "Missing field ir"));
  } else {
    const _Some = _bind$2;
    const _v$4 = _Some;
    _de_ir_787$2 = _v$4;
  }
  let _de_caseReviewIds_786$2;
  const _bind$3 = _de_caseReviewIds_786.val;
  if (_bind$3 === undefined) {
    return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen14CompileRequestRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_785, "Missing field caseReviewIds"));
  } else {
    const _Some = _bind$3;
    const _v$4 = _Some;
    _de_caseReviewIds_786$2 = _v$4;
  }
  return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen14CompileRequestRPC14json15JsonDecodeErrorE2Ok(new _M0TP221microscope0332_2dstar10metascreen14CompileRequest(_de_ir_787$2, _de_scopes_788$2, _de_caseReviewIds_786$2));
}
function _M0IP221microscope0332_2dstar10metascreen11StudyDesignPB2Eq5equal(_x_780, _x_781) {
  switch (_x_780) {
    case 0: {
      if (_x_781 === 0) {
        return true;
      } else {
        return false;
      }
    }
    case 1: {
      if (_x_781 === 1) {
        return true;
      } else {
        return false;
      }
    }
    case 2: {
      if (_x_781 === 2) {
        return true;
      } else {
        return false;
      }
    }
    case 3: {
      if (_x_781 === 3) {
        return true;
      } else {
        return false;
      }
    }
    default: {
      if (_x_781 === 4) {
        return true;
      } else {
        return false;
      }
    }
  }
}
function _M0IP221microscope0332_2dstar10metascreen8WireFactPC14json8FromJson10from__json(_x_733, _x_734) {
  const _de_value_742 = new _M0TPB8MutLocalGORPC14json4JsonE(undefined);
  const _de_unit_741 = new _M0TPB8MutLocalGOsE(undefined);
  const _de_status_740 = new _M0TPB8MutLocalGOsE(undefined);
  const _de_scope_739 = new _M0TPB8MutLocalGORP221microscope0332_2dstar10metascreen5ScopeE(undefined);
  const _de_field_738 = new _M0TPB8MutLocalGOsE(undefined);
  const _de_evidenceIds_737 = new _M0TPB8MutLocalGORPB5ArrayGsEE(undefined);
  const _de_eligible_736 = new _M0TPB8MutLocalGObE(-1);
  const _de_criterionId_735 = new _M0TPB8MutLocalGOsE(undefined);
  let _map;
  _L: {
    if (_x_733.$tag === 6) {
      const _Object = _x_733;
      const __map = _Object._0;
      _map = __map;
      break _L;
    } else {
      return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen8WireFactRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_734, "Expected object to deserialize WireFact"));
    }
  }
  let _v;
  _L$2: {
    _L$3: {
      const _bind = _M0MPB3Map3getGsRPC14json4JsonE(_map, "criterionId");
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const __v = _Some;
        _v = __v;
        break _L$3;
      }
      break _L$2;
    }
    const _bind = _M0IPC16string6StringPC14json8FromJson10from__json(_v, _M0MPC14json13DecodeContext8add__key(_x_734, "criterionId"));
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    _de_criterionId_735.val = _tmp;
  }
  let _v$2;
  _L$3: {
    _L$4: {
      const _bind = _M0MPB3Map3getGsRPC14json4JsonE(_map, "field");
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const __v = _Some;
        _v$2 = __v;
        break _L$4;
      }
      break _L$3;
    }
    const _bind = _M0IPC16string6StringPC14json8FromJson10from__json(_v$2, _M0MPC14json13DecodeContext8add__key(_x_734, "field"));
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    _de_field_738.val = _tmp;
  }
  let _v$3;
  _L$4: {
    _L$5: {
      const _bind = _M0MPB3Map3getGsRPC14json4JsonE(_map, "scope");
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const __v = _Some;
        _v$3 = __v;
        break _L$5;
      }
      break _L$4;
    }
    const _bind = _M0IP221microscope0332_2dstar10metascreen5ScopePC14json8FromJson10from__json(_v$3, _M0MPC14json13DecodeContext8add__key(_x_734, "scope"));
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    _de_scope_739.val = _tmp;
  }
  let _v$4;
  _L$5: {
    _L$6: {
      const _bind = _M0MPB3Map3getGsRPC14json4JsonE(_map, "status");
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const __v = _Some;
        _v$4 = __v;
        break _L$6;
      }
      break _L$5;
    }
    const _bind = _M0IPC16string6StringPC14json8FromJson10from__json(_v$4, _M0MPC14json13DecodeContext8add__key(_x_734, "status"));
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    _de_status_740.val = _tmp;
  }
  let _v$5;
  _L$6: {
    _L$7: {
      const _bind = _M0MPB3Map3getGsRPC14json4JsonE(_map, "value");
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const __v = _Some;
        _v$5 = __v;
        break _L$7;
      }
      break _L$6;
    }
    const _bind = _M0IPC14json4JsonPC14json8FromJson10from__json(_v$5, _M0MPC14json13DecodeContext8add__key(_x_734, "value"));
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    _de_value_742.val = _tmp;
  }
  let _v$6;
  _L$7: {
    _L$8: {
      const _bind = _M0MPB3Map3getGsRPC14json4JsonE(_map, "unit");
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const __v = _Some;
        _v$6 = __v;
        break _L$8;
      }
      break _L$7;
    }
    const _bind = _M0IPC16string6StringPC14json8FromJson10from__json(_v$6, _M0MPC14json13DecodeContext8add__key(_x_734, "unit"));
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    _de_unit_741.val = _tmp;
  }
  let _v$7;
  _L$8: {
    _L$9: {
      const _bind = _M0MPB3Map3getGsRPC14json4JsonE(_map, "eligible");
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const __v = _Some;
        _v$7 = __v;
        break _L$9;
      }
      break _L$8;
    }
    const _bind = _M0IPC14bool4BoolPC14json8FromJson10from__json(_v$7, _M0MPC14json13DecodeContext8add__key(_x_734, "eligible"));
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    _de_eligible_736.val = _tmp;
  }
  let _v$8;
  _L$9: {
    _L$10: {
      const _bind = _M0MPB3Map3getGsRPC14json4JsonE(_map, "evidenceIds");
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const __v = _Some;
        _v$8 = __v;
        break _L$10;
      }
      break _L$9;
    }
    const _bind = _M0IPC15array5ArrayPC14json8FromJson10from__jsonGsE(_v$8, _M0MPC14json13DecodeContext8add__key(_x_734, "evidenceIds"));
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      return _bind;
    }
    _de_evidenceIds_737.val = _tmp;
  }
  let _de_value_742$2;
  const _bind = _de_value_742.val;
  if (_bind === undefined) {
    return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen8WireFactRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_734, "Missing field value"));
  } else {
    const _Some = _bind;
    const _v$9 = _Some;
    _de_value_742$2 = _v$9;
  }
  let _de_unit_741$2;
  const _bind$2 = _de_unit_741.val;
  if (_bind$2 === undefined) {
    return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen8WireFactRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_734, "Missing field unit"));
  } else {
    const _Some = _bind$2;
    const _v$9 = _Some;
    _de_unit_741$2 = _v$9;
  }
  let _de_status_740$2;
  const _bind$3 = _de_status_740.val;
  if (_bind$3 === undefined) {
    return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen8WireFactRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_734, "Missing field status"));
  } else {
    const _Some = _bind$3;
    const _v$9 = _Some;
    _de_status_740$2 = _v$9;
  }
  let _de_scope_739$2;
  const _bind$4 = _de_scope_739.val;
  if (_bind$4 === undefined) {
    return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen8WireFactRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_734, "Missing field scope"));
  } else {
    const _Some = _bind$4;
    const _v$9 = _Some;
    _de_scope_739$2 = _v$9;
  }
  let _de_field_738$2;
  const _bind$5 = _de_field_738.val;
  if (_bind$5 === undefined) {
    return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen8WireFactRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_734, "Missing field field"));
  } else {
    const _Some = _bind$5;
    const _v$9 = _Some;
    _de_field_738$2 = _v$9;
  }
  let _de_evidenceIds_737$2;
  const _bind$6 = _de_evidenceIds_737.val;
  if (_bind$6 === undefined) {
    return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen8WireFactRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_734, "Missing field evidenceIds"));
  } else {
    const _Some = _bind$6;
    const _v$9 = _Some;
    _de_evidenceIds_737$2 = _v$9;
  }
  let _de_eligible_736$2;
  const _bind$7 = _de_eligible_736.val;
  if (_bind$7 === -1) {
    return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen8WireFactRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_734, "Missing field eligible"));
  } else {
    const _Some = _bind$7;
    const _v$9 = _Some;
    _de_eligible_736$2 = _v$9;
  }
  let _de_criterionId_735$2;
  const _bind$8 = _de_criterionId_735.val;
  if (_bind$8 === undefined) {
    return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen8WireFactRPC14json15JsonDecodeErrorE3Err(_M0MPC14json13DecodeContext5error(_x_734, "Missing field criterionId"));
  } else {
    const _Some = _bind$8;
    const _v$9 = _Some;
    _de_criterionId_735$2 = _v$9;
  }
  return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen8WireFactRPC14json15JsonDecodeErrorE2Ok(new _M0TP221microscope0332_2dstar10metascreen8WireFact(_de_criterionId_735$2, _de_field_738$2, _de_scope_739$2, _de_status_740$2, _de_value_742$2, _de_unit_741$2, _de_eligible_736$2, _de_evidenceIds_737$2));
}
function _M0IP221microscope0332_2dstar10metascreen12ObservedRatePC14json6ToJson8to__json(_x_724) {
  const _bind = [];
  const $36$map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "numerator", _M0IPC13int3IntPC14json6ToJson8to__json(_x_724.numerator));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "denominator", _M0IPC13int3IntPC14json6ToJson8to__json(_x_724.denominator));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "estimate", _M0IPC16double6DoublePC14json6ToJson8to__json(_x_724.estimate));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "lower", _M0IPC16double6DoublePC14json6ToJson8to__json(_x_724.lower));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "upper", _M0IPC16double6DoublePC14json6ToJson8to__json(_x_724.upper));
  return _M0MPC14json4Json6object($36$map);
}
function _M0IP221microscope0332_2dstar10metascreen12DesignResultPC14json6ToJson8to__json(_x_721) {
  const _bind = [];
  const $36$map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "status", _M0IPC16string6StringPC14json6ToJson8to__json(_x_721.status));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "reason", _M0IPC16string6StringPC14json6ToJson8to__json(_x_721.reason));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "evidence", _M0IPC15array5ArrayPC14json6ToJson8to__jsonGRP221microscope0332_2dstar10metascreen14DesignCitationE(_x_721.evidence));
  return _M0MPC14json4Json6object($36$map);
}
function _M0IP221microscope0332_2dstar10metascreen11PairedAuditPC14json6ToJson8to__json(_x_709) {
  const _bind = [];
  const $36$map = _M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 0), undefined);
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "records", _M0IPC13int3IntPC14json6ToJson8to__json(_x_709.records));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "changed", _M0IPC13int3IntPC14json6ToJson8to__json(_x_709.changed));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "reference_included", _M0IPC13int3IntPC14json6ToJson8to__json(_x_709.reference_included));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "newly_missed", _M0IPC13int3IntPC14json6ToJson8to__json(_x_709.newly_missed));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "recovered", _M0IPC13int3IntPC14json6ToJson8to__json(_x_709.recovered));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "missed_by_both", _M0IPC13int3IntPC14json6ToJson8to__json(_x_709.missed_by_both));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "review_resolved", _M0IPC13int3IntPC14json6ToJson8to__json(_x_709.review_resolved));
  _M0MPB3Map3setGsRPC14json4JsonE($36$map, "review_added", _M0IPC13int3IntPC14json6ToJson8to__json(_x_709.review_added));
  let $36$inner;
  _L: {
    _L$2: {
      const _bind$2 = _x_709.before_retention;
      if (_bind$2.$tag === 0) {
      } else {
        const _Some = _bind$2;
        const _$36$inner = _Some._0;
        $36$inner = _$36$inner;
        break _L$2;
      }
      break _L;
    }
    _M0MPB3Map3setGsRPC14json4JsonE($36$map, "before_retention", _M0IPC16double6DoublePC14json6ToJson8to__json($36$inner));
  }
  let $36$inner$2;
  _L$2: {
    _L$3: {
      const _bind$2 = _x_709.after_retention;
      if (_bind$2.$tag === 0) {
      } else {
        const _Some = _bind$2;
        const _$36$inner = _Some._0;
        $36$inner$2 = _$36$inner;
        break _L$3;
      }
      break _L$2;
    }
    _M0MPB3Map3setGsRPC14json4JsonE($36$map, "after_retention", _M0IPC16double6DoublePC14json6ToJson8to__json($36$inner$2));
  }
  let $36$inner$3;
  _L$3: {
    _L$4: {
      const _bind$2 = _x_709.after_automatic_recall;
      if (_bind$2.$tag === 0) {
      } else {
        const _Some = _bind$2;
        const _$36$inner = _Some._0;
        $36$inner$3 = _$36$inner;
        break _L$4;
      }
      break _L$3;
    }
    _M0MPB3Map3setGsRPC14json4JsonE($36$map, "after_automatic_recall", _M0IPC16double6DoublePC14json6ToJson8to__json($36$inner$3));
  }
  return _M0MPC14json4Json6object($36$map);
}
function _M0FP221microscope0332_2dstar10metascreen13triage__audit(matrices) {
  const cells = _M0MPC15array5Array4makeGiE(6, 0);
  const total = new _M0TPB8MutLocalGiE(0);
  const _bind = matrices.len;
  const _bind$2 = matrices.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const matrix = _bind$2[_];
      if (_M0MPC15array5Array6lengthGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(matrix) !== 2) {
        return undefined;
      }
      const _bind$3 = matrix.len;
      const _bind$4 = matrix.buf;
      let _tmp$2 = 0;
      while (true) {
        const row = _tmp$2;
        if (row < _bind$3) {
          const values = _bind$4[row];
          if (_M0MPC15array5Array6lengthGiE(values) !== 3) {
            return undefined;
          }
          const _bind$5 = values.len;
          const _bind$6 = values.buf;
          let _tmp$3 = 0;
          while (true) {
            const col = _tmp$3;
            if (col < _bind$5) {
              const count = _bind$6[col];
              if (count < 0 || count > (2147483647 - total.val | 0)) {
                return undefined;
              }
              total.val = total.val + count | 0;
              const _array_1 = cells;
              const _index_2 = (Math.imul(row, 3) | 0) + col | 0;
              _M0MPC15array5Array3setGiE(_array_1, _index_2, _M0MPC15array5Array2atGiE(_array_1, _index_2) + count | 0);
              _tmp$3 = col + 1 | 0;
              continue;
            } else {
              break;
            }
          }
          _tmp$2 = row + 1 | 0;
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
  return new _M0TP221microscope0332_2dstar10metascreen11TriageAudit(total.val, _M0MPC15array5Array2atGiE(cells, 0) + _M0MPC15array5Array2atGiE(cells, 3) | 0, _M0MPC15array5Array2atGiE(cells, 1) + _M0MPC15array5Array2atGiE(cells, 4) | 0, _M0MPC15array5Array2atGiE(cells, 2) + _M0MPC15array5Array2atGiE(cells, 5) | 0, (_M0MPC15array5Array2atGiE(cells, 3) + _M0MPC15array5Array2atGiE(cells, 4) | 0) + _M0MPC15array5Array2atGiE(cells, 5) | 0, _M0MPC15array5Array2atGiE(cells, 3), _M0MPC15array5Array2atGiE(cells, 4), _M0MPC15array5Array2atGiE(cells, 5));
}
function _M0FP221microscope0332_2dstar10metascreen12pool__triage(text) {
  let matrices;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(text, 0, text.length), 128, false, false);
      let _tmp;
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _tmp = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      const _bind$2 = _M0FPC14json10from__jsonGRPB5ArrayGRPB5ArrayGRPB5ArrayGiEEEE(_tmp, undefined);
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        matrices = _ok._0;
      } else {
        const _err = _bind$2;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    return "null";
  }
  let audit;
  _L$2: {
    const _bind = _M0FP221microscope0332_2dstar10metascreen13triage__audit(matrices);
    if (_bind === undefined) {
      return "null";
    } else {
      const _Some = _bind;
      const _audit = _Some;
      audit = _audit;
      break _L$2;
    }
  }
  return _M0MPC14json4Json17stringify_2einner(_M0FPC14json8to__jsonGRP221microscope0332_2dstar10metascreen11TriageAuditE(audit), false, 0, undefined);
}
function _M0FP221microscope0332_2dstar10metascreen14observed__rate(events, total) {
  if (total > 0 && (events >= 0 && events <= total)) {
    const n = total + 0;
    const p = (events + 0) / n;
    const z = 1.959963984540054;
    const z2 = z * z;
    const scale = 1 + z2 / n;
    const center = (p + z2 / (2 * n)) / scale;
    const width = z * Math.sqrt(p * (1 - p) / n + z2 / (4 * n * n)) / scale;
    return new _M0TP221microscope0332_2dstar10metascreen12ObservedRate(events, total, p, events === 0 ? 0 : center - width, events === total ? 1 : center + width);
  } else {
    return undefined;
  }
}
function _M0MP221microscope0332_2dstar10metascreen11TriageAudit7metrics(self) {
  return new _M0TP221microscope0332_2dstar10metascreen16ReferenceMetrics(self, _M0FP221microscope0332_2dstar10metascreen14observed__rate(self.pending, self.records), _M0FP221microscope0332_2dstar10metascreen14observed__rate(self.excluded, self.records), _M0FP221microscope0332_2dstar10metascreen14observed__rate(self.positives - self.positive_excluded | 0, self.positives), _M0FP221microscope0332_2dstar10metascreen14observed__rate(self.positive_kept, self.positives), _M0FP221microscope0332_2dstar10metascreen14observed__rate(self.positive_kept, self.kept), _M0FP221microscope0332_2dstar10metascreen14observed__rate(self.positive_excluded, self.excluded), _M0FP221microscope0332_2dstar10metascreen14observed__rate(self.positive_pending, self.positives), _M0FP221microscope0332_2dstar10metascreen14observed__rate(self.excluded - self.positive_excluded | 0, self.records - self.positives | 0));
}
function _M0MP221microscope0332_2dstar10metascreen11TriageAudit7without(self, subset) {
  const delta = new _M0TPB5ArrayGiE([self.kept - subset.kept | 0, self.excluded - subset.excluded | 0, self.pending - subset.pending | 0], 3);
  const included = new _M0TPB5ArrayGiE([self.positive_kept - subset.positive_kept | 0, self.positive_excluded - subset.positive_excluded | 0, self.positive_pending - subset.positive_pending | 0], 3);
  const _bind = 0;
  const _bind$2 = 3;
  let _tmp = _bind;
  while (true) {
    const i = _tmp;
    if (i < _bind$2) {
      if (_M0MPC15array5Array2atGiE(included, i) < 0 || _M0MPC15array5Array2atGiE(delta, i) < _M0MPC15array5Array2atGiE(included, i)) {
        return undefined;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const negatives = new _M0TPB5ArrayGiE([_M0MPC15array5Array2atGiE(delta, 0) - _M0MPC15array5Array2atGiE(included, 0) | 0, _M0MPC15array5Array2atGiE(delta, 1) - _M0MPC15array5Array2atGiE(included, 1) | 0, _M0MPC15array5Array2atGiE(delta, 2) - _M0MPC15array5Array2atGiE(included, 2) | 0], 3);
  return _M0FP221microscope0332_2dstar10metascreen13triage__audit(new _M0TPB5ArrayGRPB5ArrayGRPB5ArrayGiEEE([new _M0TPB5ArrayGRPB5ArrayGiEE([negatives, included], 2)], 1));
}
function _M0FP221microscope0332_2dstar10metascreen18reference__metrics(input, subtract) {
  let tables;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(input, 0, input.length), 128, false, false);
      let _tmp;
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _tmp = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      const _bind$2 = _M0FPC14json10from__jsonGRPB5ArrayGRPB5ArrayGRPB5ArrayGiEEEE(_tmp, undefined);
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        tables = _ok._0;
      } else {
        const _err = _bind$2;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    return "null";
  }
  let parts;
  let _try_err$2;
  _L$2: {
    _L$3: {
      const _bind = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(subtract, 0, subtract.length), 128, false, false);
      let _tmp;
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _tmp = _ok._0;
      } else {
        const _err = _bind;
        _try_err$2 = _err._0;
        break _L$3;
      }
      const _bind$2 = _M0FPC14json10from__jsonGRPB5ArrayGRPB5ArrayGRPB5ArrayGiEEEE(_tmp, undefined);
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        parts = _ok._0;
      } else {
        const _err = _bind$2;
        _try_err$2 = _err._0;
        break _L$3;
      }
      break _L$2;
    }
    return "null";
  }
  if (_M0MPC15array5Array6lengthGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(tables) === _M0MPC15array5Array6lengthGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(parts)) {
    const _bind = tables.len;
    const _bind$2 = tables.buf;
    let _tmp = 0;
    while (true) {
      const i = _tmp;
      if (i < _bind) {
        const table = _bind$2[i];
        _L$3: {
          _L$4: {
            let base;
            _L$5: {
              const _bind$3 = _M0FP221microscope0332_2dstar10metascreen13triage__audit(new _M0TPB5ArrayGRPB5ArrayGRPB5ArrayGiEEE([table], 1));
              if (_bind$3 === undefined) {
                break _L$4;
              } else {
                const _Some = _bind$3;
                const _base = _Some;
                base = _base;
                break _L$5;
              }
            }
            let group;
            _L$6: {
              const _bind$3 = _M0FP221microscope0332_2dstar10metascreen13triage__audit(new _M0TPB5ArrayGRPB5ArrayGRPB5ArrayGiEEE([_M0MPC15array5Array2atGUisEE(parts, i)], 1));
              if (_bind$3 === undefined) {
                break _L$4;
              } else {
                const _Some = _bind$3;
                const _group = _Some;
                group = _group;
                break _L$6;
              }
            }
            const _bind$3 = _M0MP221microscope0332_2dstar10metascreen11TriageAudit7without(base, group);
            if (_bind$3 === undefined) {
              break _L$4;
            }
            break _L$3;
          }
          return "null";
        }
        _tmp = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    let base;
    _L$3: {
      const _bind$3 = _M0FP221microscope0332_2dstar10metascreen13triage__audit(tables);
      if (_bind$3 === undefined) {
        return "null";
      } else {
        const _Some = _bind$3;
        const _base = _Some;
        base = _base;
        break _L$3;
      }
    }
    let group;
    _L$4: {
      const _bind$3 = _M0FP221microscope0332_2dstar10metascreen13triage__audit(parts);
      if (_bind$3 === undefined) {
        return "null";
      } else {
        const _Some = _bind$3;
        const _group = _Some;
        group = _group;
        break _L$4;
      }
    }
    let cohort;
    _L$5: {
      const _bind$3 = _M0MP221microscope0332_2dstar10metascreen11TriageAudit7without(base, group);
      if (_bind$3 === undefined) {
        return "null";
      } else {
        const _Some = _bind$3;
        const _cohort = _Some;
        cohort = _cohort;
        break _L$5;
      }
    }
    return _M0MPC14json4Json17stringify_2einner(_M0FPC14json8to__jsonGRP221microscope0332_2dstar10metascreen16ReferenceMetricsE(_M0MP221microscope0332_2dstar10metascreen11TriageAudit7metrics(cohort)), false, 0, undefined);
  } else {
    return "null";
  }
}
function _M0FP221microscope0332_2dstar10metascreen8classify(value, unresolved) {
  if (unresolved) {
    return 2;
  }
  switch (value) {
    case 0: {
      return 0;
    }
    case 1: {
      return 1;
    }
    default: {
      return 2;
    }
  }
}
function _M0MP221microscope0332_2dstar10metascreen7Verdict4code(self) {
  switch (self) {
    case 0: {
      return "KEEP";
    }
    case 1: {
      return "EXCLUDE_SUGGESTED";
    }
    default: {
      return "REVIEW_REQUIRED";
    }
  }
}
function _M0FP221microscope0332_2dstar10metascreen6reject(code, path) {
  return new _M0DTPC16result6ResultGuRP221microscope0332_2dstar10metascreen12CompileErrorE3Err(new _M0DTPC15error5Error59microscope0332_2dstar_2fmetascreen_2eCompileError_2eInvalid(new _M0TP221microscope0332_2dstar10metascreen15ValidationError(code, path)));
}
function _M0MP221microscope0332_2dstar10metascreen9Predicate10definition(self) {
  let dose;
  _L: {
    let s;
    _L$2: {
      let lo;
      let hi;
      _L$3: {
        let n;
        _L$4: {
          switch (self.$tag) {
            case 0: {
              const _SampleAtLeast = self;
              const _n = _SampleAtLeast._0;
              n = _n;
              break _L$4;
            }
            case 1: {
              const _AgeWithinYears = self;
              const _lo = _AgeWithinYears._0;
              const _hi = _AgeWithinYears._1;
              lo = _lo;
              hi = _hi;
              break _L$3;
            }
            case 2: {
              const _DesignIs = self;
              const _s = _DesignIs._0;
              s = _s;
              break _L$2;
            }
            default: {
              const _TotalDoseAtLeastGy = self;
              const _dose = _TotalDoseAtLeastGy._0;
              dose = _dose;
              break _L;
            }
          }
        }
        return new _M0DTPC16result6ResultGUsssRPC14json4JsonsERP221microscope0332_2dstar10metascreen12CompileErrorE2Ok({ _0: "count", _1: "sample_size", _2: "greater_or_equal", _3: _M0FPC14json8to__jsonGiE(n), _4: "participants" });
      }
      return new _M0DTPC16result6ResultGUsssRPC14json4JsonsERP221microscope0332_2dstar10metascreen12CompileErrorE2Ok({ _0: "age", _1: "age_range", _2: "between", _3: _M0FPC14json8to__jsonGRPB5ArrayGiEE(new _M0TPB5ArrayGiE([lo, hi], 2)), _4: "years" });
    }
    if (_M0MPC16string10StringView6length(_M0MPC16string6String4trim(s, undefined)) === 0) {
      const _bind = _M0FP221microscope0332_2dstar10metascreen6reject("empty_design", "predicate");
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _ok._0;
      } else {
        return _bind;
      }
    }
    return new _M0DTPC16result6ResultGUsssRPC14json4JsonsERP221microscope0332_2dstar10metascreen12CompileErrorE2Ok({ _0: "design", _1: "category", _2: "equals", _3: _M0FPC14json8to__jsonGsE(s), _4: "" });
  }
  if (!_M0MPC16double6Double10is__finite(dose)) {
    const _bind = _M0FP221microscope0332_2dstar10metascreen6reject("invalid_dose", "predicate");
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  return new _M0DTPC16result6ResultGUsssRPC14json4JsonsERP221microscope0332_2dstar10metascreen12CompileErrorE2Ok({ _0: "dose", _1: "total_dose", _2: "greater_or_equal", _3: _M0FPC14json8to__jsonGdE(dose), _4: "Gy" });
}
function _M0FP221microscope0332_2dstar10metascreen11build__tree(node, rules, ids, seen, budget, depth, neg) {
  budget.val = budget.val - 1 | 0;
  if (depth > 32 || budget.val < 0) {
    const _bind = _M0FP221microscope0332_2dstar10metascreen6reject("tree_limit", "ir.tree");
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  let properties;
  _L: {
    if (node.$tag === 6) {
      const _Object = node;
      const _properties = _Object._0;
      properties = _properties;
      break _L;
    } else {
      return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen14RuleExpressionRP221microscope0332_2dstar10metascreen12CompileErrorE3Err(new _M0DTPC15error5Error59microscope0332_2dstar_2fmetascreen_2eCompileError_2eInvalid(_M0FP221microscope0332_2dstar10metascreen11build__treeN6recordS5863));
    }
  }
  _L$2: {
    let op;
    let children;
    _L$3: {
      let child;
      _L$4: {
        let id;
        _L$5: {
          if (node.$tag === 6) {
            const _Object = node;
            const _x = _Object._0;
            const _x$2 = _M0MPB3Map3getGsRPC14json4JsonE(_x, "atom");
            if (_x$2 === undefined) {
              const _x$3 = _M0MPB3Map3getGsRPC14json4JsonE(_x, "op");
              if (_x$3 === undefined) {
                break _L$2;
              } else {
                const _Some = _x$3;
                const _x$4 = _Some;
                if (_x$4.$tag === 4) {
                  const _String = _x$4;
                  const _x$5 = _String._0;
                  switch (_x$5) {
                    case "NOT": {
                      const _x$6 = _M0MPB3Map3getGsRPC14json4JsonE(_x, "child");
                      if (_x$6 === undefined) {
                        break _L$2;
                      } else {
                        const _Some$2 = _x$6;
                        const _child = _Some$2;
                        if (_M0MPB3Map6lengthGssE(properties) === 2) {
                          child = _child;
                          break _L$4;
                        } else {
                          break _L$2;
                        }
                      }
                    }
                    case "AND": {
                      const _x$7 = _M0MPB3Map3getGsRPC14json4JsonE(_x, "children");
                      if (_x$7 === undefined) {
                        break _L$2;
                      } else {
                        const _Some$2 = _x$7;
                        const _x$8 = _Some$2;
                        if (_x$8.$tag === 5) {
                          const _Array = _x$8;
                          const _children = _Array._0;
                          if (_M0MPB3Map6lengthGssE(properties) === 2 && _M0MPC15array5Array6lengthGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(_children) >= 2) {
                            op = _x$5;
                            children = _children;
                            break _L$3;
                          } else {
                            break _L$2;
                          }
                        } else {
                          break _L$2;
                        }
                      }
                    }
                    case "OR": {
                      const _x$8 = _M0MPB3Map3getGsRPC14json4JsonE(_x, "children");
                      if (_x$8 === undefined) {
                        break _L$2;
                      } else {
                        const _Some$2 = _x$8;
                        const _x$9 = _Some$2;
                        if (_x$9.$tag === 5) {
                          const _Array = _x$9;
                          const _children = _Array._0;
                          if (_M0MPB3Map6lengthGssE(properties) === 2 && _M0MPC15array5Array6lengthGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(_children) >= 2) {
                            op = _x$5;
                            children = _children;
                            break _L$3;
                          } else {
                            break _L$2;
                          }
                        } else {
                          break _L$2;
                        }
                      }
                    }
                    default: {
                      break _L$2;
                    }
                  }
                } else {
                  break _L$2;
                }
              }
            } else {
              const _Some = _x$2;
              const _x$3 = _Some;
              if (_x$3.$tag === 4) {
                const _String = _x$3;
                const _id = _String._0;
                if (_M0MPB3Map6lengthGssE(properties) === 1) {
                  id = _id;
                  break _L$5;
                } else {
                  const _x$4 = _M0MPB3Map3getGsRPC14json4JsonE(_x, "op");
                  if (_x$4 === undefined) {
                    break _L$2;
                  } else {
                    const _Some$2 = _x$4;
                    const _x$5 = _Some$2;
                    if (_x$5.$tag === 4) {
                      const _String$2 = _x$5;
                      const _x$6 = _String$2._0;
                      switch (_x$6) {
                        case "NOT": {
                          const _x$7 = _M0MPB3Map3getGsRPC14json4JsonE(_x, "child");
                          if (_x$7 === undefined) {
                            break _L$2;
                          } else {
                            const _Some$3 = _x$7;
                            const _child = _Some$3;
                            if (_M0MPB3Map6lengthGssE(properties) === 2) {
                              child = _child;
                              break _L$4;
                            } else {
                              break _L$2;
                            }
                          }
                        }
                        case "AND": {
                          const _x$8 = _M0MPB3Map3getGsRPC14json4JsonE(_x, "children");
                          if (_x$8 === undefined) {
                            break _L$2;
                          } else {
                            const _Some$3 = _x$8;
                            const _x$9 = _Some$3;
                            if (_x$9.$tag === 5) {
                              const _Array = _x$9;
                              const _children = _Array._0;
                              if (_M0MPB3Map6lengthGssE(properties) === 2 && _M0MPC15array5Array6lengthGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(_children) >= 2) {
                                op = _x$6;
                                children = _children;
                                break _L$3;
                              } else {
                                break _L$2;
                              }
                            } else {
                              break _L$2;
                            }
                          }
                        }
                        case "OR": {
                          const _x$9 = _M0MPB3Map3getGsRPC14json4JsonE(_x, "children");
                          if (_x$9 === undefined) {
                            break _L$2;
                          } else {
                            const _Some$3 = _x$9;
                            const _x$10 = _Some$3;
                            if (_x$10.$tag === 5) {
                              const _Array = _x$10;
                              const _children = _Array._0;
                              if (_M0MPB3Map6lengthGssE(properties) === 2 && _M0MPC15array5Array6lengthGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(_children) >= 2) {
                                op = _x$6;
                                children = _children;
                                break _L$3;
                              } else {
                                break _L$2;
                              }
                            } else {
                              break _L$2;
                            }
                          }
                        }
                        default: {
                          break _L$2;
                        }
                      }
                    } else {
                      break _L$2;
                    }
                  }
                }
              } else {
                const _x$4 = _M0MPB3Map3getGsRPC14json4JsonE(_x, "op");
                if (_x$4 === undefined) {
                  break _L$2;
                } else {
                  const _Some$2 = _x$4;
                  const _x$5 = _Some$2;
                  if (_x$5.$tag === 4) {
                    const _String = _x$5;
                    const _x$6 = _String._0;
                    switch (_x$6) {
                      case "NOT": {
                        const _x$7 = _M0MPB3Map3getGsRPC14json4JsonE(_x, "child");
                        if (_x$7 === undefined) {
                          break _L$2;
                        } else {
                          const _Some$3 = _x$7;
                          const _child = _Some$3;
                          if (_M0MPB3Map6lengthGssE(properties) === 2) {
                            child = _child;
                            break _L$4;
                          } else {
                            break _L$2;
                          }
                        }
                      }
                      case "AND": {
                        const _x$8 = _M0MPB3Map3getGsRPC14json4JsonE(_x, "children");
                        if (_x$8 === undefined) {
                          break _L$2;
                        } else {
                          const _Some$3 = _x$8;
                          const _x$9 = _Some$3;
                          if (_x$9.$tag === 5) {
                            const _Array = _x$9;
                            const _children = _Array._0;
                            if (_M0MPB3Map6lengthGssE(properties) === 2 && _M0MPC15array5Array6lengthGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(_children) >= 2) {
                              op = _x$6;
                              children = _children;
                              break _L$3;
                            } else {
                              break _L$2;
                            }
                          } else {
                            break _L$2;
                          }
                        }
                      }
                      case "OR": {
                        const _x$9 = _M0MPB3Map3getGsRPC14json4JsonE(_x, "children");
                        if (_x$9 === undefined) {
                          break _L$2;
                        } else {
                          const _Some$3 = _x$9;
                          const _x$10 = _Some$3;
                          if (_x$10.$tag === 5) {
                            const _Array = _x$10;
                            const _children = _Array._0;
                            if (_M0MPB3Map6lengthGssE(properties) === 2 && _M0MPC15array5Array6lengthGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(_children) >= 2) {
                              op = _x$6;
                              children = _children;
                              break _L$3;
                            } else {
                              break _L$2;
                            }
                          } else {
                            break _L$2;
                          }
                        }
                      }
                      default: {
                        break _L$2;
                      }
                    }
                  } else {
                    break _L$2;
                  }
                }
              }
            }
          } else {
            break _L$2;
          }
        }
        let i;
        _L$6: {
          const _bind = _M0MPB3Map3getGsiE(ids, id);
          if (_bind === undefined) {
            return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen14RuleExpressionRP221microscope0332_2dstar10metascreen12CompileErrorE3Err(new _M0DTPC15error5Error59microscope0332_2dstar_2fmetascreen_2eCompileError_2eInvalid(new _M0TP221microscope0332_2dstar10metascreen15ValidationError("unknown_rule", id)));
          } else {
            const _Some = _bind;
            const _i = _Some;
            i = _i;
            break _L$6;
          }
        }
        const r = _M0MPC15array5Array2atGUisEE(rules, i);
        if (!r.required || _M0IP016_24default__implPB2Eq10not__equalGbE(r.direction === "exclude", neg)) {
          const _bind = _M0FP221microscope0332_2dstar10metascreen6reject("invalid_polarity_or_membership", id);
          if (_bind.$tag === 1) {
            const _ok = _bind;
            _ok._0;
          } else {
            return _bind;
          }
        }
        _M0MPB3Map3setGibE(seen, i, true);
        return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen14RuleExpressionRP221microscope0332_2dstar10metascreen12CompileErrorE2Ok(new _M0DTP221microscope0332_2dstar10metascreen14RuleExpression4Atom(i));
      }
      const _bind = _M0FP221microscope0332_2dstar10metascreen11build__tree(child, rules, ids, seen, budget, depth + 1 | 0, !neg);
      let _tmp;
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _tmp = _ok._0;
      } else {
        return _bind;
      }
      return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen14RuleExpressionRP221microscope0332_2dstar10metascreen12CompileErrorE2Ok(new _M0DTP221microscope0332_2dstar10metascreen14RuleExpression9Composite(new _M0DTP221microscope0332_2dstar10metascreen18CompositeCriterion3Not(_tmp)));
    }
    const compiled = new _M0TPB5ArrayGRP221microscope0332_2dstar10metascreen14RuleExpressionE([], 0);
    const _bind = children.len;
    const _bind$2 = children.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const child = _bind$2[_];
        const _bind$3 = _M0FP221microscope0332_2dstar10metascreen11build__tree(child, rules, ids, seen, budget, depth + 1 | 0, neg);
        let _tmp$2;
        if (_bind$3.$tag === 1) {
          const _ok = _bind$3;
          _tmp$2 = _ok._0;
        } else {
          return _bind$3;
        }
        _M0MPC15array5Array4pushGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(compiled, _tmp$2);
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen14RuleExpressionRP221microscope0332_2dstar10metascreen12CompileErrorE2Ok(new _M0DTP221microscope0332_2dstar10metascreen14RuleExpression9Composite(op === "AND" ? new _M0DTP221microscope0332_2dstar10metascreen18CompositeCriterion3And(compiled) : new _M0DTP221microscope0332_2dstar10metascreen18CompositeCriterion2Or(compiled)));
  }
  return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen14RuleExpressionRP221microscope0332_2dstar10metascreen12CompileErrorE3Err(new _M0DTPC15error5Error59microscope0332_2dstar_2fmetascreen_2eCompileError_2eInvalid(_M0FP221microscope0332_2dstar10metascreen11build__treeN6recordS5862));
}
function _M0FP221microscope0332_2dstar10metascreen9mandatory(tree, neg, into) {
  let _tmp = tree;
  let _tmp$2 = neg;
  let _tmp$3 = into;
  _L: while (true) {
    const tree$2 = _tmp;
    const neg$2 = _tmp$2;
    const into$2 = _tmp$3;
    let xs;
    _L$2: {
      let xs$2;
      _L$3: {
        let child;
        _L$4: {
          let i;
          _L$5: {
            if (tree$2.$tag === 0) {
              const _Atom = tree$2;
              const _i = _Atom._0;
              i = _i;
              break _L$5;
            } else {
              const _Composite = tree$2;
              const _x = _Composite._0;
              switch (_x.$tag) {
                case 2: {
                  const _Not = _x;
                  const _child = _Not._0;
                  child = _child;
                  break _L$4;
                }
                case 0: {
                  const _And = _x;
                  const _xs = _And._0;
                  if (!neg$2) {
                    xs$2 = _xs;
                    break _L$3;
                  } else {
                    return;
                  }
                }
                default: {
                  const _Or = _x;
                  const _xs$2 = _Or._0;
                  if (neg$2) {
                    xs = _xs$2;
                    break _L$2;
                  } else {
                    return;
                  }
                }
              }
            }
          }
          _M0MPB3Map3setGibE(into$2, i, neg$2);
          return;
        }
        _tmp = child;
        _tmp$2 = !neg$2;
        continue;
      }
      const _bind = xs$2.len;
      const _bind$2 = xs$2.buf;
      let _tmp$4 = 0;
      while (true) {
        const _ = _tmp$4;
        if (_ < _bind) {
          const x = _bind$2[_];
          _M0FP221microscope0332_2dstar10metascreen9mandatory(x, neg$2, into$2);
          _tmp$4 = _ + 1 | 0;
          continue;
        } else {
          return;
        }
      }
    }
    const _bind = xs.len;
    const _bind$2 = xs.buf;
    let _tmp$4 = 0;
    while (true) {
      const _ = _tmp$4;
      if (_ < _bind) {
        const x = _bind$2[_];
        _M0FP221microscope0332_2dstar10metascreen9mandatory(x, neg$2, into$2);
        _tmp$4 = _ + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0FP221microscope0332_2dstar10metascreen13allowed__text(r, neg) {
  _L: {
    let v;
    _L$2: {
      let v$2;
      _L$3: {
        const _bind = r.op;
        const _bind$2 = r.value;
        switch (_bind) {
          case "equals": {
            if (neg === false) {
              v$2 = _bind$2;
              break _L$3;
            } else {
              break _L;
            }
          }
          case "not_equals": {
            if (neg === true) {
              v$2 = _bind$2;
              break _L$3;
            } else {
              break _L;
            }
          }
          case "in_set": {
            if (neg === false) {
              if (_bind$2.$tag === 5) {
                const _Array = _bind$2;
                const _v = _Array._0;
                v = _v;
                break _L$2;
              } else {
                break _L;
              }
            } else {
              break _L;
            }
          }
          case "not_in_set": {
            if (neg === true) {
              if (_bind$2.$tag === 5) {
                const _Array = _bind$2;
                const _v = _Array._0;
                v = _v;
                break _L$2;
              } else {
                break _L;
              }
            } else {
              break _L;
            }
          }
          default: {
            break _L;
          }
        }
      }
      return new _M0TPB5ArrayGRPC14json4JsonE([v$2], 1);
    }
    return v;
  }
  return undefined;
}
function _M0FP221microscope0332_2dstar10metascreen5scale(field, unit) {
  _L: {
    _L$2: {
      _L$3: {
        _L$4: {
          _L$5: {
            _L$6: {
              _L$7: {
                _L$8: {
                  switch (field) {
                    case "count": {
                      switch (unit) {
                        case "": {
                          break _L$8;
                        }
                        case "人": {
                          break _L$8;
                        }
                        case "例": {
                          break _L$8;
                        }
                        case "participants": {
                          break _L$8;
                        }
                        default: {
                          break _L;
                        }
                      }
                    }
                    case "dose": {
                      switch (unit) {
                        case "Gy": {
                          return _M0FP221microscope0332_2dstar10metascreen5scaleN6constrS6019;
                        }
                        case "cGy": {
                          return _M0FP221microscope0332_2dstar10metascreen5scaleN6constrS6021;
                        }
                        case "mGy": {
                          return _M0FP221microscope0332_2dstar10metascreen5scaleN6constrS6023;
                        }
                        case "g": {
                          return _M0FP221microscope0332_2dstar10metascreen5scaleN6constrS6025;
                        }
                        case "mg": {
                          return _M0FP221microscope0332_2dstar10metascreen5scaleN6constrS6027;
                        }
                        case "µg": {
                          break _L$7;
                        }
                        case "μg": {
                          break _L$7;
                        }
                        case "ug": {
                          break _L$7;
                        }
                        case "mg/kg": {
                          return _M0FP221microscope0332_2dstar10metascreen5scaleN6constrS6029;
                        }
                        case "µg/kg": {
                          break _L$6;
                        }
                        case "ug/kg": {
                          break _L$6;
                        }
                        default: {
                          break _L;
                        }
                      }
                    }
                    case "age": {
                      switch (unit) {
                        case "年": {
                          break _L$5;
                        }
                        case "岁": {
                          break _L$5;
                        }
                        case "year": {
                          break _L$5;
                        }
                        case "years": {
                          break _L$5;
                        }
                        case "月": {
                          break _L$4;
                        }
                        case "个月": {
                          break _L$4;
                        }
                        case "month": {
                          break _L$4;
                        }
                        case "months": {
                          break _L$4;
                        }
                        case "周": {
                          break _L$3;
                        }
                        case "week": {
                          break _L$3;
                        }
                        case "weeks": {
                          break _L$3;
                        }
                        case "天": {
                          break _L$2;
                        }
                        case "day": {
                          break _L$2;
                        }
                        case "days": {
                          break _L$2;
                        }
                        default: {
                          break _L;
                        }
                      }
                    }
                    case "duration": {
                      switch (unit) {
                        case "年": {
                          break _L$5;
                        }
                        case "岁": {
                          break _L$5;
                        }
                        case "year": {
                          break _L$5;
                        }
                        case "years": {
                          break _L$5;
                        }
                        case "月": {
                          break _L$4;
                        }
                        case "个月": {
                          break _L$4;
                        }
                        case "month": {
                          break _L$4;
                        }
                        case "months": {
                          break _L$4;
                        }
                        case "周": {
                          break _L$3;
                        }
                        case "week": {
                          break _L$3;
                        }
                        case "weeks": {
                          break _L$3;
                        }
                        case "天": {
                          break _L$2;
                        }
                        case "day": {
                          break _L$2;
                        }
                        case "days": {
                          break _L$2;
                        }
                        default: {
                          break _L;
                        }
                      }
                    }
                    case "proportion": {
                      switch (unit) {
                        case "%": {
                          return _M0FP221microscope0332_2dstar10metascreen5scaleN6constrS6031;
                        }
                        case "1": {
                          return _M0FP221microscope0332_2dstar10metascreen5scaleN6constrS6033;
                        }
                        default: {
                          break _L;
                        }
                      }
                    }
                    default: {
                      break _L;
                    }
                  }
                }
                return _M0FP221microscope0332_2dstar10metascreen5scaleN6constrS6017;
              }
              return _M0FP221microscope0332_2dstar10metascreen5scaleN6constrS6015;
            }
            return _M0FP221microscope0332_2dstar10metascreen5scaleN6constrS6013;
          }
          return _M0FP221microscope0332_2dstar10metascreen5scaleN6constrS6011;
        }
        return _M0FP221microscope0332_2dstar10metascreen5scaleN6constrS6009;
      }
      return _M0FP221microscope0332_2dstar10metascreen5scaleN6constrS6007;
    }
    return _M0FP221microscope0332_2dstar10metascreen5scaleN6constrS6005;
  }
  return undefined;
}
function _M0FP221microscope0332_2dstar10metascreen6scaled(field, unit, x) {
  if (_M0MPC16double6Double10is__finite(x) && x >= 0) {
    let factor;
    _L: {
      const _bind = _M0FP221microscope0332_2dstar10metascreen5scale(field, unit);
      if (_bind === undefined) {
        return _M0DTPC16option6OptionGdE4None__;
      } else {
        const _Some = _bind;
        const _x = _Some;
        const _factor = _x._1;
        factor = _factor;
        break _L;
      }
    }
    if (field === "count" && _M0MPC16double6Double5floor(x) !== x) {
      return _M0DTPC16option6OptionGdE4None__;
    }
    if (field === "proportion" && x * (factor + 0) > 100) {
      return _M0DTPC16option6OptionGdE4None__;
    }
    const micro = _M0MPC16double6Double5round(x * 1000000);
    const base = micro * (factor + 0);
    return base > 9007199254740991 || micro / 1000000 !== x ? _M0DTPC16option6OptionGdE4None__ : new _M0DTPC16option6OptionGdE4Some(base);
  } else {
    return _M0DTPC16option6OptionGdE4None__;
  }
}
function _M0FP221microscope0332_2dstar10metascreen12value__range(field, unit, value) {
  let low;
  let high;
  _L: {
    _L$2: {
      let a;
      let b;
      _L$3: {
        let n;
        _L$4: {
          switch (value.$tag) {
            case 3: {
              const _Number = value;
              const _n = _Number._0;
              n = _n;
              break _L$4;
            }
            case 5: {
              const _Array = value;
              const _x = _Array._0;
              if (_x.len === 2) {
                const _bind = 0;
                const _x$2 = _x.buf[_bind];
                if (_x$2.$tag === 3) {
                  const _Number$2 = _x$2;
                  const _a = _Number$2._0;
                  const _bind$2 = 1;
                  const _x$3 = _x.buf[_bind$2];
                  if (_x$3.$tag === 3) {
                    const _Number$3 = _x$3;
                    const _b = _Number$3._0;
                    if (_a <= _b) {
                      a = _a;
                      b = _b;
                      break _L$3;
                    } else {
                      break _L$2;
                    }
                  } else {
                    break _L$2;
                  }
                } else {
                  break _L$2;
                }
              } else {
                break _L$2;
              }
            }
            default: {
              break _L$2;
            }
          }
        }
        low = n;
        high = n;
        break _L;
      }
      low = a;
      high = b;
      break _L;
    }
    return undefined;
  }
  _L$2: {
    let a;
    let b;
    _L$3: {
      const _bind = _M0FP221microscope0332_2dstar10metascreen6scaled(field, unit, low);
      const _bind$2 = _M0FP221microscope0332_2dstar10metascreen6scaled(field, unit, high);
      if (_bind.$tag === 1) {
        const _Some = _bind;
        const _a = _Some._0;
        if (_bind$2.$tag === 1) {
          const _Some$2 = _bind$2;
          const _b = _Some$2._0;
          a = _a;
          b = _b;
          break _L$3;
        } else {
          break _L$2;
        }
      } else {
        break _L$2;
      }
    }
    return { _0: a, _1: b };
  }
  return undefined;
}
function _M0FP221microscope0332_2dstar10metascreen19numeric__constraint(r, neg) {
  let a;
  let b;
  _L: {
    const _bind = _M0FP221microscope0332_2dstar10metascreen12value__range(r.field, r.unit, r.value);
    if (_bind === undefined) {
      return undefined;
    } else {
      const _Some = _bind;
      const _x = _Some;
      const _a = _x._0;
      const _b = _x._1;
      a = _a;
      b = _b;
      break _L;
    }
  }
  let op;
  if (neg) {
    const _bind = r.op;
    switch (_bind) {
      case "greater_than": {
        op = "less_or_equal";
        break;
      }
      case "greater_or_equal": {
        op = "less_than";
        break;
      }
      case "less_than": {
        op = "greater_or_equal";
        break;
      }
      case "less_or_equal": {
        op = "greater_than";
        break;
      }
      case "not_equals": {
        op = "equals";
        break;
      }
      default: {
        op = "";
      }
    }
  } else {
    op = r.op;
  }
  const infinity = 1e+020;
  _L$2: {
    switch (op) {
      case "greater_than": {
        return { _0: a, _1: false, _2: infinity, _3: true };
      }
      case "greater_or_equal": {
        return { _0: a, _1: true, _2: infinity, _3: true };
      }
      case "less_than": {
        return { _0: -infinity, _1: true, _2: a, _3: false };
      }
      case "less_or_equal": {
        return { _0: -infinity, _1: true, _2: a, _3: true };
      }
      case "equals": {
        break _L$2;
      }
      case "between": {
        break _L$2;
      }
      default: {
        return undefined;
      }
    }
  }
  return { _0: a, _1: true, _2: b, _3: true };
}
function _M0FP221microscope0332_2dstar10metascreen8quantity(field) {
  return _M0MPC15array5Array8containsGsE(new _M0TPB5ArrayGsE(["age", "count", "duration", "dose", "proportion"], 5), field);
}
function _M0FP221microscope0332_2dstar10metascreen14rule__conflict(a, na, b, nb) {
  _L: {
    _L$2: {
      const _bind = a.scope;
      if (_bind === undefined) {
        break _L$2;
      } else {
        if (_M0IP016_24default__implPB2Eq10not__equalGORP221microscope0332_2dstar10metascreen5ScopeE(a.scope, b.scope)) {
          break _L$2;
        } else {
          if (_M0IP016_24default__implPB2Eq10not__equalGsE(a.field, b.field)) {
            break _L$2;
          } else {
            if (_M0IP016_24default__implPB2Eq10not__equalGsE(a.stage, b.stage)) {
              break _L$2;
            } else {
              if (a.caseReview) {
                break _L$2;
              } else {
                if (b.caseReview) {
                  break _L$2;
                } else {
                  if (a.mode === "semantic") {
                    break _L$2;
                  } else {
                    if (b.mode === "semantic") {
                      break _L$2;
                    } else {
                      if (a.op === "semantic_match") {
                        break _L$2;
                      } else {
                        if (b.op === "semantic_match") {
                          break _L$2;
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
    return false;
  }
  if (a.op === b.op && (a.unit === b.unit && (_M0IPC14json4JsonPB2Eq5equal(a.value, b.value) && _M0IP016_24default__implPB2Eq10not__equalGbE(na, nb)))) {
    return true;
  }
  if (_M0FP221microscope0332_2dstar10metascreen8quantity(a.field) && _M0IPC16option6OptionPB2Eq5equalGsE(_M0MPC16option6Option3mapGUsiEsE(_M0FP221microscope0332_2dstar10metascreen5scale(a.field, a.unit), (x) => x._0), _M0MPC16option6Option3mapGUsiEsE(_M0FP221microscope0332_2dstar10metascreen5scale(b.field, b.unit), (x) => x._0))) {
    let ahc;
    let alc;
    let al;
    let ah;
    let bh;
    let bl;
    let blc;
    let bhc;
    _L$2: {
      _L$3: {
        const _bind = _M0FP221microscope0332_2dstar10metascreen19numeric__constraint(a, na);
        const _bind$2 = _M0FP221microscope0332_2dstar10metascreen19numeric__constraint(b, nb);
        if (_bind === undefined) {
        } else {
          const _Some = _bind;
          const _x = _Some;
          const _al = _x._0;
          const _alc = _x._1;
          const _ah = _x._2;
          const _ahc = _x._3;
          if (_bind$2 === undefined) {
          } else {
            const _Some$2 = _bind$2;
            const _x$2 = _Some$2;
            const _bl = _x$2._0;
            const _blc = _x$2._1;
            const _bh = _x$2._2;
            const _bhc = _x$2._3;
            ahc = _ahc;
            alc = _alc;
            al = _al;
            ah = _ah;
            bh = _bh;
            bl = _bl;
            blc = _blc;
            bhc = _bhc;
            break _L$3;
          }
        }
        break _L$2;
      }
      return ah < bl || (bh < al || (ah === bl && !(ahc && blc) || bh === al && !(bhc && alc)));
    }
  }
  if (!_M0FP221microscope0332_2dstar10metascreen8quantity(a.field)) {
    let xs;
    let ys;
    _L$2: {
      _L$3: {
        const _bind = _M0FP221microscope0332_2dstar10metascreen13allowed__text(a, na);
        const _bind$2 = _M0FP221microscope0332_2dstar10metascreen13allowed__text(b, nb);
        if (_bind === undefined) {
        } else {
          const _Some = _bind;
          const _xs = _Some;
          if (_bind$2 === undefined) {
          } else {
            const _Some$2 = _bind$2;
            const _ys = _Some$2;
            xs = _xs;
            ys = _ys;
            break _L$3;
          }
        }
        break _L$2;
      }
      return !_M0MPB4Iter3anyGRPC14json4JsonE(_M0MPC15array5Array4iterGRPC14json4JsonE(xs), (x) => _M0MPC15array5Array8containsGRPC14json4JsonE(ys, x));
    }
  }
  return false;
}
function _M0FP221microscope0332_2dstar10metascreen9valid__id(s) {
  if (s.length === 0 || s.length > 64) {
    return false;
  }
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < s.length) {
      const c = i >>> 0 < s.length ? s.charCodeAt(i) : $oob();
      const alpha = c >= 65 && c <= 90 || c >= 97 && c <= 122;
      if (!alpha && !(i > 0 && (c >= 48 && c <= 57 || (c === 95 || c === 45)))) {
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
function _M0FP221microscope0332_2dstar10metascreen15finish__program(rules, ids, codes, labels, expression) {
  const _bind = [];
  const tags = _M0MPB3Map3MapGsRP221microscope0332_2dstar10metascreen3TagE(new _M0TPB9ArrayViewGUsRP221microscope0332_2dstar10metascreen3TagEE(_bind, 0, 0), undefined);
  const _bind$2 = labels.len;
  const _bind$3 = labels.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const t = _bind$3[_];
      if (_M0MPB3Map8containsGsRP221microscope0332_2dstar10metascreen3TagE(tags, t.reasonCode) || (!_M0FP221microscope0332_2dstar10metascreen9valid__id(t.reasonCode) || (!_M0MPC15array5Array8containsGsE(new _M0TPB5ArrayGsE(["enabled", "disabled", "suggested"], 3), t.status) || (t.priority < 1 || (t.priority > 9999 || (_M0MPC15array5Array6lengthGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(t.relatedCriterionIds) === 0 || !_M0MPB4Iter3allGsE(_M0MPC15array5Array4iterGRPC14json4JsonE(t.relatedCriterionIds), (id) => _M0MPB3Map8containsGsiE(ids, id)))))))) {
        const _bind$4 = _M0FP221microscope0332_2dstar10metascreen6reject("invalid_tag", t.reasonCode);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
      }
      let owner;
      _L: {
        const _bind$4 = _M0MPB3Map3getGsiE(codes, t.reasonCode);
        if (_bind$4 === undefined) {
          return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen7ProgramRP221microscope0332_2dstar10metascreen12CompileErrorE3Err(new _M0DTPC15error5Error59microscope0332_2dstar_2fmetascreen_2eCompileError_2eInvalid(new _M0TP221microscope0332_2dstar10metascreen15ValidationError("invalid_tag", t.reasonCode)));
        } else {
          const _Some = _bind$4;
          const _owner = _Some;
          owner = _owner;
          break _L;
        }
      }
      if (!_M0MPC15array5Array8containsGsE(t.relatedCriterionIds, _M0MPC15array5Array2atGUisEE(rules, owner).id)) {
        const _bind$4 = _M0FP221microscope0332_2dstar10metascreen6reject("invalid_tag_link", t.reasonCode);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          return _bind$4;
        }
      }
      const _bind$4 = [];
      const distinct = _M0MPB3Map3MapGsbE(new _M0TPB9ArrayViewGUsbEE(_bind$4, 0, 0), undefined);
      const _bind$5 = t.relatedCriterionIds;
      const _bind$6 = _bind$5.len;
      const _bind$7 = _bind$5.buf;
      let _tmp$2 = 0;
      while (true) {
        const _$2 = _tmp$2;
        if (_$2 < _bind$6) {
          const id = _bind$7[_$2];
          if (_M0MPB3Map8containsGsbE(distinct, id)) {
            const _bind$8 = _M0FP221microscope0332_2dstar10metascreen6reject("invalid_tag_link", t.reasonCode);
            if (_bind$8.$tag === 1) {
              const _ok = _bind$8;
              _ok._0;
            } else {
              return _bind$8;
            }
          }
          _M0MPB3Map3setGsbE(distinct, id, true);
          _tmp$2 = _$2 + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _M0MPB3Map3setGsRP221microscope0332_2dstar10metascreen3TagE(tags, t.reasonCode, t);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$4 = [];
  const seen = _M0MPB3Map3MapGibE(new _M0TPB9ArrayViewGUibEE(_bind$4, 0, 0), undefined);
  const _bind$5 = _M0FP221microscope0332_2dstar10metascreen11build__tree(expression, rules, ids, seen, _M0MPC13ref3Ref3RefGiE(2048), 0, false);
  let tree;
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    tree = _ok._0;
  } else {
    return _bind$5;
  }
  const _bind$6 = rules.len;
  const _bind$7 = rules.buf;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < _bind$6) {
      const r = _bind$7[i];
      if (r.required && !_M0MPB3Map8containsGibE(seen, i)) {
        const _bind$8 = _M0FP221microscope0332_2dstar10metascreen6reject("missing_required_rule", r.id);
        if (_bind$8.$tag === 1) {
          const _ok = _bind$8;
          _ok._0;
        } else {
          return _bind$8;
        }
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$8 = [];
  const forced = _M0MPB3Map3MapGibE(new _M0TPB9ArrayViewGUibEE(_bind$8, 0, 0), undefined);
  _M0FP221microscope0332_2dstar10metascreen9mandatory(tree, false, forced);
  const _it = _M0MPB3Map5iter2GibE(forced);
  while (true) {
    let i;
    let ni;
    _L: {
      const _bind$9 = _M0MPB5Iter24nextGibE(_it);
      if (_bind$9 === undefined) {
        break;
      } else {
        const _Some = _bind$9;
        const _x = _Some;
        const _i = _x._0;
        const _ni = _x._1;
        i = _i;
        ni = _ni;
        break _L;
      }
    }
    const _it$2 = _M0MPB3Map5iter2GibE(forced);
    while (true) {
      let j;
      let nj;
      _L$2: {
        const _bind$9 = _M0MPB5Iter24nextGibE(_it$2);
        if (_bind$9 === undefined) {
          break;
        } else {
          const _Some = _bind$9;
          const _x = _Some;
          const _j = _x._0;
          const _nj = _x._1;
          j = _j;
          nj = _nj;
          break _L$2;
        }
      }
      if (j > i && _M0FP221microscope0332_2dstar10metascreen14rule__conflict(_M0MPC15array5Array2atGUisEE(rules, i), ni, _M0MPC15array5Array2atGUisEE(rules, j), nj)) {
        const _bind$9 = _M0FP221microscope0332_2dstar10metascreen6reject("rule_conflict", `${_M0MPC15array5Array2atGUisEE(rules, i).id}/${_M0MPC15array5Array2atGUisEE(rules, j).id}`);
        if (_bind$9.$tag === 1) {
          const _ok = _bind$9;
          _ok._0;
        } else {
          return _bind$9;
        }
      }
      continue;
    }
    continue;
  }
  return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen7ProgramRP221microscope0332_2dstar10metascreen12CompileErrorE2Ok(new _M0TP221microscope0332_2dstar10metascreen7Program(rules, tree, tags));
}
function _M0FP221microscope0332_2dstar10metascreen11measure__ok(field, m) {
  switch (field) {
    case "age": {
      return _M0MPC15array5Array8containsGsE(new _M0TPB5ArrayGsE(["age_range", "mean_age", "minimum_age", "maximum_age"], 4), m);
    }
    case "dose": {
      return _M0MPC15array5Array8containsGsE(new _M0TPB5ArrayGsE(["total_dose", "fraction_dose", "single_dose"], 3), m);
    }
    case "count": {
      return _M0MPC15array5Array8containsGsE(new _M0TPB5ArrayGsE(["sample_size"], 1), m);
    }
    case "duration": {
      return _M0MPC15array5Array8containsGsE(new _M0TPB5ArrayGsE(["median_followup", "minimum_followup", "mean_followup", "elapsed_duration"], 4), m);
    }
    case "proportion": {
      return m === "proportion";
    }
    case "other": {
      return _M0MPC15array5Array8containsGsE(new _M0TPB5ArrayGsE(["date", "time", "category", "concept"], 4), m);
    }
    default: {
      return _M0MPC15array5Array8containsGsE(new _M0TPB5ArrayGsE(["category", "concept"], 2), m);
    }
  }
}
function _M0FP221microscope0332_2dstar10metascreen6digits(s, start, len) {
  const n = new _M0TPB8MutLocalGiE(0);
  let _tmp = start;
  while (true) {
    const i = _tmp;
    if (i < (start + len | 0)) {
      const c = i >>> 0 < s.length ? s.charCodeAt(i) : $oob();
      if (c < 48 || c > 57) {
        return -1;
      }
      n.val = ((Math.imul(n.val, 10) | 0) + c | 0) - 48 | 0;
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return n.val;
}
function _M0FP221microscope0332_2dstar10metascreen8temporal(measure, s) {
  if (measure === "time") {
    if (s.length === 8 && ((2 >>> 0 < s.length ? s.charCodeAt(2) : $oob()) === 58 && (5 >>> 0 < s.length ? s.charCodeAt(5) : $oob()) === 58)) {
      const h = _M0FP221microscope0332_2dstar10metascreen6digits(s, 0, 2);
      const m = _M0FP221microscope0332_2dstar10metascreen6digits(s, 3, 2);
      const sec = _M0FP221microscope0332_2dstar10metascreen6digits(s, 6, 2);
      return h >= 0 && (h < 24 && (m >= 0 && (m < 60 && (sec >= 0 && sec < 60))));
    } else {
      return false;
    }
  }
  if (measure === "date" && (s.length === 10 && ((4 >>> 0 < s.length ? s.charCodeAt(4) : $oob()) === 45 && (7 >>> 0 < s.length ? s.charCodeAt(7) : $oob()) === 45))) {
    const y = _M0FP221microscope0332_2dstar10metascreen6digits(s, 0, 4);
    const m = _M0FP221microscope0332_2dstar10metascreen6digits(s, 5, 2);
    const d = _M0FP221microscope0332_2dstar10metascreen6digits(s, 8, 2);
    let last;
    switch (m) {
      case 2: {
        let _tmp;
        if (4 === 0) {
          $panic();
        }
        if ((y % 4 | 0) === 0) {
          let _tmp$2;
          if (100 === 0) {
            $panic();
          }
          if ((y % 100 | 0) !== 0) {
            _tmp$2 = true;
          } else {
            if (400 === 0) {
              $panic();
            }
            _tmp$2 = (y % 400 | 0) === 0;
          }
          _tmp = _tmp$2;
        } else {
          _tmp = false;
        }
        if (_tmp) {
          last = 29;
        } else {
          last = 28;
        }
        break;
      }
      case 4: {
        last = 30;
        break;
      }
      case 6: {
        last = 30;
        break;
      }
      case 9: {
        last = 30;
        break;
      }
      case 11: {
        last = 30;
        break;
      }
      default: {
        last = 31;
      }
    }
    return y > 0 && (m >= 1 && (m <= 12 && (d >= 1 && d <= last)));
  } else {
    return false;
  }
}
function _M0FP221microscope0332_2dstar10metascreen15temporal__scope(s) {
  _L: {
    let m;
    _L$2: {
      if (s === undefined) {
        break _L;
      } else {
        const _Some = s;
        const _x = _Some;
        const _x$2 = _x.measure;
        switch (_x$2) {
          case "date": {
            m = _x$2;
            break _L$2;
          }
          case "time": {
            m = _x$2;
            break _L$2;
          }
          default: {
            break _L;
          }
        }
      }
    }
    return m;
  }
  return undefined;
}
function _M0FP221microscope0332_2dstar10metascreen16legal__predicate(r) {
  let s;
  _L: {
    _L$2: {
      const _bind = r.scope;
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const _s = _Some;
        s = _s;
        break _L$2;
      }
      break _L;
    }
    if (!_M0FP221microscope0332_2dstar10metascreen11measure__ok(r.field, s.measure)) {
      return false;
    }
    if (_M0MPC15array5Array8containsGsE(new _M0TPB5ArrayGsE(["contains_concept", "not_contains_concept"], 2), r.op) && _M0IP016_24default__implPB2Eq10not__equalGsE(s.measure, "concept")) {
      return false;
    }
    if (_M0MPC15array5Array8containsGsE(new _M0TPB5ArrayGsE(["equals", "not_equals", "in_set", "not_in_set"], 4), r.op) && s.measure === "concept") {
      return false;
    }
  }
  if (_M0IP016_24default__implPB2Eq10not__equalGsE(r.unit, "")) {
    const _bind = _M0FP221microscope0332_2dstar10metascreen5scale(r.field, r.unit);
    if (_bind === undefined) {
      return false;
    }
  }
  _L$2: {
    _L$3: {
      _L$4: {
        const _bind = r.op;
        switch (_bind) {
          case "semantic_match": {
            const _bind$2 = r.value;
            if (_bind$2.$tag === 4) {
              return true;
            } else {
              return false;
            }
          }
          case "exists": {
            const _bind$3 = r.value;
            switch (_bind$3.$tag) {
              case 1: {
                return true;
              }
              case 2: {
                return true;
              }
              default: {
                return false;
              }
            }
          }
          case "contains_concept": {
            break _L$4;
          }
          case "not_contains_concept": {
            break _L$4;
          }
          case "in_set": {
            break _L$3;
          }
          case "not_in_set": {
            break _L$3;
          }
          case "equals": {
            break _L$2;
          }
          case "not_equals": {
            break _L$2;
          }
          case "between": {
            break _L$2;
          }
          case "greater_than": {
            break _L$2;
          }
          case "less_than": {
            break _L$2;
          }
          case "less_or_equal": {
            break _L$2;
          }
          case "greater_or_equal": {
            break _L$2;
          }
          default: {
            return false;
          }
        }
      }
      if (r.mode === "semantic" || !_M0FP221microscope0332_2dstar10metascreen8quantity(r.field)) {
        const _bind = r.value;
        let _tmp;
        if (_bind.$tag === 4) {
          _tmp = true;
        } else {
          _tmp = false;
        }
        return _tmp;
      } else {
        return false;
      }
    }
    if (!_M0FP221microscope0332_2dstar10metascreen8quantity(r.field)) {
      let _tmp;
      let a;
      _L$4: {
        _L$5: {
          const _bind = r.value;
          if (_bind.$tag === 5) {
            const _Array = _bind;
            const _a = _Array._0;
            a = _a;
            break _L$5;
          } else {
            _tmp = false;
          }
          break _L$4;
        }
        _tmp = _M0MPC15array5Array6lengthGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(a) > 0 && _M0MPB4Iter3allGRPC14json4JsonE(_M0MPC15array5Array4iterGRPC14json4JsonE(a), (x) => {
          if (x.$tag === 4) {
            return true;
          } else {
            return false;
          }
        });
      }
      return _tmp;
    } else {
      return false;
    }
  }
  if (_M0FP221microscope0332_2dstar10metascreen8quantity(r.field)) {
    const _bind = _M0FP221microscope0332_2dstar10metascreen12value__range(r.field, r.unit, r.value);
    let _tmp;
    if (_bind === undefined) {
      _tmp = false;
    } else {
      if (r.op === "between") {
        const _bind$2 = r.value;
        if (_bind$2.$tag === 5) {
          _tmp = true;
        } else {
          _tmp = false;
        }
      } else {
        const _bind$2 = r.value;
        if (_bind$2.$tag === 3) {
          _tmp = true;
        } else {
          _tmp = false;
        }
      }
    }
    return _tmp;
  }
  let m;
  _L$3: {
    _L$4: {
      const _bind = _M0FP221microscope0332_2dstar10metascreen15temporal__scope(r.scope);
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const _m = _Some;
        m = _m;
        break _L$4;
      }
      break _L$3;
    }
    let _tmp;
    let a;
    let b;
    _L$5: {
      _L$6: {
        let s$2;
        _L$7: {
          _L$8: {
            const _bind = r.value;
            switch (_bind.$tag) {
              case 4: {
                const _String = _bind;
                const _s = _String._0;
                s$2 = _s;
                break _L$8;
              }
              case 5: {
                const _Array = _bind;
                const _x = _Array._0;
                if (_x.len === 2) {
                  const _bind$2 = 0;
                  const _x$2 = _x.buf[_bind$2];
                  if (_x$2.$tag === 4) {
                    const _String$2 = _x$2;
                    const _a = _String$2._0;
                    const _bind$3 = 1;
                    const _x$3 = _x.buf[_bind$3];
                    if (_x$3.$tag === 4) {
                      const _String$3 = _x$3;
                      const _b = _String$3._0;
                      a = _a;
                      b = _b;
                      break _L$6;
                    } else {
                      _tmp = false;
                    }
                  } else {
                    _tmp = false;
                  }
                } else {
                  _tmp = false;
                }
                break;
              }
              default: {
                _tmp = false;
              }
            }
            break _L$7;
          }
          _tmp = _M0IP016_24default__implPB2Eq10not__equalGsE(r.op, "between") && _M0FP221microscope0332_2dstar10metascreen8temporal(m, s$2);
        }
        break _L$5;
      }
      _tmp = r.op === "between" && (_M0FP221microscope0332_2dstar10metascreen8temporal(m, a) && (_M0FP221microscope0332_2dstar10metascreen8temporal(m, b) && _M0IP016_24default__implPB7Compare2leGsE(a, b)));
    }
    return _tmp;
  }
  if (r.op === "equals" || r.op === "not_equals") {
    const _bind = r.value;
    let _tmp;
    switch (_bind.$tag) {
      case 4: {
        _tmp = true;
        break;
      }
      case 1: {
        _tmp = true;
        break;
      }
      case 2: {
        _tmp = true;
        break;
      }
      default: {
        _tmp = false;
      }
    }
    return _tmp;
  } else {
    return false;
  }
}
function _M0FP221microscope0332_2dstar10metascreen14register__rule(r, rules, ids, codes) {
  if (!_M0FP221microscope0332_2dstar10metascreen9valid__id(r.id) || _M0MPB3Map8containsGsiE(ids, r.id)) {
    const _bind = _M0FP221microscope0332_2dstar10metascreen6reject("invalid_rule_id", r.id);
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  if (!_M0FP221microscope0332_2dstar10metascreen9valid__id(r.reasonCode) || _M0MPB3Map8containsGsiE(codes, r.reasonCode)) {
    const _bind = _M0FP221microscope0332_2dstar10metascreen6reject("invalid_reason_code", r.id);
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  if (!_M0MPC15array5Array8containsGsE(new _M0TPB5ArrayGsE(["age", "dose", "count", "duration", "proportion", "concept", "design", "language", "publication", "subgroup", "reporting", "other"], 12), r.field) || (!_M0MPC15array5Array8containsGsE(new _M0TPB5ArrayGsE(["include", "exclude", "context"], 3), r.direction) || (!_M0MPC15array5Array8containsGsE(new _M0TPB5ArrayGsE(["deterministic", "hybrid", "semantic"], 3), r.mode) || !_M0MPC15array5Array8containsGsE(new _M0TPB5ArrayGsE(["abstract", "fulltext", "cross_record", "extraction"], 4), r.stage)))) {
    const _bind = _M0FP221microscope0332_2dstar10metascreen6reject("invalid_rule_field", r.id);
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  if (r.required && (r.direction === "context" || (r.stage === "cross_record" || r.stage === "extraction"))) {
    const _bind = _M0FP221microscope0332_2dstar10metascreen6reject("invalid_required_rule", r.id);
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  if (!_M0FP221microscope0332_2dstar10metascreen16legal__predicate(r)) {
    const _bind = _M0FP221microscope0332_2dstar10metascreen6reject("invalid_operator_value_unit_or_scope", r.id);
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  _M0MPB3Map3setGsiE(ids, r.id, _M0MPC15array5Array6lengthGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(rules));
  _M0MPB3Map3setGsiE(codes, r.reasonCode, _M0MPC15array5Array6lengthGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(rules));
  return new _M0DTPC16result6ResultGuRP221microscope0332_2dstar10metascreen12CompileErrorE2Ok(_M0MPC15array5Array4pushGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(rules, r));
}
function _M0FP221microscope0332_2dstar10metascreen8protocol(conditions) {
  if (_M0MPC15array5Array9is__emptyGUisEE(conditions) || _M0MPC15array5Array6lengthGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(conditions) > 512) {
    const _bind = _M0FP221microscope0332_2dstar10metascreen6reject("criteria_limit_or_version", "conditions");
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  const rules = new _M0TPB5ArrayGRP221microscope0332_2dstar10metascreen15AtomicCriterionE([], 0);
  const tags = new _M0TPB5ArrayGRP221microscope0332_2dstar10metascreen3TagE([], 0);
  const _bind = [];
  const ids = _M0MPB3Map3MapGsiE(new _M0TPB9ArrayViewGUsiEE(_bind, 0, 0), undefined);
  const _bind$2 = [];
  const codes = _M0MPB3Map3MapGsiE(new _M0TPB9ArrayViewGUsiEE(_bind$2, 0, 0), undefined);
  const clauses = new _M0TPB5ArrayGRPC14json4JsonE([], 0);
  const _bind$3 = conditions.len;
  const _bind$4 = conditions.buf;
  let _tmp = 0;
  while (true) {
    const i = _tmp;
    if (i < _bind$3) {
      const c = _bind$4[i];
      let value;
      let measure;
      let field;
      let op;
      let unit;
      _L: {
        const _bind$5 = _M0MP221microscope0332_2dstar10metascreen9Predicate10definition(c.predicate);
        let _bind$6;
        if (_bind$5.$tag === 1) {
          const _ok = _bind$5;
          _bind$6 = _ok._0;
        } else {
          return _bind$5;
        }
        const _field = _bind$6._0;
        const _measure = _bind$6._1;
        const _op = _bind$6._2;
        const _value = _bind$6._3;
        const _unit = _bind$6._4;
        value = _value;
        measure = _measure;
        field = _field;
        op = _op;
        unit = _unit;
        break _L;
      }
      const id = c.id;
      const scope = new _M0TP221microscope0332_2dstar10metascreen5Scope(measure, "study", "all", "all");
      const _bind$5 = [{ _0: "atom", _1: _M0FPC14json8to__jsonGsE(id) }];
      const atom = _M0MPC14json4Json6object(_M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$5, 0, 1), undefined));
      const _bind$6 = c.direction;
      let direction;
      if (_bind$6 === 0) {
        _M0MPC15array5Array4pushGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(clauses, atom);
        direction = "include";
      } else {
        const _bind$7 = [{ _0: "op", _1: _M0MPC14json4Json6string("NOT") }, { _0: "child", _1: atom }];
        _M0MPC15array5Array4pushGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(clauses, _M0MPC14json4Json6object(_M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$7, 0, 2), undefined)));
        direction = "exclude";
      }
      const _bind$7 = c.stage;
      let stage;
      if (_bind$7 === 0) {
        stage = "abstract";
      } else {
        stage = "fulltext";
      }
      const _bind$8 = "deterministic";
      const _bind$9 = true;
      const _bind$10 = scope;
      const _bind$11 = false;
      const _bind$12 = _M0FP221microscope0332_2dstar10metascreen14register__rule(new _M0TP221microscope0332_2dstar10metascreen15AtomicCriterion(id, direction, field, stage, _bind$8, _bind$9, op, value, unit, id, _bind$10, _bind$11), rules, ids, codes);
      if (_bind$12.$tag === 1) {
        const _ok = _bind$12;
        _ok._0;
      } else {
        return _bind$12;
      }
      _M0MPC15array5Array4pushGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(tags, new _M0TP221microscope0332_2dstar10metascreen3Tag(id, new _M0TPB5ArrayGsE([id], 1), "enabled", i + 1 | 0));
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let tree;
  if (_M0MPC15array5Array6lengthGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(clauses) === 1) {
    tree = _M0MPC15array5Array2atGUisEE(clauses, 0);
  } else {
    const _bind$5 = [{ _0: "op", _1: _M0MPC14json4Json6string("AND") }, { _0: "children", _1: _M0FPC14json8to__jsonGRPB5ArrayGRPC14json4JsonEE(clauses) }];
    tree = _M0MPC14json4Json6object(_M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$5, 0, 2), undefined));
  }
  return _M0FP221microscope0332_2dstar10metascreen15finish__program(rules, ids, codes, tags, tree);
}
function _M0MP221microscope0332_2dstar10metascreen11Measurement6decode(self) {
  let n;
  _L: {
    let n$2;
    _L$2: {
      let s;
      _L$3: {
        let a;
        let b;
        _L$4: {
          let n$3;
          _L$5: {
            switch (self.$tag) {
              case 0: {
                const _Participants = self;
                const _n = _Participants._0;
                n$3 = _n;
                break _L$5;
              }
              case 1: {
                const _AgeYears = self;
                const _a = _AgeYears._0;
                const _b = _AgeYears._1;
                a = _a;
                b = _b;
                break _L$4;
              }
              case 2: {
                const _StudyDesign = self;
                const _s = _StudyDesign._0;
                s = _s;
                break _L$3;
              }
              case 3: {
                const _Grays = self;
                const _n$2 = _Grays._0;
                n$2 = _n$2;
                break _L$2;
              }
              default: {
                const _Centigrays = self;
                const _n$3 = _Centigrays._0;
                n = _n$3;
                break _L;
              }
            }
          }
          return { _0: "count", _1: "participants", _2: new _M0DTP221microscope0332_2dstar10metascreen9FactState8Reported(_M0FPC14json8to__jsonGiE(n$3)) };
        }
        return { _0: "age", _1: "years", _2: new _M0DTP221microscope0332_2dstar10metascreen9FactState8Reported(_M0FPC14json8to__jsonGRPB5ArrayGiEE(new _M0TPB5ArrayGiE([a, b], 2))) };
      }
      return { _0: "design", _1: "", _2: _M0MPC16string10StringView6length(_M0MPC16string6String4trim(s, undefined)) === 0 ? _M0DTP221microscope0332_2dstar10metascreen9FactState11Unparseable__ : new _M0DTP221microscope0332_2dstar10metascreen9FactState8Reported(_M0FPC14json8to__jsonGsE(s)) };
    }
    return { _0: "dose", _1: "Gy", _2: _M0MPC16double6Double10is__finite(n$2) ? new _M0DTP221microscope0332_2dstar10metascreen9FactState8Reported(_M0FPC14json8to__jsonGdE(n$2)) : _M0DTP221microscope0332_2dstar10metascreen9FactState11Unparseable__ };
  }
  return { _0: "dose", _1: "cGy", _2: _M0MPC16double6Double10is__finite(n) ? new _M0DTP221microscope0332_2dstar10metascreen9FactState8Reported(_M0FPC14json8to__jsonGdE(n)) : _M0DTP221microscope0332_2dstar10metascreen9FactState11Unparseable__ };
}
function _M0FP221microscope0332_2dstar10metascreen17quantity__literal(value, unit, quote) {
  const text = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(quote, undefined));
  if (_M0MPC16string6String11has__suffix(text, new _M0TPC16string10StringView(unit, 0, unit.length))) {
    const digits = _M0MPC16string10StringView9to__owned(_M0MPC16string10StringView4trim(_M0MPC16string6String21clamped__view_2einner(text, 0, text.length - unit.length | 0), undefined));
    const number = _M0MPC16string6String11has__prefix(digits, _M0FP221microscope0332_2dstar10metascreen17quantity__literalN6recordS6345) || _M0MPC16string6String11has__prefix(digits, _M0FP221microscope0332_2dstar10metascreen17quantity__literalN6recordS6346) ? _M0MPC16string10StringView9to__owned(_M0MPC16string10StringView4trim(_M0MPC16string6String21clamped__view_2einner(digits, 2, undefined), undefined)) : digits;
    let _try_err;
    _L: {
      let lo;
      let hi;
      _L$2: {
        switch (value.$tag) {
          case 3: {
            const _bind = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(number, 0, number.length), 128, false, false);
            let _tmp;
            if (_bind.$tag === 1) {
              const _ok = _bind;
              _tmp = _ok._0;
            } else {
              const _err = _bind;
              _try_err = _err._0;
              break _L;
            }
            return _M0IPC14json4JsonPB2Eq5equal(_tmp, value);
          }
          case 5: {
            const _Array = value;
            const _x = _Array._0;
            if (_x.len === 2) {
              const _bind$2 = 0;
              const _lo = _x.buf[_bind$2];
              const _bind$3 = 1;
              const _hi = _x.buf[_bind$3];
              lo = _lo;
              hi = _hi;
              break _L$2;
            } else {
              return false;
            }
          }
          default: {
            return false;
          }
        }
      }
      const _bind = new _M0TPB5ArrayGsE(["–", "—", "-", "至", " to "], 5);
      const _bind$2 = _bind.len;
      const _bind$3 = _bind.buf;
      let _tmp = 0;
      while (true) {
        const _ = _tmp;
        if (_ < _bind$2) {
          const separator = _bind$3[_];
          let a;
          let b;
          _L$3: {
            _L$4: {
              const _bind$4 = _M0MPC16string6String11split__once(number, new _M0TPC16string10StringView(separator, 0, separator.length));
              if (_bind$4 === undefined) {
              } else {
                const _Some = _bind$4;
                const _x = _Some;
                const _a = _x._0;
                const _b = _x._1;
                a = _a;
                b = _b;
                break _L$4;
              }
              break _L$3;
            }
            let _tmp$2;
            const _bind$4 = _M0MPC16string10StringView9to__owned(_M0MPC16string10StringView4trim(a, undefined));
            const _bind$5 = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(_bind$4, 0, _bind$4.length), 128, false, false);
            let _tmp$3;
            if (_bind$5.$tag === 1) {
              const _ok = _bind$5;
              _tmp$3 = _ok._0;
            } else {
              const _err = _bind$5;
              _try_err = _err._0;
              break _L;
            }
            if (_M0IPC14json4JsonPB2Eq5equal(_tmp$3, lo)) {
              const _bind$6 = _M0MPC16string10StringView9to__owned(_M0MPC16string10StringView4trim(b, undefined));
              const _bind$7 = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(_bind$6, 0, _bind$6.length), 128, false, false);
              let _tmp$4;
              if (_bind$7.$tag === 1) {
                const _ok = _bind$7;
                _tmp$4 = _ok._0;
              } else {
                const _err = _bind$7;
                _try_err = _err._0;
                break _L;
              }
              _tmp$2 = _M0IPC14json4JsonPB2Eq5equal(_tmp$4, hi);
            } else {
              _tmp$2 = false;
            }
            return _tmp$2;
          }
          _tmp = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      return false;
    }
    return false;
  } else {
    return false;
  }
}
function _M0FP221microscope0332_2dstar10metascreen13matches__cell(field, measure, state, unit, quote) {
  let value;
  _L: {
    if (state.$tag === 0) {
      const _Reported = state;
      const _value = _Reported._0;
      value = _value;
      break _L;
    } else {
      return false;
    }
  }
  _L$2: {
    switch (field) {
      case "design": {
        if (measure === "category") {
          return _M0IPC14json4JsonPB2Eq5equal(value, _M0FPC14json8to__jsonGsE(quote));
        } else {
          return false;
        }
      }
      case "count": {
        if (measure === "sample_size") {
          break _L$2;
        } else {
          return false;
        }
      }
      case "age": {
        if (measure === "age_range") {
          break _L$2;
        } else {
          return false;
        }
      }
      case "dose": {
        if (measure === "total_dose") {
          break _L$2;
        } else {
          return false;
        }
      }
      default: {
        return false;
      }
    }
  }
  return _M0FP221microscope0332_2dstar10metascreen17quantity__literal(value, unit, quote);
}
function _M0FP221microscope0332_2dstar10metascreen8deferred(r, stage) {
  if (r.stage === "cross_record") {
    return _M0FP221microscope0332_2dstar10metascreen8deferredN6constrS6390;
  } else {
    if (r.stage === "extraction") {
      return _M0FP221microscope0332_2dstar10metascreen8deferredN6constrS6391;
    } else {
      _L: {
        if (r.stage === "fulltext") {
          if (stage === 0) {
            return _M0FP221microscope0332_2dstar10metascreen8deferredN6constrS6392;
          } else {
            break _L;
          }
        } else {
          break _L;
        }
      }
      return undefined;
    }
  }
}
function _M0FP221microscope0332_2dstar10metascreen13check_2einner(r, reason, value, evidence) {
  return new _M0TP221microscope0332_2dstar10metascreen19CriterionEvaluation(r.id, value, reason, evidence);
}
function _M0FP221microscope0332_2dstar10metascreen5check(r, reason, value$46$opt, evidence$46$opt) {
  let value;
  if (value$46$opt === undefined) {
    value = 2;
  } else {
    const _Some = value$46$opt;
    value = _Some;
  }
  let evidence;
  if (evidence$46$opt === undefined) {
    evidence = new _M0TPB5ArrayGsE([], 0);
  } else {
    const _Some = evidence$46$opt;
    evidence = _Some;
  }
  return _M0FP221microscope0332_2dstar10metascreen13check_2einner(r, reason, value, evidence);
}
function _M0FP221microscope0332_2dstar10metascreen11same__value(field, a, au, b, bu) {
  if (!_M0FP221microscope0332_2dstar10metascreen8quantity(field)) {
    return _M0IPC14json4JsonPB2Eq5equal(a, b) && (au === "" && bu === "");
  }
  let dim_a;
  _L: {
    const _bind = _M0FP221microscope0332_2dstar10metascreen5scale(field, au);
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _x = _Some;
      const _dim_a = _x._0;
      dim_a = _dim_a;
      break _L;
    }
  }
  let dim_b;
  _L$2: {
    const _bind = _M0FP221microscope0332_2dstar10metascreen5scale(field, bu);
    if (_bind === undefined) {
      return false;
    } else {
      const _Some = _bind;
      const _x = _Some;
      const _dim_b = _x._0;
      dim_b = _dim_b;
      break _L$2;
    }
  }
  if (dim_a === dim_b) {
    let low;
    let high;
    _L$3: {
      const _bind = _M0FP221microscope0332_2dstar10metascreen12value__range(field, au, a);
      if (_bind === undefined) {
        return false;
      } else {
        const _Some = _bind;
        const _x = _Some;
        const _low = _x._0;
        const _high = _x._1;
        low = _low;
        high = _high;
        break _L$3;
      }
    }
    return _M0IPC16option6OptionPB2Eq5equalGUddEE(_M0FP221microscope0332_2dstar10metascreen12value__range(field, bu, b), { _0: low, _1: high });
  } else {
    return false;
  }
}
function _M0FP221microscope0332_2dstar10metascreen13disagreements(r, a, b) {
  let x;
  let y;
  _L: {
    let x$2;
    let y$2;
    _L$2: {
      let x$3;
      let y$3;
      _L$3: {
        const _bind = a.state;
        const _bind$2 = b.state;
        switch (_bind.$tag) {
          case 0: {
            const _Reported = _bind;
            const _x = _Reported._0;
            switch (_bind$2.$tag) {
              case 1: {
                const _Negated = _bind$2;
                const _y = _Negated._0;
                x$3 = _x;
                y$3 = _y;
                break _L$3;
              }
              case 0: {
                const _Reported$2 = _bind$2;
                const _y$2 = _Reported$2._0;
                x = _x;
                y = _y$2;
                break _L;
              }
              default: {
                return false;
              }
            }
          }
          case 1: {
            const _Negated$2 = _bind;
            const _x$2 = _Negated$2._0;
            if (_bind$2.$tag === 0) {
              const _Reported$3 = _bind$2;
              const _y$3 = _Reported$3._0;
              x$2 = _x$2;
              y$2 = _y$3;
              break _L$2;
            } else {
              return false;
            }
          }
          default: {
            return false;
          }
        }
      }
      if (y$3.$tag === 0) {
        return true;
      } else {
        return _M0FP221microscope0332_2dstar10metascreen11same__value(r.field, x$3, a.unit, y$3, b.unit);
      }
    }
    if (x$2.$tag === 0) {
      return true;
    } else {
      return _M0FP221microscope0332_2dstar10metascreen11same__value(r.field, x$2, a.unit, y$2, b.unit);
    }
  }
  const _bind = r.scope;
  if (_bind === undefined) {
  } else {
    const _Some = _bind;
    const _x = _Some;
    const _x$2 = _x.measure;
    if (_x$2 === "concept") {
      return false;
    }
  }
  if (_M0FP221microscope0332_2dstar10metascreen8quantity(r.field)) {
    if (_M0IP016_24default__implPB2Eq10not__equalGOsE(_M0MPC16option6Option3mapGUsiEsE(_M0FP221microscope0332_2dstar10metascreen5scale(r.field, a.unit), (x$2) => x$2._0), _M0MPC16option6Option3mapGUsiEsE(_M0FP221microscope0332_2dstar10metascreen5scale(r.field, b.unit), (x$2) => x$2._0))) {
      return false;
    }
    let _tmp;
    let ah;
    let al;
    let bl;
    let bh;
    _L$2: {
      _L$3: {
        const _bind$2 = _M0FP221microscope0332_2dstar10metascreen12value__range(r.field, a.unit, x);
        const _bind$3 = _M0FP221microscope0332_2dstar10metascreen12value__range(r.field, b.unit, y);
        if (_bind$2 === undefined) {
          _tmp = false;
        } else {
          const _Some = _bind$2;
          const _x = _Some;
          const _al = _x._0;
          const _ah = _x._1;
          if (_bind$3 === undefined) {
            _tmp = false;
          } else {
            const _Some$2 = _bind$3;
            const _x$2 = _Some$2;
            const _bl = _x$2._0;
            const _bh = _x$2._1;
            ah = _ah;
            al = _al;
            bl = _bl;
            bh = _bh;
            break _L$3;
          }
        }
        break _L$2;
      }
      _tmp = ah < bl || bh < al;
    }
    return _tmp;
  }
  return _M0IP016_24default__implPB2Eq10not__equalGRPC14json4JsonE(x, y);
}
function _M0FP221microscope0332_2dstar10metascreen4not3(a) {
  switch (a) {
    case 0: {
      return 1;
    }
    case 1: {
      return 0;
    }
    default: {
      return 2;
    }
  }
}
function _M0FP221microscope0332_2dstar10metascreen8interval(op, low, high, a, b) {
  let all;
  let none;
  _L: {
    _L$2: {
      switch (op) {
        case "between": {
          break _L$2;
        }
        case "equals": {
          break _L$2;
        }
        case "not_equals": {
          break _L$2;
        }
        case "greater_than": {
          all = low > a;
          none = high <= a;
          break _L;
        }
        case "greater_or_equal": {
          all = low >= a;
          none = high < a;
          break _L;
        }
        case "less_than": {
          all = high < a;
          none = low >= a;
          break _L;
        }
        case "less_or_equal": {
          all = high <= a;
          none = low > a;
          break _L;
        }
        default: {
          return 2;
        }
      }
    }
    all = low >= a && high <= b;
    none = high < a || low > b;
    break _L;
  }
  const v = all ? 0 : none ? 1 : 2;
  return op === "not_equals" ? _M0FP221microscope0332_2dstar10metascreen4not3(v) : v;
}
function _M0FP221microscope0332_2dstar10metascreen5truth(b) {
  return b ? 0 : 1;
}
function _M0FP221microscope0332_2dstar10metascreen28valid__quantity__observation(r, v, unit) {
  const _bind = r.scope;
  if (_bind === undefined) {
  } else {
    const _Some = _bind;
    const _x = _Some;
    const _x$2 = _x.measure;
    if (_x$2 === "age_range") {
      let _tmp;
      if (v.$tag === 5) {
        const _bind$2 = _M0FP221microscope0332_2dstar10metascreen12value__range(r.field, unit, v);
        _tmp = !(_bind$2 === undefined);
      } else {
        _tmp = false;
      }
      return _tmp;
    }
  }
  if (v.$tag === 3) {
    const _bind$2 = _M0FP221microscope0332_2dstar10metascreen12value__range(r.field, unit, v);
    return !(_bind$2 === undefined);
  } else {
    return false;
  }
}
function _M0FP221microscope0332_2dstar10metascreen15compare__report(r, v, unit) {
  if (r.op === "exists") {
    if (_M0FP221microscope0332_2dstar10metascreen8quantity(r.field)) {
      if (_M0FP221microscope0332_2dstar10metascreen28valid__quantity__observation(r, v, unit)) {
      } else {
        return 2;
      }
    } else {
      let m;
      _L: {
        _L$2: {
          const _bind = _M0FP221microscope0332_2dstar10metascreen15temporal__scope(r.scope);
          if (_bind === undefined) {
            _L$3: {
              _L$4: {
                if (unit === "") {
                  switch (v.$tag) {
                    case 4: {
                      break;
                    }
                    case 1: {
                      break;
                    }
                    case 2: {
                      break;
                    }
                    default: {
                      break _L$4;
                    }
                  }
                } else {
                  break _L$4;
                }
                break _L$3;
              }
              return 2;
            }
          } else {
            const _Some = _bind;
            const _m = _Some;
            m = _m;
            break _L$2;
          }
          break _L;
        }
        _L$3: {
          _L$4: {
            let s;
            _L$5: {
              if (v.$tag === 4) {
                const _String = v;
                const _s = _String._0;
                s = _s;
                break _L$5;
              } else {
                break _L$4;
              }
            }
            if (_M0FP221microscope0332_2dstar10metascreen8temporal(m, s)) {
              if (unit === "") {
              } else {
                break _L$4;
              }
            } else {
              break _L$4;
            }
            break _L$3;
          }
          return 2;
        }
      }
    }
    return _M0FP221microscope0332_2dstar10metascreen5truth(_M0IPC14json4JsonPB2Eq5equal(r.value, _M0MPC14json4Json7boolean(true)));
  }
  if (_M0FP221microscope0332_2dstar10metascreen8quantity(r.field)) {
    if (_M0FP221microscope0332_2dstar10metascreen28valid__quantity__observation(r, v, unit)) {
      let dim;
      _L: {
        const _bind = _M0FP221microscope0332_2dstar10metascreen5scale(r.field, unit);
        if (_bind === undefined) {
          return 2;
        } else {
          const _Some = _bind;
          const _x = _Some;
          const _dim = _x._0;
          dim = _dim;
          break _L;
        }
      }
      let target;
      _L$2: {
        const _bind = _M0FP221microscope0332_2dstar10metascreen5scale(r.field, r.unit);
        if (_bind === undefined) {
          return 2;
        } else {
          const _Some = _bind;
          const _x = _Some;
          const _target = _x._0;
          target = _target;
          break _L$2;
        }
      }
      if (_M0IP016_24default__implPB2Eq10not__equalGsE(dim, target)) {
        return 2;
      }
      let lo;
      let hi;
      _L$3: {
        const _bind = _M0FP221microscope0332_2dstar10metascreen12value__range(r.field, unit, v);
        if (_bind === undefined) {
          return 2;
        } else {
          const _Some = _bind;
          const _x = _Some;
          const _lo = _x._0;
          const _hi = _x._1;
          lo = _lo;
          hi = _hi;
          break _L$3;
        }
      }
      let a;
      let b;
      _L$4: {
        const _bind = _M0FP221microscope0332_2dstar10metascreen12value__range(r.field, r.unit, r.value);
        if (_bind === undefined) {
          return 2;
        } else {
          const _Some = _bind;
          const _x = _Some;
          const _a = _x._0;
          const _b = _x._1;
          a = _a;
          b = _b;
          break _L$4;
        }
      }
      return _M0FP221microscope0332_2dstar10metascreen8interval(r.op, lo, hi, a, b);
    } else {
      return 2;
    }
  }
  if (_M0IP016_24default__implPB2Eq10not__equalGsE(unit, "")) {
    return 2;
  }
  let m;
  _L: {
    _L$2: {
      const _bind = _M0FP221microscope0332_2dstar10metascreen15temporal__scope(r.scope);
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const _m = _Some;
        m = _m;
        break _L$2;
      }
      break _L;
    }
    _L$3: {
      let s;
      _L$4: {
        if (v.$tag === 4) {
          const _String = v;
          const _s = _String._0;
          s = _s;
          break _L$4;
        } else {
          break _L$3;
        }
      }
      if (_M0FP221microscope0332_2dstar10metascreen8temporal(m, s)) {
        _L$5: {
          let a;
          _L$6: {
            let a$2;
            let b;
            _L$7: {
              const _bind = r.value;
              switch (_bind.$tag) {
                case 5: {
                  const _Array = _bind;
                  const _x = _Array._0;
                  if (_x.len === 2) {
                    const _bind$2 = 0;
                    const _x$2 = _x.buf[_bind$2];
                    if (_x$2.$tag === 4) {
                      const _String = _x$2;
                      const _a = _String._0;
                      const _bind$3 = 1;
                      const _x$3 = _x.buf[_bind$3];
                      if (_x$3.$tag === 4) {
                        const _String$2 = _x$3;
                        const _b = _String$2._0;
                        a$2 = _a;
                        b = _b;
                        break _L$7;
                      } else {
                        break _L$5;
                      }
                    } else {
                      break _L$5;
                    }
                  } else {
                    break _L$5;
                  }
                }
                case 4: {
                  const _String = _bind;
                  const _a = _String._0;
                  a = _a;
                  break _L$6;
                }
                default: {
                  break _L$5;
                }
              }
            }
            return _M0FP221microscope0332_2dstar10metascreen5truth(_M0IP016_24default__implPB7Compare2leGsE(a$2, s) && _M0IP016_24default__implPB7Compare2leGsE(s, b));
          }
          const cmp = _M0IPC16string6StringPB7Compare7compare(s, a) + 0;
          return _M0FP221microscope0332_2dstar10metascreen8interval(r.op, cmp, cmp, 0, 0);
        }
        return 2;
      } else {
        break _L$3;
      }
    }
    return 2;
  }
  _L$2: {
    _L$3: {
      _L$4: {
        const _bind = r.op;
        switch (_bind) {
          case "contains_concept": {
            break _L$4;
          }
          case "not_contains_concept": {
            break _L$4;
          }
          case "equals": {
            break _L$3;
          }
          case "not_equals": {
            break _L$3;
          }
          case "in_set": {
            break _L$2;
          }
          case "not_in_set": {
            break _L$2;
          }
          default: {
            return 2;
          }
        }
      }
      return _M0IPC14json4JsonPB2Eq5equal(r.value, v) ? _M0FP221microscope0332_2dstar10metascreen5truth(r.op === "contains_concept") : 2;
    }
    _L$4: {
      _L$5: {
        if (v.$tag === 4) {
          const _bind = r.value;
          if (_bind.$tag === 4) {
            break _L$4;
          } else {
            break _L$5;
          }
        } else {
          break _L$5;
        }
      }
      _L$6: {
        _L$7: {
          switch (v.$tag) {
            case 1: {
              break _L$7;
            }
            case 2: {
              break _L$7;
            }
            default: {
              break _L$6;
            }
          }
        }
        _L$8: {
          const _bind = r.value;
          switch (_bind.$tag) {
            case 1: {
              break _L$8;
            }
            case 2: {
              break _L$8;
            }
            default: {
              break _L$6;
            }
          }
        }
        break _L$4;
      }
      return 2;
    }
    return _M0FP221microscope0332_2dstar10metascreen5truth(_M0IPC14json4JsonPB2Eq5equal(v, r.value) === (r.op === "equals"));
  }
  _L$3: {
    let xs;
    _L$4: {
      const _bind = r.value;
      if (_bind.$tag === 5) {
        const _Array = _bind;
        const _xs = _Array._0;
        xs = _xs;
        break _L$4;
      } else {
        break _L$3;
      }
    }
    if (v.$tag === 4) {
      return _M0FP221microscope0332_2dstar10metascreen5truth(_M0MPC15array5Array8containsGRPC14json4JsonE(xs, v) === (r.op === "in_set"));
    } else {
      break _L$3;
    }
  }
  return 2;
}
function _M0FP221microscope0332_2dstar10metascreen9predicate(r, f) {
  let v;
  _L: {
    let v$2;
    _L$2: {
      const _bind = f.state;
      switch (_bind.$tag) {
        case 0: {
          const _Reported = _bind;
          const _v = _Reported._0;
          v$2 = _v;
          break _L$2;
        }
        case 1: {
          const _Negated = _bind;
          const _v$2 = _Negated._0;
          v = _v$2;
          break _L;
        }
        default: {
          return 2;
        }
      }
    }
    return _M0FP221microscope0332_2dstar10metascreen15compare__report(r, v$2, f.unit);
  }
  if (r.op === "exists") {
    if (v.$tag === 0) {
      return _M0FP221microscope0332_2dstar10metascreen5truth(_M0IPC14json4JsonPB2Eq5equal(r.value, _M0MPC14json4Json7boolean(false)));
    } else {
      return 2;
    }
  } else {
    if (_M0FP221microscope0332_2dstar10metascreen11same__value(r.field, r.value, r.unit, v, f.unit)) {
      _L$2: {
        _L$3: {
          const _bind = r.op;
          switch (_bind) {
            case "equals": {
              break _L$3;
            }
            case "contains_concept": {
              break _L$3;
            }
            case "not_equals": {
              break _L$2;
            }
            case "not_contains_concept": {
              break _L$2;
            }
            default: {
              return 2;
            }
          }
        }
        return 1;
      }
      return 0;
    } else {
      return 2;
    }
  }
}
function _M0FP221microscope0332_2dstar10metascreen23evaluate__with__context(r, facts, stage, observations) {
  let reason;
  _L: {
    _L$2: {
      const _bind = _M0FP221microscope0332_2dstar10metascreen8deferred(r, stage);
      if (_bind === undefined) {
      } else {
        const _Some = _bind;
        const _reason = _Some;
        reason = _reason;
        break _L$2;
      }
      break _L;
    }
    return _M0FP221microscope0332_2dstar10metascreen5check(r, reason, undefined, undefined);
  }
  if (r.caseReview || (r.mode === "semantic" || r.op === "semantic_match")) {
    return _M0FP221microscope0332_2dstar10metascreen5check(r, "semantic_analysis_required", undefined, undefined);
  }
  let scope;
  _L$2: {
    const _bind = r.scope;
    if (_bind === undefined) {
      return _M0FP221microscope0332_2dstar10metascreen5check(r, "unbound_scope", undefined, undefined);
    } else {
      const _Some = _bind;
      const _scope = _Some;
      scope = _scope;
      break _L$2;
    }
  }
  const result = new _M0TPB8MutLocalGRP221microscope0332_2dstar10metascreen10TruthValueE(2);
  const seen = new _M0TPB8MutLocalGbE(false);
  const uncertain = new _M0TPB8MutLocalGsE("unreported");
  const evidence = new _M0TPB5ArrayGsE([], 0);
  const matched = new _M0TPB5ArrayGRP221microscope0332_2dstar10metascreen14LiteratureFactE([], 0);
  const _bind = facts.len;
  const _bind$2 = facts.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const f = _bind$2[_];
      _L$3: {
        if (_M0IP016_24default__implPB2Eq10not__equalGsE(f.criterionId, r.id) || (_M0IP016_24default__implPB2Eq10not__equalGsE(f.field, r.field) || _M0IP016_24default__implPB2Eq10not__equalGRP221microscope0332_2dstar10metascreen5ScopeE(f.scope, scope))) {
          break _L$3;
        }
        seen.val = true;
        const _bind$3 = f.state;
        switch (_bind$3.$tag) {
          case 3: {
            return _M0FP221microscope0332_2dstar10metascreen5check(r, "conflicting_facts", undefined, f.evidenceIds);
          }
          case 4: {
            return _M0FP221microscope0332_2dstar10metascreen5check(r, "unparseable_fact", undefined, f.evidenceIds);
          }
          case 2: {
            break _L$3;
          }
        }
        if (!f.eligible) {
          uncertain.val = "unverified_fact";
          break _L$3;
        }
        let v;
        _L$4: {
          _L$5: {
            const _bind$4 = f.state;
            if (_bind$4.$tag === 0) {
              const _Reported = _bind$4;
              const _v = _Reported._0;
              v = _v;
              break _L$5;
            }
            break _L$4;
          }
          if (_M0FP221microscope0332_2dstar10metascreen8quantity(r.field)) {
            if (!_M0FP221microscope0332_2dstar10metascreen28valid__quantity__observation(r, v, f.unit)) {
              return _M0FP221microscope0332_2dstar10metascreen5check(r, "unparseable_fact", undefined, f.evidenceIds);
            }
          }
        }
        const _bind$4 = f.evidenceIds;
        const _bind$5 = _bind$4.len;
        const _bind$6 = _bind$4.buf;
        let _tmp$2 = 0;
        while (true) {
          const _$2 = _tmp$2;
          if (_$2 < _bind$5) {
            const id = _bind$6[_$2];
            if (!_M0MPC15array5Array8containsGsE(evidence, id)) {
              _M0MPC15array5Array4pushGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(evidence, id);
            }
            _tmp$2 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        const conflicting = _M0MPB4Iter3anyGRP221microscope0332_2dstar10metascreen14LiteratureFactE(_M0MPC15array5Array4iterGRPC14json4JsonE(observations), (other) => _M0IP016_24default__implPB2Eq10not__equalGsE(other.criterionId, r.id) && (other.eligible && _M0FP221microscope0332_2dstar10metascreen13disagreements(r, other, f)));
        if (conflicting) {
          return _M0FP221microscope0332_2dstar10metascreen5check(r, "conflicting_facts", undefined, evidence);
        }
        if (_M0MPB4Iter3anyGRP221microscope0332_2dstar10metascreen14LiteratureFactE(_M0MPC15array5Array4iterGRPC14json4JsonE(matched), (other) => _M0FP221microscope0332_2dstar10metascreen13disagreements(r, other, f))) {
          return _M0FP221microscope0332_2dstar10metascreen5check(r, "conflicting_facts", undefined, evidence);
        }
        _M0MPC15array5Array4pushGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(matched, f);
        const v$2 = _M0FP221microscope0332_2dstar10metascreen9predicate(r, f);
        if (_M0IP221microscope0332_2dstar10metascreen10TruthValuePB2Eq5equal(v$2, 2)) {
          uncertain.val = "indeterminate_comparison";
          break _L$3;
        }
        if (_M0IP016_24default__implPB2Eq10not__equalGRP221microscope0332_2dstar10metascreen10TruthValueE(result.val, 2) && _M0IP016_24default__implPB2Eq10not__equalGRP221microscope0332_2dstar10metascreen10TruthValueE(result.val, v$2)) {
          return _M0FP221microscope0332_2dstar10metascreen5check(r, "conflicting_facts", undefined, evidence);
        }
        result.val = v$2;
        break _L$3;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (_M0IP221microscope0332_2dstar10metascreen10TruthValuePB2Eq5equal(result.val, 2)) {
    return _M0FP221microscope0332_2dstar10metascreen5check(r, !seen.val && _M0MPC15array5Array6lengthGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(facts) > 0 ? "no_matching_scope" : uncertain.val, undefined, evidence);
  }
  return _M0FP221microscope0332_2dstar10metascreen13check_2einner(r, "verified_fact", result.val, evidence);
}
function _M0FP221microscope0332_2dstar10metascreen4and3(a, b) {
  _L: {
    _L$2: {
      if (a === 1) {
        break _L$2;
      } else {
        if (b === 1) {
          break _L$2;
        } else {
          if (a === 0) {
            if (b === 0) {
              return 0;
            } else {
              break _L;
            }
          } else {
            break _L;
          }
        }
      }
    }
    return 1;
  }
  return 2;
}
function _M0FP221microscope0332_2dstar10metascreen3or3(a, b) {
  _L: {
    _L$2: {
      if (a === 0) {
        break _L$2;
      } else {
        if (b === 0) {
          break _L$2;
        } else {
          if (a === 1) {
            if (b === 1) {
              return 1;
            } else {
              break _L;
            }
          } else {
            break _L;
          }
        }
      }
    }
    return 0;
  }
  return 2;
}
function _M0FP221microscope0332_2dstar10metascreen19tree__truth_2einner(tree, values, neg) {
  let _tmp = tree;
  let _tmp$2 = values;
  let _tmp$3 = neg;
  _L: while (true) {
    const tree$2 = _tmp;
    const values$2 = _tmp$2;
    const neg$2 = _tmp$3;
    let xs;
    _L$2: {
      let xs$2;
      _L$3: {
        let x;
        _L$4: {
          let i;
          _L$5: {
            if (tree$2.$tag === 0) {
              const _Atom = tree$2;
              const _i = _Atom._0;
              i = _i;
              break _L$5;
            } else {
              const _Composite = tree$2;
              const _x = _Composite._0;
              switch (_x.$tag) {
                case 2: {
                  const _Not = _x;
                  const _x$2 = _Not._0;
                  x = _x$2;
                  break _L$4;
                }
                case 0: {
                  const _And = _x;
                  const _xs = _And._0;
                  xs$2 = _xs;
                  break _L$3;
                }
                default: {
                  const _Or = _x;
                  const _xs$2 = _Or._0;
                  xs = _xs$2;
                  break _L$2;
                }
              }
            }
          }
          const e = _M0MPC15array5Array2atGUisEE(values$2, i);
          return e.reason === "fulltext_deferred" ? undefined : neg$2 ? _M0FP221microscope0332_2dstar10metascreen4not3(e.truth) : e.truth;
        }
        _tmp = x;
        _tmp$3 = !neg$2;
        continue;
      }
      return _M0FP221microscope0332_2dstar10metascreen7combine(xs$2, values$2, !neg$2, neg$2);
    }
    return _M0FP221microscope0332_2dstar10metascreen7combine(xs, values$2, neg$2, neg$2);
  }
}
function _M0FP221microscope0332_2dstar10metascreen7combine(xs, values, conjunction, neg) {
  const v = new _M0TPB8MutLocalGRP221microscope0332_2dstar10metascreen10TruthValueE(conjunction ? 0 : 1);
  const active = new _M0TPB8MutLocalGbE(false);
  const pending = new _M0TPB8MutLocalGbE(false);
  const _bind = xs.len;
  const _bind$2 = xs.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const x = _bind$2[_];
      let t;
      _L: {
        _L$2: {
          const _bind$3 = _M0FP221microscope0332_2dstar10metascreen19tree__truth_2einner(x, values, neg);
          if (_bind$3 === undefined) {
            pending.val = true;
          } else {
            const _Some = _bind$3;
            const _t = _Some;
            t = _t;
            break _L$2;
          }
          break _L;
        }
        active.val = true;
        v.val = conjunction ? _M0FP221microscope0332_2dstar10metascreen4and3(v.val, t) : _M0FP221microscope0332_2dstar10metascreen3or3(v.val, t);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (!active.val) {
    return undefined;
  }
  return pending.val && !conjunction ? _M0FP221microscope0332_2dstar10metascreen3or3(v.val, 2) : v.val;
}
function _M0FP221microscope0332_2dstar10metascreen14failed__leaves(tree, neg, values, ids) {
  let _tmp = tree;
  let _tmp$2 = neg;
  let _tmp$3 = values;
  let _tmp$4 = ids;
  _L: while (true) {
    const tree$2 = _tmp;
    const neg$2 = _tmp$2;
    const values$2 = _tmp$3;
    const ids$2 = _tmp$4;
    if (_M0IP016_24default__implPB2Eq10not__equalGORP221microscope0332_2dstar10metascreen10TruthValueE(_M0FP221microscope0332_2dstar10metascreen19tree__truth_2einner(tree$2, values$2, neg$2), _M0FP221microscope0332_2dstar10metascreen14failed__leavesN6constrS6694)) {
      return undefined;
    }
    let xs;
    _L$2: {
      let x;
      _L$3: {
        let i;
        _L$4: {
          if (tree$2.$tag === 0) {
            const _Atom = tree$2;
            const _i = _Atom._0;
            i = _i;
            break _L$4;
          } else {
            const _Composite = tree$2;
            const _x = _Composite._0;
            switch (_x.$tag) {
              case 2: {
                const _Not = _x;
                const _x$2 = _Not._0;
                x = _x$2;
                break _L$3;
              }
              case 0: {
                const _And = _x;
                const _xs = _And._0;
                xs = _xs;
                break _L$2;
              }
              default: {
                const _Or = _x;
                const _xs$2 = _Or._0;
                xs = _xs$2;
                break _L$2;
              }
            }
          }
        }
        _M0MPB3Map3setGibE(ids$2, i, true);
        return;
      }
      _tmp = x;
      _tmp$2 = !neg$2;
      continue;
    }
    const _bind = xs.len;
    const _bind$2 = xs.buf;
    let _tmp$5 = 0;
    while (true) {
      const _ = _tmp$5;
      if (_ < _bind) {
        const x = _bind$2[_];
        _M0FP221microscope0332_2dstar10metascreen14failed__leaves(x, neg$2, values$2, ids$2);
        _tmp$5 = _ + 1 | 0;
        continue;
      } else {
        return;
      }
    }
  }
}
function _M0FP221microscope0332_2dstar10metascreen18decide__at_2einner(p, facts, stage, evidence_invalid, hybrid_reviews, initial) {
  const _bind = [];
  const by_id = _M0MPB3Map3MapGsRPB5ArrayGRP221microscope0332_2dstar10metascreen14LiteratureFactEE(new _M0TPB9ArrayViewGUsRPB5ArrayGRP221microscope0332_2dstar10metascreen14LiteratureFactEEE(_bind, 0, 0), undefined);
  const _bind$2 = facts.len;
  const _bind$3 = facts.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const f = _bind$3[_];
      let fs;
      _L: {
        _L$2: {
          const _bind$4 = _M0MPB3Map3getGsRPB5ArrayGRP221microscope0332_2dstar10metascreen14LiteratureFactEE(by_id, f.criterionId);
          if (_bind$4 === undefined) {
            _M0MPB3Map3setGsRPB5ArrayGRP221microscope0332_2dstar10metascreen14LiteratureFactEE(by_id, f.criterionId, new _M0TPB5ArrayGRP221microscope0332_2dstar10metascreen14LiteratureFactE([f], 1));
          } else {
            const _Some = _bind$4;
            const _fs = _Some;
            fs = _fs;
            break _L$2;
          }
          break _L;
        }
        _M0MPC15array5Array4pushGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(fs, f);
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$4 = [];
  const by_scope = _M0MPB3Map3MapGUsRP221microscope0332_2dstar10metascreen5ScopeERPB5ArrayGRP221microscope0332_2dstar10metascreen14LiteratureFactEE(new _M0TPB9ArrayViewGUUsRP221microscope0332_2dstar10metascreen5ScopeERPB5ArrayGRP221microscope0332_2dstar10metascreen14LiteratureFactEEE(_bind$4, 0, 0), undefined);
  const _bind$5 = p.rules;
  const _bind$6 = _bind$5.len;
  const _bind$7 = _bind$5.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$6) {
      const r = _bind$7[_];
      _L: {
        const _bind$8 = _M0FP221microscope0332_2dstar10metascreen8deferred(r, stage);
        if (_bind$8 === undefined) {
          const _bind$9 = r.scope;
          if (_bind$9 === undefined) {
            break _L;
          }
        } else {
          break _L;
        }
        const scope = _M0MPC16option6Option6unwrapGRPB5EntryGUsiERPB5ArrayGiEEE(r.scope);
        const key = { _0: r.field, _1: scope };
        let group;
        const _bind$9 = _M0MPB3Map3getGUsRP221microscope0332_2dstar10metascreen5ScopeERPB5ArrayGRP221microscope0332_2dstar10metascreen14LiteratureFactEE(by_scope, key);
        if (_bind$9 === undefined) {
          const group$2 = new _M0TPB5ArrayGRP221microscope0332_2dstar10metascreen14LiteratureFactE([], 0);
          _M0MPB3Map3setGUsRP221microscope0332_2dstar10metascreen5ScopeERPB5ArrayGRP221microscope0332_2dstar10metascreen14LiteratureFactEE(by_scope, key, group$2);
          group = group$2;
        } else {
          const _Some = _bind$9;
          const _group = _Some;
          group = _group;
        }
        const _bind$10 = _M0MPC16option6Option10unwrap__orGRPB5ArrayGRP221microscope0332_2dstar10metascreen14LiteratureFactEE(_M0MPB3Map3getGsRPB5ArrayGRP221microscope0332_2dstar10metascreen14LiteratureFactEE(by_id, r.id), new _M0TPB5ArrayGRP221microscope0332_2dstar10metascreen14LiteratureFactE([], 0));
        const _bind$11 = _bind$10.len;
        const _bind$12 = _bind$10.buf;
        let _tmp$3 = 0;
        while (true) {
          const _$2 = _tmp$3;
          if (_$2 < _bind$11) {
            const f = _bind$12[_$2];
            if (_M0IP221microscope0332_2dstar10metascreen5ScopePB2Eq5equal(f.scope, scope) && (f.field === r.field && f.eligible)) {
              _M0MPC15array5Array4pushGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(group, f);
            }
            _tmp$3 = _$2 + 1 | 0;
            continue;
          } else {
            break;
          }
        }
        break _L;
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const evaluations = _M0MPC15array5Array3mapGRP221microscope0332_2dstar10metascreen15AtomicCriterionRP221microscope0332_2dstar10metascreen19CriterionEvaluationE(p.rules, (r) => {
    const own = _M0MPC16option6Option10unwrap__orGRPB5ArrayGRP221microscope0332_2dstar10metascreen14LiteratureFactEE(_M0MPB3Map3getGsRPB5ArrayGRP221microscope0332_2dstar10metascreen14LiteratureFactEE(by_id, r.id), new _M0TPB5ArrayGRP221microscope0332_2dstar10metascreen14LiteratureFactE([], 0));
    const observations = _M0MPC16option6Option10unwrap__orGRPB5ArrayGRP221microscope0332_2dstar10metascreen14LiteratureFactEE(_M0MPC16option6Option4bindGRP221microscope0332_2dstar10metascreen5ScopeRPB5ArrayGRP221microscope0332_2dstar10metascreen14LiteratureFactEE(r.scope, (s) => _M0MPB3Map3getGUsRP221microscope0332_2dstar10metascreen5ScopeERPB5ArrayGRP221microscope0332_2dstar10metascreen14LiteratureFactEE(by_scope, { _0: r.field, _1: s })), new _M0TPB5ArrayGRP221microscope0332_2dstar10metascreen14LiteratureFactE([], 0));
    return _M0FP221microscope0332_2dstar10metascreen23evaluate__with__context(r, own, stage, observations);
  });
  const overall = _M0FP221microscope0332_2dstar10metascreen19tree__truth_2einner(p.tree, evaluations, false);
  const overall_truth = _M0MPC16option6Option10unwrap__orGRP221microscope0332_2dstar10metascreen10TruthValueE(overall, 2);
  const review = new _M0TPB5ArrayGsE([], 0);
  const crossRecord = new _M0TPB5ArrayGsE([], 0);
  let reasons;
  _L: {
    _L$2: {
      if (hybrid_reviews === undefined) {
      } else {
        const _Some = hybrid_reviews;
        const _reasons = _Some;
        reasons = _reasons;
        break _L$2;
      }
      break _L;
    }
    const _bind$8 = reasons.len;
    const _bind$9 = reasons.buf;
    let _tmp$3 = 0;
    while (true) {
      const _ = _tmp$3;
      if (_ < _bind$8) {
        const reason = _bind$9[_];
        _M0MPC15array5Array4pushGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(review, reason);
        _tmp$3 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    if (!initial && _M0IP016_24default__implPB2Eq10not__equalGRP221microscope0332_2dstar10metascreen10TruthValueE(overall_truth, 1)) {
      const _bind$10 = p.rules;
      const _bind$11 = _bind$10.len;
      const _bind$12 = _bind$10.buf;
      let _tmp$4 = 0;
      while (true) {
        const _ = _tmp$4;
        if (_ < _bind$11) {
          const r = _bind$12[_];
          if (r.required) {
            if (r.stage === "fulltext") {
              if (stage === 0) {
                _M0MPC15array5Array4pushGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(review, `${r.id}:fulltext_required`);
              }
            }
          }
          _tmp$4 = _ + 1 | 0;
          continue;
        } else {
          break;
        }
      }
    }
  }
  const unresolved = new _M0TPB8MutLocalGbE(evidence_invalid || !_M0MPC15array5Array9is__emptyGUisEE(review));
  if (evidence_invalid) {
    _M0MPC15array5Array4pushGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(review, "evidence_validation_failed");
  }
  const _bind$8 = p.rules;
  const _bind$9 = _bind$8.len;
  const _bind$10 = _bind$8.buf;
  let _tmp$3 = 0;
  while (true) {
    const i = _tmp$3;
    if (i < _bind$9) {
      const r = _bind$10[i];
      const e = _M0MPC15array5Array2atGUisEE(evaluations, i);
      if (r.stage === "cross_record") {
        _M0MPC15array5Array4pushGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(crossRecord, r.id);
      }
      if (e.reason === "conflicting_facts" || r.required && e.reason === "unparseable_fact") {
        unresolved.val = true;
        _M0MPC15array5Array4pushGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(review, `${r.id}:${e.reason}`);
      }
      _tmp$3 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (_M0IP221microscope0332_2dstar10metascreen10TruthValuePB2Eq5equal(overall_truth, 2)) {
    if (overall === undefined) {
      _M0MPC15array5Array4pushGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(review, "no_applicable_gate");
    }
    const _bind$11 = p.rules;
    const _bind$12 = _bind$11.len;
    const _bind$13 = _bind$11.buf;
    let _tmp$4 = 0;
    while (true) {
      const i = _tmp$4;
      if (i < _bind$12) {
        const r = _bind$13[i];
        const e = _M0MPC15array5Array2atGUisEE(evaluations, i);
        const reason = `${r.id}:${e.reason}`;
        if (r.required && (_M0IP221microscope0332_2dstar10metascreen10TruthValuePB2Eq5equal(e.truth, 2) && (!(initial && e.reason === "fulltext_deferred") && !_M0MPC15array5Array8containsGsE(review, reason)))) {
          _M0MPC15array5Array4pushGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(review, reason);
        }
        _tmp$4 = i + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  const reasons$2 = new _M0TPB5ArrayGUisEE([], 0);
  const _bind$11 = [];
  const reasonCodes = _M0MPB3Map3MapGssE(new _M0TPB9ArrayViewGUssEE(_bind$11, 0, 0), undefined);
  const verdict = _M0FP221microscope0332_2dstar10metascreen8classify(overall_truth, unresolved.val);
  if (verdict === 1) {
    const _bind$12 = [];
    const ids = _M0MPB3Map3MapGibE(new _M0TPB9ArrayViewGUibEE(_bind$12, 0, 0), undefined);
    _M0FP221microscope0332_2dstar10metascreen14failed__leaves(p.tree, false, evaluations, ids);
    const _it = _M0MPB3Map5iter2GibE(ids);
    while (true) {
      let i;
      _L$2: {
        const _bind$13 = _M0MPB5Iter24nextGibE(_it);
        if (_bind$13 === undefined) {
          break;
        } else {
          const _Some = _bind$13;
          const _x = _Some;
          const _i = _x._0;
          i = _i;
          break _L$2;
        }
      }
      const r = _M0MPC15array5Array2atGUisEE(p.rules, i);
      let priority;
      let t;
      _L$3: {
        _L$4: {
          const _bind$13 = _M0MPB3Map3getGsRP221microscope0332_2dstar10metascreen3TagE(p.tags, r.reasonCode);
          if (_bind$13 === undefined) {
            priority = 10000;
          } else {
            const _Some = _bind$13;
            const _t = _Some;
            if (_t.status === "enabled") {
              t = _t;
              break _L$4;
            } else {
              priority = 10000;
            }
          }
          break _L$3;
        }
        _M0MPB3Map3setGssE(reasonCodes, r.id, t.reasonCode);
        priority = t.priority;
      }
      _M0MPC15array5Array4pushGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(reasons$2, { _0: priority, _1: r.id });
      continue;
    }
    _M0MPC15array5Array8sort__byGUisEE(reasons$2, (a, b) => a._0 === b._0 ? _M0IPC16string6StringPB7Compare7compare(a._1, b._1) : $compare_int(a._0, b._0));
  }
  const primaryReason = _M0MPC15array5Array9is__emptyGUisEE(reasons$2) ? undefined : _M0MPC15array5Array2atGUisEE(reasons$2, 0)._1;
  const secondaryReasons = new _M0TPB5ArrayGsE([], 0);
  const _bind$12 = reasons$2.len;
  const _bind$13 = reasons$2.buf;
  let _tmp$4 = 0;
  while (true) {
    const i = _tmp$4;
    if (i < _bind$12) {
      const r = _bind$13[i];
      if (i > 0) {
        _M0MPC15array5Array4pushGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(secondaryReasons, r._1);
      }
      _tmp$4 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TP221microscope0332_2dstar10metascreen17ScreeningDecision(_M0MP221microscope0332_2dstar10metascreen7Verdict4code(verdict), overall_truth, reasonCodes, primaryReason, secondaryReasons, evaluations, review, crossRecord, _M0FP221microscope0332_2dstar10metascreen15engine__version);
}
function _M0MP221microscope0332_2dstar10metascreen7Program14screen_2einner(self, lines, observations, stage) {
  const facts = new _M0TPB5ArrayGRP221microscope0332_2dstar10metascreen14LiteratureFactE([], 0);
  const invalid = new _M0TPB8MutLocalGbE(_M0MPC15array5Array6lengthGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(observations) > 2048);
  const _bind = [];
  const rules = _M0MPB3Map3MapGsRP221microscope0332_2dstar10metascreen15AtomicCriterionE(new _M0TPB9ArrayViewGUsRP221microscope0332_2dstar10metascreen15AtomicCriterionEE(_bind, 0, 0), undefined);
  const _bind$2 = self.rules;
  const _bind$3 = _bind$2.len;
  const _bind$4 = _bind$2.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$3) {
      const rule = _bind$4[_];
      _M0MPB3Map3setGsRP221microscope0332_2dstar10metascreen15AtomicCriterionE(rules, rule.id, rule);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (!invalid.val) {
    const _bind$5 = observations.len;
    const _bind$6 = observations.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$5) {
        const obs = _bind$6[_];
        _L: {
          _L$2: {
            _L$3: {
              let rule;
              _L$4: {
                const _bind$7 = _M0MPB3Map3getGsRP221microscope0332_2dstar10metascreen15AtomicCriterionE(rules, obs.criterion);
                if (_bind$7 === undefined) {
                  break _L$3;
                } else {
                  const _Some = _bind$7;
                  const _rule = _Some;
                  rule = _rule;
                  break _L$4;
                }
              }
              let scope;
              _L$5: {
                const _bind$7 = rule.scope;
                if (_bind$7 === undefined) {
                  break _L$3;
                } else {
                  const _Some = _bind$7;
                  const _scope = _Some;
                  scope = _scope;
                  break _L$5;
                }
              }
              let unit;
              let field;
              let state;
              _L$6: {
                const _bind$7 = _M0MP221microscope0332_2dstar10metascreen11Measurement6decode(obs.measurement);
                const _field = _bind$7._0;
                const _unit = _bind$7._1;
                const _state = _bind$7._2;
                unit = _unit;
                field = _field;
                state = _state;
                break _L$6;
              }
              if (_M0IP016_24default__implPB2Eq10not__equalGsE(field, rule.field) || (obs.line < 0 || (obs.line >= _M0MPC15array5Array6lengthGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(lines) || (_M0MPC16string10StringView6length(_M0MPC16string6String4trim(obs.quote, undefined)) === 0 || (_M0IP016_24default__implPB2Eq10not__equalGsE(_M0MPC15array5Array2atGUisEE(lines, obs.line), obs.quote) || (!_M0FP221microscope0332_2dstar10metascreen13matches__cell(field, scope.measure, state, unit, obs.quote) || (_M0IP016_24default__implPB2Eq10not__equalGsE(scope.subject, "study") || (_M0IP016_24default__implPB2Eq10not__equalGsE(scope.population, "all") || _M0IP016_24default__implPB2Eq10not__equalGsE(scope.arm, "all"))))))))) {
                invalid.val = true;
                break _L;
              }
              _M0MPC15array5Array4pushGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(facts, new _M0TP221microscope0332_2dstar10metascreen14LiteratureFact(obs.criterion, field, scope, state, unit, true, new _M0TPB5ArrayGsE([`line_${_M0MPC13int3Int18to__string_2einner(obs.line, 10)}`], 1)));
              break _L$2;
            }
            invalid.val = true;
            break _L;
          }
          break _L;
        }
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
  }
  return _M0FP221microscope0332_2dstar10metascreen18decide__at_2einner(self, facts, stage, invalid.val, undefined, false);
}
function _M0MP221microscope0332_2dstar10metascreen7Program6screen(self, lines, observations, stage$46$opt) {
  let stage;
  if (stage$46$opt === undefined) {
    stage = 0;
  } else {
    const _Some = stage$46$opt;
    stage = _Some;
  }
  return _M0MP221microscope0332_2dstar10metascreen7Program14screen_2einner(self, lines, observations, stage);
}
function _M0MP221microscope0332_2dstar10metascreen14DecisionCounts4fits(self, upper) {
  return self.keep >= 0 && (self.keep <= upper && (self.exclude >= 0 && (self.exclude <= (upper - self.keep | 0) && (self.review >= 0 && self.review <= ((upper - self.keep | 0) - self.exclude | 0)))));
}
function _M0MP221microscope0332_2dstar10metascreen14DecisionCounts6within(self, pool) {
  return self.keep >= 0 && (self.keep <= pool.keep && (self.exclude >= 0 && (self.exclude <= pool.exclude && (self.review >= 0 && self.review <= pool.review))));
}
function _M0MP221microscope0332_2dstar10metascreen14DecisionCounts3sum(self) {
  return (self.keep + self.exclude | 0) + self.review | 0;
}
function _M0MP221microscope0332_2dstar10metascreen14DecisionCounts5minus(self, other) {
  return new _M0TP221microscope0332_2dstar10metascreen14DecisionCounts(self.keep - other.keep | 0, self.exclude - other.exclude | 0, self.review - other.review | 0);
}
function _M0FP221microscope0332_2dstar10metascreen10proportion(numerator, denominator) {
  return denominator === 0 ? _M0DTPC16option6OptionGdE4None__ : new _M0DTPC16option6OptionGdE4Some((numerator + 0) / (denominator + 0));
}
function _M0FP221microscope0332_2dstar10metascreen8workload(total, failed, decisions, live) {
  if (total >= 0 && (failed >= 0 && (failed <= total && (_M0MP221microscope0332_2dstar10metascreen14DecisionCounts4fits(decisions, total - failed | 0) && _M0MP221microscope0332_2dstar10metascreen14DecisionCounts6within(live, decisions))))) {
    const completed = _M0MP221microscope0332_2dstar10metascreen14DecisionCounts3sum(decisions);
    const valid = _M0MP221microscope0332_2dstar10metascreen14DecisionCounts3sum(live);
    return new _M0TP221microscope0332_2dstar10metascreen8Workload(total, completed, failed, (total - failed | 0) - completed | 0, valid, live, _M0MP221microscope0332_2dstar10metascreen14DecisionCounts5minus(decisions, live), _M0FP221microscope0332_2dstar10metascreen10proportion(decisions.review, completed), _M0FP221microscope0332_2dstar10metascreen10proportion(live.review, valid), _M0FP221microscope0332_2dstar10metascreen10proportion(live.exclude, valid), _M0FP221microscope0332_2dstar10metascreen10proportion(valid, completed), _M0FP221microscope0332_2dstar10metascreen10proportion((total - decisions.keep | 0) - decisions.exclude | 0, total));
  } else {
    return undefined;
  }
}
function _M0FP221microscope0332_2dstar10metascreen19summarize__workload(payload) {
  let args;
  let _try_err;
  _L: {
    _L$2: {
      const _bind = _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(payload, 0, payload.length), 128, false, false);
      let _tmp;
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _tmp = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      const _bind$2 = _M0FPC14json10from__jsonGRP221microscope0332_2dstar10metascreen13WorkloadInputE(_tmp, undefined);
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        args = _ok._0;
      } else {
        const _err = _bind$2;
        _try_err = _err._0;
        break _L$2;
      }
      break _L;
    }
    return "null";
  }
  let result;
  _L$2: {
    const _bind = _M0FP221microscope0332_2dstar10metascreen8workload(args.total, args.failed, args.decisions, args.live);
    if (_bind === undefined) {
      return "null";
    } else {
      const _Some = _bind;
      const _result = _Some;
      result = _result;
      break _L$2;
    }
  }
  return _M0MPC14json4Json17stringify_2einner(_M0FPC14json8to__jsonGRP221microscope0332_2dstar10metascreen8WorkloadE(result), false, 0, undefined);
}
function _M0FP221microscope0332_2dstar10metascreen15compare__triage(rows) {
  const changed = new _M0TPB8MutLocalGiE(0);
  const positives = new _M0TPB8MutLocalGiE(0);
  const lost = new _M0TPB8MutLocalGiE(0);
  const recovered = new _M0TPB8MutLocalGiE(0);
  const shared = new _M0TPB8MutLocalGiE(0);
  const resolved = new _M0TPB8MutLocalGiE(0);
  const added = new _M0TPB8MutLocalGiE(0);
  const advanced = new _M0TPB8MutLocalGiE(0);
  const _bind = rows.len;
  const _bind$2 = rows.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const row = _bind$2[_];
      if (_M0IP016_24default__implPB2Eq10not__equalGRP221microscope0332_2dstar10metascreen12TriageActionE(row.before, row.after)) {
        changed.val = changed.val + 1 | 0;
        const _bind$3 = row.before;
        if (_bind$3 === 2) {
          resolved.val = resolved.val + 1 | 0;
        }
        const _bind$4 = row.after;
        if (_bind$4 === 2) {
          added.val = added.val + 1 | 0;
        }
      }
      if (row.included) {
        positives.val = positives.val + 1 | 0;
        const _bind$3 = row.after;
        if (_bind$3 === 0) {
          advanced.val = advanced.val + 1 | 0;
        }
        const _bind$4 = row.before;
        const _bind$5 = row.after;
        if (_bind$4 === 1) {
          if (_bind$5 === 1) {
            shared.val = shared.val + 1 | 0;
          } else {
            recovered.val = recovered.val + 1 | 0;
          }
        } else {
          if (_bind$5 === 1) {
            lost.val = lost.val + 1 | 0;
          }
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0TP221microscope0332_2dstar10metascreen11PairedAudit(_M0MPC15array5Array6lengthGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(rows), changed.val, positives.val, lost.val, recovered.val, shared.val, resolved.val, added.val, _M0FP221microscope0332_2dstar10metascreen10proportion((positives.val - shared.val | 0) - recovered.val | 0, positives.val), _M0FP221microscope0332_2dstar10metascreen10proportion((positives.val - shared.val | 0) - lost.val | 0, positives.val), _M0FP221microscope0332_2dstar10metascreen10proportion(advanced.val, positives.val));
}
function _M0FP221microscope0332_2dstar10metascreen14triage__action(code) {
  switch (code) {
    case 75: {
      return _M0FP221microscope0332_2dstar10metascreen14triage__actionN6constrS6927;
    }
    case 69: {
      return _M0FP221microscope0332_2dstar10metascreen14triage__actionN6constrS6928;
    }
    case 82: {
      return _M0FP221microscope0332_2dstar10metascreen14triage__actionN6constrS6929;
    }
    default: {
      return undefined;
    }
  }
}
function _M0FP221microscope0332_2dstar10metascreen22compare__triage__codes(labels, before, after) {
  const rows = new _M0TPB5ArrayGRP221microscope0332_2dstar10metascreen14PairedDecisionE([], 0);
  const a = _M0MPC16string6String4iter(before);
  const b = _M0MPC16string6String4iter(after);
  const _bind = labels.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = labels.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = labels.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            _decoded_next_string_index = _string_index + 2 | 0;
            _decoded_char = _M0MPC13int3Int16unsafe__to__char((((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0);
            break _L;
          } else {
            _decoded_next_string_index = _string_index + 1 | 0;
            _decoded_char = _M0MPC13int3Int16unsafe__to__char(_bind$2);
            break _L;
          }
        } else {
          _decoded_next_string_index = _string_index + 1 | 0;
          _decoded_char = _M0MPC13int3Int16unsafe__to__char(_bind$2);
          break _L;
        }
      }
      const _next_string_index = _decoded_next_string_index;
      const label = _decoded_char;
      if (label === 48 || label === 49) {
        _L$2: {
          _L$3: {
            let left;
            _L$4: {
              const _bind$2 = _M0MPB4Iter4nextGcE(a);
              if (_bind$2 === -1) {
                break _L$3;
              } else {
                const _Some = _bind$2;
                const _left = _Some;
                left = _left;
                break _L$4;
              }
            }
            let right;
            _L$5: {
              const _bind$2 = _M0MPB4Iter4nextGcE(b);
              if (_bind$2 === -1) {
                break _L$3;
              } else {
                const _Some = _bind$2;
                const _right = _Some;
                right = _right;
                break _L$5;
              }
            }
            _L$6: {
              _L$7: {
                let first;
                _L$8: {
                  const _bind$2 = _M0FP221microscope0332_2dstar10metascreen14triage__action(left);
                  if (_bind$2 === undefined) {
                    break _L$7;
                  } else {
                    const _Some = _bind$2;
                    const _first = _Some;
                    first = _first;
                    break _L$8;
                  }
                }
                let second;
                _L$9: {
                  const _bind$2 = _M0FP221microscope0332_2dstar10metascreen14triage__action(right);
                  if (_bind$2 === undefined) {
                    break _L$7;
                  } else {
                    const _Some = _bind$2;
                    const _second = _Some;
                    second = _second;
                    break _L$9;
                  }
                }
                _M0MPC15array5Array4pushGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(rows, new _M0TP221microscope0332_2dstar10metascreen14PairedDecision(label === 49, first, second));
                break _L$6;
              }
              return "null";
            }
            break _L$2;
          }
          return "null";
        }
      } else {
        return "null";
      }
      _tmp = _next_string_index;
      continue;
    } else {
      break;
    }
  }
  _L: {
    _L$2: {
      const _bind$2 = _M0MPB4Iter4nextGcE(a);
      if (_bind$2 === -1) {
        const _bind$3 = _M0MPB4Iter4nextGcE(b);
        if (_bind$3 === -1) {
        } else {
          break _L$2;
        }
      } else {
        break _L$2;
      }
      break _L;
    }
    return "null";
  }
  return _M0MPC14json4Json17stringify_2einner(_M0FPC14json8to__jsonGRP221microscope0332_2dstar10metascreen11PairedAuditE(_M0FP221microscope0332_2dstar10metascreen15compare__triage(rows)), false, 0, undefined);
}
function _M0IP221microscope0332_2dstar10metascreen10TruthValuePC14json6ToJson8to__json(self) {
  switch (self) {
    case 0: {
      return _M0MPC14json4Json6string("TRUE");
    }
    case 1: {
      return _M0MPC14json4Json6string("FALSE");
    }
    default: {
      return _M0MPC14json4Json6string("UNKNOWN");
    }
  }
}
function _M0FP221microscope0332_2dstar10metascreen14normalize__doi(input) {
  const doi = new _M0TPB8MutLocalGsE(_M0MPC16string10StringView9to__owned(_M0MPC16string10StringView9to__lower(_M0MPC16string6String4trim(input, undefined))));
  const _bind = new _M0TPB5ArrayGsE(["doi:", "https://doi.org/", "http://doi.org/", "https://dx.doi.org/", "http://dx.doi.org/"], 5);
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const prefix = _bind$3[_];
      let rest;
      _L: {
        _L$2: {
          const _bind$4 = _M0MPC16string6String13strip__prefix(doi.val, new _M0TPC16string10StringView(prefix, 0, prefix.length));
          if (_bind$4 === undefined) {
          } else {
            const _Some = _bind$4;
            const _rest = _Some;
            rest = _rest;
            break _L$2;
          }
          break _L;
        }
        doi.val = _M0MPC16string10StringView9to__owned(_M0MPC16string10StringView4trim(rest, undefined));
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return doi.val;
}
function _M0FP221microscope0332_2dstar10metascreen15literature__key(input) {
  const key = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = _M0MPC16string6String9to__lower(input);
  const _bind$2 = _bind.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind$2) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$3 = _bind.charCodeAt(_string_index);
        if (_bind$3 >= 55296 && _bind$3 <= 56319 && (_string_index + 1 | 0) < _bind$2) {
          const _bind$4 = _bind.charCodeAt(_string_index + 1 | 0);
          if (_bind$4 >= 56320 && _bind$4 <= 57343) {
            _decoded_next_string_index = _string_index + 2 | 0;
            _decoded_char = _M0MPC13int3Int16unsafe__to__char((((Math.imul(_bind$3 - 55296 | 0, 1024) | 0) + _bind$4 | 0) - 56320 | 0) + 65536 | 0);
            break _L;
          } else {
            _decoded_next_string_index = _string_index + 1 | 0;
            _decoded_char = _M0MPC13int3Int16unsafe__to__char(_bind$3);
            break _L;
          }
        } else {
          _decoded_next_string_index = _string_index + 1 | 0;
          _decoded_char = _M0MPC13int3Int16unsafe__to__char(_bind$3);
          break _L;
        }
      }
      const _next_string_index = _decoded_next_string_index;
      const c = _decoded_char;
      if (_M0MPC14char4Char21is__ascii__alphabetic(c) || (_M0MPC14char4Char16is__ascii__digit(c) || !_M0MPC14char4Char9is__ascii(c))) {
        _M0IPB13StringBuilderPB6Logger11write__char(key, c);
      }
      _tmp = _next_string_index;
      continue;
    } else {
      break;
    }
  }
  return _M0MPB13StringBuilder10to__string(key);
}
function _M0FP221microscope0332_2dstar10metascreen12title__pairs(title) {
  const _bind = [];
  const pairs = _M0MPB3Map3MapGUccEiE(new _M0TPB9ArrayViewGUUccEiEE(_bind, 0, 0), undefined);
  const last = new _M0TPB8MutLocalGOcE(-1);
  const _bind$2 = title.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind$2) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$3 = title.charCodeAt(_string_index);
        if (_bind$3 >= 55296 && _bind$3 <= 56319 && (_string_index + 1 | 0) < _bind$2) {
          const _bind$4 = title.charCodeAt(_string_index + 1 | 0);
          if (_bind$4 >= 56320 && _bind$4 <= 57343) {
            _decoded_next_string_index = _string_index + 2 | 0;
            _decoded_char = _M0MPC13int3Int16unsafe__to__char((((Math.imul(_bind$3 - 55296 | 0, 1024) | 0) + _bind$4 | 0) - 56320 | 0) + 65536 | 0);
            break _L;
          } else {
            _decoded_next_string_index = _string_index + 1 | 0;
            _decoded_char = _M0MPC13int3Int16unsafe__to__char(_bind$3);
            break _L;
          }
        } else {
          _decoded_next_string_index = _string_index + 1 | 0;
          _decoded_char = _M0MPC13int3Int16unsafe__to__char(_bind$3);
          break _L;
        }
      }
      const _next_string_index = _decoded_next_string_index;
      const c = _decoded_char;
      let prev;
      _L$2: {
        _L$3: {
          const _bind$3 = last.val;
          if (_bind$3 === -1) {
          } else {
            const _Some = _bind$3;
            const _prev = _Some;
            prev = _prev;
            break _L$3;
          }
          break _L$2;
        }
        const key = { _0: prev, _1: c };
        _M0MPB3Map3setGUccEiE(pairs, key, _M0MPC16option6Option10unwrap__orGiE(_M0MPB3Map3getGUccEiE(pairs, key), 0) + 1 | 0);
      }
      last.val = c;
      _tmp = _next_string_index;
      continue;
    } else {
      break;
    }
  }
  return pairs;
}
function _M0FP221microscope0332_2dstar10metascreen17title__similarity(a, b) {
  if (a === b && _M0IP016_24default__implPB2Eq10not__equalGsE(a, "")) {
    return 1000;
  }
  const left = _M0FP221microscope0332_2dstar10metascreen12title__pairs(a);
  const right = _M0FP221microscope0332_2dstar10metascreen12title__pairs(b);
  const common = new _M0TPB8MutLocalGiE(0);
  const total = new _M0TPB8MutLocalGiE(0);
  const _it = _M0MPB3Map5iter2GUccEiE(left);
  while (true) {
    let key;
    let n;
    _L: {
      const _bind = _M0MPB5Iter24nextGUccEiE(_it);
      if (_bind === undefined) {
        break;
      } else {
        const _Some = _bind;
        const _x = _Some;
        const _key = _x._0;
        const _n = _x._1;
        key = _key;
        n = _n;
        break _L;
      }
    }
    common.val = common.val + _M0MPC13int3Int3min(n, _M0MPC16option6Option10unwrap__orGiE(_M0MPB3Map3getGUccEiE(right, key), 0)) | 0;
    total.val = total.val + n | 0;
    continue;
  }
  const _it$2 = _M0MPB3Map5iter2GUccEiE(right);
  while (true) {
    let n;
    _L: {
      const _bind = _M0MPB5Iter24nextGUccEiE(_it$2);
      if (_bind === undefined) {
        break;
      } else {
        const _Some = _bind;
        const _x = _Some;
        const _n = _x._1;
        n = _n;
        break _L;
      }
    }
    total.val = total.val + n | 0;
    continue;
  }
  if (total.val === 0) {
    return 0;
  } else {
    const _tmp = Math.imul(2000, common.val) | 0;
    const _tmp$2 = total.val;
    if (_tmp$2 === 0) {
      $panic();
    }
    return _tmp / _tmp$2 | 0;
  }
}
function _M0FP221microscope0332_2dstar10metascreen17identifier__clash(a, b) {
  return _M0IP016_24default__implPB2Eq10not__equalGsE(a, "") && (_M0IP016_24default__implPB2Eq10not__equalGsE(b, "") && _M0IP016_24default__implPB2Eq10not__equalGsE(a, b));
}
function _M0FP221microscope0332_2dstar10metascreen17match__literature(doi1, doi2, pmid1, pmid2, score, same_authors, same_year, same_lead, same_journal, different_report) {
  const doi = _M0IP016_24default__implPB2Eq10not__equalGsE(doi1, "") && doi1 === doi2;
  const pmid = _M0IP016_24default__implPB2Eq10not__equalGsE(pmid1, "") && pmid1 === pmid2;
  const corroborated = same_lead || same_journal && same_year;
  if (!doi && (!pmid && (score < 1000 && (!corroborated || score < 820)))) {
    return "";
  }
  if (_M0FP221microscope0332_2dstar10metascreen17identifier__clash(doi1, doi2) || _M0FP221microscope0332_2dstar10metascreen17identifier__clash(pmid1, pmid2)) {
    return "IDENTIFIER_CONFLICT";
  }
  if (different_report) {
    return "RELATED_REPORT";
  }
  if (doi) {
    return "DOI";
  }
  if (pmid) {
    return "PMID";
  }
  if (score === 1000 && (same_authors && same_year)) {
    return "TITLE_AUTHORS_YEAR";
  }
  if (corroborated) {
    return "FUZZY";
  }
  return "";
}
function _M0FP221microscope0332_2dstar10metascreen16locate__citation(source, quote, occurrence) {
  if (occurrence > 0 && (occurrence <= 10000 && quote.length > 0)) {
    const offset = new _M0TPB8MutLocalGiE(0);
    const _bind = 0;
    let _tmp = _bind;
    while (true) {
      const _ = _tmp;
      if (_ < occurrence) {
        let index;
        _L: {
          const _bind$2 = _M0MPC16string10StringView4find(_M0MPC16string6String21clamped__view_2einner(source, offset.val, undefined), new _M0TPC16string10StringView(quote, 0, quote.length));
          if (_bind$2 === undefined) {
            return -1;
          } else {
            const _Some = _bind$2;
            const _index = _Some;
            index = _index;
            break _L;
          }
        }
        offset.val = (offset.val + index | 0) + quote.length | 0;
        _tmp = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    return offset.val - quote.length | 0;
  } else {
    return -1;
  }
}
function _M0FP221microscope0332_2dstar10metascreen11exact__span(source, span) {
  return span.start >= 0 && (span.end > span.start && (span.end <= source.length && _M0MPC16string10StringView9to__owned(_M0MPC16string6String21clamped__view_2einner(source, span.start, span.end)) === span.quote));
}
function _M0FP221microscope0332_2dstar10metascreen13check__hybrid(program, data, facts, errors) {
  if (_M0MPC15array5Array6lengthGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(data.reviews) > 32 || _M0MPC15array5Array6lengthGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(data.evidence) > 2048) {
    const _bind = _M0FP221microscope0332_2dstar10metascreen6reject("invalid_hybrid_input", "$");
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  const _bind = [];
  const spans = _M0MPB3Map3MapGsRP221microscope0332_2dstar10metascreen12EvidenceSpanE(new _M0TPB9ArrayViewGUsRP221microscope0332_2dstar10metascreen12EvidenceSpanEE(_bind, 0, 0), undefined);
  const _bind$2 = [];
  const rules = _M0MPB3Map3MapGsRP221microscope0332_2dstar10metascreen15AtomicCriterionE(new _M0TPB9ArrayViewGUsRP221microscope0332_2dstar10metascreen15AtomicCriterionEE(_bind$2, 0, 0), undefined);
  const _bind$3 = program.rules;
  const _bind$4 = _bind$3.len;
  const _bind$5 = _bind$3.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$4) {
      const rule = _bind$5[_];
      _M0MPB3Map3setGsRP221microscope0332_2dstar10metascreen15AtomicCriterionE(rules, rule.id, rule);
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$6 = data.evidence;
  const _bind$7 = _bind$6.len;
  const _bind$8 = _bind$6.buf;
  let _tmp$2 = 0;
  while (true) {
    const i = _tmp$2;
    if (i < _bind$7) {
      const span = _bind$8[i];
      _L: {
        _L$2: {
          _L$3: {
            if (!_M0MPB3Map8containsGsRP221microscope0332_2dstar10metascreen12EvidenceSpanE(spans, span.id)) {
              if (span.recordId === data.recordId) {
                if (_M0MPB3Map8containsGsRP221microscope0332_2dstar10metascreen15AtomicCriterionE(rules, span.criterionId)) {
                  let source;
                  _L$4: {
                    const _bind$9 = _M0MPB3Map3getGssE(data.sources, span.field);
                    if (_bind$9 === undefined) {
                      break _L$3;
                    } else {
                      const _Some = _bind$9;
                      const _source = _Some;
                      source = _source;
                      break _L$4;
                    }
                  }
                  if (_M0FP221microscope0332_2dstar10metascreen11exact__span(source, span)) {
                    _M0MPB3Map3setGsRP221microscope0332_2dstar10metascreen12EvidenceSpanE(spans, span.id, span);
                  } else {
                    break _L$3;
                  }
                } else {
                  break _L$3;
                }
              } else {
                break _L$3;
              }
            } else {
              break _L$3;
            }
            break _L$2;
          }
          _M0MPC15array5Array4pushGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(errors, new _M0TP221microscope0332_2dstar10metascreen15ValidationError("core_quote_mismatch", `evidence/${_M0MPC13int3Int18to__string_2einner(i, 10)}`));
          break _L;
        }
        break _L;
      }
      _tmp$2 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$9 = facts.len;
  const _bind$10 = facts.buf;
  let _tmp$3 = 0;
  while (true) {
    const i = _tmp$3;
    if (i < _bind$9) {
      const f = _bind$10[i];
      _L: {
        const path = `facts/${_M0MPC13int3Int18to__string_2einner(i, 10)}`;
        _L$2: {
          _L$3: {
            let rule;
            _L$4: {
              const _bind$11 = _M0MPB3Map3getGsRP221microscope0332_2dstar10metascreen15AtomicCriterionE(rules, f.criterionId);
              if (_bind$11 === undefined) {
                break _L$3;
              } else {
                const _Some = _bind$11;
                const _rule = _Some;
                rule = _rule;
                break _L$4;
              }
            }
            if (rule.field === f.field) {
              if (_M0MPC15array5Array8containsGsE(new _M0TPB5ArrayGsE(["reported", "negated", "conflict", "unreported", "unparseable"], 5), f.status)) {
                if (!f.eligible && !(f.status === "reported" && (_M0FP221microscope0332_2dstar10metascreen8quantity(f.field) && !_M0MPC15array5Array9is__emptyGUisEE(f.evidenceIds)))) {
                  break _L;
                }
                const literal = new _M0TPB8MutLocalGbE(false);
                if (_M0IP016_24default__implPB2Eq10not__equalGORP221microscope0332_2dstar10metascreen5ScopeE(rule.scope, f.scope) || (_M0MPC15array5Array9is__emptyGUisEE(f.evidenceIds) || !_M0MPC15array5Array8containsGsE(new _M0TPB5ArrayGsE(["reported", "negated"], 2), f.status))) {
                  _M0MPC15array5Array4pushGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(errors, new _M0TP221microscope0332_2dstar10metascreen15ValidationError("core_scope_or_state", path));
                  break _L;
                }
                const _bind$11 = f.evidenceIds;
                const _bind$12 = _bind$11.len;
                const _bind$13 = _bind$11.buf;
                let _tmp$4 = 0;
                while (true) {
                  const _ = _tmp$4;
                  if (_ < _bind$12) {
                    const id = _bind$13[_];
                    _L$5: {
                      _L$6: {
                        _L$7: {
                          let span;
                          _L$8: {
                            const _bind$14 = _M0MPB3Map3getGsRP221microscope0332_2dstar10metascreen12EvidenceSpanE(spans, id);
                            if (_bind$14 === undefined) {
                              break _L$7;
                            } else {
                              const _Some = _bind$14;
                              const _span = _Some;
                              span = _span;
                              break _L$8;
                            }
                          }
                          if (span.criterionId === rule.id) {
                            if (_M0FP221microscope0332_2dstar10metascreen8quantity(f.field) && _M0FP221microscope0332_2dstar10metascreen17quantity__literal(f.value, f.unit, span.quote)) {
                              literal.val = true;
                            }
                          } else {
                            break _L$7;
                          }
                          break _L$6;
                        }
                        _M0MPC15array5Array4pushGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(errors, new _M0TP221microscope0332_2dstar10metascreen15ValidationError("core_invalid_link", path));
                        break _L$5;
                      }
                      break _L$5;
                    }
                    _tmp$4 = _ + 1 | 0;
                    continue;
                  } else {
                    break;
                  }
                }
                if (_M0FP221microscope0332_2dstar10metascreen8quantity(f.field) && (!literal.val || !_M0FP221microscope0332_2dstar10metascreen28valid__quantity__observation(rule, f.value, f.unit))) {
                  _M0MPC15array5Array4pushGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(errors, new _M0TP221microscope0332_2dstar10metascreen15ValidationError("core_quantity_mismatch", path));
                }
              } else {
                break _L$3;
              }
            } else {
              break _L$3;
            }
            break _L$2;
          }
          _M0MPC15array5Array4pushGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(errors, new _M0TP221microscope0332_2dstar10metascreen15ValidationError("core_invalid_fact", path));
          break _L;
        }
        break _L;
      }
      _tmp$3 = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return new _M0DTPC16result6ResultGuRP221microscope0332_2dstar10metascreen12CompileErrorE2Ok(undefined);
}
function _M0MP221microscope0332_2dstar10metascreen8WireFact6decode(f) {
  const _bind = f.status;
  let state;
  switch (_bind) {
    case "reported": {
      state = new _M0DTP221microscope0332_2dstar10metascreen9FactState8Reported(f.value);
      break;
    }
    case "negated": {
      state = new _M0DTP221microscope0332_2dstar10metascreen9FactState7Negated(f.value);
      break;
    }
    case "unreported": {
      state = _M0DTP221microscope0332_2dstar10metascreen9FactState10Unreported__;
      break;
    }
    case "conflict": {
      state = _M0DTP221microscope0332_2dstar10metascreen9FactState8Conflict__;
      break;
    }
    default: {
      state = _M0DTP221microscope0332_2dstar10metascreen9FactState11Unparseable__;
    }
  }
  return new _M0TP221microscope0332_2dstar10metascreen14LiteratureFact(f.criterionId, f.field, f.scope, state, f.unit, f.eligible, f.evidenceIds);
}
function _M0FP221microscope0332_2dstar10metascreen4read(input) {
  if (input.length <= 4000000) {
    return _M0FPC14json13parse_2einner(new _M0TPC16string10StringView(input, 0, input.length), 128, true, false);
  } else {
    return new _M0DTPC16result6ResultGRPC14json4JsonRP221microscope0332_2dstar10metascreen12CompileErrorE3Err(new _M0DTPC15error5Error59microscope0332_2dstar_2fmetascreen_2eCompileError_2eInvalid(_M0FP221microscope0332_2dstar10metascreen4readN6recordS7129));
  }
}
function _M0FP221microscope0332_2dstar10metascreen10read__rule(raw, scopes, cases) {
  let m;
  _L: {
    if (raw.$tag === 6) {
      const _Object = raw;
      const _m = _Object._0;
      m = _m;
      break _L;
    } else {
      return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen15AtomicCriterionRP221microscope0332_2dstar10metascreen12CompileErrorE3Err(new _M0DTPC15error5Error59microscope0332_2dstar_2fmetascreen_2eCompileError_2eInvalid(_M0FP221microscope0332_2dstar10metascreen10read__ruleN6recordS7131));
    }
  }
  const _bind = _M0FPC14json10from__jsonGsE(_M0MPC16option6Option19unwrap__or__defaultGRPC14json4JsonE(_M0MPB3Map3getGsRPC14json4JsonE(m, "id")), undefined);
  let id;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    id = _ok._0;
  } else {
    return _bind;
  }
  const _bind$2 = _M0FPC14json10from__jsonGsE(_M0MPC16option6Option19unwrap__or__defaultGRPC14json4JsonE(_M0MPB3Map3getGsRPC14json4JsonE(m, "type")), undefined);
  let direction;
  if (_bind$2.$tag === 1) {
    const _ok = _bind$2;
    direction = _ok._0;
  } else {
    return _bind$2;
  }
  const _bind$3 = _M0FPC14json10from__jsonGsE(_M0MPC16option6Option19unwrap__or__defaultGRPC14json4JsonE(_M0MPB3Map3getGsRPC14json4JsonE(m, "field")), undefined);
  let _tmp;
  if (_bind$3.$tag === 1) {
    const _ok = _bind$3;
    _tmp = _ok._0;
  } else {
    return _bind$3;
  }
  const _tmp$2 = _tmp;
  const _bind$4 = _M0FPC14json10from__jsonGsE(_M0MPC16option6Option19unwrap__or__defaultGRPC14json4JsonE(_M0MPB3Map3getGsRPC14json4JsonE(m, "stage")), undefined);
  let _tmp$3;
  if (_bind$4.$tag === 1) {
    const _ok = _bind$4;
    _tmp$3 = _ok._0;
  } else {
    return _bind$4;
  }
  const _tmp$4 = _tmp$3;
  const _bind$5 = _M0FPC14json10from__jsonGsE(_M0MPC16option6Option19unwrap__or__defaultGRPC14json4JsonE(_M0MPB3Map3getGsRPC14json4JsonE(m, "mode")), undefined);
  let _tmp$5;
  if (_bind$5.$tag === 1) {
    const _ok = _bind$5;
    _tmp$5 = _ok._0;
  } else {
    return _bind$5;
  }
  const _tmp$6 = _tmp$5;
  const _bind$6 = _M0FPC14json10from__jsonGbE(_M0MPC16option6Option19unwrap__or__defaultGRPC14json4JsonE(_M0MPB3Map3getGsRPC14json4JsonE(m, "required")), undefined);
  let _tmp$7;
  if (_bind$6.$tag === 1) {
    const _ok = _bind$6;
    _tmp$7 = _ok._0;
  } else {
    return _bind$6;
  }
  const _tmp$8 = _tmp$7;
  const _bind$7 = _M0FPC14json10from__jsonGsE(_M0MPC16option6Option19unwrap__or__defaultGRPC14json4JsonE(_M0MPB3Map3getGsRPC14json4JsonE(m, "op")), undefined);
  let _tmp$9;
  if (_bind$7.$tag === 1) {
    const _ok = _bind$7;
    _tmp$9 = _ok._0;
  } else {
    return _bind$7;
  }
  const _tmp$10 = _tmp$9;
  const _tmp$11 = _M0MPC16option6Option19unwrap__or__defaultGRPC14json4JsonE(_M0MPB3Map3getGsRPC14json4JsonE(m, "value"));
  const _bind$8 = _M0FPC14json10from__jsonGsE(_M0MPC16option6Option19unwrap__or__defaultGRPC14json4JsonE(_M0MPB3Map3getGsRPC14json4JsonE(m, "unit")), undefined);
  let _tmp$12;
  if (_bind$8.$tag === 1) {
    const _ok = _bind$8;
    _tmp$12 = _ok._0;
  } else {
    return _bind$8;
  }
  const _tmp$13 = _tmp$12;
  const _bind$9 = _M0FPC14json10from__jsonGsE(_M0MPC16option6Option19unwrap__or__defaultGRPC14json4JsonE(_M0MPB3Map3getGsRPC14json4JsonE(m, "reasonCode")), undefined);
  let _tmp$14;
  if (_bind$9.$tag === 1) {
    const _ok = _bind$9;
    _tmp$14 = _ok._0;
  } else {
    return _bind$9;
  }
  return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen15AtomicCriterionRPC15error5ErrorE2Ok(new _M0TP221microscope0332_2dstar10metascreen15AtomicCriterion(id, direction, _tmp$2, _tmp$4, _tmp$6, _tmp$8, _tmp$10, _tmp$11, _tmp$13, _tmp$14, _M0MPB3Map3getGsRP221microscope0332_2dstar10metascreen5ScopeE(scopes, id), _M0MPB3Map8containsGsbE(cases, id)));
}
function _M0FP221microscope0332_2dstar10metascreen7compile(ir, scopes, cases) {
  if (ir.schemaVersion !== 2 || (_M0MPC15array5Array6lengthGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(ir.rules) === 0 || (_M0MPC15array5Array6lengthGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(ir.rules) > 512 || _M0MPC15array5Array6lengthGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(ir.tags) > 512))) {
    const _bind = _M0FP221microscope0332_2dstar10metascreen6reject("criteria_limit_or_version", "ir");
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _ok._0;
    } else {
      return _bind;
    }
  }
  const rules = new _M0TPB5ArrayGRP221microscope0332_2dstar10metascreen15AtomicCriterionE([], 0);
  const _bind = [];
  const ids = _M0MPB3Map3MapGsiE(new _M0TPB9ArrayViewGUsiEE(_bind, 0, 0), undefined);
  const _bind$2 = [];
  const codes = _M0MPB3Map3MapGsiE(new _M0TPB9ArrayViewGUsiEE(_bind$2, 0, 0), undefined);
  const _bind$3 = ir.rules;
  const _bind$4 = _bind$3.len;
  const _bind$5 = _bind$3.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$4) {
      const raw = _bind$5[_];
      const _bind$6 = _M0FP221microscope0332_2dstar10metascreen10read__rule(raw, scopes, cases);
      let r;
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        r = _ok._0;
      } else {
        return _bind$6;
      }
      const _bind$7 = _M0FP221microscope0332_2dstar10metascreen14register__rule(r, rules, ids, codes);
      if (_bind$7.$tag === 1) {
        const _ok = _bind$7;
        _ok._0;
      } else {
        return _bind$7;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _it = _M0MPB3Map5iter2GsRPC14json4JsonE(scopes);
  while (true) {
    let id;
    _L: {
      const _bind$6 = _M0MPB5Iter24nextGsRPC14json4JsonE(_it);
      if (_bind$6 === undefined) {
        break;
      } else {
        const _Some = _bind$6;
        const _x = _Some;
        const _id = _x._0;
        id = _id;
        break _L;
      }
    }
    if (!_M0MPB3Map8containsGsiE(ids, id)) {
      const _bind$6 = _M0FP221microscope0332_2dstar10metascreen6reject("unknown_scope_rule", id);
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
    }
    continue;
  }
  const _it$2 = _M0MPB3Map5iter2GsbE(cases);
  while (true) {
    let id;
    _L: {
      const _bind$6 = _M0MPB5Iter24nextGsbE(_it$2);
      if (_bind$6 === undefined) {
        break;
      } else {
        const _Some = _bind$6;
        const _x = _Some;
        const _id = _x._0;
        id = _id;
        break _L;
      }
    }
    if (!_M0MPB3Map8containsGsiE(ids, id)) {
      const _bind$6 = _M0FP221microscope0332_2dstar10metascreen6reject("unknown_review_rule", id);
      if (_bind$6.$tag === 1) {
        const _ok = _bind$6;
        _ok._0;
      } else {
        return _bind$6;
      }
    }
    continue;
  }
  return _M0FP221microscope0332_2dstar10metascreen15finish__program(rules, ids, codes, ir.tags, ir.tree);
}
function _M0FP221microscope0332_2dstar10metascreen18prepare__screening(input) {
  let _try_err;
  _L: {
    const _bind = _M0FP221microscope0332_2dstar10metascreen4read(input);
    let _tmp;
    if (_bind.$tag === 1) {
      const _ok = _bind;
      _tmp = _ok._0;
    } else {
      const _err = _bind;
      _try_err = _err._0;
      break _L;
    }
    const _bind$2 = _M0FPC14json10from__jsonGRP221microscope0332_2dstar10metascreen14CompileRequestE(_tmp, undefined);
    let request;
    if (_bind$2.$tag === 1) {
      const _ok = _bind$2;
      request = _ok._0;
    } else {
      const _err = _bind$2;
      _try_err = _err._0;
      break _L;
    }
    const _bind$3 = [];
    const cases = _M0MPB3Map3MapGsbE(new _M0TPB9ArrayViewGUsbEE(_bind$3, 0, 0), undefined);
    const _bind$4 = request.caseReviewIds;
    const _bind$5 = _bind$4.len;
    const _bind$6 = _bind$4.buf;
    let _tmp$2 = 0;
    while (true) {
      const _ = _tmp$2;
      if (_ < _bind$5) {
        const id = _bind$6[_];
        _M0MPB3Map3setGsbE(cases, id, true);
        _tmp$2 = _ + 1 | 0;
        continue;
      } else {
        break;
      }
    }
    const _bind$7 = _M0FP221microscope0332_2dstar10metascreen7compile(request.ir, request.scopes, cases);
    let _tmp$3;
    if (_bind$7.$tag === 1) {
      const _ok = _bind$7;
      _tmp$3 = _ok._0;
    } else {
      const _err = _bind$7;
      _try_err = _err._0;
      break _L;
    }
    return new _M0TP221microscope0332_2dstar10metascreen8Compiled(_tmp$3, new _M0TPB5ArrayGRP221microscope0332_2dstar10metascreen15ValidationErrorE([], 0));
  }
  let issue;
  _L$2: {
    if (_try_err.$tag === 8) {
      const _Invalid = _try_err;
      const _issue = _Invalid._0;
      issue = _issue;
      break _L$2;
    } else {
      return new _M0TP221microscope0332_2dstar10metascreen8Compiled(undefined, new _M0TPB5ArrayGRP221microscope0332_2dstar10metascreen15ValidationErrorE([_M0FP221microscope0332_2dstar10metascreen18prepare__screeningN6recordS7172], 1));
    }
  }
  return new _M0TP221microscope0332_2dstar10metascreen8Compiled(undefined, new _M0TPB5ArrayGRP221microscope0332_2dstar10metascreen15ValidationErrorE([issue], 1));
}
function _M0FP221microscope0332_2dstar10metascreen22screening__diagnostics(compiled) {
  const _bind = [{ _0: "errors", _1: _M0FPC14json8to__jsonGRPB5ArrayGRP221microscope0332_2dstar10metascreen15ValidationErrorEE(compiled.errors) }, { _0: "engineVersion", _1: _M0IPC16string6StringPC14json6ToJson8to__json(_M0FP221microscope0332_2dstar10metascreen15engine__version) }];
  const payload = _M0MPC14json4Json6object(_M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 2), undefined));
  return _M0MPC14json4Json17stringify_2einner(payload, false, 0, undefined);
}
function _M0FP221microscope0332_2dstar10metascreen14run__screening(compiled, input) {
  let result;
  let _try_err;
  _L: {
    _L$2: {
      let program;
      _L$3: {
        const _bind = compiled.program;
        if (_bind === undefined) {
          _try_err = new _M0DTPC15error5Error59microscope0332_2dstar_2fmetascreen_2eCompileError_2eInvalid(_M0FP221microscope0332_2dstar10metascreen14run__screeningN6recordS7193);
          break _L$2;
        } else {
          const _Some = _bind;
          const _program = _Some;
          program = _program;
          break _L$3;
        }
      }
      const _bind = _M0FP221microscope0332_2dstar10metascreen4read(input);
      let _tmp;
      if (_bind.$tag === 1) {
        const _ok = _bind;
        _tmp = _ok._0;
      } else {
        const _err = _bind;
        _try_err = _err._0;
        break _L$2;
      }
      const _bind$2 = _M0FPC14json10from__jsonGRP221microscope0332_2dstar10metascreen17EvaluationRequestE(_tmp, undefined);
      let request;
      if (_bind$2.$tag === 1) {
        const _ok = _bind$2;
        request = _ok._0;
      } else {
        const _err = _bind$2;
        _try_err = _err._0;
        break _L$2;
      }
      const _bind$3 = request.stage;
      let stage;
      switch (_bind$3) {
        case "abstract": {
          stage = 0;
          break;
        }
        case "fulltext": {
          stage = 1;
          break;
        }
        default: {
          _try_err = new _M0DTPC15error5Error59microscope0332_2dstar_2fmetascreen_2eCompileError_2eInvalid(_M0FP221microscope0332_2dstar10metascreen14run__screeningN6recordS7192);
          break _L$2;
        }
      }
      if (_M0MPC15array5Array6lengthGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(request.facts) > 2048) {
        const _bind$4 = _M0FP221microscope0332_2dstar10metascreen6reject("invalid_evaluation_input", "$");
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          const _err = _bind$4;
          _try_err = _err._0;
          break _L$2;
        }
      }
      const errors = new _M0TPB5ArrayGRP221microscope0332_2dstar10metascreen15ValidationErrorE([], 0);
      let data;
      _L$4: {
        _L$5: {
          const _bind$4 = request.hybrid;
          if (_bind$4 === undefined) {
          } else {
            const _Some = _bind$4;
            const _data = _Some;
            data = _data;
            break _L$5;
          }
          break _L$4;
        }
        const _bind$4 = _M0FP221microscope0332_2dstar10metascreen13check__hybrid(program, data, request.facts, errors);
        if (_bind$4.$tag === 1) {
          const _ok = _bind$4;
          _ok._0;
        } else {
          const _err = _bind$4;
          _try_err = _err._0;
          break _L$2;
        }
      }
      const _tmp$2 = _M0MPC15array5Array3mapGRP221microscope0332_2dstar10metascreen8WireFactRP221microscope0332_2dstar10metascreen14LiteratureFactE(request.facts, _M0MP221microscope0332_2dstar10metascreen8WireFact6decode);
      const _tmp$3 = request.evidenceInvalid || !_M0MPC15array5Array9is__emptyGUisEE(errors);
      const _tmp$4 = _M0MPC16option6Option3mapGRP221microscope0332_2dstar10metascreen11HybridInputRPB5ArrayGsEE(request.hybrid, (h) => h.reviews);
      const _bind$4 = _M0MPC16option6Option4bindGRP221microscope0332_2dstar10metascreen11HybridInputbE(request.hybrid, (h) => h.initial);
      const decision = _M0FP221microscope0332_2dstar10metascreen18decide__at_2einner(program, _tmp$2, stage, _tmp$3, _tmp$4, _bind$4 === -1 ? false : _bind$4);
      const _bind$5 = [{ _0: "ok", _1: _M0MPC14json4Json7boolean(true) }, { _0: "decision", _1: _M0FPC14json8to__jsonGRP221microscope0332_2dstar10metascreen17ScreeningDecisionE(decision) }, { _0: "issues", _1: _M0FPC14json8to__jsonGRPB5ArrayGRP221microscope0332_2dstar10metascreen15ValidationErrorEE(errors) }];
      result = _M0MPC14json4Json6object(_M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$5, 0, 3), undefined));
      break _L;
    }
    let issue;
    _L$3: {
      _L$4: {
        if (_try_err.$tag === 8) {
          const _Invalid = _try_err;
          const _issue = _Invalid._0;
          issue = _issue;
          break _L$4;
        } else {
          const _tmp = { _0: "ok", _1: _M0MPC14json4Json7boolean(false) };
          const _bind = [{ _0: "code", _1: _M0MPC14json4Json6string("invalid_input") }, { _0: "path", _1: _M0MPC14json4Json6string("$") }];
          const _bind$2 = [_tmp, { _0: "errors", _1: _M0MPC14json4Json5array(new _M0TPB5ArrayGRPC14json4JsonE([_M0MPC14json4Json6object(_M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 2), undefined))], 1)) }];
          result = _M0MPC14json4Json6object(_M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind$2, 0, 2), undefined));
        }
        break _L$3;
      }
      const _bind = [{ _0: "ok", _1: _M0MPC14json4Json7boolean(false) }, { _0: "errors", _1: _M0MPC14json4Json5array(new _M0TPB5ArrayGRPC14json4JsonE([_M0FPC14json8to__jsonGRP221microscope0332_2dstar10metascreen15ValidationErrorE(issue)], 1)) }];
      result = _M0MPC14json4Json6object(_M0MPB3Map3MapGsRPC14json4JsonE(new _M0TPB9ArrayViewGUsRPC14json4JsonEE(_bind, 0, 2), undefined));
    }
  }
  return _M0MPC14json4Json17stringify_2einner(result, false, 0, undefined);
}
function _M0FP221microscope0332_2dstar10metascreen12known__match(a, b) {
  return _M0IP016_24default__implPB2Eq10not__equalGsE(a, "") && a === b;
}
function _M0FP221microscope0332_2dstar10metascreen10same__year(a, b) {
  return a.year !== 0 && a.year === b.year;
}
function _M0FP221microscope0332_2dstar10metascreen12report__kind(a, b, score) {
  const kind = _M0FP221microscope0332_2dstar10metascreen17match__literature(a.doi, b.doi, a.pmid, b.pmid, score, _M0FP221microscope0332_2dstar10metascreen12known__match(a.authors, b.authors), _M0FP221microscope0332_2dstar10metascreen10same__year(a, b), _M0FP221microscope0332_2dstar10metascreen12known__match(a.lead, b.lead), _M0FP221microscope0332_2dstar10metascreen12known__match(a.journal, b.journal), _M0IP016_24default__implPB2Eq10not__equalGbE(a.conference, b.conference) || _M0IP016_24default__implPB2Eq10not__equalGsE(a.followup, b.followup));
  return _M0IP016_24default__implPB2Eq10not__equalGsE(kind, "") && (a.conflict || b.conflict) ? "IDENTIFIER_CONFLICT" : kind;
}
function _M0FP221microscope0332_2dstar10metascreen17citation__bucketsGUsiEE(indices, key) {
  const _bind = [];
  const index = _M0MPB3Map3MapGUsiERPB5ArrayGiEE(new _M0TPB9ArrayViewGUUsiERPB5ArrayGiEEE(_bind, 0, 0), undefined);
  const groups = new _M0TPB5ArrayGRPB5ArrayGiEE([], 0);
  const _bind$2 = indices.len;
  const _bind$3 = indices.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const i = _bind$3[_];
      let k;
      _L: {
        _L$2: {
          const _bind$4 = key(i);
          if (_bind$4 === undefined) {
          } else {
            const _Some = _bind$4;
            const _k = _Some;
            k = _k;
            break _L$2;
          }
          break _L;
        }
        let group;
        _L$3: {
          _L$4: {
            const _bind$4 = _M0MPB3Map3getGUsiERPB5ArrayGiEE(index, k);
            if (_bind$4 === undefined) {
              const group$2 = new _M0TPB5ArrayGiE([i], 1);
              _M0MPB3Map3setGUsiERPB5ArrayGiEE(index, k, group$2);
              _M0MPC15array5Array4pushGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(groups, group$2);
            } else {
              const _Some = _bind$4;
              const _group = _Some;
              group = _group;
              break _L$4;
            }
            break _L$3;
          }
          _M0MPC15array5Array4pushGiE(group, i);
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0MPC15array5Array6filterGRPB5ArrayGiEE(groups, (group) => _M0MPC15array5Array6lengthGiE(group) > 1);
}
function _M0FP221microscope0332_2dstar10metascreen17citation__bucketsGsE(indices, key) {
  const _bind = [];
  const index = _M0MPB3Map3MapGsRPB5ArrayGiEE(new _M0TPB9ArrayViewGUsRPB5ArrayGiEEE(_bind, 0, 0), undefined);
  const groups = new _M0TPB5ArrayGRPB5ArrayGiEE([], 0);
  const _bind$2 = indices.len;
  const _bind$3 = indices.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const i = _bind$3[_];
      let k;
      _L: {
        _L$2: {
          const _bind$4 = key(i);
          if (_bind$4 === undefined) {
          } else {
            const _Some = _bind$4;
            const _k = _Some;
            k = _k;
            break _L$2;
          }
          break _L;
        }
        let group;
        _L$3: {
          _L$4: {
            const _bind$4 = _M0MPB3Map3getGsRPB5ArrayGiEE(index, k);
            if (_bind$4 === undefined) {
              const group$2 = new _M0TPB5ArrayGiE([i], 1);
              _M0MPB3Map3setGsRPB5ArrayGiEE(index, k, group$2);
              _M0MPC15array5Array4pushGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(groups, group$2);
            } else {
              const _Some = _bind$4;
              const _group = _Some;
              group = _group;
              break _L$4;
            }
            break _L$3;
          }
          _M0MPC15array5Array4pushGiE(group, i);
        }
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return _M0MPC15array5Array6filterGRPB5ArrayGiEE(groups, (group) => _M0MPC15array5Array6lengthGiE(group) > 1);
}
function _M0FP221microscope0332_2dstar10metascreen10known__key(s) {
  return s === "" ? undefined : s;
}
function _M0FP221microscope0332_2dstar10metascreen9year__key(key, year) {
  return key === "" || year === 0 ? undefined : { _0: key, _1: year };
}
function _M0MP221microscope0332_2dstar10metascreen12CandidateSet7propose(self, members, kind, score) {
  if (kind === "") {
    return undefined;
  }
  if (_M0MPC15array5Array6lengthGiE(members) === 2) {
    const i = _M0MPC15array5Array2atGiE(members, 0);
    const j = _M0MPC15array5Array2atGiE(members, 1);
    const pair = { _0: _M0MPC13int3Int3min(i, j), _1: _M0MPC13int3Int3max(i, j) };
    if (!_M0MPB3Map8containsGUiiEbE(self.pairs, pair)) {
      _M0MPB3Map3setGUiiEbE(self.pairs, pair, true);
      _M0MPC15array5Array4pushGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(self.output, new _M0TP221microscope0332_2dstar10metascreen18DuplicateCandidate(members, kind, score));
    }
    return undefined;
  }
  const canonical = _M0MPC15array5Array4copyGiE(members);
  _M0MPC15array5Array4sortGiE(canonical);
  const identity = _M0MPC14json4Json17stringify_2einner(_M0FPC14json8to__jsonGRPB5ArrayGiEE(canonical), false, 0, undefined);
  if (!_M0MPB3Map8containsGsbE(self.emitted, identity)) {
    _M0MPB3Map3setGsbE(self.emitted, identity, true);
    _M0MPC15array5Array4pushGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(self.output, new _M0TP221microscope0332_2dstar10metascreen18DuplicateCandidate(members, kind, score));
    return;
  } else {
    return;
  }
}
function _M0MP221microscope0332_2dstar10metascreen12CandidateSet12has__related(self, indices) {
  const first = _M0MPC15array5Array2atGUisEE(self.rows, _M0MPC15array5Array2atGiE(indices, 0));
  return _M0MPC15array5Array3anyGiE(indices, (i) => {
    const row = _M0MPC15array5Array2atGUisEE(self.rows, i);
    return _M0IP016_24default__implPB2Eq10not__equalGbE(first.conference, row.conference) || _M0IP016_24default__implPB2Eq10not__equalGsE(first.followup, row.followup);
  });
}
function _M0MP221microscope0332_2dstar10metascreen12CandidateSet5exact(self, indices) {
  const first = _M0MPC15array5Array2atGUisEE(self.rows, _M0MPC15array5Array2atGiE(indices, 0));
  const doi = new _M0TPB8MutLocalGsE(first.doi);
  const pmid = new _M0TPB8MutLocalGsE(first.pmid);
  const common_doi = new _M0TPB8MutLocalGbE(_M0IP016_24default__implPB2Eq10not__equalGsE(doi.val, ""));
  const common_pmid = new _M0TPB8MutLocalGbE(_M0IP016_24default__implPB2Eq10not__equalGsE(pmid.val, ""));
  const _bind = indices.len;
  const _bind$2 = indices.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind) {
      const i = _bind$2[_];
      const row = _M0MPC15array5Array2atGUisEE(self.rows, i);
      if (row.conflict || (_M0FP221microscope0332_2dstar10metascreen17identifier__clash(doi.val, row.doi) || _M0FP221microscope0332_2dstar10metascreen17identifier__clash(pmid.val, row.pmid))) {
        _M0MP221microscope0332_2dstar10metascreen12CandidateSet7propose(self, indices, "IDENTIFIER_CONFLICT", undefined);
        return undefined;
      }
      if (doi.val === "") {
        doi.val = row.doi;
      }
      if (pmid.val === "") {
        pmid.val = row.pmid;
      }
      if (row.doi === "") {
        common_doi.val = false;
      }
      if (row.pmid === "") {
        common_pmid.val = false;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  if (common_doi.val || common_pmid.val) {
    const second = _M0MPC15array5Array2atGUisEE(self.rows, _M0MPC15array5Array2atGiE(indices, 1));
    const kind = _M0MP221microscope0332_2dstar10metascreen12CandidateSet12has__related(self, indices) ? "RELATED_REPORT" : _M0FP221microscope0332_2dstar10metascreen12known__match(first.doi, second.doi) ? "DOI" : "PMID";
    _M0MP221microscope0332_2dstar10metascreen12CandidateSet7propose(self, indices, kind, undefined);
    return undefined;
  }
  const _bind$3 = _M0FP221microscope0332_2dstar10metascreen17citation__bucketsGUsiEE(indices, (i) => {
    const row = _M0MPC15array5Array2atGUisEE(self.rows, i);
    return _M0FP221microscope0332_2dstar10metascreen9year__key(row.authors, row.year);
  });
  const _bind$4 = _bind$3.len;
  const _bind$5 = _bind$3.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$4) {
      const group = _bind$5[_];
      const kind = _M0MP221microscope0332_2dstar10metascreen12CandidateSet12has__related(self, group) ? "RELATED_REPORT" : "TITLE_AUTHORS_YEAR";
      _M0MP221microscope0332_2dstar10metascreen12CandidateSet7propose(self, group, kind, _M0MP221microscope0332_2dstar10metascreen12CandidateSet5exactN6constrS7294);
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FP221microscope0332_2dstar10metascreen12title__order(a, b) {
  const _bind = 0;
  const _bind$2 = _M0MPC13int3Int3min(a.length, b.length);
  let _tmp = _bind;
  while (true) {
    const i = _tmp;
    if (i < _bind$2) {
      const cmp = _M0IPC16uint166UInt16PB7Compare7compare(i >>> 0 < a.length ? a.charCodeAt(i) : $oob(), i >>> 0 < b.length ? b.charCodeAt(i) : $oob());
      if (cmp !== 0) {
        return cmp;
      }
      _tmp = i + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return $compare_int(a.length, b.length);
}
function _M0MP221microscope0332_2dstar10metascreen12CandidateSet18compare__neighbors(self, indices) {
  const rows = self.rows;
  _M0MPC15array5Array8sort__byGiE(indices, (i, j) => {
    const order = _M0FP221microscope0332_2dstar10metascreen12title__order(_M0MPC15array5Array2atGUisEE(rows, i).title, _M0MPC15array5Array2atGUisEE(rows, j).title);
    return order === 0 ? $compare_int(i, j) : order;
  });
  const _bind = indices.len;
  const _bind$2 = indices.buf;
  let _tmp = 0;
  while (true) {
    const pos = _tmp;
    if (pos < _bind) {
      const i = _bind$2[pos];
      const a = _M0MPC15array5Array2atGUisEE(rows, i);
      let _tmp$2 = pos + 1 | 0;
      while (true) {
        const offset = _tmp$2;
        if (offset < _M0MPC13int3Int3min(pos + 9 | 0, _M0MPC15array5Array6lengthGiE(indices))) {
          _L: {
            const j = _M0MPC15array5Array2atGiE(indices, offset);
            const b = _M0MPC15array5Array2atGUisEE(rows, j);
            if (_M0FP221microscope0332_2dstar10metascreen12known__match(a.doi, b.doi) || _M0FP221microscope0332_2dstar10metascreen12known__match(a.pmid, b.pmid)) {
              break _L;
            }
            if (a.title === b.title && (_M0FP221microscope0332_2dstar10metascreen17identifier__clash(a.doi, b.doi) || (_M0FP221microscope0332_2dstar10metascreen17identifier__clash(a.pmid, b.pmid) || _M0FP221microscope0332_2dstar10metascreen12known__match(a.authors, b.authors) && _M0FP221microscope0332_2dstar10metascreen10same__year(a, b)))) {
              break _L;
            }
            if (_M0MPB3Map8containsGUiiEbE(self.pairs, { _0: _M0MPC13int3Int3min(i, j), _1: _M0MPC13int3Int3max(i, j) })) {
              break _L;
            }
            const score = _M0FP221microscope0332_2dstar10metascreen17title__similarity(a.title, b.title);
            const kind = _M0FP221microscope0332_2dstar10metascreen12report__kind(a, b, score);
            _M0MP221microscope0332_2dstar10metascreen12CandidateSet7propose(self, new _M0TPB5ArrayGiE([i, j], 2), kind, score);
            break _L;
          }
          _tmp$2 = offset + 1 | 0;
          continue;
        } else {
          break;
        }
      }
      _tmp = pos + 1 | 0;
      continue;
    } else {
      return;
    }
  }
}
function _M0FP221microscope0332_2dstar10metascreen21duplicate__candidates(rows) {
  const _bind = [];
  const _tmp = _M0MPB3Map3MapGsbE(new _M0TPB9ArrayViewGUsbEE(_bind, 0, 0), undefined);
  const _bind$2 = [];
  const set = new _M0TP221microscope0332_2dstar10metascreen12CandidateSet(rows, _tmp, _M0MPB3Map3MapGUiiEbE(new _M0TPB9ArrayViewGUUiiEbEE(_bind$2, 0, 0), undefined), new _M0TPB5ArrayGRP221microscope0332_2dstar10metascreen18DuplicateCandidateE([], 0));
  const indices = _M0MPC15array5Array5makeiGiE(_M0MPC15array5Array6lengthGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(rows), (i) => i);
  const _bind$3 = new _M0TPB5ArrayGWRP221microscope0332_2dstar10metascreen11CitationKeyEsE([(r) => r.doi, (r) => r.pmid, (r) => r.title], 3);
  const _bind$4 = _bind$3.len;
  const _bind$5 = _bind$3.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$4) {
      const field = _bind$5[_];
      const _bind$6 = _M0FP221microscope0332_2dstar10metascreen17citation__bucketsGsE(indices, (i) => _M0FP221microscope0332_2dstar10metascreen10known__key(field(_M0MPC15array5Array2atGUisEE(rows, i))));
      const _bind$7 = _bind$6.len;
      const _bind$8 = _bind$6.buf;
      let _tmp$3 = 0;
      while (true) {
        const _$2 = _tmp$3;
        if (_$2 < _bind$7) {
          const group = _bind$8[_$2];
          _M0MP221microscope0332_2dstar10metascreen12CandidateSet5exact(set, group);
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
  const _bind$6 = _M0FP221microscope0332_2dstar10metascreen17citation__bucketsGsE(indices, (i) => _M0FP221microscope0332_2dstar10metascreen10known__key(_M0MPC15array5Array2atGUisEE(rows, i).lead));
  const _bind$7 = _bind$6.len;
  const _bind$8 = _bind$6.buf;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$3;
    if (_ < _bind$7) {
      const group = _bind$8[_];
      _M0MP221microscope0332_2dstar10metascreen12CandidateSet18compare__neighbors(set, group);
      _tmp$3 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$9 = _M0FP221microscope0332_2dstar10metascreen17citation__bucketsGUsiEE(indices, (i) => {
    const row = _M0MPC15array5Array2atGUisEE(rows, i);
    return _M0FP221microscope0332_2dstar10metascreen9year__key(row.journal, row.year);
  });
  const _bind$10 = _bind$9.len;
  const _bind$11 = _bind$9.buf;
  let _tmp$4 = 0;
  while (true) {
    const _ = _tmp$4;
    if (_ < _bind$10) {
      const group = _bind$11[_];
      _M0MP221microscope0332_2dstar10metascreen12CandidateSet18compare__neighbors(set, group);
      _tmp$4 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  return set.output;
}
function _M0FP221microscope0332_2dstar10metascreen20new__citation__index() {
  return new _M0TP221microscope0332_2dstar10metascreen13CitationIndex(new _M0TPB5ArrayGRP221microscope0332_2dstar10metascreen11CitationKeyE([], 0));
}
function _M0FP221microscope0332_2dstar10metascreen15index__citation(index, title, authors, lead, year, journal, doi, pmid, conflict, conference, followup) {
  _M0MPC15array5Array4pushGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(index.rows, new _M0TP221microscope0332_2dstar10metascreen11CitationKey(title, authors, lead, year, journal, doi, pmid, conflict, conference, followup));
}
function _M0FP221microscope0332_2dstar10metascreen20citation__candidates(index) {
  return _M0MPC14json4Json17stringify_2einner(_M0FPC14json8to__jsonGRPB5ArrayGRP221microscope0332_2dstar10metascreen18DuplicateCandidateEE(_M0FP221microscope0332_2dstar10metascreen21duplicate__candidates(index.rows)), false, 0, undefined);
}
function _M0MP221microscope0332_2dstar10metascreen11StudyDesign4code(self) {
  switch (self) {
    case 0: {
      return "randomized";
    }
    case 1: {
      return "retrospective";
    }
    case 2: {
      return "synthesis";
    }
    case 3: {
      return "qualitative";
    }
    default: {
      return "case_report";
    }
  }
}
function _M0FP221microscope0332_2dstar10metascreen20design__gate_2einner(cohorts, qualitative) {
  const blocked = new _M0TPB5ArrayGRP221microscope0332_2dstar10metascreen11StudyDesignE([2, 4], 2);
  if (!cohorts) {
    _M0MPC15array5Array4pushGRP221microscope0332_2dstar10metascreen11StudyDesignE(blocked, 1);
  }
  if (!qualitative) {
    _M0MPC15array5Array4pushGRP221microscope0332_2dstar10metascreen11StudyDesignE(blocked, 3);
  }
  const conditions = _M0MPC15array5Array3mapGRP221microscope0332_2dstar10metascreen11StudyDesignRP221microscope0332_2dstar10metascreen9ConditionE(blocked, (kind) => new _M0TP221microscope0332_2dstar10metascreen9Condition(_M0MP221microscope0332_2dstar10metascreen11StudyDesign4code(kind), 1, 0, new _M0DTP221microscope0332_2dstar10metascreen9Predicate8DesignIs(_M0MP221microscope0332_2dstar10metascreen11StudyDesign4code(kind))));
  const _bind = _M0FP221microscope0332_2dstar10metascreen8protocol(conditions);
  let _tmp;
  if (_bind.$tag === 1) {
    const _ok = _bind;
    _tmp = _ok._0;
  } else {
    return _bind;
  }
  return new _M0DTPC16result6ResultGRP221microscope0332_2dstar10metascreen10DesignGateRP221microscope0332_2dstar10metascreen12CompileErrorE2Ok(new _M0TP221microscope0332_2dstar10metascreen10DesignGate(_tmp));
}
function _M0FP221microscope0332_2dstar10metascreen11ascii__fold(source) {
  const out = _M0MPB13StringBuilder21StringBuilder_2einner(8);
  const _bind = source.length;
  let _tmp = 0;
  while (true) {
    const _string_index = _tmp;
    if (_string_index < _bind) {
      let _decoded_next_string_index;
      let _decoded_char;
      _L: {
        const _bind$2 = source.charCodeAt(_string_index);
        if (_bind$2 >= 55296 && _bind$2 <= 56319 && (_string_index + 1 | 0) < _bind) {
          const _bind$3 = source.charCodeAt(_string_index + 1 | 0);
          if (_bind$3 >= 56320 && _bind$3 <= 57343) {
            _decoded_next_string_index = _string_index + 2 | 0;
            _decoded_char = _M0MPC13int3Int16unsafe__to__char((((Math.imul(_bind$2 - 55296 | 0, 1024) | 0) + _bind$3 | 0) - 56320 | 0) + 65536 | 0);
            break _L;
          } else {
            _decoded_next_string_index = _string_index + 1 | 0;
            _decoded_char = _M0MPC13int3Int16unsafe__to__char(_bind$2);
            break _L;
          }
        } else {
          _decoded_next_string_index = _string_index + 1 | 0;
          _decoded_char = _M0MPC13int3Int16unsafe__to__char(_bind$2);
          break _L;
        }
      }
      const _next_string_index = _decoded_next_string_index;
      const ch = _decoded_char;
      if (ch >= 65 && ch <= 90) {
        _M0IPB13StringBuilderPB6Logger11write__char(out, ch + 32 | 0);
      } else {
        _M0IPB13StringBuilderPB6Logger11write__char(out, ch);
      }
      _tmp = _next_string_index;
      continue;
    } else {
      break;
    }
  }
  return _M0MPB13StringBuilder10to__string(out);
}
function _M0FP221microscope0332_2dstar10metascreen21identify__declaration(original, folded, title) {
  const cell = _M0MPC16string10StringView9to__owned(_M0MPC16string6String4trim(folded, undefined));
  if (_M0MPC16string6String9is__empty(cell)) {
    return undefined;
  }
  const offset = _M0MPC16option6Option10unwrap__orGiE(_M0MPC16string10StringView4find(new _M0TPC16string10StringView(folded, 0, folded.length), new _M0TPC16string10StringView(cell, 0, cell.length)), 0);
  const field = title ? "title" : "abstract";
  const source = (kind, start, finish) => {
    const start$2 = start + offset | 0;
    const end = finish + offset | 0;
    const quote = _M0MPC16string10StringView9to__owned(_M0MPC16string6String21clamped__view_2einner(original, start$2, end));
    return { _0: kind, _1: new _M0TP221microscope0332_2dstar10metascreen14DesignCitation(field, start$2, end, quote, _M0MP221microscope0332_2dstar10metascreen11StudyDesign4code(kind)) };
  };
  if (title) {
    const headline = _M0MPC16option6Option10unwrap__orGRPB5ArrayGRP221microscope0332_2dstar10metascreen14LiteratureFactEE(_M0MPC16option6Option3mapGRPC16string10StringViewsE(_M0MPC16string6String13strip__suffix(cell, _M0FP221microscope0332_2dstar10metascreen21identify__declarationN6recordS7412), (v) => _M0MPC16string10StringView9to__owned(v)), cell);
    const _bind = _M0FP221microscope0332_2dstar10metascreen14title__designs.len;
    const _bind$2 = _M0FP221microscope0332_2dstar10metascreen14title__designs.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind) {
        const pair = _bind$2[_];
        let phrase;
        let kind;
        _L: {
          const _phrase = pair._0;
          const _kind = pair._1;
          phrase = _phrase;
          kind = _kind;
          break _L;
        }
        if (headline === phrase) {
          return source(kind, 0, headline.length);
        }
        let _tmp$2;
        if (_M0IP221microscope0332_2dstar10metascreen11StudyDesignPB2Eq5equal(kind, 1)) {
          const _bind$3 = ` in a ${phrase}`;
          _tmp$2 = _M0MPC16string6String11has__suffix(headline, new _M0TPC16string10StringView(_bind$3, 0, _bind$3.length));
        } else {
          _tmp$2 = false;
        }
        if (_tmp$2) {
          return source(kind, headline.length - phrase.length | 0, headline.length);
        }
        const _bind$3 = new _M0TPB5ArrayGsE([": a ", ": an ", ": ", " - a ", " — a ", " – a "], 6);
        const _bind$4 = _bind$3.len;
        const _bind$5 = _bind$3.buf;
        let _tmp$3 = 0;
        while (true) {
          const _$2 = _tmp$3;
          if (_$2 < _bind$4) {
            const intro = _bind$5[_$2];
            const _bind$6 = `${intro}${phrase}`;
            if (_M0MPC16string6String11has__suffix(headline, new _M0TPC16string10StringView(_bind$6, 0, _bind$6.length))) {
              return source(kind, headline.length - phrase.length | 0, headline.length);
            }
            _tmp$3 = _$2 + 1 | 0;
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
  } else {
    const _bind = new _M0TPB5ArrayGsE(["", "methods: ", "methods. ", "design: "], 4);
    const _bind$2 = _bind.len;
    const _bind$3 = _bind.buf;
    let _tmp = 0;
    while (true) {
      const _ = _tmp;
      if (_ < _bind$2) {
        const prefix = _bind$3[_];
        const _bind$4 = _M0FP221microscope0332_2dstar10metascreen17abstract__designs.len;
        const _bind$5 = _M0FP221microscope0332_2dstar10metascreen17abstract__designs.buf;
        let _tmp$2 = 0;
        while (true) {
          const _$2 = _tmp$2;
          if (_$2 < _bind$4) {
            const pair = _bind$5[_$2];
            let phrase;
            let kind;
            _L: {
              const _phrase = pair._0;
              const _kind = pair._1;
              phrase = _phrase;
              kind = _kind;
              break _L;
            }
            const stem = `${prefix}${phrase}`;
            if (_M0MPC16string6String11has__prefix(cell, new _M0TPC16string10StringView(stem, 0, stem.length)) && (_M0MPC16string6String11has__suffix(phrase, _M0FP221microscope0332_2dstar10metascreen21identify__declarationN6recordS7413) || (cell.length === stem.length || _M0MPC15array5Array8containsGsE(new _M0TPB5ArrayGsE([" ", ",", "."], 3), _M0MPC16string10StringView9to__owned(_M0MPC16string6String21clamped__view_2einner(cell, stem.length, stem.length + 1 | 0)))))) {
              return source(kind, prefix.length, prefix.length + _M0MPC16string10StringView6length(_M0MPC16string6String4trim(phrase, undefined)) | 0);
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
  }
  return undefined;
}
function _M0MP221microscope0332_2dstar10metascreen10DesignGate6assess(self, title, summary) {
  const evidence = new _M0TPB5ArrayGRP221microscope0332_2dstar10metascreen14DesignCitationE([], 0);
  const defer_result = (reason) => new _M0TP221microscope0332_2dstar10metascreen12DesignResult(_M0MP221microscope0332_2dstar10metascreen7Verdict4code(2), reason, evidence);
  if (title.length > 2000 || summary.length > 30000) {
    return defer_result("length_limit");
  }
  const heading = _M0FP221microscope0332_2dstar10metascreen11ascii__fold(title);
  const body = _M0FP221microscope0332_2dstar10metascreen11ascii__fold(summary);
  const design = new _M0TPB8MutLocalGORP221microscope0332_2dstar10metascreen11StudyDesignE(undefined);
  const _bind = new _M0TPB5ArrayGOURP221microscope0332_2dstar10metascreen11StudyDesignRP221microscope0332_2dstar10metascreen14DesignCitationEE([_M0FP221microscope0332_2dstar10metascreen21identify__declaration(title, heading, true), _M0FP221microscope0332_2dstar10metascreen21identify__declaration(summary, body, false)], 2);
  const _bind$2 = _bind.len;
  const _bind$3 = _bind.buf;
  let _tmp = 0;
  while (true) {
    const _ = _tmp;
    if (_ < _bind$2) {
      const entry = _bind$3[_];
      let kind;
      let citation;
      _L: {
        _L$2: {
          if (entry === undefined) {
          } else {
            const _Some = entry;
            const _x = _Some;
            const _kind = _x._0;
            const _citation = _x._1;
            kind = _kind;
            citation = _citation;
            break _L$2;
          }
          break _L;
        }
        _M0MPC15array5Array4pushGRP221microscope0332_2dstar10metascreen12EvidenceSpanE(evidence, citation);
        let prior;
        _L$3: {
          _L$4: {
            const _bind$4 = design.val;
            if (_bind$4 === undefined) {
            } else {
              const _Some = _bind$4;
              const _prior = _Some;
              prior = _prior;
              break _L$4;
            }
            break _L$3;
          }
          if (_M0IP016_24default__implPB2Eq10not__equalGRP221microscope0332_2dstar10metascreen11StudyDesignE(prior, kind)) {
            return defer_result("conflict");
          }
        }
        design.val = kind;
      }
      _tmp = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  let kind;
  _L: {
    const _bind$4 = design.val;
    if (_bind$4 === undefined) {
      return defer_result("unreported");
    } else {
      const _Some = _bind$4;
      const _kind = _Some;
      kind = _kind;
      break _L;
    }
  }
  const _bind$4 = new _M0TPB5ArrayGsE(["protocol", "secondary analysis", "secondary report", "mixed method", "post hoc", "post-hoc", "retraction", "erratum", "subgroup analysis", "trial registration only", "pilot protocol", "study plan", "we will conduct", "not a randomized", "not a randomised"], 15);
  const _bind$5 = _bind$4.len;
  const _bind$6 = _bind$4.buf;
  let _tmp$2 = 0;
  while (true) {
    const _ = _tmp$2;
    if (_ < _bind$5) {
      const marker = _bind$6[_];
      if (_M0MPC16string6String8contains(heading, new _M0TPC16string10StringView(marker, 0, marker.length)) || _M0MPC16string6String8contains(body, new _M0TPC16string10StringView(marker, 0, marker.length))) {
        return defer_result("qualification");
      }
      _tmp$2 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const _bind$7 = _M0FP221microscope0332_2dstar10metascreen14title__designs.len;
  const _bind$8 = _M0FP221microscope0332_2dstar10metascreen14title__designs.buf;
  let _tmp$3 = 0;
  while (true) {
    const _ = _tmp$3;
    if (_ < _bind$7) {
      const pair = _bind$8[_];
      let _tmp$4;
      if (_M0IP016_24default__implPB2Eq10not__equalGRP221microscope0332_2dstar10metascreen11StudyDesignE(pair._1, kind)) {
        let _tmp$5;
        const _bind$9 = pair._0;
        if (_M0MPC16string6String8contains(heading, new _M0TPC16string10StringView(_bind$9, 0, _bind$9.length))) {
          _tmp$5 = true;
        } else {
          const _bind$10 = pair._0;
          _tmp$5 = _M0MPC16string6String8contains(body, new _M0TPC16string10StringView(_bind$10, 0, _bind$10.length));
        }
        _tmp$4 = _tmp$5;
      } else {
        _tmp$4 = false;
      }
      if (_tmp$4) {
        return defer_result("conflict");
      }
      _tmp$3 = _ + 1 | 0;
      continue;
    } else {
      break;
    }
  }
  const code = _M0MP221microscope0332_2dstar10metascreen11StudyDesign4code(kind);
  const measurements = _M0MPC15array5Array3mapGRP221microscope0332_2dstar10metascreen15AtomicCriterionRP221microscope0332_2dstar10metascreen11ObservationE(self.program.rules, (rule) => new _M0TP221microscope0332_2dstar10metascreen11Observation(rule.id, new _M0DTP221microscope0332_2dstar10metascreen11Measurement11StudyDesign(code), 0, code));
  const decision = _M0MP221microscope0332_2dstar10metascreen7Program6screen(self.program, new _M0TPB5ArrayGsE([code], 1), measurements, undefined);
  return new _M0TP221microscope0332_2dstar10metascreen12DesignResult(decision.status, code, evidence);
}
function _M0FP221microscope0332_2dstar10metascreen20create__design__gate(cohorts, qualitative) {
  let _try_err;
  _L: {
    const _bind = _M0FP221microscope0332_2dstar10metascreen20design__gate_2einner(cohorts, qualitative);
    if (_bind.$tag === 1) {
      const _ok = _bind;
      return _ok._0;
    } else {
      const _err = _bind;
      _try_err = _err._0;
      break _L;
    }
  }
  return $panic("Invalid built-in design protocol");
}
function _M0FP221microscope0332_2dstar10metascreen14screen__design(gate, title, summary) {
  return _M0MPC14json4Json17stringify_2einner(_M0FPC14json8to__jsonGRP221microscope0332_2dstar10metascreen12DesignResultE(_M0MP221microscope0332_2dstar10metascreen10DesignGate6assess(gate, title, summary)), false, 0, undefined);
}
export { _M0FP221microscope0332_2dstar10metascreen12pool__triage as poolTriage, _M0FP221microscope0332_2dstar10metascreen18reference__metrics as referenceMetrics, _M0FP221microscope0332_2dstar10metascreen19summarize__workload as summarizeWorkload, _M0FP221microscope0332_2dstar10metascreen22compare__triage__codes as compareTriage, _M0FP221microscope0332_2dstar10metascreen14normalize__doi as normalizeDoi, _M0FP221microscope0332_2dstar10metascreen15literature__key as literatureKey, _M0FP221microscope0332_2dstar10metascreen17title__similarity as titleSimilarity, _M0FP221microscope0332_2dstar10metascreen17match__literature as matchLiterature, _M0FP221microscope0332_2dstar10metascreen16locate__citation as locateCitation, _M0FP221microscope0332_2dstar10metascreen18prepare__screening as prepareScreening, _M0FP221microscope0332_2dstar10metascreen22screening__diagnostics as screeningDiagnostics, _M0FP221microscope0332_2dstar10metascreen14run__screening as runScreening, _M0FP221microscope0332_2dstar10metascreen20new__citation__index as newCitationIndex, _M0FP221microscope0332_2dstar10metascreen15index__citation as indexCitation, _M0FP221microscope0332_2dstar10metascreen20citation__candidates as citationCandidates, _M0FP221microscope0332_2dstar10metascreen20create__design__gate as createDesignGate, _M0FP221microscope0332_2dstar10metascreen14screen__design as screenDesign }
//# sourceMappingURL=metascreen.js.map
