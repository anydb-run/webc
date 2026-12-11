import { STORAGE_KEY } from '@webc.site/i18n/const.js'

export const DEFAULT_CONF = 'site/site.nt',
  DEFAULT_OUT = 'dist/site',
  DEFAULT_FROM = 'zh',
  DEFAULT_UI_DIR = 'ui',
  DEFAULT_PKG_NAME = '@webc.site/ui',
  DEFAULT_CACHE_REL = '.cache/webc-site',
  DEFAULT_DOC_COMP_LI = ['Code', 'H1', 'Md', 'O'],
  MATH_FONT_REL = 'math/font/math.woff2',
  FAVICON_VER = 1,
  STORAGE_LANG_KEY = STORAGE_KEY,
  ERR_SITE_CONF = 40,
  ERR_SITE_PUG = 42,
  SITE_RELOAD_PATH = '/_site_reload',
  MIME_MAP = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.xml': 'application/xml; charset=utf-8',
    '.svg': 'image/svg+xml',
    '.png': 'image/png',
    '.ico': 'image/x-icon',
    '.woff2': 'font/woff2',
    '.webmanifest': 'application/manifest+json; charset=utf-8',
    '.txt': 'text/plain; charset=utf-8',
    '.md': 'text/markdown; charset=utf-8'
  }
