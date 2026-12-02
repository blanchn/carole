const fs = require('fs');
const { spawn } = require('child_process');

const tasksFile = '.vscode/tasks.json';

function getOriginalDeployConfig() {
  try {
    const t = JSON.parse(fs.readFileSync(tasksFile, 'utf8'));
    const task = t.tasks.find(item => item.command && item.command.includes('deploy-run.js'));
    if (task && task.options && task.options.statusbar) {
      return {
        label: task.options.statusbar.label,
        color: task.options.statusbar.color || '#00BFFF'
      };
    }
  } catch {}
  return { label: '🚀 Déployer', color: '#00BFFF' };
}

function updateDeployButton(label, color) {
  try {
    let t = JSON.parse(fs.readFileSync(tasksFile, 'utf8'));
    const deployTask = t.tasks.find(task => task.command && task.command.includes('deploy-run.js'));
    if (deployTask && deployTask.options && deployTask.options.statusbar) {
      deployTask.options.statusbar.label = label;
      deployTask.options.statusbar.color = color;
      fs.writeFileSync(tasksFile, JSON.stringify(t, null, 2));
    }
  } catch {}
}

// Mémorise automatiquement le nom et la couleur définis dans tasks.json
const original = getOriginalDeployConfig();

updateDeployButton('$(sync~spin) Déploiement...', '#FFD600');

const child = spawn('./deploy.sh', [], {
  stdio: 'ignore',
  shell: true
});

child.on('exit', (code) => {
  if (code === 0) {
    updateDeployButton('✅ Déployé !', '#00FF66');
  } else {
    updateDeployButton('❌ Erreur déploiement', '#FF5252');
  }

  setTimeout(() => {
    updateDeployButton(original.label, original.color);
    process.exit(0);
  }, 3000);
});
