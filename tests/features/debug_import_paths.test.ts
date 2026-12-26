import test from 'tape'
import { Project } from 'ts-morph'
import { processProject } from '../../src'

test('debug imports are relative to the tsconfig directory', t => {
  const project = new Project({
    useInMemoryFileSystem: true,
    compilerOptions: { configFilePath: '/app/tsconfig.json' },
  })
  project.createSourceFile(
    '/app/src/types.ts',
    `
    export interface Foo { bar: Bar, bars: Bar[] }
    export interface Bar { value: string }
    `
  )
  processProject(project, { exportAll: true, debug: true })
  const guard = project
    .getSourceFileOrThrow('/app/src/types.guard.ts')
    .getFullText()
  t.ok(guard.includes('./src/types'), 'uses the config directory for imports')
  t.notOk(guard.includes('/app/'))
  t.end()
})
