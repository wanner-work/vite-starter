import { existsSync, readdirSync } from 'node:fs'
import TEST_RESULTS from '../../constants/TEST_RESULTS'

// Lists the traces that failed tests left behind in this run.
export default function reportTraces() {
  if (!existsSync(TEST_RESULTS.traces)) {
    return
  }

  const traces = readdirSync(TEST_RESULTS.traces).filter((file) =>
    file.endsWith('.zip')
  )
  if (traces.length === 0) {
    return
  }

  const commands = traces.map(
    (file) => `  pnpm exec playwright show-trace ${TEST_RESULTS.traces}/${file}`
  )
  console.log(`\nTraces of failed tests:\n${commands.join('\n')}\n`)
}
