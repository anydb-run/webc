// Browser-side dynamic view loader table indexed by numeric VIEW_* ID
const LOAD_LI = [
  null,
  () => import('./home.js'),
  () => import('./doc.js'),
  () => import('./uiLs.js'),
  () => import('./ui.js'),
  () => import('./http404.js')
]

// Dynamically import [compiledPugDomFactory, mount] tuple for the given numeric view ID
export default async (view_id) => {
  const fn = LOAD_LI[view_id] || LOAD_LI[5]
  return (await fn()).default
}
