// Shared viewport, breakpoint, and CLI defaults for 3D verification tools.
export const MOBILE_MAX = 652,
  DEFAULT_SIZE = [480, 480],
  DEFAULT_PATHS = '/en/,/zh/',
  DEFAULT_VIEWPORTS = '1280x800,390x844',
  DEFAULT_WAIT = 1500,
  DEFAULT_COLD = 2,
  isHttpUrl = (target) => /^https?:\/\//i.test(target)
