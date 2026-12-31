export default (evaluate) =>
  async (flag = 'window.__ready') => {
    for (let i = 0; i < 60; ++i) {
      if (await evaluate('Boolean(' + flag + ')')) return
      await Bun.sleep(100)
    }
    throw Error('Timed out waiting for page ready flag: ' + flag)
  }
