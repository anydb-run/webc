import './_.styl'

// The new dictionary can arrive after the language change notification.
export const demoMarkdown = (bind) => async (_, signal) => {
  const { promise, resolve, reject } = Promise.withResolvers(),
    abort = () => reject(signal.reason),
    off = bind((heading, content) =>
      resolve(['', '# ' + heading + '\n\n' + content])
    )
  signal.addEventListener('abort', abort, { once: true })
  try {
    return await promise
  } finally {
    signal.removeEventListener('abort', abort)
    off()
  }
}
