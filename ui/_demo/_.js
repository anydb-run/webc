import './_.styl'

export const demoMarkdown = (heading, content) =>
  'data:text/markdown;charset=utf-8,' +
  encodeURIComponent('# ' + heading + '\n\n' + content)
