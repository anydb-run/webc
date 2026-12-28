export const I18N_ENTRY = '$i18n/_.js',
  I18N_DEV = '$i18n/dev.js',
  compEntry = (name) => name + '/_.js',
  compDefault = (name) => name + '/default.js',
  compDep = (src) => src.match(/^\.\.\/([^/]+)\/(?:_|default)\.js$/)?.[1]
