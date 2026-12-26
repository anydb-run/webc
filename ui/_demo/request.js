export const wait =
    (fn) =>
    async (...args) => {
      await new Promise((resolve) => setTimeout(resolve, 650))
      return fn(...args)
    },
  sendCode = wait(() => 60)
