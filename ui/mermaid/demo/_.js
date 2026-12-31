import './_.styl'
import { $i18n } from '../../$i18n/_.js'
import editor from '../../_demo/editor.js'
import mermaid from '../_.js'

export default editor({
  name: 'Mermaid',
  rows: 8,
  sample_li: [
    `flowchart TD
  A[API] --> B{Cache}
  B ==>|HIT| C[HTTP 200]
  B -.->|MISS| D[(SQL)]`,
    `flowchart LR
  A[Queue] ==>|GET| B(Worker)
  B -.->|503| B`,
    `flowchart TD
  subgraph api[API]
    HTTP & RPC --> Server
  end
  subgraph db[Storage]
    KV & S3[(S3)]
  end
  Server ==>|PUT| KV & S3`
  ],
  render: mermaid,
  localize: (update) =>
    $i18n((examples, branch, retry, groups, source, restore, empty, invalid) =>
      update(examples, [branch, retry, groups], source, restore, empty, invalid)
    )
})
