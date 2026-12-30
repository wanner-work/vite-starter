import { execFileSync } from 'node:child_process'
import TEST_DATABASE from '../../constants/TEST_DATABASE'

// Returns how to undo the start, and leaves an already running service alone.
export default function startTestDatabase() {
  const running = execFileSync(
    'docker',
    ['compose', 'ps', '--status', 'running', '--quiet', TEST_DATABASE.service],
    { encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'] }
  ).trim()
  if (running) {
    return () => {}
  }

  execFileSync(
    'docker',
    ['compose', 'up', '--detach', '--wait', TEST_DATABASE.service],
    { stdio: 'inherit' }
  )
  return () => {
    execFileSync('docker', ['compose', 'stop', TEST_DATABASE.service], {
      stdio: 'inherit'
    })
  }
}
