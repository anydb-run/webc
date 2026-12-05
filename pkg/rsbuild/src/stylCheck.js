const ERR_STYL_IMPORT = 10,
  AT_IMPORT_RE = /^\s*@import\b/m

// Reject cross-component @import rules inside component _.styl files
export const stylCheck = (code, file_path) => {
  if (file_path.endsWith('/_.styl') && AT_IMPORT_RE.test(code)) {
    throw [
      ERR_STYL_IMPORT,
      'cross-component @import is forbidden in ' +
        file_path +
        ', import in _.js instead'
    ]
  }
}
