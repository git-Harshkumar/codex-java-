const fs = require('fs');
const path = require('path');

// 1. Read and display the problematic file around line 213
const gestureHandlerBuildGradle = path.join(
  __dirname,
  'node_modules',
  'react-native-gesture-handler',
  'android',
  'build.gradle'
);

if (!fs.existsSync(gestureHandlerBuildGradle)) {
  console.error('❌ Could not find gesture-handler build.gradle at:');
  console.error(gestureHandlerBuildGradle);
  process.exit(1);
}

let content = fs.readFileSync(gestureHandlerBuildGradle, 'utf8');
const lines = content.split('\n');

console.log('--- Lines 208-218 of gesture-handler build.gradle ---');
for (let i = 207; i <= 217 && i < lines.length; i++) {
  console.log(`${i + 1}: ${lines[i]}`);
}
console.log('-----------------------------------------------------\n');

// 2. The fix: replace .directories with .srcDirs (the new AGP 8.x compatible API)
let patched = false;

// Common patterns that cause this error
const fixes = [
  ['.directories', '.srcDirs'],
  ['kotlin.directories', 'kotlin.srcDirs'],
  ['java.directories', 'java.srcDirs'],
];

for (const [find, replace] of fixes) {
  if (content.includes(find)) {
    content = content.split(find).join(replace);
    console.log(`✅ Patched: "${find}" → "${replace}"`);
    patched = true;
  }
}

if (!patched) {
  console.log('⚠️  No known .directories pattern found. Showing line 213 for manual inspection:');
  console.log(`Line 213: ${lines[212]}`);
} else {
  fs.writeFileSync(gestureHandlerBuildGradle, content, 'utf8');
  console.log('\n✅ gesture-handler/android/build.gradle patched successfully.');
}

// 3. Clear gradle cache
const gradleCache = path.join(__dirname, 'android', '.gradle');
if (fs.existsSync(gradleCache)) {
  fs.rmSync(gradleCache, { recursive: true, force: true });
  console.log('✅ Cleared android/.gradle cache');
}

console.log('\nNow run: npm run android');

