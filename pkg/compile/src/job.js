// Keep fluent build options private to a single job.
export default (options, define) => {
  const update = (patch) => {
      Object.assign(options, patch)
      return job
    },
    job = define(update)
  return job
}
