export const ENTRY_BASE = 0,
  ENTRY_NAME = 1,
  I18N_ENTRY = '$i18n/_.js',
  I18N_DEV = '$i18n/dev.js',
  compEntry = (name) => name + '/_.js',
  compDefault = (name) => name + '/default.js',
  entryParse = (path) => {
    const match = path.match(/^(.*\/)?([^/]+)\/(?:_|default)\.js$/)
    if (match) return [match[1] ?? '', match[2]]
  },
  compDep = (src) => {
    const entry = entryParse(src)
    if (entry?.[ENTRY_BASE] === '../') return entry[ENTRY_NAME]
  }
