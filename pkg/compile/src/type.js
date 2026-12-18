// Constructor-based type predicates shared by Node build tools
export const isStr = (val) => val?.constructor === String,
  isArr = (val) => val?.constructor === Array,
  isBuf = (val) => val?.constructor === Buffer,
  isU8 = (val) => val?.constructor === Uint8Array,
  isObj = (val) => val?.constructor === Object
