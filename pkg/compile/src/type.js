// Constructor-based type predicates shared by Node build tools
export const isStr = (val) => val?.constructor === String,
  isArr = (val) => val?.constructor === Array,
  isBuf = (val) => val?.constructor === Buffer,
  isObj = (val) => val?.constructor === Object
