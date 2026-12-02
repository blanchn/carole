const fs = require('fs');
const { spawn } = require('child_process');

const tasksFile = '.vscode/tasks.json';

function getOriginalPushConfig() {
  try {
    const t = JSON.parse(fs.readFileSync(tasksFile, 'utf8'));
    const task = t.tasks.find(item => item.command && item.command.includes('push-run.js'));
    if (task && task.options && task.options.statusbar) {
      return {
        label: task.options.statusbar.label,
        color: task.options.statusbar.color || '#00BFFF'
      };
    }
  } catch {}
  return { label: '⬆️ Clasp Push', color: '#00BFFF' };
}

function updatePushButton(label, color) {
  try {
    let t = JSON.parse(fs.readFileSync(tasksFile, 'utf8'));
    const pushTask = t.tasks.find(task => task.command && task.command.includes('push-run.js'));
    if (pushTask && pushTask.options && pushTask.options.statusbar) {
      pushTask.options.statusbar.label = label;
      pushTask.options.statusbar.color = color;
      fs.writeFileSync(tasksFile, JSON.stringify(t, null, 2));
    }
  } catch {}
}

const original = getOriginalPushConfig();
updatePushButton('$(sync~spin) Push en cours...', '#FFD600');

// Utilise .clasprc.json s'il existe à la racine, sinon le compte global
const args = fs.existsSync('.clasprc.json')
  ? ['-A', '.clasprc.json', 'push']
  : ['push'];

const child = spawn('clasp', args, {
  stdio: 'ignore',
  shell: true
});

child.on('exit', (code) => {
  if (code === 0) {
    updatePushButton('✅ Pushed !', '#00FF66');
  } else {
    updatePushButton('❌ Erreur push', '#FF5252');
  }

  setTimeout(() => {
    updatePushButton(original.label, original.color);
    process.exit(0);
  }, 3000);
});
