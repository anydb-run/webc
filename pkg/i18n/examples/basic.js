import {
  LANG,
  i18nReg,
  i18nReset,
  langConf,
  langSet,
  onLang
} from '@webc.site/i18n'

const PACKS = {
    zh: [['欢迎使用', (name) => '你好，' + name]],
    en: [['Welcome', (name) => 'Hello, ' + name]]
  },
  tick = () => new Promise((done) => setTimeout(done, 0))

// Configure runtime language list and async bundle loader
langConf({
  lang_li: ['zh', 'en'],
  lang: 'zh',
  prod_load: async (code) => PACKS[code]
})

const unWatch = onLang((code) => console.log('lang:', code)),
  unComp = i18nReg(0, ([title, greet]) => {
    console.log(LANG, '->', title, '|', greet('WebC'))
  })

await tick()
langSet('en')
await tick()

unComp()
unWatch()
i18nReset()
