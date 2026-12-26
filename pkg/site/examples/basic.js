import { init } from '@webc.site/site'

// 构建静态页面输出，不执行翻译和历史写入
const job = init(process.cwd())
    .setMode('page')
    .setOut('dist/site')
    .setTran(false)
    .setWriteHistory(false),
  { out_dir, page_count } = await job.build()

console.log(out_dir, page_count)
