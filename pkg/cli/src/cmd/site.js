import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { init } from '@webc.site/site'

const translate = async ({ cwd, from, ui_dir, site_dir }) => {
  const { default: tranCmd } = await import('./tran.js'),
    options = { cwd, from_lang: from }
  if (!existsSync(join(cwd, 'i18n.nt'))) options.dir_li = [ui_dir, site_dir]
  return tranCmd(options)
}

export default (cwd) =>
  init(cwd)
    .setTranslate(translate)
    .setPublish(async (...args) => {
      const { componentBuild } = await import('./pub.js')
      await componentBuild(...args)
    })
