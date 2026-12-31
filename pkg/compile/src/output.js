import { existsSync, mkdirSync, mkdtempSync, renameSync, rmSync } from 'node:fs'
import { dirname, join } from 'node:path'

// Build next to each destination. Keep backups until every rename succeeds.
export default () => {
  const dir_li = []
  let committed = false
  return {
    add: (target) => {
      mkdirSync(dirname(target), { recursive: true })
      const root = mkdtempSync(target + '.stage-'),
        next = join(root, 'next'),
        prev = join(root, 'prev')
      dir_li.push([target, next, prev, root])
      mkdirSync(next)
      return next
    },
    commit: () => {
      using undo = new DisposableStack()
      for (const [target, next, prev] of dir_li) {
        if (existsSync(target)) {
          renameSync(target, prev)
          undo.defer(() => renameSync(prev, target))
        }
        renameSync(next, target)
        undo.defer(() => renameSync(target, next))
      }
      undo.move()
      committed = true
    },
    [Symbol.dispose]: () => {
      // Preserve the previous output if the filesystem prevented a rollback.
      for (const [, , prev, root] of dir_li)
        if (committed || !existsSync(prev)) rmSync(root, { recursive: true })
    }
  }
}
