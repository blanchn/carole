const fs = require('fs');
const { spawn } = require('child_process');

const pidFile = '.vscode/.clasp-watch.pid';
const stateFile = '.vscode/.clasp-watch.json';
const tasksFile = '.vscode/tasks.json';

function getOriginalWatchConfig() {
  if (fs.existsSync(stateFile)) {
    try { return JSON.parse(fs.readFileSync(stateFile, 'utf8')); } catch {}
  }
  try {
    const t = JSON.parse(fs.readFileSync(tasksFile, 'utf8'));
    const task = t.tasks.find(item => item.command && item.command.includes('watch-toggle.js'));
    if (task && task.options && task.options.statusbar) {
      const cfg = {
        label: task.options.statusbar.label,
        color: task.options.statusbar.color || '#00BFFF'
      };
      fs.writeFileSync(stateFile, JSON.stringify(cfg));
      return cfg;
    }
  } catch {}
  return { label: '👀 Clasp Watch', color: '#00BFFF' };
}

function updateWatchButton(label, color) {
  try {
    let t = JSON.parse(fs.readFileSync(tasksFile, 'utf8'));
    const watchTask = t.tasks.find(task => task.command && task.command.includes('watch-toggle.js'));
    if (watchTask && watchTask.options && watchTask.options.statusbar) {
      watchTask.options.statusbar.label = label;
      watchTask.options.statusbar.color = color;
      fs.writeFileSync(tasksFile, JSON.stringify(t, null, 2));
    }
  } catch {}
}

function stopWatch() {
  const original = getOriginalWatchConfig();
  if (fs.existsSync(pidFile)) {
    const pid = Number(fs.readFileSync(pidFile, 'utf8'));
    try { process.kill(-pid); } catch {}
    try { process.kill(pid); } catch {}
    try { fs.unlinkSync(pidFile); } catch {}
  }
  updateWatchButton(original.label, original.color);
  try { fs.unlinkSync(stateFile); } catch {}
}

// 2e clic : arrêt et retour à la config d'origine
if (fs.existsSync(pidFile)) {
  const pid = Number(fs.readFileSync(pidFile, 'utf8'));
  try {
    process.kill(pid, 0);
    stopWatch();
    process.exit(0);
  } catch {
    stopWatch();
  }
}

// 1er clic : sauvegarde la config d'origine puis démarre Watch
const original = getOriginalWatchConfig();
updateWatchButton('$(sync~spin) CLASP WATCH ACTIF', '#00FF66');

const watcherCode = `
  const fs = require('fs');
  const { spawn } = require('child_process');
  const tasksFile = '${tasksFile}';
  let resetTimer = null;

  function setStatus(label, color) {
    try {
      let t = JSON.parse(fs.readFileSync(tasksFile, 'utf8'));
      const watchTask = t.tasks.find(task => task.command && task.command.includes('watch-toggle.js'));
      if (watchTask && watchTask.options && watchTask.options.statusbar) {
        watchTask.options.statusbar.label = label;
        watchTask.options.statusbar.color = color;
        fs.writeFileSync(tasksFile, JSON.stringify(t, null, 2));
      }
    } catch {}
  }

  const args = fs.existsSync('.clasprc.json') ? ['-A', '.clasprc.json', 'push', '--watch'] : ['push', '--watch'];
  const child = spawn('clasp', args, { stdio: ['ignore', 'pipe', 'pipe'], shell: true });

  child.stdout.on('data', (chunk) => {
    const out = chunk.toString();
    if (/pushing/i.test(out)) {
      if (resetTimer) clearTimeout(resetTimer);
      setStatus('$(sync~spin) Watch: Push en cours...', '#FFD600');
    } else if (/pushed|up to date/i.test(out)) {
      if (resetTimer) clearTimeout(resetTimer);
      setStatus('✅ Watch: Synchronisé !', '#00FF66');
      resetTimer = setTimeout(() => {
        setStatus('$(sync~spin) CLASP WATCH ACTIF', '#00FF66');
      }, 2000);
    }
  });

  child.stderr.on('data', (chunk) => {
    const err = chunk.toString();
    if (/error|failed|exception/i.test(err)) {
      if (resetTimer) clearTimeout(resetTimer);
      setStatus('❌ Watch: Erreur push', '#FF5252');
      resetTimer = setTimeout(() => {
        setStatus('$(sync~spin) CLASP WATCH ACTIF', '#00FF66');
      }, 4000);
    }
  });

  child.on('exit', () => {
    if (resetTimer) clearTimeout(resetTimer);
    try { fs.unlinkSync('${pidFile}'); } catch {}
    try { fs.unlinkSync('${stateFile}'); } catch {}
    setStatus(${JSON.stringify(original.label)}, ${JSON.stringify(original.color)});
    process.exit(0);
  });
`;

const daemon = spawn(process.execPath, ['-e', watcherCode], {
  detached: true,
  stdio: 'ignore'
});

fs.writeFileSync(pidFile, String(daemon.pid));
daemon.unref();
process.exit(0);
