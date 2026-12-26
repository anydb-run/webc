#!/usr/bin/env -S bun

import yargs from 'yargs'
import { hideBin } from 'yargs/helpers'
import { SITE_MODE_LI } from '@webc.site/site/const.js'
import {
  DEFAULT_DL_OUT,
  DEFAULT_EXT_DIR,
  DEFAULT_OUT,
  DEFAULT_PUB_OUT,
  DEFAULT_RETRY,
  DEFAULT_SITE_DIR,
  DEFAULT_UI_DIR,
  DEFAULT_WEBC_REPO,
  ERR_CLI
} from './const.js'
import {
  optDl,
  optFrom,
  optNet,
  optOut,
  optPkgName,
  optS3,
  optSite,
  optSuffix,
  optTran,
  optUiDir
} from './opt.js'

const run =
    (name) =>
    async (...arg_li) =>
      (await import('./cmd/' + name + '.js')).default(...arg_li),
  logJson = (res) => console.log(JSON.stringify(res)),
  cli = async (argv = hideBin(process.argv)) =>
    yargs(argv)
      .scriptName('webc')
      .command(
        'new <name>',
        'Create a JS tool (camelCase) or a visual component (PascalCase)',
        (y) =>
          optFrom(
            optUiDir(
              y
                .positional('name', { type: 'string', demandOption: true })
                .option('cat', {
                  type: 'string',
                  default: '',
                  describe:
                    'Category in site/compGroup.js (camelCase defaults to cat_js)'
                })
            )
          ),
        async ({ name, uiDir, from, cat }) =>
          console.log(await run('new')(name, process.cwd(), uiDir, from, cat))
      )
      .command(
        'check',
        'Run style unit, repository guard, symlink, and knip checks',
        {},
        async () => {
          const code = await run('check')(process.cwd())
          if (code) process.exit(code)
        }
      )
      .command(
        'dev [comp]',
        'Start showcase site (or isolated component) dev server',
        (y) =>
          optNet(
            optSite(y.positional('comp', { type: 'string', default: '' }))
          ),
        ({ comp, uiDir, siteDir, conf, from, port, host }) =>
          run('dev')({
            comp,
            ui_dir: uiDir,
            site_dir: siteDir,
            conf,
            from_lang: from,
            port,
            host
          })
      )
      .command(
        'site [target]',
        'Build a page site (default), offline app or S3 site',
        (y) =>
          y
            .positional('target', { type: 'string', choices: SITE_MODE_LI })
            .option('conf', {
              alias: 'c',
              type: 'string',
              describe: 'Path to site.nt'
            })
            .option('preview', {
              type: 'boolean',
              describe: 'Serve the built site'
            }),
        async ({ target, conf, preview }) => {
          const site = await run('site')(process.cwd()),
            res = await site
              .setMode(target)
              .setConf(conf)
              .setPreview(preview)
              .build()
          console.log(
            res.s3
              ? 'S3 assets: ' + res.s3[0].size + ', pages: ' + res.s3[1].size
              : res.out_dir
          )
        }
      )
      .command(
        'dl',
        'Build downloadable zero-npm Web ESM components to dist/dl',
        optDl,
        async ({ uiDir, from, out, tran }) =>
          console.log(
            (await run('dl')({ ui_dir: uiDir, from_lang: from, out, tran }))
              .out_dir
          )
      )
      .command(
        'pub',
        'Build publishable URL-importable component package from dist/dl',
        (y) =>
          optPkgName(optOut(y, DEFAULT_PUB_OUT))
            .option('dl', { type: 'string', default: DEFAULT_DL_OUT })
            .option('ver', { type: 'string', default: '' }),
        async ({ dl, out, name, ver }) =>
          console.log(
            (await run('pub')({ dl_dir: dl, out, name, version: ver })).out_dir
          )
      )
      .command(
        'init [dir]',
        'Scaffold a new webc site project',
        (y) =>
          y
            .positional('dir', { type: 'string', default: '.' })
            .option('name', { type: 'string', default: '' })
            .option('url', { type: 'string', default: 'https://example.com' })
            .option('theme', { type: 'string', default: '#163fb5' })
            .option('pages', { type: 'string', default: 'home,blog,about' })
            .option('local', { type: 'string', default: '' })
            .option('force', { type: 'boolean', default: false }),
        async ({ dir, name, url, theme, pages, local, force }) =>
          logJson(
            await run('init')({ dir, name, url, theme, pages, local, force })
          )
      )
      .command(
        'eject [file..]',
        'Copy built-in templates, views, or styles into local site/ for customization',
        (y) =>
          y
            .positional('file', { type: 'string', array: true, default: [] })
            .option('site-dir', { type: 'string', default: DEFAULT_SITE_DIR })
            .option('ext', { type: 'string', default: DEFAULT_EXT_DIR })
            .option('list', { type: 'boolean', default: false })
            .option('force', { type: 'boolean', default: false }),
        async ({ file, siteDir, ext, list, force }) => {
          const { default: eject, ejectList } = await import('./cmd/eject.js')
          if (list) {
            for (const item of ejectList()) console.log(item)
            return
          }
          logJson(
            await eject({
              file_li: file,
              cwd: process.cwd(),
              site_dir: siteDir,
              ext_dir: ext,
              force
            })
          )
        }
      )
      .command(
        'gen',
        'Regenerate site/.gen glue modules from site.nt and dictionaries',
        optSite,
        async ({ conf, siteDir, uiDir, from }) =>
          logJson(
            await run('gen')({
              cwd: process.cwd(),
              conf,
              site_dir: siteDir,
              ui_dir: uiDir,
              from_lang: from
            })
          )
      )
      .command(
        'hook <action>',
        'Install or run repository git hooks (install | pre-commit)',
        (y) =>
          y.positional('action', {
            type: 'string',
            choices: ['install', 'pre-commit']
          }),
        async ({ action }) => {
          const { hookInstall, hookPreCommit } = await import('./cmd/hook.js'),
            code =
              action === 'install'
                ? hookInstall(process.cwd())
                : await hookPreCommit(process.cwd())
          if (code) process.exit(code)
        }
      )
      .command(
        'add [comp..]',
        'Clone or pull webc into parent dir and symlink components into ext/webc',
        (y) =>
          y
            .positional('comp', { type: 'string', array: true, default: [] })
            .option('ext', {
              alias: 'out',
              type: 'string',
              default: DEFAULT_EXT_DIR,
              describe: 'Target external component dir'
            })
            .option('from', {
              type: 'string',
              default: '',
              describe: 'Use local ui dir directly instead of cloning/pulling'
            })
            .option('repo', {
              type: 'string',
              default: DEFAULT_WEBC_REPO,
              describe: 'Git repository URL for webc'
            })
            .option('site-dir', {
              type: 'string',
              default: DEFAULT_SITE_DIR,
              describe: 'Site config/entry dir for active view scanning'
            })
            .option('pull', {
              type: 'boolean',
              default: true,
              describe: 'Run git pull when parent webc repo already exists'
            })
            .option('list', { type: 'boolean', default: false })
            .option('check', { type: 'boolean', default: false })
            .option('prune', { type: 'boolean', default: false }),
        async ({
          comp,
          ext,
          from,
          repo,
          siteDir,
          pull,
          list,
          check,
          prune
        }) => {
          const {
            default: add,
            addCheck,
            addPrune,
            ST_OK,
            ST_WRONG,
            ST_REAL,
            ST_BROKEN
          } = await import('./cmd/add.js')
          if (prune) return logJson(addPrune(process.cwd(), ext, from, siteDir))
          if (list || check) {
            const label_map = {
                [ST_WRONG]: 'wrong',
                [ST_REAL]: 'real',
                [ST_BROKEN]: 'broken'
              },
              row_li = addCheck(process.cwd(), ext, from),
              bad_li = row_li.filter(([, state]) => state !== ST_OK)
            for (const [name, state] of row_li) {
              console.log(
                name +
                  (state === ST_OK
                    ? ''
                    : ' (' + (label_map[state] ?? state) + ')')
              )
            }
            if (check && bad_li.length) process.exit(ERR_CLI)
            return
          }
          logJson(
            add(comp, {
              cwd: process.cwd(),
              ext,
              from,
              repo,
              site_dir: siteDir,
              pull
            })
          )
        }
      )
      .command(
        'i18n',
        'Scan component directories and compile per-language bundles',
        (y) =>
          optTran(
            optS3(
              optOut(
                optSuffix(
                  optFrom(
                    y.option('dir', {
                      type: 'array',
                      default: [DEFAULT_UI_DIR]
                    })
                  )
                ),
                DEFAULT_OUT + '/i18n'
              )
            )
          )
            .option('mode', { type: 'string', default: 'prod' })
            .option('include-demo', { type: 'boolean', default: false }),
        async ({ dir, from, mode, suffix, out, s3, tran, includeDemo }) =>
          console.log(
            JSON.stringify(
              await run('i18n')({
                dir_li: dir.map(String),
                from_lang: from,
                mode,
                suffix,
                out,
                s3,
                tran,
                include_demo: includeDemo
              }),
              null,
              2
            )
          )
      )
      .command(
        'tran',
        'Translate .nt and markdown docs via @i18n.site/sdk',
        (y) =>
          optFrom(y)
            .option('dir', { type: 'array', default: [] })
            .option('conf', { alias: 'c', type: 'string', default: '' })
            .option('to', { alias: 't', type: 'array', default: [] })
            .option('api-conf', { type: 'string', default: '' })
            .option('jobs', { alias: 'j', type: 'number' })
            .option('theirs', { type: 'boolean', default: false })
            .option('purge', { type: 'boolean', default: false })
            .option('check', { type: 'boolean', default: true })
            .option('plain', { type: 'boolean', default: false })
            .option('quiet', { type: 'boolean', default: false })
            .option('retry', { type: 'number', default: DEFAULT_RETRY }),
        async ({
          dir,
          conf,
          from,
          to,
          apiConf,
          jobs,
          theirs,
          purge,
          check,
          plain,
          quiet,
          retry
        }) =>
          logJson(
            await run('tran')({
              dir_li: dir.map(String),
              conf,
              from_lang: from,
              to_li: to,
              api_conf: apiConf,
              jobs,
              theirs,
              clear: purge,
              check,
              plain,
              quiet,
              retry
            })
          )
      )
      .demandCommand(1)
      .strict()
      .help()
      .parseAsync()

if (import.meta.main) {
  try {
    await cli()
  } catch (err) {
    if (Array.isArray(err) && typeof err[0] === 'number') {
      console.error(err[1])
      process.exit(err[0])
    }
    throw err
  }
}
