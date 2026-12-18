// Wire status codes matching `hix::State`.
export const STATE_OK = 0,
  STATE_STREAM_ITEM = 1,
  STATE_STREAM_END = 2,
  STATE_ERR = 3,
  STATE_CAPTCHA = 10,
  STATE_NEED_SIGNIN = 11,
  STATE_NO_PERMISSION = 12,
  STATE_RATE_LIMIT = 13,
  STATE_TIMEOUT = 14,
  STATE_MISS_FUNC = 100,
  STATE_ARGS_INVALID = 101,
  STATE_BATCH_LIMIT = 102,
  STATE_INTERNAL = 103,
  STATE_MIDDLEWARE_ERR = 104,
  EXTRA_CAPTCHA_ANSWER = 1,
  // Only these unsigned byte ranges are assigned in the wire protocol.
  validState = (state) =>
    state <= STATE_ERR ||
    (state >= STATE_CAPTCHA && state <= STATE_TIMEOUT) ||
    (state >= STATE_MISS_FUNC && state <= STATE_MIDDLEWARE_ERR)
