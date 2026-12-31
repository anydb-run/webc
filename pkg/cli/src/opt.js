import { DEFAULT_PKG_NAME, DEFAULT_UI_DIR } from '@webc.site/site/const.js'
import {
  DEFAULT_DL_OUT,
  DEFAULT_OUT,
  DEFAULT_SITE_DIR,
  DEFAULT_SUFFIX
} from './const.js'

// Shared yargs option builders for CLI commands
export const optUiDir = (y) =>
    y.option('ui-dir', { type: 'string', default: DEFAULT_UI_DIR }),
  optFrom = (y) => y.option('from', { type: 'string' }),
  optOut = (y, def = DEFAULT_OUT) =>
    y.option('out', { type: 'string', default: def }),
  optNet = (y, def_port = 3000) =>
    y
      .option('port', { type: 'number', default: def_port })
      .option('host', { type: 'string', default: '127.0.0.1' }),
  optS3 = (y) => y.option('s3', { type: 'boolean', default: false }),
  optTran = (y) => y.option('tran', { type: 'boolean', default: false }),
  optSuffix = (y) =>
    y.option('suffix', { type: 'string', default: DEFAULT_SUFFIX }),
  optSite = (y) =>
    optUiDir(optFrom(y))
      .option('site-dir', { type: 'string', default: DEFAULT_SITE_DIR })
      .option('conf', { alias: 'c', type: 'string', default: '' }),
  optDl = (y) => optTran(optOut(optFrom(optUiDir(y)), DEFAULT_DL_OUT)),
  optPkgName = (y) =>
    y.option('name', { type: 'string', default: DEFAULT_PKG_NAME })
