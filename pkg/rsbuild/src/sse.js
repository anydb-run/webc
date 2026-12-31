// Create a reusable Server-Sent Events broadcast hub
export const sseHub = () => {
  const client_set = new Set(),
    serve = (req, res) => {
      res.writeHead(200, {
        'Content-Type': 'text/event-stream; charset=utf-8',
        'Cache-Control': 'no-cache',
        Connection: 'keep-alive'
      })
      res.write('retry: 1000\n\n')
      client_set.add(res)
      req.on('close', () => client_set.delete(res))
    },
    broadcast = (data = 'reload') => {
      const msg = 'data: ' + data + '\n\n'
      for (const res of client_set) {
        try {
          res.write(msg)
        } catch {
          client_set.delete(res)
        }
      }
    },
    close = () => {
      for (const res of client_set) {
        try {
          res.end()
        } catch (err) {
          res.destroy(err)
        }
      }
      client_set.clear()
    }

  return { serve, broadcast, close }
}
