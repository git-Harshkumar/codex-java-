const fs = require('fs');
const path = require('path');

const gestureFile = path.join(
  'C:', 'Dev', 'studymate-mobile', 'node_modules',
  'react-native-gesture-handler', 'android', 'build.gradle'
);

let content = fs.readFileSync(gestureFile, 'utf8');

// The broken Groovy DSL (AGP 8.x removed AndroidSourceDirectorySet.directories)
// Fix: replace directories.add('path') → srcDir 'path'
const before = content;

content = content.replace(
  /\bdirectories\.add\((['"])(.*?)\1\)/g,
  "srcDir $1$2$1"
);

if (content === before) {
  console.log('⚠️  No changes made — pattern not matched.');
} else {
  fs.writeFileSync(gestureFile, content, 'utf8');

  // Verify the fix
  const lines = content.split('\n');
  console.log('✅ Patched! Lines 208-222 now read:\n');
  for (let i = 207; i <= 221 && i < lines.length; i++) {
    console.log(`${i + 1}: ${lines[i]}`);
  }
}

// Kill gradle daemons and clear cache so the patched file is used
const gradleCache = path.join('C:', 'Dev', 'studymate-mobile', 'android', '.gradle');
if (fs.existsSync(gradleCache)) {
  fs.rmSync(gradleCache, { recursive: true, force: true });
  console.log('\n✅ Cleared android/.gradle cache');
}

console.log('\nNow run: npm run android');

