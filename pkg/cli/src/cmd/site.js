import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { init } from '@webc.site/site/build.js'
import dlCmd from './dl.js'
import pubCmd from './pub.js'
import tranCmd from './tran.js'

const translate = ({ cwd, from, ui_dir, site_dir }) => {
    const options = { cwd, from_lang: from }
    if (!existsSync(join(cwd, 'i18n.nt'))) options.dir_li = [ui_dir, site_dir]
    return tranCmd(options)
  },
  publish = async ({ cwd, ui_dir, from, out_dir }, cache, version) => {
    const { out_dir: dl_dir } = await dlCmd({
      cwd,
      ui_dir,
      from_lang: from,
      out: join(cache, 'dl')
    })
    await pubCmd({ cwd, dl_dir, out: join(out_dir, 'c'), version })
  }

export default (cwd) => init(cwd).setTranslate(translate).setPublish(publish)
