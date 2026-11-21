const fs = require('fs');
const path = require('path');

const gestureFile = path.join(
  'C:', 'Dev', 'studymate-mobile', 'node_modules',
  'react-native-gesture-handler', 'android', 'build.gradle'
);

if (!fs.existsSync(gestureFile)) {
  console.error('File not found:', gestureFile);
  process.exit(1);
}

const content = fs.readFileSync(gestureFile, 'utf8');
const lines = content.split('\n');

console.log('\n=== Lines 205 to 220 of gesture-handler build.gradle ===\n');
for (let i = 204; i <= 219 && i < lines.length; i++) {
  console.log(`${i + 1}: ${lines[i]}`);
}

console.log('\n=== Searching for .directories anywhere in the file ===\n');
lines.forEach((line, i) => {
  if (line.includes('.directories') || line.includes('directories')) {
    console.log(`Line ${i + 1}: ${line}`);
  }
});

console.log('\n=== Full content length ===');
console.log(`Total lines: ${lines.length}`);

