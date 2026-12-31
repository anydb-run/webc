import { absUrl, llmPathOf } from '../url.js'
import { viewLlmGroup } from '../viewSpec.js'

const line = (s) => s.replaceAll(/\s+/g, ' ').trim(),
  link = (title, url) =>
    '- [' +
    line(title).replaceAll(/[\\[\]]/g, '\\$&') +
    '](' +
    url.replaceAll('(', '%28').replaceAll(')', '%29') +
    ')',
  label = (lang) =>
    new Intl.DisplayNames(lang, { type: 'language' }).of(lang) +
    ' (' +
    lang +
    ')',
  header = (name, summary) =>
    '# ' + line(name) + '\n\n> ' + line(summary) + '\n',
  groupOf = (dict, { view }) => viewLlmGroup(view, dict),
  docLink = ({ title, md_url, summary }) =>
    link(title, md_url) +
    (summary && summary !== title ? ': ' + line(summary) : '')

export const llmRoot = ({ url, name, default_lang }, lang_li) => {
    const primary = label(default_lang),
      item_li = [link(primary, absUrl(url, llmPathOf(default_lang)))]
    for (const lang of lang_li)
      if (lang !== default_lang)
        item_li.push(link(label(lang), absUrl(url, llmPathOf(lang))))
    return (
      header(name, 'Default: ' + primary) +
      '\n## Languages\n\n' +
      item_li.join('\n') +
      '\n'
    )
  },
  // Page data is already localized by the renderer. Virtual views have no source.
  llmIndex = ({ name }, lang, dict, doc_li) => {
    const group = Map.groupBy(doc_li, groupOf.bind(null, dict)),
      text_li = [header(dict.title || name, dict.brief || label(lang))]
    for (const [key, item_li] of group) {
      text_li.push('## ' + line(key || name) + '\n')
      for (const doc of item_li) text_li.push(docLink(doc))
      text_li.push('')
    }
    return text_li.join('\n')
  }
