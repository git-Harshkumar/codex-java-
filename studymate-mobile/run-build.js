const { spawn } = require('child_process');
const path = require('path');

// Grab node's own directory so npm is always found
const nodeDir = path.dirname(process.execPath);

const sys32 = 'C:\\Windows\\System32';
const sysRoot = 'C:\\Windows';
const sysWbem = 'C:\\Windows\\System32\\Wbem';
const sysPowershell = 'C:\\Windows\\System32\\WindowsPowerShell\\v1.0';

const env = { ...process.env };
const currentPaths = (env.PATH || '').split(';').filter(Boolean);

[nodeDir, sys32, sysRoot, sysWbem, sysPowershell].forEach(dir => {
  if (!currentPaths.includes(dir)) {
    currentPaths.unshift(dir);
  }
});
env.PATH = currentPaths.join(';');

console.log('🚀 Invoking gradlew.bat app:installDebug with complete PATH...');

// Directly execute gradlew.bat
const gradlewPath = path.join('C:', 'Dev', 'studymate-mobile', 'android', 'gradlew.bat');

const child = spawn(gradlewPath, ['app:installDebug'], {
  cwd: path.join('C:', 'Dev', 'studymate-mobile', 'android'),
  env: env,
  stdio: 'inherit',
});

child.on('exit', (code) => {
  if (code === 0) {
    console.log('\n🎉 SUCCESS! App installed on emulator.');
  } else {
    console.log(`\nBuild exited with code ${code}`);
  }
});
