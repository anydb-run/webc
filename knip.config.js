import siteKnip from './pkg/cli/src/knip.js'

const site = siteKnip(import.meta.dirname),
  tools = {
    entry: ['examples/basic.js'],
    project: ['src/**/*.js', 'examples/**/*.js']
  }

export default {
  // Public default/named pairs and offsets shared by CPU and shader layouts.
  ignoreIssues: {
    'ui/{Auth,Bar,Toast,dom,markdown,outTap}/_.js': ['duplicates'],
    'ui/user/_.js': ['duplicates'],
    'ui/Logo3d/js/pose.js': ['duplicates'],
    'ui/Word3d/js/{projection,timing}.js': ['duplicates']
  },
  workspaces: {
    '.': {
      ...site,
      entry: [
        // The worker lives in the CLI template and is linked into public/.
        ...site.entry.filter((file) => file !== 'public/S.js'),
        'misc/compList.js',
        // Public projection constants are consumed by downstream logo shaders.
        'ui/wgpu/draft/_.js',
        'ui/Search/fullBox.js',
        'ui/$i18n/dev.js',
        'backend/*/serve.js',
        'misc/publish-npm.js',
        'test/helper/captchaWorker.js'
      ],
      project: [...site.project, '{backend,misc}/**/*.js']
    },
    'pkg/s3': { project: ['src/**/*.js'] },
    'pkg/3d': { project: ['src/**/*.js'] },
    'pkg/cli': {
      entry: ['tpl/public/S.js'],
      project: ['src/**/*.js'],
      includeEntryExports: true
    },
    'pkg/pugc': tools,
    'pkg/rsbuild': tools,
    'pkg/site': {
      ...tools,
      project: ['*.js', ...tools.project],
      paths: {
        '@webc.site/ui/*': ['../../ui/*'],
        '@webc.site/pug/*': ['src/pug/*'],
        '@webc.site/data': ['src/data/prod.js']
      },
      ignoreDependencies: ['@webc.site/meta', '@webc.site/inline'],
      entry: [...tools.entry, 'npm.js', 'src/data/{app,dev}.js']
    },
    'pkg/compile': { ...tools, includeEntryExports: true }
  }
}
