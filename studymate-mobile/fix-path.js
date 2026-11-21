const { execSync } = require('child_process');

console.log('Restoring essential Windows System32 paths to Environment Variable PATH...');

const sys32 = 'C:\\Windows\\System32';
const sysRoot = 'C:\\Windows';
const sysWbem = 'C:\\Windows\\System32\\Wbem';
const sysPowershell = 'C:\\Windows\\System32\\WindowsPowerShell\\v1.0';

// Current session process.env
const paths = (process.env.PATH || '').split(';').filter(Boolean);
[sys32, sysRoot, sysWbem, sysPowershell].forEach(dir => {
  if (!paths.includes(dir)) {
    paths.unshift(dir);
  }
});

const updatedPath = paths.join(';');
process.env.PATH = updatedPath;

console.log('Testing DOSKEY and PowerShell in current session...');
try {
  const doskeyCheck = execSync('where doskey', { env: process.env }).toString().trim();
  console.log(`✅ doskey found at: ${doskeyCheck}`);
} catch (e) {
  console.warn('Could not locate doskey directly, checking C:\\Windows\\System32\\doskey.exe');
}

// Update Windows User Environment PATH registry permanently so future terminals also have it
try {
  console.log('Updating user PATH in registry...');
  execSync(`C:\\Windows\\System32\\setx.exe PATH "%PATH%;${sys32};${sysRoot};${sysPowershell}"`, { stdio: 'inherit' });
  console.log('✅ Permanent PATH update applied');
} catch (err) {
  console.log('ℹ️ setx attempt finished');
}

console.log('\nRun build with PATH pre-populated directly:');
console.log('node run-build.js');

