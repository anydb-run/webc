import { compileNt } from '../../pkg/compile/src/nt.js'

export const moduleRead = async (code) =>
    (
      await import(
        'data:text/javascript;base64,' + Buffer.from(code).toString('base64')
      )
    ).default,
  uiPack = async (cwd, dir = 'ui') => {
    const prod = await compileNt([dir], { cwd }),
      entry_li = await Promise.all(
        prod.asset_li.map(async ({ lang, code }) => [
          lang,
          await moduleRead(code)
        ])
      )
    return [prod, Object.fromEntries(entry_li)]
  }
