import shaderModule from './shader.js'

// Rspack supplies the loader context as the dynamic receiver.
export default async function () {
  return shaderModule(await this.importModule(this.resourcePath + '?wgsl-raw'))
}
