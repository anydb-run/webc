#!/usr/bin/env -S bun

import yargs from 'yargs'
import { hideBin } from 'yargs/helpers'
import diagnostic from '@webc.site/compile/diagnostic.js'
import { DEFAULT_UI_DIR, SITE_MODE_LI } from '@webc.site/site/const.js'
import {
  DEFAULT_DL_OUT,
  DEFAULT_PUB_OUT,
  DEFAULT_RETRY,
  DEFAULT_SITE_DIR,
  DEFAULT_SKILL_REPO,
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

const logJson = (res) => console.log(JSON.stringify(res)),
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
                    'Category in site/compGroup.js (default cat_js or cat_ui)'
                })
            )
          ),
        async ({ name, uiDir, from, cat }) =>
          console.log(
            await (
              await import('./cmd/new.js')
            ).default(name, process.cwd(), uiDir, from, cat)
          )
      )
      .command(
        'check',
        'Run style unit, repository guard, symlink, and knip checks',
        {},
        async () => {
          const code = await (
            await import('./cmd/check.js')
          ).default(process.cwd())
          if (code) process.exit(code)
        }
      )
      .command(
        'dev [comp]',
        'Start showcase site (or isolated component) dev server',
        (y) =>
          optNet(
            optSite(
              y
                .positional('comp', { type: 'string', default: '' })
                .option('proxy', {
                  type: 'string',
                  default: '',
                  describe: 'Reverse proxy API requests to backend origin'
                })
            )
          ),
        async ({ comp, uiDir, siteDir, conf, from, proxy, port, host }) =>
          (await import('./cmd/dev.js')).default({
            comp,
            ui_dir: uiDir,
            site_dir: siteDir,
            conf,
            from_lang: from,
            proxy,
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
          const site = (await import('./cmd/site.js')).default(process.cwd()),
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
            (
              await (
                await import('./cmd/dl.js')
              ).default({ ui_dir: uiDir, from_lang: from, out, tran })
            ).out_dir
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
            (
              await (
                await import('./cmd/pub.js')
              ).default({ dl_dir: dl, out, name, version: ver })
            ).out_dir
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
            .option('pages', { type: 'string' })
            .option('local', { type: 'string', default: '' })
            .option('force', { type: 'boolean', default: false })
            .option('webc-repo', {
              type: 'string',
              default: DEFAULT_WEBC_REPO,
              describe: 'Git repository URL for shared webc components'
            })
            .option('skill-repo', {
              type: 'string',
              default: DEFAULT_SKILL_REPO,
              describe: 'Git repository URL for shared skill docs'
            })
            .option('pull', {
              type: 'boolean',
              default: true,
              describe: 'Run git pull when sibling webc/skill repos exist'
            })
            .option('sync', {
              type: 'boolean',
              default: true,
              describe: 'Clone/pull sibling webc/skill repos and link assets'
            }),
        async ({
          dir,
          name,
          url,
          theme,
          pages,
          local,
          force,
          webcRepo,
          skillRepo,
          pull,
          sync
        }) =>
          logJson(
            await (
              await import('./cmd/init.js')
            ).default({
              dir,
              name,
              url,
              theme,
              pages,
              local,
              force,
              webc_repo: webcRepo,
              skill_repo: skillRepo,
              pull,
              sync
            })
          )
      )
      .command(
        'eject [file..]',
        'Copy built-in templates, views, or styles into local site/ for customization',
        (y) =>
          y
            .positional('file', { type: 'string', array: true, default: [] })
            .option('site-dir', { type: 'string', default: DEFAULT_SITE_DIR })
            .option('ext', { type: 'string' })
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
            await (
              await import('./cmd/gen.js')
            ).default({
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
          y
            .positional('action', {
              type: 'string',
              choices: ['install', 'pre-commit']
            })
            .option('repo', {
              type: 'string',
              default: DEFAULT_SKILL_REPO,
              describe: 'Git repository URL for shared skill docs'
            })
            .option('webc-repo', {
              type: 'string',
              default: DEFAULT_WEBC_REPO,
              describe: 'Git repository URL for shared webc components'
            })
            .option('pull', {
              type: 'boolean',
              default: true,
              describe:
                'Run git pull when parent skill/webc repo already exists'
            }),
        async ({ action, repo, webcRepo, pull }) => {
          const { hookInstall, hookPreCommit } = await import('./cmd/hook.js'),
            code =
              action === 'install'
                ? await hookInstall(process.cwd(), {
                    repo,
                    webc_repo: webcRepo,
                    pull
                  })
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
              row_li = addCheck(process.cwd(), ext, from, siteDir),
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
            await add(comp, {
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
              optSuffix(
                optFrom(
                  y.option('dir', {
                    type: 'array',
                    default: [DEFAULT_UI_DIR]
                  })
                )
              ).option('out', { alias: 'o', type: 'string' })
            )
          )
            .option('mode', {
              choices: ['prod', 'comp', 'dev'],
              default: 'prod'
            })
            .option('include-demo', { type: 'boolean', default: false }),
        async ({ dir, from, mode, suffix, out, s3, tran, includeDemo }) => {
          const { default: compile } = await import('./cmd/i18n.js'),
            { lang_map } = await compile({
              dir_li: dir.map(String),
              from_lang: from,
              mode,
              suffix,
              out,
              s3,
              tran,
              include_demo: includeDemo
            })
          logJson(lang_map)
        }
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
            await (
              await import('./cmd/tran.js')
            ).default({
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
      // Usage help is for argument errors, not failed builds.
      .fail((message, err, parser) => {
        if (err) throw err
        parser.showHelp('error')
        throw [ERR_CLI, message]
      })
      .demandCommand(1)
      .strict()
      .help()
      .parseAsync()

if (import.meta.main) {
  try {
    await cli()
  } catch (err) {
    const message = diagnostic(err)
    if (message === undefined) throw err
    console.error(message)
    process.exit(Array.isArray(err) ? err[0] : ERR_CLI)
  }
}
