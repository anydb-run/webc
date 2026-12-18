// Observe all elements for the lifetime of one layout.
export default (resize, ...el_li) => {
  const observer = new document.defaultView.ResizeObserver(resize)
  for (const el of el_li) observer.observe(el)
  return () => observer.disconnect()
}
