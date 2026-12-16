import { execSync } from 'child_process'
const ports = [3000, 3001, 3002, 3003, 3004]
for (const p of ports) {
  try {
    const r = execSync('netstat -aon', { encoding: 'utf8' })
    const lines = r.split('\n').filter(l => l.includes(':' + p) && l.includes('LISTENING'))
    for (const l of lines) {
      const pid = l.trim().split(/\s+/).pop()
      if (pid && pid !== '0') {
        execSync('taskkill /F /PID ' + pid)
        console.log('Killed PID', pid, 'on port', p)
      }
    }
  } catch (e) {}
}
