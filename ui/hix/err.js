export const STATUS = /*#__PURE__*/ Symbol(),
  /** Builds a status rejection attached to an Error stack trace. */
  statusErr = /*#__NO_SIDE_EFFECTS__*/ (state, payload) => {
    const err = new Error('RPC ' + state)
    Object.defineProperty(err, STATUS, { value: [state, payload] })
    return err
  },
  /** Builds a standard `AbortError` matching `AbortController`. */
  abortErr = () => new DOMException('The operation was aborted.', 'AbortError')
