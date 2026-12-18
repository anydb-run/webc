import { jest } from 'bun:test'

// Scope fake timers to the test, including early exits and failed assertions.
export default () => {
  jest.useFakeTimers()
  return {
    advance: jest.advanceTimersByTime,
    [Symbol.dispose]: jest.useRealTimers
  }
}
